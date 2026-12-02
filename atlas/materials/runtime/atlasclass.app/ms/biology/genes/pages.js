// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const G = M.GENE, cod = s => M.codons(s).join(' ');
const sp = s => s.match(/.{1,3}/g).join(' ');
const mutRow = m => {
  const wc = M.codons(M.MUT.wt), mc = M.codons(m.seq), j = Math.floor(m.at / 3);
  return `<tr><td>${m.name}</td><td>${wc[j]} → ${mc[j]}</td><td>${m.protein.join('-')}${m.protein.length < M.WT_PROTEIN.length ? ' (stop)' : ''}</td></tr>`;
};
const gelRows = M.LADDER.map(bp => `<td>${M.migrate(bp).toFixed(1)}</td>`).join('');

export const PAGES = [
  {
    kicker: "Bab 6", title: "Ekspresi dan pengawalaturan gen", sub: "daripada DNA kepada protein",
    body: `
      <p class="lede">Gen ialah jujukan DNA yang urutan basnya mengeja suatu RNA, dan lazimnya suatu protein. Untuk mengekspresikannya ada dua langkah: <b>transkripsi</b>, DNA kepada RNA, dan <b>translasi</b>, RNA kepada protein.</p>
      <p>Rajah ini ialah sebahagian heliks berganda yang berputar. Dua untainya dipegang bersama oleh pasangan bes di tengah, dan urutan bes itulah maklumatnya.</p>
      <p>Bab ini mengikuti maklumat tersebut: bagaimana DNA dibina (6.1) dan disalin (6.2), bagaimana gen dibaca menjadi RNA (6.3) dan menjadi protein (6.4), bagaimana sel memutuskan gen yang akan dibaca (6.5, 6.6), apa yang berlaku apabila jujukan berubah (6.7), dan bagaimana makmal memotong, menyalin dan mengasingkan DNA (6.8).</p>`,
    cam: { target: [ST.dna, 0.2, 0], az: 14, el: 10, dist: 32 }, lit: 'pairs', look: {}, scene: 'dna',
    fig: "Heliks berganda",
  },
  {
    kicker: '6.1', title: "DNA dan RNA", sub: "Struktur DNA dan RNA",
    body: `
      <p class="lede">DNA, dan RNA pada sesetengah virus, ialah maklumat boleh diwarisi bagi sesuatu sel. Kedua-duanya ialah rantai <b>nukleotida</b>: gula, fosfat dan bes bernitrogen.</p>
      <p>Gula dan fosfat berselang-seli membentuk <b>tulang belakang</b>. Setiap untai mempunyai arah: hujung <b>5′</b> dengan fosfat bebas dan hujung <b>3′</b> dengan –OH bebas pada gula. Dua untai DNA berjalan dalam arah bertentangan, iaitu <b>antiselari</b>, dan berpintal menjadi heliks berganda.</p>
      <p>Bes berpasangan di tengah melalui ikatan hidrogen: <b>A dengan T</b> (dua ikatan) dan <b>G dengan C</b> (tiga). A dan G ialah <b>purina</b>, dengan dua gelang; C, T dan U ialah <b>pirimidina</b>, dengan satu. Setiap pasangan terdiri daripada satu purina dan satu pirimidina, jadi heliks mengekalkan lebar yang sama (kira-kira 2 nm), berputar sekali setiap ${M.HELIX.turn} pasangan bes.</p>
      <p><b>Hukum Chargaff.</b> Disebabkan pemasangan itu, DNA beruntai dua mempunyai A = T dan G = C. Jika sampel mengandungi ${M.CHARGAFF.A}% A, ia mengandungi ${M.CHARGAFF.T}% T, dan baki ${100 - 2 * M.CHARGAFF.A}% dibahagi sama rata: ${M.CHARGAFF.G}% G dan ${M.CHARGAFF.C}% C.</p>
      <table class="data">
        <tr><th></th><th>DNA</th><th>RNA</th></tr>
        <tr><td>gula</td><td>deoksiribosa</td><td>ribosa</td></tr>
        <tr><td>bes</td><td>A, T, G, C</td><td>A, U, G, C</td></tr>
        <tr><td>untai</td><td>dua, heliks berganda</td><td>biasanya satu</td></tr>
      </table>
      <p>Prokariot menyimpan DNA dalam satu kromosom <b>membulat</b>; eukariot dalam beberapa kromosom <b>linear</b>, dililit pada protein histon dalam nukleus. Kedua-duanya boleh membawa <b>plasmid</b>: DNA kecil, membulat, berdwiuntai di luar kromosom.</p>`,
    cam: { target: [ST.dna, -0.4, 0], az: -8, el: 6, dist: 30 }, lit: 'backbone', look: {}, scene: 'dna',
    fig: "DNA dan seutas RNA",
  },
  {
    kicker: '6.2', title: "Menyalin DNA", sub: "replikasi",
    body: `
      <p class="lede">Replikasi bersifat <b>separa konservatif</b>: setiap heliks berganda baharu mengekalkan satu untai lama dan memperoleh satu untai baharu, dibina padanya sebagai templat melalui pemasangan bes.</p>
      <p>Pada <b>garpu replikasi</b>, <b>helikase</b> membuka heliks induk dan memutuskan ikatan hidrogen antara bes. <b>Topoisomerase</b>, di hadapan garpu, melonggarkan pintalan yang disebabkan oleh pembukaan itu.</p>
      <p><b>DNA polimerase</b> menambah nukleotida hanya pada hujung 3′ sesuatu untai, jadi untai baharu hanya memanjang 5′→3′. Ia juga tidak boleh memulakan untai daripada kosong: ia memerlukan <b>primer RNA</b> pendek (biru) untuk membina padanya.</p>
      <p>Kedua-dua templat berjalan dalam arah bertentangan, jadi dua untai baharu (merah) dibina dengan cara berbeza:</p>
      <table class="data">
        <tr><th></th><th>untai peneraju</th><th>untai mengekor</th></tr>
        <tr><td>arah</td><td>menuju garpu</td><td>menjauhi garpu</td></tr>
        <tr><td>dibina</td><td>secara berterusan, satu primer</td><td>dalam kepingan, satu primer setiap satu</td></tr>
      </table>
      <p>Kepingan untai mengekor ialah <b>serpihan Okazaki</b>. Primer RNA-nya digantikan dengan DNA, dan <b>DNA ligase</b> menutup celah antaranya menjadi satu untai berterusan.</p>
      <p>DNA polimerase juga menyemak bacaan, jadi ralat replikasi jarang berlaku, walaupun tidak pernah sifar: ralat yang tinggal ialah mutasi (6.7).</p>`,
    cam: { target: [ST.fork, 0, 0], az: -4, el: 8, dist: 42 }, lit: 'lagging', look: {}, scene: 'fork',
    fig: "Garpu replikasi",
  },
  {
    kicker: '6.3', title: "DNA kepada RNA", sub: "transkripsi dan pemprosesan RNA",
    body: `
      <p class="lede">Dalam <b>transkripsi</b>, RNA polimerase membuka DNA pada suatu gen dan membina salinan RNA bagi satu untai.</p>
      <p>Ia melekat pada <b>promoter</b>, membaca <b>untai templat</b> 3′→5′, dan membina RNA 5′→3′, dengan memasangkan A dengan U, T dengan A, G dengan C dan C dengan G. Ia berhenti pada terminator. RNA itu mempunyai jujukan <b>untai pengekod</b> yang satu lagi, dengan U menggantikan T.</p>
      <table class="data">
        <tr><th>untai pengekod 5′→3′</th><td>${sp(G.coding)}</td></tr>
        <tr><th>untai templat 3′→5′</th><td>${sp(G.template)}</td></tr>
        <tr><th>mRNA 5′→3′</th><td>${cod(G.mrna)}</td></tr>
      </table>
      <p>Tiga jenis RNA terlibat dalam pembuatan protein: <b>mRNA</b> membawa mesej gen; <b>tRNA</b> membawa asid amino; <b>rRNA</b> membentuk teras ribosom.</p>
      <p><b>Pemprosesan.</b> Dalam eukariot, transkrip pertama, iaitu pra-mRNA, diubah suai dalam nukleus sebelum keluar: <b>topi 5′</b> (nukleotida guanina yang diubah suai) dan <b>ekor poli-A</b> ditambah, melindunginya dan membantu translasinya, manakala <b>intron</b> dibuang dan <b>ekson</b> disambung. Pra-mRNA di bawah ialah ${M.PRE_NT} nukleotida; jumlah eksonnya ialah ${M.EXON_NT}.</p>
      <p>Melalui <b>sambatan alternatif</b>, satu gen boleh menghasilkan mRNA berbeza, dan seterusnya protein berbeza, bergantung pada ekson yang dikekalkan.</p>`,
    cam: { target: [ST.tx, -0.2, 0], az: -4, el: 6, dist: 38 }, lit: 'transcript', look: {}, scene: 'tx',
    fig: "Transkripsi, kemudian percantuman",
  },
  {
    kicker: '6.4', title: "RNA kepada protein", sub: "translasi",
    body: `      <p class="lede">Dalam <b>translasi</b>, ribosom membaca mRNA tiga bes pada satu masa, satu <b>kodon</b> bagi setiap asid amino.</p>
      <p><b>Permulaan.</b> Subunit kecil mengikat mRNA dan mencari <b>kodon mula</b>, AUG; tRNA pertama, yang membawa metionina, berpasangan dengannya; subunit besar bercantum.</p>
      <p><b>Pemanjangan.</b> Setiap tRNA mempunyai <b>antikodon</b> yang berpasangan dengan satu kodon, dan membawa asid amino bagi kodon itu. Suatu tRNA baharu memasuki tapak A; ribosom menyambungkan rantai yang memanjang kepada asid aminonya melalui <b>ikatan peptida</b>; ribosom bergerak satu kodon ke arah hujung 3′, dan tRNA kosong keluar dari tapak E.</p>
      <p><b>Penamatan.</b> Pada <b>kodon henti</b> (UAA, UAG, UGA) tiada tRNA yang berpasangan; suatu faktor pembebasan membebaskan polipeptida.</p>
      <table class="data">
        <tr><th>mRNA</th>${M.codons(G.mrna).map(c => `<td>${c}</td>`).join('')}</tr>
        <tr><th>asid amino</th>${M.codons(G.mrna).map(c => `<td>${M.CODE[c]}</td>`).join('')}</tr>
      </table>
      <p>Kod dibaca daripada jadual kod genetik, dan ia hampir <b>sejagat</b>: kodon yang sama bermaksud asid amino yang sama dalam bakteria dan dalam manusia, itulah sebabnya gen manusia boleh diekspreskan dalam bakteria. Kod ini juga berlebihan: 61 kodon untuk 20 asid amino.</p>
      <p>Dalam prokariot, ribosom menterjemah mRNA semasa ia masih ditranskripsi. <b>Retrovirus</b> seperti HIV menjalankan aliran secara terbalik dahulu: transkriptase balikannya menyalin RNA virus kepada DNA, yang bercantum dengan genom perumah.</p>`,
    cam: { target: [ST.tl, 0.9, 0], az: -6, el: 8, dist: 34 }, lit: 'trna', look: {}, scene: 'tl',
    fig: "Ribosom bergerak sepanjang mRNA",
  },
  {
    kicker: '6.5', title: "Menghidupkan dan mematikan gen", sub: "pengawalaturan ekspresi gen",
    body: `      <p class="lede">Sel tidak mengekspreskan semua gennya sepanjang masa. <b>Jujukan pengawalatur</b> dalam DNA mengikat <b>protein pengawalatur</b>, yang meningkatkan atau menurunkan transkripsi.</p>
      <p><b>Operon <i>lac</i></b> pada <i>E. coli</i> ialah sebuah <b>operon</b>: gen untuk satu tugas (menggunakan laktosa) di bawah satu promoter dan satu <b>operator</b>, ditranskripsi menjadi satu mRNA. Ia <b>teraruh</b>, biasanya mati:</p>
      <table class="data">
        <tr><th>keadaan</th><th>represor</th><th><i>lacZYA</i></th></tr>
        ${M.LAC_CASES.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p><b>Represor</b>, yang dihasilkan oleh gen berasingan <i>lacI</i>, duduk pada operator dan menghalang RNA polimerase. Apabila laktosa hadir, alolaktosa (dihasilkan daripadanya) mengikat represor dan mengubah bentuknya; ia tertanggal, dan gen ditranskripsi. (Transkripsi paling kuat apabila glukosa juga kurang.)</p>
      <p><b>Operon <i>trp</i></b> bersifat <b>boleh ditindas</b>, biasanya hidup. Represornya dihasilkan dalam keadaan tidak aktif; apabila triptofan banyak, triptofan mengikatnya, represor mengikat operator, dan gen untuk menghasilkan triptofan dimatikan.</p>
      <p><b>Perubahan epigenetik</b> mengawal atur gen tanpa mengubah jujukan. <b>Asetilasi</b> histon melonggarkan DNA pada histon itu dan membolehkan transkripsi; <b>metilasi</b> DNA biasanya membisukannya. Tanda ini boleh diterbalikkan, dan boleh diwarisi apabila sel membahagi.</p>`,
    cam: { target: [ST.lac, 0.8, 0], az: -4, el: 7, dist: 38 }, lit: 'repressor', look: {}, scene: 'lac',
    fig: "Operon lac",
  },
  {
    kicker: '6.6', title: "Satu genom, banyak jenis sel", sub: "ekspresi gen dan pengkhususan sel",
    body: `      <p class="lede">Hampir setiap sel dalam badan anda mempunyai gen yang sama. Sel berbeza kerana ia mengekspreskan gen yang berbeza.</p>
      <p>Gen eukariot dihidupkan oleh <b>faktor transkripsi</b>. Faktor am membantu RNA polimerase mengikat <b>promoter</b>. <b>Pengaktif</b> khusus mengikat <b>pemantap</b>, yang mungkin terletak beribu-ribu bes jauhnya; DNA membengkok supaya pengaktif menyentuh jentera pada promoter, dan transkripsi meningkat. Represor mengikat dan menghalangnya.</p>
      <p>Dalam rajah: kromatin termampat dan senyap; kumpulan asetil (merah) melonggarkan histon; pengaktif (biru) mengikat pemantap, DNA membentuk gelung, dan mRNA dihasilkan.</p>
      <table class="data">
        <tr><th>sel</th>${M.TISSUES.genes.map(g => `<th>${g}</th>`).join('')}</tr>
        ${Object.entries(M.TISSUES.cells).map(([c, on]) => `<tr><td>${c}</td>${on.map(x => `<td>${x ? 'on' : '—'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>Setiap jenis sel mempunyai set faktor transkripsinya sendiri, maka set gen dan proteinnya yang aktif sendiri. Gen yang berkongsi jujukan pengawalatur bertindak balas kepada faktor yang sama, jadi satu isyarat boleh menghidupkan seluruh program serentak.</p>
      <p>Ekspresi juga diselaraskan selepas transkripsi: <b>RNA kecil</b> (seperti mikroRNA) berpasangan dengan mRNA tertentu dan menghalang translasinya atau menyebabkannya dimusnahkan.</p>`,
    cam: { target: [ST.spec, 0.8, 0], az: -4, el: 7, dist: 38 }, lit: 'enhancer', look: {}, scene: 'spec',
    fig: "Penggalak gelung ke promoter",
  },
  {
    kicker: '6.7', title: "Apabila jujukan berubah", sub: "mutasi",
    body: `      <p class="lede"><b>Mutasi</b> ialah perubahan pada jujukan DNA. Ia boleh mengubah protein yang dihasilkan oleh gen, dan seterusnya fenotip.</p>
      <p>Rajah ini mengubah mRNA ${cod(M.MUT.wt)}, yang mengekod ${M.WT_PROTEIN.join('-')}:</p>
      <table class="data">
        <tr><th>mutasi</th><th>kodon</th><th>protein</th></tr>
        ${M.MUTANTS.map(mutRow).join('')}
      </table>
      <p>Penggantian <b>senyap</b> menukar kodon kepada kodon lain bagi asid amino yang sama. Penggantian <b>missens</b> mengubah satu asid amino: GAG → GUG, glutamat kepada valina, ialah mutasi sel sabit dalam hemoglobin. Penggantian <b>nonsens</b> menghasilkan kodon henti dan memendekkan protein. Sisipan atau pemadaman satu bes ialah <b>anjakan bingkai</b>: setiap kodon selepasnya dibaca dalam bingkai yang salah.</p>
      <p>Mutasi timbul daripada ralat dalam replikasi atau pembaikan, dan daripada sinaran serta bahan kimia. Ia rawak terhadap apa yang diperlukan oleh organisma; kesannya mungkin memudaratkan, neutral atau bermanfaat bergantung pada persekitaran. Ia ialah sumber asal variasi genetik.</p>
      <p>Seluruh kromosom juga berubah: <b>ketakdisjungan</b> dalam meiosis memberikan gamet kromosom tambahan atau kekurangan kromosom, seperti dalam trisomi 21 (sindrom Down). Bakteria juga memperoleh gen secara sisi: <b>transformasi</b> (mengambil DNA), <b>transduksi</b> (dibawa oleh virus), <b>konjugasi</b> (sel ke sel) dan <b>transposisi</b> (gen bergerak dalam genom).</p>`,
    cam: { target: [ST.mut - 0.5, 0.3, 0], az: -4, el: 6, dist: 34 }, lit: 'mutant', look: {}, scene: 'mut',
    fig: "Empat mutasi bagi satu gen",
  },
  {
    kicker: '6.8', title: "Membaca dan menyalin DNA", sub: "bioteknologi",
    body: `      <p class="lede">Empat kaedah makmal berpunca daripada apa itu DNA.</p>
      <p><b>Elektroforesis gel</b> mengasingkan DNA mengikut saiz. DNA bersifat negatif (fosfatnya), jadi dalam medan elektrik ia bergerak ke arah hujung +; gel menahan cebisan panjang lebih daripada yang pendek, jadi yang paling pendek bergerak paling jauh. Suatu <b>tangga</b> saiz yang diketahui dijalankan di sebelah sampel. Jarak berkurang secara sekata dengan logaritma saiz:</p>
      <table class="data">
        <tr><th>saiz (bp)</th>${M.LADDER.map(b => `<td>${b}</td>`).join('')}</tr>
        <tr><th>jarak (mm)</th>${gelRows}</tr>
      </table>
      <p>Satu jalur ${M.UNKNOWN.d} mm dari telaga terletak di antara jalur 500 dan 300 bp; membacanya pada garis memberikan kira-kira ${Math.round(M.sizeAt(M.UNKNOWN.d) / 10) * 10} bp. Dalam rajah, jalur sampel tempat kejadian jenayah sepadan dengan jalur suspek 2.</p>
      <p><b>PCR</b> (tindak balas berantai polimerase) menyalin suatu bahagian DNA yang dipilih: panaskan hingga ${M.PCR.steps[0][1]} °C untuk memisahkan untai, sejukkan hingga kira-kira ${M.PCR.steps[1][1]} °C supaya primer mengikat pada kedua-dua sisi sasaran, kemudian ${M.PCR.steps[2][1]} °C supaya DNA polimerase tahan haba memanjangkannya. Setiap kitaran menggandakan sasaran: ${M.PCR.cycles} kitaran mengubah satu salinan menjadi ${M.copies(M.PCR.cycles)}, dan 30 kitaran menjadi kira-kira ${(M.copies(30) / 1e9).toFixed(2)} bilion.</p>
      <p><b>Transformasi bakteria</b> memasukkan gen ke dalam bakteria pada plasmid, selalunya dengan gen rintangan antibiotik supaya hanya sel yang bertransformasi tumbuh pada plat yang mengandungi antibiotik.</p>
      <p><b>Penjujukan DNA</b> membaca susunan bes.</p>`,
    cam: { target: [ST.bio + 0.6, 0, 0], az: -4, el: 6, dist: 36 }, lit: 'bands', look: {}, scene: 'bio',
    fig: "Gel, dan PCR menggandakan",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const deg = c => `${Math.round(M.mod(M.helixTurn(c) * 180 / Math.PI, 360))}°`;
const tlNow = s => { const S = M.tlState(s.c), c = M.codons(G.mrna); return { S, A: S.stage === 'init' ? '—' : c[S.p + 1], chain: G.protein.slice(0, S.chain).join('-') }; };
const lacNow = s => M.lacState(s.c);
const specNow = s => M.specState(s.c);
export const PLATES = {
  backbone: { text: "Setiap tulang belakang terdiri daripada gula, fosfat, gula, fosfat. Fosfat membawa cas negatif. Satu untai berjalan 5′→3′ dari kiri ke kanan, yang satu lagi dari kanan ke kiri.", facts: s => [['strands', "2, antiselari"], ['turned', deg(s.c)]] },
  pairs: { text: "A berpasangan dengan T melalui dua ikatan hidrogen, G dengan C melalui tiga. Setiap pasangan terdiri daripada satu purina (A, G: dua cincin) dan satu pirimidina (T, C: satu cincin).", facts: () => [["pasangan bes ditunjukkan", M.HELIX.seq.length], ["setiap pusingan", M.HELIX.turn], ["kenaikan setiap pasangan", `${M.HELIX.rise} nm`]] },
  rna: { text: "RNA biasanya untai tunggal: ribosa menggantikan deoksiribosa, urasil (U) menggantikan timina. Ia melipat pada dirinya sendiri dan bukannya berpasangan dengan untai pasangan.", facts: () => [['sequence', M.GENE.mrna.slice(0, 14)], ['strands', 1]] },
  parent: { text: "Dua untai lama, yang dibuka lilitannya. Setiap satu ialah templat: bes-besnya menentukan nukleotida yang ditambah bertentangan dengannya.", facts: () => [["bes templat ditunjukkan", 'grey'], ["dikekalkan dalam setiap heliks baharu", "1 untai lama"]] },
  leading: { text: "Untai yang dibina ke arah fork, secara berterusan, daripada satu primer. Templatnya berjalan 3′→5′ ke arah fork.", facts: () => [['grows', "5′→3′, menuju garpu"], ['primers', '1']] },
  lagging: { text: "Untai yang dibina menjauhi fork, dalam serpihan Okazaki yang pendek, setiap satu daripada primernya sendiri, kemudian disambung oleh ligase.", facts: s => { const k = Math.floor(s.c / M.FORK.T), o = M.okazaki(k, s.c); return [['grows', "5′→3′, menjauhi garpu"], ["serpihan terbaharu", `${Math.round(100 * (o.right - o.left) / M.FORK.frag)}% siap`]]; } },
  primer: { text: "DNA polimerase tidak dapat memulakan untai baharu; ia hanya boleh memanjangkannya. Primer RNA pendek memberinya hujung 3′ untuk dipanjangkan. Primer kemudian diganti dengan DNA.", facts: () => [["terdiri daripada", 'RNA'], ["pada untai lembap", "satu bagi setiap serpihan"]] },
  pol: { text: "DNA polimerase menambah nukleotida pada hujung 3′ untai baharu, memadankan setiap satu dengan templat, dan menyemak semula semasa bergerak.", facts: () => [['direction', "untai baharu 5′→3′"], ['needs', "templat dan primer"]] },
  helicase: { text: "Helikase membuka lilitan heliks berganda pada fork, memisahkan untai dengan memutuskan ikatan hidrogen antara pasangan bes.", facts: () => [['breaks', "ikatan hidrogen antara bes"]] },
  topo: { text: "Pembukaan lilitan melilit lebih DNA di hadapan fork. Topoisomerase memotong, membuka lilitan dan menyambungnya semula, meredakan tegasan.", facts: () => [['acts', "di hadapan garpu"]] },
  ligase: { text: "Sebaik sahaja primer diganti, jurang kekal pada tulang belakang antara dua serpihan. DNA ligase menutupnya dengan ikatan kovalen.", facts: () => [['joins', "Serpihan Okazaki"]] },
  template: { text: "Hanya satu untai gen dibaca: untai templat, 3′→5′. Untai yang lain, untai pengekod, mempunyai jujukan yang sama dengan RNA, dengan T bagi U.", facts: () => [["pengekodan 5′→3′", sp(G.coding)], ["templat 3′→5′", sp(G.template)]] },
  rnap: { text: "RNA polimerase mengikat promoter, membuka gelembung DNA, dan menambah nukleotida RNA 5′→3′. Tidak seperti DNA polimerase, ia tidak memerlukan primer.", facts: s => { const t = M.txState(s.c); return [["RNA terhasil", `${Math.round(t.u * G.mrna.length)} daripada ${G.mrna.length} nt`]]; } },
  transcript: { text: "RNA memanjang dari hujung 5′nya; setiap nukleotida baharu berpasangan dengan templat semasa ditambah, kemudian RNA tertanggal.", facts: s => { const t = M.txState(s.c), k = Math.round(t.u * G.mrna.length); return [["setakat ini", G.mrna.slice(0, k) || '—']]; } },
  splice: { text: "Pra-mRNA eukariot diproses dalam nukleus: tudung 5′ dan ekor poli-A ditambah, intron dipotong dan ekson disambung.", facts: s => [['pre-mRNA', `${M.PRE_NT} nt`], ["ekson dikekalkan", `${M.EXON_NT} nt`], ["intron dibuang", `${M.PRE_NT - M.EXON_NT} nt`], ['spliced', `${Math.round(100 * M.spliceU(s.c))}%`]] },
  mrna: { text: "Mesej, dibaca 5′→3′ dari kodon mula AUG, dalam kodon tidak bertindih yang terdiri daripada tiga bes.", facts: () => [['codons', cod(G.mrna)], ['protein', G.protein.join('-')]] },
  ribosome: { text: "Dua subunit yang terdiri daripada rRNA dan protein. Tapak A menerima tRNA yang masuk, tapak P memegang tRNA bersama rantai, tapak E ialah jalan keluar.", facts: s => { const n = tlNow(s); return [['stage', { init: 'initiation', elong: 'elongation', term: 'termination' }[n.S.stage]], ["kodon di tapak A", n.A]]; } },
  trna: { text: "Setiap tRNA membawa satu asid amino dan mempunyai antikodon yang saling melengkapi dengan kodon asid amino itu.", facts: s => { const n = tlNow(s); return [["kodon di tapak A", n.A], ['brings', n.A === '—' ? '—' : M.CODE[n.A] === 'Stop' ? "tiada: faktor pembebasan" : M.CODE[n.A]]]; } },
  chain: { text: "Polipeptida memanjang dari hujung amino (N)nya; setiap asid amino disambungkan pada rantai oleh ikatan peptida yang dibentuk dalam ribosom.", facts: s => [["setakat ini", tlNow(s).chain]] },
  lacdna: { text: "Operon lac: satu promoter dan satu operator, kemudian lacZ, lacY dan lacA, semuanya ditranskripsi bersama menjadi satu mRNA. lacI, dengan promoternya sendiri, menghasilkan repressor.", facts: s => [['transcription', lacNow(s).txOn ? 'on' : 'off']] },
  operator: { text: "Jujukan DNA pendek di antara promoter dan gen. Apabila repressor terikat padanya, RNA polimerase tidak dapat melaluinya.", facts: s => [['repressor', lacNow(s).off > 0.5 ? 'off' : 'bound']] },
  lacgenes: { text: "lacZ mengekodkan β-galaktosidase (memecahkan laktosa kepada glukosa dan galaktosa), lacY mengekodkan permease (membenarkan laktosa masuk), lacA mengekodkan transasetilase.", facts: s => [["sedang ditranskripsi", lacNow(s).txOn ? 'yes' : 'no']] },
  repressor: { text: "Dihasilkan sepanjang masa oleh lacI. Bersendirian, ia terikat pada operator. Apabila alolaktosa terikat, bentuknya berubah dan ia melepaskan operator.", facts: s => { const L = lacNow(s); return [["alolaktosa terikat", L.bound ? 'yes' : 'no'], ["pada operator", L.off > 0.5 ? 'no' : 'yes']]; } },
  lactose: { text: "Apabila laktosa masuk, sedikit ditukar kepada alolaktosa, iaitu induser: isyarat yang menghidupkan operon.", facts: s => [['lactose', lacNow(s).lact > 0.5 ? 'present' : 'absent']] },
  lacpol: { text: "RNA polimerase terikat pada promoter; ia hanya boleh bergerak ke dalam gen apabila operator bebas.", facts: s => [['transcribing', lacNow(s).txOn ? 'yes' : 'no']] },
  lacmrna: { text: "Satu mRNA membawa ketiga-tiga gen (poliistronik), jadi protein gen-gen itu dihasilkan bersama.", facts: () => [["gen padanya", "lacZ, lacY, lacA"]] },
  chromatin: { text: "Dalam eukariot, DNA dililit pada protein histon sebagai nukleosom. Kromatin yang padat sukar dicapai oleh RNA polimerase.", facts: s => [['state', specNow(s).open > 0.5 ? 'loosened' : 'condensed']] },
  acetyl: { text: "Kumpulan asetil yang ditambah pada histon melemahkan cengkamannya pada DNA; kromatin menjadi longgar dan gen boleh ditranskripsi. Ini perubahan epigenetik: boleh diterbalikkan, dan jujukan tidak berubah.", facts: s => [['acetylated', specNow(s).open > 0.5 ? 'yes' : 'no']] },
  enhancer: { text: "Faktor transkripsi khusus, iaitu pengaktif, terikat pada penggalak (enhancer) yang jauh dari gen. DNA membentuk gelung supaya ia dapat bersentuhan dengan kompleks polimerase pada promoter.", facts: s => [["pengaktif terikat", specNow(s).loop > 0.5 ? 'yes' : 'no'], ["DNA bergelung", `${Math.round(100 * specNow(s).loop)}%`]] },
  specpol: { text: "RNA polimerase dan faktor transkripsi am berkumpul pada promoter. Tanpa pengaktif, transkripsi berlaku dengan perlahan, jika ada pun.", facts: s => [['transcribing', specNow(s).tx && specNow(s).loop > 0.9 ? 'yes' : 'no']] },
  specmrna: { text: "mRNA bagi gen ini dihasilkan hanya dalam sel yang mempunyai pengaktif, dan hanya semasa kromatin terbuka.", facts: s => [["dihasilkan sekarang", specNow(s).tx && specNow(s).loop > 0.9 ? 'yes' : 'no']] },
  codons: { text: "mRNA normal, dibahagikan kepada kodon bermula dari AUG.", facts: () => [['codons', cod(M.MUT.wt)], ['protein', M.WT_PROTEIN.join('-')]] },
  mutant: { text: "mRNA yang sama dengan satu bes berubah, atau satu bes ditambah. Bes merah ialah mutasi.", facts: s => { const m = M.mutState(s.c).m; return [['mutation', m.name], ['sequence', cod(m.seq)]]; } },
  protein: { text: "Setiap manik ialah satu asid amino; manik merah berbeza daripada protein normal.", facts: s => { const m = M.mutState(s.c).m; return [['normal', M.WT_PROTEIN.join('-')], ['mutant', m.protein.join('-')]]; } },
  gel: { text: "Sampel dimuatkan dalam telaga di hujung −. Apabila arus dihidupkan, DNA, yang bercas negatif, bergerak ke hujung + melalui jaringan gel.", facts: s => [['run', `${Math.round(100 * M.gelU(s.c))}%`]] },
  bands: { text: "Setiap jalur ialah banyak cebisan DNA dengan panjang yang sama. Cebisan yang lebih pendek bergerak lebih jauh.", facts: () => M.LANES.slice(1).map(L => [L.name, L.bands.join(', ') + ' bp']) },
  ladder: { text: "Cebisan dengan panjang yang diketahui, dijalankan dalam gel yang sama, untuk membaca saiz cebisan yang lain.", facts: () => M.LADDER.map(b => [`${b} bp`, `${M.migrate(b).toFixed(1)} mm`]) },
  pcr: { text: "Panaskan untuk mengasingkan untai, sejukkan supaya primer terikat, suamkan supaya polimerase memanjangkan: setiap kitaran menggandakan sasaran.", facts: s => { const n = Math.min(Math.floor(M.pcrCycle(s.c)), M.PCR.cycles); return [['cycles', n], ['copies', M.copies(n)]]; } },
};
export const PRACTICE = {};   // the paid questions are in problems/genes.mjs
