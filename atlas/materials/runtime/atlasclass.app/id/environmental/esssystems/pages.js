// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = M.f, k = M.k, r0 = M.r0;
const L = M.LAKE, D = M.DRY, P = M.TIP, De = M.DEER, Fo = M.FOREST, La = M.LAND, W = M.WORLD, Lo = M.LOOP;
const ser = g => M.loopSeries(g).map(v => `${v < 0 ? '−' : ''}${+Math.abs(v).toFixed(2)}`).join(', ');

export const PAGES = [
  {
    kicker: "Bab 10", title: "Sistem dan keberlanjutan", sub: "perspektif, sistem, dan batas satu planet",
    body: `
      <p class="lede">Ilmu lingkungan mempelajari bagaimana manusia dan alam saling memengaruhi. Bab ini memaparkan tiga gagasan yang mendasari seluruh mata pelajaran: perspektif, sistem, dan keberlanjutan.</p>
      <p><b>Perspektif</b> (1.1): orang menilai hutan, sungai, atau kebijakan yang sama secara berbeda, karena mereka memegang sistem nilai lingkungan yang berbeda.</p>
      <p><b>Sistem</b> (1.2): danau, pertanian, atau seluruh Bumi dapat dipelajari sebagai penyimpanan yang dihubungkan oleh aliran, dijaga tetap mantap atau didorong menjauh oleh umpan balik, dan kadang-kadang terdorong ke keadaan baru.</p>
      <p><b>Keberlanjutan</b> (1.3): memakai modal alam tidak lebih cepat daripada pembaruannya, di seluruh kebutuhan lingkungan, sosial, dan ekonomi, dan diukur dengan jejak, batas planet, dan donat pada gambar: cincin di antara apa yang dibutuhkan manusia dan apa yang sanggup ditanggung planet.</p>
      <p>Bab ini ditulis untuk IB Environmental Systems and Societies (topik 1, dasar).</p>`,
    cam: { target: [ST.doughnut, 4.4, 0], az: 0, el: 6, dist: 34 }, lit: 'overshoot', look: {}, scene: 'doughnut',
    fig: "Donat",
  },
  {
    kicker: "1.1 · IB ESS", title: "Perspektif", sub: "sistem nilai lingkungan",
    body: `
      <p class="lede"><b>Perspektif</b> adalah cara seseorang memandang suatu isu. Di bawahnya ada <b>pandangan dunia</b>, dan dalam pertanyaan lingkungan ada <b>sistem nilai lingkungan</b> (environmental value system, EVS): himpunan keyakinan dan nilai yang membentuk cara seseorang atau masyarakat memperlakukan lingkungan.</p>
      <p>EVS berperilaku seperti sistem. <b>Masukannya</b> adalah pendidikan, budaya, agama, media, keluarga, keadaan ekonomi dan politik, serta pengalaman pribadi; <b>keluarannya</b> adalah keputusan, tindakan, dan pendapat. EVS dapat berubah sepanjang hidup, dan seluruh masyarakat bergeser (seperti banyak yang terjadi setelah tumpahan minyak, kabut asap, dan kekhawatiran pestisida pada 1960-an dan 1970-an).</p>
      <p><b>Spektrum</b> pada gambar membentang dari <b>ekosentris</b> sampai <b>teknosentris</b>:</p>
      <ul>
        <li><b>Ekosentris:</b> alam yang utama; ia punya nilai tersendiri. ${M.EVS[0].name} berpendapat bahwa ${M.EVS[0].view}. ${M.EVS[1].name} mendukung ${M.EVS[1].view}.</li>
        <li><b>Antroposentris:</b> manusia di pusat, tetapi membutuhkan alam: ${M.EVS[2].name.toLowerCase()} yakin ${M.EVS[2].view}.</li>
        <li><b>Teknosentris:</b> teknologi dan pertumbuhan akan memecahkan masalah. ${M.EVS[3].name} berpikir ${M.EVS[3].view}.</li>
      </ul>
      <p>Sedikit orang berada pada satu titik untuk setiap isu. Orang yang sama dapat ekosentris tentang hutan setempat dan teknosentris tentang energi. Sistem nilai masyarakat adat, dan gagasan keagamaan tentang pengelolaan, sering menyatukan nilai spiritual, sosial, dan ekologis dalam satu pandangan.</p>`,
    cam: { target: [ST.evs, 1.6, 0], az: 0, el: 10, dist: 52 }, lit: 'pointer', look: {}, scene: 'evs',
    fig: "Spektrum sistem nilai lingkungan",
  },
  {
    kicker: "1.2 · IB ESS", title: "Sistem", sub: "terbuka, tertutup, dan terisolasi",
    body: `
      <p class="lede"><b>Sistem</b> adalah himpunan bagian yang berinteraksi dan bersama-sama membentuk keseluruhan: penyimpanan materi dan energi yang dihubungkan oleh aliran. <b>Berpikir sistem</b> melihat bagaimana bagian-bagian bekerja bersama, bukan setiap bagian sendirian.</p>
      <p>Setiap sistem punya <b>batas</b>, yang dipilih oleh siapa pun yang mempelajarinya. Apa yang melintasinya menentukan jenisnya:</p>
      <ul>
        <li><b>${M.KINDS[0].name}:</b> energi dan materi sama-sama melintas. Hampir setiap ekosistem terbuka: ${M.KINDS[0].eg}. Sinar matahari masuk; air, nutrien, dan hewan datang dan pergi.</li>
        <li><b>${M.KINDS[1].name}:</b> energi melintas tetapi materi tidak, sehingga materi harus bersiklus di dalam. ${M.KINDS[1].eg[0].toUpperCase() + M.KINDS[1].eg.slice(1)}: sinar matahari masuk, panas keluar, tetapi hampir tidak ada materi yang diperoleh atau hilang (beberapa meteorit, sedikit gas yang lolos ke angkasa).</li>
        <li><b>${M.KINDS[2].name}:</b> tidak ada yang melintas. ${M.KINDS[2].eg[0].toUpperCase() + M.KINDS[2].eg.slice(1)}.</li>
      </ul>
      <p>Sistem berada di dalam sistem: kolam di dalam hutan di dalam bioma di dalam biosfer. <b>Skala</b> yang dipilih (daun, ladang, planet) bergantung pada pertanyaan yang diajukan.</p>
      <p>Pada gambar, energi berwarna merah dan materi biru. Dalam kotak tertutup, materi berputar-putar; dalam kotak terisolasi, energi juga demikian.</p>`,
    cam: { target: [ST.kinds, 2.2, 0], az: 0, el: 12, dist: 52 }, lit: 'closed', look: {}, scene: 'kinds',
    fig: "Sistem terbuka, tertutup, dan terisolasi",
  },
  {
    kicker: "1.2 · IB ESS", title: "Simpanan dan aliran", sub: "transfer dan transformasi",
    body: `
      <p class="lede">Diagram sistem menggambar <b>penyimpanan</b> (stok) sebagai kotak dan <b>aliran</b> sebagai anak panah, diberi label sebagai masukan dan keluaran, dengan lebar anak panah sebanding dengan besarnya jika data memungkinkan.</p>
      <p>Aliran ada dua jenis:</p>
      <ul>
        <li><b>Transfer</b> memindahkan materi atau energi ke tempat baru tanpa mengubahnya: sungai yang membawa air, herbivora yang memakan tumbuhan (materi berpindah naik rantai makanan).</li>
        <li><b>Transformasi</b> mengubah keadaan atau bentuknya: penguapan (cair menjadi gas), fotosintesis (energi cahaya menjadi energi kimia), dekomposisi.</li>
      </ul>
      <p><b>Gambar ini</b> (danau hipotetis, ribu m³ per hari). Masuk: sungai ${L.river}, hujan rata-rata ${L.rain}. Keluar: aliran saluran keluar ${L.outflow}, penguapan ${L.evap}. Masukan ${L.inputs} = keluaran ${L.outputs}, sehingga selama setahun penyimpanan tetap mantap sekitar ${k(L.V)}: <b>kesetimbangan keadaan mantap</b> (steady-state equilibrium). Hujan naik dan turun sepanjang tahun, dan stok berayun ${k(L.swing)} di kedua sisi rata-ratanya, lalu kembali.</p>
      <div class="eq">${tex(String.raw`\text{change in storage} = \text{inputs} - \text{outputs}`)}</div>
      <p><b>Bulan kering.</b> Jika hujan turun menjadi ${D.rain} selama ${D.days} hari, aliran bersihnya ${L.river} + ${D.rain} − ${L.outputs} = ${f(D.net, 0)} per hari, dan danau kehilangan ${k(-D.change)} ribu m³.</p>
      <p><b>Waktu tinggal</b> (residence time) adalah berapa lama, rata-rata, materi berada di suatu penyimpanan: ${k(L.V)} ÷ ${L.outputs} = ${f(L.residence, 0)} hari untuk air danau ini.</p>`,
    cam: { target: [ST.flows, 3.4, 0], az: 10, el: 10, dist: 34 }, lit: 'evap', look: {}, scene: 'flows',
    fig: "Anggaran air sebuah danau",
  },
  {
    kicker: "1.2 · IB ESS", title: "Umpan balik", sub: "negatif dan positif",
    body: `
      <p class="lede"><b>Umpan balik</b> terjadi ketika perubahan dalam suatu sistem memicu efek yang berputar kembali dan memengaruhi perubahan itu sendiri.</p>
      <p><b>Umpan balik negatif</b> melawan perubahan dan mengembalikan sistem ke arah semula: ia <b>menstabilkan</b>. Pasangan pemangsa–mangsa: lebih banyak kelinci memberi makan lebih banyak lynx, yang memakan lebih banyak kelinci, sehingga kelinci menurun kembali. Suhu tubuh, yang dijaga oleh berkeringat dan menggigil, adalah contoh lain.</p>
      <p><b>Umpan balik positif</b> memperkuat perubahan dan mendorong sistem lebih jauh: ia <b>mendestabilkan</b>. Pemanasan mencairkan es laut; air terbuka yang gelap menyerap lebih banyak sinar matahari daripada es; itu menghangatkan air lebih jauh dan mencairkan lebih banyak es. Lapisan permafrost yang mencair melepas metana adalah contoh lain.</p>
      <p><b>Gambar ini, dalam angka.</b> Perubahan ${Lo.d0} berputar mengelilingi satu gelung ${Lo.n} kali. Jika setiap putaran mengembalikan ${Lo.neg} kali perubahan (umpan balik negatif), perubahan itu menyusut: ${ser(Lo.neg)}. Jika setiap putaran mengembalikan ${Lo.pos} kali perubahan (umpan balik positif), perubahan itu tumbuh: ${ser(Lo.pos)}.</p>
      <p>Bola dalam mangkuk menggelinding kembali ke dasar: stabil. Bola di puncak bukit, begitu disentuh, menggelinding menjauh makin cepat: tidak stabil. Sistem nyata biasanya memuat kedua jenis gelung, dan keseimbangannya menentukan apa yang terjadi.</p>`,
    cam: { target: [ST.feedback, 2.0, 0], az: 0, el: 10, dist: 38 }, lit: 'hill', look: {}, scene: 'feedback',
    fig: "Umpan balik negatif dan positif",
  },
  {
    kicker: "1.2 · IB ESS", title: "Keseimbangan dan titik kritis", sub: "keadaan stabil, dan peralihan di antaranya",
    body: `
      <p class="lede"><b>Kesetimbangan</b> adalah kecenderungan sistem untuk tetap seperti adanya. Sistem alami berada dalam <b>kesetimbangan keadaan mantap</b>: masukan dan keluaran terus mengalir, dan sistem bergoyang di sekitar rata-rata. <b>Kesetimbangan statis</b>, tanpa aliran apa pun (batu di atas meja), jarang di alam.</p>
      <p>Kesetimbangan <b>stabil</b> jika umpan balik negatif mengembalikan sistem setelah gangguan, <b>tidak stabil</b> jika tidak. Sebagian sistem punya lebih dari satu keadaan stabil.</p>
      <p><b>Titik kritis</b> (tipping point) adalah ambang tempat perubahan kecil lebih lanjut membalikkan sistem ke keadaan baru, sering digerakkan oleh umpan balik positif, dan sering sulit dibalikkan.</p>
      <p><b>Gambar ini</b> (model, dalam satuan sembarang). Danau dangkal dapat jernih, dengan tumbuhan berakar menahan lumpur, atau keruh, pekat oleh alga. Lanskap <i>V</i>(<i>x</i>) = <i>x</i><sup>4</sup>/4 − <i>x</i><sup>2</sup>/2 − <i>px</i> punya lembah untuk setiap keadaan, dan beban nutrien <i>p</i> memiringkannya. Ketika fosfor naik, lembah jernih mendangkal dan lenyap pada beban ${r0(P.up)}: danau beralih menjadi keruh. Memangkas beban kembali ke semula tidak mengembalikannya. Hanya di bawah ${r0(P.down)} lembah keruh lenyap dan danau berbalik jernih. Selang waktu itu adalah <b>histeresis</b>.</p>
      <p>Titik kritis dalam sistem Bumi mencakup hutan hujan Amazon yang berubah menjadi sabana, terumbu karang yang mati, dan lapisan es Greenland yang mencair melewati batas pemulihan.</p>`,
    cam: { target: [ST.tip, 2.2, 0], az: 0, el: 8, dist: 34 }, lit: 'ball', look: {}, scene: 'tip',
    fig: "Danau dengan dua keadaan stabil",
  },
  {
    kicker: "1.2 · IB ESS", title: "Model", sub: "versi sederhana dari sistem",
    body: `
      <p class="lede"><b>Model</b> adalah versi sederhana dari suatu sistem, dipakai untuk memahaminya dan memprediksi bagaimana ia akan berubah. Model dapat berupa fisik (bak air), diagram (kotak dan anak panah), matematis (persamaan), atau simulasi komputer (model iklim).</p>
      <p><b>Gambar ini</b> (hipotetis). Rusa tiba di pulau tanpa pemangsa. <b>Model logistik</b> menyatakan mereka tumbuh ${De.r} per tahun ketika sedikit, melambat ketika mendekati daya dukung ${De.K}:</p>
      <div class="eq">${tex(String.raw`N(t) = \frac{${De.K}}{1 + ${(De.K - De.N0) / De.N0}\,e^{-${De.r}t}}`)}</div>
      <p>Mulai dari ${De.N0}, ia memprediksi ${r0(De.t6)} rusa setelah 6 tahun dan mencapai setengah daya dukung pada tahun ${f(De.half, 1)}. Hitungan tahunan (biru) tersebar di sekitar kurva: musim dingin yang keras, hitungan yang terlewat.</p>
      <p><b>Kekuatan:</b> model membuat sistem rumit lebih mudah dipahami, memungkinkan kita menguji “bagaimana jika” tanpa merugikan sistem nyata, dan memprediksi masa depan. <b>Keterbatasan:</b> model meninggalkan beberapa hal, bertumpu pada asumsi, dan hanya sebaik datanya; model berbeda dapat memberi jawaban berbeda, dan tidak ada yang merupakan sistem itu sendiri. Model dinilai dari seberapa baik cocok dengan pengamatan, dan diperbaiki ketika tidak cocok.</p>`,
    cam: { target: [ST.models - 1.4, 3.2, 0], az: 0, el: 6, dist: 40 }, lit: 'deermodel', look: {}, scene: 'models',
    fig: "Sebuah model dan datanya",
  },
  {
    kicker: "1.3 · IB ESS", title: "Keberlanjutan", sub: "modal alam dan pendapatan alam",
    body: `
      <p class="lede"><b>Keberlanjutan</b> adalah pemakaian sumber daya dengan cara yang memungkinkannya diperbarui, sehingga sistem terus menghasilkannya. <b>Pembangunan berkelanjutan</b> memenuhi kebutuhan masa kini tanpa mengorbankan kemampuan generasi mendatang untuk memenuhi kebutuhan mereka sendiri (Laporan Brundtland, 1987).</p>
      <p><b>Modal alam</b> (natural capital) adalah stok sumber daya alam yang dapat menghasilkan barang dan jasa: hutan, populasi ikan, tanah subur, akuifer. <b>Pendapatan alam</b> (natural income) adalah hasil yang diberikannya: kayu baru setahun, ikan yang lahir, air yang terisi kembali. Hidup berkelanjutan berarti hidup dari pendapatannya, tidak pernah dari modalnya.</p>
      <p><b>Gambar ini</b> (hipotetis). Hutan menyimpan ${k(Fo.S0)} m³ kayu dan tumbuh ${Fo.g * 100}% per tahun: pendapatan alam ${k(Fo.income)} m³. Memanen ${Fo.low} m³ per tahun mengambil tepat pendapatannya, dan stok tetap pada ${k(Fo.S0)}. Memanen ${Fo.high} m³ per tahun menggerogoti modalnya; pertumbuhan turun ketika stok menyusut, dan setelah ${Fo.years} tahun tersisa ${k(Fo.end)} m³, tunggul merah.</p>
      <div class="eq">${tex(String.raw`S_{n+1} = 1.03\,S_n - h`)}</div>
      <p>Modal alam juga memberi <b>jasa ekosistem</b> yang tidak dipanen: pengendalian banjir, penyerbukan, air bersih, pengaturan iklim. Sebagian modal diperbarui cepat (tanaman), sebagian lambat (tanah), dan sebagian sama sekali tidak dalam skala waktu manusia (bahan bakar fosil, mineral).</p>`,
    cam: { target: [ST.capital, 0.8, 0], az: 0, el: 30, dist: 36 }, lit: 'over', look: {}, scene: 'capital',
    fig: "Modal alam dan pendapatan alam",
  },
  {
    kicker: "1.3 · IB ESS", title: "Tiga pilar dan SDG", sub: "lingkungan, sosial, dan ekonomi",
    body: `
      <p class="lede">Keberlanjutan punya tiga <b>pilar</b>, dan ketiganya harus tegak:</p>
      <ul>
        ${M.PILLARS.map(([n, d]) => `<li><b>${n[0].toUpperCase() + n.slice(1)}:</b> ${d}.</li>`).join('')}
      </ul>
      <p>Proyek yang menghasilkan uang tetapi menghancurkan lahan basah, atau melindungi hutan dengan mengusir orang yang tinggal di dalamnya, tidak berkelanjutan. Pada gambar, ketika pilar lingkungan melemah, seluruh atap miring.</p>
      <p><b>Tujuan Pembangunan Berkelanjutan</b> (Sustainable Development Goals, SDG) PBB adalah ${M.SDGS.length} tujuan dengan 169 target, disepakati oleh setiap negara anggota pada 2015 untuk tahun 2030. Tujuan-tujuan ini menyatukan pilar-pilar: mengakhiri kemiskinan dan kelaparan (tujuan 1 dan 2), kesehatan dan pendidikan, air bersih (6), energi bersih (7), kota berkelanjutan (11), konsumsi bertanggung jawab (12), aksi iklim (13), kehidupan di bawah air (14) dan di darat (15).</p>
      <p>Tujuan-tujuan itu berguna untuk menetapkan target bersama dan mengukur kemajuan. Para pengkritik mencatat bahwa sebagian bertentangan (pertumbuhan, tujuan 8, melawan aksi iklim, tujuan 13), bahwa tujuan itu tidak mengikat, dan bahwa kemajuan pada 2025 jauh tertinggal dari jadwal pada sebagian besar target.</p>`,
    cam: { target: [ST.pillars, 1.6, 0], az: 0, el: 10, dist: 30 }, lit: 'penv', look: {}, scene: 'pillars',
    fig: "Tiga pilar dan tujuh belas tujuan",
  },
  {
    kicker: "1.3 · IB ESS", title: "Jejak dan biokapasitas", sub: "apa yang kita pakai dibandingkan dengan yang pulih",
    body: `
      <p class="lede"><b>Jejak ekologis</b> (ecological footprint) adalah luas lahan dan perairan produktif secara biologis yang dibutuhkan untuk menyuplai sumber daya yang dipakai suatu populasi dan menyerap limbahnya, dalam <b>hektare global</b> (gha): hektare dengan produktivitas rata-rata dunia. <b>Biokapasitas</b> adalah luas yang benar-benar tersedia untuk menyuplainya.</p>
      <p>Jika jejak lebih besar daripada biokapasitas, populasi mengalami <b>defisit ekologis</b>: ia mengimpor sumber daya, atau menghabiskan modal alamnya, atau membuang karbon dioksida ke atmosfer.</p>
      <p><b>Gambar ini</b> (negara hipotetis berpenduduk ${La.pop} juta). Jejak per orang adalah ${La.parts.map(([n, v]) => `${n} ${f(v, 1)}`).join(', ')}: ${f(La.per, 1)} gha seluruhnya. Biokapasitasnya ${f(La.bio, 1)} gha per orang.</p>
      <div class="eq">${tex(String.raw`\text{deficit} = ${f(La.per, 1)} - ${f(La.bio, 1)} = ${f(La.deficit, 1)}\ \text{gha a person}`)}</div>
      <p>Untuk seluruh negara, ${f(La.deficit, 1)} × ${La.pop} juta = ${k(La.total)} juta gha. Biokapasitas dunia sekitar ${W.bio} gha per orang, jadi jika semua orang hidup seperti ini kita membutuhkan ${f(La.per, 1)} ÷ ${W.bio} = ${f(La.earths, 2)} Bumi. Umat manusia secara keseluruhan memakai sekitar ${W.per} gha per orang: ${f(W.earths, 1)} Bumi (Global Footprint Network).</p>
      <p>Jejak karbon, hutan yang dibutuhkan untuk menyerap CO<sub>2</sub> kita, adalah bagian terbesar bagi kebanyakan negara kaya. Jejak mudah dipahami, tetapi mengabaikan sebagian dampak (polusi beracun, pemakaian air) dan bertumpu pada banyak perkiraan.</p>`,
    cam: { target: [ST.footprint, 2.4, 0], az: 0, el: 8, dist: 34 }, lit: 'foot', look: {}, scene: 'footprint',
    fig: "Jejak ekologis terhadap biokapasitas",
  },
  {
    kicker: "1.3 · IB ESS", title: "Batas planet", sub: "ruang operasi aman bagi umat manusia",
    body: `
      <p class="lede">Model <b>batas planet</b> (planetary boundaries; Rockström dan lainnya, 2009, diperbarui oleh Richardson dan lainnya, 2023) menamai sembilan proses sistem Bumi dan, untuk masing-masing, batas yang jika dilampaui membuat risiko perubahan besar, mendadak, atau tak terbalikkan meningkat tajam.</p>
      <p>Di dalam batas-batas itu terdapat <b>ruang operasi yang aman</b>: Bumi seperti sepanjang Holosen, 10,000 tahun yang stabil tempat pertanian dan kota berkembang.</p>
      <p>Kesembilannya: ${M.BOUNDS.map(([n]) => n.toLowerCase()).join('; ')}.</p>
      <p>Penilaian 2023 menemukan ${M.CROSSED} dari sembilan terlampaui (merah pada gambar): perubahan iklim, integritas biosfer, perubahan sistem lahan, perubahan air tawar, aliran biogeokimia nitrogen dan fosfor, dan entitas baru (bahan kimia sintetis dan plastik). Pengasaman laut mendekati batasnya, dan pembaruan 2025 menilainya juga terlampaui. Lapisan ozon pulih di dalam batasnya berkat Protokol Montreal.</p>
      <p><b>Kekuatan:</b> ia menetapkan batas global berbasis sains dan menunjukkan bagaimana proses saling berinteraksi. <b>Keterbatasan:</b> sebagian batas sulit diukur, batas adalah rata-rata global yang menyembunyikan kerugian regional, dan tidak menyatakan apa pun tentang seberapa adil ruang aman itu dibagi, yang ditambahkan halaman berikutnya.</p>`,
    cam: { target: [ST.bounds, 4.2, 0], az: 0, el: 4, dist: 40 }, lit: 'bounds', look: {}, scene: 'bounds',
    fig: "Sembilan batas planet",
  },
  {
    kicker: "1.3 · IB ESS", title: "Ekonomi donat", sub: "ruang yang aman dan adil",
    body: `
      <p class="lede"><b>Ekonomi donat</b> (doughnut economics; Kate Raworth, 2017) menggambarkan tujuan sebuah ekonomi sebagai cincin. Tepi dalamnya adalah <b>fondasi sosial</b>: ${M.SOCIAL.length} kebutuhan pokok yang tidak boleh kurang bagi siapa pun. Tepi luarnya adalah <b>langit-langit ekologis</b>: ${M.ECOLOGICAL.length} batas planet.</p>
      <p>Di antara keduanya terdapat <b>ruang yang aman dan adil bagi umat manusia</b>. Jatuh ke dalam fondasi adalah <b>kekurangan</b> (biru pada gambar): orang tanpa cukup pangan, air, energi, pendidikan, atau suara politik. Melampaui langit-langit adalah <b>kelewatan batas</b> (overshoot, merah): perubahan iklim, hilangnya keanekaragaman hayati, beban nitrogen dan fosfor.</p>
      <p>Hari ini umat manusia berada di keduanya sekaligus: miliaran orang kekurangan kebutuhan dasar, dan beberapa batas sudah terlampaui. Model ini meminta ekonomi yang <b>regeneratif</b> (bekerja dengan siklus alam, seperti ekonomi sirkular) dan <b>distributif</b> (membagi nilai secara adil), bukan yang membutuhkan pertumbuhan tanpa akhir.</p>
      <p>Kota-kota, termasuk Amsterdam pada 2020, telah memakai donat untuk menetapkan kebijakan lokal. Para pengkritik mengatakan model ini menggambarkan tujuan tanpa rencana lengkap untuk mencapainya, dan sebagian dimensi sulit diukur.</p>`,
    cam: { target: [ST.doughnut, 4.4, 0], az: 0, el: 4, dist: 30 }, lit: 'short', look: {}, scene: 'doughnut',
    fig: "Ruang yang aman dan adil",
  },
];

const EV = Object.fromEntries(M.EVS.map(e => [e.key, { text: `${e.name}: ${e.view}.`, facts: () => [["pada spektrum", M.bandAt(e.pos)]] }]));
const KD = Object.fromEntries(M.KINDS.map(x => [x.key, { text: `${x.name}: ${x.energy ? 'energy' : "tanpa energi"} dan ${x.matter ? 'matter' : "tanpa materi"} melampaui batas.`, facts: () => [['examples', x.eg]] }]));
export const PLATES = {
  // 1.1
  spectrum: { text: "Sistem nilai lingkungan terletak di sepanjang spektrum, dari ekosentris ke teknosentris.", facts: () => M.BANDS.map(([n, a, b]) => [n, `${r0(a * 100)}–${r0(b * 100)}% dari perjalanan`]) },
  ...EV,
  pointer: { text: "EVS seseorang, dibentuk oleh budaya, agama, pendidikan, media, dan pengalaman. Ia dapat bergeser sepanjang hidup.", facts: s => { const p = M.evsAt(M.U(s, 'evs')); return [['position', `${r0(p * 100)}% menuju teknosentris`], ['closest', M.nearestEvs(p).name]]; } },
  // 1.2
  ...KD,
  lake: { text: "Danau: simpanan air.", facts: s => [["tersimpan sekarang", `${k(M.storeAt(M.U(s, 'flows')))} ribu m³`], ["waktu tinggal", `${f(L.residence, 0)} days`]] },
  river: { text: "Sungai: sebuah transfer. Air berpindah ke danau tanpa berubah keadaan.", facts: () => [['flow', `${L.river} ribu m³ per hari`]] },
  outflow: { text: "Sungai pembuangan: transfer keluar.", facts: () => [['flow', `${L.outflow} ribu m³ per hari`]] },
  rain: { text: "Hujan: masukan yang naik dan turun menurut musim.", facts: s => [['now', `${f(M.rainAt(M.U(s, 'flows')), 1)} ribu m³ per hari`], ['mean', `${L.rain}`]] },
  evap: { text: "Penguapan: sebuah transformasi. Air cair menjadi uap, membawa energi bersamanya.", facts: () => [['flow', `${L.evap} ribu m³ per hari`]] },
  bowl: { text: "Umpan balik negatif: setiap putaran mengelilingi gelung membalik dan mengecilkan perubahan.", facts: s => [["penguatan lingkar", `${Lo.neg}`], ["perubahan saat ini", `${+(Lo.d0 * Lo.neg ** M.loopAt(M.U(s, 'feedback'))).toFixed(2)}`]] },
  hill: { text: "Umpan balik positif: setiap putaran mengelilingi gelung menambah perubahan.", facts: s => [["penguatan lingkar", `${Lo.pos}`], ["perubahan saat ini", `${+(Lo.d0 * Lo.pos ** M.loopAt(M.U(s, 'feedback'))).toFixed(2)}`]] },
  landscape: { text: "Lanskap kestabilan. Setiap lembah adalah keadaan stabil; beban nutrien memiringkan tanahnya.", facts: s => [['load', r0(M.loadOf(M.pAt(M.U(s, 'tip'))))]] },
  ball: { text: "Keadaan danau: ia diam di dasar lembah mana pun yang ditempatinya.", facts: s => [['state', M.ballAt(M.U(s, 'tip')).turbid ? 'turbid' : 'clear']] },
  pond: { text: "Danau: jernih dengan tumbuhan berakar, atau keruh dengan alga.", facts: s => [['state', M.ballAt(M.U(s, 'tip')).turbid ? 'turbid' : 'clear']] },
  load: { text: "Beban nutrien, dengan dua titik kritis.", facts: () => [["beralih menjadi keruh", `above ${r0(P.up)}`], ["beralih kembali menjadi jernih", `below ${r0(P.down)}`]] },
  deermodel: { text: "Model logistik: pertumbuhan cepat ketika sedikit, melambat menuju daya dukung.", facts: s => { const t = M.yearAt(M.U(s, 'models')); return [['year', f(t, 1)], ['model', `${r0(M.logistic(t))} deer`]]; } },
  counts: { text: "Hitungan tahunan. Hitungan tersebar di sekitar model, seperti data nyata.", facts: () => [['counts', `${M.COUNTS.length}`]] },
  boxmodel: { text: "Sistem yang sama sebagai diagram: satu penyimpanan, satu masukan, satu keluaran.", facts: () => [['storage', 'deer'], ['input', 'births'], ['output', 'deaths']] },
  // 1.3
  kept: { text: "Panen sama dengan pendapatan alam: modal tidak tersentuh.", facts: () => [['harvest', `${Fo.low} m³ per tahun`], ['income', `${k(Fo.income)} m³ per tahun`]] },
  over: { text: "Panen di atas pendapatan: modal itu sendiri dihabiskan.", facts: s => [['harvest', `${Fo.high} m³ per tahun`], ['stock', `${k(M.stockAt(Fo.high, M.forestYear(M.U(s, 'capital'))))} m³`]] },
  penv: { text: `Pilar lingkungan: ${M.PILLARS[0][1]}.`, facts: s => [['strength', `${r0(100 * M.pillarAt(M.U(s, 'pillars')))}%`]] },
  psoc: { text: `Pilar sosial: ${M.PILLARS[1][1]}.`, facts: () => [] },
  pecon: { text: `Pilar ekonomi: ${M.PILLARS[2][1]}.`, facts: () => [] },
  roof: { text: "Keberlanjutan bertumpu pada ketiga pilar.", facts: () => [] },
  sdgs: { text: "17 Tujuan Pembangunan Berkelanjutan, disepakati pada 2015 untuk 2030.", facts: s => { const i = M.sdgAt(M.U(s, 'pillars')); return [['goal', `${i + 1}: ${M.SDGS[i]}`]]; } },
  foot: { text: "Jejak ekologis per orang, menurut komponen.", facts: () => [...La.parts.map(([n, v]) => [n, `${f(v, 1)} gha`]), ['total', `${f(La.per, 1)} gha`]] },
  biocap: { text: "Biokapasitas per orang: apa yang dapat diperbarui lahan dan perairan negara itu.", facts: () => [['biocapacity', `${f(La.bio, 1)} gha`], ['deficit', `${f(La.deficit, 1)} gha`]] },
  earths: { text: "Berapa banyak Bumi yang dibutuhkan semua orang pada jejak ini.", facts: () => [["negara ini", f(La.earths, 2)], ["dunia saat ini", f(W.earths, 1)]] },
  bounds: { text: "Sembilan batas planet, digambar secara skematis; yang merah terlampaui.", facts: s => { const [n, v] = M.BOUNDS[M.boundAt(M.U(s, 'bounds'))]; return [['now', n], ['status', v > 1 ? 'crossed' : 'within']]; } },
  safe: { text: "Ruang operasi yang aman: di dalam setiap batas.", facts: () => [['crossed', `${M.CROSSED} of ${M.BOUNDS.length}`]] },
  space: { text: "Ruang yang aman dan adil: di antara fondasi sosial dan langit-langit ekologis.", facts: () => [] },
  foundation: { text: "Fondasi sosial: kebutuhan pokok yang diperlukan semua orang.", facts: () => [['dimensions', `${M.SOCIAL.length}`]] },
  ceiling: { text: "Langit-langit ekologis: batas-batas planet.", facts: () => [['dimensions', `${M.ECOLOGICAL.length}`]] },
  short: { text: "Kekurangan: kebutuhan yang belum terpenuhi bagi semua orang.", facts: () => [['examples', "pangan, air, energi, suara politik"]] },
  overshoot: { text: "Pelampauan: batas yang sudah terlewati.", facts: () => [['examples', "perubahan iklim, hilangnya keanekaragaman hayati, nitrogen dan fosfor"]] },
};
