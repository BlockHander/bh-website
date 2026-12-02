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
  return score({ staves, key: e.key, time, under, over, play: true, bpm, label: label ?? `${prog(e).replace(/<[^>]+>/g, '')} dalam ${e.keyName}, ${n === 4 ? "empat suara" : "soprano dan bes"}` });
}
const pairMark = (e, err) => { const vs = err.voices.split('').map(v => 'SATB'.indexOf(v)); return (v, i) => vs.includes(v) ? '!' : ''; };
const tendMark = e => (v, i) => { const t = e.tend.find(x => x.v === v && (x.at === i || x.at + 1 === i)); return t ? (t.kind === 'seventh' ? '!' : '~') : ''; };
const P = M.PHRASE, CP = M.CP, [EA0, , , , EA4] = M.ERRORS_A, [, EB1, EB2] = M.ERRORS_B;
const [PAC, IAC, IAC6, PIC] = M.CAD_A, [HC, PHC, PC, DC] = M.CAD_B, [S0, S1, S2] = M.SEVENTH, [I65, I43, I42] = M.INV_A, [LT7, LT43, LTH] = M.INV_B;
const cpE = { key: M.CP_KEY, keyName: T.keyName(M.CP_KEY), chords: CP.chords, nums: CP.nums };
const motE = { key: 'C', keyName: "C major", chords: M.MOTIONS.flatMap(m => m.chords), nums: M.MOTIONS.flatMap(m => [m.name, '']), bars: [1, 3, 5] };
const ivText = e => e.ivs ? e.ivs.map(i => `${i.gen}`) : null;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Fungsi kord, kadens dan frasa", sub: "kontrapunt dan pimpinan suara empat bahagian",
    body: `
      <p class="lede">Kord dalam korale ialah empat melodi yang berbunyi serentak: soprano, alto, tenor dan bes. <b>Pimpinan suara</b> ialah cara setiap melodi itu bergerak ke not seterusnya apabila harmoni berubah.</p>
      <p>Rajah ini memainkan frasa dalam ${P.keyName}: ${prog(P)}. Setiap suara meluncur ke nada seterusnya dan meninggalkan notanya di belakang; batang menyambung not setiap suara menjadi garisan, dan garisan soprano, melodi, berwarna biru.</p>
      ${satb(P, { label: `Frasa empat suara dalam ${P.keyName}: ${P.nums.join(', ')}` })}
      <p>Kord mempunyai tugas. ${rn('I')} ialah <b>tonik</b>, rumah; ${rn('IV')} ialah <b>predominan</b>, membawa pergi; ${rn('V')} ialah <b>dominan</b>, yang menarik kembali ke tonik. Frasa berakhir dengan V–I dalam kedudukan akar dan ${deg(1)} dalam soprano: <b>kadens autentik sempurna</b>, cara paling kukuh untuk berakhir.</p>
      <p>Bab ini mengikuti konvensyen penulisan suara abad ke-18 (gaya korale Bach): mula-mula dua suara, soprano berlawanan bes; kemudian empat, dengan peraturan untuk jarak, penggandaan dan menggerakkannya; kemudian fungsi harmoni dan kadens yang menutup frasa; dan akhirnya kord ketujuh, yang nada kecenderungannya mesti diselesaikan.</p>
      <p>Dalam peperiksaan kemahiran ini diuji secara langsung: anda menulis empat suara daripada bes berangka dan daripada angka Rom, menambah garis bes pada melodi, menotasikan soprano dan bes bagi kemajuan yang anda dengar, dan mengesan kesilapan pimpinan suara. Setiap kesilapan ada kosnya yang diterbitkan, dan bab ini menandakan setiap satu dengan merah.</p>`,
    cam: { target: [ST.phrase, 2.6, 0], az: -4, el: 8, dist: 58 }, lit: 'chorale', look: {}, scene: 'phrase',
    fig: "Empat suara, satu frasa",
  },
  {
    kicker: '4.1', title: "Pimpinan suara dan gerakan", sub: "selari, serupa, serong, berlawanan",
    body: `
      <p class="lede">Pimpinan suara menerangkan bagaimana setiap suara bergerak dari satu kord ke kord seterusnya. Ia harus mengeja, menjarakkan dan menggandakan setiap kord dengan betul, memastikan setiap garisan licin, memastikan suara bebas, dan menyelesaikan nada kecenderungan seperti yang dijangka gaya itu (ketujuh kord turun selangkah).</p>
      <p>Antara mana-mana dua suara, langkah dari satu kord ke kord seterusnya ialah salah satu daripada empat jenis gerakan:</p>
      <ul>
        <li><b>Selari</b>: kedua-dua suara bergerak ke arah yang sama dengan sela melodi yang sama.</li>
        <li><b>Serupa</b>: kedua-duanya bergerak ke arah yang sama, dengan sela berbeza.</li>
        <li><b>Serong</b>: satu suara menahan notanya manakala yang lain bergerak.</li>
        <li><b>Berlawanan</b>: suara bergerak ke arah bertentangan.</li>
      </ul>
      ${satb(motE, { label: "Soprano dan bes dari C major: gerakan selari, serupa, serong dan berlawanan" })}
      <p>Rajah ini memulakan setiap satu daripada bunyi C major yang sama (${sh(M.MOTIONS[0].s[0])} di atas ${sh(M.MOTIONS[0].b[0])}, kesepuluh) dan menggerakkan kedua-dua suara; anak panah menunjukkan arah yang dituju setiap satu.</p>
      <p>Gerakan berlawanan dan serong menjadikan suara kedengaran paling bebas. Gerakan selari tidak mengapa dalam ketiga, keenam dan kesepuluh, tetapi gerakan antara suara luar harus pelbagai: jangan lebih daripada tiga ketiga selari atau tiga keenam selari berturut-turut. Sela <i>sempurna</i> selari, kelima dan oktaf, ialah kesilapan (4.2): dua suara melebur menjadi satu.</p>`,
    cam: { target: [ST.motion + 0.4, 2.8, 0], az: -4, el: 8, dist: 40 }, lit: 'motion', look: {}, scene: 'motion',
    fig: "Empat jenis gerakan",
  },
  {
    kicker: '4.1', title: "Kontrapunt soprano–bes", sub: "dua suara luar yang baik dahulu",
    body: `
      <p class="lede">Soprano dan bes ialah suara yang paling jelas didengar pendengar: melodi di atas, asas harmoni di bawah. Penulisan suara bermula dengan pasangan suara luar yang kukuh.</p>
      ${satb(cpE, { d: 'q', over: CP.ivs.map(i => `${i.gen}`), label: `Soprano dan bes dalam ${T.keyName(M.CP_KEY)}, dengan sela di atas bes pada setiap denyut`, bpm: 72 })}
      <p>Di atas staf ialah sela antara dua suara pada setiap denyut, sela majmuk dikurangkan kepada sela mudah (kesepuluh dikira sebagai 3). Konvensyennya:</p>
      <ul>
        <li><b>Melodi.</b> Suara atas bergerak kebanyakannya selangkah. Sela melodinya ialah kedua dan ketiga major dan minor, keempat sempurna dan kelima sempurna: tiada sela lebihan atau diminished, tiada yang lebih besar daripada kelima.</li>
        <li><b>Harmoni.</b> Not lawan not, suara luar membentuk konsonan: ketiga, keenam dan kesepuluh, dengan kelima dan oktaf sempurna untuk kepelbagaian. Keempat terhadap bes hanya berfungsi dalam corak enam-empat (kadens, jiran atau laluan).</li>
        <li><b>Kebebasan.</b> Pelbagaikan gerakan, dengan banyak gerakan berlawanan. Kelima atau oktaf sempurna tidak boleh bergerak ke yang sama jenis antara suara yang sama, secara selari atau berlawanan.</li>
        <li><b>Nada pemimpin</b> dalam soprano atau bes tidak pernah digandakan dan diselesaikan naik selangkah ke tonik.</li>
        <li><b>Not kromatik</b> tidak mengapa dalam konteks, tetapi elakkan <b>hubungan silang</b>: not tanpa ubah (F) dalam satu suara betul-betul sebelum bentuk berubahnya (F♯) dalam suara lain.</li>
      </ul>
      <p>Pasangan ini mempunyai sela ${CP.ivs.map(i => i.gen).join(', ')}, dan gerakannya ialah ${[...new Set(CP.motions)].join(', ')}. Ia berakhir dengan ${deg(2)}–${deg(1)} di atas ${deg(5)}–${deg(1)}: kadens ${CP.cad.name}.</p>`,
    cam: { target: [ST.cp + 1.5, 2.6, 0], az: -3, el: 6, dist: 84 }, lit: 'cpsop', look: {}, scene: 'cp',
    fig: "Dua suara, sela demi sela",
  },
  {
    kicker: '4.1', title: "Garis bes, harmoni tersirat dan frasa", sub: "apa yang dikatakan garis bes tentang kord; di mana frasa berakhir",
    body: `
      <p class="lede">Garis bes, terutamanya di bawah melodi, menyiratkan kord yang lengkap. Angka Rom menamakannya, dengan angka Arab untuk balikan; analisis hanya betul jika setiap not dapat diterangkan oleh kord yang dinamakannya.</p>
      ${satb(cpE, { d: 'q', label: `Soprano dan bes yang sama, dengan harmoni yang disiratkannya`, bpm: 72 })}
      <p>Di bawah pasangan di atas, ${CP.b.map((n, i) => `${T.show(n, false)} (${rn(CP.nums[i])})`).join(', ')}: not soprano pada setiap denyut tergolong dalam kord yang disiratkan oleh bes. Untuk memastikan kemajuan tersirat kukuh:</p>
      <ul>
        <li>Triad tonik, supertonik, subdominan dan dominan (${rn('I')}, ${rn('ii')}, ${rn('IV')}, ${rn('V')}) sudah memadai untuk kemajuan yang boleh diterima.</li>
        <li>Ulangi kord dalam kedudukan yang sama hanya dari denyut kuat ke denyut lemah (frasa boleh bermula dengan ulangan denyut lemah).</li>
        <li>Bes melompat lebih banyak daripada suara atas. Lompatan yang dibenarkan: ketiga, keempat dan kelima sempurna, keenam dan oktaf, dan kelima diminished menurun jika ia diselesaikan. Selepas lompatan oktaf, tukar arah; dua lompatan ke arah yang sama mesti menggariskan triad. Seimbangkan langkah dan lompatan, naik dan turun.</li>
        <li>Not bes yang berulang bermula pada denyut kuat (kecuali di awal frasa, atau untuk gantungan).</li>
        <li>Ritma: dalam korale bes bergerak kebanyakannya dalam not suku, dengan beberapa not separuh dan per lapan. Bes 4/4 yang hanya terdiri daripada not separuh tidak lazim.</li>
      </ul>
      <p>Muzik terdiri daripada <b>frasa</b>, fikiran muzik yang lengkap yang berakhir dengan <b>kadens</b>, titik rehat yang menanda baca muzik. Frasa empat dan lapan bar ialah kebiasaan. Garis bes menyiratkan kadens pada setiap pengakhiran frasa, dan yang terakhir mestilah kadens autentik sempurna (4.3).</p>
      <p>Apabila anda mengambil dikte harmoni, tulis soprano dalam oktaf yang tepat; bes yang ditulis tersasar satu oktaf diterima. Setiap not yang anda tulis mesti dijelaskan dalam angka Rom anda.</p>
      ${listen(CP.b.map(n => n + 'q').join(' '), { bpm: 72, text: "Mainkan garis bes sahaja" })}`,
    cam: { target: [ST.cp + 1.5, 1.6, 0], az: 3, el: 10, dist: 80 }, lit: 'cpbass', look: {}, scene: 'cp',
    fig: "Bes menyiratkan kord",
  },
  {
    kicker: '4.2', title: "Empat suara: SATB", sub: "julat, jarak, kedudukan rapat dan terbuka",
    body: `
      <p class="lede">Garisan dinamakan mengikut tempat letaknya: <b>soprano, alto, tenor dan bes</b> (SATB), dari tinggi ke rendah. Harmonisasi korale dan latihan bes berangka ditulis dalam tekstur empat suara ini.</p>
      <p>Pada staf besar, soprano dan alto berkongsi staf treble (batang soprano ke atas, alto ke bawah) dan tenor dan bes berkongsi staf bes (tenor ke atas, bes ke bawah). Setiap suara kekal dalam julatnya:</p>
      ${tbl(['voice', 'range'], 'SATB'.split('').map(v => [M.VOICE_NAMES[v], M.RANGES[v].map(sh).join('–')]))}
      <p>Dalam julat itu komposer bebas mengagihkan not kord, yang memberi kord yang sama banyak <b>susunan suara</b>. Dua peraturan mengawalnya:</p>
      <ul>
        <li><b>Jarak.</b> Suara atas bersebelahan (soprano–alto, alto–tenor) berjarak paling banyak satu oktaf. Tenor dan bes boleh lebih berjauhan.</li>
        <li><b>Susunan.</b> Kekalkan soprano di atas alto di atas tenor di atas bes: tiada <b>suara bersilang</b>.</li>
      </ul>
      <p>Dalam <b>kedudukan rapat</b>, tiga suara atas sedekat yang dibenarkan oleh not kord: tiada not kord yang muat di antara jiran. Sebarang jarak lain ialah <b>kedudukan terbuka</b>. Rajah menunjukkan ${rn('I')} dalam C kedua-dua cara, dengan jurang antara suara atas berjiran dalam biru.</p>
      ${satb({ key: 'C', keyName: "C major", chords: M.SPACING.map(e => e.chords[0]), nums: ['I', 'I'] }, { under: M.SPACING.map(e => e.name), label: "C major dalam kedudukan rapat, kemudian kedudukan terbuka" })}`,
    cam: { target: [ST.ranges + 0.6, 2.8, 0], az: -4, el: 8, dist: 56 }, lit: 'ranges', look: {}, scene: 'ranges',
    fig: "Empat julat, dua jarak",
  },
  {
    kicker: '4.2', title: "Mengeja dan menggandakan", sub: "empat suara, tiga not kord",
    body: `
      <p class="lede">Triad mempunyai tiga not dan korale mempunyai empat suara, jadi satu anggota kord <b>digandakan</b>. Yang mana satu adalah soal konvensyen, dan nada pemimpin serta ketujuh kord tidak pernah menjadi pilihannya.</p>
      <p>Eja setiap kord dengan betul dahulu, dengan sebarang tanda kromatik yang diperlukan: dalam minor, ${rn('V')} dan ${rn('viio')} memerlukan nada pemimpin yang dinaikkan, yang tidak diberikan oleh tanda kunci. Kemudian gandakan:</p>
      <ul>
        <li>Dalam triad, gandakan <b>akar</b> apabila pimpinan suara membenarkan. Ketiga atau kelima boleh digandakan apabila itu lebih baik.</li>
        <li>Sentiasa gandakan <b>nada bukan kecenderungan</b>: tidak pernah nada pemimpin, tidak pernah ketujuh kord.</li>
        <li>Dalam kord <b>enam-empat</b>, gandakan bes.</li>
        <li>Jika kelima ditinggalkan daripada kord ketujuh kedudukan akar, gandakan akar.</li>
        <li>Selepas V7 kedudukan akar yang lengkap, tonik boleh mempunyai tiga akar dan satu ketiga, tanpa kelima.</li>
      </ul>
      <p>Kelima (bukan ketiga) boleh ditinggalkan daripada triad kedudukan akar. Setiap kord yang dibalikkan dieja lengkap.</p>
      ${satb({ key: 'C', keyName: "C major", chords: M.DOUBLING.map(e => e.chords[0]), nums: M.DOUBLING.map(e => e.nums[0]) }, { d: 'w', mark: (v, i) => M.tendency(M.DOUBLING[i], M.DOUBLING[i].chords[0][v]) ? '~' : M.DOUBLING[i].count[M.DOUBLING[i].members[v]] > 1 ? '!' : '', bpm: 50, label: "Enam kord dalam C major, not digandakan merah, nada kecenderungan biru" })}
      <p>Dalam rajah, setiap suara jatuh ke dalam bekas anggota kord yang dinyanyikannya. Bekas yang memegang dua suara (merah) ialah anggota yang digandakan; token biru ialah nada kecenderungan, sentiasa bersendirian dalam bekasnya.</p>
      ${tbl(['chord', "susunan suara (S A T B)", 'members'], M.DOUBLING.map(e => [rn(e.nums[0]), e.chords[0].map(sh).join(' '), M.MEMBERS.map((m, i) => e.count[i] ? `${m}${e.count[i] > 1 ? ` ×${e.count[i]}` : ''}` : '').filter(Boolean).join(', ')]))}`,
    cam: { target: [ST.doubling + 0.6, 3.0, 0], az: -4, el: 10, dist: 52 }, lit: 'members', look: {}, scene: 'doubling',
    fig: "Suara ke dalam anggota kord",
  },
  {
    kicker: '4.2', title: "Kelima dan oktaf selari", sub: "sela sempurna tidak boleh berulang antara suara yang sama",
    body: `
      <p class="lede">Jika dua suara membentuk kelima sempurna, ia mesti bergerak ke sela selain kelima sempurna yang lain; begitu juga untuk oktaf atau unison. Dua konsonan sempurna berturutan menjadikan suara kedengaran seperti satu, dan garisan itu hilang.</p>
      <p>Peraturan ini meliputi tiga kes, masing-masing sambungan 0 mata dalam peperiksaan:</p>
      <ul>
        <li><b>Kelima dan oktaf selari</b>: sela sempurna yang sama, kord demi kord, suara bergerak ke arah yang sama.</li>
        <li><b>Kelima dan oktaf dengan gerakan berlawanan</b>: sela yang sama dicapai dengan bergerak ke arah bertentangan (kelima ke kedua belas, oktaf ke kelima belas).</li>
        <li>Kelima dan oktaf <b>denyut ke denyut</b>: pada denyut berturutan, walaupun ada kord di antaranya.</li>
      </ul>
      ${satb(EA0, { mark: pairMark(EA0, EA0.errors[0]), label: `${EA0.nums.join(' to ')} dengan kelima selari antara tenor dan bes` })}
      <p>Di atas, ${prog(EA0)} mempunyai tenor dan bes dalam kelima dua kali, ${EA0.chords.map(c => `${T.show(c[2])} over ${T.show(c[3])}`).join(', then ')}. Pembetulannya (terakhir dalam rajah) mengekalkan nada sepunya ${T.show(EA4.chords[0][0], false)} dalam soprano dan menggerakkan alto dan tenor selangkah ke not terdekat kord baharu, jadi tenor tiba satu ketiga di atas bes dan bukan satu kelima:</p>
      ${satb(EA4, { label: `${EA4.nums.join(' to ')} tanpa selari` })}
      <p>Tiga tabiat mencegah kebanyakan selari: kekalkan nada sepunya dalam suara yang sama; gerakkan suara atas selangkah ke not kord terdekat; dan gerakkan ia berlawanan dengan bes. Kelima sempurna boleh bergerak ke kelima diminished, dan kelima yang ditahan tanpa mana-mana suara bergerak bukan selari.</p>
      <p>Rajah menyemak setiap contoh seperti kod teori menyemak setiap susunan suara dalam buku ini: bandingkan setiap pasangan suara dalam kedua-dua kord. ${M.ERRORS_A.filter(e => e.errors.length).map(e => `${e.name}: ${e.errors.map(M.errText).join(', ')}`).join('; ')}.</p>`,
    cam: { target: [ST.errorsA, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'errA', look: {}, scene: 'errorsA',
    fig: "Selari, ditandakan",
  },
  {
    kicker: '4.2', title: "Kelima tersembunyi, pertindihan, persilangan dan jarak", sub: "semakan lain pada setiap sambungan",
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
      ${satb(EB1, { mark: pairMark(EB1, EB1.errors[0]), label: `${EB1.nums.join(' to ')}: oktaf tersembunyi, soprano melompat naik ke oktaf dengan bes` })}
      <p>Above, soprano and bass rise together into an octave, ${EB1.chords.map(c => `${T.show(c[0], false)}/${T.show(c[3], false)}`).join(' to ')}, the soprano by leap: hidden octaves. Below, the alto leaps up to ${T.show(EB2.chords[1][1])}, above the note the soprano just sang (${T.show(EB2.chords[0][0])}): overlapping voices.</p>
      ${satb(EB2, { mark: pairMark(EB2, EB2.errors[0]), label: `${EB2.nums.join(' to ')}: alto bertindih dengan soprano` })}
      <p>The figure runs five examples, each with exactly one error: ${M.ERRORS_B.map(e => e.name).join(', ')}.</p>`,
    cam: { target: [ST.errorsB, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'errB', look: {}, scene: 'errorsB',
    fig: "Kelima tersembunyi, pertindihan, persilangan",
  },
  {
    kicker: '4.3', title: "Kemajuan harmoni dan fungsi", sub: "tonik, predominan, dominan; ritma harmoni",
    body: `
      <p class="lede">Muzik bersifat <b>tonal</b> apabila nadanya disusun di sekitar satu nada pusat, tonik, dan setiap nada lain berkait dengannya dalam hierarki yang tetap. Ini ialah sistem muzik Barat dari kira-kira 1650 hingga 1900, <b>amalan lazim</b>, dan banyak muzik popular, rakyat dan jaz sejak itu.</p>
      <p><b>Kemajuan harmoni</b> ialah urutan kord di bawah sesuatu petikan, ditulis sebagai angka Rom (dengan angka Arab untuk balikan). Dalam muzik tonal setiap kord mempunyai <b>fungsi</b>, peranannya dalam kemajuan:</p>
      ${tbl(['function', "kord (major)", 'role'], [["tonik (T)", M.FN_TILES.T.map(rn).join(', '), "kestabilan, rumah"], ["predominan (PD)", M.FN_TILES.PD.map(rn).join(', '), "membawa ke dominan"], ["dominan (D)", M.FN_TILES.D.map(rn).join(', '), "ketegangan yang diselesaikan kepada tonik"]])}
      <p>Kemajuan paling asas, yang menetapkan sesuatu kunci, ialah <b>tonik–dominan–tonik</b>. Menambah predominan memberikan model frasa T–PD–D–T. Token dalam rajah melompat melalui ${M.FN_PATH.map(rn).join('–')}.</p>
      <p>Kemajuan amalan lazim mengikut norma ini. Menyalahinya, seperti V ke IV (biasa dalam sesetengah muzik popular), dipanggil <b>retrogresi</b>, dan dielakkan.</p>
      <p><b>Ritma harmoni</b> ialah kadar perubahan kord. Di bawah, kord berubah sekali satu bar, kemudian dua kali dalam bar ketiga: ritma harmoni menjadi laju menjelang kadens, seperti yang sering berlaku.</p>
      ${satb(M.HR, { time: '4/4', label: `${M.HR.nums.join(', ')} dalam C major: satu kord setiap bar, kemudian dua` })}`,
    cam: { target: [ST.function, 0.4, 0], az: -3, el: 8, dist: 56 }, lit: 'fnpath', look: {}, scene: 'function',
    fig: "Tonik, predominan, dominan",
  },
  {
    kicker: '4.3', title: "Kadens autentik", sub: "V ke I: sempurna dan tidak sempurna",
    body: `
      <p class="lede"><b>Kadens</b> ialah titik rehat yang mengakhiri frasa, dibuat dengan beberapa formula kord piawai. Kadens bersifat <b>muktamad</b> (autentik sempurna, plagal) atau <b>tidak muktamad</b> (separuh, autentik tidak sempurna, mengelirukan).</p>
      <ul>
        <li><b>Kadens autentik sempurna</b> (PAC): V (atau V7) ke I, kedua-duanya dalam kedudukan akar, dengan ${deg(1)} dalam soprano pada penghujung. Penutup paling kukuh; kadens akhir sesebuah karya mestilah begini.</li>
        <li><b>Kadens autentik tidak sempurna</b> (IAC): juga V ke I, tetapi satu kord dibalikkan atau soprano berakhir pada ${deg(3)} atau ${deg(5)}.</li>
      </ul>
      ${satb(PAC, { mark: (v, i) => i === 1 && v === 0 ? '~' : '', label: `Kadens autentik sempurna dalam ${PAC.keyName}` })}
      ${satb(IAC, { mark: (v, i) => i === 1 && v === 0 ? '~' : '', label: `Kadens autentik tidak sempurna dalam ${IAC.keyName}, soprano berakhir pada darjah skala ${IAC.sopDeg}` })}
      <p>Yang kedua berakhir dengan ${deg(IAC.sopDeg)} di atas, dan yang ketiga dalam rajah, ${prog(IAC6)}, meletakkan dominan dalam balikan pertama: kedua-duanya tidak sempurna. Dengar betapa kurang muktamadnya bunyi kedua-duanya.</p>
      <p>Karya kunci minor boleh berakhir dengan tonik major: <b>ketiga Picardy</b>, ketiga yang dinaikkan (${T.show(PIC.chords[1][1], false)} dalam ${PIC.keyName}) mengangkat kord terakhir.</p>
      ${satb(PIC, { mark: (v, i) => i === 1 && v === 1 ? '!' : '', label: `Ketiga Picardy dalam ${PIC.keyName}: V ke I major` })}`,
    cam: { target: [ST.cadA, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'cadA', look: {}, scene: 'cadA',
    fig: "V ke I",
  },
  {
    kicker: '4.3', title: "Kadens separuh, plagal dan mengelirukan", sub: "berakhir pada V; IV ke I; V ke vi",
    body: `
      <p class="lede">Kadens lain sama ada berhenti sebelum tonik atau sampai kepadanya dengan cara lain.</p>
      <ul>
        <li><b>Kadens separuh</b> (HC): frasa berakhir pada V, didekati daripada mana-mana kord (${rn('I')}, ${rn('IV')}, ${rn('ii6')}…). Ia kedengaran seperti soalan.</li>
        <li><b>Kadens separuh Phrygian</b>: dalam minor, ${rn('iv6')}–${rn('V')}. Bes turun separuh nada, ${deg(6)} ke ${deg(5)}, manakala soprano naik.</li>
        <li><b>Kadens plagal</b> (PC): ${rn('IV')}–${rn('I')} (${rn('iv')}–${rn('i')} dalam minor), sering ditambah selepas kadens autentik sempurna: penutup “amin” sesebuah himne. Ia muktamad.</li>
        <li><b>Kadens mengelirukan</b> (DC): ${rn('V')} menuju ke ${rn('vi')} (${rn('VI')} dalam minor) dan bukan ${rn('I')}. Nada pemimpin masih naik ke tonik, yang di sini ialah ketiga ${rn('vi')}, jadi ketiga itu digandakan; suara atas yang lain turun.</li>
      </ul>
      ${satb(HC, { mark: (v, i) => i === 1 ? '!' : '', label: `Kadens separuh dalam ${HC.keyName}` })}
      ${satb(PHC, { mark: (v, i) => v === 3 ? '~' : '', label: `Kadens separuh Phrygian dalam ${PHC.keyName}` })}
      ${satb(PC, { label: `Kadens plagal dalam ${PC.keyName}` })}
      ${satb(DC, { mark: (v, i) => i === 1 && v === 1 ? '~' : '', label: `Kadens mengelirukan dalam ${DC.keyName}` })}
      <p>Daripada keenam-enamnya, hanya kadens autentik sempurna dan plagal yang muktamad. Kadens menandakan pengakhiran frasa, dan cara frasa berakhir membentuk bentuk sesebuah karya.</p>`,
    cam: { target: [ST.cadB, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'cadB', look: {}, scene: 'cadB',
    fig: "Separuh, plagal, mengelirukan",
  },
  {
    kicker: '4.4', title: "Kord ketujuh dalam empat suara", sub: "V7: ejaan, penggandaan, kelima yang ditinggalkan",
    body: `
      <p class="lede">Kord ketujuh mempunyai empat not untuk empat suara, jadi tiada apa yang perlu digandakan, kecuali apabila kelima ditinggalkan.</p>
      <ul>
        <li><b>Kelima</b> dominan ketujuh kedudukan akar boleh ditinggalkan jika ia membantu pimpinan suara; maka akar digandakan. Jangan sekali-kali tinggalkan ketiga atau ketujuh.</li>
        <li>Kord ketujuh yang dibalikkan sentiasa lengkap (4.5).</li>
        <li>Jangan sekali-kali gandakan nada kecenderungan: nada pemimpin atau ketujuh kord.</li>
      </ul>
      <p>V7 ke I dalam kedudukan akar mempunyai pertukaran yang terbina. Apabila ketujuh turun ke ${deg(3)} dan nada pemimpin naik ke ${deg(1)}, V7 yang <b>lengkap</b> membawa kepada I yang <b>tidak lengkap</b> (tiga akar dan satu ketiga), dan V7 yang <b>tidak lengkap</b> (akar digandakan, tiada kelima) membawa kepada I yang lengkap.</p>
      ${satb(S0, { mark: tendMark(S0), label: `${S0.nums.join(', ')} dalam ${S0.keyName}: V7 tidak lengkap ke I lengkap` })}
      ${satb(S1, { mark: tendMark(S1), label: `${S1.nums.join(', ')} dalam ${S1.keyName}: V7 lengkap ke I tidak lengkap` })}
      <p>Dalam skor ini dan dalam rajah, ketujuh dan penyelesaiannya berwarna merah manakala nada pemimpin dan penyelesaiannya biru. ${S0.tend.map(t => `${t.kind} ${T.show(t.from, false)} menuju ke ${T.show(t.to, false)}`).join('; ')}.</p>`,
    cam: { target: [ST.seventh, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'v7', look: {}, scene: 'seventh',
    fig: "V7 ke I",
  },
  {
    kicker: '4.4', title: "Menghampiri dan menyelesaikan ketujuh", sub: "masuk dengan nada sepunya atau selangkah; keluar turun selangkah",
    body: `
      <p class="lede">Ketujuh kord ialah disonan, dan gaya ini mengendalikannya dengan teliti pada kedua-dua belah: bagaimana suara sampai kepadanya, dan ke mana ia pergi seterusnya.</p>
      <ul>
        <li><b>Hampiri</b> dengan nada sepunya (not ditahan daripada kord sebelumnya, ketujuh yang disediakan) atau selangkah. Jika kedua-duanya tidak sesuai, lompatan menaik boleh dilakukan, atau jarang sekali lompatan menurun satu ketiga. Lompatan menurun satu keempat atau lebih ke dalam ketujuh menyebabkan kehilangan satu mata.</li>
        <li><b>Selesaikan</b> turun selangkah. Ketujuh yang tidak diselesaikan, atau diselesaikan dengan cara lain, ialah sambungan 0 mata.</li>
        <li>Dua pengecualian: dalam ${rn('I')}–${rn('V43')}–${rn('I6')} ketujuh boleh naik selangkah, dalam kesepuluh selari dengan bes; dan ketujuh boleh ditahan ke dalam kord seterusnya sebelum turun (seperti dari ${rn('ii7')} ke enam-empat kadens).</li>
      </ul>
      ${satb(S2, { mark: tendMark(S2), label: `${S2.nums.join(', ')} dalam ${S2.keyName}: ketujuh disediakan sebagai nada sepunya` })}
      <p>Di atas, ketujuh ${rn('V7')}, ${T.show(S2.sevenths[0].from, false)}, sudah berbunyi dalam ${rn('IV')} (dalam ${M.VOICE_NAMES['SATB'[S2.sevenths[0].v]]}), dan turun ke ${T.show(S2.sevenths[0].to, false)}.</p>
      <p>Nada pemimpin dalam suara luar mesti naik ke tonik. Dalam suara dalam ia boleh turun ke ${deg(5)} supaya kord tonik lengkap.</p>
      ${satb(M.V43_UP, { mark: tendMark(M.V43_UP), label: `${M.V43_UP.nums.join(', ')} dalam ${M.V43_UP.keyName}: ketujuh naik dalam soprano` })}
      <p>Pengecualian: ${M.V43_UP.chords.map(c => T.show(c[0], false)).join('–')} dalam soprano di atas ${M.V43_UP.chords.map(c => T.show(c[3], false)).join('–')} dalam bes, ketujuh naik antara dua kord tonik.</p>`,
    cam: { target: [ST.seventh + 0.4, 3.4, 0], az: 4, el: 10, dist: 44 }, lit: 'v7', look: {}, scene: 'seventh',
    fig: "Ketujuh jatuh",
  },
  {
    kicker: '4.5', title: "Dominan ketujuh yang dibalikkan", sub: "V65, V43, V42: bes yang bergerak selangkah",
    body: `
      <p class="lede">Kord ketujuh yang dibalikkan membolehkan bes bergerak selangkah antara kord, jadi ia muncul dalam kemajuan yang lebih panjang. Pimpinan suara masuk dan keluar daripadanya licin, dengan sedikit atau tiada lompatan.</p>
      ${tbl(['figure', 'bass', "penyelesaian biasa"], [[rn('V65'), `ketiga, ${deg(7)} (nada pemimpin)`, `naik ke ${deg(1)}: ${rn('I')}`], [rn('V43'), `kelima, ${deg(2)}`, `ke ${deg(1)} atau ${deg(3)}: ${rn('I')} atau ${rn('I6')}`], [rn('V42'), `ketujuh, ${deg(4)}`, `turun ke ${deg(3)}: ${rn('I6')}`]])}
      <p>Kord ketujuh yang dibalikkan dieja lengkap, kesemua empat not. Nada kecenderungannya muncul sekali sahaja, tidak digandakan, dan diselesaikan mengikut kecenderungannya: ketujuh turun selangkah, nada pemimpin naik.</p>
      ${satb(I65, { mark: tendMark(I65), label: `${I65.nums.join(', ')} in ${I65.keyName}` })}
      ${satb(I43, { mark: tendMark(I43), label: `${I43.nums.join(', ')} in ${I43.keyName}` })}
      ${satb(I42, { mark: tendMark(I42), label: `${I42.nums.join(', ')} in ${I42.keyName}` })}
      <p>Dalam ${rn('V42')} ketujuh berada pada bes, jadi bes mesti turun: ${T.show(I42.chords[1][3], false)} ke ${T.show(I42.chords[2][3], false)}, itulah sebabnya ${rn('V42')} menuju ke ${rn('I6')}. Dalam ${rn('V65')} nada pemimpin berada pada bes, suara luar, jadi bes mesti naik ke tonik.</p>`,
    cam: { target: [ST.invA, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'inv', look: {}, scene: 'invA',
    fig: "Tiga balikan V7",
  },
  {
    kicker: '4.5', title: "Kord ketujuh nada pemimpin", sub: "vii°7 dan viiø7",
    body: `
      <p class="lede">Kord ketujuh yang dibina pada nada pemimpin mempunyai dua bentuk: <b>diminished penuh</b> (${rn('viio7')}) dan <b>setengah diminished</b> (${rn('viiø7')}). Dalam minor, dengan nada pemimpin yang dinaikkan, ia diminished penuh; dalam major ia setengah diminished (yang diminished penuh dalam major meminjam ${tex.inline('\\flat\\hat{6}')} daripada minor).</p>
      ${tbl(['key', 'chord', 'notes', 'quality'], [[LT7.keyName, rn('viio7'), T.roman(LT7.key, 'viio7').names.map(n => T.show(n + '4', false)).join(' '), T.QUALITY_NAMES[T.roman(LT7.key, 'viio7').quality]], [LTH.keyName, rn('viiø7'), T.roman(LTH.key, 'viiø7').names.map(n => T.show(n + '4', false)).join(' '), T.QUALITY_NAMES[T.roman(LTH.key, 'viiø7').quality]]])}
      <p>Ia mempunyai dua fungsi:</p>
      <ul>
        <li><b>Dominan</b>: ia menggantikan V atau V7. Ia ialah V7 tanpa akarnya: dalam ${LT7.keyName}, ${T.roman(LT7.key, 'viio7').names.map(n => T.show(n + '4', false)).join(' ')} berkongsi tiga not dengan V7 (${T.roman(LT7.key, 'V7').names.map(n => T.show(n + '4', false)).join(' ')}).</li>
        <li><b>Pemanjangan tonik</b>: antara dua kord tonik, dalam pimpinan suara selangkah, seperti ${rn('i')}–${rn('viio43')}–${rn('i6')}.</li>
      </ul>
      ${satb(LT7, { mark: tendMark(LT7), label: `${LT7.nums.join(', ')} in ${LT7.keyName}` })}
      ${satb(LT43, { mark: tendMark(LT43), label: `${LT43.nums.join(', ')} in ${LT43.keyName}` })}
      <p>Selesaikannya seperti dominan: akar (nada pemimpin) naik ke tonik, ketujuh turun selangkah, dan kelima diminishednya ke dalam menjadi ketiga. Semua balikan dieja lengkap, nada kecenderungan tidak digandakan.</p>
      <p>Dalam ${rn('viiø7')}–${rn('I')}, perhatikan ${deg(2)} dan ${deg(6)}: jika ${deg(6)} berada satu kelima di atas ${deg(2)} dan kedua-duanya turun, ke ${deg(5)} dan ${deg(1)}, ia membentuk kelima selari. Gerakkan ${deg(2)} naik ke ${deg(3)} sebaliknya.</p>
      ${satb(LTH, { mark: tendMark(LTH), label: `${LTH.nums.join(', ')} in ${LTH.keyName}` })}`,
    cam: { target: [ST.invB, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'ltsev', look: {}, scene: 'invB',
    fig: "Ketujuh nada pemimpin",
  },
];

const names = e => e.chords.map(c => c.map(n => T.show(n, false)).join(' ')).join(' → ');
export const PLATES = {
  chorale: { text: `Empat suara melalui ${prog(P)} dalam ${P.keyName}. Setiap suara bergerak ke not terdekat kord seterusnya; soprano naik ${P.chords.map(c => T.show(c[0], false)).join('–')} ke tonik.`, facts: () => [['progression', P.nums.join(' – ')], ['functions', P.fns.join(' – ')], ['cadence', P.cad.name], ['errors', `${P.errors.length}`]] },
  motion: { text: "Dua suara bergerak dari satu kord ke kord seterusnya: selari (arah sama, sela sama), serupa (arah sama), serong (satu bertahan), berlawanan (arah bertentangan).", facts: s => { const m = M.pick(s, 'motion', M.MOTIONS).ex; return [['motion', m.name], ['soprano', m.s.map(n => T.show(n)).join(' → ')], ['bass', m.b.map(n => T.show(n)).join(' → ')], ['intervals', m.ivs.map(i => i.long).join(' → ')]]; } },
  cpsop: { text: "Soprano: kebanyakannya selangkah, beberapa lompatan ketiga atau keempat, berakhir 2̂–1̂.", facts: () => [['notes', CP.s.map(n => T.show(n)).join(' ')], ["sela di atas bes", CP.ivs.map(i => i.gen).join(' ')]] },
  cpbass: { text: "Garis bes: lebih banyak lompatan daripada soprano (keempat di sini), dan setiap not ialah akar atau bes kord yang tersirat.", facts: () => [['notes', CP.b.map(n => T.show(n)).join(' ')], ['implies', CP.nums.join(' ')], ['cadence', CP.cad.name]] },
  voicing: { text: "Kord tonik yang sama dalam kedudukan rapat (suara atas sedekat mungkin) dan kedudukan terbuka.", facts: () => M.SPACING.map(e => [e.name, e.chords[0].map(n => T.show(n)).join(' ')]) },
  ranges: { text: "Setiap suara kekal dalam julatnya sendiri; suara atas kekal dalam lingkungan satu oktaf daripada jirannya.", facts: () => 'SATB'.split('').map(v => [M.VOICE_NAMES[v], M.RANGES[v].map(n => T.show(n)).join('–')]) },
  dchord: { text: "Kord pada staf, anggota yang digandakan merah dan sebarang nada kecenderungan biru.", facts: s => { const e = M.pick(s, 'doubling', M.DOUBLING).ex; return [['chord', `${e.nums[0]} dalam C`], ["S A T B", e.chords[0].map(n => T.show(n)).join(' ')]]; } },
  members: { text: "Setiap suara jatuh ke dalam bekas anggota yang dinyanyikannya. Dua dalam satu bekas ialah penggandaan; nada kecenderungan (biru) tidak pernah digandakan.", facts: s => { const e = M.pick(s, 'doubling', M.DOUBLING).ex; return [['rule', e.name], ...M.MEMBERS.map((m, i) => [m, `${e.count[i]}`]).filter(r => r[1] !== '0')]; } },
  errA: { text: "Setiap pasangan suara dibandingkan dalam kedua-dua kord. Kelima atau oktaf sempurna yang sama dua kali, dengan suara telah bergerak, ke arah yang sama atau bertentangan, ialah kesilapan.", facts: s => { const e = M.pick(s, 'errorsA', M.ERRORS_A).ex; return [['example', e.name], ['chords', names(e)], ['found', e.errors.map(M.errText).join('; ') || 'none']]; } },
  errB: { text: "Semakan lain: kelima dan oktaf tersembunyi dalam suara luar, pertindihan, persilangan, jarak.", facts: s => { const e = M.pick(s, 'errorsB', M.ERRORS_B).ex; return [['example', e.name], ['chords', names(e)], ['found', e.errors.map(M.errText).join('; ')]]; } },
  fnT: { text: "Fungsi tonik: I, dan kord yang berkongsi notanya (vi, iii). Kestabilan.", facts: () => [['chords', M.FN_TILES.T.join(', ')]] },
  fnPD: { text: "Fungsi predominan: IV dan ii, yang membawa ke dominan.", facts: () => [['chords', M.FN_TILES.PD.join(', ')]] },
  fnD: { text: "Fungsi dominan: V, V7 dan vii°, semuanya memegang nada pemimpin, yang menarik ke tonik.", facts: () => [['chords', M.FN_TILES.D.join(', ')]] },
  fnpath: { text: "Frasa melalui fungsi: tonik, predominan, dominan, tonik. Berundur dari D ke PD (V ke IV) ialah retrogresi.", facts: s => { const f = M.fnAt(s), n = M.FN_PATH[f.k]; return [['chord', n], ['function', M.FN_NAMES[M.fnOf(n)]], ['path', M.FN_PATH.map(M.fnOf).join(' ')]]; } },
  cadA: { text: "Kadens autentik: V ke I. Sempurna apabila kedua-duanya dalam kedudukan akar dan soprano berakhir pada 1̂; jika tidak, tidak sempurna.", facts: s => { const e = M.pick(s, 'cadA', M.CAD_A).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['cadence', e.name], ["soprano berakhir pada", `${e.sopDeg}̂`]]; } },
  cadB: { text: "Kadens separuh (berakhir pada V), separuh Phrygian (iv6–V dalam minor), plagal (IV–I) dan mengelirukan (V–vi).", facts: s => { const e = M.pick(s, 'cadB', M.CAD_B).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['cadence', e.name], ['conclusive', e.cad.conclusive ? 'yes' : 'no']]; } },
  v7: { text: "Dominan ketujuh diselesaikan: ketujuhnya turun selangkah, nada pemimpinnya naik ke tonik.", facts: s => { const e = M.pick(s, 'seventh', M.SEVENTH).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
  inv: { text: "V65, V43 dan V42: lengkap, masing-masing dengan bes bergerak selangkah.", facts: s => { const e = M.pick(s, 'invA', M.INV_A).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['bass', e.chords.map(c => T.show(c[3])).join(' → ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
  ltsev: { text: "Ketujuh nada pemimpin: pengganti dominan (atau pemanjangan tonik). Akar naik, ketujuh turun.", facts: s => { const e = M.pick(s, 'invB', M.INV_B).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
};
