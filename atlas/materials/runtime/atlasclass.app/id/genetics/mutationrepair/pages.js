// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const sci = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return `${m.toFixed(1)} × 10<sup>${e}</sup>`; };
const codons = s => s.match(/.{1,3}/g).join(' ');

export const PAGES = [
  {
    kicker: "Bab 6", title: "Mutasi dan perbaikan", sub: "bagaimana DNA berubah, dan bagaimana sel memperbaikinya",
    body: `
      <p class="lede">DNA disalin dengan sangat sedikit kesalahan, tetapi tidak nol, dan setiap hari ia rusak oleh bahan kimia, radiasi, dan ketidakstabilannya sendiri. Perubahan pada urutan yang diwariskan disebut <b>mutasi</b>.</p>
      <p>Mutasi adalah bahan baku evolusi dan penyebab penyakit genetik serta kanker. Bab ini menggolongkan mutasi menurut ukurannya, dari satu basa hingga seluruh perangkat kromosom, menunjukkan bagaimana ahli genetika membuktikan bahwa mutasi muncul secara acak dan bagaimana mereka menguji bahan kimia penyebabnya, serta mengikuti sistem perbaikan yang menjaga laju kesalahan mendekati satu per satu miliar.</p>`,
    cam: { target: [ST.subst, 0.2, 0], az: -10, el: 8, dist: 27 }, lit: 'mrnaMut', look: {}, scene: 'subst',
    fig: "Satu kodon, empat mutasi",
  },
  {
    kicker: '6.1', title: "Mutasi titik", sub: "satu basa berubah, bertambah, atau hilang",
    body: `
      <p class="lede">Gambar menunjukkan awal mRNA β-globin manusia, ${codons(M.HBB)}, dan protein yang disandinya. Metionin pertama dibuang, sehingga asam amino keenam adalah glutamat yang disandi GAG.</p>
      <table class="data">
        <tr><th>mutasi</th><th>kodon 6</th><th>protein sejak titik itu</th></tr>
        ${M.MUTS.map(m => `<tr><td>${m.name}</td><td>${m.seq.slice(M.AT6, M.AT6 + 3)}</td><td>${m.protein.slice(6).join('-')}</td></tr>`).join('')}
      </table>
      <p>Mutasi <b>senyap</b> (sinonim) mengubah suatu kodon menjadi kodon lain untuk asam amino yang sama, paling sering pada basa ketiga. Mutasi <b>salah makna</b> (missense) mengubah asam aminonya. GAG → GUG, glutamat menjadi valin, adalah mutasi sel sabit: valin membuat hemoglobin tanpa oksigen saling menempel menjadi serat panjang yang membengkokkan sel darah merah menjadi bentuk sabit. Mutasi <b>tanpa makna</b> (nonsense) membentuk kodon stop dan memotong protein menjadi pendek. Penyisipan atau delesi sejumlah basa yang bukan kelipatan tiga disebut <b>pergeseran kerangka</b>: setiap kodon sesudahnya dibaca dalam kerangka yang salah, biasanya sampai muncul kodon stop.</p>
      <p>Substitusi basa ada dua jenis. <b>Transisi</b> menukar purin dengan purin (A ↔ G) atau pirimidin dengan pirimidin (C ↔ T). <b>Transversi</b> menukar purin dengan pirimidin atau sebaliknya. Dari ${M.SUBS.length} perubahan yang mungkin, ${M.N_TRANSITIONS} adalah transisi dan ${M.N_TRANSVERSIONS} transversi, namun transisi lebih umum pada genom nyata: salah pasang yang menyebabkannya lebih cocok dengan heliks.</p>
      <p>Mutasi <b>maju</b> mengubah tipe liar; mutasi <b>balik</b> (reversi) mengembalikannya. Mutasi <b>supresor</b> di tempat lain menyembunyikan pengaruh mutasi pertama tanpa membatalkannya.</p>`,
    cam: { target: [ST.subst, 0.2, 0], az: 0, el: 3, dist: 26 }, lit: 'protein', look: {}, scene: 'subst',
    fig: "Senyap, salah makna, tanpa makna, pergeseran kerangka",
  },
  {
    kicker: '6.2', title: "Mutasi bersifat acak", sub: "uji fluktuasi",
    body: `
      <p class="lede">Bakteri yang terpapar virus segera mencakup sel yang resisten. Apakah virus yang menyebabkan resistensi, atau mutan resisten sudah ada sebelumnya? Pada 1943 Salvador Luria dan Max Delbrück menjawabnya dengan uji varians.</p>
      <p>Jika virus menginduksi resistensi, setiap kultur berukuran sama seharusnya menghasilkan jumlah koloni resisten yang kira-kira sama, hanya bervariasi karena kebetulan, sehingga varians mendekati rata-rata. Jika mutasi terjadi secara acak selama pertumbuhan, kultur tempat satu mutan muncul lebih awal penuh dengan keturunan resisten (<b>jackpot</b>), dan sebagian besar kultur tidak punya: varians jauh di atas rata-rata.</p>
      <p>Gambar memakai hitungan hipotetis dengan pola yang mereka temukan. Dua puluh kultur terpisah, masing-masing disebar dengan fag: rata-rata ${M.mean(M.CULTURES)}, varians ${Math.round(M.variance(M.CULTURES))}. Dua puluh sampel dari satu kultur besar: rata-rata ${M.mean(M.SAMPLES)}, varians ${M.variance(M.SAMPLES).toFixed(1)}, seperti yang diharapkan dari pengambilan sampel saja. Mutasinya sudah ada sebelum virus. Joshua dan Esther Lederberg menunjukkan hal yang sama pada 1952 dengan cetak replika: koloni resisten berada di tempat yang sama pada salinan cawan yang tidak pernah bertemu seleksi.</p>
      <p>Kultur-kultur itu juga memberikan <b>laju mutasi</b>. Mutasi muncul secara acak, sehingga jumlahnya per kultur mengikuti distribusi Poisson, dan bagian kultur tanpa mutasi adalah P₀ = e<sup>−m</sup>. Di sini P₀ = ${M.CULTURES.filter(x => x === 0).length}/${M.CULTURES.length}, sehingga m = −ln ${M.P0} = ${M.M_MUT.toFixed(2)} mutasi per kultur. Dibagi ${sci(M.FLUCT.cells)} sel yang dicapai setiap kultur, lajunya sekitar ${sci(M.MU)} per pembelahan sel.</p>`,
    cam: { target: [ST.fluct - 0.4, -0.6, 0], az: 0, el: 3, dist: 27 }, lit: 'cultures', look: {}, scene: 'fluct',
    fig: "Jackpot melawan derau pengambilan sampel",
  },
  {
    kicker: '6.3', title: "Mutagen", sub: "dan uji Ames",
    body: `
      <p class="lede">Mutasi yang muncul tanpa sebab dari luar bersifat <b>spontan</b>: kesalahan replikasi, bentuk basa yang langka, dan kerusakan seperti hilangnya basa atau deaminasi C menjadi U. <b>Mutagen</b> meningkatkan lajunya.</p>
      <table class="data">
        <tr><th>jenis</th><th>contoh</th><th>apa yang dilakukannya</th></tr>
        ${M.MUTAGENS.map(([k, e, w]) => `<tr><td>${k}</td><td>${e}</td><td>${w}</td></tr>`).join('')}
      </table>
      <p>Sebagian besar karsinogen adalah mutagen, sehingga Bruce Ames membuat uji cepat berdasarkan hal itu. Galur <i>Salmonella</i> dengan mutasi pada gen <i>his</i> tidak dapat membuat histidin dan tidak tumbuh tanpanya. Ketika disebar pada medium yang hanya mengandung sedikit histidin, galur itu membentuk koloni hanya jika suatu sel bermutasi kembali menjadi <i>his</i><sup>+</sup>. Sebagian galur berbalik melalui substitusi basa, yang lain melalui pergeseran kerangka, sehingga uji ini menunjukkan jenis mana yang disebabkan suatu bahan kimia.</p>
      <p>Banyak bahan kimia baru menjadi mutagen setelah diolah enzim hati, sehingga ditambahkan ekstrak hati tikus (S9). Pada cawan hipotetis di gambar, kontrol memiliki ${M.AMES.control} koloni revertan dan bahan kimia uji ${M.AMES.test}, yaitu ${M.FOLD.toFixed(2)} kali lipat. Aturan yang umum menyebut hasil positif pada ${M.AMES.rule} kali kontrol atau lebih, dan naik seiring dosis.</p>`,
    cam: { target: [ST.ames, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'testPlate', look: {}, scene: 'ames',
    fig: "Revertan: kontrol dan uji",
  },
  {
    kicker: '6.4', title: "Perbaikan DNA", sub: "penyuntingan, perbaikan salah pasang, eksisi",
    body: `
      <p class="lede">Polimerase memilih basa yang tepat hampir setiap saat; beberapa sistem berikutnya menangkap sebagian besar kesalahan yang terlewat.</p>
      <table class="data">
        <tr><th>langkah</th><th>kesalahan per basa</th></tr>
        ${M.FIDELITY.map(([s, r]) => `<tr><td>${s}</td><td>sekitar 10<sup>${Math.log10(r)}</sup></td></tr>`).join('')}
      </table>
      <p><b>Penyuntingan (proofreading):</b> eksonuklease 3′→5′ milik polimerase membuang basa salah yang baru dipasang. <b>Perbaikan salah pasang</b> memperbaiki ketidakcocokan yang tersisa setelah replikasi. Pada <i>E. coli</i>, MutS menemukan ketidakcocokan itu dan untai baru dikenali karena belum termetilasi pada situs GATC, sehingga basa pada untai lama dipertahankan.</p>
      <p><b>Pembalikan langsung</b> membatalkan kerusakan di tempatnya: fotoliase memecah dimer timin dengan bantuan cahaya, dan suatu metiltransferase mengambil gugus alkil dari O⁶-metilguanin. <b>Perbaikan eksisi basa</b> dimulai dengan glikosilase yang membuang satu basa rusak, seperti urasil. <b>Perbaikan eksisi nukleotida</b>, pada gambar, menangani kerusakan besar yang mendistorsi heliks, seperti <b>dimer timin</b> yang dibuat sinar UV. Pada <i>E. coli</i> protein UvrABC memotong untai yang rusak di kedua sisi, berjarak ${M.NER.cut[1] - M.NER.cut[0]} nukleotida; suatu helikase membuang potongan itu, DNA polimerase I mengisi celah memakai untai yang lain, dan ligase menutupnya. Manusia memotong 24 sampai 32 nukleotida dengan protein lain; orang yang kekurangan salah satunya menderita <b>xeroderma pigmentosum</b>, dengan kepekaan ekstrem terhadap sinar matahari dan kanker kulit.</p>
      <p>Putusnya kedua untai disambung oleh <b>penyambungan ujung nonhomolog</b>, yang dapat kehilangan beberapa basa, atau oleh <b>rekombinasi homolog</b>, yang menyalin kromatid saudara. Cacat bawaan pada perbaikan salah pasang menyebabkan sindrom Lynch; pada rekombinasi (BRCA1, BRCA2), kanker payudara dan ovarium.</p>`,
    cam: { target: [ST.repair, 0.6, 0], az: 0, el: 3, dist: 26 }, lit: 'patch', look: {}, scene: 'repair',
    fig: "Perbaikan eksisi nukleotida",
  },
  {
    kicker: '6.5', title: "Penataan ulang kromosom", sub: "delesi, duplikasi, inversi, translokasi",
    body: `
      <p class="lede">Mutasi yang lebih besar mengubah struktur kromosom. Gambar memberi label segmennya A sampai G, dengan sentromer di antara D dan E.</p>
      <table class="data">
        <tr><th>penataan ulang</th><th>urutan baru</th></tr>
        ${M.MODES.map(m => `<tr><td>${m.name}</td><td>${m.order.replace('|', '•').replace(/[a-z]/g, c => `<b>${c.toUpperCase()}</b>`)}</td></tr>`).join('')}
      </table>
      <p><b>Delesi</b> menghilangkan suatu segmen; delesi besar biasanya merugikan juga pada heterozigot, karena dosis satu salinan tidak cukup untuk beberapa gen. Sindrom cri-du-chat adalah delesi pada lengan pendek kromosom 5. <b>Duplikasi</b> mengulang suatu segmen. Gen yang terduplikasi bebas berubah, dan keluarga gen seperti globin muncul dengan cara itu.</p>
      <p><b>Inversi</b> membalik suatu segmen (tebal pada tabel). Inversi <b>parasentrik</b> berada dalam satu lengan; inversi <b>perisentrik</b> mencakup sentromer dan dapat mengubah panjang lengan. Inversi tidak menghilangkan apa pun, tetapi pada heterozigot, pindah silang di dalam lengkungan menghasilkan gamet dengan potongan yang hilang atau berlebih, sehingga keturunan rekombinan hilang dan gen-gen dalam inversi diwariskan bersama.</p>
      <p><b>Translokasi</b> memindahkan suatu segmen ke kromosom lain. Pada translokasi resiprokal dua kromosom saling menukar ujung. Kromosom Philadelphia, pertukaran antara kromosom 9 dan 22, menggabungkan <i>BCR</i> dengan <i>ABL</i> dan menyebabkan leukemia mieloid kronis. Translokasi Robertson menggabungkan dua kromosom akrosentrik pada sentromernya; ini menyebabkan beberapa persen sindrom Down.</p>`,
    cam: { target: [ST.rearr, 0.3, 0], az: 0, el: 3, dist: 26 }, lit: 'moved', look: {}, scene: 'rearr',
    fig: "Lima susunan satu kromosom",
  },
  {
    kicker: '6.6', title: "Aneuploidi dan poliploidi", sub: "perubahan jumlah kromosom",
    body: `
      <p class="lede">Organisme pada gambar memiliki ${M.PLOIDY.n} jenis kromosom. Diploid normal memiliki dua dari setiap jenis, 2<i>n</i> = ${M.count(0)}.</p>
      <table class="data">
        <tr><th>kariotipe</th><th>kromosom</th><th>jumlah</th></tr>
        ${M.KARYO.map((k, i) => `<tr><td>${k.name}</td><td>${k.label}</td><td>${M.count(i)}</td></tr>`).join('')}
      </table>
      <p><b>Aneuploidi</b> adalah penambahan atau kehilangan kromosom tunggal, biasanya akibat <b>nondisjungsi</b>, ketika kromosom homolog atau kromatid saudara gagal berpisah pada meiosis. Pada manusia sebagian besar mematikan sebelum lahir. Sindrom Down adalah trisomi 21 (${M.HUMAN.trisomy21} kromosom), dan risikonya naik tajam seiring usia ibu. Sindrom Turner adalah 45,X (${M.HUMAN.turner}), satu-satunya monosomi manusia yang dapat hidup. Sindrom Klinefelter adalah 47,XXY (${M.HUMAN.klinefelter}). Kromosom X yang berlebih atau hilang lebih bisa ditoleransi daripada autosom karena semua X kecuali satu dinonaktifkan.</p>
      <p><b>Poliploidi</b> menambah seluruh perangkat kromosom. Ini jarang pada hewan tetapi umum pada tumbuhan: <b>autopoliploid</b> menggandakan perangkatnya sendiri; <b>alopoliploid</b> menggabungkan perangkat dua spesies. Gandum roti adalah alo-heksaploid dari tiga spesies leluhur, 2<i>n</i> = ${M.WHEAT.ploidy}<i>x</i> = ${M.WHEAT.ploidy * M.WHEAT.x}. Triploid biasanya mandul, karena tiga perangkat tidak dapat dibagi rata pada meiosis: itulah sebabnya pisang biasa (3<i>x</i> = ${M.BANANA.ploidy * M.BANANA.x}) dan semangka tanpa biji tidak memiliki biji.</p>`,
    cam: { target: [ST.ploidy, 0.3, 0], az: 0, el: 3, dist: 25 }, lit: 'karyotype', look: {}, scene: 'ploidy',
    fig: "Euploid, aneuploid, poliploid",
  },
];

export const PLATES = {
  mrnaMut: { text: "Sembilan kodon pertama mRNA β-globin. Basa yang berubah digambar lebih tebal.", facts: s => { const m = M.MUTS[M.mutAt(s.c)]; return [['mutation', m.name], ["kodon 6", m.seq.slice(M.AT6, M.AT6 + 3)]]; } },
  protein: { text: "Asam amino yang disandi mRNA, satu manik untuk masing-masing; merah di tempat mutasi mengubahnya.", facts: s => { const m = M.MUTS[M.mutAt(s.c)]; return [['protein', m.protein.join('-')]]; } },
  cultures: { text: "Koloni resisten dari 20 kultur terpisah (hipotetis): kebanyakan tidak ada, beberapa jackpot.", facts: () => [['mean', `${M.mean(M.CULTURES)}`], ['variance', `${Math.round(M.variance(M.CULTURES))}`], ["kultur tanpa koloni", `${M.CULTURES.filter(x => x === 0).length} of ${M.CULTURES.length}`]] },
  samples: { text: "Koloni resisten dari 20 sampel satu kultur (hipotetis): hanya derau pengambilan sampel.", facts: () => [['mean', `${M.mean(M.SAMPLES)}`], ['variance', M.variance(M.SAMPLES).toFixed(1)]] },
  control: { text: "Cawan kontrol: Salmonella his⁻ tanpa tambahan bahan kimia. Setiap koloni adalah revertan spontan.", facts: () => [['colonies', `${M.AMES.control}`]] },
  testPlate: { text: "Cawan dengan bahan kimia uji dan ekstrak hati.", facts: () => [['colonies', `${M.AMES.test}`], ["kali kontrol", M.FOLD.toFixed(2)]] },
  dnaRepair: { text: "DNA yang diperbaiki: untai yang rusak di atas, cetakan yang utuh di bawah.", facts: s => [['stage', M.NER_STAGES[M.nerStage(s.c)][1]]] },
  dimer: { text: "Dua timin yang bersebelahan disambung sinar UV menjadi dimer siklobutana. Dimer ini membengkokkan heliks dan menghalangi replikasi.", facts: () => [["dibuat oleh", "sinar UV"]] },
  excised: { text: "Potongan yang dipotong di sekitar dimer dan dibuang oleh helikase.", facts: () => [['length', `${M.NER.cut[1] - M.NER.cut[0]} nukleotida (E. coli)`]] },
  patch: { text: "DNA baru (merah) yang dibuat oleh DNA polimerase I dari untai yang utuh, lalu ditutup oleh ligase.", facts: s => [['stage', M.NER_STAGES[M.nerStage(s.c)][1]]] },
  segments: { text: "Segmen kromosom, A sampai G, dengan sentromer (tinta) di antara D dan E.", facts: s => [['arrangement', M.MODES[M.rearrAt(s.c)].name]] },
  moved: { text: "Segmen yang diubah oleh penataan ulang: digandakan, dibalik, atau berada di samping celah.", facts: s => { const m = M.MODES[M.rearrAt(s.c)]; return [['order', m.order.replace('|', '•')], ["mencakup sentromer", M.pericentric(m.order) ? 'yes' : 'no']]; } },
  karyotype: { text: "Kromosom sel, dikelompokkan menurut jenis: tiga jenis, dan berapa salinan masing-masing.", facts: s => { const k = M.karyoAt(s.c); return [['karyotype', `${M.KARYO[k].name}, ${M.KARYO[k].label}`], ['chromosomes', `${M.count(k)}`]]; } },
  extra: { text: "Kromosom tambahan pada trisomi: tiga salinan kromosom 2, akibat nondisjungsi.", facts: () => [["contoh pada manusia", `trisomi 21, ${M.HUMAN.trisomy21} kromosom`]] },
};
