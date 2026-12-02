// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count and frequency comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pct = (x, d = 1) => `${(100 * x).toFixed(d)}%`;

export const PAGES = [
  {
    kicker: "Bab 7", title: "Genetik populasi dan kuantitatif", sub: "gen dalam populasi, dan sifat yang berbeza secara beransur",
    body: `
      <p class="lede">Mendel mengikuti satu kacukan pada satu masa. Genetik populasi mengikuti setiap salinan sesuatu gen dalam populasi, dan bertanya apa yang menyebabkan frekuensinya berubah dari satu generasi ke generasi berikutnya.</p>
      <p>Empat daya mengubahnya: mutasi, migrasi, pemilihan semula jadi dan hanyutan genetik. Tanpanya, Hardy dan Weinberg menunjukkan, frekuensi kekal. Bab ini mengira alel, menguji keseimbangan itu, kemudian menambah pembiakan dalam, pemilihan dan hanyutan satu demi satu, dan berakhir dengan sifat seperti ketinggian, yang ditentukan oleh banyak gen dan persekitaran bersama.</p>`,
    cam: { target: [ST.freq, 0, 0], az: -10, el: 8, dist: 26 }, lit: 'genotypes', look: {}, scene: 'freq',
    fig: "Daripada genotip kepada alel",
  },
  {
    kicker: '7.1', title: "Frekuensi alel", sub: "mengira salinan",
    body: `
      <p class="lede"><b>Populasi</b>, dalam genetik, ialah sekumpulan individu yang mengawan sesama sendiri. <b>Kolam gen</b>nya ialah setiap alel yang mereka bawa. Kumpulan darah MN sesuai untuk pengiraan: alel <i>M</i> dan <i>N</i> kodominan, jadi setiap genotip boleh dibaca terus.</p>
      <table class="data">
        <tr><th>genotip</th><th>orang</th><th>frekuensi genotip</th></tr>
        ${['MM', 'MN', 'NN'].map(g => `<tr><td><i>${g}</i></td><td>${M.MN[g]}</td><td>${(M.MN[g] / M.N_PEOPLE).toFixed(3)}</td></tr>`).join('')}
      </table>
      <p>Dalam sampel hipotesis ${M.N_PEOPLE.toLocaleString('en-US')} orang ini terdapat ${(2 * M.N_PEOPLE).toLocaleString('en-US')} alel. Setiap orang <i>MM</i> membawa dua <i>M</i>, setiap orang <i>MN</i> satu:</p>
      <p class="eq">p = (2 × ${M.MN.MM} + ${M.MN.MN}) / ${2 * M.N_PEOPLE} = ${M.P_M},   q = 1 − p = ${M.Q_N.toFixed(4)}</p>
      <p>Setara, p ialah frekuensi <i>MM</i> campur separuh frekuensi <i>MN</i>. Dalam rajah, setiap orang ialah palang dengan dua separuh, satu bagi setiap alel; separuh itu kemudian disusun mengikut alel. Frekuensi alel ialah apa yang diwariskan kepada generasi seterusnya, kerana setiap gamet membawa satu alel.</p>`,
    cam: { target: [ST.freq, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'alleles', look: {}, scene: 'freq',
    fig: "Mengira alel",
  },
  {
    kicker: '7.2', title: "Hukum Hardy–Weinberg", sub: "p² + 2pq + q² = 1",
    body: `
      <p class="lede">Pada 1908, G. H. Hardy dan Wilhelm Weinberg masing-masing menunjukkan bahawa dengan pengawanan rawak, frekuensi alel tidak berubah dengan sendirinya, dan frekuensi genotip menjadi tetap dalam kadar tertentu selepas satu generasi.</p>
      <p>Jika gamet bertemu secara rawak, ovum <i>A</i> bertemu sperma <i>A</i> dengan kebarangkalian p × p. Jadi genotipnya ialah <b>p²</b> <i>AA</i>, <b>2pq</b> <i>Aa</i> dan <b>q²</b> <i>aa</i>, dan ini menghasilkan gamet dengan <i>A</i> pada p² + pq = p semula. Itu benar apabila populasi besar, pengawanan rawak, dan tiada mutasi, migrasi atau pemilihan. Setiap andaian yang dilanggar ialah daya yang mengubah frekuensi, dan itulah yang menjadikan hukum ini garis asas.</p>
      <p>Rajah memplot tiga kadar itu terhadap p. Heterozigot paling banyak pada p = ½. Apabila alel jarang, hampir semua salinannya berada dalam heterozigot. Fibrosis sista menjejaskan kira-kira 1 dalam ${M.CF.births.toLocaleString('en-US')} kelahiran pada orang berketurunan Eropah utara, jadi q² = 1/${M.CF.births.toLocaleString('en-US')}, q = ${M.CF_Q}, dan pembawa ialah 2pq = ${pct(M.CF_CARRIER)}, kira-kira 1 dalam ${Math.round(1 / M.CF_CARRIER)}: kira-kira ${Math.round(M.CF_CARRIER / M.CF_Q ** 2)} kali ganda lebih ramai pembawa daripada orang yang terjejas.</p>
      <p><b>Gen terpaut-X.</b> Lelaki mempunyai satu X, jadi bahagian lelaki yang terjejas ialah q itu sendiri. Buta warna merah–hijau menjejaskan kira-kira ${pct(M.XL.q, 0)} lelaki berketurunan Eropah; perempuan memerlukan dua salinan, jadi kira-kira q² = ${pct(M.XL.q ** 2, 2)} terjejas.</p>`,
    cam: { target: [ST.hw, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'hwHet', look: {}, scene: 'hw',
    fig: "Frekuensi genotip berbanding p",
  },
  {
    kicker: '7.3', title: "Menguji Hardy–Weinberg", sub: "ujian χ², satu darjah kebebasan",
    body: `
      <p class="lede">Adakah sesuatu sampel sepadan dengan kadar Hardy–Weinberg? Anggarkan p daripada sampel, hitung kiraan dijangka, dan bandingkannya dengan χ².</p>
      <table class="data">
        <tr><th>genotip</th><th>cerapan</th><th>dijangka</th><th>(O − E)²/E</th></tr>
        ${['MM', 'MN', 'NN'].map((k, i) => `<tr><td><i>${k}</i></td><td>${M.MN[k]}</td><td>${['Np²', '2Npq', 'Nq²'][i]} = ${M.EXPECTED[k].toFixed(1)}</td><td>${((M.MN[k] - M.EXPECTED[k]) ** 2 / M.EXPECTED[k]).toFixed(3)}</td></tr>`).join('')}
      </table>
      <p>χ² = ${M.CHI2.toFixed(2)}. Terdapat tiga kelas, tetapi darjah kebebasan ialah 3 − 1 − 1 = ${M.DF}: satu hilang kerana kiraan mesti berjumlah N, dan satu lagi kerana p dianggarkan daripada data yang sama. Nilai genting 5% bagi 1 df ialah ${M.CRIT}, jadi sampel itu sepadan.</p>
      <p>Kesepadanan yang lemah menunjukkan andaian yang dilanggar. Terlalu sedikit heterozigot mencadangkan pembiakan dalam, atau sampel yang mencampurkan populasi dengan frekuensi berbeza (<b>kesan Wahlund</b>). Terlalu sedikit satu homozigot boleh bermakna pemilihan terhadapnya, sebelum sampel diambil.</p>`,
    cam: { target: [ST.chi, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'expected', look: {}, scene: 'chi',
    fig: "Cerapan dan dijangka",
  },
  {
    kicker: '7.4', title: "Pembiakan dalam", sub: "pengawanan sesama saudara",
    body: `
      <p class="lede">Saudara berkongsi alel yang diwarisi daripada nenek moyang sepunya, jadi anak mereka lebih kerap homozigot. <b>Pekali pembiakan dalam</b> F ialah kebarangkalian bahawa dua alel seseorang pada sesuatu lokus adalah serupa melalui keturunan, salinan satu alel nenek moyang.</p>
      <p>Untuk mencari F, kesan setiap gelung daripada satu ibu atau bapa naik ke nenek moyang sepunya dan turun ke ibu atau bapa yang lain. Jika n orang berada pada gelung (anak tidak dikira), peluang satu alel diwariskan sepanjang gelung ialah (½)<sup>n</sup>. Bagi sepupu pertama, setiap gelung mempunyai ${M.LOOP} orang dan terdapat dua datuk atau nenek:</p>
      <p class="eq">F = 2 × (½)<sup>${M.LOOP}</sup> = 1/16</p>
      <p>(Jika nenek moyang sepunya itu sendiri terbiak dalam, setiap sebutan didarab dengan 1 + F<sub>A</sub>.) Pembiakan dalam memindahkan genotip daripada heterozigot kepada homozigot tanpa mengubah frekuensi alel:</p>
      <p class="eq">P(<i>aa</i>) = q² + Fpq</p>
      <p>Bagi alel resesif pada q = ${M.INB.q}, anak pasangan rawak ialah <i>aa</i> dengan kebarangkalian ${M.pAA(M.INB.q, 0).toFixed(4)}; anak sepupu pertama, ${M.pAA(M.INB.q, M.F_COUSIN).toFixed(6)}, kira-kira ${M.INB_RATIO.toFixed(1)} kali ganda lebih kerap. Semakin jarang alel itu, semakin besar nisbahnya, itulah sebabnya gangguan resesif yang jarang muncul secara tidak seimbang dalam kalangan anak saudara-mara. Kehilangan kecergasan yang menyusul ialah <b>kemurungan pembiakan dalam</b>. Pendebungaan sendiri mengurangkan separuh heterozigot setiap generasi.</p>`,
    cam: { target: [ST.inb, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'loopA', look: {}, scene: 'inb',
    fig: "Dua gelung, F = 1/16",
  },
  {
    kicker: '7.5', title: "Pemilihan semula jadi", sub: "kecergasan dan perubahan dalam q",
    body: `
      <p class="lede"><b>Kecergasan</b> w sesuatu genotip ialah sumbangan relatifnya kepada generasi seterusnya. Jika <i>AA</i>, <i>Aa</i> dan <i>aa</i> mempunyai kecergasan w<sub>AA</sub>, w<sub>Aa</sub>, w<sub>aa</sub>, satu generasi pemilihan memberikan</p>
      <p class="eq">q′ = (pq w<sub>Aa</sub> + q² w<sub>aa</sub>) / w̄,   w̄ = p² w<sub>AA</sub> + 2pq w<sub>Aa</sub> + q² w<sub>aa</sub></p>
      <p><b>Alel maut resesif</b> (w<sub>aa</sub> = 0) menurun sebagai q<sub>t</sub> = q₀/(1 + tq₀). Daripada ${M.LETHAL.q0} ia menjadi ${M.qLethal(10).toFixed(3)} selepas 10 generasi, tetapi untuk berkurang separuh daripada q diperlukan 1/q generasi, jadi alel yang jarang bersembunyi dalam heterozigot dan merosot dengan sangat perlahan. Alel maut dominan pula hilang dalam satu generasi. Alel berbahaya yang jarang kekal pada keseimbangan antara mutasi baharu dan pemilihan, kira-kira q̂ = √(μ/s) bagi alel resesif: ${M.Q_MUTSEL} untuk μ = 10<sup>−6</sup> dan alel maut.</p>
      <p><b>Kelebihan heterozigot</b> (overdominan) mengekalkan kedua-dua alel. Dengan kecergasan 1 − s, 1, 1 − t, q menetap pada q̂ = s/(s + t); dalam rajah s = ${M.HETADV.s}, t = ${M.HETADV.t}, q̂ = ${M.Q_HAT}. Kes buku teks ialah sel sabit: di kawasan yang ada malaria, pembawa <i>Hb<sup>A</sup>Hb<sup>S</sup></i> dilindungi daripada malaria teruk manakala orang <i>Hb<sup>S</sup>Hb<sup>S</sup></i> menghidap penyakit sel sabit, dan alel <i>Hb<sup>S</sup></i> kekal lazim.</p>
      <p><b>Migrasi</b> (aliran gen) mencampurkan populasi: jika pecahan m setiap generasi datang daripada populasi dengan frekuensi Q, q′ = (1 − m)q + mQ, dan perbezaan mengecil dengan faktor 1 − m setiap generasi.</p>`,
    cam: { target: [ST.sel, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'hetAdv', look: {}, scene: 'sel',
    fig: "Dua jenis pemilihan",
  },
  {
    kicker: '7.6', title: "Hanyutan genetik", sub: "kebetulan dalam populasi kecil",
    body: `
      <p class="lede">Alel setiap generasi ialah sampel daripada generasi sebelumnya. Dalam populasi kecil, sampel boleh menyimpang jauh, jadi frekuensi berubah-ubah secara rawak: <b>hanyutan genetik</b>.</p>
      <p>Rajah menjalankan ${M.DRIFT.pops} populasi yang masing-masing terdiri daripada ${M.DRIFT.N} individu (${2 * M.DRIFT.N} alel setiap satu), semuanya bermula pada p = ${M.DRIFT.p0}, selama ${M.DRIFT.gens} generasi. Setiap satu hanyut sehingga alel itu <b>tetap</b> (p = 1) atau <b>hilang</b> (p = 0), selepas itu tiada apa-apa yang berubah. Menjelang akhir, ${M.FIXED} tetap, ${M.LOST} hilang dan ${M.DRIFT.pops - M.FIXED - M.LOST} masih bersegregasi. Populasi menjadi berbeza antara satu sama lain, masing-masing kehilangan kepelbagaian, namun purata merentasinya kekal hampir ${M.DRIFT.p0}: peluang sesuatu alel akhirnya tetap ialah frekuensinya sekarang. Mutasi neutral baharu bermula pada 1/(2N), jadi hampir selalu hilang; yang jarang menjadi tetap mengambil kira-kira 4N generasi.</p>
      <p>Yang penting ialah <b>saiz populasi berkesan</b> N<sub>e</sub>, biasanya lebih kecil daripada bilangan sebenar. Dengan bilangan jantan dan betina pembiak yang tidak sama, N<sub>e</sub> = 4N<sub>m</sub>N<sub>f</sub>/(N<sub>m</sub> + N<sub>f</sub>): ${M.NE_EX.m} jantan dan ${M.NE_EX.f} betina menghasilkan N<sub>e</sub> = ${M.ne(M.NE_EX.m, M.NE_EX.f)}, bukan ${M.NE_EX.m + M.NE_EX.f}.</p>
      <p><b>Kesan pengasas</b> ialah hanyutan apabila beberapa orang memulakan populasi baharu: sindrom Ellis–van Creveld, bentuk kerdil resesif yang jarang, jauh lebih lazim dalam kalangan Amish Old Order di Daerah Lancaster, keturunan sekumpulan kecil pengasas. <b>Leher botol</b> ialah kejatuhan mendadak dalam bilangan: anjing laut gajah utara diburu sehingga mungkin tinggal 20 ekor pada 1890-an, dan populasi besar hari ini mempunyai kepelbagaian genetik yang sangat sedikit.</p>`,
    cam: { target: [ST.drift, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'paths', look: {}, scene: 'drift',
    fig: "Sepuluh populasi yang hanyut",
  },
  {
    kicker: '7.7', title: "Sifat kuantitatif", sub: "banyak gen, kebolehwarisan, dan sambutan terhadap pemilihan",
    body: `
      <p class="lede">Ketinggian, hasil dan tekanan darah berbeza secara selanjar. Ia ialah sifat <b>kuantitatif</b> (poligen): banyak gen, masing-masing dengan kesan kecil, serta persekitaran.</p>
      <p>Pada 1909, Herman Nilsson-Ehle mengacukkan gandum merah dan putih. Warna bijirin mengikut tiga gen dengan alel adiktif: n gen sedemikian memberikan ${M.classes(3)} = 2n + 1 kelas warna dalam F₂, kedua-dua hujung masing-masing (¼)<sup>n</sup> = 1/${1 / M.extreme(3)}. Dengan lebih banyak gen dan sedikit hingar persekitaran, kelas-kelas itu menjadi kabur menjadi lengkung loceng.</p>
      <p>Varians sifat itu terbahagi sebagai V<sub>P</sub> = V<sub>G</sub> + V<sub>E</sub>, dan V<sub>G</sub> = V<sub>A</sub> + V<sub>D</sub> + V<sub>I</sub> (adiktif, dominan, interaksi). <b>Kebolehwarisan erti luas</b> ialah H² = V<sub>G</sub>/V<sub>P</sub>; <b>erti sempit</b> h² = V<sub>A</sub>/V<sub>P</sub> ialah bahagian yang menjadikan zuriat menyerupai ibu bapa. Ia dianggarkan daripada keserupaan saudara-mara, misalnya kembar: h² ≈ 2(r<sub>MZ</sub> − r<sub>DZ</sub>). Kebolehwarisan terpakai kepada satu populasi dalam satu persekitaran. Ia tidak menjelaskan mengapa dua kumpulan berbeza.</p>
      <p>Pembiak baka meramalkan <b>sambutan terhadap pemilihan</b> dengan</p>
      <p class="eq">R = h²S</p>
      <p>dengan S, perbezaan pemilihan, ialah sejauh mana min ibu bapa yang dipilih melebihi min populasi. Dalam rajah (hipotesis), populasi mempunyai min ${M.QT.mean}, ${Math.round(M.SHARE * 100)}% teratas dibiakkan, dengan min ${M.QT.sel}, jadi S = ${M.S_DIFF}; dengan h² = ${M.QT.h2}, purata zuriat ialah ${M.QT.mean} + ${M.RESP} = ${M.QT.mean + M.RESP}. Gen di sebalik sifat sedemikian ditemui sebagai <b>QTL</b> (lokus sifat kuantitatif) melalui pemetaan, dan pada manusia melalui kajian perkaitan seluruh genom (8.5).</p>`,
    cam: { target: [ST.quant, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'offspring', look: {}, scene: 'quant',
    fig: "R = h²S",
  },
];

export const PLATES = {
  genotypes: { text: "Orang dalam sampel, sebagai palang bersaiz mengikut bilangan: MM, MN dan NN. Dua separuh setiap palang ialah dua alel.", facts: () => ['MM', 'MN', 'NN'].map(g => [g, `${M.MN[g]}`]) },
  alleles: { text: "Alel yang sama disusun: M (merah) dan N (biru).", facts: () => [['M', `${2 * M.MN.MM + M.MN.MN} daripada ${2 * M.N_PEOPLE}, p = ${M.P_M}`], ['N', `${2 * M.MN.NN + M.MN.MN}, q = ${M.Q_N.toFixed(4)}`]] },
  hwHom: { text: "Homozigot pada keseimbangan Hardy–Weinberg: p² dan q².", facts: s => { const p = M.hwP(s.c), f = M.hw(p); return [['p', p.toFixed(2)], ['AA', f.AA.toFixed(3)], ['aa', f.aa.toFixed(3)]]; } },
  hwHet: { text: "Heterozigot, 2pq: tertinggi, ½, apabila p = ½.", facts: s => { const p = M.hwP(s.c); return [['p', p.toFixed(2)], ["Aa", M.hw(p).Aa.toFixed(3)]]; } },
  observed: { text: "Kiraan genotip dalam sampel.", facts: () => ['MM', 'MN', 'NN'].map(k => [k, `${M.MN[k]}`]) },
  expected: { text: "Kiraan yang diramalkan Hardy–Weinberg daripada p sampel itu sendiri.", facts: () => [...['MM', 'MN', 'NN'].map(k => [k, M.EXPECTED[k].toFixed(1)]), ['χ²', `${M.CHI2.toFixed(2)} (df ${M.DF})`]] },
  family: { text: "Perkahwinan sepupu pertama: ibu bapa sepupu itu ialah adik-beradik lelaki dan perempuan.", facts: () => [["F anak mereka", '1/16']] },
  loopA: { text: "Satu lorong dari sepupu ke sepupu melalui datuk: lima orang, jadi (½)⁵.", facts: () => [["orang pada gelung", `${M.LOOP}`], ['contribution', '1/32']] },
  loopB: { text: "Lorong kedua, melalui nenek: satu lagi (½)⁵.", facts: () => [["orang pada gelung", `${M.LOOP}`], ['contribution', '1/32']] },
  lethal: { text: "Alel maut resesif: aa tidak pernah membiak, tetapi pembawa menyembunyikannya.", facts: s => { const t = M.selT(s.c); return [['generation', `${Math.round(t)}`], ['q', M.at(M.LETHAL_PATH, t).toFixed(3)]]; } },
  hetAdv: { text: "Alel yang dikekalkan oleh kelebihan heterozigot, meningkat daripada jarang kepada titik keseimbangannya.", facts: s => { const t = M.selT(s.c); return [['generation', `${Math.round(t)}`], ['q', M.at(M.HETADV_PATH, t).toFixed(3)], ['q̂', `${M.Q_HAT}`]]; } },
  paths: { text: "Setiap garisan ialah frekuensi alel satu populasi: merah jika berakhir tetap, biru jika hilang, kelabu jika masih bersegregasi.", facts: () => [['fixed', `${M.FIXED}`], ['lost', `${M.LOST}`], ["masih bersegregasi", `${M.DRIFT.pops - M.FIXED - M.LOST}`]] },
  meanLine: { text: "Purata sepuluh populasi, yang tidak digerakkan oleh hanyutan secara puratanya.", facts: () => [['start', `${M.DRIFT.p0}`]] },
  population: { text: "Sifat dalam populasi: lengkung loceng.", facts: () => [['mean', `${M.QT.mean}`], ["sisihan piawai", `${M.QT.sd}`]] },
  selected: { text: "Ibu bapa yang dipilih untuk dibiakkan: semua yang berada di atas titik potong.", facts: () => [['cut-off', M.TRUNC.toFixed(1)], ['share', `${Math.round(M.SHARE * 100)}%`], ["min mereka", `${M.QT.sel}`], ['S', `${M.S_DIFF}`]] },
  offspring: { text: "Zuriat mereka: beranjak hanya h² daripada kelebihan ibu bapa.", facts: () => [['h²', `${M.QT.h2}`], ['R', `${M.RESP}`], ['mean', `${M.QT.mean + M.RESP}`]] },
};
