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
    kicker: "Bab 4", title: "Reka bentuk mampan", sub: "tanggungjawab, ekonomi bulatan dan kitar hayat",
    body: `
      <p class="lede">Setiap produk mempunyai hayat: bahannya digali atau ditanam, ia dibuat, dihantar, digunakan, dan akhirnya dibuang, digunakan semula atau dikitar semula. Kebanyakan yang berlaku pada setiap peringkat ditetapkan di papan lukisan.</p>
      <p>Bab ini bermula dengan <b>tanggungjawab pereka bentuk</b>: kepada pengguna, kepada orang yang membuat produk, dan kepada planet, termasuk berapa lama produk dimaksudkan bertahan dan sama ada ia boleh dibaiki. Kemudian datang strategi <b>reka bentuk lestari</b> dan <b>ekonomi bulatan</b>, yang bertujuan mengekalkan produk dan bahan dalam penggunaan dan bukannya di tapak pelupusan.</p>
      <p>Akhir sekali, alat untuk menilai reka bentuk: <b>analisis produk</b> terhadap kriteria, dengan pengguna sebenar, dan, pada HL, <b>penilaian kitar hayat</b>, yang menjumlahkan kesan produk dari buaian ke liang lahad. Satu produk melalui halaman-halaman itu: botol minuman.</p>`,
    cam: { target: [ST.life, 0.5, 0], az: 0, el: 34, dist: 62 }, lit: 'bottle', look: {}, scene: 'life',
    fig: "Kitar hayat sebuah botol",
  },
  {
    kicker: "C1.1 · IB Teknologi Reka Bentuk", title: "Tanggungjawab pereka bentuk", sub: "etika dan kelapukan terancang",
    body: `
      <p class="lede">Keputusan pereka bentuk menjangkau jauh melampaui produk: kepada orang yang menggunakannya, orang yang membuatnya, dan alam sekitar tempat ia dibuat dan berakhir.</p>
      <p><b>Reka bentuk beretika</b> bermaksud produk yang selamat dan jujur tentang apa yang dilakukannya; yang merangkumi orang dengan kebolehan, umur dan budaya yang berbeza; yang dibuat tanpa mengeksploitasi pekerja; dan yang menghormati privasi dan data pengguna. Pereka bentuk juga memilih sama ada hendak mereka bentuk atau tidak: sesetengah taklimat patut dicabar.</p>
      <p><b>Keusangan terancang</b> ialah mereka bentuk produk supaya mempunyai hayat berguna yang terhad, supaya ia diganti lebih awal. Ia mengambil beberapa bentuk:</p>
      ${tbl(['kind', "bagaimana ia menamatkan hayat produk"], [["<b>fungsian</b>", "bahagian yang haus awal, bateri yang tidak boleh diganti"], ["<b>teknologi</b>", "kemas kini perisian yang terhenti, piawaian baharu yang tidak dapat dipenuhi produk lama"], ["<b>dirasakan</b> (gaya)", "fesyen dan pemasaran menjadikan produk yang berfungsi terasa ketinggalan zaman"]])}
      <p>Ia menjual lebih banyak produk, tetapi setiap satu membawa kesan pembuatannya. Dalam rajah, dalam tempoh ${O.years} tahun, telefon yang direka untuk bertahan ${O.short} tahun dibeli ${O.nShort} kali dan yang direka untuk bertahan ${O.long} tahun dibeli ${O.nLong} kali. Pada kira-kira ${O.co2} kg CO₂e untuk membuat setiap satu (hipotetik), itu ialah ${O.cShort} kg berbanding ${O.cLong} kg: separuh pelepasan daripada membuat telefon, untuk penggunaan yang sama.</p>`,
    cam: { target: [ST.obsolete + 1.8, 1.0, 0], az: 0, el: 6, dist: 48 }, lit: 'short', look: {}, scene: 'obsolete',
    fig: "Dua telefon sepanjang sepuluh tahun",
  },
  {
    kicker: "C1.1 · IB Teknologi Reka Bentuk", title: "Hak untuk membaiki", sub: "produk yang direka bentuk untuk dibaiki",
    body: `
      <p class="lede"><b>Hak untuk membaiki</b> ialah idea bahawa pemilik, dan pembaik bebas, patut dapat membaiki produk yang mereka beli, dengan akses kepada bahagian, alat dan maklumat.</p>
      <p>Undang-undang di EU dan di beberapa negeri AS kini menghendaki sesetengah pengilang membekalkan alat ganti dan manual pembaikan selama beberapa tahun. Perancis, sejak 2021, menghendaki banyak produk elektronik menunjukkan <b>indeks kebolehbaikan</b> daripada 10, dibina daripada kriteria seperti ini, masing-masing diberi skor daripada 10:</p>
      ${tbl(['criterion', "telefon A", "telefon B"], M.RCRIT.map((c, i) => [c, M.RSCORE.A[i], M.RSCORE.B[i]]).concat([["<b>indeks</b> (min)", `<b>${f(M.RIX.A, 1)}</b>`, `<b>${f(M.RIX.B, 1)}</b>`]]))}
      <div class="eq">${tex(String.raw`\text{A: } \frac{${M.RSCORE.A.join('+')}}{${M.RCRIT.length}} = ${f(M.RIX.A, 1)} \qquad \text{B: } \frac{${M.RSCORE.B.join('+')}}{${M.RCRIT.length}} = ${f(M.RIX.B, 1)}`)}</div>
      <p>(Telefon dan skor adalah hipotetik; indeks sebenar memberi pemberat kepada kriteria dan subkriterianya.) Dalam rajah, telefon A terbuka dengan empat skru piawai: bateri dan skrin boleh ditukar dalam beberapa minit. Skrin dan bateri telefon B dilekatkan; mencungkilnya terbuka berisiko memecahkan skrin. Mereka bentuk untuk pembaikan bermaksud pengikat piawai dan bukannya pelekat, bahagian modular, alat ganti yang dijual, dan manual yang diterbitkan.</p>`,
    cam: { target: [ST.repair, 1.4, 0], az: 0, el: 30, dist: 44 }, lit: 'phoneA', look: {}, scene: 'repair',
    fig: "Satu telefon berskru dan satu yang bergam",
  },
  {
    kicker: "C2.1 · IB Teknologi Reka Bentuk", title: "Reka bentuk untuk kemampanan", sub: "tiga tonggak",
    body: `
      <p class="lede"><b>Pembangunan lestari</b> memenuhi keperluan masa kini tanpa menjejaskan keupayaan generasi akan datang untuk memenuhi keperluan mereka. Produk yang lestari melakukan ini dalam tiga cara sekali gus.</p>
      ${tbl(['pillar', "seorang pereka bentuk bertanya"], [["<b>alam sekitar</b>", "Berapa banyak bahan dan tenaga yang digunakannya? Apa yang dilepaskannya? Apa yang berlaku kepadanya pada akhirnya?"], ["<b>sosial</b>", "Adakah ia selamat dan adil bagi orang yang membuat, menggunakan dan melupuskannya? Adakah ia memenuhi keperluan mereka?"], ["<b>ekonomi</b>", "Bolehkah ia dibuat dan dijual pada harga yang mengekalkan perniagaan, dan pekerjanya?"]])}
      <p>Produk yang hanya memenuhi satu atau dua tonggak tidak lestari: produk murah yang boleh dikitar semula tetapi dibuat oleh pekerja yang dieksploitasi gagal dalam ujian sosial; produk beretika berkesan rendah yang tidak mampu dibeli sesiapa gagal dalam ujian ekonomi. Rajah menggelongsorkan ketiga-tiganya bersama; kelestarian ialah tempat ia bertindih. Perniagaan yang melaporkan ketiga-tiganya bercakap tentang <b>garis dasar tiga serangkai</b>: manusia, planet, keuntungan.</p>
      <p><b>Reka bentuk eko</b> menukar tonggak alam sekitar menjadi strategi yang digunakan pada setiap peringkat kitar hayat: pilih bahan berkesan rendah, gunakan lebih sedikit, jadikan pengeluaran cekap, kurangkan pembungkusan dan pengangkutan, kurangkan tenaga dan bahan guna habis semasa penggunaan, jadikan produk tahan lama, dan rancang akhir hayatnya.</p>`,
    cam: { target: [ST.pillars, 2.2, 0], az: 0, el: 0, dist: 46 }, lit: 'core', look: {}, scene: 'pillars',
    fig: "Alam sekitar, sosial, ekonomi",
  },
  {
    kicker: "C2.1 · IB Teknologi Reka Bentuk", title: "Bahan lebih sedikit, hayat lebih panjang, tenaga lebih rendah", sub: "dematerialisasi, ketahanan, tenaga semasa penggunaan",
    body: `
      <p class="lede"><b>Dematerialisasi</b> memberi fungsi yang sama dengan bahan yang lebih sedikit. Tin minuman aluminium yang beratnya kira-kira ${f(C.m0, 1)} g pada awal 1970-an (kira-kira ${C.then} bagi setiap paun) kini beratnya kira-kira ${f(C.m1, 1)} g (kira-kira ${C.now} bagi setiap paun): ${r0(C.cut)}% kurang logam untuk minuman yang sama. Jika diteruskan lebih jauh, produk menjadi perkhidmatan: muzik dialirkan dan bukannya cakera, kereta dikongsi dan bukannya dimiliki.</p>
      <p><b>Ketahanan</b> menyebarkan kesan pembuatan produk kepada lebih banyak tahun penggunaan. Produk yang bertahan dua kali lebih lama mengurangkan separuh kesan pembuatannya bagi setiap tahun.</p>
      <p>Bagi produk yang menggunakan tenaga, peringkat <b>penggunaan</b> selalunya paling penting. Cerek ${K.P / 1000} kW memanaskan air daripada ${K.t0} °C kepada ${K.t1} °C:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}Q_\text{full} &= mc\Delta T = ${K.full}\times${K.c}\times${K.dT} = ${r0(K.Qfull / 1000)}\ \text{kJ}\\ Q_\text{mug} &= ${K.cup}\times${K.c}\times${K.dT} = ${r0(K.Qcup / 1000)}\ \text{kJ}\end{aligned}`)}</div>
      <p>Mendidihkan hanya apa yang diperlukan menjimatkan ${f(K.save, 3)} kWj setiap kali; pada ${K.boils} kali didih sehari itu kira-kira ${r0(K.year)} kWj setahun daripada satu cerek. Dalam rajah, air untuk satu mug mendidih dalam ${r0(K.tCup)} s, cerek penuh dalam ${r0(K.tFull)} s. Reka bentuk boleh mendorong tabiat: tolok air yang jelas, tanda minimum satu cawan, cerek yang hanya memanaskan apa yang dikeluarkan.</p>`,
    cam: { target: [ST.energy - 1.5, 2.6, 0], az: 0, el: 10, dist: 52 }, lit: 'ebars', look: {}, scene: 'energy',
    fig: "Satu cerek penuh dan sekadar secawan",
  },
  {
    kicker: "C2.2 · IB Teknologi Reka Bentuk", title: "Ekonomi kitaran", sub: "linear dan kitaran",
    body: `
      <p class="lede">Kebanyakan produk mengikut <b>ekonomi linear</b>: ambil bahan, buat produk, gunakannya, buangnya. Setiap produk baharu memerlukan bahan baharu, dan yang lama menjadi sisa.</p>
      <p><b>Ekonomi bulatan</b> mereka bentuk sisa keluar. Tiga prinsipnya, seperti yang ditetapkan oleh Yayasan Ellen MacArthur, ialah menghapuskan sisa dan pencemaran, mengedarkan produk dan bahan pada nilai tertingginya, dan menjana semula sistem semula jadi.</p>
      <p>Dalam rajah, ${F.n} produk dibuat satu demi satu. Dalam garis, setiap satu mengambil muatan bahan baharu dan berakhir di tapak pelupusan: ${F.n} muatan kesemuanya. Dalam gelung, ${r0(F.r * 100)}% setiap produk dipulihkan dan dijadikan yang seterusnya:</p>
      <div class="eq">${tex(String.raw`\text{new material} = 1 + (${F.n} - 1)(1 - ${F.r}) = ${f(F.virgin, 2)}\ \text{loads}`)}</div>
      <p>satu pertiga daripada angka linear, dengan ${f(F.n - F.virgin, 2)} muatan dihalang daripada tapak pelupusan. Pemulihan sebenar tidak pernah lengkap: bahan hilang, merosot atau tercemar, jadi ekonomi bulatan juga memerlukan produk yang menggunakan lebih sedikit sejak awal dan bertahan lebih lama.</p>`,
    cam: { target: [ST.flow + 0.5, 1.4, 0], az: 0, el: 6, dist: 54 }, lit: 'circular', look: {}, scene: 'flow',
    fig: "Linear dan kitaran",
  },
  {
    kicker: "C2.2 · IB Teknologi Reka Bentuk", title: "Gambar rajah rama-rama", sub: "kitaran teknikal dan biologi",
    body: `
      <p class="lede"><b>Rajah rama-rama</b> Yayasan Ellen MacArthur memetakan bagaimana bahan mengalir dalam ekonomi bulatan. Di tengah-tengah berjalan rantaian nilai, daripada bahan kepada bahagian, produk, perkhidmatan dan pengguna. Gelung di kedua-dua sisi ialah sayapnya.</p>
      <p><b>Kitar teknikal</b> adalah untuk bahan yang tidak habis digunakan: logam, plastik, elektronik. Gelungnya, dari dalam ke luar:</p>
      ${tbl(['loop', "apa yang berlaku"], [["<b>menyelenggara, membaiki</b>", "pengguna memastikan produk terus berfungsi"], ["<b>guna semula, mengagihkan semula</b>", "ia diserahkan kepada pengguna lain seperti sedia ada"], ["<b>membaik pulih, mengilang semula</b>", "ia dipulihkan, atau dibina semula daripada bahagian terpakai seperti baharu"], ["<b>kitar semula</b>", "ia dipecahkan kepada bahan-bahannya"]])}
      <p>Gelung paling dalam mengekalkan nilai paling banyak: membaiki produk menjimatkan semua tenaga dan tenaga kerja dalam bahagiannya, manakala kitar semula hanya menjimatkan bahan, dengan kos memproses semulanya. Jadi pereka bentuk mensasarkan gelung yang paling ketat.</p>
      <p><b>Kitar biologi</b> adalah untuk bahan yang digunakan habis, seperti makanan, kapas dan kayu. Ia <b>mencurah</b> melalui penggunaan yang nilainya menurun (kayu kepada papan serpai kepada bahan api), diekstrak biokimianya, dan kembali ke tanah melalui pengkomposan atau pencernaan anaerob, yang juga menghasilkan biogas. Produk yang mencampurkan kedua-duanya, seperti campuran kapas–poliester, tidak tergolong dalam kitar mana-mana.</p>`,
    cam: { target: [ST.butterfly, 1.5, 0], az: 0, el: 4, dist: 52 }, lit: 'inner', look: {}, scene: 'butterfly',
    fig: "Gelung teknikal dan biologi",
  },
  {
    kicker: "C2.2 · IB Teknologi Reka Bentuk", title: "Reka bentuk untuk pembongkaran", sub: "dan pengilangan semula",
    body: `
      <p class="lede"><b>Reka bentuk untuk penyahpasangan</b> menjadikan produk cepat dibuka, supaya ia boleh dibaiki, dinaik taraf, dikilang semula atau diasingkan kepada bahan tulen untuk kitar semula.</p>
      <ul>
      <li>bahagian yang lebih sedikit, dan jenis bahan yang lebih sedikit;</li>
      <li>skru dan padanan klip dan bukannya pelekat, kimpalan atau rivet; kepala pengikat piawai;</li>
      <li>modul yang boleh dicabut: bateri pada penyambung, bukan dipateri;</li>
      <li>bahan ditandakan dengan jenisnya (seperti kod resin pada plastik).</li>
      </ul>
      <p>Dalam rajah, reka bentuk A terbuka dengan ${D.A.screw} skru, ${D.A.snap} padanan klip dan penyambung palam masuk. Dengan masa bagi setiap pengikat ${Fz.screw} s, ${Fz.snap} s dan ${Fz.plug} s (hipotetik), dan ${Fz.glue} s bagi setiap sambungan terlekat yang mesti dipanaskan dan dicungkil:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t_A &= ${D.A.screw}(${Fz.screw}) + ${D.A.snap}(${Fz.snap}) + ${D.A.plug}(${Fz.plug}) = ${D.tA}\ \text{s}\\ t_B &= ${D.B.screw}(${Fz.screw}) + ${D.B.glue}(${Fz.glue}) + ${D.B.plug}(${Fz.plug}) = ${D.tB}\ \text{s}\end{aligned}`)}</div>
      <p><b>Pengilangan semula</b> mengembalikan produk terpakai kepada keadaan seperti baharu, dengan waranti: ia dibuka, dibersihkan, diperiksa, bahagian yang haus diganti, dan dibina semula. Enjin dan kotak gear kereta, kartrij pencetak dan perabot pejabat lazim dikilang semula, menggunakan sebahagian kecil bahan dan tenaga produk baharu. Ia hanya berbaloi jika produk itu mudah dibuka.</p>`,
    cam: { target: [ST.disasm + 1.5, 1.8, 0], az: 16, el: 18, dist: 46 }, lit: 'battery', look: {}, scene: 'disasm',
    fig: "Satu produk dibongkar berlumba dengan masa",
  },
  {
    kicker: "C3.1 · IB Teknologi Reka Bentuk", title: "Analisis dan penilaian produk", sub: "kriteria dan percubaan pengguna",
    body: `
      <p class="lede"><b>Analisis produk</b> menilai produk sedia ada terhadap set kriteria: untuk belajar daripadanya, membandingkannya dengan pesaing, atau menilai prototaip terhadap spesifikasinya.</p>
      <p>Kriteria lazim ialah fungsi, ergonomik, estetik, ketahanan, kos, bahan dan pembuatan, keselamatan dan kelestarian. Bukti datang daripada beberapa kaedah: <b>percubaan pengguna</b>, yang mana orang menggunakan produk dalam persekitaran sebenarnya dan melaporkannya; <b>ujian prestasi</b> (ujian jatuh, tugas bermasa, ukuran); <b>penilaian pakar</b>; dan <b>penanda aras</b> terhadap produk pesaing.</p>
      <p>Di sini panel lima pengguna menskorkan dua botol daripada 1 hingga 5 pada enam kriteria (hipotetik). Rajah memplotkan min:</p>
      ${tbl(['criterion', "botol X", "botol Y"], M.ACRIT.map((c, i) => [c, f(M.MEANS.X[i], 1), f(M.MEANS.Y[i], 1)]).concat([["<b>keseluruhan</b>", `<b>${f(M.OVERALL.X, 2)}</b>`, `<b>${f(M.OVERALL.Y, 2)}</b>`]]))}
      <p>X menang pada fungsi dan rupa; Y pada ergonomik, ketahanan dan kelestarian, dan keseluruhan. Carta radar menunjukkan bentuk ini sepintas lalu. Penilaian patut menyatakan sejauh mana boleh dipercayai buktinya: lima pengguna ialah sampel kecil, mungkin tidak mewakili; skor bersifat subjektif; dan kriteria mungkin patut diberi pemberat yang berbeza.</p>`,
    cam: { target: [ST.analysis, 1.8, 0], az: 0, el: 0, dist: 46 }, lit: 'prodX', look: {}, scene: 'analysis',
    fig: "Dua botol pada enam kriteria",
  },
  {
    kicker: "C3.2 · IB Teknologi Reka Bentuk HL", title: "Penilaian kitar hayat", sub: "dari buaian ke liang lahad",
    body: `
      <p class="lede"><b>Penilaian kitar hayat</b> (LCA) mengukur kesan alam sekitar produk sepanjang hayatnya, supaya reka bentuk boleh dibandingkan dan peringkat paling buruknya ditemui.</p>
      <p>Dipiawaikan dalam ISO 14040, ia mempunyai empat fasa: <b>matlamat dan skop</b> (apa yang dibandingkan, dan <b>unit fungsian</b>, seperti satu minuman yang dibawa); <b>analisis inventori</b> (setiap input bahan dan tenaga dan setiap output pelepasan dan sisa pada setiap peringkat); <b>penilaian kesan</b> (apa yang dilakukan oleh aliran itu: pemanasan global, pengasidan, pengurangan sumber); dan <b>tafsiran</b>.</p>
      <p>Peringkatnya ialah bahan mentah, pembuatan, pengedaran, penggunaan dan akhir hayat. Kajian yang berhenti di pintu kilang ialah <b>buaian ke pintu</b>; yang hingga pelupusan ialah <b>buaian ke liang lahad</b>; yang bahannya menjadi produk baharu ialah <b>buaian ke buaian</b>.</p>
      <p>Rajah membina inventori tenaga botol PET sekali guna ${M.PET.m * 1000} g (nilai lazim yang kasar), peringkat demi peringkat:</p>
      ${tbl(['stage', "tenaga (MJ)"], M.STAGES.map((s, i) => [s, f(L.pet[i], 2)]).concat([["<b>jumlah</b>", `<b>${f(L.petEach, 2)}</b>`]]))}
      <p>Bahan mentah, ${M.PET.m * 1000} g pada kira-kira ${M.PET.ee} MJ/kg, ialah ${r0(L.pet[0] / L.petEach * 100)}% daripada jumlah. Jadi botol yang lebih ringan, atau PET kitar semula, menyerang peringkat terbesar.</p>`,
    cam: { target: [ST.stages, 2.6, 0], az: 0, el: 12, dist: 54 }, lit: 'stagebars', look: {}, scene: 'stages',
    fig: "Tenaga sebuah botol PET, peringkat demi peringkat",
  },
  {
    kicker: "C3.2 · IB Teknologi Reka Bentuk HL", title: "Membandingkan dua botol", sub: "satu perbandingan LCA",
    body: `
      <p class="lede">LCA paling berguna sebagai perbandingan. Di sini unit fungsian ialah satu isian botol 500 mL, dan pilihannya ialah botol PET sekali guna yang baharu setiap kali, atau satu botol keluli tahan karat boleh guna semula yang dibasuh selepas setiap penggunaan.</p>
      ${tbl(['stage', "PET (MJ)", "keluli (MJ)"], M.STAGES.map((s, i) => [s, f(L.pet[i], 2), i === 3 ? `${f(L.steel[i], 2)} bagi setiap penggunaan` : f(L.steel[i], 2)]))}
      <p>Botol keluli (${M.STEEL.m * 1000} g pada kira-kira ${M.STEEL.ee} MJ/kg) bermula ${f(L.steelFixed, 1)} MJ di belakang, kemudian hanya menambah ${L.steelUse} MJ setiap penggunaan untuk dibasuh; PET menambah ${f(L.petEach, 2)} MJ setiap penggunaan. Keduanya mencapai pulang modal apabila</p>
      <div class="eq">${tex(String.raw`${f(L.steelFixed, 1)} + ${L.steelUse}n = ${f(L.petEach, 2)}n \;\Rightarrow\; n = \frac{${f(L.steelFixed, 1)}}{${f(L.petEach, 2)} - ${L.steelUse}} = ${f(L.even, 1)}`)}</div>
      <p>jadi mulai penggunaan ke-${Math.ceil(L.even)}, botol keluli telah menggunakan tenaga yang lebih sedikit. Jawapannya bergantung pada andaian (nilai lazim yang kasar di sini): basuh dengan tangan dalam air sejuk dan ia pulang modal lebih awal; hilangkannya selepas sepuluh kali penggunaan dan ia tidak akan pulang modal. LCA yang baik menyatakan andaiannya dan menguji sejauh mana peka keputusan terhadapnya.</p>`,
    cam: { target: [ST.compare + 0.5, 2.0, 0], az: 0, el: 4, dist: 52 }, lit: 'even', look: {}, scene: 'compare',
    fig: "Tenaga melawan bilangan penggunaan",
  },
  {
    kicker: "C3.2 · IB Teknologi Reka Bentuk HL", title: "Penunjuk eko", sub: "satu nombor untuk banyak kesan",
    body: `
      <p class="lede">LCA penuh memberi banyak kesan yang berasingan. Kaedah <b>penunjuk eko</b> memberi pemberat kepadanya menjadi satu skor, supaya pereka bentuk boleh membandingkan pilihan dengan cepat.</p>
      <p><b>Penunjuk eko 99</b>, misalnya, memodelkan kerosakan kepada kesihatan manusia, ekosistem dan sumber, memberi pemberat kepada ketiga-tiganya, dan memberi skor dalam <b>milimata</b> (mPt) bagi setiap kilogram bahan, setiap kilowatt-jam, setiap tan-kilometer pengangkutan. Pereka bentuk mendarabkan setiap jumlah dengan penunjuknya dan menambah.</p>
      <p>Dengan penunjuk ilustrasi ${M.EI.pet} mPt/kg bagi PET dan ${M.EI.steel} mPt/kg bagi keluli tahan karat:</p>
      ${tbl(['stage', "PET (mPt)", "keluli (mPt)"], M.STAGES.map((s, i) => [s, f(E.pet[i], 1), i === 3 ? `${f(E.steel[i], 1)} bagi setiap penggunaan` : f(E.steel[i], 1)]).concat([["<b>untuk membuat dan menghantar</b>", `<b>${f(E.petEach, 1)}</b> bagi setiap botol`, `<b>${f(E.steelFixed, 1)}</b>`]]))}
      <div class="eq">${tex(String.raw`n = \frac{${f(E.steelFixed, 1)}}{${f(E.petEach, 1)} - ${E.steelUse}} = ${f(E.even, 1)}\ \text{uses}`)}</div>
      <p>Satu skor itu meletakkan pulang modal pada kira-kira ${r0(E.even)} penggunaan, bukan ${r0(L.even)}: satu skor itu mengira kesan bahan keluli lebih daripada yang dicadangkan oleh tenaga sahaja. Penunjuk eko pantas dan mudah dibandingkan, tetapi pemberat ialah pertimbangan nilai, dan satu nombor menyembunyikan kesan mana yang mendorongnya; ia lebih sesuai untuk keputusan reka bentuk awal daripada tuntutan akhir.</p>`,
    cam: { target: [ST.eco + 1, 2.0, 0], az: 0, el: 6, dist: 46 }, lit: 'ecobars', look: {}, scene: 'eco',
    fig: "Mata eko apabila penggunaan bertambah",
  },
];

export const PLATES = {
  ring: { text: "Kitar hayat: lima peringkat, dan kembali ke permulaan jika botol dikitar semula.", facts: () => [] },
  ...Object.fromEntries(M.STAGES.map((s, i) => [`st_${i}`, { text: `${cap(s)}.`, facts: () => [] }])),
  bottle: { text: "Botol minuman PET bergerak melalui hayatnya.", facts: s => [['stage', M.STAGES[M.cycle(s, 'life', 5).k]]] },
  short: { text: `Telefon yang direka untuk bertahan ${O.short} tahun.`, facts: () => [["telefon dalam 10 tahun", `${O.nShort}`], ["CO₂e untuk membuatnya", `${O.cShort} kg`]] },
  long: { text: `Telefon yang direka untuk bertahan ${O.long} tahun.`, facts: () => [["telefon dalam 10 tahun", `${O.nLong}`], ["CO₂e untuk membuatnya", `${O.cLong} kg`]] },
  cursor: { text: "Tahun berlalu.", facts: s => [['year', f(O.years * M.smooth(0.03, 0.85, M.U(s, 'obsolete')), 1)]] },
  phoneA: { text: "Telefon A: skrin, papan, bateri dan penutup belakang terpisah.", facts: () => [['repairability', `${f(M.RIX.A, 1)}/10`]] },
  phoneB: { text: "Telefon B: dilekatkan; skrin hampir tidak terangkat.", facts: () => [['repairability', `${f(M.RIX.B, 1)}/10`]] },
  screws: { text: "Empat skru piawai memegang telefon A bersama.", facts: () => [] },
  glue: { text: "Pelekat di sekeliling skrin telefon B.", facts: () => [] },
  pboard: { text: "Tiga tonggak kemampanan.", facts: () => [] },
  env: { text: "Alam sekitar: sumber, tenaga, pelepasan, sisa.", facts: () => [] },
  soc: { text: "Sosial: kesihatan, keselamatan, buruh adil, komuniti.", facts: () => [] },
  econ: { text: "Ekonomi: kos, keuntungan, pekerjaan.", facts: () => [] },
  core: { text: "Tempat ketiga-tiganya bertindih: reka bentuk lestari.", facts: () => [] },
  kfull: { text: `Cerek diisi sehingga ${K.full} L.`, facts: () => [["tenaga untuk mendidih", `${r0(K.Qfull / 1000)} kJ`], ['time', `${r0(K.tFull)} s`]] },
  kcup: { text: `Cerek dengan ${K.cup} L, satu mug dan minimum.`, facts: () => [["tenaga untuk mendidih", `${r0(K.Qcup / 1000)} kJ`], ['time', `${r0(K.tCup)} s`]] },
  ebars: { text: "Tenaga yang dimasukkan ke dalam air setakat ini, Q = mcΔT.", facts: () => [["dijimatkan bagi setiap kali mendidih", `${f(K.save, 3)} kWh`], ["setahun", `${r0(K.year)} kWh`]] },
  linear: { text: "Ambil, buat, guna, buang.", facts: () => [["bahan baharu", `${F.n} muatan untuk ${F.n} produk`]] },
  landfill: { text: "Tapak pelupusan, bertambah dengan setiap produk.", facts: () => [] },
  circular: { text: `Gelung yang memulihkan ${r0(F.r * 100)}% setiap produk.`, facts: () => [["bahan baharu", `${f(F.virgin, 2)} muatan untuk ${F.n} produk`]] },
  spine: { text: "Rantaian nilai: bahan, bahagian, produk, perkhidmatan, pengguna.", facts: () => [] },
  inner: { text: "Menyelenggara dan membaiki: gelung paling ketat.", facts: () => [] },
  tech: { text: "Gelung teknikal: guna semula, kilang semula, kitar semula.", facts: () => [] },
  bio: { text: "Gelung biologi: pencurahan, biokimia, kompos dan biogas.", facts: () => [] },
  housing: { text: "Perumah: satu dulang dan satu penutup.", facts: () => [] },
  fixings: { text: "Pengikat, dibuka mengikut urutan.", facts: () => [['screws', `${D.A.screw} × ${Fz.screw} s`], ['snap-fits', `${D.A.snap} × ${Fz.snap} s`], ['connector', `${D.A.plug} × ${Fz.plug} s`]] },
  battery: { text: "Bateri, bahagian yang paling kerap diganti.", facts: () => [["dikeluarkan selepas", `${D.tA} s`]] },
  dbars: { text: "Masa untuk mengeluarkan bateri.", facts: () => [['A', `${D.tA} s`], ["B (bergam)", `${D.tB} s`]] },
  radar: { text: "Enam kriteria, diskor 1–5; gelang pada setiap skor.", facts: () => [] },
  prodX: { text: "Botol X: skor panel min.", facts: () => M.ACRIT.map((c, i) => [c, f(M.MEANS.X[i], 1)]) },
  prodY: { text: "Botol Y: skor panel min.", facts: () => M.ACRIT.map((c, i) => [c, f(M.MEANS.Y[i], 1)]) },
  stations: { text: "Lima peringkat kitar hayat.", facts: () => [] },
  petbottle: { text: `Botol PET ${M.PET.m * 1000} g.`, facts: () => [['material', `${M.PET.ee} MJ/kg`]] },
  stagebars: { text: "Tenaga pada setiap peringkat, MJ bagi setiap botol (nilai lazim yang kasar).", facts: () => M.STAGES.map((s, i) => [s, f(L.pet[i], 2)]) },
  petline: { text: "PET guna sekali: botol baharu setiap kali guna.", facts: () => [["bagi setiap penggunaan", `${f(L.petEach, 2)} MJ`]] },
  steelline: { text: "Botol keluli boleh guna semula, dibasuh setiap kali digunakan.", facts: () => [["untuk membuat dan menghantar", `${f(L.steelFixed, 1)} MJ`], ["bagi setiap penggunaan", `${L.steelUse} MJ`]] },
  even: { text: "Bilangan penggunaan pulang modal.", facts: () => [['n', f(L.even, 1)]] },
  ecobars: { text: "Mata penunjuk eko apabila penggunaan bertambah (nilai ilustrasi).", facts: () => [['break-even', `${f(E.even, 1)} uses`]] },
};
