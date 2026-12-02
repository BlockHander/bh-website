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
    kicker: "Bab 6", title: "Ekspresi dan regulasi gen", sub: "dari DNA ke protein",
    body: `
      <p class="lede">Gen adalah suatu segmen DNA yang urutan basanya menyusun RNA, dan biasanya protein. Pengekspresiannya melalui dua langkah: <b>transkripsi</b>, dari DNA ke RNA, dan <b>translasi</b>, dari RNA ke protein.</p>
      <p>Gambar ini adalah potongan heliks ganda yang berputar. Kedua untainya disatukan oleh pasangan basa di tengah, dan urutan basa itulah informasinya.</p>
      <p>Bab ini mengikuti informasi tersebut: bagaimana DNA disusun (6.1) dan disalin (6.2), bagaimana gen dibaca menjadi RNA (6.3) dan menjadi protein (6.4), bagaimana sel menentukan gen mana yang dibaca (6.5, 6.6), apa yang terjadi saat urutan berubah (6.7), dan bagaimana laboratorium memotong, menyalin, dan memilah DNA (6.8).</p>`,
    cam: { target: [ST.dna, 0.2, 0], az: 14, el: 10, dist: 32 }, lit: 'pairs', look: {}, scene: 'dna',
    fig: "Heliks ganda",
  },
  {
    kicker: '6.1', title: "DNA dan RNA", sub: "Struktur DNA dan RNA",
    body: `
      <p class="lede">DNA, dan pada sebagian virus RNA, adalah informasi terwariskan dari sebuah sel. Keduanya berupa rantai <b>nukleotida</b>: gula, fosfat, dan basa nitrogen.</p>
      <p>Gula dan fosfat berselang-seling membentuk <b>tulang punggung</b>. Setiap untai punya arah: ujung <b>5′</b> dengan fosfat bebas dan ujung <b>3′</b> dengan gugus –OH bebas pada gula. Kedua untai DNA berjalan berlawanan arah, yaitu <b>antiparalel</b>, dan terpilin menjadi heliks ganda.</p>
      <p>Basa berpasangan di tengah melalui ikatan hidrogen: <b>A dengan T</b> (dua ikatan) dan <b>G dengan C</b> (tiga ikatan). A dan G adalah <b>purin</b>, dengan dua cincin; C, T, dan U adalah <b>pirimidin</b>, dengan satu cincin. Setiap pasangan terdiri dari satu purin dan satu pirimidin, sehingga lebar heliks tetap sama (sekitar 2 nm), dan berputar sekali setiap ${M.HELIX.turn} pasangan basa.</p>
      <p><b>Aturan Chargaff.</b> Karena pasangan basa itu, DNA untai ganda memiliki A = T dan G = C. Jika suatu sampel mengandung ${M.CHARGAFF.A}% A, maka ia mengandung ${M.CHARGAFF.T}% T, dan sisa ${100 - 2 * M.CHARGAFF.A}% terbagi sama: ${M.CHARGAFF.G}% G dan ${M.CHARGAFF.C}% C.</p>
      <table class="data">
        <tr><th></th><th>DNA</th><th>RNA</th></tr>
        <tr><td>gula</td><td>deoksiribosa</td><td>ribosa</td></tr>
        <tr><td>basa</td><td>A, T, G, C</td><td>A, U, G, C</td></tr>
        <tr><td>untai</td><td>dua, heliks ganda</td><td>biasanya satu</td></tr>
      </table>
      <p>Prokariota menyimpan DNA-nya dalam satu kromosom <b>sirkular</b>; eukariota dalam beberapa kromosom <b>linear</b>, yang melilit protein histon di dalam nukleus. Keduanya dapat membawa <b>plasmid</b>: DNA untai ganda kecil berbentuk lingkaran di luar kromosom.</p>`,
    cam: { target: [ST.dna, -0.4, 0], az: -8, el: 6, dist: 30 }, lit: 'backbone', look: {}, scene: 'dna',
    fig: "DNA, dan seuntai RNA",
  },
  {
    kicker: '6.2', title: "Menyalin DNA", sub: "replikasi",
    body: `
      <p class="lede">Replikasi bersifat <b>semikonservatif</b>: setiap heliks ganda baru mempertahankan satu untai lama dan mendapat satu untai baru, yang dibangun di atasnya sebagai cetakan melalui pasangan basa.</p>
      <p>Pada <b>garpu replikasi</b>, <b>helikase</b> membuka heliks induk dengan memutus ikatan hidrogen antarbasa. <b>Topoisomerase</b>, di depan garpu, mengurangi puntiran yang ditimbulkan oleh pembukaan itu.</p>
      <p><b>DNA polimerase</b> menambahkan nukleotida hanya pada ujung 3′ suatu untai, sehingga untai baru hanya memanjang 5′→3′. Enzim ini juga tidak bisa memulai untai dari nol: ia memerlukan <b>primer RNA</b> pendek (biru) sebagai tempat membangun.</p>
      <p>Kedua cetakan berjalan berlawanan arah, sehingga kedua untai baru (merah) dibuat dengan cara berbeda:</p>
      <table class="data">
        <tr><th></th><th>untai pemandu</th><th>untai tertinggal</th></tr>
        <tr><td>arah</td><td>menuju garpu</td><td>menjauhi garpu</td></tr>
        <tr><td>dibuat</td><td>kontinu, satu primer</td><td>berpotong-potong, masing-masing satu primer</td></tr>
      </table>
      <p>Potongan-potongan untai tertinggal disebut <b>fragmen Okazaki</b>. Primer RNA-nya diganti dengan DNA, dan <b>DNA ligase</b> menutup celah di antaranya menjadi satu untai kontinu.</p>
      <p>DNA polimerase juga memeriksa dan mengoreksi, sehingga kesalahan replikasi jarang terjadi, meski tidak pernah nol: kesalahan yang tersisa adalah mutasi (6.7).</p>`,
    cam: { target: [ST.fork, 0, 0], az: -4, el: 8, dist: 42 }, lit: 'lagging', look: {}, scene: 'fork',
    fig: "Garpu replikasi",
  },
  {
    kicker: '6.3', title: "DNA ke RNA", sub: "transkripsi dan pemrosesan RNA",
    body: `
      <p class="lede">Pada <b>transkripsi</b>, RNA polimerase membuka DNA pada suatu gen dan membangun salinan RNA dari salah satu untai.</p>
      <p>Enzim ini menempel pada <b>promotor</b>, membaca <b>untai cetakan</b> 3′→5′, dan membangun RNA 5′→3′, dengan memasangkan A dengan U, T dengan A, G dengan C, dan C dengan G. Enzim berhenti pada terminator. RNA memiliki urutan untai lainnya, yaitu <b>untai pengode</b>, dengan U menggantikan T.</p>
      <table class="data">
        <tr><th>untai pengode 5′→3′</th><td>${sp(G.coding)}</td></tr>
        <tr><th>untai cetakan 3′→5′</th><td>${sp(G.template)}</td></tr>
        <tr><th>mRNA 5′→3′</th><td>${cod(G.mrna)}</td></tr>
      </table>
      <p>Tiga jenis RNA berperan dalam pembuatan protein: <b>mRNA</b> membawa pesan gen; <b>tRNA</b> membawa asam amino; <b>rRNA</b> membentuk inti ribosom.</p>
      <p><b>Pemrosesan.</b> Pada eukariota, transkrip pertama, yaitu pra-mRNA, dimodifikasi di nukleus sebelum keluar: <b>tudung 5′</b> (nukleotida guanin termodifikasi) dan <b>ekor poli-A</b> ditambahkan untuk melindunginya dan membantu translasi, dan <b>intron</b> dipotong sementara <b>ekson</b> disambung. Pra-mRNA di bawah ini terdiri dari ${M.PRE_NT} nukleotida; total eksonnya ${M.EXON_NT}.</p>
      <p>Melalui <b>penyambungan alternatif</b>, satu gen dapat menghasilkan mRNA yang berbeda, dan juga protein yang berbeda, bergantung pada ekson mana yang dipertahankan.</p>`,
    cam: { target: [ST.tx, -0.2, 0], az: -4, el: 6, dist: 38 }, lit: 'transcript', look: {}, scene: 'tx',
    fig: "Transkripsi, lalu penyambungan",
  },
  {
    kicker: '6.4', title: "RNA ke protein", sub: "translasi",
    body: `      <p class="lede">Dalam <b>translasi</b>, ribosom membaca mRNA tiga basa sekaligus, satu <b>kodon</b> untuk setiap asam amino.</p>
      <p><b>Inisiasi.</b> Subunit kecil berikatan dengan mRNA dan menemukan <b>kodon start</b>, AUG; tRNA pertama, yang membawa metionin, berpasangan dengannya; subunit besar bergabung.</p>
      <p><b>Elongasi.</b> Setiap tRNA memiliki <b>antikodon</b> yang berpasangan dengan satu kodon, dan membawa asam amino untuk kodon itu. Sebuah tRNA baru masuk ke situs A; ribosom menyambung rantai yang tumbuh dengan asam aminonya melalui <b>ikatan peptida</b>; ribosom bergeser satu kodon ke arah ujung 3′, dan tRNA kosong keluar dari situs E.</p>
      <p><b>Terminasi.</b> Pada <b>kodon stop</b> (UAA, UAG, UGA) tidak ada tRNA yang berpasangan; faktor pelepas membebaskan polipeptida.</p>
      <table class="data">
        <tr><th>mRNA</th>${M.codons(G.mrna).map(c => `<td>${c}</td>`).join('')}</tr>
        <tr><th>asam amino</th>${M.codons(G.mrna).map(c => `<td>${M.CODE[c]}</td>`).join('')}</tr>
      </table>
      <p>Kode dibaca dari tabel kode genetik, dan kode ini hampir <b>universal</b>: kodon yang sama berarti asam amino yang sama pada bakteri dan manusia, itulah sebabnya gen manusia dapat diekspresikan dalam bakteri. Kode ini juga redundan: 61 kodon untuk 20 asam amino.</p>
      <p>Pada prokariota, ribosom menerjemahkan mRNA saat mRNA itu masih ditranskripsi. <b>Retrovirus</b> seperti HIV menjalankan alur ini terbalik lebih dulu: enzim transkriptase balik mereka menyalin RNA virus menjadi DNA, yang bergabung ke genom inang.</p>`,
    cam: { target: [ST.tl, 0.9, 0], az: -6, el: 8, dist: 34 }, lit: 'trna', look: {}, scene: 'tl',
    fig: "Ribosom bergerak di sepanjang mRNA",
  },
  {
    kicker: '6.5', title: "Menghidupkan dan mematikan gen", sub: "regulasi ekspresi gen",
    body: `      <p class="lede">Sel tidak mengekspresikan semua gennya sepanjang waktu. <b>Urutan regulator</b> pada DNA mengikat <b>protein regulator</b>, yang menaikkan atau menurunkan transkripsi.</p>
      <p><b>Operon <i>lac</i></b> pada <i>E. coli</i> adalah sebuah <b>operon</b>: gen-gen untuk satu tugas (memanfaatkan laktosa) di bawah satu promotor dan satu <b>operator</b>, ditranskripsi menjadi satu mRNA. Operon ini <b>dapat diinduksi</b>, biasanya mati:</p>
      <table class="data">
        <tr><th>kondisi</th><th>represor</th><th><i>lacZYA</i></th></tr>
        ${M.LAC_CASES.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p><b>Represor</b>, yang dibuat oleh gen terpisah <i>lacI</i>, menempel pada operator dan menghalangi RNA polimerase. Saat laktosa ada, alolaktosa (yang dibuat dari laktosa) mengikat represor dan mengubah bentuknya; represor terlepas, dan gen-gen ditranskripsi. (Transkripsi paling kuat saat glukosa juga langka.)</p>
      <p><b>Operon <i>trp</i></b> bersifat <b>dapat direpresi</b>, biasanya menyala. Represornya dibuat dalam keadaan tidak aktif; saat triptofan melimpah, triptofan mengikatnya, represor mengikat operator, dan gen-gen pembuat triptofan dimatikan.</p>
      <p><b>Perubahan epigenetik</b> mengatur gen tanpa mengubah urutannya. <b>Asetilasi</b> histon melonggarkan DNA yang melilitnya dan memungkinkan transkripsi; <b>metilasi</b> DNA biasanya membungkamnya. Penanda ini dapat dibalik, dan dapat diwariskan saat sel membelah.</p>`,
    cam: { target: [ST.lac, 0.8, 0], az: -4, el: 7, dist: 38 }, lit: 'repressor', look: {}, scene: 'lac',
    fig: "Operon lac",
  },
  {
    kicker: '6.6', title: "Satu genom, banyak jenis sel", sub: "ekspresi gen dan spesialisasi sel",
    body: `      <p class="lede">Hampir setiap sel di tubuhmu memiliki gen yang sama. Sel berbeda karena mengekspresikan gen yang berbeda.</p>
      <p>Gen eukariota dinyalakan oleh <b>faktor transkripsi</b>. Faktor umum membantu RNA polimerase berikatan dengan <b>promotor</b>. <b>Aktivator</b> spesifik mengikat <b>enhancer</b>, yang mungkin berjarak ribuan basa; DNA melengkung sehingga aktivator menyentuh perangkat di promotor, dan transkripsi meningkat. Represor mengikat dan menghalanginya.</p>
      <p>Pada gambar: kromatin terkondensasi dan diam; gugus asetil (merah) melonggarkan histon; aktivator (biru) mengikat enhancer, DNA membentuk lengkungan, dan mRNA dibuat.</p>
      <table class="data">
        <tr><th>sel</th>${M.TISSUES.genes.map(g => `<th>${g}</th>`).join('')}</tr>
        ${Object.entries(M.TISSUES.cells).map(([c, on]) => `<tr><td>${c}</td>${on.map(x => `<td>${x ? 'on' : '—'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>Setiap jenis sel memiliki kumpulan faktor transkripsinya sendiri, sehingga memiliki kumpulan gen dan protein aktifnya sendiri. Gen yang berbagi urutan regulator merespons faktor yang sama, sehingga satu sinyal dapat menyalakan seluruh program sekaligus.</p>
      <p>Ekspresi juga diatur setelah transkripsi: <b>RNA kecil</b> (seperti mikroRNA) berpasangan dengan mRNA tertentu dan menghalangi translasinya atau membuatnya dihancurkan.</p>`,
    cam: { target: [ST.spec, 0.8, 0], az: -4, el: 7, dist: 38 }, lit: 'enhancer', look: {}, scene: 'spec',
    fig: "Enhancer membengkok ke promotor",
  },
  {
    kicker: '6.7', title: "Ketika urutannya berubah", sub: "mutasi",
    body: `      <p class="lede"><b>Mutasi</b> adalah perubahan pada urutan DNA. Mutasi dapat mengubah protein yang dibuat suatu gen, sehingga mengubah fenotipe.</p>
      <p>Gambar ini memutasikan mRNA ${cod(M.MUT.wt)}, yang mengode ${M.WT_PROTEIN.join('-')}:</p>
      <table class="data">
        <tr><th>mutasi</th><th>kodon</th><th>protein</th></tr>
        ${M.MUTANTS.map(mutRow).join('')}
      </table>
      <p>Substitusi <b>senyap</b> mengubah kodon menjadi kodon lain untuk asam amino yang sama. Substitusi <b>missense</b> mengubah satu asam amino: GAG → GUG, glutamat menjadi valin, adalah mutasi sel sabit pada hemoglobin. Substitusi <b>nonsense</b> menghasilkan kodon stop dan memotong protein menjadi pendek. Penyisipan atau penghilangan satu basa adalah <b>pergeseran kerangka</b>: setiap kodon setelahnya dibaca dalam kerangka yang salah.</p>
      <p>Mutasi muncul dari kesalahan replikasi atau perbaikan, serta dari radiasi dan bahan kimia. Mutasi bersifat acak terhadap apa yang dibutuhkan organisme; efeknya dapat merugikan, netral, atau menguntungkan bergantung pada lingkungan. Mutasi adalah sumber asli variasi genetik.</p>
      <p>Seluruh kromosom juga dapat berubah: <b>nondisjungsi</b> pada meiosis membuat gamet memiliki kromosom ekstra atau kekurangan kromosom, seperti pada trisomi 21 (sindrom Down). Bakteri juga memperoleh gen secara menyamping: <b>transformasi</b> (mengambil DNA), <b>transduksi</b> (dibawa oleh virus), <b>konjugasi</b> (dari sel ke sel) dan <b>transposisi</b> (gen berpindah di dalam genom).</p>`,
    cam: { target: [ST.mut - 0.5, 0.3, 0], az: -4, el: 6, dist: 34 }, lit: 'mutant', look: {}, scene: 'mut',
    fig: "Empat mutasi pada satu gen",
  },
  {
    kicker: '6.8', title: "Membaca dan menyalin DNA", sub: "bioteknologi",
    body: `      <p class="lede">Empat metode laboratorium muncul dari sifat DNA.</p>
      <p><b>Elektroforesis gel</b> memilah DNA menurut ukuran. DNA bermuatan negatif (karena fosfatnya), sehingga dalam medan listrik DNA bergerak ke arah kutub +; gel menahan potongan panjang lebih kuat daripada yang pendek, sehingga potongan terpendek bergerak paling jauh. <b>Tangga</b> berukuran diketahui dijalankan di samping sampel. Jarak menurun secara teratur terhadap logaritma ukuran:</p>
      <table class="data">
        <tr><th>ukuran (bp)</th>${M.LADDER.map(b => `<td>${b}</td>`).join('')}</tr>
        <tr><th>jarak (mm)</th>${gelRows}</tr>
      </table>
      <p>Pita yang berjarak ${M.UNKNOWN.d} mm dari sumur terletak di antara pita 500 dan 300 bp; membacanya pada garis memberikan sekitar ${Math.round(M.sizeAt(M.UNKNOWN.d) / 10) * 10} bp. Pada gambar, pita sampel dari tempat kejadian perkara cocok dengan pita tersangka 2.</p>
      <p><b>PCR</b> (reaksi berantai polimerase) menyalin bagian DNA yang dipilih: panaskan hingga ${M.PCR.steps[0][1]} °C untuk memisahkan untai, dinginkan hingga sekitar ${M.PCR.steps[1][1]} °C agar primer berikatan di kedua sisi target, lalu ${M.PCR.steps[2][1]} °C agar DNA polimerase tahan panas memperpanjangnya. Setiap siklus menggandakan target: ${M.PCR.cycles} siklus mengubah satu salinan menjadi ${M.copies(M.PCR.cycles)}, dan 30 siklus menjadi sekitar ${(M.copies(30) / 1e9).toFixed(2)} miliar.</p>
      <p><b>Transformasi bakteri</b> memasukkan gen ke dalam bakteri pada plasmid, sering bersama gen resistensi antibiotik sehingga hanya sel yang bertransformasi yang tumbuh pada cawan berantibiotik.</p>
      <p><b>Sekuensing DNA</b> membaca urutan basa.</p>`,
    cam: { target: [ST.bio + 0.6, 0, 0], az: -4, el: 6, dist: 36 }, lit: 'bands', look: {}, scene: 'bio',
    fig: "Gel, dan penggandaan PCR",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const deg = c => `${Math.round(M.mod(M.helixTurn(c) * 180 / Math.PI, 360))}°`;
const tlNow = s => { const S = M.tlState(s.c), c = M.codons(G.mrna); return { S, A: S.stage === 'init' ? '—' : c[S.p + 1], chain: G.protein.slice(0, S.chain).join('-') }; };
const lacNow = s => M.lacState(s.c);
const specNow = s => M.specState(s.c);
export const PLATES = {
  backbone: { text: "Setiap tulang punggung terdiri atas gula, fosfat, gula, fosfat. Fosfat membawa muatan negatif. Satu untai berjalan 5′→3′ dari kiri ke kanan, untai lainnya dari kanan ke kiri.", facts: s => [['strands', "2, antiparalel"], ['turned', deg(s.c)]] },
  pairs: { text: "A berpasangan dengan T melalui dua ikatan hidrogen, G dengan C melalui tiga. Setiap pasangan terdiri atas satu purin (A, G: dua cincin) dan satu pirimidin (T, C: satu cincin).", facts: () => [["pasangan basa yang ditampilkan", M.HELIX.seq.length], ["per putaran", M.HELIX.turn], ["kenaikan per pasangan", `${M.HELIX.rise} nm`]] },
  rna: { text: "RNA biasanya berupa untai tunggal: ribosa sebagai pengganti deoksiribosa, urasil (U) sebagai pengganti timin. RNA melipat pada dirinya sendiri, bukan berpasangan dengan untai pasangan.", facts: () => [['sequence', M.GENE.mrna.slice(0, 14)], ['strands', 1]] },
  parent: { text: "Dua untai lama, yang sudah terbuka. Masing-masing adalah cetakan: basanya menentukan nukleotida mana yang ditambahkan di seberangnya.", facts: () => [["basa cetakan yang ditampilkan", 'grey'], ["dipertahankan di setiap heliks baru", "1 untai lama"]] },
  leading: { text: "Untai yang dibuat menuju garpu replikasi, secara kontinu, dari satu primer. Cetakannya berjalan 3′→5′ menuju garpu.", facts: () => [['grows', "5′→3′, menuju garpu"], ['primers', '1']] },
  lagging: { text: "Untai yang dibuat menjauhi garpu replikasi, dalam fragmen Okazaki pendek, masing-masing dari primernya sendiri, kemudian disambung oleh ligase.", facts: s => { const k = Math.floor(s.c / M.FORK.T), o = M.okazaki(k, s.c); return [['grows', "5′→3′, menjauhi garpu"], ["fragmen terbaru", `${Math.round(100 * (o.right - o.left) / M.FORK.frag)}% selesai dibuat`]]; } },
  primer: { text: "DNA polimerase tidak dapat memulai untai baru; enzim ini hanya dapat memperpanjangnya. Primer RNA pendek memberinya ujung 3′ untuk diperpanjang. Primer kemudian diganti dengan DNA.", facts: () => [["tersusun dari", 'RNA'], ["pada untai lagging", "satu per fragmen"]] },
  pol: { text: "DNA polimerase menambahkan nukleotida ke ujung 3′ untai baru, mencocokkan masing-masing dengan cetakan, dan memeriksa ulang saat bekerja.", facts: () => [['direction', "untai baru 5′→3′"], ['needs', "cetakan dan primer"]] },
  helicase: { text: "Helikase membuka heliks ganda di garpu replikasi, memisahkan kedua untai dengan memutus ikatan hidrogen antara pasangan basa.", facts: () => [['breaks', "ikatan hidrogen antarbasa"]] },
  topo: { text: "Pembukaan untai memuntir DNA berlebihan di depan garpu replikasi. Topoisomerase memotong, mengurai puntiran, dan menyambungnya kembali, sehingga meredakan ketegangan.", facts: () => [['acts', "di depan garpu"]] },
  ligase: { text: "Setelah primer diganti, masih ada celah pada tulang punggung di antara dua fragmen. DNA ligase menutupnya dengan ikatan kovalen.", facts: () => [['joins', "fragmen Okazaki"]] },
  template: { text: "Hanya satu untai gen yang dibaca: untai cetakan, 3′→5′. Untai lainnya, untai pengode, memiliki urutan yang sama dengan RNA, dengan T sebagai pengganti U.", facts: () => [["pengkode 5′→3′", sp(G.coding)], ["cetakan 3′→5′", sp(G.template)]] },
  rnap: { text: "RNA polimerase berikatan dengan promotor, membuka gelembung DNA, dan menambahkan nukleotida RNA 5′→3′. Tidak seperti DNA polimerase, enzim ini tidak memerlukan primer.", facts: s => { const t = M.txState(s.c); return [["RNA yang terbentuk", `${Math.round(t.u * G.mrna.length)} dari ${G.mrna.length} nt`]]; } },
  transcript: { text: "RNA memanjang dari ujung 5′-nya; setiap nukleotida baru berpasangan dengan cetakan saat ditambahkan, lalu RNA terlepas.", facts: s => { const t = M.txState(s.c), k = Math.round(t.u * G.mrna.length); return [["sejauh ini", G.mrna.slice(0, k) || '—']]; } },
  splice: { text: "Pra-mRNA eukariota diproses di inti sel: tudung 5′ dan ekor poli-A ditambahkan, intron dipotong, dan ekson disambung.", facts: s => [['pre-mRNA', `${M.PRE_NT} nt`], ["ekson dipertahankan", `${M.EXON_NT} nt`], ["intron dibuang", `${M.PRE_NT - M.EXON_NT} nt`], ['spliced', `${Math.round(100 * M.spliceU(s.c))}%`]] },
  mrna: { text: "Pesan yang dibaca 5′→3′ mulai dari kodon start AUG, dalam kodon tiga basa yang tidak tumpang tindih.", facts: () => [['codons', cod(G.mrna)], ['protein', G.protein.join('-')]] },
  ribosome: { text: "Dua subunit yang terdiri atas rRNA dan protein. Situs A menerima tRNA yang masuk, situs P menahan tRNA beserta rantainya, situs E adalah jalan keluar.", facts: s => { const n = tlNow(s); return [['stage', { init: 'initiation', elong: 'elongation', term: 'termination' }[n.S.stage]], ["kodon di situs A", n.A]]; } },
  trna: { text: "Setiap tRNA membawa satu asam amino dan memiliki antikodon yang komplementer dengan kodon asam amino tersebut.", facts: s => { const n = tlNow(s); return [["kodon di situs A", n.A], ['brings', n.A === '—' ? '—' : M.CODE[n.A] === 'Stop' ? "tidak ada: faktor pelepas" : M.CODE[n.A]]]; } },
  chain: { text: "Polipeptida memanjang dari ujung amino (N)-nya; setiap asam amino digabungkan ke rantai oleh ikatan peptida yang dibentuk di ribosom.", facts: s => [["sejauh ini", tlNow(s).chain]] },
  lacdna: { text: "Operon lac: sebuah promotor dan sebuah operator, lalu lacZ, lacY, dan lacA, semuanya ditranskripsi bersama menjadi satu mRNA. lacI, dengan promotornya sendiri, membuat represor.", facts: s => [['transcription', lacNow(s).txOn ? 'on' : 'off']] },
  operator: { text: "Urutan DNA pendek di antara promotor dan gen-gen. Saat represor terikat padanya, RNA polimerase tidak dapat melewatinya.", facts: s => [['repressor', lacNow(s).off > 0.5 ? 'off' : 'bound']] },
  lacgenes: { text: "lacZ mengode β-galaktosidase (memecah laktosa menjadi glukosa dan galaktosa), lacY mengode permease (memasukkan laktosa), lacA mengode transasetilase.", facts: s => [["sedang ditranskripsi", lacNow(s).txOn ? 'yes' : 'no']] },
  repressor: { text: "Dibuat terus-menerus oleh lacI. Sendirian, ia terikat pada operator. Saat alolaktosa terikat, bentuknya berubah dan ia melepaskan diri.", facts: s => { const L = lacNow(s); return [["alolaktosa terikat", L.bound ? 'yes' : 'no'], ["pada operator", L.off > 0.5 ? 'no' : 'yes']]; } },
  lactose: { text: "Saat laktosa masuk, sedikit darinya diubah menjadi alolaktosa, sang penginduksi: sinyal yang menghidupkan operon.", facts: s => [['lactose', lacNow(s).lact > 0.5 ? 'present' : 'absent']] },
  lacpol: { text: "RNA polimerase terikat pada promotor; ia hanya dapat bergerak masuk ke gen-gen saat operator bebas.", facts: s => [['transcribing', lacNow(s).txOn ? 'yes' : 'no']] },
  lacmrna: { text: "Satu mRNA membawa ketiga gen (poliistronik), sehingga protein-proteinnya dibuat bersamaan.", facts: () => [["gen di dalamnya", "lacZ, lacY, lacA"]] },
  chromatin: { text: "Pada eukariota, DNA melilit protein histon sebagai nukleosom. Kromatin yang terkemas rapat sulit dijangkau RNA polimerase.", facts: s => [['state', specNow(s).open > 0.5 ? 'loosened' : 'condensed']] },
  acetyl: { text: "Gugus asetil yang ditambahkan pada histon melemahkan cengkeramannya pada DNA; kromatin mengendur dan gen dapat ditranskripsi. Perubahan epigenetik: dapat dibalik, dan urutannya tidak berubah.", facts: s => [['acetylated', specNow(s).open > 0.5 ? 'yes' : 'no']] },
  enhancer: { text: "Faktor transkripsi spesifik, yaitu aktivator, terikat pada enhancer yang jauh dari gen. DNA melengkung sehingga dapat menyentuh kompleks polimerase di promotor.", facts: s => [["aktivator terikat", specNow(s).loop > 0.5 ? 'yes' : 'no'], ["DNA membengkok", `${Math.round(100 * specNow(s).loop)}%`]] },
  specpol: { text: "RNA polimerase dan faktor transkripsi umum berkumpul di promotor. Tanpa aktivator, transkripsinya lambat, kalaupun ada.", facts: s => [['transcribing', specNow(s).tx && specNow(s).loop > 0.9 ? 'yes' : 'no']] },
  specmrna: { text: "mRNA untuk gen ini hanya dibuat di sel yang memiliki aktivator, dan hanya saat kromatin terbuka.", facts: s => [["dibuat sekarang", specNow(s).tx && specNow(s).loop > 0.9 ? 'yes' : 'no']] },
  codons: { text: "mRNA normal, dibagi menjadi kodon mulai dari AUG.", facts: () => [['codons', cod(M.MUT.wt)], ['protein', M.WT_PROTEIN.join('-')]] },
  mutant: { text: "mRNA yang sama dengan satu basa berubah, atau satu basa ditambahkan. Basa merah adalah mutasinya.", facts: s => { const m = M.mutState(s.c).m; return [['mutation', m.name], ['sequence', cod(m.seq)]]; } },
  protein: { text: "Setiap manik adalah satu asam amino; manik merah berbeda dari protein normal.", facts: s => { const m = M.mutState(s.c).m; return [['normal', M.WT_PROTEIN.join('-')], ['mutant', m.protein.join('-')]]; } },
  gel: { text: "Sampel dimuat ke dalam sumur di ujung −. Saat arus dinyalakan, DNA, yang bermuatan negatif, bergerak menuju ujung + melalui jaring gel.", facts: s => [['run', `${Math.round(100 * M.gelU(s.c))}%`]] },
  bands: { text: "Setiap pita terdiri dari banyak potongan DNA dengan panjang yang sama. Potongan yang lebih pendek bergerak lebih jauh.", facts: () => M.LANES.slice(1).map(L => [L.name, L.bands.join(', ') + ' bp']) },
  ladder: { text: "Potongan dengan panjang yang diketahui, dijalankan dalam gel yang sama, untuk membaca ukuran potongan lainnya.", facts: () => M.LADDER.map(b => [`${b} bp`, `${M.migrate(b).toFixed(1)} mm`]) },
  pcr: { text: "Dipanaskan untuk memisahkan untai, didinginkan agar primer menempel, dihangatkan agar polimerase memperpanjang: setiap siklus menggandakan target.", facts: s => { const n = Math.min(Math.floor(M.pcrCycle(s.c)), M.PCR.cycles); return [['cycles', n], ['copies', M.copies(n)]]; } },
};
export const PRACTICE = {};   // the paid questions are in problems/genes.mjs
