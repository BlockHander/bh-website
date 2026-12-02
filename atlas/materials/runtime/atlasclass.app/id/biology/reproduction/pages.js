// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const day = s => M.cycDay(s.c);

export const PAGES = [
  {
    kicker: "Bab 12", title: "Reproduksi", sub: "membuat organisme baru, secara seksual dan aseksual",
    body: `
      <p class="lede">Setiap organisme yang hidup berasal dari garis leluhur tak terputus yang masing-masing berhasil bereproduksi. Bab ini membahas caranya.</p>
      <p>Pada gambar, sperma (biru) berenang menuju sel telur (merah). Hanya satu yang akan membuahinya, dan sel yang terbentuk membawa satu set kromosom dari tiap induk.</p>
      <p>Bab dimulai dengan alasan reproduksi seksual memerlukan <b>meiosis</b>, lalu sistem reproduksi manusia, sel telur dan sperma, dan hormon yang mengatur <b>siklus menstruasi</b>. Kemudian pembuahan dan bayi tabung, dan kisah yang sama pada tumbuhan berbunga: penyerbukan, pembuahan, biji, dan perkecambahan. Dua halaman HL menutup bab: hormon kehamilan, dan umpan balik positif yang menggerakkan persalinan.</p>`,
    cam: { target: [ST.open + 0.3, 0.2, 0], az: 8, el: 10, dist: 30 }, lit: 'sperm', look: {}, scene: 'open',
    fig: "Sperma berenang menuju sel telur",
  },
  {
    kicker: "D3.1 · IB Biology", title: "Reproduksi seksual dan aseksual", sub: "satu induk atau dua",
    body: `
      <p class="lede">Pada reproduksi <b>aseksual</b>, satu induk menghasilkan keturunan melalui mitosis, sehingga keturunan identik secara genetik dengan induk dan satu sama lain: <b>klon</b>. Pada reproduksi <b>seksual</b>, dua gamet menyatu, dan keturunan berbeda dari kedua induk dan satu sama lain.</p>
      <table class="data">
        <tr><th></th><th>aseksual</th><th>seksual</th></tr>
        <tr><td>induk</td><td>satu</td><td>biasanya dua</td></tr>
        <tr><td>pembelahan sel</td><td>mitosis</td><td>meiosis untuk membuat gamet</td></tr>
        <tr><td>keturunan</td><td>identik</td><td>bervariasi secara genetik</td></tr>
        <tr><td>kecepatan</td><td>cepat: setiap individu dapat bereproduksi</td><td>lebih lambat: memerlukan pasangan, dan hanya separuh yang langsung menghasilkan keturunan</td></tr>
      </table>
      <p>Reproduksi aseksual cepat dan tidak memerlukan pasangan, dan organisme yang cocok dengan tempat yang stabil mewariskan kecocokan itu tanpa perubahan. Contoh: bakteri membelah, khamir bertunas, stolon stroberi, kutu daun pada musim panas.</p>
      <p>Reproduksi seksual lebih lambat dan lebih mahal, tetapi <b>variasi</b> yang dihasilkannya berarti sebagian keturunan mungkin bertahan menghadapi perubahan lingkungan, seperti penyakit baru, yang akan membunuh populasi klon. Itulah penjelasan umum mengapa reproduksi seksual begitu lazim.</p>`,
    cam: { target: [ST.modes + 0.25, 0.4, 0], az: 0, el: 8, dist: 35 }, lit: 'sexual', look: {}, scene: 'modes',
    fig: "Klon dan campuran baru",
  },
  {
    kicker: "D3.1 · IB Biology", title: "Meiosis dalam reproduksi seksual", sub: "membagi dua jumlah kromosom",
    body: `
      <p class="lede">Jika dua sel diploid sekadar menyatu, jumlah kromosom akan berlipat dua setiap generasi. <b>Meiosis</b> mencegah itu: ia membagi dua jumlahnya, sehingga gamet <b>haploid</b> dan pembuahan memulihkan jumlah diploid.</p>
      <div class="eq">${tex(String.raw`\underbrace{n}_{\text{egg}} + \underbrace{n}_{\text{sperm}} = \underbrace{2n}_{\text{zygote}}\qquad n = ${M.HUMAN.n}\ \text{in humans}`)}</div>
      <p>Pada gambar, sebuah sel dengan ${M.MEI.pairs} pasang <b>kromosom homolog</b> (merah dari ibu, biru dari ayah) membelah dua kali:</p>
      <ul>
        <li><b>Meiosis I</b>: homolog berpasangan dan bertukar segmen (<b>pindah silang</b>), lalu pasangan memisah. Setiap pasangan berbaris secara bebas dari yang lain, sehingga homolog mana yang masuk ke sel mana bersifat acak: <b>pemilahan bebas</b>.</li>
        <li><b>Meiosis II</b>: kromatid saudara dari setiap kromosom memisah, menghasilkan empat sel haploid.</li>
      </ul>
      <p>Pemilahan bebas saja menghasilkan 2<sup>n</sup> jenis gamet. Untuk manusia:</p>
      <div class="eq">${tex(String.raw`2^{${M.HUMAN.n}} = ${big(M.COMBOS).replace(/,/g, '{,}')}`)}</div>
      <p>dan dua induk dapat membuat sekitar ${f(M.ZYGOTES / 1e13, 1)} × 10<sup>13</sup> zigot yang berbeda, sebelum pindah silang menambahkan lebih banyak lagi. Pembuahan acak, sperma mana yang bertemu sel telur mana, melipatgandakan keragaman sekali lagi.</p>`,
    cam: { target: [ST.meiosis, 0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'homologs', look: {}, scene: 'meiosis',
    fig: "Meiosis: dua pasang homolog",
  },
  {
    kicker: "D3.1 · IB Biology", title: "Sistem reproduksi pria", sub: "membuat sperma dan menyalurkannya",
    body: `
      <p class="lede">Sistem pria membuat sperma dalam jumlah sangat banyak, menyimpannya, menambahkan cairan kepadanya, dan menyalurkannya ke dalam sistem wanita.</p>
      <table class="data">
        <tr><th>bagian</th><th>fungsi</th></tr>
        <tr><td>testis</td><td>membuat sperma melalui meiosis di tubulusnya, dan mengeluarkan testosteron</td></tr>
        <tr><td>skrotum</td><td>menahan testis di luar tubuh, sekitar ${f(M.SCROTUM.body - M.SCROTUM.testes, 1)} °C lebih dingin, yang diperlukan untuk produksi sperma</td></tr>
        <tr><td>epididimis</td><td>tabung berkelok tempat sperma matang dan disimpan</td></tr>
        <tr><td>saluran sperma</td><td>membawa sperma ke uretra saat ejakulasi</td></tr>
        <tr><td>vesikula seminalis dan prostat</td><td>menambahkan cairan: fruktosa untuk energi, lendir, dan basa yang menetralkan asam vagina; sperma ditambah cairan adalah <b>semen</b></td></tr>
        <tr><td>uretra dan penis</td><td>membawa semen (dan, pada waktu lain, urine) keluar dari tubuh</td></tr>
      </table>
      <p>Pada gambar, sperma meninggalkan testis, melewati epididimis dan saluran sperma, mengumpulkan cairan di tempat saluran bertemu uretra, dan keluar melalui penis.</p>
      <p><b>Testosteron</b>, dari testis, memulai perkembangan sistem pria sebelum lahir, menyebabkan perubahan pubertas, dan menjaga produksi sperma tetap berjalan.</p>`,
    cam: { target: [ST.male + 0.1, -0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'testis', look: {}, scene: 'male',
    fig: "Sistem reproduksi pria",
  },
  {
    kicker: "D3.1 · IB Biology", title: "Sistem reproduksi wanita", sub: "sel telur, dan tempat embrio tumbuh",
    body: `
      <p class="lede">Sistem wanita melepaskan sel telur, menerima sperma, dan jika sel telur dibuahi, ia melindungi dan memberi makan embrio selama sembilan bulan.</p>
      <table class="data">
        <tr><th>bagian</th><th>fungsi</th></tr>
        <tr><td>ovarium</td><td>folikel matang di sana; satu melepaskan sel telur setiap siklus; mengeluarkan estradiol dan progesteron</td></tr>
        <tr><td>oviduk</td><td>menangkap sel telur dan memindahkannya ke uterus dengan silia dan otot; pembuahan terjadi di sini</td></tr>
        <tr><td>uterus</td><td>dinding otot tebal di sekeliling lapisan, yaitu <b>endometrium</b>, tempat embrio menempel</td></tr>
        <tr><td>serviks</td><td>leher uterus; menahan janin hingga lahir</td></tr>
        <tr><td>vagina</td><td>menerima penis dan sperma; jalan lahir</td></tr>
      </table>
      <p>Pada gambar, sebuah folikel di ovarium kanan membengkak dan pecah (<b>ovulasi</b>), sel telur tersapu ke oviduk, dan sisa folikel menjadi <b>korpus luteum</b>.</p>
      <p>Seorang bayi perempuan lahir dengan semua sel telur yang akan dimilikinya, sekitar satu juta, sebagai sel yang berada di tengah meiosis. Ovulasi dari usia sekitar ${M.OVULATIONS.from} sampai ${M.OVULATIONS.to}, kira-kira sekali setiap ${M.CYCLE_DAYS} hari, melepaskan paling banyak:</p>
      <div class="eq">${tex(String.raw`\frac{(${M.OVULATIONS.to} - ${M.OVULATIONS.from}) \times 365.25}{${M.CYCLE_DAYS}} \approx ${M.LIFETIME_EGGS}\ \text{eggs}`)}</div>`,
    cam: { target: [ST.female, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'ovary', look: {}, scene: 'female',
    fig: "Sistem reproduksi wanita",
  },
  {
    kicker: "D3.1 · IB Biology", title: "Sel telur dan sperma", sub: "dua gamet yang sangat berbeda",
    body: `
      <p class="lede">Kedua gamet haploid, tetapi dibuat untuk tugas yang berlawanan: sel telur membawa makanan dan diam di tempat, sperma hampir tidak membawa apa-apa dan berenang.</p>
      <table class="data">
        <tr><th></th><th>sel telur</th><th>sperma</th></tr>
        <tr><td>ukuran</td><td>sekitar ${M.EGG.d} µm</td><td>sekitar ${M.SPERM.length} µm panjang, kepala ${M.SPERM.head[0]} µm</td></tr>
        <tr><td>jumlah</td><td>biasanya satu per siklus</td><td>puluhan juta dalam setiap ejakulasi</td></tr>
        <tr><td>pergerakan</td><td>digerakkan oleh oviduk</td><td>berenang dengan flagelumnya</td></tr>
        <tr><td>ciri khusus</td><td>sitoplasma dengan cadangan makanan, granula kortikal, zona pelusida, sel folikel</td><td>akrosom berisi enzim, bagian tengah berisi mitokondria, sedikit sitoplasma</td></tr>
      </table>
      <p>Anggap sel telur sebagai bola dan kepala sperma sebagai elipsoid ${M.SPERM.head[0]} × ${M.SPERM.head[1]} × ${M.SPERM.head[1]} µm:</p>
      <div class="eq">${tex(String.raw`\frac{V_{\text{egg}}}{V_{\text{head}}} = \frac{\tfrac43\pi(${M.EGG.d / 2})^3}{\tfrac43\pi(${M.SPERM.head[0] / 2})(${M.SPERM.head[1] / 2})^2} \approx ${big(M.VOL_RATIO).replace(/,/g, '{,}')}`)}</div>
      <p>Hampir seluruh sitoplasma dan organel zigot, termasuk mitokondrianya, karena itu berasal dari sel telur. Sperma menyumbangkan intinya dan sentriol yang mengatur pembelahan pertama.</p>`,
    cam: { target: [ST.gametes, 0.2, 0], az: 0, el: 6, dist: 35 }, lit: 'acrosome', look: {}, scene: 'gametes',
    fig: "Sebuah sel telur, dan sebuah sperma dengan skala yang sama dan diperbesar",
  },
  {
    kicker: "D3.1 · IB Biology", title: "Siklus menstruasi", sub: "empat hormon, satu siklus",
    body: `
      <p class="lede">Kira-kira setiap ${M.CYCLE_DAYS} hari ovarium mematangkan dan melepaskan sel telur, dan uterus menyiapkan lapisannya untuk menerima embrio. Empat hormon mengoordinasi keduanya.</p>
      <table class="data">
        <tr><th>hormon</th><th>dari</th><th>efek</th></tr>
        ${M.HORMONES.map(([h, from, eff]) => `<tr><td>${h}</td><td>${from}</td><td>${eff}</td></tr>`).join('')}
      </table>
      <ul>
        <li><b>Menstruasi</b> (hari 0–5): endometrium luruh. FSH sedang naik.</li>
        <li><b>Fase folikuler</b>: FSH membuat folikel tumbuh; folikel mengeluarkan estradiol, yang membangun kembali endometrium.</li>
        <li><b>Ovulasi</b> (sekitar hari ke-${M.OVULATION_DAY}): estradiol tinggi memicu lonjakan LH (dan FSH), dan folikel melepaskan sel telurnya.</li>
        <li><b>Fase luteal</b>: korpus luteum mengeluarkan progesteron, yang menjaga endometrium tetap tebal. Jika tidak ada embrio yang menempel, korpus luteum luruh, progesteron turun, dan menstruasi dimulai lagi.</li>
      </ul>
      <p>Kurva pada gambar adalah kadar relatif, digambar sebagai ilustrasi; kadar sebenarnya berbeda dari orang ke orang dan dari siklus ke siklus.</p>`,
    cam: { target: [ST.cycle, -0.4, 0], az: 0, el: 3, dist: 35 }, lit: 'lhc', look: {}, scene: 'cycle',
    fig: "Hormon dan endometrium sepanjang satu siklus",
  },
  {
    kicker: "D3.1 · IB Biology", title: "Umpan balik dalam siklus menstruasi", sub: "negatif, lalu positif, lalu negatif",
    body: `
      <p class="lede">Siklus berjalan sendiri karena hormon ovarium memberi umpan balik pada hipofisis yang mengendalikan ovarium.</p>
      <p>Hipotalamus mengeluarkan GnRH, yang membuat hipofisis anterior melepaskan FSH dan LH. Keduanya mencapai ovarium melalui darah.</p>
      <table class="data">
        <tr><th>hari</th><th>hormon</th><th>umpan balik</th><th>hasil</th></tr>
        <tr><td>0–11</td><td>estradiol (rendah)</td><td>negatif</td><td>FSH ditahan rendah, sehingga biasanya hanya satu folikel yang matang</td></tr>
        <tr><td>11–14</td><td>estradiol (tinggi)</td><td>positif</td><td>lonjakan LH, lalu ovulasi</td></tr>
        <tr><td>14–28</td><td>progesteron</td><td>negatif</td><td>FSH dan LH tetap rendah: tidak ada folikel baru selama lapisan menunggu embrio</td></tr>
      </table>
      <p><b>Umpan balik negatif</b> menjaga suatu kadar tetap stabil: kenaikan menimbulkan respons yang menurunkannya. <b>Umpan balik positif</b> memperkuat suatu perubahan, sehingga menghasilkan peristiwa mendadak, seperti lonjakan LH, dan harus diakhiri oleh sesuatu yang lain; di sini, ovulasi itu sendiri.</p>
      <p>Ketika korpus luteum mati, progesteron turun, hambatan dicabut, FSH naik, dan siklus berikutnya dimulai.</p>`,
    cam: { target: [ST.feedback + 0.4, 0.0, 0], az: 0, el: 6, dist: 31 }, lit: 'feedbackarrow', look: {}, scene: 'feedback',
    fig: "Umpan balik hormonal sepanjang siklus",
  },
  {
    kicker: "D3.1 · IB Biology", title: "Fertilisasi", sub: "satu sperma, satu sel telur",
    body: `
      <p class="lede">Pembuahan adalah penyatuan sperma dan sel telur. Pada manusia terjadi di oviduk, biasanya dalam sehari setelah ovulasi.</p>
      <table class="data">
        <tr><th>langkah</th><th></th></tr>
        ${M.FERT_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Sperma berkerumun di sekitar sel telur. Ketika satu sperma mengikat zona pelusida, <b>akrosomnya</b> melepaskan enzim yang mencerna jalan masuk. Membran sperma kemudian menyatu dengan membran sel telur, dan intinya masuk.</p>
      <p><b>Polispermi</b>, masuknya sperma kedua, akan menghasilkan zigot dengan tiga set kromosom, yang tidak dapat berkembang normal. <b>Reaksi kortikal</b> mencegahnya: granula kortikal melepaskan isinya melalui eksositosis, dan enzim darinya mengubah zona pelusida sehingga tidak ada sperma lain yang dapat mengikat atau menembus.</p>
      <p>Sel telur kemudian menyelesaikan meiosis II. Pada manusia kedua inti tidak langsung menyatu: membrannya hancur dan kedua set kromosom bergabung pada gelendong mitosis pertama, membentuk zigot diploid.</p>`,
    cam: { target: [ST.fert + 0.2, 0.2, 0], az: 0, el: 6, dist: 32 }, lit: 'fzona', look: {}, scene: 'fert',
    fig: "Pembuahan dan reaksi kortikal",
  },
  {
    kicker: "D3.1 · IB Biology", title: "Fertilisasi in vitro", sub: "pembuahan di luar tubuh",
    body: `
      <p class="lede"><b>Bayi tabung (IVF)</b> mengatasi ketidaksuburan dengan mempertemukan sel telur dan sperma dalam cawan (“in vitro”, di dalam kaca) dan menempatkan embrio di uterus.</p>
      <ol>
        <li><b>Penekanan</b>: obat menghentikan siklus alami wanita itu, sehingga waktunya dapat dikendalikan.</li>
        <li><b>Superovulasi</b>: suntikan FSH membuat banyak folikel matang sekaligus; suntikan hCG (yang bekerja seperti LH) menyelesaikan pematangannya.</li>
        <li>Sel telur diambil dari folikel dengan jarum halus.</li>
        <li>Sel telur dicampur dengan sperma, atau satu sperma disuntikkan ke setiap sel telur (ICSI).</li>
        <li>Embrio tumbuh dalam kultur selama beberapa hari; satu, kadang dua, ditempatkan di uterus, dengan progesteron untuk menopang lapisannya.</li>
      </ol>
      <p>Tidak semua sel telur berhasil. Dalam satu siklus sebagai ilustrasi:</p>
      <table class="data">
        <tr><th>tahap</th><th>jumlah</th></tr>
        ${M.IVF_STAGES.map(([s, n]) => `<tr><td>${s}</td><td>${n}</td></tr>`).join('')}
      </table>
      <p>Jadi ${M.IVF.fertilized} dari ${M.IVF.mature} sel telur matang, ${Math.round(M.IVF.fertilized / M.IVF.mature * 100)}%, dibuahi, dan setengahnya mencapai hari ke-5. Embrio cadangan dapat dibekukan untuk percobaan berikutnya.</p>`,
    cam: { target: [ST.ivf - 0.2, -0.5, 0], az: 0, el: 16, dist: 33 }, lit: 'ivfbars', look: {}, scene: 'ivf',
    fig: "Dari sel telur menjadi embrio dalam satu siklus bayi tabung",
  },
  {
    kicker: "D3.1 · IB Biology", title: "Bunga dan penyerbukan", sub: "reproduksi seksual pada tumbuhan berbunga",
    body: `
      <p class="lede">Bunga adalah organ reproduksi tumbuhan. Kebanyakan memiliki kedua bagian: <b>benang sari</b> (jantan), masing-masing berupa kepala sari pada tangkai sari, dan <b>putik</b> (betina): kepala putik, tangkai putik, dan bakal buah dengan bakal bijinya.</p>
      <p><b>Penyerbukan</b> adalah pemindahan serbuk sari dari kepala sari ke kepala putik, biasanya oleh serangga atau angin. Bunga yang diserbuki serangga memiliki mahkota cerah, aroma, dan nektar; yang diserbuki angin kecil dan kusam, dengan kepala putik berbulu dan serbuk sari ringan yang dibuat dalam jumlah sangat besar.</p>
      <p>Pada gambar, sebutir serbuk sari (biru) dari tumbuhan lain mendarat di kepala putik (merah) dan menumbuhkan <b>tabung serbuk sari</b> menuruni tangkai putik. Tabung membawa inti gamet jantan ke bakal biji, tempat ia membuahi gamet betina. Bakal biji kemudian menjadi biji dan bakal buah menjadi buah.</p>
      <p><b>Penyerbukan sendiri</b> (serbuk sari jatuh pada kepala putik tumbuhan yang sama) dapat diandalkan tetapi menghasilkan keturunan sedarah dengan variasi kecil. <b>Penyerbukan silang</b> (serbuk sari dari tumbuhan lain) mencampur gen. Banyak tumbuhan mencegah penyerbukan sendiri: kepala sari dan kepala putik matang pada waktu berbeda, bunga jantan dan betina berada pada tumbuhan terpisah, atau gen <b>inkompatibilitas diri</b> menghentikan tabung serbuk sari tumbuh pada kepala putik tumbuhan yang sama.</p>`,
    cam: { target: [ST.flower - 0.3, 0.2, 0], az: 0, el: 6, dist: 31 }, lit: 'stigma', look: {}, scene: 'flower',
    fig: "Penyerbukan dan tabung serbuk sari",
  },
  {
    kicker: "D3.1 · IB Biology", title: "Biji: penyebaran dan perkecambahan", sub: "dari bakal biji menjadi kecambah",
    body: `
      <p class="lede">Biji adalah tumbuhan embrio dengan cadangan makanan, di dalam kulit yang keras, yaitu <b>testa</b>. Ia dapat menunggu, dorman, sampai keadaan cocok untuk tumbuh.</p>
      <p><b>Penyebaran</b> menyebarkan biji menjauhi induk, sehingga kecambah tidak bersaing dengan induk atau satu sama lain, dan spesies dapat mencapai tempat baru. Buah beradaptasi untuk itu: sayap atau parasut bagi angin (seperti pada gambar), kait yang tersangkut pada bulu, buah berdaging yang dimakan hewan dan bijinya keluar bersama kotorannya, polong yang meletus terbuka.</p>
      <p><b>Perkecambahan</b> memerlukan air, oksigen, dan suhu yang sesuai (sebagian biji juga memerlukan cahaya, atau masa dingin lebih dahulu). Air diserap lebih dahulu; air mengaktifkan embrio, yang membuat hormon giberelin, yang memicu pembuatan amilase. Amilase mencerna pati di kotiledon menjadi maltosa, yang memberi bahan bagi respirasi aerobik dan pertumbuhan. <b>Radikula</b> tumbuh lebih dahulu, ke bawah; lalu <b>plumula</b> tumbuh ke atas menuju cahaya dan daun pertama membuka.</p>
      <p>Contoh soal: dalam percobaan kelas, ${M.GERM.germinated} dari ${M.GERM.sown} biji berkecambah.</p>
      <div class="eq">${tex(String.raw`\frac{${M.GERM.germinated}}{${M.GERM.sown}} \times 100 = ${f(M.GERM_PCT, 1)}\%`)}</div>`,
    cam: { target: [ST.seed + 0.3, 0.3, 0], az: 0, el: 6, dist: 33 }, lit: 'radicle', look: {}, scene: 'seed',
    fig: "Biji yang berkecambah; buah bersayap",
  },
  {
    kicker: "D3.1 · IB Biology HL", title: "Hormon selama kehamilan", sub: "hCG, lalu plasenta",
    body: `
      <p class="lede">Jika embrio menempel, korpus luteum tidak boleh mati, atau progesteron akan turun dan endometrium, bersama embrio, akan luruh.</p>
      <p>Embrio mencegah hal ini: sel luarnya mengeluarkan <b>hCG</b> (gonadotropin korionik manusia) dari sekitar seminggu setelah pembuahan. hCG bekerja seperti LH dan menjaga korpus luteum tetap mengeluarkan progesteron dan estrogen. hCG masuk ke urine, itulah yang dideteksi tes kehamilan.</p>
      <p>hCG memuncak sekitar minggu ke-${M.PREG.hcgPeak} (dihitung dari haid terakhir) lalu turun. Pada minggu ke-${M.PREG.shift[0]}–${M.PREG.shift[1]}, <b>plasenta</b> telah mengambil alih pembuatan progesteron dan estrogen, dan korpus luteum tidak lagi diperlukan.</p>
      <ul>
        <li><b>Progesteron</b> menjaga endometrium tetap di tempatnya, menghentikan otot uterus berkontraksi, dan, bersama estrogen, menghambat FSH dan LH, sehingga tidak ada sel telur lagi yang dilepaskan.</li>
        <li><b>Estrogen</b> merangsang pertumbuhan otot uterus dan kelenjar susu di payudara, dan menjelang akhir membuat uterus lebih peka terhadap oksitosin.</li>
      </ul>
      <p>Kadar pada gambar bersifat relatif dan sebagai ilustrasi.</p>`,
    cam: { target: [ST.preg, -0.2, 0], az: 0, el: 3, dist: 32 }, lit: 'hcgc', look: {}, scene: 'preg',
    fig: "Kadar hormon selama 40 minggu",
  },
  {
    kicker: "D3.1 · IB Biology HL", title: "Persalinan dan umpan balik positif", sub: "oksitosin",
    body: `
      <p class="lede">Persalinan digerakkan oleh <b>umpan balik positif</b>: setiap kontraksi uterus menimbulkan kontraksi yang lebih kuat, sampai bayi lahir.</p>
      <ol>
        <li>Menjelang waktunya, pengendalian progesteron pada uterus melemah dan estrogen telah membuatnya peka terhadap oksitosin.</li>
        <li>Kepala janin menekan serviks, merenggangkannya. Reseptor regang di sana mengirim impuls saraf ke hipotalamus.</li>
        <li><b>Hipofisis posterior</b> melepaskan <b>oksitosin</b> ke dalam darah.</li>
        <li>Oksitosin membuat otot polos dinding uterus berkontraksi, mendorong kepala lebih keras ke serviks.</li>
        <li>Regangan lebih besar menghasilkan lebih banyak oksitosin, dan kontraksi yang lebih kuat serta lebih sering.</li>
      </ol>
      <p>Pada gambar, setiap putaran membuat kontraksi ${M.BIRTH.gain} kali lebih kuat (angka ilustrasi), sehingga setelah k putaran menjadi ${M.BIRTH.gain}<sup>k</sup> kali yang pertama:</p>
      <div class="eq">${tex(String.raw`${M.BIRTH.gain}^{${M.BIRTH.rounds - 1}} = ${f(M.strength(M.BIRTH.rounds - 1), 2)}`)}</div>
      <p>Umpan balik positif tidak dapat menjaga apa pun tetap stabil; ia berjalan sampai ada yang mengakhirinya. Di sini yang mengakhirinya adalah kelahiran itu sendiri: begitu bayi keluar, serviks tidak lagi teregang, impuls berhenti, dan oksitosin turun.</p>`,
    cam: { target: [ST.birth + 0.6, 0.2, 0], az: 0, el: 6, dist: 35 }, lit: 'oxyt', look: {}, scene: 'birth',
    fig: "Lingkar umpan balik oksitosin",
  },
];

const cyc = s => [['day', f(day(s), 0)], ['phase', M.phaseOf(day(s))]];
export const PLATES = {
  egg: { text: "Sel telur: sel haploid besar dengan cadangan makanan, di dalam zona pelusida.", facts: () => [['diameter', `sekitar ${M.EGG.d} µm`]] },
  sperm: { text: "Sperma: sel haploid kecil yang berenang dengan flagelum yang berdenyut. Banyak yang mencapai sel telur; satu yang membuahinya.", facts: () => [['length', `sekitar ${M.SPERM.length} µm`]] },
  asexual: { text: "Reproduksi aseksual: satu induk membelah melalui mitosis. Keturunan membawa kromosom yang persis sama: klon.", facts: s => [['now', M.modeStep(s.c)]] },
  sexual: { text: "Reproduksi seksual: dua induk, masing-masing memberikan satu set kromosom melalui gamet.", facts: s => [['now', M.modeStep(s.c)]] },
  gametes: { text: "Gamet: sel haploid yang dibuat melalui meiosis, masing-masing satu set kromosom.", facts: () => [] },
  offspring: { text: "Keturunan: satu set dari tiap induk, sehingga berbeda dari keduanya.", facts: () => [] },
  meicell: { text: "Sel yang membelah: satu sel diploid, lalu dua sel setelah meiosis I, lalu empat sel haploid setelah meiosis II.", facts: s => [['now', M.meiStep(s.c)]] },
  homologs: { text: "Kromosom: dua pasang homolog, satu panjang dan satu pendek, satu dari tiap pasang berasal dari tiap induk. Masing-masing terdiri dari dua kromatid saudara.", facts: s => [['now', M.meiStep(s.c)], ["jenis gamet (n = 2)", `${M.combos(M.MEI.pairs)}`]] },
  bladder: { text: "Kandung kemih menyimpan urine. Uretra yang keluar darinya dipakai bersama sistem reproduksi.", facts: () => [] },
  scrotum: { text: "Skrotum menahan testis di luar rongga tubuh, sedikit lebih dingin daripada tubuh.", facts: () => [['testes', `sekitar ${M.SCROTUM.testes} °C`], ['body', `${M.SCROTUM.body} °C`]] },
  testis: { text: "Sebuah testis: sperma dibuat melalui meiosis di tubulusnya; sel di antara tubulus mengeluarkan testosteron.", facts: () => [] },
  epididymis: { text: "Epididimis: tabung panjang berkelok tempat sperma matang, memperoleh kemampuan berenang, dan disimpan.", facts: () => [] },
  spermduct: { text: "Saluran sperma (vas deferens): tabung otot yang memindahkan sperma ke uretra saat ejakulasi.", facts: () => [] },
  vesicle: { text: "Vesikula seminalis: mengeluarkan cairan kaya fruktosa, yang dipakai sperma untuk respirasi.", facts: () => [] },
  prostate: { text: "Kelenjar prostat: menambahkan cairan basa yang membantu menetralkan asam vagina.", facts: () => [] },
  urethra: { text: "Uretra melewati penis, membawa semen keluar dari tubuh.", facts: () => [] },
  msperm: { text: "Sperma pada jalurnya: testis, epididimis, saluran sperma, uretra.", facts: () => [] },
  uterus: { text: "Uterus: dinding tebal otot polos di sekeliling lapisan, yaitu endometrium.", facts: () => [] },
  endometrium: { text: "Endometrium: lapisan yang kaya pembuluh darah. Menebal setiap siklus dan luruh saat menstruasi jika tidak ada embrio yang menempel.", facts: () => [['thickness', `sekitar ${M.ENDO.low}–${M.ENDO.high} mm (ilustrasi)`]] },
  cervix: { text: "Serviks: cincin otot di leher uterus.", facts: () => [] },
  vagina: { text: "Vagina: tabung otot dari serviks ke bagian luar.", facts: () => [] },
  oviduct: { text: "Sebuah oviduk: fimbrianya menangkap sel telur; silia dan otot memindahkannya ke arah uterus. Pembuahan terjadi di sini.", facts: () => [] },
  ovary: { text: "Sebuah ovarium: folikel matang dan melepaskan sel telurnya; folikel kemudian menjadi korpus luteum.", facts: () => [["sel telur yang dilepaskan seumur hidup", `paling banyak sekitar ${M.LIFETIME_EGGS}`]] },
  fegg: { text: "Sel telur, dilepaskan saat ovulasi, bergerak menuruni oviduk.", facts: () => [] },
  egg2: { text: "Sel telur: sitoplasmanya menyimpan cadangan makanan dan sebagian besar organel yang dimiliki embrio pada awalnya.", facts: () => [['diameter', `sekitar ${M.EGG.d} µm`], ["volume dibandingkan kepala sperma", `sekitar ${big(M.VOL_RATIO)}×`]] },
  eggnuc: { text: "Inti haploid sel telur: 23 kromosom, salah satunya X.", facts: () => [] },
  cortical: { text: "Granula kortikal: vesikel di bawah membran. Saat pembuahan mereka melepaskan enzim yang mengeraskan zona pelusida.", facts: () => [] },
  zona: { text: "Zona pelusida: lapisan glikoprotein yang harus diikat dan dicerna sperma untuk menembusnya.", facts: () => [] },
  corona: { text: "Korona radiata: sel folikel yang tetap berada di sekeliling sel telur setelah ovulasi.", facts: () => [] },
  scalesperm: { text: "Sebuah sperma digambar dengan skala yang sama dengan sel telur.", facts: () => [['length', `sekitar ${M.SPERM.length} µm`]] },
  spermhead: { text: "Kepala sperma: inti haploid dengan sangat sedikit sitoplasma. 23 kromosom, dengan X atau Y.", facts: () => [['head', `sekitar ${M.SPERM.head[0]} × ${M.SPERM.head[1]} µm`]] },
  acrosome: { text: "Akrosom: vesikel besar berisi enzim hidrolitik di atas inti, dilepaskan untuk mencerna zona pelusida.", facts: () => [] },
  midpiece: { text: "Bagian tengah: spiral mitokondria yang membuat ATP untuk flagelum melalui respirasi aerobik.", facts: () => [] },
  flagellum: { text: "Ekor (flagelum): mikrotubulus yang saling bergeser, membuatnya berdenyut dan sperma berenang.", facts: () => [] },
  fshc: { text: "FSH: membuat folikel tumbuh. Estradiol rendah menahannya; naik lagi ketika progesteron turun di akhir siklus.", facts: s => [...cyc(s), ['FSH', f(M.fsh(day(s)))]] },
  lhc: { text: "LH: rendah hampir sepanjang siklus; lonjakan, yang disebabkan estradiol tinggi, memicu ovulasi dan pembentukan korpus luteum.", facts: s => [...cyc(s), ['LH', f(M.lh(day(s)))]] },
  e2c: { text: "Estradiol: dikeluarkan oleh folikel yang tumbuh. Membangun kembali endometrium dan, pada puncaknya, menyebabkan lonjakan LH.", facts: s => [...cyc(s), ['estradiol', f(M.estradiol(day(s)))]] },
  progc: { text: "Progesteron: dikeluarkan oleh korpus luteum. Menjaga endometrium tetap tebal dan menahan FSH dan LH tetap rendah.", facts: s => [...cyc(s), ['progesterone', f(M.progesterone(day(s)))]] },
  endo: { text: "Endometrium: luruh saat menstruasi, dibangun kembali di bawah estradiol, dijaga tetap tebal oleh progesteron.", facts: s => [...cyc(s), ['thickness', `${f(M.endometrium(day(s)), 1)} mm`]] },
  today: { text: "Hari siklus yang ditampilkan, dihitung dari hari pertama menstruasi.", facts: cyc },
  hypothalamus: { text: "Hipotalamus: mengeluarkan GnRH, yang merangsang hipofisis melepaskan FSH dan LH.", facts: () => [] },
  pituitary: { text: "Hipofisis anterior: mengeluarkan FSH dan LH. Jumlahnya ditentukan oleh umpan balik dari ovarium.", facts: s => [...cyc(s), ['FSH', f(M.fsh(day(s)))], ['LH', f(M.lh(day(s)))]] },
  ovary2: { text: "Ovarium: folikel pada paruh pertama siklus, korpus luteum pada paruh kedua.", facts: cyc },
  uterus2: { text: "Uterus: lapisannya mengikuti estradiol dan progesteron.", facts: s => [['endometrium', `${f(M.endometrium(day(s)), 1)} mm`]] },
  fsharrows: { text: "GnRH dari hipotalamus; FSH dan LH dari hipofisis ke ovarium. Kekuatan panah mengikuti kadarnya.", facts: s => [['FSH', f(M.fsh(day(s)))], ['LH', f(M.lh(day(s)))]] },
  feedbackarrow: { text: "Umpan balik: hormon ovarium bekerja kembali pada hipofisis, negatif hampir sepanjang siklus, positif tepat sebelum ovulasi.", facts: s => { const [h, k] = M.feedbackOf(day(s)); return [...cyc(s), ['hormone', h], ['feedback', k]]; } },
  fegg2: { text: "Sel telur: oosit sekunder, terhenti di meiosis II sampai sperma masuk.", facts: s => [['now', M.fertStep(s.c)]] },
  fzona: { text: "Zona pelusida: dicerna oleh enzim akrosom untuk meloloskan satu sperma, lalu dikeraskan oleh reaksi kortikal.", facts: s => [['now', M.fertStep(s.c)]] },
  fsperm: { text: "Sperma di sel telur. Yang pertama menyatu masuk; yang lain ditahan di luar.", facts: s => [['now', M.fertStep(s.c)]] },
  acro: { text: "Reaksi akrosom: akrosom melepaskan enzimnya ke zona pelusida.", facts: () => [] },
  cgran: { text: "Reaksi kortikal: granula kortikal melepaskan enzim melalui eksositosis yang mengubah zona, mencegah polispermi.", facts: () => [] },
  pronuclei: { text: "Dua set kromosom haploid, satu dari tiap gamet, bergabung: zigot bersifat diploid.", facts: () => [['chromosomes', `${M.HUMAN.n} + ${M.HUMAN.n} = ${2 * M.HUMAN.n}`]] },
  dish2: { text: "Cawan kultur: sel telur dan sperma dipertemukan di luar tubuh.", facts: () => [] },
  ivfeggs: { text: "Sel telur, lalu embrio. Pada setiap tahap sebagian gugur.", facts: s => { const [n, k] = M.IVF_STAGES[M.ivfStage(s.c)]; return [['stage', n], ['number', `${k}`]]; } },
  ivfbars: { text: "Berapa banyak yang mencapai tiap tahap dalam satu siklus bayi tabung sebagai ilustrasi.", facts: s => M.IVF_STAGES.map(([n, k]) => [n, `${k}`]) },
  petals: { text: "Mahkota bunga: pada bunga yang diserbuki serangga, besar dan berwarna untuk menarik serangga.", facts: () => [] },
  sepals: { text: "Daun kelopak: melindungi bunga saat masih kuncup.", facts: () => [] },
  fovary: { text: "Bakal buah: berisi bakal biji. Setelah pembuahan berkembang menjadi buah.", facts: () => [] },
  ovules: { text: "Bakal biji: masing-masing berisi satu gamet betina. Bakal biji yang dibuahi menjadi biji.", facts: s => [['now', M.flowerStep(s.c)]] },
  style: { text: "Tangkai putik: menopang kepala putik; tabung serbuk sari tumbuh menembusnya.", facts: () => [] },
  stigma: { text: "Kepala putik: permukaan lengket tempat serbuk sari mendarat dan berkecambah.", facts: s => [['now', M.flowerStep(s.c)]] },
  stamen: { text: "Benang sari: masing-masing sebuah kepala sari, yang membuat serbuk sari, pada tangkai sari.", facts: () => [] },
  other: { text: "Benang sari tumbuhan lain: serbuk sari darinya menghasilkan penyerbukan silang.", facts: () => [] },
  pollen: { text: "Sebutir serbuk sari: berisi inti gamet jantan.", facts: s => [['now', M.flowerStep(s.c)]] },
  ptube: { text: "Tabung serbuk sari: tumbuh dari butir menuruni tangkai putik dan masuk ke bakal biji, membawa gamet jantan.", facts: s => [['now', M.flowerStep(s.c)]] },
  soil: { text: "Tanah: menyediakan air dan udara (oksigen) untuk perkecambahan.", facts: () => [] },
  testa: { text: "Testa: kulit biji. Melindungi embrio dan terbelah ketika biji menyerap air.", facts: s => [['now', M.seedStep(s.c)]] },
  cotyledons: { text: "Kotiledon: daun biji yang menyimpan pati, dicerna oleh amilase untuk memberi makan kecambah sampai ia dapat berfotosintesis.", facts: s => [['now', M.seedStep(s.c)]] },
  radicle: { text: "Radikula: akar embrio. Muncul lebih dahulu dan tumbuh ke bawah, menambatkan kecambah dan menyerap air.", facts: s => [['now', M.seedStep(s.c)]] },
  plumule: { text: "Plumula: tunas embrio. Tumbuh ke atas menuju cahaya, tempat daun pertama membuka.", facts: s => [['now', M.seedStep(s.c)]] },
  water: { text: "Air diserap lebih dahulu: menghidrasi kembali sel dan mengaktifkan enzim embrio.", facts: () => [] },
  winged: { text: "Buah bersayap, diputar angin menjauhi induknya: penyebaran oleh angin.", facts: () => [] },
  shift: { text: "Plasenta mengambil alih dari korpus luteum sebagai sumber progesteron dan estrogen.", facts: () => [['weeks', `${M.PREG.shift[0]}–${M.PREG.shift[1]}`]] },
  hcgc: { text: "hCG: dikeluarkan oleh embrio, kemudian plasenta. Menjaga korpus luteum tetap hidup pada awal kehamilan. Tes kehamilan mendeteksinya.", facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ["hCG (relatif)", f(M.hcg(w))]]; } },
  progpc: { text: "Progesteron: tinggi sepanjang kehamilan. Memelihara endometrium dan menghentikan uterus berkontraksi.", facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ["progesteron (relatif)", f(M.progP(w))]]; } },
  estpc: { text: "Estrogen: naik sepanjang kehamilan. Menumbuhkan otot uterus dan payudara serta menyiapkan uterus untuk oksitosin.", facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ["estrogen (relatif)", f(M.estrogenP(w))]]; } },
  brain: { text: "Hipotalamus: menerima impuls saraf dari serviks dan memberi sinyal kepada hipofisis posterior.", facts: () => [] },
  pituitary2: { text: "Hipofisis posterior: melepaskan oksitosin, yang dibuat di hipotalamus, ke dalam darah.", facts: () => [] },
  uterus3: { text: "Dinding uterus: otot polos yang berkontraksi sebagai respons terhadap oksitosin.", facts: s => [['round', `${M.birthRound(s.c) + 1}`], ['strength', f(M.strength(M.birthRound(s.c)))]] },
  fetus: { text: "Janin, kepala di bawah. Setiap kontraksi mendorong kepalanya ke serviks.", facts: () => [] },
  cervix2: { text: "Serviks: reseptor regang di sini mendeteksi tekanan kepala.", facts: () => [] },
  nerve: { text: "Impuls saraf dari reseptor regang ke hipotalamus: makin teregang, makin banyak impuls.", facts: () => [] },
  oxyt: { text: "Oksitosin: dibawa dalam darah ke uterus, tempat ia membuat otot berkontraksi. Kontraksi yang lebih kuat menyebabkan pelepasan lebih banyak: umpan balik positif.", facts: s => [['round', `${M.birthRound(s.c) + 1}`], ["kekuatan kontraksi", f(M.strength(M.birthRound(s.c)))]] },
  strength: { text: `Kekuatan kontraksi menurut putaran, ×${M.BIRTH.gain} setiap kali (ilustrasi).`, facts: () => Array.from({ length: M.BIRTH.rounds }, (_, k) => [`round ${k + 1}`, f(M.strength(k))]) },
};
export const PRACTICE = {};   // the paid questions are in problems/reproduction.mjs
