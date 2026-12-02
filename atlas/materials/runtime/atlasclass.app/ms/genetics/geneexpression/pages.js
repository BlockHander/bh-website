// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const G = M.GENE, big = x => x.toLocaleString('en-US');
const cod = s => s.match(/.{3}/g).join(' ');

export const PAGES = [
  {
    kicker: "Bab 4", title: "Daripada gen kepada protein", sub: "transkripsi, pemprosesan, translasi",
    body: `
      <p class="lede">Jujukan bes sesuatu gen menjadi jujukan asid amino sesuatu protein dalam dua langkah: <b>transkripsi</b> menyalin DNA menjadi RNA, dan <b>translasi</b> membaca RNA tiga bes pada satu masa.</p>
      <p>Crick menamakan aliran maklumat ini, DNA → RNA → protein, dogma pusat. (Retrovirus dan telomerase menyalin RNA kembali menjadi DNA, tetapi tiada sel yang menterjemah protein kembali menjadi asid nukleik.)</p>
      <p>Bab ini bermula dengan eksperimen yang mengaitkan gen dengan enzim, kemudian mengikuti satu gen melalui transkripsi, pemprosesan RNA, kod genetik dan ribosom.</p>`,
    cam: { target: [ST.tl, 0.4, 0], az: -12, el: 8, dist: 23 }, lit: 'ribosome', look: {}, scene: 'tl',
    fig: "Ribosom membaca kodon",
  },
  {
    kicker: '4.1', title: "Satu gen, satu enzim", sub: "Beadle dan Tatum",
    body: `
      <p class="lede">Pada 1941 George Beadle dan Edward Tatum menyinarkan sinar-X pada kulat roti <i>Neurospora</i> dan mengumpulkan mutan yang tidak lagi dapat tumbuh pada medium minimum, walaupun ia tumbuh jika diberi satu nutrien tertentu.</p>
      <p>Pelajar mereka Adrian Srb dan Norman Horowitz mengasingkan mutan <i>Neurospora</i> yang memerlukan arginina (1944). Setiap satu tumbuh pada arginina; sebahagian juga pada sitrulina; sebahagian pada sitrulina atau ornitina. Tiga kelas, dalam corak di bawah:</p>
      <table class="data">
        <tr><th>mutan</th>${M.PATH.media.map(m => `<th>${m}</th>`).join('')}</tr>
        ${M.MUTANTS.map((mu, m) => `<tr><td>${mu.name}</td>${M.PATH.media.map((_, k) => `<td>${M.grows(m, k) ? 'grows' : '–'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>Corak itu sepadan dengan satu lintasan, ${M.PATH.steps.join(' → ')}, dengan setiap kelas tersekat pada langkah yang berbeza: mutan tumbuh pada apa-apa yang dihasilkan <i>selepas</i> sekatannya. Kelas III tumbuh pada arginina sahaja, jadi ia tersekat pada langkah terakhir; kelas I tumbuh pada ornitina, jadi sekatannya sebelum ornitina.</p>
      <p>Setiap mutasi merosakkan satu gen dan melumpuhkan satu enzim: hipotesis <b>satu gen, satu enzim</b>, kemudian diperhalusi kepada satu gen, satu polipeptida, kerana banyak protein dibina daripada beberapa polipeptida yang dihasilkan oleh gen berbeza, dan sesetengah gen menghasilkan RNA yang tidak pernah ditranslasi.</p>
      <p>Kaedah mereka, menyusun suatu lintasan mengikut perantara yang menyelamatkan mutan tertentu, masih menjadi cara ahli genetik membedah suatu lintasan.</p>`,
    cam: { target: [ST.path, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'plates', look: {}, scene: 'path',
    fig: "Mutan mana tumbuh pada apa",
  },
  {
    kicker: '4.2', title: "Transkripsi", sub: "RNA polimerase menyalin satu untai",
    body: `
      <p class="lede"><b>RNA polimerase</b> terikat pada <b>promoter</b>, membuka heliks dua, dan membina RNA yang pelengkap kepada satu untai, iaitu <b>templat</b>, dengan menambah nukleotida pada hujung 3′ RNA.</p>
      <p>Jadi RNA itu mempunyai jujukan yang sama dengan untai yang satu lagi, untai <b>pengekod</b> (bukan templat), dengan U menggantikan T. Bagi gen dalam bab ini:</p>
      <table class="data">
        <tr><td>untai pengekod</td><td>5′-${cod(G.coding)}-3′</td></tr>
        <tr><td>untai templat</td><td>3′-${cod(G.template)}-5′</td></tr>
        <tr><td>mRNA</td><td>5′-${cod(G.mrna)}-3′</td></tr>
      </table>
      <p>Tidak seperti DNA polimerase, RNA polimerase tidak memerlukan primer. Dalam <i>E. coli</i> satu RNA polimerase, dipandu oleh faktor σ, menemui promoter melalui dua jujukan pendek di hulu tapak mula: kotak −35 (konsensus ${M.PROMOTER.m35}) dan kotak −10 (${M.PROMOTER.m10}), berjarak kira-kira ${M.PROMOTER.spacer} bp. Semakin hampir promoter dengan konsensus, semakin kerap ia memulakan transkripsi.</p>
      <p>Transkripsi berakhir pada <b>terminator</b>. Pada bakteria, yang lazim ialah sepit rambut kaya GC dalam RNA diikuti urutan U, yang melonggarkan hibrid RNA–DNA sehingga ia terurai.</p>
      <p>Eukariot mempunyai tiga RNA polimerase nukleus: I (kebanyakan rRNA), II (mRNA) dan III (tRNA, rRNA 5S). Pol II tidak menemui promoter bersendirian: faktor transkripsi am berhimpun dahulu, banyak promoter pada kotak TATA (konsensus ${M.PROMOTER.tata}) kira-kira 25–30 bp di hulu.</p>`,
    cam: { target: [ST.tx, 0.6, 0], az: 0, el: 3, dist: 25 }, lit: 'rnap', look: {}, scene: 'tx',
    fig: "RNA polimerase bergerak di sepanjang gen",
  },
  {
    kicker: '4.3', title: "Pemprosesan RNA", sub: "tudung, ekor dan penyambungan",
    body: `
      <p class="lede">Transkrip pertama gen eukariot, iaitu pra-mRNA, diproses dalam nukleus sebelum dieksport dan ditranslasi.</p>
      <p><b>Tudung 5′:</b> 7-metilguanosina yang bercantum pada nukleotida pertama melalui titian trifosfat 5′–5′ yang luar biasa. Ia melindungi hujung 5′ dan membantu ribosom menemui mRNA.</p>
      <p><b>Ekor poli(A) 3′:</b> RNA dipotong selepas isyarat AAUAAA dan kira-kira ${M.SPLICE.tail} A ditambah, tanpa templat. Ekor itu membantu eksport dan menentukan tempoh hayat mRNA.</p>
      <p><b>Penyambungan:</b> gen terbahagi kepada <b>ekson</b>, yang dikekalkan, dan <b>intron</b>, yang dibuang. Spliceosom, yang terdiri daripada RNA kecil dan protein, mengenali intron melalui GU pada hujung 5′nya, AG pada hujung 3′nya dan A titik cabang di antaranya, melingkarkannya keluar sebagai lariat dan menyambung ekson.</p>
      <p>Dalam rajah, pra-mRNA sepanjang ${big(M.PRE_NT)} nukleotida (ekson ${M.SPLICE.exons.join(', ')}; intron ${M.SPLICE.introns.join(', ')}) menjadi mRNA sepanjang ${M.EXON_NT} ditambah tudung dan ekor. Dalam gen manusia, intron biasanya jauh melebihi ekson.</p>
      <p><b>Penyambungan alternatif</b> menyambung ekson berbeza daripada gen yang sama, jadi satu gen boleh menghasilkan beberapa protein. Lebih 90% gen manusia berbilang ekson disambung lebih daripada satu cara. Gen dengan <i>k</i> ekson pilihan, setiap satu masuk atau keluar, mempunyai 2<sup><i>k</i></sup> mRNA yang mungkin. Rekodnya ialah <i>Dscam</i> lalat buah, dengan gugusan ${M.DSCAM_CLUSTERS.join(', ')} ekson alternatif, satu dipilih daripada setiap gugusan: ${M.DSCAM_CLUSTERS.join(' × ')} = ${big(M.DSCAM)} protein yang mungkin.</p>
      <p>mRNA bakteria tiada tudung, intron jarang ditemui, dan translasi boleh bermula semasa RNA masih dibina (4.6).</p>`,
    cam: { target: [ST.splice, 0.3, 0], az: 0, el: 3, dist: 22 }, lit: 'introns', look: {}, scene: 'splice',
    fig: "Intron dibuang, ekson disambung",
  },
  {
    kicker: '4.4', title: "Kod genetik", sub: "tiga bes bagi setiap asid amino",
    body: `
      <p class="lede">Empat bes mesti mengeja dua puluh asid amino. Pasangan hanya memberikan 4<sup>2</sup> = 16 perkataan; triplet memberikan 4<sup>3</sup> = 64, cukup dengan ruang berlebihan.</p>
      <p>Pada 1961 Crick, Brenner dan rakan sekerja menunjukkan bahawa kod itu dibaca dalam triplet, daripada titik mula yang tetap, tanpa jurang. Dalam gen fag, penambahan atau pelupusan satu bes (anjakan bingkai) memusnahkannya, tetapi tiga penambahan, atau tiga pelupusan, yang berdekatan sering memulihkannya.</p>
      <p>Pada tahun yang sama Marshall Nirenberg dan Heinrich Matthaei memasukkan RNA sintetik, poli(U), ke dalam sistem translasi tanpa sel dan memperoleh polifenilalanina: UUU bermaksud Phe. Menjelang 1966 kesemua 64 kodon telah ditentukan.</p>
      <table class="data">
        <tr><td>kodon</td><td>64</td></tr>
        <tr><td>kodon bermakna</td><td>${M.SENSE}, bagi 20 asid amino</td></tr>
        <tr><td>kodon henti</td><td>${M.STOPS.join(', ')}</td></tr>
        <tr><td>kodon mula</td><td>AUG (Met)</td></tr>
      </table>
      <p>Kod itu <b>merosot</b> (berlebihan): kebanyakan asid amino mempunyai beberapa kodon, Leu dan Ser dan Arg enam setiap satu, Met dan Trp satu. Kodon seerti biasanya berbeza pada bes ketiga. Kod itu <b>hampir universal</b>: mitokondria dan beberapa organisma membaca satu atau dua kodon secara berbeza.</p>
      <p>Setiap segmen RNA boleh dibaca dalam tiga <b>bingkai bacaan</b>; kodon mula memilih satu. Rajah membaca satu jujukan dalam tiga cara:</p>
      <table class="data">
        ${M.FRAMES.map((fr, k) => `<tr><td>bingkai ${k + 1}</td><td>${fr.join('-')}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.code, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'codons', look: {}, scene: 'code',
    fig: "Satu jujukan, tiga bingkai",
  },
  {
    kicker: '4.5', title: "Translasi", sub: "ribosom dan tRNA",
    body: `
      <p class="lede"><b>Ribosom</b> bergerak di sepanjang mRNA 5′ → 3′, satu kodon pada satu masa, dan menyambung asid amino yang dibawa kepadanya oleh <b>RNA pemindah</b>.</p>
      <p>Setiap tRNA mempunyai <b>antikodon</b>, tiga bes yang berpasangan dengan kodon, secara antiselari, dan membawa asid amino yang sepadan pada hujung 3′nya. Enzim yang dipanggil aminoasil-tRNA sintetase, satu bagi setiap asid amino, melekatkan asid amino yang betul pada tRNA yang betul: merekalah, bukan ribosom, yang melakukan penyahkodan.</p>
      <p>Sel memerlukan kurang daripada 61 jenis tRNA, kerana pemasangan pada bes ketiga kodon adalah longgar, iaitu <b>goyangan</b>. G pada kedudukan pertama (5′) antikodon berpasangan dengan C atau U; inosina (I) di situ berpasangan dengan U, C atau A.</p>
      <p>Ribosom ialah dua subunit rRNA dan protein: 30S dan 50S pada bakteria (bersama 70S), 40S dan 60S pada eukariot (80S). Tiga tapak tRNA terletak di antara kedua-duanya:</p>
      <table class="data">
        <tr><td>tapak A</td><td>aminoasil-tRNA yang masuk</td></tr>
        <tr><td>tapak P</td><td>tRNA yang memegang rantai yang sedang tumbuh</td></tr>
        <tr><td>tapak E</td><td>tRNA kosong, dalam perjalanan keluar</td></tr>
      </table>
      <p><b>Permulaan:</b> subunit kecil, tRNA pemula (Met; formil-Met pada bakteria) dan kodon mula berhimpun, kemudian subunit besar bercantum. <b>Pemanjangan:</b> satu tRNA memasuki tapak A; rRNA subunit besar, sejenis ribozim, memindahkan rantai ke asid aminonya; ribosom melangkah satu kodon. <b>Penamatan:</b> faktor pelepas membaca kodon henti dan rantai dibebaskan.</p>
      <p>mRNA dalam rajah, 5′-${cod(G.mrna)}-3′, menghasilkan ${G.protein.join('-')}. Setiap asid amino memerlukan ${M.TL.bondsPerAA} ikatan bertenaga tinggi: 2 untuk mengecas tRNAnya, 1 GTP untuk membawanya masuk, 1 untuk bergerak ke hadapan. Ribosom bakteria menambah kira-kira ${M.TL.rateBact.join('–')} asid amino sesaat; ribosom eukariot, beberapa sahaja.</p>`,
    cam: { target: [ST.tl, 0.3, 0], az: 0, el: 3, dist: 21 }, lit: 'trnas', look: {}, scene: 'tl',
    fig: "Pemanjangan, kodon demi kodon",
  },
  {
    kicker: '4.6', title: "Banyak salinan serentak", sub: "transkripsi dan translasi berpasangan",
    body: `
      <p class="lede">Bakteria tidak mempunyai nukleus, jadi ribosom melekat pada mRNA semasa RNA polimerase masih membinanya.</p>
      <p>Pada 1970 Oscar Miller dan rakan sekerja menyebarkan gen <i>E. coli</i> pada grid mikroskop elektron dan melihat gambaran yang sama seperti dalam rajah: seuntai DNA dengan RNA polimerase di sepanjangnya, satu mRNA tergantung pada setiap satu, lebih panjang apabila polimerase semakin jauh bergerak, dan setiap mRNA bertatahkan ribosom.</p>
      <p>Rangkaian ribosom pada satu mRNA ialah <b>poliribosom</b> (polisom). mRNA eukariot juga membawa polisom, dalam sitoplasma, selepas diproses dan dieksport.</p>
      <p>Gandingan membolehkan bakteria mengawal gen melalui translasinya semasa ia ditranskripsi, seperti dalam pengecilan operon <i>trp</i> (bab 5). Ia juga bermaksud mRNA bakteria berumur pendek, selalunya beberapa minit sahaja, jadi protein yang dihasilkan sel mengikut transkripsinya dengan rapat.</p>
      <table class="data">
        <tr><th></th><th>bakteria</th><th>eukariot</th></tr>
        <tr><td>tempat translasi</td><td>semasa ditranskripsi</td><td>sitoplasma, selepas eksport</td></tr>
        <tr><td>tudung dan ekor</td><td>tiada</td><td>ada</td></tr>
        <tr><td>intron</td><td>jarang</td><td>lazim</td></tr>
        <tr><td>gen bagi setiap mRNA</td><td>selalunya beberapa (operon)</td><td>biasanya satu</td></tr>
      </table>`,
    cam: { target: [ST.poly, -0.2, 0], az: 0, el: 3, dist: 24 }, lit: 'polysomes', look: {}, scene: 'poly',
    fig: "Polimerase diikuti ribosom",
  },
];

export const PLATES = {
  mrna: { text: "mRNA, dibaca 5′ → 3′ dalam kodon.", facts: () => [['mRNA', cod(G.mrna)], ['protein', G.protein.join('-')]] },
  ribosome: { text: "Ribosom: subunit kecil pada mRNA dan subunit besar di atasnya, dengan tapak A, P dan E bagi tRNA di antara kedua-duanya.", facts: s => [["kodon pada tapak P", `${M.tlStep(s.c) + 1} of ${M.TL.codons}`], ['bacteria', "30S + 50S = 70S"], ['eukaryotes', "40S + 60S = 80S"]] },
  trnas: { text: "tRNA (biru). Yang tiba sepadan dengan kodon pada tapak A; yang pada tapak P memegang rantai; yang kosong keluar dari E.", facts: () => [["kodon bermakna", `${M.SENSE}`], ['pairing', "antikodon dengan kodon, antiselari"]] },
  chain: { text: "Polipeptida, asid amino pertama (Met) gelap, bertambah satu asid amino bagi setiap kodon.", facts: s => [["setakat ini", G.protein.slice(0, Math.min(M.tlStep(s.c) + 1, G.protein.length)).join('-')]] },
  pathway: { text: "Lintasan arginina: setiap anak panah ialah tindak balas yang dimangkinkan oleh satu enzim, hasil satu gen.", facts: () => [['steps', M.PATH.steps.join(' → ')]] },
  plates: { text: "Setiap kelas mutan pada setiap medium. Mutan tumbuh pada mana-mana perantara yang dihasilkan selepas langkahnya yang tersekat.", facts: () => M.MUTANTS.map((mu, m) => [mu.name, M.PATH.media.filter((_, k) => M.grows(m, k)).join(', ')]) },
  txDNA: { text: "Gen: untai pengekod di atas, untai templat di bawah. Hanya templat yang dibaca.", facts: () => [["pengekodan 5′→3′", G.coding], ["templat 3′→5′", G.template]] },
  promoter: { text: "Promoter (biru), tempat polimerase terikat dan DNA mula terbuka, dan terminator (kelabu), tempat ia melepaskan diri.", facts: () => [["kotak −35", M.PROMOTER.m35], ["kotak −10", M.PROMOTER.m10], ["kotak TATA", M.PROMOTER.tata]] },
  rnap: { text: "RNA polimerase memegang gelembung DNA tidak berpasangan yang terbuka dan menambah ribonukleotida pada hujung 3′ RNA.", facts: s => [['transcribed', `${Math.round(100 * M.txU(s.c))}%`], ["memerlukan primer", 'no']] },
  txRNA: { text: "Transkrip, tumbuh daripada hujung 5′nya keluar dari polimerase.", facts: () => [['mRNA', G.mrna]] },
  exons: { text: "Ekson (merah), dikekalkan dan disambung hujung ke hujung.", facts: () => [['exons', `${M.SPLICE.exons.join(' + ')} = ${M.EXON_NT} nt`]] },
  introns: { text: "Intron, dilingkarkan keluar dan dibuang oleh spliceosom. Setiap satu bermula dengan GU dan berakhir dengan AG.", facts: () => [['introns', `${M.SPLICE.introns.join(' + ')} nt`], ['pre-mRNA', `${big(M.PRE_NT)} nt`]] },
  capTail: { text: "Tudung 5′ (bebola biru) dan ekor poli(A) (untai biru), ditambah dalam nukleus.", facts: () => [['cap', "7-metilguanosina, 5′–5′"], ['tail', `≈ ${M.SPLICE.tail} A`]] },
  frameRNA: { text: "mRNA pendek. Tiada apa-apa di dalamnya yang menandakan tempat satu kodon berakhir dan kodon berikutnya bermula.", facts: () => [['sequence', M.FRAME_SEQ]] },
  codons: { text: "Kodon bagi bingkai yang sedang dibaca, berselang-seli putih dan biru, dengan asid amino yang dimaksudkan setiap satu di bawahnya.", facts: s => { const k = M.frameAt(s.c); return [['frame', `${k + 1}`], ['reads', M.FRAMES[k].join('-')]]; } },
  polyDNA: { text: "Gen bakteria, promoternya di sebelah kiri.", facts: () => [['nucleus', 'none']] },
  polymerases: { text: "RNA polimerase mengikuti satu sama lain di sepanjang gen. Semakin jauh, semakin panjang mRNA di belakangnya.", facts: () => [["kelihatan", `${M.POLY.rnas}`]] },
  polysomes: { text: "Ribosom (biru) melekat pada setiap mRNA yang sedang tumbuh: translasi bermula sebelum transkripsi selesai.", facts: () => [['seen', "Miller, Hamkalo dan Thomas, 1970"]] },
};
