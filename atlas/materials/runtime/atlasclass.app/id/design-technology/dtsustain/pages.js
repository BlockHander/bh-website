// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, O = M.OBS, K = M.KET, C = M.CAN, F = M.FLOW, D = M.DIS, Fz = M.FAST, L = M.LCA, E = M.ECO;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Bab 4", title: "Desain berkelanjutan", sub: "tanggung jawab, ekonomi sirkular, dan siklus hidup",
    body: `
      <p class="lede">Setiap produk punya kehidupan: bahannya digali atau ditanam, dibuat, dikirim, dipakai, dan akhirnya dibuang, dipakai ulang, atau didaur ulang. Sebagian besar yang terjadi pada setiap tahap ditentukan di papan gambar.</p>
      <p>Bab ini dimulai dengan <b>tanggung jawab perancang</b>: kepada pengguna, kepada orang yang membuat produk, dan kepada bumi, termasuk berapa lama produk dimaksudkan bertahan dan apakah dapat diperbaiki. Lalu datang strategi <b>desain berkelanjutan</b> dan <b>ekonomi sirkular</b>, yang bertujuan menjaga produk dan bahan tetap dipakai alih-alih berakhir di tempat pembuangan.</p>
      <p>Terakhir, alat untuk menilai rancangan: <b>analisis produk</b> terhadap kriteria, bersama pengguna nyata, dan, pada HL, <b>penilaian siklus hidup</b> (life cycle assessment) yang menjumlahkan dampak produk dari hulu sampai hilir. Satu produk mengalir melalui halaman-halaman itu: botol minuman.</p>`,
    cam: { target: [ST.life, 0.5, 0], az: 0, el: 34, dist: 62 }, lit: 'bottle', look: {}, scene: 'life',
    fig: "Siklus hidup sebuah botol",
  },
  {
    kicker: "C1.1 · IB Design Technology", title: "Tanggung jawab perancang", sub: "etika dan keusangan terencana",
    body: `
      <p class="lede">Keputusan perancang menjangkau jauh melampaui produk: kepada orang yang memakainya, orang yang membuatnya, dan lingkungan tempat bahannya berasal dan tempat ia berakhir.</p>
      <p><b>Desain etis</b> berarti produk yang aman dan jujur tentang apa yang dilakukannya; yang menyertakan orang dengan kemampuan, usia, dan budaya berbeda; yang dibuat tanpa mengeksploitasi pekerja; dan yang menghormati privasi dan data pengguna. Perancang juga memilih apakah akan merancang sama sekali: sebagian brief seharusnya ditantang.</p>
      <p><b>Keusangan terencana</b> (planned obsolescence) adalah merancang produk agar punya masa guna terbatas, sehingga diganti lebih cepat. Ia muncul dalam beberapa bentuk:</p>
      ${tbl(['kind', "bagaimana itu mengakhiri masa pakai produk"], [["<b>fungsional</b>", "komponen yang cepat aus, baterai yang tidak dapat diganti"], ["<b>teknologis</b>", "pembaruan perangkat lunak yang berhenti, standar baru yang tidak dapat dipenuhi produk lama"], ["<b>dipersepsikan</b> (gaya)", "mode dan pemasaran membuat produk yang masih bekerja terasa ketinggalan zaman"]])}
      <p>Ia menjual lebih banyak produk, tetapi setiap produk membawa dampak pembuatannya. Pada gambar, selama ${O.years} tahun, ponsel yang dirancang bertahan ${O.short} tahun dibeli ${O.nShort} kali dan yang dirancang bertahan ${O.long} tahun dibeli ${O.nLong} kali. Dengan sekitar ${O.co2} kg CO₂e untuk membuat masing-masing (hipotetis), itu ${O.cShort} kg dibandingkan ${O.cLong} kg: separuh emisi dari pembuatan ponsel, untuk pemakaian yang sama.</p>`,
    cam: { target: [ST.obsolete + 1.8, 1.0, 0], az: 0, el: 6, dist: 48 }, lit: 'short', look: {}, scene: 'obsolete',
    fig: "Dua ponsel selama sepuluh tahun",
  },
  {
    kicker: "C1.1 · IB Design Technology", title: "Hak untuk memperbaiki", sub: "produk yang dirancang agar dapat diperbaiki",
    body: `
      <p class="lede"><b>Hak untuk memperbaiki</b> (right to repair) adalah gagasan bahwa pemilik, dan tukang reparasi independen, harus dapat memperbaiki produk yang mereka beli, dengan akses ke komponen, perkakas, dan informasi.</p>
      <p>Undang-undang di Uni Eropa dan di beberapa negara bagian AS kini mewajibkan sebagian produsen menyediakan suku cadang dan buku panduan perbaikan selama beberapa tahun. Prancis, sejak 2021, mewajibkan banyak produk elektronik menampilkan <b>indeks kemudahan perbaikan</b> dari 10, yang dibangun dari kriteria seperti berikut, masing-masing diberi skor dari 10:</p>
      ${tbl(['criterion', "ponsel A", "ponsel B"], M.RCRIT.map((c, i) => [c, M.RSCORE.A[i], M.RSCORE.B[i]]).concat([["<b>indeks</b> (rata-rata)", `<b>${f(M.RIX.A, 1)}</b>`, `<b>${f(M.RIX.B, 1)}</b>`]]))}
      <div class="eq">${tex(String.raw`\text{A: } \frac{${M.RSCORE.A.join('+')}}{${M.RCRIT.length}} = ${f(M.RIX.A, 1)} \qquad \text{B: } \frac{${M.RSCORE.B.join('+')}}{${M.RCRIT.length}} = ${f(M.RIX.B, 1)}`)}</div>
      <p>(Ponsel dan skornya hipotetis; indeks sebenarnya memberi bobot pada kriteria dan subkriterianya.) Pada gambar, ponsel A terurai dengan empat sekrup standar: baterai dan layar dapat diganti dalam hitungan menit. Layar dan baterai ponsel B dilem; mencongkelnya terbuka berisiko memecahkan layar. Merancang untuk perbaikan berarti pengikat standar alih-alih perekat, komponen modular, suku cadang yang dijual, dan buku panduan yang diterbitkan.</p>`,
    cam: { target: [ST.repair, 1.4, 0], az: 0, el: 30, dist: 44 }, lit: 'phoneA', look: {}, scene: 'repair',
    fig: "Ponsel bersekrup dan ponsel berlem",
  },
  {
    kicker: "C2.1 · IB Design Technology", title: "Desain untuk keberlanjutan", sub: "tiga pilar",
    body: `
      <p class="lede"><b>Pembangunan berkelanjutan</b> memenuhi kebutuhan masa kini tanpa mengorbankan kemampuan generasi mendatang untuk memenuhi kebutuhan mereka. Produk berkelanjutan melakukannya dalam tiga cara sekaligus.</p>
      ${tbl(['pillar', "seorang perancang bertanya"], [["<b>lingkungan</b>", "Berapa banyak bahan dan energi yang dipakainya? Apa yang dipancarkannya? Apa yang terjadi padanya di akhir?"], ["<b>sosial</b>", "Apakah aman dan adil bagi orang yang membuat, memakai, dan membuangnya? Apakah ia melayani kebutuhan mereka?"], ["<b>ekonomi</b>", "Dapatkah ia dibuat dan dijual dengan harga yang menjaga bisnis, dan pekerjanya, tetap berjalan?"]])}
      <p>Produk yang hanya memenuhi satu atau dua pilar tidak berkelanjutan: produk murah yang dapat didaur ulang tetapi dibuat oleh pekerja yang dieksploitasi gagal dalam uji sosial; produk etis berdampak rendah yang tidak terjangkau siapa pun gagal dalam uji ekonomi. Gambar ini menggeser ketiganya bersama; keberlanjutan adalah tempat mereka tumpang tindih. Bisnis yang melaporkan ketiganya berbicara tentang <b>triple bottom line</b>: manusia, planet, profit.</p>
      <p><b>Eco-design</b> (desain ramah lingkungan) mengubah pilar lingkungan menjadi strategi yang diterapkan pada setiap tahap siklus hidup: pilih bahan berdampak rendah, pakai lebih sedikit, buat produksi efisien, kurangi kemasan dan pengangkutan, kurangi energi dan bahan habis pakai saat dipakai, buat produk tahan lama, dan rencanakan akhir masa pakainya.</p>`,
    cam: { target: [ST.pillars, 2.2, 0], az: 0, el: 0, dist: 46 }, lit: 'core', look: {}, scene: 'pillars',
    fig: "Lingkungan, sosial, ekonomi",
  },
  {
    kicker: "C2.1 · IB Design Technology", title: "Material lebih sedikit, umur lebih panjang, energi lebih sedikit", sub: "dematerialisasi, ketahanan, energi saat dipakai",
    body: `
      <p class="lede"><b>Dematerialisasi</b> menghadirkan fungsi yang sama dengan bahan yang lebih sedikit. Kaleng minuman aluminium yang beratnya sekitar ${f(C.m0, 1)} g pada awal 1970-an (sekitar ${C.then} per pound) kini beratnya sekitar ${f(C.m1, 1)} g (sekitar ${C.now} per pound): logam ${r0(C.cut)}% lebih sedikit untuk minuman yang sama. Jika diteruskan, produk menjadi layanan: musik yang di-streaming alih-alih cakram, mobil yang dipakai bersama alih-alih dimiliki.</p>
      <p><b>Ketahanan</b> (durability) menyebarkan dampak pembuatan produk ke lebih banyak tahun pemakaian. Produk yang tahan dua kali lebih lama memangkas separuh dampak pembuatannya per tahun.</p>
      <p>Untuk produk yang memakai energi, tahap <b>pemakaian</b> sering paling penting. Ketel ${K.P / 1000} kW memanaskan air dari ${K.t0} °C ke ${K.t1} °C:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}Q_\text{full} &= mc\Delta T = ${K.full}\times${K.c}\times${K.dT} = ${r0(K.Qfull / 1000)}\ \text{kJ}\\ Q_\text{mug} &= ${K.cup}\times${K.c}\times${K.dT} = ${r0(K.Qcup / 1000)}\ \text{kJ}\end{aligned}`)}</div>
      <p>Mendidihkan hanya yang dibutuhkan menghemat ${f(K.save, 3)} kWh sekali pakai; pada ${K.boils} kali mendidihkan sehari, itu sekitar ${r0(K.year)} kWh setahun dari satu ketel. Pada gambar, air untuk satu cangkir mendidih dalam ${r0(K.tCup)} detik, ketel penuh dalam ${r0(K.tFull)} detik. Desain dapat mengarahkan kebiasaan: indikator air yang jelas, tanda minimum satu cangkir, ketel yang hanya memanaskan apa yang dituang.</p>`,
    cam: { target: [ST.energy - 1.5, 2.6, 0], az: 0, el: 10, dist: 52 }, lit: 'ebars', look: {}, scene: 'energy',
    fig: "Ketel penuh dan seukuran satu cangkir",
  },
  {
    kicker: "C2.2 · IB Design Technology", title: "Ekonomi sirkular", sub: "linear dan sirkular",
    body: `
      <p class="lede">Kebanyakan produk mengikuti <b>ekonomi linear</b>: ambil bahan, buat produk, pakai, buang. Setiap produk baru membutuhkan bahan baru, dan yang lama menjadi sampah.</p>
      <p><b>Ekonomi sirkular</b> merancang sampah agar hilang. Tiga prinsipnya, sebagaimana dirumuskan Ellen MacArthur Foundation, adalah menghilangkan sampah dan polusi, mengedarkan produk dan bahan pada nilai tertingginya, dan meregenerasi sistem alam.</p>
      <p>Pada gambar, ${F.n} produk dibuat satu demi satu. Dalam garis lurus, masing-masing mengambil muatan bahan baru dan berakhir di tempat pembuangan akhir: ${F.n} muatan seluruhnya. Dalam lingkaran, ${r0(F.r * 100)}% setiap produk dipulihkan dan dibuat menjadi produk berikutnya:</p>
      <div class="eq">${tex(String.raw`\text{new material} = 1 + (${F.n} - 1)(1 - ${F.r}) = ${f(F.virgin, 2)}\ \text{loads}`)}</div>
      <p>sepertiga dari angka linear, dengan ${f(F.n - F.virgin, 2)} muatan terhindar dari tempat pembuangan akhir. Pemulihan nyata tidak pernah lengkap: bahan hilang, menurun mutunya, atau terkontaminasi, sehingga ekonomi sirkular juga membutuhkan produk yang sejak awal memakai lebih sedikit dan bertahan lebih lama.</p>`,
    cam: { target: [ST.flow + 0.5, 1.4, 0], az: 0, el: 6, dist: 54 }, lit: 'circular', look: {}, scene: 'flow',
    fig: "Linear dan sirkular",
  },
  {
    kicker: "C2.2 · IB Design Technology", title: "Diagram kupu-kupu", sub: "siklus teknis dan biologis",
    body: `
      <p class="lede"><b>Diagram kupu-kupu</b> (butterfly diagram) dari Ellen MacArthur Foundation memetakan bagaimana bahan mengalir dalam ekonomi sirkular. Di tengahnya mengalir rantai nilai, dari bahan ke komponen, produk, layanan, dan pengguna. Lingkaran di kedua sisinya adalah sayapnya.</p>
      <p><b>Siklus teknis</b> untuk bahan yang tidak habis dipakai: logam, plastik, elektronik. Lingkarannya, dari dalam ke luar:</p>
      ${tbl(['loop', "apa yang terjadi"], [["<b>merawat, memperbaiki</b>", "pengguna menjaga produk tetap berfungsi"], ["<b>memakai ulang, mendistribusikan ulang</b>", "produk berpindah ke pengguna lain apa adanya"], ["<b>memperbarui, memanufaktur ulang</b>", "dipulihkan, atau dibangun kembali dari komponen bekas hingga seperti baru"], ["<b>mendaur ulang</b>", "produk diuraikan menjadi materialnya"]])}
      <p>Lingkaran terdalam mempertahankan nilai paling banyak: memperbaiki produk menyelamatkan semua energi dan tenaga kerja dalam komponennya, sedangkan mendaur ulang hanya menyelamatkan bahannya, dengan biaya mengolahnya kembali. Jadi perancang menargetkan lingkaran sesempit mungkin.</p>
      <p><b>Siklus biologis</b> untuk bahan yang dikonsumsi, seperti makanan, kapas, dan kayu. Bahan ini <b>berjenjang</b> (cascade) melalui pemakaian yang nilainya menurun (kayu menjadi papan partikel menjadi bahan bakar), diambil biokimianya, dan kembali ke tanah melalui pengomposan atau pencernaan anaerob, yang juga menghasilkan biogas. Produk yang mencampur keduanya, seperti campuran kapas–poliester, tidak termasuk ke siklus mana pun.</p>`,
    cam: { target: [ST.butterfly, 1.5, 0], az: 0, el: 4, dist: 52 }, lit: 'inner', look: {}, scene: 'butterfly',
    fig: "Lingkar teknis dan biologis",
  },
  {
    kicker: "C2.2 · IB Design Technology", title: "Desain untuk pembongkaran", sub: "dan manufaktur ulang",
    body: `
      <p class="lede"><b>Desain untuk pembongkaran</b> (design for disassembly) membuat produk cepat dibongkar, sehingga dapat diperbaiki, ditingkatkan, dimanufaktur ulang, atau dipilah menjadi bahan murni untuk didaur ulang.</p>
      <ul>
        <li>komponen yang lebih sedikit, dan jenis bahan yang lebih sedikit;</li>
        <li>sekrup dan snap-fit alih-alih perekat, las, atau paku keling; kepala pengikat standar;</li>
        <li>modul yang dapat dicabut: baterai pada konektor, bukan disolder;</li>
        <li>bahan yang ditandai jenisnya (seperti kode resin pada plastik).</li>
      </ul>
      <p>Pada gambar, rancangan A terurai dengan ${D.A.screw} sekrup, ${D.A.snap} snap-fit, dan konektor colok. Dengan waktu per pengikat ${Fz.screw} detik, ${Fz.snap} detik, dan ${Fz.plug} detik (hipotetis), dan ${Fz.glue} detik untuk setiap sambungan lem yang harus dipanaskan dan dicongkel:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t_A &= ${D.A.screw}(${Fz.screw}) + ${D.A.snap}(${Fz.snap}) + ${D.A.plug}(${Fz.plug}) = ${D.tA}\ \text{s}\\ t_B &= ${D.B.screw}(${Fz.screw}) + ${D.B.glue}(${Fz.glue}) + ${D.B.plug}(${Fz.plug}) = ${D.tB}\ \text{s}\end{aligned}`)}</div>
      <p><b>Manufaktur ulang</b> (remanufacture) mengembalikan produk bekas ke kondisi seperti baru, dengan garansi: produk dibongkar, dibersihkan, diperiksa, komponen aus diganti, dan dibangun kembali. Mesin dan gearbox mobil, kartrid printer, dan furnitur kantor rutin dimanufaktur ulang, dengan memakai sebagian kecil bahan dan energi produk baru. Ini hanya menguntungkan jika produk mudah dibongkar.</p>`,
    cam: { target: [ST.disasm + 1.5, 1.8, 0], az: 16, el: 18, dist: 46 }, lit: 'battery', look: {}, scene: 'disasm',
    fig: "Produk dibongkar melawan waktu",
  },
  {
    kicker: "C3.1 · IB Design Technology", title: "Analisis dan evaluasi produk", sub: "kriteria dan uji pengguna",
    body: `
      <p class="lede"><b>Analisis produk</b> menilai produk yang sudah ada terhadap sekumpulan kriteria: untuk belajar darinya, membandingkannya dengan pesaing, atau mengevaluasi purwarupa terhadap spesifikasinya.</p>
      <p>Kriteria yang umum adalah fungsi, ergonomi, estetika, ketahanan, biaya, bahan dan manufaktur, keselamatan, dan keberlanjutan. Bukti berasal dari beberapa metode: <b>uji coba pengguna</b>, tempat orang memakai produk dalam keadaan sebenarnya dan melaporkannya; <b>uji kinerja</b> (uji jatuh, tugas berwaktu, pengukuran); <b>penilaian ahli</b>; dan <b>benchmarking</b> terhadap produk pesaing.</p>
      <p>Di sini panel lima pengguna menilai dua botol dari 1 sampai 5 pada enam kriteria (hipotetis). Gambar ini memplot rata-ratanya:</p>
      ${tbl(['criterion', "botol X", "botol Y"], M.ACRIT.map((c, i) => [c, f(M.MEANS.X[i], 1), f(M.MEANS.Y[i], 1)]).concat([["<b>keseluruhan</b>", `<b>${f(M.OVERALL.X, 2)}</b>`, `<b>${f(M.OVERALL.Y, 2)}</b>`]]))}
      <p>X menang dalam fungsi dan tampilan; Y dalam ergonomi, ketahanan, dan keberlanjutan, serta secara keseluruhan. Bagan radar menunjukkan bentuk ini sekilas. Evaluasi harus menyatakan seberapa andal buktinya: lima pengguna adalah sampel kecil, mungkin tidak representatif; skor bersifat subjektif; dan kriteria mungkin layak diberi bobot berbeda.</p>`,
    cam: { target: [ST.analysis, 1.8, 0], az: 0, el: 0, dist: 46 }, lit: 'prodX', look: {}, scene: 'analysis',
    fig: "Dua botol pada enam kriteria",
  },
  {
    kicker: "C3.2 · IB Design Technology HL", title: "Penilaian siklus hidup", sub: "dari buaian hingga liang lahat",
    body: `
      <p class="lede"><b>Penilaian siklus hidup</b> (life cycle assessment, LCA) mengukur dampak lingkungan sebuah produk sepanjang hidupnya, sehingga rancangan dapat dibandingkan dan tahap terburuknya ditemukan.</p>
      <p>Distandarkan dalam ISO 14040, penilaian ini punya empat fase: <b>tujuan dan lingkup</b> (apa yang dibandingkan, dan <b>unit fungsional</b>, seperti satu minuman yang dibawa); <b>analisis inventaris</b> (setiap masukan bahan dan energi serta setiap keluaran emisi dan limbah pada setiap tahap); <b>penilaian dampak</b> (apa yang dilakukan aliran itu: pemanasan global, pengasaman, penipisan sumber daya); dan <b>interpretasi</b>.</p>
      <p>Tahapnya adalah bahan mentah, manufaktur, distribusi, pemakaian, dan akhir masa pakai. Studi yang berhenti di gerbang pabrik adalah <b>cradle to gate</b>; yang sampai pembuangan adalah <b>cradle to grave</b>; yang bahannya menjadi produk baru adalah <b>cradle to cradle</b>.</p>
      <p>Gambar ini menyusun inventaris energi botol PET sekali pakai ${M.PET.m * 1000} g (nilai kasar yang umum), tahap demi tahap:</p>
      ${tbl(['stage', "energi (MJ)"], M.STAGES.map((s, i) => [s, f(L.pet[i], 2)]).concat([["<b>total</b>", `<b>${f(L.petEach, 2)}</b>`]]))}
      <p>Bahan mentahnya, ${M.PET.m * 1000} g pada sekitar ${M.PET.ee} MJ/kg, adalah ${r0(L.pet[0] / L.petEach * 100)}% dari total. Jadi botol yang lebih ringan, atau PET daur ulang, menyerang tahap terbesar.</p>`,
    cam: { target: [ST.stages, 2.6, 0], az: 0, el: 12, dist: 54 }, lit: 'stagebars', look: {}, scene: 'stages',
    fig: "Energi botol PET, tahap demi tahap",
  },
  {
    kicker: "C3.2 · IB Design Technology HL", title: "Membandingkan dua botol", sub: "perbandingan LCA",
    body: `
      <p class="lede">LCA paling berguna sebagai perbandingan. Di sini unit fungsionalnya adalah satu kali isi botol 500 mL, dan pilihannya adalah botol PET sekali pakai baru setiap kali, atau satu botol baja nirkarat yang dapat dipakai ulang dan dicuci setiap selesai dipakai.</p>
      ${tbl(['stage', "PET (MJ)", "baja (MJ)"], M.STAGES.map((s, i) => [s, f(L.pet[i], 2), i === 3 ? `${f(L.steel[i], 2)} per pemakaian` : f(L.steel[i], 2)]))}
      <p>Botol baja (${M.STEEL.m * 1000} g pada sekitar ${M.STEEL.ee} MJ/kg) mulai tertinggal ${f(L.steelFixed, 1)} MJ, lalu hanya menambah ${L.steelUse} MJ per pemakaian untuk pencucian; PET menambah ${f(L.petEach, 2)} MJ setiap pemakaian. Keduanya impas ketika</p>
      <div class="eq">${tex(String.raw`${f(L.steelFixed, 1)} + ${L.steelUse}n = ${f(L.petEach, 2)}n \;\Rightarrow\; n = \frac{${f(L.steelFixed, 1)}}{${f(L.petEach, 2)} - ${L.steelUse}} = ${f(L.even, 1)}`)}</div>
      <p>sehingga mulai pemakaian ke-${Math.ceil(L.even)}, botol baja telah memakai energi lebih sedikit. Jawabannya bergantung pada asumsi (nilai kasar yang umum di sini): cuci dengan tangan dalam air dingin dan impasnya lebih cepat; hilangkan setelah sepuluh pemakaian dan ia tidak pernah impas. LCA yang baik menyatakan asumsinya dan menguji seberapa sensitif hasilnya terhadap asumsi itu.</p>`,
    cam: { target: [ST.compare + 0.5, 2.0, 0], az: 0, el: 4, dist: 52 }, lit: 'even', look: {}, scene: 'compare',
    fig: "Energi terhadap jumlah pemakaian",
  },
  {
    kicker: "C3.2 · IB Design Technology HL", title: "Indikator eko", sub: "satu angka untuk banyak dampak",
    body: `
      <p class="lede">LCA lengkap memberi banyak dampak terpisah. Metode <b>eco-indicator</b> memberi bobot pada dampak-dampak itu menjadi satu skor, sehingga perancang dapat membandingkan pilihan dengan cepat.</p>
      <p><b>Eco-indicator 99</b>, misalnya, memodelkan kerusakan pada kesehatan manusia, ekosistem, dan sumber daya, memberi bobot pada ketiganya, dan memberi skor dalam <b>milipoin</b> (mPt) per kilogram bahan, per kilowatt-jam, per ton-kilometer pengangkutan. Perancang mengalikan setiap jumlah dengan indikatornya lalu menjumlahkan.</p>
      <p>Dengan indikator ilustratif ${M.EI.pet} mPt/kg untuk PET dan ${M.EI.steel} mPt/kg untuk baja nirkarat:</p>
      ${tbl(['stage', "PET (mPt)", "baja (mPt)"], M.STAGES.map((s, i) => [s, f(E.pet[i], 1), i === 3 ? `${f(E.steel[i], 1)} per pemakaian` : f(E.steel[i], 1)]).concat([["<b>untuk membuat dan mengirim</b>", `<b>${f(E.petEach, 1)}</b> per botol`, `<b>${f(E.steelFixed, 1)}</b>`]]))}
      <div class="eq">${tex(String.raw`n = \frac{${f(E.steelFixed, 1)}}{${f(E.petEach, 1)} - ${E.steelUse}} = ${f(E.even, 1)}\ \text{uses}`)}</div>
      <p>Skor tunggal menempatkan titik impas pada sekitar ${r0(E.even)} pemakaian, bukan ${r0(L.even)}: skor tunggal menghitung dampak bahan baja lebih besar daripada yang disarankan energinya saja. Eco-indicator cepat dan mudah dibandingkan, tetapi pembobotannya adalah penilaian nilai, dan satu angka menyembunyikan dampak mana yang menggerakkannya; ia lebih cocok untuk keputusan desain awal daripada klaim akhir.</p>`,
    cam: { target: [ST.eco + 1, 2.0, 0], az: 0, el: 6, dist: 46 }, lit: 'ecobars', look: {}, scene: 'eco',
    fig: "Poin eko seiring bertambahnya pemakaian",
  },
];

export const PLATES = {
  ring: { text: "Siklus hidup: lima tahap, dan kembali ke awal jika botol didaur ulang.", facts: () => [] },
  ...Object.fromEntries(M.STAGES.map((s, i) => [`st_${i}`, { text: `${cap(s)}.`, facts: () => [] }])),
  bottle: { text: "Botol minuman PET yang bergerak melalui hidupnya.", facts: s => [['stage', M.STAGES[M.cycle(s, 'life', 5).k]]] },
  short: { text: `Ponsel yang dirancang bertahan ${O.short} tahun.`, facts: () => [["ponsel dalam 10 tahun", `${O.nShort}`], ["CO₂e untuk membuatnya", `${O.cShort} kg`]] },
  long: { text: `Ponsel yang dirancang bertahan ${O.long} tahun.`, facts: () => [["ponsel dalam 10 tahun", `${O.nLong}`], ["CO₂e untuk membuatnya", `${O.cLong} kg`]] },
  cursor: { text: "Tahun-tahun berlalu.", facts: s => [['year', f(O.years * M.smooth(0.03, 0.85, M.U(s, 'obsolete')), 1)]] },
  phoneA: { text: "Ponsel A: layar, papan, baterai, dan penutup belakang terurai.", facts: () => [['repairability', `${f(M.RIX.A, 1)}/10`]] },
  phoneB: { text: "Ponsel B: dilem; layarnya nyaris tidak terangkat.", facts: () => [['repairability', `${f(M.RIX.B, 1)}/10`]] },
  screws: { text: "Empat sekrup standar menahan ponsel A.", facts: () => [] },
  glue: { text: "Perekat di sekeliling layar ponsel B.", facts: () => [] },
  pboard: { text: "Tiga pilar keberlanjutan.", facts: () => [] },
  env: { text: "Lingkungan: sumber daya, energi, emisi, limbah.", facts: () => [] },
  soc: { text: "Sosial: kesehatan, keselamatan, tenaga kerja yang adil, komunitas.", facts: () => [] },
  econ: { text: "Ekonomi: biaya, laba, lapangan kerja.", facts: () => [] },
  core: { text: "Tempat ketiganya tumpang tindih: desain berkelanjutan.", facts: () => [] },
  kfull: { text: `Ketel yang diisi sampai ${K.full} L.`, facts: () => [["energi untuk mendidihkan", `${r0(K.Qfull / 1000)} kJ`], ['time', `${r0(K.tFull)} s`]] },
  kcup: { text: `Ketel dengan ${K.cup} L, satu cangkir, dan batas minimum.`, facts: () => [["energi untuk mendidihkan", `${r0(K.Qcup / 1000)} kJ`], ['time', `${r0(K.tCup)} s`]] },
  ebars: { text: "Energi yang telah diberikan ke air sejauh ini, Q = mcΔT.", facts: () => [["dihemat per perebusan", `${f(K.save, 3)} kWh`], ["setahun", `${r0(K.year)} kWh`]] },
  linear: { text: "Ambil, buat, pakai, buang.", facts: () => [["material baru", `${F.n} muatan untuk ${F.n} produk`]] },
  landfill: { text: "Tempat pembuangan akhir, bertambah dengan setiap produk.", facts: () => [] },
  circular: { text: `Lingkaran yang memulihkan ${r0(F.r * 100)}% setiap produk.`, facts: () => [["material baru", `${f(F.virgin, 2)} muatan untuk ${F.n} produk`]] },
  spine: { text: "Rantai nilai: bahan, komponen, produk, layanan, pengguna.", facts: () => [] },
  inner: { text: "Pemeliharaan dan perbaikan: lingkar tersempit.", facts: () => [] },
  tech: { text: "Lingkaran teknis: pakai ulang, manufaktur ulang, daur ulang.", facts: () => [] },
  bio: { text: "Lingkaran biologis: berjenjang, biokimia, kompos, dan biogas.", facts: () => [] },
  housing: { text: "Casing: sebuah baki dan sebuah tutup.", facts: () => [] },
  fixings: { text: "Pengikat, dilepas berurutan.", facts: () => [['screws', `${D.A.screw} × ${Fz.screw} detik`], ['snap-fits', `${D.A.snap} × ${Fz.snap} detik`], ['connector', `${D.A.plug} × ${Fz.plug} detik`]] },
  battery: { text: "Baterai, komponen yang paling sering diganti.", facts: () => [["keluar setelah", `${D.tA} s`]] },
  dbars: { text: "Waktu untuk melepas baterai.", facts: () => [['A', `${D.tA} s`], ["B (berlem)", `${D.tB} s`]] },
  radar: { text: "Enam kriteria, diberi skor 1–5; cincin pada setiap skor.", facts: () => [] },
  prodX: { text: "Botol X: skor rata-rata panel.", facts: () => M.ACRIT.map((c, i) => [c, f(M.MEANS.X[i], 1)]) },
  prodY: { text: "Botol Y: skor rata-rata panel.", facts: () => M.ACRIT.map((c, i) => [c, f(M.MEANS.Y[i], 1)]) },
  stations: { text: "Lima tahap siklus hidup.", facts: () => [] },
  petbottle: { text: `Botol PET ${M.PET.m * 1000} g.`, facts: () => [['material', `${M.PET.ee} MJ/kg`]] },
  stagebars: { text: "Energi pada setiap tahap, MJ per botol (nilai kasar yang umum).", facts: () => M.STAGES.map((s, i) => [s, f(L.pet[i], 2)]) },
  petline: { text: "PET sekali pakai: botol baru setiap kali pakai.", facts: () => [["per pemakaian", `${f(L.petEach, 2)} MJ`]] },
  steelline: { text: "Botol baja yang dapat dipakai ulang, dicuci setiap selesai dipakai.", facts: () => [["untuk membuat dan mengirim", `${f(L.steelFixed, 1)} MJ`], ["per pemakaian", `${L.steelUse} MJ`]] },
  even: { text: "Jumlah pemakaian titik impas.", facts: () => [['n', f(L.even, 1)]] },
  ecobars: { text: "Poin eco-indicator seiring pemakaian bertambah (nilai ilustratif).", facts: () => [['break-even', `${f(E.even, 1)} uses`]] },
};
