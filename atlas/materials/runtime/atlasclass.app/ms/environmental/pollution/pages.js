// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 292.4, 8,776
const pct = x => `${Math.round(x * 100)}%`;
const S = M.SAG, W = M.WETLAND, G = M.GULF, T = M.TEST, D = M.DR;
const ppm = i => +M.ppm(i).toPrecision(2);
const mst = n => M.MSW.find(r => r[0] === n)[1];
const st = key => M.STAGES.find(s => s.key === key).bod;

export const PAGES = [
  {
    kicker: "Bab 8", title: "Pencemaran akuatik dan daratan", sub: "apa yang kita lepaskan, ke mana ia pergi, apa yang dilakukannya",
    body: `
      <p class="lede">Pencemaran ialah apa-apa bahan atau tenaga, yang dilepaskan oleh manusia, yang membahayakan benda hidup atau tempat tinggal mereka. Bab ini mengikutinya ke dalam air dan ke atas daratan, kemudian ke dalam web makanan dan ke dalam diri kita.</p>
      <p>Piramid dalam rajah ialah model rantai makanan dalam sebuah tasik. Fitoplankton membawa ${ppm(0)} ppm (bahagian per juta) toksin yang berterusan. Setiap aras di atasnya mempunyai sepersepuluh jisim hidup, namun menyimpan hampir semua toksin yang dimakannya. Dalam model ini kepekatan meningkat ${M.FACTOR} kali ganda pada setiap langkah, kepada ${ppm(3)} ppm dalam burung pemakan ikan di puncak.</p>
      <p>Bab ini bermula dengan dari mana pencemaran datang dan apa yang dilakukannya kepada sungai, tanah bencah, tasik dan pantai. Kemudian ia beralih kepada bahan kimia yang bertindak sebagai hormon, kekal selama beberapa dekad, atau memekat sepanjang rantai makanan. Seterusnya ialah sisa yang kita hasilkan dan cara kita merawatnya: tapak pelupusan, kitar semula, loji kumbahan. Ia berakhir dengan cara ketoksikan diukur dan cara pencemaran serta patogen menjejaskan kesihatan manusia.</p>`,
    cam: { target: [ST.biomag + 1.4, 0, 0], az: 22, el: 14, dist: 45 }, lit: 'toxin', look: {}, scene: 'biomag',
    fig: "Toksin dalam rantai makanan",
  },
  {
    kicker: '8.1', title: "Punca pencemaran", sub: "titik dan bukan titik",
    body: `
      <p class="lede">Bahan cemar sampai ke air atau tanah sama ada dari satu tempat yang boleh ditunjuk, atau dari banyak tempat yang tersebar di seluruh landskap.</p>
      <p><b>Sumber titik</b> ialah satu sumber tunggal yang dapat dikenal pasti: paip pelepasan kilang, saluran keluar loji rawatan kumbahan, cerobong asap. Dalam rajah ia ialah kepulan merah, semuanya keluar dari satu paip.</p>
      <p><b>Sumber bukan titik</b> bersifat meresap: pencemaran datang dari kawasan luas, tanpa satu tempat tunggal ia masuk. Hujan menghanyutkan baja, baja kandang dan racun perosak dari ladang, dan minyak, garam jalan, najis haiwan peliharaan dan sampah dari jalan dan halaman. Tanah kosong di tapak pembinaan dihanyutkan sebagai sedimen. Dalam rajah air larian biru meresap masuk di sepanjang ladang.</p>
      <p><b>Mengapa ia penting.</b> Sumber titik mudah dicari, diukur dan dikawal selia. Di bawah Clean Water Act A.S. (1972), sesiapa yang melepaskan daripada sumber titik ke dalam air permukaan memerlukan permit yang mengehadkan apa yang boleh dilepaskan. Pencemaran bukan titik lebih sukar dikesan dan dikawal, maka kini ia punca lebih besar sungai dan tasik tercemar di A.S. Ia dikurangkan dengan mengubah guna tanah: jalur penampan tumbuhan di sepanjang sungai, kurang baja, tanaman penutup, dan turapan telap.</p>`,
    cam: { target: [ST.sources + 0.6, 0, 0.6], az: 18, el: 40, dist: 36 }, lit: 'pipe', look: {}, scene: 'sources',
    fig: "Sumber titik dan bukan titik",
  },
  {
    kicker: '8.2', title: "Kesan manusia terhadap ekosistem", sub: "toleransi, minyak, sedimen, logam dan lendut oksigen",
    body: `
      <p class="lede">Setiap organisma mempunyai <b>julat toleransi</b> terhadap sesuatu bahan cemar. Di luar julat optimumnya ia tertekan: ia kurang tumbuh dan kurang membiak, dan di luar had ia mati.</p>
      <p><b>Lengkung lendut oksigen</b> memplot oksigen terlarut (DO) melawan jarak di bawah sumber bahan buangan organik, seperti saluran keluar kumbahan. Mikrob yang menguraikan bahan buangan menggunakan oksigen; <b>keperluan oksigen biokimia</b> (BOD) ialah oksigen yang akan diambilnya. Di bawah saluran keluar, oksigen digunakan lebih pantas daripada yang dapat digantikan udara, dan DO melendut. Apabila bahan buangan habis digunakan, oksigen yang larut daripada udara menang semula dan sungai pulih.</p>
      <p><b>Rajah</b> ialah model sungai. Di saluran keluar BOD melonjak kepada ${S.L0} mg/L. Oksigen mencapai paras terendah ${F(M.SAG_MIN)} mg/L kira-kira ${Math.round(M.SAG_XC)} km ke hilir, dan kekal di bawah ${M.FISH_MIN} mg/L, apabila banyak ikan tertekan, dari kira-kira ${Math.round(M.SAG_LOW[0])} km hingga ${Math.round(M.SAG_LOW[1])} km. Ikan pergi atau mati di bahagian itu; cacing dan bakteria yang bertoleransi subur.</p>
      <p><b>Kesan lain.</b></p>
      <ul>
        <li><b>Terumbu karang</b> dirosakkan oleh pemanasan lautan, air larian sedimen dan amalan penangkapan ikan yang memusnahkan.</li>
        <li><b>Tumpahan minyak</b> seperti Deepwater Horizon (Teluk Mexico, 2010) membunuh organisma marin dengan hidrokarbon toksik dan dengan menyalut bulu burung dan bulu mamalia. Minyak yang dihanyutkan ke pantai merosakkan perikanan dan pelancongan.</li>
        <li><b>Zon mati</b> ialah kawasan lautan beroksigen rendah yang disebabkan oleh pencemaran nutrien (8.5).</li>
        <li><b>Logam berat</b> daripada perlombongan, industri dan pembakaran bahan api fosil boleh sampai ke air bawah tanah dan air minuman. Pembakaran arang batu membebaskan <b>merkuri</b>, yang mendap ke dalam air.</li>
        <li><b>Sampah</b> dalam air mencekik dan menyekat usus haiwan serta membawa bahan toksik ke dalam rantai makanan.</li>
        <li><b>Sedimen</b> mengeruhkan air, mengurangkan cahaya kepada pengeluar dan menyembunyikan mangsa daripada pemangsa yang memburu dengan penglihatan. Apabila mendap, ia boleh menyelubungi telur ikan.</li>
      </ul>`,
    cam: { target: [ST.sag - 0.5, -0.2, 0], az: -6, el: 4, dist: 33 }, lit: 'docurve', look: {}, scene: 'sag',
    fig: "Lengkung lendut oksigen",
  },
  {
    kicker: '8.3', title: "Pengganggu endokrin", sub: "bahan kimia yang menyamar sebagai hormon",
    body: `
      <p class="lede">Sistem endokrin mengawal pertumbuhan, perkembangan dan pembiakan dengan hormon: isyarat kimia yang bertindak pada sel yang mempunyai reseptor sepadan. <b>Pengganggu endokrin</b> ialah bahan kimia yang mengganggu sistem itu.</p>
      <p><b>Rajah.</b> Sel menjawab hormon (biru) hanya apabila hormon itu mengikat salah satu reseptornya; reseptor yang terikat menghidupkan gen. <b>Peniru</b> (merah) mempunyai bentuk yang cukup hampir untuk mengikat reseptor yang sama, maka ia menghidupkan tindak balas apabila badan tidak memanggilnya. Pengganggu lain <b>menyekat</b> reseptor, supaya hormon sebenar tidak dapat bertindak, atau mengubah berapa banyak hormon yang dihasilkan atau diuraikan badan.</p>
      <p><b>Kesan.</b> Oleh sebab hormon mengemudi perkembangan, dos kecil pada masa yang salah boleh memberi kesan besar. Pengganggu endokrin dikaitkan dengan kecacatan lahir, gangguan perkembangan dan ketidakseimbangan jantina pada ikan dan hidupan liar lain: ikan jantan dengan sel telur dalam testisnya telah ditemui di hilir saluran keluar kumbahan dan air larian ladang.</p>
      <p><b>Contohnya</b> termasuk racun rumpai atrazin, racun serangga DDT, PCB, bisfenol A (BPA) dalam sesetengah plastik, ftalat yang melembutkan plastik, dan estrogen sintetik daripada pil perancang kehamilan, yang melalui rawatan kumbahan ke dalam sungai.</p>`,
    cam: { target: [ST.endo, 0.4, 0], az: 0, el: 8, dist: 28 }, lit: 'mimic', look: {}, scene: 'endo',
    fig: "Hormon dan penirunya",
  },
  {
    kicker: '8.4', title: "Kesan manusia terhadap tanah lembap dan bakau", sub: "perkhidmatan yang kita kosongkan",
    body: `
      <p class="lede">Tanah lembap ialah tanah yang tepu dengan air sekurang-kurangnya untuk sebahagian tahun: paya, rawa, gambut. Bakau ialah pokok bertoleransi garam yang membentuk hutan di sepanjang pantai tropika.</p>
      <p><b>Perkhidmatan ekosistem.</b> Tanah lembap menulenkan air: tumbuhan dan sedimen memerangkap bahan cemar dan nutrien serta memperlahankan air supaya sedimen mendap. Ia menyimpan air banjir dan melepaskannya perlahan-lahan, mengisi semula air bawah tanah, dan memberi habitat dan tempat semaian kepada ikan, burung dan invertebrata. Bakau melindungi pantai daripada ombak ribut dan hakisan, dan akarnya yang berselirat melindungi anak ikan.</p>
      <p><b>Rajah.</b> Ombak ribut merentas ${M.WAVE.belt} m hutan bakau. Akar topang menghalang air yang bergerak, dan ombak tiba di pantai pada ${pct(M.WAVE.keep)} ketinggiannya dalam model ini. Pengurangan yang diukur sepanjang ${M.WAVE.belt} m bakau berjulat kira-kira 13% hingga 66%.</p>
      <p><b>Ancaman.</b> Tanah lembap dan bakau dikeringkan dan ditambak untuk pembangunan komersial dan ladang, dibersihkan untuk ladang udang, dibanjiri atau dikurangkan airnya oleh empangan, dan dirosakkan oleh penangkapan ikan berlebihan dan bahan cemar daripada air larian pertanian dan industri.</p>
      <p><b>Kehilangan.</b> 48 negeri bersebelahan Amerika Syarikat mempunyai kira-kira ${W.before} juta ekar tanah lembap pada 1780-an dan kira-kira ${W.after} juta pada 1980-an:</p>
      <div class="eq">${tex(String.raw`\%\ \text{change} = \frac{${W.after} - ${W.before}}{${W.before}} \times 100 = -${Math.round(M.WETLAND_LOSS * 100)}\%`)}</div>`,
    cam: { target: [ST.wet + 1.2, 0.3, 0], az: 8, el: 12, dist: 38 }, lit: 'wave', look: {}, scene: 'wet',
    fig: "Bakau meredam ombak ribut",
  },
  {
    kicker: '8.5', title: "Eutrofikasi", sub: "terlalu banyak makanan dalam air",
    body: `
      <p class="lede">Eutrofikasi ialah pengayaan air dengan nutrien, terutamanya nitrogen dan fosforus, yang menyuburkan pertumbuhan alga yang tidak terkawal dan kemudian menjadikan air kekurangan oksigen.</p>
      <p><b>Urutan</b>, apabila rajah berjalan sepanjang setahun:</p>
      <ol>
        <li>Air larian membawa nitrat dan fosfat daripada baja, baja kandang (termasuk dari ladang ternakan) dan kumbahan ke dalam air.</li>
        <li>Alga, yang tidak lagi dihadkan oleh nutrien, berkembang pesat. Percambahan itu menghalang cahaya daripada sampai ke tumbuhan yang berakar di bawah, yang mati.</li>
        <li>Alga mati dan tenggelam. Bakteria menguraikannya melalui respirasi aerob, menghabiskan oksigen terlarut.</li>
        <li>Air dalam menjadi <b>hipoksia</b> (di bawah ${M.EUTRO.hypoxic} mg/L oksigen). Ikan pergi atau mati; haiwan yang tidak dapat bergerak, seperti kupang, mati. Dalam model air dasar jatuh daripada ${M.EUTRO.DOtop} kepada ${F(M.EUTRO.DOlow)} mg/L.</li>
        <li>Pada musim luruh, penyejukan dan ribut mencampurkan air dan oksigen kembali, sehingga musim bunga berikutnya.</li>
      </ol>
      <p>Air <b>oligotrofik</b> rendah nutrien dan tinggi oksigen, dan sering jernih dan dalam. Air <b>eutrofik</b> kaya nutrien, keruh dengan alga, dan rendah oksigen di kedalaman. Tasik menjadi eutrofik secara semula jadi selama beberapa abad; pencemaran nutrien oleh manusia (<b>eutrofikasi budaya</b>) melakukannya dalam beberapa tahun.</p>
      <p><b>Zon mati.</b> Nutrien yang dibawa turun Sungai Mississippi menghasilkan zon mati di Teluk Mexico setiap musim panas. Pada 2017 ia berukuran ${k(G.y2017)} batu persegi, kira-kira ${k(Math.round(G.y2017 * G.km2PerMi2 / 100) * 100)} km², yang terbesar pernah direkodkan; sasaran yang ditetapkan oleh pasukan petugas persekutuan dan negeri ialah ${k(G.goal)} batu persegi.</p>
      <p><b>Penyelesaian:</b> kurang baja dan masa penggunaan yang lebih baik, jalur penampan dan tanah lembap yang dipulihkan yang memerangkap nutrien, baja kandang yang diurus, dan loji kumbahan yang menyingkirkan nitrogen dan fosforus (8.11).</p>`,
    cam: { target: [ST.eutro - 0.8, -1.1, 0], az: 12, el: 16, dist: 35 }, lit: 'algae', look: {}, scene: 'eutro',
    fig: "Sebuah tasik sepanjang setahun",
  },
  {
    kicker: '8.6', title: "Pencemaran terma", sub: "haba sebagai bahan cemar",
    body: `
      <p class="lede">Pencemaran terma ialah haba yang dilepaskan ke dalam air, menaikkan suhunya cukup untuk membahayakan organisma yang hidup di dalamnya.</p>
      <p>Loji kuasa dan kilang mengambil air daripada sungai, tasik dan laut untuk menyejukkan peralatan mereka, kemudian mengembalikannya lebih panas. Menyingkirkan pokok teduhan di sepanjang sungai dan air larian daripada turapan panas juga menghangatkan air.</p>
      <p><b>Air hangat memegang kurang oksigen.</b> Rajah memplot paling banyak oksigen yang boleh dipegang air tawar pada setiap suhu:</p>
      <table class="data">
        <tr><th>°C</th>${M.DO_TABLE.map(([t]) => `<td>${t}</td>`).join('')}</tr>
        <tr><th>O<sub>2</sub> (mg/L)</th>${M.DO_TABLE.map(([, d]) => `<td>${F(d)}</td>`).join('')}</tr>
      </table>
      <p>Air pada ${M.THERMAL.up} °C di hulu loji boleh memegang ${F(M.doSat(M.THERMAL.up))} mg/L; air pada ${M.THERMAL.out} °C di bawah saluran keluarnya hanya boleh memegang ${F(M.doSat(M.THERMAL.out))} mg/L, ${F(M.DROP)} mg/L kurang.</p>
      <p>Pada masa yang sama, air yang lebih hangat meningkatkan kadar metabolisme ikan dan ektoterma lain, maka mereka memerlukan lebih banyak oksigen tepat ketika kurang tersedia. Perubahan suhu yang mendadak boleh membunuh terus: <b>kejutan terma</b>.</p>
      <p><b>Penyelesaian.</b> Menara penyejuk dan kolam penyejuk membenarkan air kehilangan haba kepada udara sebelum dikembalikan.</p>`,
    cam: { target: [ST.thermal + 0.2, -0.2, 0], az: -6, el: 4, dist: 32 }, lit: 'warm', look: {}, scene: 'thermal',
    fig: "Kelarutan oksigen dan suhu",
  },
  {
    kicker: '8.7', title: "Bahan cemar organik berterusan", sub: "POP: dibuat untuk bertahan, dan memang bertahan",
    body: `
      <p class="lede">Bahan cemar organik berterusan (POP) ialah bahan kimia sintetik berasaskan karbon yang tidak mudah terurai dalam alam sekitar.</p>
      <p><b>Apa yang menjadikannya POP.</b></p>
      <ul>
        <li><b>Berterusan:</b> ia menentang penguraian oleh cahaya, tindak balas kimia dan mikrob, dan bertahan bertahun-tahun atau beberapa dekad.</li>
        <li><b>Larut lemak:</b> ia larut dalam lemak dan minyak dan bukannya air, maka ia disimpan dalam tisu berlemak haiwan dan bukannya dikumuh, dan terkumpul dalam web makanan (8.8).</li>
        <li><b>Mudah alih:</b> ia mengembara jauh melalui angin dan air.</li>
      </ul>
      <p><b>Rajah.</b> Sesetengah POP menyejat di tempat hangat, dibawa angin, dan memeluwap di tempat yang lebih sejuk. Ia menyejat lagi, melompat lagi, dan akhirnya sampai ke kawasan sejuk tempat ia tidak lagi menyejat. Itulah sebab POP terkumpul di Artik, jauh dari tempat ia pernah digunakan, dalam lemak anjing laut, ikan paus dan beruang kutub, dan dalam orang yang memakannya.</p>
      <p><b>Contoh:</b> racun perosak DDT; PCB, yang pernah digunakan dalam peralatan elektrik; dan dioksin, hasil sampingan pembakaran sesetengah bahan buangan. POP dikaitkan dengan kanser, kerosakan sistem saraf dan imun, dan gangguan endokrin (8.3).</p>
      <p><b>Konvensyen Stockholm</b> (${M.STOCKHOLM.signed}, berkuat kuasa ${M.STOCKHOLM.force}) melarang atau menyekat POP di seluruh dunia. Ia bermula dengan ${M.STOCKHOLM.first} dan telah menambah lebih banyak sejak itu. DDT masih dibenarkan untuk semburan dalam bangunan terhadap nyamuk malaria di tempat tiada apa-apa lain berkesan.</p>`,
    cam: { target: [ST.pops, 0, 0], az: 0, el: 10, dist: 30 }, lit: 'popmol', look: {}, scene: 'pops',
    fig: "Bahan cemar berterusan melompat ke Artik",
  },
  {
    kicker: '8.8', title: "Bioakumulasi dan biopembesaran", sub: "kepekatan yang berganda ke atas rantai makanan",
    body: `
      <p class="lede"><b>Bioakumulasi</b> ialah pengumpulan sesuatu bahan dalam satu organisma sepanjang hayatnya, apabila ia mengambil bahan itu lebih pantas daripada ia menyingkirkannya. <b>Biopembesaran</b> ialah peningkatan kepekatan dari satu aras trofik ke aras seterusnya.</p>
      <p>Kedua-duanya memerlukan bahan yang berterusan dan larut lemak, seperti POP dalam 8.7 dan metilmerkuri. Organisma menyimpannya dalam lemak. Pemangsa memakan banyak mangsa sepanjang hayatnya dan menyimpan toksin daripada kesemuanya, tetapi kebanyakan tenaga dalam makanan itu hilang sebagai haba (petua 10%). Maka toksin berakhir dalam jisim badan yang jauh lebih sedikit, dan kepekatannya meningkat.</p>
      <p><b>Rajah</b> (nombor hipotesis). Setiap kubus ialah sepersepuluh isi padu kubus di bawahnya, tetapi mengandungi jumlah toksin yang sama (merah), maka kepekatan berganda ${M.FACTOR} kali pada setiap aras:</p>
      <table class="data">
        <tr><th>aras</th><th>toksin (ppm)</th></tr>
        ${M.CHAIN.map((v, i) => `<tr><td>${v.name}</td><td>${ppm(i)}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`${ppm(0)} \times ${M.FACTOR}^{3} = ${ppm(3)}\ \text{ppm}`)}</div>
      <p><b>Data sebenar.</b> Di muara Long Island pada 1960-an, DDT kira-kira ${M.WOODWELL.water} ppm dalam air dan ${M.WOODWELL.plankton} ppm dalam plankton, dan mencapai berpuluh ppm dalam burung pemakan ikan seperti kormoran dan merganser.</p>
      <p><b>Kesan.</b> DDT menjadikan kulit telur helang botak, osprey, falkon peregrin dan pelikan perang begitu nipis sehingga pecah di bawah ibu bapa, dan populasi mereka merudum. Selepas A.S. mengharamkan DDT pada 1972 mereka pulih. Merkuri juga membesar secara biologi, maka ikan pemangsa besar yang hidup lama seperti ikan todak, yu dan tenggiri raja membawa paling banyak, dan wanita hamil dinasihatkan mengelakkannya.</p>`,
    cam: { target: [ST.biomag + 1.4, 0, 0], az: 16, el: 12, dist: 44 }, lit: 'eaten', look: {}, scene: 'biomag',
    fig: "Piramid biopembesaran",
  },
  {
    kicker: '8.9', title: "Pelupusan sisa pepejal", sub: "tapak pelupusan, insinerator, dan apa yang bocor daripadanya",
    body: `
      <p class="lede">Sisa pepejal perbandaran (MSW) ialah sampah dari rumah, sekolah dan perniagaan: kertas, makanan, potongan halaman, plastik, logam, kaca. Pada 2018 A.S. menjana ${M.MSW_TOTAL} juta tan, kira-kira ${F(M.LB_PER_DAY)} paun seorang sehari, dan ${pct(mst("Ditimbus di tapak pelupusan") / M.MSW_TOTAL)} daripadanya pergi ke tapak pelupusan.</p>
      <p><b>Tapak pelupusan sanitari</b> (rajah) dibina untuk menjauhkan sisanya daripada air dan udara:</p>
      <ul>
        <li><b>pelapik</b> dasar daripada tanah liat dipadatkan dan helaian plastik, supaya cecair tidak dapat sampai ke air bawah tanah;</li>
        <li><b>sistem pengumpulan leachate</b> daripada paip dalam kerikil. <b>Leachate</b> ialah hujan dan cecair yang meresap melalui sisa dan mengambil bahan cemarnya. Ia dipam keluar dan dirawat;</li>
        <li><b>sel</b> sisa yang dipadatkan, ditutup dengan tanah setiap hari terhadap bau, perosak dan sampah yang berterbangan;</li>
        <li><b>telaga gas</b> yang mengumpul <b>metana</b>, yang dihasilkan oleh bakteria yang menguraikan sisa tanpa oksigen. Metana ialah gas rumah hijau yang kuat dan boleh meletup; apabila ditangkap, ia dibakar atau digunakan untuk menjana elektrik;</li>
        <li><b>penutup</b> tanah liat dan tanah apabila tapak pelupusan penuh.</li>
      </ul>
      <p><b>Masalah.</b> Pelapik boleh bocor dan membenarkan leachate masuk ke air bawah tanah. Sisa yang tertimbus terurai sangat perlahan kerana kering dan kekurangan oksigen: akhbar yang digali daripada tapak pelupusan lama masih boleh dibaca. Tapak pelupusan sering diletakkan berhampiran komuniti berpendapatan rendah.</p>
      <p><b>Pembakaran sisa</b> membakar sisa, mengurangkan isi padunya kira-kira 80 hingga 90 peratus dan menghasilkan haba yang boleh menjana elektrik. Ia membebaskan bahan cemar udara dan meninggalkan abu toksik yang sendirinya mesti dilupuskan di tapak pelupusan.</p>
      <p><b>Sisa elektronik</b> (telefon dan komputer lama) mengandungi plumbum, kadmium dan merkuri, yang boleh larut lesap di tapak pelupusan. Plastik yang sampai ke laut berkumpul dalam pusaran lautan seperti Great Pacific Garbage Patch.</p>`,
    cam: { target: [ST.landfill, -1.6, 0], az: 8, el: 10, dist: 38 }, lit: 'methane', look: {}, scene: 'landfill',
    fig: "Tapak pelupusan sanitari dalam keratan",
  },
  {
    kicker: '8.10', title: "Kaedah pengurangan sisa", sub: "kurangkan, guna semula, kitar semula, kompos",
    body: `
      <p class="lede">Sisa terbaik ialah sisa yang tidak pernah dibuat. Urutan keutamaan ialah <b>kurangkan</b>, kemudian <b>guna semula</b>, kemudian <b>kitar semula</b>.</p>
      <p><b>Kurangkan</b> bermakna menggunakan kurang: kurang pembungkusan, produk yang tahan lebih lama, membeli hanya apa yang perlu. <b>Guna semula</b> bermakna menggunakan sesuatu semula seadanya, seperti botol boleh diisi semula. Kedua-duanya menjimatkan tenaga dan bahan untuk membuat sesuatu yang baharu.</p>
      <p><b>Kitar semula</b> menukar sisa menjadi bahan mentah untuk produk baharu. Ia menjimatkan sumber dan tenaga: aluminium kitar semula menggunakan kira-kira ${pct(M.ALUMINUM_SAVED)} kurang tenaga daripada aluminium yang dibuat daripada bijih. Tetapi mengumpul, mengasingkan dan memproses semula juga menggunakan tenaga, bahan kitar semula sering berkualiti lebih rendah, dan kitar semula hanya berfungsi di tempat ada pasaran untuk bahan itu.</p>
      <p><b>Pengkomposan</b> membenarkan mikrob menguraikan sisa makanan dan halaman dengan oksigen, menjadi bahan pembaik tanah dan bukannya metana tapak pelupusan. Sisa makanan dan halaman bersama-sama kira-kira sepertiga MSW A.S.</p>
      <p><b>Sisa elektronik</b> boleh dibongkar untuk memulihkan emas, kuprum dan logam lain serta mengelakkan logam berat daripada tapak pelupusan.</p>
      <p><b>Rajah.</b> Ke mana MSW A.S. pergi pada 2018 (juta tan):</p>
      <table class="data">
        ${M.MSW.map(([n, t]) => `<tr><td>${n}</td><td>${t}</td><td>${F(100 * t / M.MSW_TOTAL)}%</td></tr>`).join('')}
        <tr><th>jumlah</th><th>${M.MSW_TOTAL}</th><th>100%</th></tr>
      </table>
      <p><b>Mitigasi tapak pelupusan.</b> Metana daripada tapak pelupusan boleh ditangkap dan dibakar untuk elektrik, dan tapak pelupusan yang ditutup, setelah ditudung, boleh menjadi taman dan padang golf.</p>`,
    cam: { target: [ST.msw - 0.3, -0.3, 0], az: -6, el: 4, dist: 30 }, lit: 'landfillbar', look: {}, scene: 'msw',
    fig: "Ke mana sisa A.S. pergi pada 2018",
  },
  {
    kicker: '8.11', title: "Rawatan kumbahan", sub: "primer, sekunder, tertier",
    body: `
      <p class="lede">Rawatan kumbahan menyingkirkan pepejal, bahan organik, nutrien dan patogen daripada air buangan sebelum dikembalikan ke sungai, tasik atau laut.</p>
      <ol>
        <li><b>Rawatan primer</b> bersifat fizikal. Tapis menangkap objek besar; kemudian air berada dalam tangki tempat pepejal tenggelam sebagai <b>enapcemar</b> dan gris terapung keluar.</li>
        <li><b>Rawatan sekunder</b> bersifat biologi. Udara dipam melalui air, dan bakteria aerob memakan bahan organik terlarut. Bakteria kemudian mendap dalam tangki kedua.</li>
        <li><b>Rawatan tertier</b> menggunakan proses ekologi atau kimia, seperti tanah lembap buatan atau bahan kimia, untuk menyingkirkan yang tinggal, terutamanya nitrogen dan fosforus, yang akan menyebabkan eutrofikasi.</li>
        <li><b>Penyahjangkitan</b> dengan klorin, cahaya ultraungu atau ozon membunuh patogen sebelum air dilepaskan.</li>
      </ol>
      <p><b>Rajah</b> mengikuti BOD (8.2) air melalui loji tipikal: ${M.RAW_BOD} mg/L mentah, ${st('primary')} mg/L selepas pemendapan primer, dan ${st('secondary')} mg/L selepas rawatan sekunder. Penyingkirannya ialah</p>
      <div class="eq">${tex(String.raw`\frac{${M.RAW_BOD} - ${st('secondary')}}{${M.RAW_BOD}} \times 100 = ${Math.round(100 * (M.RAW_BOD - st('secondary')) / M.RAW_BOD)}\%`)}</div>
      <p>Loji A.S. mesti mencapai sekurang-kurangnya rawatan sekunder: purata bulanan BOD tidak lebih daripada ${M.SEC_STD.bod} mg/L, dan sekurang-kurangnya ${pct(M.SEC_STD.removal)} penyingkiran.</p>
      <p><b>Enapcemar</b> dicernakan oleh bakteria, yang menghasilkan metana yang boleh menjadi bahan api loji. Ia kemudian dilupuskan di tapak pelupusan, dibakar, atau ditabur di ladang sebagai baja jika cukup bersih. <b>Masalah:</b> semasa hujan lebat, bandar lama yang pembetungnya juga membawa air ribut melimpah dan menghantar kumbahan mentah ke sungai. Rawatan tidak menyingkirkan semua ubat dan bahan kimia lain.</p>`,
    cam: { target: [ST.sewage + 0.8, 0, 0], az: 0, el: 26, dist: 58 }, lit: 'organic', look: {}, scene: 'sewage',
    fig: "Sebuah loji rawatan kumbahan",
  },
  {
    kicker: '8.12', title: "Dos maut 50% (LD50)", sub: "dos yang membunuh separuh",
    body: `
      <p class="lede">LD50 ialah dos bahan kimia yang membunuh 50% populasi ujian. Ia ukuran piawai ketoksikan akut sesuatu bahan.</p>
      <p>Ia diberikan per kilogram jisim badan, biasanya dalam miligram per kilogram (mg/kg), supaya boleh dibandingkan antara haiwan bersaiz berbeza. <b>Semakin rendah LD50, semakin toksik</b> bahan kimia itu: kurang daripadanya membunuh.</p>
      <p><b>Rajah</b> (racun perosak hipotesis). Lima kumpulan ${T.n} tikus diberi dos dari ${T.doses[0]} hingga ${k(T.doses[T.doses.length - 1])} mg/kg, dan kematian dikira selepas 14 hari:</p>
      <table class="data">
        <tr><th>dos (mg/kg)</th>${T.doses.map(d => `<td>${k(d)}</td>`).join('')}</tr>
        <tr><th>kematian</th>${T.deaths.map(d => `<td>${d}</td>`).join('')}</tr>
        <tr><th>% mati</th>${T.deaths.map(d => `<td>${Math.round(100 * d / T.n)}</td>`).join('')}</tr>
      </table>
      <p>Separuh tikus mati pada ${M.LD50_TEST} mg/kg: LD50.</p>
      <p><b>Beberapa LD50 oral pada tikus:</b></p>
      <table class="data">
        ${M.LD50S.map(([n, v]) => `<tr><td>${n}</td><td>${k(v)} mg/kg</td></tr>`).join('')}
      </table>
      <p><b>Penskalaan.</b> Bagi haiwan 70 kg dengan kepekaan yang sama, LD50 kafein ialah</p>
      <div class="eq">${tex(String.raw`${M.LD50S[2][1]}\ \tfrac{\text{mg}}{\text{kg}} \times 70\ \text{kg} = ${k(M.LD50S[2][1] * 70)}\ \text{mg} \approx ${F(M.LD50S[2][1] * 70 / 1000)}\ \text{g}`)}</div>
      <p>Menerapkan keputusan haiwan kepada manusia tidak pasti, kerana spesies berbeza dalam cara menyerap dan menguraikan bahan kimia. Etika melarang ujian sedemikian pada manusia, maka ahli toksikologi bergantung pada ujian haiwan, kultur sel dan data daripada pendedahan tidak sengaja.</p>`,
    cam: { target: [ST.ld50 + 0.8, -0.7, 0.4], az: -4, el: 16, dist: 33 }, lit: 'deaths', look: {}, scene: 'ld50',
    fig: "Ujian LD50",
  },
  {
    kicker: '8.13', title: "Lengkung dos-respons", sub: "bagaimana kesan bertambah dengan dos",
    body: `
      <p class="lede">Lengkung dos-respons menerangkan kesan bahan kimia terhadap organisma, atau kadar kematian dalam populasi, apabila dos meningkat.</p>
      <p>Apabila diplot melawan logaritma dos, lengkung berbentuk S. Pada dos rendah tiada kesan dapat diukur; dos tempat kesan mula muncul ialah <b>ambang</b>. Respons kemudian meningkat curam dan mendatar apabila hampir semua bertindak balas.</p>
      <p><b>Membaca rajah</b> (ubat hipotesis):</p>
      <ul>
        <li><b>ED50</b> (dos berkesan 50%) ialah dos tempat separuh populasi menunjukkan kesan yang dimaksudkan: ${D.ED50} mg/kg (biru);</li>
        <li><b>LD50</b> ialah tempat separuh mati: ${D.LD50} mg/kg (merah);</li>
        <li>di bawah kira-kira ${Math.round(M.LETHAL_1)} mg/kg, kurang daripada 1% mati: ambang maut.</li>
      </ul>
      <p>Semakin lebar jurang antara dua lengkung itu, semakin selamat ubat itu. Satu ukuran ialah indeks terapeutik:</p>
      <div class="eq">${tex(String.raw`\frac{\text{LD}_{50}}{\text{ED}_{50}} = \frac{${D.LD50}}{${D.ED50}} = ${M.TI}`)}</div>
      <p>LD50 mengukur ketoksikan <b>akut</b>, daripada satu dos besar. Kesan <b>kronik</b>, daripada dos kecil dalam masa yang lama, seperti kanser atau kerosakan organ, memerlukan kajian lain.</p>
      <p>Data dos-respons juga menetapkan had selamat. Pengawal selia mencari dos tertinggi tanpa kesan yang diperhatikan pada haiwan dan membahaginya dengan faktor keselamatan, sering 100, untuk mengambil kira perbezaan antara spesies dan antara orang.</p>`,
    cam: { target: [ST.dose, -0.2, 0], az: -6, el: 4, dist: 30 }, lit: 'ldcurve', look: {}, scene: 'dose',
    fig: "Lengkung dos-respons",
  },
  {
    kicker: '8.14', title: "Pencemaran dan kesihatan manusia", sub: "pendedahan, sebab dan akibat",
    body: `
      <p class="lede">Sukar untuk menentukan sebab dan akibat antara sesuatu bahan cemar dengan masalah kesihatan manusia, kerana orang terdedah kepada banyak bahan kimia dan bahan cemar serentak.</p>
      <p><b>Mengapa sukar.</b> Kesan boleh muncul beberapa dekad selepas pendedahan. Diet, merokok, gen dan pendapatan juga menjejaskan kesihatan. Dua bahan kimia bersama boleh memudaratkan lebih daripada jumlah setiap satu secara sendirian (<b>sinergisme</b>). Dan eksperimen yang sengaja mendedahkan orang adalah tidak beretika, maka saintis bergantung pada <b>epidemiologi</b>: membandingkan kesihatan kumpulan yang lebih dan kurang terdedah.</p>
      <p><b>Laluan pendedahan</b> (rajah): disedut (merah), ditelan dalam air dan makanan (biru), dan diserap melalui kulit (kelabu).</p>
      <ul>
        <li><b>Disenteri</b>, jangkitan usus yang menyebabkan cirit-birit teruk, disebabkan oleh kumbahan tidak dirawat dalam sungai.</li>
        <li><b>Mesotelioma</b>, kanser pada lapisan peparu dan dada, disebabkan terutamanya oleh menyedut gentian <b>asbestos</b>, yang pernah digunakan dalam penebat dan bahan binaan.</li>
        <li><b>Ozon troposfera</b>, daripada asap kabus fotokimia, merengsakan saluran udara dan mengurangkan fungsi paru-paru, serta memburukkan asma.</li>
        <li><b>Plumbum</b> merosakkan sistem saraf, terutamanya pada kanak-kanak. Di Flint, Michigan, pertukaran sumber air pada 2014 menghakis paip plumbum lama.</li>
        <li><b>Merkuri</b> daripada sebuah loji kimia meracuni orang yang memakan ikan dari Teluk Minamata, Jepun, pada 1950-an.</li>
      </ul>`,
    cam: { target: [ST.health, -0.2, 0], az: 0, el: 6, dist: 23 }, lit: 'inhaled', look: {}, scene: 'health',
    fig: "Laluan pendedahan",
  },
  {
    kicker: '8.15', title: "Patogen dan penyakit berjangkit", sub: "punca hidup, dan bagaimana ia merebak",
    body: `
      <p class="lede">Patogen ialah organisma atau virus yang menyebabkan penyakit. Patogen menyesuaikan diri untuk mengambil kesempatan atas peluang baharu menjangkiti dan merebak dalam populasi manusia.</p>
      <p><b>Di mana ia merebak.</b> Patogen tertentu boleh wujud dalam banyak persekitaran, walau bagaimanapun rupa keadaan kebersihan. Kawasan miskin berpendapatan rendah sering tidak mempunyai pelupusan sisa yang selamat dan mempunyai air minuman tercemar, yang membantu penyakit berjangkit merebak. Apabila zon iklim jenis tropika yang hangat merebak ke utara dan selatan akibat perubahan iklim, penyakit yang dibawa oleh <b>vektor</b> seperti nyamuk merebak bersamanya.</p>
      <p><b>Rajah.</b> Malaria disebabkan oleh parasit, <i>Plasmodium</i>, yang dibawa dari orang ke orang oleh nyamuk <i>Anopheles</i>. Nyamuk yang menggigit orang yang dijangkiti mengambil parasit, dan menyebarkannya dengan gigitan seterusnya. Pada 2022 terdapat kira-kira ${Math.round(M.MALARIA.cases / 1e6)} juta kes dan ${k(M.MALARIA.deaths)} kematian, ${pct(M.MALARIA.africa)} kes di Afrika, kebanyakannya di sub-Sahara Afrika.</p>
      <table class="data">
        <tr><th>penyakit</th><th>punca</th><th>bagaimana ia merebak</th></tr>
        <tr><td>Wabak (Plague)</td><td>bakteria</td><td>gigitan kutu yang dijangkiti; sentuhan dengan cecair atau tisu yang dijangkiti</td></tr>
        <tr><td>Tuberkulosis</td><td>bakteria</td><td>dibatukkan ke udara; menyerang peparu</td></tr>
        <tr><td>Malaria</td><td>parasit</td><td>gigitan nyamuk yang dijangkiti</td></tr>
        <tr><td>Virus West Nile</td><td>virus</td><td>gigitan nyamuk yang dijangkiti</td></tr>
        <tr><td>SARS</td><td>virus</td><td>titisan bawaan udara yang disedut; sejenis radang paru-paru</td></tr>
        <tr><td>MERS</td><td>virus</td><td>daripada haiwan (unta) kepada manusia; pernafasan</td></tr>
        <tr><td>Zika</td><td>virus</td><td>gigitan nyamuk yang dijangkiti; juga hubungan seksual</td></tr>
        <tr><td>Taun (Cholera)</td><td>bakteria</td><td>air yang dicemari kumbahan</td></tr>
      </table>`,
    cam: { target: [ST.vector, -0.4, 0], az: 0, el: 8, dist: 25 }, lit: 'parasites', look: {}, scene: 'vector',
    fig: "Nyamuk pembawa malaria",
  },
];

const wv = s => M.waveAt(s.c);
const bn = s => M.boundNow(s.c);
export const PLATES = {
  // 8.1
  river: { text: "Sungai membawa apa sahaja yang masuk ke dalamnya ke hilir, maka pencemaran dari satu tempat menjejaskan setiap tempat di bawahnya.", facts: () => [] },
  banks: { text: "Tanah di kedua-dua belah: sebuah kilang di tebing seberang, ladang di tebing dekat.", facts: () => [] },
  factory: { text: "Sebuah kilang yang menggunakan air dalam prosesnya. Apa yang dilepaskannya keluar melalui satu paip.", facts: () => [] },
  pipe: { text: "Sumber titik: satu tempat yang dapat dikenal pasti tempat pencemaran masuk. Mudah disampel, dan di bawah Clean Water Act ia memerlukan permit yang mengehadkan apa yang boleh dilepaskan.", facts: () => [] },
  fields: { text: "Baja, baja kandang dan racun perosak ditabur di seluruh ladang. Tiada satu tempat tunggal yang membawanya ke sungai.", facts: () => [] },
  plume: { text: "Efluen dari paip, tersebar dan mencair semasa bergerak ke hilir.", facts: () => [] },
  runoff: { text: "Sumber bukan titik: hujan menghanyutkan bahan cemar dari kawasan luas, masuk ke sungai di sepanjang tebingnya.", facts: () => [] },
  // 8.2
  docurve: { text: "Oksigen terlarut di hilir saluran keluar. Ia melendut di tempat mikrob menggunakan oksigen lebih pantas daripada ia larut daripada udara, kemudian pulih.", facts: s => { const x = M.sagX(s.c); return [['distance', `${F(x, 0)} km`], ['DO', `${F(M.DO(x))} mg/L`], ['lowest', `${F(M.SAG_MIN)} mg/L pada ${Math.round(M.SAG_XC)} km`]]; } },
  bodcurve: { text: "Keperluan oksigen biokimia: oksigen yang akan digunakan mikrob untuk menguraikan bahan buangan. Ia paling tinggi di saluran keluar dan menurun apabila bahan buangan dihabiskan.", facts: s => { const x = M.sagX(s.c); return [['distance', `${F(x, 0)} km`], ['BOD', `${F(M.bod(x))} mg/L`]]; } },
  outfall: { text: "Saluran keluar kumbahan, sumber titik. Di hulu sungai bersih; di bawahnya BOD melonjak.", facts: () => [["BOD di hulu", `${S.Lup} mg/L`], ["BOD selepas bercampur", `${S.L0} mg/L`]] },
  fishline: { text: `${M.FISH_MIN} mg/L: di bawah kira-kira paras ini banyak ikan tertekan. Lendutan mengekalkan sungai di bawahnya sejauh berpuluh kilometer.`, facts: () => [["di bawah garisan", `${Math.round(M.SAG_LOW[0])}–${Math.round(M.SAG_LOW[1])} km`]] },
  // 8.3
  cell: { text: "Sel sasaran. Hanya sel yang mempunyai reseptor untuk sesuatu hormon yang bertindak balas kepadanya.", facts: s => [['receptors', `${M.ENDO.receptors}`], ["terikat sekarang", `${bn(s).hormone + bn(s).mimic}`]] },
  nucleus: { text: "Reseptor yang memegang hormonnya menghidupkan atau mematikan gen tertentu di sini.", facts: () => [] },
  receptors: { text: "Setiap reseptor sepadan dengan satu bentuk molekul. Peniru yang cukup serupa bentuknya dengan hormon juga sepadan.", facts: s => [["memegang hormon", `${bn(s).hormone}`], ["memegang peniru", `${bn(s).mimic}`]] },
  hormone: { text: "Hormon semula jadi, dihasilkan oleh badan dalam jumlah yang betul pada masa yang betul.", facts: () => [] },
  mimic: { text: "Pengganggu endokrin yang bertindak sebagai peniru: ia mengikat reseptor dan menghidupkan tindak balas apabila badan tidak memanggilnya.", facts: s => [["terikat sekarang", `${bn(s).mimic}`]] },
  signal: { text: "Tindak balas: gen dihidupkan. Hormon mengemudi pertumbuhan, perkembangan dan pembiakan, maka isyarat palsu pada masa yang salah boleh menyebabkan kecacatan lahir atau mengubah perkembangan jantina.", facts: () => [] },
  // 8.4
  shore: { text: "Rumah dan ladang di belakang pantai, dilindungi oleh bakau daripada ombak ribut dan hakisan.", facts: () => [] },
  sea: { text: "Air pantai cetek.", facts: () => [] },
  mangroves: { text: "Bakau: pokok bertoleransi garam. Selain melindungi pantai ia memerangkap sedimen, menapis bahan cemar, dan melindungi anak ikan.", facts: () => [["lebar hutan", `${M.WAVE.belt} m`]] },
  roots: { text: "Akar topang melengkung ke dalam lumpur. Kekusutannya menghalang air yang bergerak, mengambil tenaga daripada ombak.", facts: () => [] },
  wave: { text: `Ombak ribut. Dalam model ini ia kehilangan ketinggian secara berterusan dalam hutan, tiba pada ${pct(M.WAVE.keep)} ketinggiannya selepas ${M.WAVE.belt} m.`, facts: s => { const w = wv(s); return [["ke dalam hutan", w.d < 0 ? "masih di laut" : `${Math.round(Math.min(w.d, M.WAVE.belt))} m`], ['height', `${F(w.H, 2)} m`]]; } },
  // 8.5
  lake: { text: "Sebuah tasik: air permukaan yang disinari cahaya di atas, air dalam yang sejuk di bawah yang hanya mendapat oksigen melalui percampuran.", facts: s => [["oksigen dasar", `${F(M.bottomDO(M.eutroU(s.c)))} mg/L`]] },
  field: { text: "Tanah ladang yang dibaja. Hujan musim bunga menghanyutkan nitrat dan fosfat ke dalam tasik.", facts: () => [] },
  nutrients: { text: "Nitrat dan fosfat. Biasanya jarang terdapat dalam air, ia menghadkan berapa banyak alga boleh tumbuh; apabila ditambah, ia membenarkan alga berkembang pesat.", facts: () => [] },
  algae: { text: "Percambahan alga. Ia menghalang cahaya kepada tumbuhan di bawah dan, apabila mati, menyuburkan pengurai yang menghabiskan oksigen.", facts: s => [['bloom', pct(M.bloom(M.eutroU(s.c)))]] },
  decay: { text: "Alga mati tenggelam. Bakteria yang menguraikannya menggunakan oksigen dalam respirasi aerob, lebih pantas daripada yang dapat digantikan percampuran dalam air dalam.", facts: () => [] },
  oxygen: { text: `Oksigen terlarut. Di bawah ${M.EUTRO.hypoxic} mg/L air menjadi hipoksia dan kebanyakan haiwan tidak dapat hidup di dalamnya.`, facts: s => [["air dasar", `${F(M.bottomDO(M.eutroU(s.c)))} mg/L`]] },
  fishes: { text: "Ikan bergerak naik keluar dari air hipoksia jika boleh; yang terperangkap mati, menyebabkan kematian ikan secara besar-besaran.", facts: () => [] },
  // 8.6
  sat: { text: "Paling banyak oksigen yang boleh dipegang air tawar pada aras laut, melawan suhu. Air yang lebih hangat memegang kurang.", facts: () => M.DO_TABLE.filter((_, i) => i % 2 === 0).map(([t, d]) => [`${t} °C`, `${F(d)} mg/L`]) },
  warm: { text: "Air sungai, dihangatkan oleh air penyejuk loji kuasa.", facts: s => { const t = M.thermT(s.c); return [['temperature', `${F(t)} °C`], ["boleh memegang", `${F(M.doSat(t))} mg/L`]]; } },
  thermo: { text: "Pemanasan juga mempercepat metabolisme ikan, maka mereka memerlukan lebih banyak oksigen tepat ketika air memegang kurang.", facts: s => [['temperature', `${F(M.thermT(s.c))} °C`]] },
  // 8.7
  earth: { text: "Permukaan Bumi dari tropika yang hangat hingga Artik yang sejuk.", facts: () => [] },
  ice: { text: "Artik: terlalu sejuk untuk bahan kimia menyejat semula, maka ia kekal dan memasuki web makanan.", facts: () => [] },
  wind: { text: "Angin membawa bahan kimia yang menyejat jauh dari tempat ia digunakan.", facts: () => [] },
  popmol: { text: "Bahan cemar organik berterusan. Ia menentang penguraian, larut dalam lemak, dan mengembara melalui angin dan air.", facts: () => [["Konvensyen Stockholm", `${M.STOCKHOLM.signed}`]] },
  // 8.8
  toxin: { text: "Toksin: berterusan dan larut lemak, maka ia disimpan dan bukannya dikumuh, dan dibawa ke atas bersama makanan.", facts: () => [["faktor per aras", `× ${M.FACTOR}`]] },
  ...Object.fromEntries(M.CHAIN.map((v, i) => [`lv_${v.key}`, { text: `${v.name}: ${i ? `sepersepuluh biojisim aras di bawahnya, mengandungi toksin daripada semua yang dimakannya.` : "pengeluar, mengambil toksin daripada air."}`, facts: () => [['toxin', `${ppm(i)} ppm`], ["× pengeluar", `${M.FACTOR ** i}`]] }])),
  eaten: { text: "Setiap aras memakan aras di bawahnya. Kira-kira 90% tenaga makanan hilang sebagai haba, tetapi hampir semua toksin disimpan.", facts: () => [] },
  // 8.9
  groundwater: { text: "Akuifer di bawah tapak pelupusan. Menjauhkan leachate daripadanya ialah tugas pelapik.", facts: () => [] },
  clayliner: { text: "Tanah liat dipadatkan: air melaluinya dengan sangat perlahan.", facts: () => [] },
  plastic: { text: "Pelapik plastik di atas tanah liat. Bersama-sama ia membentuk halangan; jika koyak, leachate boleh sampai ke air bawah tanah.", facts: () => [] },
  leachpipes: { text: "Paip berlubang dalam kerikil mengumpul leachate dari dasar tapak pelupusan, untuk dipam keluar dan dirawat.", facts: () => [] },
  cells: { text: "Sisa ditabur, dipadatkan dan ditutup dengan tanah setiap hari, dalam sel.", facts: () => [["dilupuskan di tapak pelupusan, AS 2018", `${mst("Ditimbus di tapak pelupusan")} juta tan`]] },
  cap: { text: "Apabila tapak pelupusan penuh, penutup tanah liat, pelapik dan tanah menghalang hujan masuk, dan rumput ditanam di atasnya.", facts: () => [] },
  wells: { text: "Telaga gas menyedut gas tapak pelupusan, kira-kira separuh metana, untuk dibakar atau digunakan menjana elektrik.", facts: () => [] },
  methane: { text: "Metana, daripada bakteria yang menguraikan sisa tanpa oksigen. Gas rumah hijau, dan mudah meletup.", facts: () => [] },
  leachate: { text: "Larut resapan: hujan dan cecair yang menitis melalui sisa dan mengambil bahan cemar sepanjang jalan.", facts: () => [] },
  // 8.10
  landfillbar: { text: "Dilupuskan di tapak pelupusan: separuh daripada semua sisa pepejal perbandaran AS pada 2018.", facts: () => [['tons', `${mst("Ditimbus di tapak pelupusan")} million`], ['share', `${F(100 * mst("Ditimbus di tapak pelupusan") / M.MSW_TOTAL)}%`]] },
  divertbars: { text: "Dikekalkan di luar tapak pelupusan: dikitar semula, dibakar dengan pemulihan tenaga, dikompos, atau diuruskan dengan cara lain seperti diberi makan kepada haiwan.", facts: () => M.MSW.slice(1).map(([n, t]) => [n.toLowerCase(), `${t} juta tan`]) },
  // 8.11
  sewer: { text: "Kumbahan mentah daripada rumah dan perniagaan: air yang membawa najis manusia, makanan, sabun dan kersik.", facts: () => [['BOD', `${M.RAW_BOD} mg/L`]] },
  screen: { text: "Penapis bar menangkap kain buruk, plastik dan ranting. Kersik termendap seterusnya.", facts: () => [] },
  primary: { text: "Rawatan primer: air yang perlahan membenarkan pepejal tenggelam sebagai enapcemar dan gris terapung pergi.", facts: () => [["BOD selepas", `${st('primary')} mg/L`]] },
  aeration: { text: "Rawatan sekunder: udara yang digelembungkan melalui air memberi makan bakteria aerob, yang memakan bahan organik terlarut.", facts: () => [["BOD selepas", `${st('aeration')} mg/L`]] },
  secondary: { text: "Bakteria termendap sebagai enapcemar; sebahagian kembali ke tangki pengudaraan untuk mengekalkan bekalannya.", facts: () => [["BOD selepas", `${st('secondary')} mg/L`]] },
  disinfect: { text: "Rawatan tertier membuang nitrogen dan fosforus; klorin, cahaya UV atau ozon kemudian membunuh patogen.", facts: () => [] },
  effluent: { text: "Air terawat kembali ke sungai.", facts: () => [["BOD disingkirkan", pct((M.RAW_BOD - st('secondary')) / M.RAW_BOD)]] },
  organic: { text: "Bahan organik dalam air, dilukis mengikut BOD-nya: ia mengecil sedikit semasa pemendapan, kemudian kebanyakannya dimakan oleh bakteria.", facts: () => M.STAGES.slice(0, 4).map(s => [s.name.toLowerCase(), `${s.bod} mg/L`]) },
  solids: { text: "Pepejal termendap sebagai enapcemar, yang dihadam, kemudian dilupuskan di tapak pelupusan, dibakar atau ditabur di ladang.", facts: () => [] },
  air: { text: "Udara dipam masuk: oksigen untuk bakteria aerob.", facts: () => [] },
  // 8.12
  rats: { text: `Lima kumpulan ${T.n} ekor tikus, satu dos setiap kumpulan.`, facts: () => [['groups', `${T.doses.length}`], ["tikus setiap kumpulan", `${T.n}`]] },
  deaths: { text: "Kematian dalam setiap kumpulan, dikira selepas 14 hari.", facts: s => { const u = M.testU(s.c); return T.doses.map((d, i) => [`${k(d)} mg/kg`, `${M.deadNow(T.deaths[i], u)} of ${T.n}`]); } },
  points: { text: "Peratus mati dalam setiap kumpulan.", facts: () => T.doses.map((d, i) => [`${k(d)} mg/kg`, `${Math.round(100 * T.deaths[i] / T.n)}%`]) },
  fit: { text: "Lengkung berbentuk S yang licin dipadankan melalui titik-titik itu. Terhadap log dos ia simetri tentang LD50.", facts: () => [] },
  ldmark: { text: "Baca melintang dari 50% ke lengkung dan ke bawah ke dos: LD50.", facts: () => [['LD50', `${M.LD50_TEST} mg/kg`]] },
  // 8.13
  edcurve: { text: "Bahagian populasi yang menunjukkan kesan yang dimaksudkan, terhadap dos.", facts: s => { const d = 10 ** M.doseLog(s.c); return [['dose', `${+d.toPrecision(2)} mg/kg`], ['responding', pct(M.resp(d, D.ED50))]]; } },
  ldcurve: { text: "Bahagian populasi yang terbunuh, terhadap dos.", facts: s => { const d = 10 ** M.doseLog(s.c); return [['dose', `${+d.toPrecision(2)} mg/kg`], ['dead', pct(M.resp(d, D.LD50))]]; } },
  threshold: { text: "Ambang maut: di bawah dos ini, kematian terlalu sedikit untuk diukur.", facts: () => [['dose', `${Math.round(M.LETHAL_1)} mg/kg`]] },
  // 8.14
  body: { text: "Seseorang yang terdedah kepada banyak bahan sekali gus, itulah sebabnya punca tunggal sukar dibuktikan.", facts: () => [] },
  lungs: { text: "Zarah halus, ozon dan gentian asbestos sampai jauh ke dalam paru-paru.", facts: () => [] },
  gut: { text: "Air dan makanan yang ditelan membawa patogen, plumbum dan merkuri ke dalam badan.", facts: () => [] },
  inhaled: { text: "Disedut: zarah terampai, ozon troposfera, gentian asbestos, radon.", facts: () => [] },
  swallowed: { text: "Ditelan: patogen dalam air yang tercemar kumbahan (disentri, taun), plumbum daripada paip lama, merkuri dalam ikan.", facts: () => [] },
  dermal: { text: "Diserap melalui kulit: sesetengah pelarut dan racun perosak.", facts: () => [] },
  // 8.15
  personA: { text: "Orang A. Apabila dijangkiti, parasit membiak dalam darah.", facts: s => [['infected', M.infection(M.vecU(s.c)).a > 0.5 ? 'yes' : 'no']] },
  personB: { text: "Orang B, dijangkiti oleh gigitan nyamuk yang seterusnya.", facts: s => [['infected', M.infection(M.vecU(s.c)).b > 0.5 ? 'yes' : 'no']] },
  parasites: { text: "Plasmodium, parasit malaria. Ia memerlukan kedua-dua perumah: ia berkembang dalam nyamuk dan membiak dalam darah manusia.", facts: () => [["kes, 2022", `${Math.round(M.MALARIA.cases / 1e6)} million`], ["kematian, 2022", k(M.MALARIA.deaths)]] },
  mosquito: { text: "Nyamuk Anopheles: vektor. Iklim yang lebih panas membolehkan nyamuk sebegini hidup lebih jauh dari khatulistiwa dan pada altitud yang lebih tinggi.", facts: () => [] },
};
