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
    kicker: "Bab 10", title: "Sistem dan kemampanan", sub: "perspektif, sistem dan had satu planet",
    body: `
      <p class="lede">Sains alam sekitar mengkaji bagaimana manusia dan alam bertindak antara satu sama lain. Bab ini menetapkan tiga idea yang menjadi asas seluruh kursus: perspektif, sistem dan kelestarian.</p>
      <p><b>Perspektif</b> (1.1): orang menilai hutan, sungai atau dasar yang sama dengan cara berbeza, kerana mereka mempunyai sistem nilai alam sekitar yang berbeza.</p>
      <p><b>Sistem</b> (1.2): tasik, ladang atau seluruh Bumi boleh dikaji sebagai simpanan yang disambung oleh aliran, dikekalkan stabil atau ditolak menjauh oleh suap balik, dan kadangkala dicondongkan ke keadaan baharu.</p>
      <p><b>Kelestarian</b> (1.3): menggunakan modal semula jadi tidak lebih pantas daripada pembaharuannya, merentasi keperluan alam sekitar, sosial dan ekonomi, dan diukur dengan jejak, sempadan planet dan donat dalam rajah: gelang antara apa yang manusia perlukan dan apa yang boleh ditanggung oleh planet.</p>
      <p>Bab ini ditulis untuk IB Environmental Systems and Societies (topik 1, asas).</p>`,
    cam: { target: [ST.doughnut, 4.4, 0], az: 0, el: 6, dist: 34 }, lit: 'overshoot', look: {}, scene: 'doughnut',
    fig: "Donat",
  },
  {
    kicker: "1.1 · IB ESS", title: "Perspektif", sub: "sistem nilai alam sekitar",
    body: `
      <p class="lede"><b>Perspektif</b> ialah cara seseorang melihat sesuatu isu. Di bawahnya ialah <b>pandangan dunia</b>, dan dalam persoalan alam sekitar ialah <b>sistem nilai alam sekitar</b> (EVS): set kepercayaan dan nilai yang membentuk cara seseorang atau masyarakat melayan alam sekitar.</p>
      <p>EVS berkelakuan seperti sistem itu sendiri. <b>Input</b>nya ialah pendidikan, budaya, agama, media, keluarga, keadaan ekonomi dan politik serta pengalaman peribadi; <b>output</b>nya ialah keputusan, tindakan dan pendapat. EVS boleh berubah sepanjang hayat, dan seluruh masyarakat beralih (seperti yang dilakukan oleh banyak masyarakat selepas tumpahan minyak, jerebu asap dan kebimbangan racun perosak pada 1960-an dan 1970-an).</p>
      <p><b>Spektrum</b> dalam rajah bermula daripada <b>ekosentrik</b> kepada <b>teknosentrik</b>:</p>
      <ul>
      <li><b>Ekosentrik:</b> alam diutamakan; ia mempunyai nilai tersendiri. ${M.EVS[0].name} berpendapat bahawa ${M.EVS[0].view}. ${M.EVS[1].name} menyokong ${M.EVS[1].view}.</li>
      <li><b>Antroposentrik:</b> manusia di pusat, tetapi memerlukan alam: ${M.EVS[2].name.toLowerCase()} percaya ${M.EVS[2].view}.</li>
      <li><b>Teknosentrik:</b> teknologi dan pertumbuhan akan menyelesaikan masalah. ${M.EVS[3].name} berpendapat ${M.EVS[3].view}.</li>
      </ul>
      <p>Sedikit orang berada pada satu titik bagi setiap isu. Orang yang sama boleh ekosentrik tentang hutan setempat dan teknosentrik tentang tenaga. Sistem nilai Orang Asal, dan idea agama tentang pengurusan amanah, selalunya menggabungkan nilai rohani, sosial dan ekologi dalam satu pandangan.</p>`,
    cam: { target: [ST.evs, 1.6, 0], az: 0, el: 10, dist: 52 }, lit: 'pointer', look: {}, scene: 'evs',
    fig: "Spektrum sistem nilai alam sekitar",
  },
  {
    kicker: "1.2 · IB ESS", title: "Sistem", sub: "terbuka, tertutup dan terpencil",
    body: `
      <p class="lede"><b>Sistem</b> ialah set bahagian yang berinteraksi yang bersama-sama membentuk satu keseluruhan: simpanan jirim dan tenaga yang disambung oleh aliran. <b>Pemikiran sistem</b> melihat cara bahagian bekerja bersama, dan bukan setiap bahagian sahaja.</p>
      <p>Setiap sistem mempunyai <b>sempadan</b>, dipilih oleh sesiapa yang mengkajinya. Apa yang melintasinya menentukan jenisnya:</p>
      <ul>
      <li><b>${M.KINDS[0].name}:</b> tenaga dan jirim kedua-duanya melintasi. Hampir setiap ekosistem adalah terbuka: ${M.KINDS[0].eg}. Cahaya matahari masuk; air, nutrien dan haiwan datang dan pergi.</li>
      <li><b>${M.KINDS[1].name}:</b> tenaga melintasi tetapi jirim tidak, jadi jirim mesti berkitar di dalam. ${M.KINDS[1].eg[0].toUpperCase() + M.KINDS[1].eg.slice(1)}: cahaya matahari masuk, haba keluar, tetapi hampir tiada jirim diperoleh atau hilang (beberapa meteorit, sedikit gas terlepas ke angkasa).</li>
      <li><b>${M.KINDS[2].name}:</b> kedua-duanya tidak melintasi. ${M.KINDS[2].eg[0].toUpperCase() + M.KINDS[2].eg.slice(1)}.</li>
      </ul>
      <p>Sistem berada di dalam sistem: kolam di dalam hutan di dalam bioma di dalam biosfera. <b>Skala</b> yang dipilih (daun, padang, planet) bergantung pada soalan yang ditanya.</p>
      <p>Dalam rajah, tenaga berwarna merah dan jirim biru. Dalam kotak tertutup, jirim berpusing-pusing; dalam kotak terpencil, tenaga juga berbuat demikian.</p>`,
    cam: { target: [ST.kinds, 2.2, 0], az: 0, el: 12, dist: 52 }, lit: 'closed', look: {}, scene: 'kinds',
    fig: "Sistem terbuka, tertutup dan terpencil",
  },
  {
    kicker: "1.2 · IB ESS", title: "Simpanan dan aliran", sub: "pemindahan dan transformasi",
    body: `
      <p class="lede">Rajah sistem melukis <b>simpanan</b> (stok) sebagai kotak dan <b>aliran</b> sebagai anak panah, dilabel sebagai input dan output, dengan lebar anak panah berkadar dengan saiznya jika data membenarkan.</p>
      <p>Aliran terdiri daripada dua jenis:</p>
      <ul>
      <li><b>Pemindahan</b> menggerakkan jirim atau tenaga ke tempat baharu tanpa mengubahnya: sungai membawa air, herbivor memakan tumbuhan (jirim bergerak ke atas rantai).</li>
      <li><b>Transformasi</b> mengubah keadaan atau bentuknya: penyejatan (cecair kepada gas), fotosintesis (tenaga cahaya kepada tenaga kimia), penguraian.</li>
      </ul>
      <p><b>Rajah</b> (tasik hipotetik, ribu m³ sehari). Masuk: sungai ${L.river}, hujan ${L.rain} secara purata. Keluar: sungai saluran keluar ${L.outflow}, penyejatan ${L.evap}. Input ${L.inputs} = output ${L.outputs}, jadi sepanjang tahun simpanan kekal stabil kira-kira ${k(L.V)}: <b>keseimbangan keadaan mantap</b>. Hujan naik dan turun sepanjang tahun, dan stok berayun ${k(L.swing)} di kedua-dua sisi minnya, kemudian kembali.</p>
      <div class="eq">${tex(String.raw`\text{change in storage} = \text{inputs} - \text{outputs}`)}</div>
      <p><b>Bulan kering.</b> Jika hujan jatuh kepada ${D.rain} selama ${D.days} hari, aliran bersih ialah ${L.river} + ${D.rain} − ${L.outputs} = ${f(D.net, 0)} sehari, dan tasik kehilangan ${k(-D.change)} ribu m³.</p>
      <p><b>Masa kediaman</b> ialah berapa lama, secara purata, jirim kekal dalam simpanan: ${k(L.V)} ÷ ${L.outputs} = ${f(L.residence, 0)} hari bagi air tasik ini.</p>`,
    cam: { target: [ST.flows, 3.4, 0], az: 10, el: 10, dist: 34 }, lit: 'evap', look: {}, scene: 'flows',
    fig: "Belanjawan air sebuah tasik",
  },
  {
    kicker: "1.2 · IB ESS", title: "Maklum balas", sub: "negatif dan positif",
    body: `
      <p class="lede"><b>Suap balik</b> ialah apabila perubahan dalam sistem mencetuskan kesan yang kembali berpusing dan bertindak ke atas perubahan itu sendiri.</p>
      <p><b>Suap balik negatif</b> menentang perubahan dan mengembalikan sistem ke arah asalnya: ia <b>menstabilkan</b>. Pasangan pemangsa–mangsa: lebih banyak arnab memberi makan lebih banyak lynx, yang memakan lebih banyak arnab, jadi arnab jatuh semula. Suhu badan, dikekalkan oleh berpeluh dan menggigil, ialah satu lagi.</p>
      <p><b>Suap balik positif</b> menguatkan perubahan dan menolak sistem lebih jauh: ia <b>menyahstabilkan</b>. Pemanasan mencairkan ais laut; air terbuka yang gelap menyerap lebih banyak cahaya matahari daripada ais; itu memanaskan air lebih lanjut dan mencairkan lebih banyak ais. Pencairan permafrost yang melepaskan metana ialah satu lagi.</p>
      <p><b>Rajah, dalam angka.</b> Perubahan ${Lo.d0} berpusing dalam gelung ${Lo.n} kali. Apabila setiap laluan mengembalikan ${Lo.neg} kali perubahan (suap balik negatif), ia mengecil: ${ser(Lo.neg)}. Apabila setiap laluan mengembalikan ${Lo.pos} kali perubahan (suap balik positif), ia membesar: ${ser(Lo.pos)}.</p>
      <p>Bola dalam mangkuk bergolek kembali ke dasar: stabil. Bola di puncak bukit, apabila ditolak, bergolek menjauh semakin pantas: tidak stabil. Sistem sebenar biasanya mempunyai kedua-dua jenis gelung, dan imbangannya menentukan apa yang berlaku.</p>`,
    cam: { target: [ST.feedback, 2.0, 0], az: 0, el: 10, dist: 38 }, lit: 'hill', look: {}, scene: 'feedback',
    fig: "Suap balik negatif dan positif",
  },
  {
    kicker: "1.2 · IB ESS", title: "Keseimbangan dan titik tolak", sub: "keadaan stabil, dan peralihan antaranya",
    body: `
      <p class="lede"><b>Keseimbangan</b> ialah kecenderungan sistem untuk kekal seperti sedia ada. Sistem semula jadi berada dalam <b>keseimbangan keadaan mantap</b>: input dan output terus mengalir, dan sistem bergoyang di sekitar purata. <b>Keseimbangan statik</b>, tanpa apa-apa mengalir (batu di atas meja), jarang berlaku dalam alam.</p>
      <p>Keseimbangan <b>stabil</b> jika suap balik negatif mengembalikan sistem selepas gangguan, <b>tidak stabil</b> jika tidak. Sesetengah sistem mempunyai lebih daripada satu keadaan stabil.</p>
      <p><b>Titik genting</b> ialah ambang tempat perubahan kecil lanjut membalikkan sistem ke keadaan baharu, selalunya didorong oleh suap balik positif, dan selalunya sukar diterbalikkan.</p>
      <p><b>Rajah</b> (model, dalam unit sembarangan). Tasik cetek boleh jernih, dengan tumbuhan berakar memegang lumpur, atau keruh, tebal dengan alga. Landskap <i>V</i>(<i>x</i>) = <i>x</i><sup>4</sup>/4 − <i>x</i><sup>2</sup>/2 − <i>px</i> mempunyai lembah bagi setiap keadaan, dan beban nutrien <i>p</i> mencondongkannya. Apabila fosforus meningkat, lembah jernih menjadi cetek dan lenyap pada beban ${r0(P.up)}: tasik beralih menjadi keruh. Mengurangkan beban kembali ke tempat asalnya tidak mengembalikannya. Hanya di bawah ${r0(P.down)} lembah keruh lenyap dan tasik berbalik jernih. Ketinggalan itu ialah <b>histerisis</b>.</p>
      <p>Titik genting dalam sistem Bumi termasuk hutan hujan Amazon bertukar menjadi savana, terumbu karang mati, dan lapisan ais Greenland mencair melepasi pemulihan.</p>`,
    cam: { target: [ST.tip, 2.2, 0], az: 0, el: 8, dist: 34 }, lit: 'ball', look: {}, scene: 'tip',
    fig: "Sebuah tasik dengan dua keadaan stabil",
  },
  {
    kicker: "1.2 · IB ESS", title: "Model", sub: "versi ringkas bagi sistem",
    body: `
      <p class="lede"><b>Model</b> ialah versi sistem yang dipermudahkan, digunakan untuk memahaminya dan meramal bagaimana ia akan berubah. Model boleh jadi fizikal (tangki air), rajah (kotak dan anak panah), matematik (persamaan), atau simulasi komputer (model iklim).</p>
      <p><b>Rajah</b> (hipotetik). Rusa tiba di pulau tanpa pemangsa. <b>Model logistik</b> mengatakan ia membiak pada ${De.r} setahun apabila sedikit, melambat apabila menghampiri keupayaan daya tampung ${De.K}:</p>
      <div class="eq">${tex(String.raw`N(t) = \frac{${De.K}}{1 + ${(De.K - De.N0) / De.N0}\,e^{-${De.r}t}}`)}</div>
      <p>Bermula daripada ${De.N0}, ia meramal ${r0(De.t6)} rusa selepas 6 tahun dan mencapai separuh keupayaan daya tampung pada tahun ${f(De.half, 1)}. Bilangan tahunan (biru) bertaburan di sekitar lengkung: musim sejuk yang keras, bilangan yang terlepas.</p>
      <p><b>Kekuatan:</b> model menjadikan sistem rumit lebih mudah difahami, membolehkan kita menguji “bagaimana jika” tanpa mencederakan sistem sebenar, dan meramal masa depan. <b>Had:</b> ia meninggalkan perkara, bersandar pada andaian, dan hanya sebaik datanya; model berbeza boleh memberi jawapan berbeza, dan tiada satu pun ialah sistem itu sendiri. Model dinilai mengikut sejauh mana ia sepadan dengan pemerhatian, dan diperbaiki apabila tidak.</p>`,
    cam: { target: [ST.models - 1.4, 3.2, 0], az: 0, el: 6, dist: 40 }, lit: 'deermodel', look: {}, scene: 'models',
    fig: "Satu model dan datanya",
  },
  {
    kicker: "1.3 · IB ESS", title: "Kemampanan", sub: "modal semula jadi dan pendapatan semula jadi",
    body: `
      <p class="lede"><b>Kelestarian</b> ialah penggunaan sumber dengan cara yang membolehkannya diperbaharui, supaya sistem terus menghasilkannya. <b>Pembangunan lestari</b> memenuhi keperluan masa kini tanpa menjejaskan keupayaan generasi akan datang untuk memenuhi keperluan mereka sendiri (Laporan Brundtland, 1987).</p>
      <p><b>Modal semula jadi</b> ialah stok sumber semula jadi yang boleh menghasilkan barangan dan perkhidmatan: hutan, populasi ikan, tanah subur, akuifer. <b>Pendapatan semula jadi</b> ialah hasil yang diberikannya: kayu baharu tahun itu, ikan yang lahir, air yang diisi semula. Hidup secara lestari bermaksud hidup daripada pendapatan, tidak sekali-kali daripada modal.</p>
      <p><b>Rajah</b> (hipotetik). Hutan menyimpan ${k(Fo.S0)} m³ kayu dan tumbuh ${Fo.g * 100}% setahun: pendapatan semula jadi ${k(Fo.income)} m³. Menuai ${Fo.low} m³ setahun mengambil tepat pendapatan, dan stok kekal pada ${k(Fo.S0)}. Menuai ${Fo.high} m³ setahun memakan modal; pertumbuhan jatuh apabila stok mengecil, dan selepas ${Fo.years} tahun ${k(Fo.end)} m³ tinggal, tunggul merah.</p>
      <div class="eq">${tex(String.raw`S_{n+1} = 1.03\,S_n - h`)}</div>
      <p>Modal semula jadi juga memberi <b>perkhidmatan ekosistem</b> yang tidak dituai: kawalan banjir, pendebungaan, air bersih, pengawalaturan iklim. Sesetengah modal diperbaharui dengan cepat (tanaman), sesetengah perlahan (tanah), dan sesetengah tidak langsung dalam skala masa manusia (bahan api fosil, mineral).</p>`,
    cam: { target: [ST.capital, 0.8, 0], az: 0, el: 30, dist: 36 }, lit: 'over', look: {}, scene: 'capital',
    fig: "Modal semula jadi dan pendapatan semula jadi",
  },
  {
    kicker: "1.3 · IB ESS", title: "Tiga tonggak dan SDG", sub: "alam sekitar, sosial dan ekonomi",
    body: `
      <p class="lede">Kelestarian mempunyai tiga <b>tonggak</b>, dan ketiga-tiganya mesti berdiri:</p>
      <ul>
      ${M.PILLARS.map(([n, d]) => `<li><b>${n[0].toUpperCase() + n.slice(1)}:</b> ${d}.</li>`).join('')}
      </ul>
      <p>Projek yang menjana wang tetapi memusnahkan tanah lembap, atau melindungi hutan dengan mengusir orang yang tinggal di dalamnya, tidak lestari. Dalam rajah, apabila tonggak alam sekitar melemah, seluruh bumbung condong.</p>
      <p><b>Matlamat Pembangunan Lestari</b> (SDG) PBB ialah ${M.SDGS.length} matlamat dengan 169 sasaran, dipersetujui oleh setiap negara anggota pada 2015 untuk tahun 2030. Ia menyatukan tonggak: menamatkan kemiskinan dan kelaparan (matlamat 1 dan 2), kesihatan dan pendidikan, air bersih (6), tenaga bersih (7), bandar lestari (11), penggunaan yang bertanggungjawab (12), tindakan iklim (13), kehidupan di bawah air (14) dan di darat (15).</p>
      <p>Matlamat itu berguna untuk menetapkan sasaran bersama dan mengukur kemajuan. Pengkritik menyatakan bahawa sesetengahnya bercanggah (pertumbuhan, matlamat 8, berbanding tindakan iklim, matlamat 13), bahawa ia tidak mengikat, dan bahawa kemajuan menjelang 2025 jauh ketinggalan daripada jadual bagi kebanyakan sasaran.</p>`,
    cam: { target: [ST.pillars, 1.6, 0], az: 0, el: 10, dist: 30 }, lit: 'penv', look: {}, scene: 'pillars',
    fig: "Tiga tonggak dan tujuh belas matlamat",
  },
  {
    kicker: "1.3 · IB ESS", title: "Jejak dan biokapasiti", sub: "apa yang kita guna berbanding apa yang diperbaharui",
    body: `
      <p class="lede"><b>Jejak ekologi</b> ialah keluasan tanah dan air yang produktif secara biologi yang diperlukan untuk membekalkan sumber yang digunakan oleh populasi dan menyerap sisanya, dalam <b>hektar global</b> (gha): hektar dengan produktiviti purata dunia. <b>Kapasiti biologi</b> ialah keluasan yang sebenarnya tersedia untuk membekalkannya.</p>
      <p>Jika jejak lebih besar daripada kapasiti biologi, populasi menanggung <b>defisit ekologi</b>: ia mengimport sumber, atau menghabiskan modal semula jadinya, atau membuang karbon dioksida ke atmosfera.</p>
      <p><b>Rajah</b> (negara hipotetik berpenduduk ${La.pop} juta). Jejak bagi setiap orang ialah ${La.parts.map(([n, v]) => `${n} ${f(v, 1)}`).join(', ')}: ${f(La.per, 1)} gha kesemuanya. Kapasiti biologi ialah ${f(La.bio, 1)} gha seorang.</p>
      <div class="eq">${tex(String.raw`\text{deficit} = ${f(La.per, 1)} - ${f(La.bio, 1)} = ${f(La.deficit, 1)}\ \text{gha a person}`)}</div>
      <p>Bagi seluruh negara, ${f(La.deficit, 1)} × ${La.pop} juta = ${k(La.total)} juta gha. Kapasiti biologi dunia kira-kira ${W.bio} gha seorang, jadi jika semua orang hidup seperti ini kita memerlukan ${f(La.per, 1)} ÷ ${W.bio} = ${f(La.earths, 2)} Bumi. Seluruh manusia menggunakan kira-kira ${W.per} gha seorang: ${f(W.earths, 1)} Bumi (Global Footprint Network).</p>
      <p>Jejak karbon, hutan yang diperlukan untuk menyerap CO<sub>2</sub> kita, ialah bahagian terbesar bagi kebanyakan negara kaya. Jejak mudah difahami, tetapi ia meninggalkan sesetengah kesan (pencemaran toksik, penggunaan air) dan bersandar pada banyak anggaran.</p>`,
    cam: { target: [ST.footprint, 2.4, 0], az: 0, el: 8, dist: 34 }, lit: 'foot', look: {}, scene: 'footprint',
    fig: "Jejak berbanding biokapasiti",
  },
  {
    kicker: "1.3 · IB ESS", title: "Sempadan planet", sub: "ruang operasi selamat untuk manusia",
    body: `
      <p class="lede">Model <b>sempadan planet</b> (Rockström dan lain-lain, 2009, dikemas kini oleh Richardson dan lain-lain, 2023) menamakan sembilan proses sistem Bumi dan, bagi setiap satu, had yang jika dilepasi risiko perubahan besar, mendadak atau tidak boleh balik meningkat dengan mendadak.</p>
      <p>Di dalam sempadan itu terletak <b>ruang operasi selamat</b>: Bumi seperti sepanjang Holosen, 10,000 tahun yang stabil apabila pertanian dan bandar berkembang.</p>
      <p>Kesembilannya: ${M.BOUNDS.map(([n]) => n.toLowerCase()).join('; ')}.</p>
      <p>Penilaian 2023 mendapati ${M.CROSSED} daripada sembilan dilepasi (merah dalam rajah): perubahan iklim, integriti biosfera, perubahan sistem tanah, perubahan air tawar, aliran biogeokimia nitrogen dan fosforus, dan entiti baharu (bahan kimia sintetik dan plastik). Pengasidan lautan hampir dengan sempadannya, dan kemas kini 2025 menilainya sudah dilepasi juga. Lapisan ozon pulih di dalam sempadannya berkat Protokol Montreal.</p>
      <p><b>Kekuatan:</b> ia menetapkan had global berasaskan sains dan menunjukkan bagaimana proses berinteraksi. <b>Had:</b> sesetengah sempadan sukar diukur, ia ialah purata global yang menyembunyikan kemudaratan serantau, dan ia tidak berkata apa-apa tentang betapa adilnya ruang selamat itu dikongsi, yang ditambah oleh halaman seterusnya.</p>`,
    cam: { target: [ST.bounds, 4.2, 0], az: 0, el: 4, dist: 40 }, lit: 'bounds', look: {}, scene: 'bounds',
    fig: "Sembilan sempadan planet",
  },
  {
    kicker: "1.3 · IB ESS", title: "Ekonomi donat", sub: "ruang yang selamat dan adil",
    body: `
      <p class="lede"><b>Ekonomi donat</b> (Kate Raworth, 2017) melukis matlamat ekonomi sebagai gelang. Pinggir dalam ialah <b>asas sosial</b>: ${M.SOCIAL.length} perkara penting yang tiada sesiapa patut kekurangan. Pinggir luar ialah <b>siling ekologi</b>: ${M.ECOLOGICAL.length} sempadan planet.</p>
      <p>Di antara keduanya ialah <b>ruang selamat dan adil untuk manusia</b>. Jatuh ke dalam asas ialah <b>kekurangan</b> (biru dalam rajah): orang tanpa makanan, air, tenaga, pendidikan atau suara politik yang mencukupi. Menolak melepasi siling ialah <b>lebihan</b> (merah): perubahan iklim, kehilangan biodiversiti, beban nitrogen dan fosforus.</p>
      <p>Hari ini manusia berada dalam kedua-duanya sekali gus: berbilion kekurangan keperluan asas, dan beberapa had sudah dilepasi. Model ini meminta ekonomi yang <b>regeneratif</b> (bekerja dengan kitaran semula jadi, seperti ekonomi bulatan) dan <b>distributif</b> (berkongsi nilai dengan adil), dan bukannya yang memerlukan pertumbuhan tanpa had.</p>
      <p>Bandar, termasuk Amsterdam pada 2020, telah menggunakan donat untuk menetapkan dasar tempatan. Pengkritik berkata ia menerangkan matlamat tanpa pelan lengkap untuk mencapainya, dan sesetengah dimensi sukar diukur.</p>`,
    cam: { target: [ST.doughnut, 4.4, 0], az: 0, el: 4, dist: 30 }, lit: 'short', look: {}, scene: 'doughnut',
    fig: "Ruang yang selamat dan adil",
  },
];

const EV = Object.fromEntries(M.EVS.map(e => [e.key, { text: `${e.name}: ${e.view}.`, facts: () => [["pada spektrum", M.bandAt(e.pos)]] }]));
const KD = Object.fromEntries(M.KINDS.map(x => [x.key, { text: `${x.name}: ${x.energy ? 'energy' : "tiada tenaga"} dan ${x.matter ? 'matter' : "tiada jirim"} melepasi sempadan.`, facts: () => [['examples', x.eg]] }]));
export const PLATES = {
  // 1.1
  spectrum: { text: "Sistem nilai alam sekitar terletak di sepanjang spektrum, daripada ekosentrik kepada teknosentrik.", facts: () => M.BANDS.map(([n, a, b]) => [n, `${r0(a * 100)}–${r0(b * 100)}% dalam perjalanan`]) },
  ...EV,
  pointer: { text: "EVS seseorang, dibentuk oleh budaya, agama, pendidikan, media dan pengalaman. Ia boleh berubah sepanjang hayat.", facts: s => { const p = M.evsAt(M.U(s, 'evs')); return [['position', `${r0(p * 100)}% ke arah teknosentrik`], ['closest', M.nearestEvs(p).name]]; } },
  // 1.2
  ...KD,
  lake: { text: "Tasik: simpanan air.", facts: s => [["disimpan sekarang", `${k(M.storeAt(M.U(s, 'flows')))} ribu m³`], ["masa mastautin", `${f(L.residence, 0)} days`]] },
  river: { text: "Sungai: pemindahan. Air bergerak ke dalam tasik tanpa mengubah keadaan.", facts: () => [['flow', `${L.river} ribu m³ sehari`]] },
  outflow: { text: "Sungai keluar: pemindahan keluar.", facts: () => [['flow', `${L.outflow} ribu m³ sehari`]] },
  rain: { text: "Hujan: input yang naik dan turun mengikut musim.", facts: s => [['now', `${f(M.rainAt(M.U(s, 'flows')), 1)} ribu m³ sehari`], ['mean', `${L.rain}`]] },
  evap: { text: "Penyejatan: transformasi. Air cecair menjadi wap, membawa tenaga bersamanya.", facts: () => [['flow', `${L.evap} ribu m³ sehari`]] },
  bowl: { text: "Suap balik negatif: setiap laluan mengelilingi gelung membalikkan dan mengecilkan perubahan.", facts: s => [["gandaan gelung", `${Lo.neg}`], ["perubahan sekarang", `${+(Lo.d0 * Lo.neg ** M.loopAt(M.U(s, 'feedback'))).toFixed(2)}`]] },
  hill: { text: "Suap balik positif: setiap laluan mengelilingi gelung menambah pada perubahan.", facts: s => [["gandaan gelung", `${Lo.pos}`], ["perubahan sekarang", `${+(Lo.d0 * Lo.pos ** M.loopAt(M.U(s, 'feedback'))).toFixed(2)}`]] },
  landscape: { text: "Landskap kestabilan. Setiap lembah ialah keadaan stabil; beban nutrien mencondongkan tanah.", facts: s => [['load', r0(M.loadOf(M.pAt(M.U(s, 'tip'))))]] },
  ball: { text: "Keadaan tasik: ia berehat di dasar mana-mana lembah yang didudukinya.", facts: s => [['state', M.ballAt(M.U(s, 'tip')).turbid ? 'turbid' : 'clear']] },
  pond: { text: "Tasik: jernih dengan tumbuhan berakar, atau keruh dengan alga.", facts: s => [['state', M.ballAt(M.U(s, 'tip')).turbid ? 'turbid' : 'clear']] },
  load: { text: "Beban nutrien, dengan dua titik genting.", facts: () => [["bertukar menjadi keruh", `above ${r0(P.up)}`], ["bertukar kembali menjadi jernih", `below ${r0(P.down)}`]] },
  deermodel: { text: "Model logistik: pertumbuhan pantas apabila sedikit, melambat ke arah keupayaan daya tampung.", facts: s => { const t = M.yearAt(M.U(s, 'models')); return [['year', f(t, 1)], ['model', `${r0(M.logistic(t))} deer`]]; } },
  counts: { text: "Bilangan tahunan. Ia bertaburan di sekitar model, seperti data sebenar.", facts: () => [['counts', `${M.COUNTS.length}`]] },
  boxmodel: { text: "Sistem yang sama sebagai rajah: satu simpanan, satu input, satu output.", facts: () => [['storage', 'deer'], ['input', 'births'], ['output', 'deaths']] },
  // 1.3
  kept: { text: "Tuaian sama dengan pendapatan semula jadi: modal tidak disentuh.", facts: () => [['harvest', `${Fo.low} m³ setahun`], ['income', `${k(Fo.income)} m³ setahun`]] },
  over: { text: "Tuaian melebihi pendapatan: modal itu sendiri dibelanjakan.", facts: s => [['harvest', `${Fo.high} m³ setahun`], ['stock', `${k(M.stockAt(Fo.high, M.forestYear(M.U(s, 'capital'))))} m³`]] },
  penv: { text: `Tonggak alam sekitar: ${M.PILLARS[0][1]}.`, facts: s => [['strength', `${r0(100 * M.pillarAt(M.U(s, 'pillars')))}%`]] },
  psoc: { text: `Tonggak sosial: ${M.PILLARS[1][1]}.`, facts: () => [] },
  pecon: { text: `Tonggak ekonomi: ${M.PILLARS[2][1]}.`, facts: () => [] },
  roof: { text: "Kelestarian bersandar pada ketiga-tiga tonggak.", facts: () => [] },
  sdgs: { text: "17 Matlamat Pembangunan Lestari, dipersetujui pada 2015 untuk 2030.", facts: s => { const i = M.sdgAt(M.U(s, 'pillars')); return [['goal', `${i + 1}: ${M.SDGS[i]}`]]; } },
  foot: { text: "Jejak ekologi bagi setiap orang, mengikut komponen.", facts: () => [...La.parts.map(([n, v]) => [n, `${f(v, 1)} gha`]), ['total', `${f(La.per, 1)} gha`]] },
  biocap: { text: "Kapasiti biologi bagi setiap orang: apa yang boleh diperbaharui oleh tanah dan air negara.", facts: () => [['biocapacity', `${f(La.bio, 1)} gha`], ['deficit', `${f(La.deficit, 1)} gha`]] },
  earths: { text: "Berapa banyak Bumi yang diperlukan semua orang pada jejak ini.", facts: () => [["negara ini", f(La.earths, 2)], ["dunia hari ini", f(W.earths, 1)]] },
  bounds: { text: "Sembilan sempadan planet, dilukis secara skema; yang merah sudah dilepasi.", facts: s => { const [n, v] = M.BOUNDS[M.boundAt(M.U(s, 'bounds'))]; return [['now', n], ['status', v > 1 ? 'crossed' : 'within']]; } },
  safe: { text: "Ruang operasi selamat: di dalam setiap sempadan.", facts: () => [['crossed', `${M.CROSSED} of ${M.BOUNDS.length}`]] },
  space: { text: "Ruang selamat dan adil: di antara asas sosial dan siling ekologi.", facts: () => [] },
  foundation: { text: "Asas sosial: perkara penting yang diperlukan semua orang.", facts: () => [['dimensions', `${M.SOCIAL.length}`]] },
  ceiling: { text: "Siling ekologi: sempadan planet.", facts: () => [['dimensions', `${M.ECOLOGICAL.length}`]] },
  short: { text: "Kekurangan: keperluan tidak dipenuhi untuk semua orang.", facts: () => [['examples', "makanan, air, tenaga, suara politik"]] },
  overshoot: { text: "Lebihan: had sudah dilepasi.", facts: () => [['examples', "perubahan iklim, kehilangan biodiversiti, nitrogen dan fosforus"]] },
};
