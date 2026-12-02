// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = M.f, k = M.k, r0 = M.r0;
const D = M.DETER, K = M.MKT, Fi = M.FISH, Fm = M.FIRMS, C = M.CBA, W = M.WTP, Da = M.DAM, Fu = M.FUT, R = M.RAMSEY;
const [cites, montreal, paris] = M.TREATIES;
const pct = x => `${f(100 * x, 1)}%`;

export const PAGES = [
  {
    kicker: "Bab 11", title: "Undang-undang, ekonomi dan etika", sub: "tiga lensa terhadap masalah alam sekitar",
    body: `
      <p class="lede">Sains boleh mengatakan apa yang berlaku kepada alam sekitar. Memutuskan apa yang perlu dilakukan memerlukan tiga lensa lagi: <b>undang-undang</b>, yang menetapkan peraturan dan menguatkuasakannya; <b>ekonomi</b>, yang menerangkan mengapa pasaran menggunakan alam secara berlebihan dan bagaimana harga boleh membaikinya; dan <b>etika</b>, yang bertanya apa yang kita hutang kepada alam, kepada satu sama lain dan kepada orang yang belum lahir.</p>
      <p>Rajah menunjukkan satu alat daripada setiap satu: satu harga karbon, ditetapkan oleh cukai atau oleh pasaran permit, yang menjadikan dua firma dengan kos berbeza mengurangkan ${Fm.cut} ribu tan karbon dioksida di antara mereka dengan jumlah kos terendah.</p>
      <p>HL.a meliputi undang-undang alam sekitar, daripada perjanjian kepada peraturan tempatan dan NGO yang memantaunya; HL.b ekonomi alam sekitar: eksternaliti, sumber awam, penetapan harga karbon, penilaian alam dan pendiskaunan; HL.c etika alam sekitar: jenis nilai, rangka kerja etika, keadilan dan generasi akan datang.</p>
      <p>Bab ini ditulis untuk lensa peringkat lebih tinggi bagi IB Environmental Systems and Societies.</p>`,
    cam: { target: [ST.tax + 0.2, 2.8, 0], az: 10, el: 8, dist: 36 }, lit: 'price', look: {}, scene: 'tax',
    fig: "Satu harga karbon, dua firma",
  },
  {
    kicker: "HL.a · IB ESS HL", title: "Perjanjian antarabangsa", sub: "triti antara negara",
    body: `
      <p class="lede">Pencemaran dan hidupan liar merentasi sempadan, jadi banyak masalah alam sekitar memerlukan <b>undang-undang antarabangsa</b>: perjanjian (konvensyen, protokol, persetujuan) yang ditandatangani oleh negara dan kemudian <b>diratifikasi</b>, mengikat mereka kepadanya. Tiada kerajaan dunia untuk menguatkuasakan perjanjian; ia berfungsi melalui pelaporan, tekanan rakan sebaya, langkah perdagangan dan mahkamah setiap negara sendiri.</p>
      <ul>
      <li><b>${cites.name}</b> (${cites.year}) mengawal ${cites.what}. Lampiran I melarang perdagangan komersial spesies yang paling terancam (harimau, kebanyakan badak sumbu); Lampiran II memerlukan permit. Lebih 180 pihak dan lebih 40,000 spesies disenaraikan.</li>
      <li><b>${montreal.name}</b> (${montreal.year}) ${montreal.what}. Ia perjanjian pertama yang diratifikasi oleh setiap negara anggota PBB, penggunaan bahan kimia perosak ozon jatuh kira-kira 99% (lengkung biru, dilukis secara skema), dan lapisan ozon dijangka pulih antara kira-kira 2040 dan 2066 (Antartika yang terakhir). Pindaan Kigali 2016nya mengurangkan secara berperingkat HFC, yang merupakan gas rumah hijau yang kuat.</li>
      <li><b>${paris.name}</b> (${paris.year}) ${paris.what}: <b>sumbangan ditentukan secara nasional</b> (NDC), dikemas kini setiap lima tahun dan disemak dalam penilaian global. Ia tidak menetapkan pengurangan pelepasan yang mengikat, dan ikrar semasa tidak mencapai matlamat 1.5 °C.</li>
      </ul>
      <p><b>Mengapa Montreal berjaya lebih baik daripada perjanjian iklim:</b> pengganti untuk CFC wujud, sedikit syarikat membuatnya, kemudaratannya (kanser kulit, lubang ozon) jelas, dan ia termasuk sekatan perdagangan dan dana untuk membantu negara membangun. Mengurangkan karbon dioksida menyentuh setiap bahagian setiap ekonomi.</p>`,
    cam: { target: [ST.treaties, 3.6, 0], az: 0, el: 6, dist: 32 }, lit: 'montreal', look: {}, scene: 'treaties',
    fig: "Tiga perjanjian dan kejatuhan bahan kimia perosak ozon",
  },
  {
    kicker: "HL.a · IB ESS HL", title: "Undang-undang kebangsaan dan tempatan", sub: "NGO dan penguatkuasaan",
    body: `
      <p class="lede">Perjanjian berkuat kuasa melalui <b>undang-undang negara</b>: akta parlimen atau kongres, dan peraturan oleh agensi seperti Agensi Perlindungan Alam Sekitar AS. <b>Undang-undang tempatan</b> menggunakannya di lapangan: pewilayahan, kod bangunan, permit untuk pelepasan kilang.</p>
      <p>Alat undang-undang lazim: had pelepasan dan permit, penilaian kesan alam sekitar sebelum projek baharu, kawasan dilindungi, larangan (terhadap DDT, terhadap plumbum dalam petrol), dan liabiliti, menjadikan pencemar membayar kerosakan. Sesetengah negara telah memberi alam itu sendiri hak undang-undang: Ecuador dalam perlembagaan 2008nya, dan Sungai Whanganui New Zealand, orang undang-undang sejak 2017.</p>
      <p><b>NGO</b> (pertubuhan bukan kerajaan seperti WWF, Greenpeace dan kumpulan sungai tempatan) memantau, menerbitkan bukti, melobi, menjalankan kempen dan membawa kerajaan dan syarikat ke mahkamah. Mereka tidak dipilih dan tidak boleh membuat undang-undang, tetapi mereka sering mendedahkan masalah.</p>
      <p><b>Penguatkuasaan</b> menentukan sama ada undang-undang berkesan. Firma yang menimbang sama ada hendak melanggar peraturan membandingkan keuntungannya dengan <b>denda yang dijangka</b>, peluang ditangkap darab denda.</p>
      <p><b>Rajah</b> (hipotetik). Membuang sisa menjimatkan kilang $${k(D.gain)}; pemeriksaan menangkap ${D.p * 100}% pelanggaran. Untuk menghalang, denda yang dijangka mesti melebihi keuntungan:</p>
      <div class="eq">${tex(String.raw`${D.p} \times F > ${D.gain} \;\Rightarrow\; F > \$${D.fmin}`)}</div>
      <p>Denda $${k(D.fmin)} diperlukan, empat kali ganda keuntungan; menggandakan pemeriksaan akan mengurangkannya separuh. Penalti yang lemah, sedikit pemeriksa dan rasuah semuanya membiarkan pencemaran memberi pulangan.</p>`,
    cam: { target: [ST.enforce - 0.2, 2.2, 0], az: 8, el: 14, dist: 42 }, lit: 'deter', look: {}, scene: 'enforce',
    fig: "Satu undang-undang, satu NGO dan seorang pemeriksa",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "Eksternaliti dan kegagalan pasaran", sub: "kos yang ditanggung oleh orang lain",
    body: `
      <p class="lede"><b>Eksternaliti</b> ialah kos (atau faedah) sesuatu aktiviti yang jatuh kepada orang di luar urus niaga. Asap kilang memudaratkan jiran yang tidak membuat atau membeli produknya. Oleh kerana firma tidak membayar kos itu, ia membuat terlalu banyak: <b>kegagalan pasaran</b>.</p>
      <p><b>Rajah</b> (hipotetik, Q dalam ribu unit). Permintaan ialah P = ${K.a} − Q; kos persendirian firma ialah P = ${K.c} + Q; setiap unit juga menyebabkan kerosakan pencemaran $${K.e}, jadi kos sosial ialah P = ${K.c + K.e} + Q.</p>
      <ul>
      <li>Pasaran menetapkan permintaan sama dengan kos persendirian: Q = ${K.q}, pada P = $${K.p}.</li>
      <li>Masyarakat paling baik di tempat permintaan bertemu kos sosial: Q = ${K.qs}, pada P = $${K.ps}.</li>
      <li>${K.q - K.qs} ribu unit tambahan masing-masing menelan kos masyarakat lebih daripada nilainya; segi tiga yang dilorek ialah <b>kehilangan kebajikan</b>: ½ × ${K.q - K.qs} × ${K.e} = $${K.dwl} ribu.</li>
      </ul>
      <p><b>Cukai Pigou</b> yang sama dengan kerosakan, $${K.e} seunit, menaikkan garis kos firma ke garis kos sosial dan pasaran itu sendiri bergerak ke Q = ${K.qs}: <b>pencemar membayar</b>. Peraturan (had pada output atau pelepasan) dan subsidi untuk kaedah yang lebih bersih ialah alternatifnya.</p>
      <p>Kegagalan pasaran lain: barangan awam (udara bersih, yang tiada sesiapa boleh dikecualikan daripadanya), pasaran yang hilang (tiada siapa menjual iklim yang stabil) dan kegagalan maklumat (pembeli yang tidak dapat melihat kos alam sekitar produk).</p>`,
    cam: { target: [ST.extern, 2.8, 0], az: 0, el: 4, dist: 30 }, lit: 'dwl', look: {}, scene: 'extern',
    fig: "Satu pasaran yang mencemarkan",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "Tragedi sumber awam", sub: "akses terbuka dan penawarnya",
    body: `
      <p class="lede"><b>Sumber kolam bersama</b> seperti perikanan lautan dikongsi: tiada sesiapa yang mudah dihalang, dan apa yang diambil seorang pengguna, yang lain tidak dapat. Dengan <b>akses terbuka</b>, setiap pengguna mendapat seluruh faedah menangkap lebih banyak tetapi hanya menanggung sebahagian kos stok yang lebih kecil, jadi sumber digunakan berlebihan (Garrett Hardin, 1968).</p>
      <p><b>Rajah</b> (perikanan hipotetik, $ ribu setahun). Dengan <i>E</i> bot, armada memperoleh ${Fi.a}<i>E</i> − ${Fi.b}<i>E</i><sup>2</sup>: lebih banyak bot menangkap lebih banyak pada mulanya, kemudian menangkap stok sehingga susut. Setiap bot menelan kos $${Fi.c} ribu setahun.</p>
      <ul>
      <li>Tangkapan paling besar, <b>hasil lestari maksimum</b>, pada ${Fi.msy} bot.</li>
      <li>Keuntungan bagi perikanan secara keseluruhan paling besar pada ${Fi.best} bot, tempat hasil tambahan daripada satu bot lagi sama dengan kosnya: sewa ekonomi $${Fi.rent} ribu setahun.</li>
      <li>Di bawah akses terbuka, bot terus menyertai selagi ada keuntungan tinggal, sehingga hasil sama dengan kos pada ${Fi.open} bot: keuntungan hilang dan stok ditangkap di bawah tahap paling produktifnya.</li>
      </ul>
      <p><b>Penawar:</b> had kerajaan (lesen, kuota, musim tutup), <b>kuota boleh pindah individu</b> yang memberi setiap nelayan bahagian tangkapan tetap, pemilikan persendirian atau komuniti, dan, seperti yang ditunjukkan oleh Elinor Ostrom, komuniti yang menetapkan dan menguatkuasakan peraturan mereka sendiri, dengan sempadan yang jelas, pemantauan dan sekatan berperingkat.</p>`,
    cam: { target: [ST.commons, 3.0, 0], az: 0, el: 10, dist: 30 }, lit: 'fleet', look: {}, scene: 'commons',
    fig: "Satu perikanan akses terbuka",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "Cukai karbon dan had-dan-dagang", sub: "dua cara meletakkan harga pada karbon",
    body: `
      <p class="lede">Karbon dioksida ialah eksternaliti terbesar. Meletakkan <b>harga pada karbon</b> menjadikan pelepas membayar sebahagian kosnya, dan membolehkan setiap satu memutuskan berapa banyak yang hendak dikurangkan.</p>
      <p><b>Cukai karbon</b> menetapkan harga; jumlah yang dikurangkan menyusul. <b>Had-dan-dagang</b> menetapkan jumlah (had pada jumlah pelepasan, dibahagikan kepada permit yang boleh dibeli dan dijual oleh firma); harga menyusul daripada perdagangan. Sistem Perdagangan Pelepasan EU, sejak 2005, ialah skim had-dan-dagang terbesar.</p>
      <p><b>Rajah</b> (hipotetik). Kos firma A mengurangkan satu tan lagi meningkat $${Fm.sa} bagi setiap ribu tan yang dikurangkannya; firma B $${Fm.sb}. Bersama-sama mereka mesti mengurangkan ${Fm.cut} ribu tan. Menghadapi harga <i>p</i>, setiap satu mengurangkan sehingga tan seterusnya akan menelan kos lebih daripada <i>p</i>:</p>
      <div class="eq">${tex(String.raw`\frac{p}{${Fm.sa}} + \frac{p}{${Fm.sb}} = ${Fm.cut} \;\Rightarrow\; p = \$${Fm.tax}\ \text{a tonne}`)}</div>
      <p>Firma A mengurangkan ${Fm.qa} dan firma B ${Fm.qb} ribu tan, dengan jumlah kos ½ × ${Fm.sa} × ${Fm.qa}² + ½ × ${Fm.sb} × ${Fm.qb}² = $${k(Fm.cost)} ribu. Mengarahkan setiap satu mengurangkan ${Fm.cut / 2} akan menelan kos $${k(Fm.even)} ribu: harga itu menjimatkan wang dengan membiarkan firma yang lebih murah mengurangkan lebih banyak. Cukai $${Fm.tax}, atau had yang permitnya didagangkan pada $${Fm.tax}, memberi hasil yang sama.</p>
      <p><b>Cukai:</b> harga yang pasti, mudah, menjana hasil; tetapi jumlah yang dikurangkan tidak pasti. <b>Had-dan-dagang:</b> jumlah yang pasti; tetapi harga boleh berayun, dan permit percuma yang murah hati atau ofset melemahkannya. Kedua-duanya boleh tidak adil kepada isi rumah yang lebih miskin melainkan hasil dikembalikan, dan kedua-duanya berisiko <b>kebocoran karbon</b> ke negara tanpa harga.</p>`,
    cam: { target: [ST.tax + 0.2, 2.8, 0], az: 0, el: 6, dist: 34 }, lit: 'firmA', look: {}, scene: 'tax',
    fig: "Satu harga karbon, dua firma",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "Menilai perkhidmatan ekosistem", sub: "jumlah nilai ekonomi",
    body: `
      <p class="lede">Perkhidmatan alam adalah percuma, jadi pasaran menganggapnya tidak bernilai dan keputusan mengabaikannya. <b>Menilainya</b>, dalam wang, membolehkannya ditimbang dengan keuntungan daripada pembangunan.</p>
      <p><b>Jumlah nilai ekonomi</b> menjumlahkan:</p>
      <ul>
      ${M.TEV.map(t => `<li><b>${t.name}</b> (${t.eg}): $${t.v} juta setahun di sini, mengikut ${t.how}.</li>`).join('')}
      </ul>
      <p>Tiga yang pertama ialah <b>nilai guna</b>; nilai kewujudan dan nilai warisan ialah <b>nilai bukan guna</b> (merah), dipegang oleh orang yang mungkin tidak pernah melawat.</p>
      <p><b>Kaedah.</b> Harga pasaran bagi barangan yang dijual; <b>kos penggantian</b> (kos loji rawatan untuk membersihkan air yang dibersihkan oleh paya); <b>kos perjalanan</b> (apa yang dibelanjakan pelawat untuk sampai ke sana); <b>penilaian kontingen</b>, tinjauan <b>kesanggupan membayar</b>. Tinjauan dalam rajah mendapati min $${W.mean} bagi setiap isi rumah setahun dalam kalangan ${W.households} juta isi rumah: $${W.total} juta, nilai bukan guna. Keseluruhannya, $${M.TEV.total} juta setahun (hipotetik).</p>
      <p><b>Had.</b> Tinjauan bergantung pada cara soalan ditanya dan pada pendapatan orang; sesetengah nilai (kewujudan sesuatu spesies, tempat suci) mungkin tidak muat dalam wang langsung; dan harga boleh mencadangkan bahawa alam boleh dimusnahkan oleh sesiapa yang sanggup membayar.</p>`,
    cam: { target: [ST.value + 0.6, 2.4, 0], az: 10, el: 10, dist: 32 }, lit: 'existence', look: {}, scene: 'value',
    fig: "Jumlah nilai ekonomi sebuah tanah bencah",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "Analisis kos–faedah", sub: "dan mendiskaunkan masa depan",
    body: `
      <p class="lede"><b>Analisis kos–faedah</b> (CBA) menyenaraikan setiap kos dan faedah projek dalam wang dan diteruskan jika faedah melebihi kos. Oleh kerana faedah selalunya datang kemudian, ia <b>didiskaun</b>: satu dolar dalam <i>t</i> tahun bernilai 1/(1 + <i>r</i>)<sup><i>t</i></sup> hari ini, pada kadar diskaun <i>r</i>.</p>
      <p><b>Rajah</b> (hipotetik). Memulihkan tanah lembap menelan kos $${C.cost} juta sekarang dan memberi perlindungan banjir $${C.b * 1000} ribu setahun selama ${C.n} tahun. Setiap palang biru ialah faedah satu tahun dalam wang hari ini; jumlahnya ialah nilai kini faedah.</p>
      <div class="eq">${tex(String.raw`\text{NPV} = \sum_{t=1}^{${C.n}} \frac{${C.b}}{(1+r)^t} - ${C.cost}`)}</div>
      <p>Pada ${pct(C.lo)} NPV ialah $${f(C.at3, 2)} juta: pulihkannya. Pada ${pct(C.hi)} ia ialah −$${f(-C.at7, 2)} juta: tolaknya. Jawapan berbalik pada ${pct(C.irr)}. Pilihan kadar diskaun boleh menentukan projek.</p>
      <p>Dalam jangka masa panjang kesannya besar: $1 dalam 50 tahun bernilai ${f(C.far, 2)} hari ini pada ${pct(C.lo)}. Kadar tinggi menjadikan kemudaratan yang jauh, seperti kerosakan iklim atau akuifer yang susut, kelihatan hampir percuma.</p>
      <p><b>Had CBA:</b> ia memerlukan nilai wang bagi segala-galanya (halaman sebelumnya), ia menjumlahkan keuntungan dan kerugian tanpa bertanya siapa yang menang dan siapa yang kalah, dan ia boleh menyembunyikan kehilangan tidak boleh balik, seperti kepupusan, di dalam jumlah positif.</p>`,
    cam: { target: [ST.cba, 2.2, 0], az: 0, el: 6, dist: 30 }, lit: 'benefits', look: {}, scene: 'cba',
    fig: "Faedah didiskaun tahun demi tahun",
  },
  {
    kicker: "HL.c · IB ESS HL", title: "Nilai intrinsik dan nilai instrumental", sub: "apakah nilai alam semula jadi, dan kepada siapa?",
    body: `
      <p class="lede">Sesuatu mempunyai <b>nilai instrumental</b> jika ia bernilai sebagai cara untuk mencapai sesuatu matlamat: hutan untuk kayunya, air bersih, simpanan karbon atau pelancongan. Sesuatu mempunyai <b>nilai intrinsik</b> jika ia bernilai pada dirinya sendiri, sama ada ia berguna kepada sesiapa atau tidak.</p>
      <p>Pandangan antroposentrik memberi alam terutamanya nilai instrumental; penilaian ekonomi pada halaman sebelumnya mengukurnya. Pandangan ekosentrik berpendapat bahawa spesies dan ekosistem mempunyai nilai intrinsik: <b>etika tanah</b> Aldo Leopold (1949) menyebut sesuatu betul “apabila ia cenderung memelihara integriti, kestabilan dan keindahan komuniti biotik.”</p>
      <p>Perbezaan itu penting dalam praktik. Jika tanah lembap hanya dinilai secara instrumental, ia mungkin dikeringkan apabila pusat membeli-belah lebih bernilai. Jika ia mempunyai nilai intrinsik, sesetengah kehilangan adalah salah walau apa pun pendapatannya. Undang-undang <b>hak alam</b> pada halaman sebelumnya, dan banyak pandangan dunia Orang Asal yang melihat manusia sebagai sebahagian daripada alam dan bukan pemiliknya, bersandar pada nilai intrinsik.</p>
      <p>Dalam rajah, imbangan berayun: sebelah mana yang lebih berat bukan fakta untuk diukur, tetapi bergantung pada sistem nilai sesiapa yang menimbang.</p>`,
    cam: { target: [ST.intrinsic, 2.6, 0], az: 0, el: 8, dist: 24 }, lit: 'intrinsic', look: {}, scene: 'intrinsic',
    fig: "Nilai instrumental dan intrinsik",
  },
  {
    kicker: "HL.c · IB ESS HL", title: "Kerangka etika", sub: "etika utilitarian, berasaskan hak dan kebajikan",
    body: `
      <p class="lede">Etika menawarkan cara berbeza untuk menilai keputusan yang sama. Rajah melihat satu empangan yang dicadangkan melalui tiga cara.</p>
      <ul>
      <li><b>Utilitarian</b> (akibat): pilih apa yang memberi jumlah kebaikan terbesar. Empangan itu memberi ${k(Da.gainers)} orang keuntungan ${Da.gain} unit setiap seorang dan menelan kos ${k(Da.losers)} penduduk kampung ${Da.loss} setiap seorang: bersih ${k(Da.gainers * Da.gain)} − ${k(Da.losers * Da.loss)} = +${k(Da.net)}. Bina.</li>
      <li><b>Berasaskan hak</b> (kewajipan): sesetengah perbuatan adalah salah walau apa pun jumlahnya. Menenggelamkan rumah orang tanpa persetujuan mereka melanggar hak mereka; keuntungan kepada orang lain tidak membenarkannya. Bukan seperti yang dirancang.</li>
      <li><b>Etika kebajikan</b> (watak): tanya apa yang akan dilakukan oleh orang yang adil, prihatin dan berhemat. Mungkin membinanya hanya dengan persetujuan penduduk kampung, pampasan yang adil dan takungan yang lebih kecil. Bergantung.</li>
      </ul>
      <p>Setiap satu mempunyai kelemahan. Utilitarianisme boleh mengorbankan minoriti untuk majoriti, dan memerlukan segala-galanya diukur pada satu skala; hak boleh bercanggah (hak kepada air dan kuasa melawan hak kepada rumah); etika kebajikan memberi jawapan yang kurang tepat. Kebanyakan keputusan sebenar menggunakan ketiga-tiganya.</p>
      <p>Rangka kerja itu boleh diperluas untuk memasukkan haiwan, spesies dan ekosistem sebagai makhluk yang kebajikan, hak atau kemakmurannya diambil kira.</p>`,
    cam: { target: [ST.frames, 2.4, 0.6], az: 8, el: 12, dist: 30 }, lit: 'rights', look: {}, scene: 'frames',
    fig: "Satu empangan, tiga lensa",
  },
  {
    kicker: "HL.c · IB ESS HL", title: "Keadilan alam sekitar", sub: "siapa yang menanggung beban",
    body: `
      <p class="lede"><b>Keadilan alam sekitar</b> ialah perkongsian adil faedah dan beban alam sekitar, dan penglibatan adil dalam keputusan yang menyebabkannya, tanpa mengira bangsa, pendapatan atau kewarganegaraan.</p>
      <p>Beban jarang dikongsi dengan adil. Tapak sisa, insinerator dan loji pencemar lebih kerap dibina berhampiran komuniti miskin dan minoriti, seperti yang dijelaskan oleh bantahan di Warren County, North Carolina (1982); “Cancer Alley” loji petrokimia di Louisiana ialah contoh lain. Di seluruh dunia, sisa elektronik dan sisa plastik dihantar ke negara yang lebih miskin.</p>
      <p><b>Rajah</b> (skema, mengikut Oxfam, 2015). Satu persepuluh terkaya penduduk dunia menyebabkan kira-kira ${M.RICH_TENTH}% pelepasan daripada penggunaan; separuh termiskin, kira-kira ${M.POOR_HALF}%. Namun yang termiskin paling terdedah kepada kemudaratan: kegagalan tanaman, banjir, haba dan laut meningkat, dengan wang paling sedikit untuk menyesuaikan diri.</p>
      <p><b>Keadilan iklim</b> menyusul: prinsip <b>tanggungjawab bersama tetapi berbeza</b> dalam perjanjian iklim; persetujuan 2022 untuk mewujudkan dana bagi kehilangan dan kerosakan di negara yang terdedah; dan seruan untuk peralihan adil bagi pekerja dalam industri bahan api fosil.</p>`,
    cam: { target: [ST.justice, 2.2, 0], az: 0, el: 8, dist: 26 }, lit: 'richtenth', look: {}, scene: 'justice',
    fig: "Siapa yang mengeluarkan",
  },
  {
    kicker: "HL.c · IB ESS HL", title: "Ekuiti antara generasi", sub: "apa yang kita terhutang kepada masa depan",
    body: `
      <p class="lede"><b>Ekuiti antara generasi</b> ialah keadilan antara generasi: orang sekarang tidak patut meninggalkan planet yang lebih miskin kepada mereka yang datang selepas itu. Ia merupakan inti takrifan pembangunan lestari Brundtland.</p>
      <p>Orang masa hadapan tidak boleh mengundi, membeli atau membantah. Kepentingan mereka masuk ke dalam keputusan hari ini hanya melalui undang-undang, institusi dan kadar diskaun. Sesetengah negara telah memberi mereka suara: Pesuruhjaya Generasi Akan Datang Wales (2015), dan mahkamah yang telah memutuskan bahawa dasar iklim yang lemah oleh kerajaan melanggar hak anak muda.</p>
      <p><b>Rajah.</b> Kerosakan $${k(Fu.damage)} bilion seabad dari sekarang bernilai, hari ini:</p>
      <div class="eq">${tex(String.raw`\frac{${Fu.damage}}{1.014^{100}} = ${r0(Fu.atStern)} \qquad \frac{${Fu.damage}}{1.045^{100}} = ${f(Fu.atNord, 1)}\ \ (\$\text{billion})`)}</div>
      <p>Pada ${pct(Fu.stern)}, kadar yang digunakan oleh Stern Review (2006), ia dikira $${r0(Fu.atStern)} bilion; pada ${pct(Fu.nordhaus)}, hampir dengan kadar berasaskan pasaran William Nordhaus, hanya $${f(Fu.atNord, 1)} bilion: dua puluh kali lebih kurang. Satu pilihan nombor menentukan seberapa banyak usaha yang patut dibuat oleh orang hari ini.</p>
      <p>Kadar itu terbahagi kepada dua bahagian (<b>petua Ramsey</b>): <i>r</i> = δ + η<i>g</i>. Orang masa hadapan mungkin lebih kaya (pertumbuhan <i>g</i>), yang merupakan sebab adil untuk mendiskaun. Tetapi δ, <b>keutamaan masa tulen</b>, menilai orang kurang hanya kerana mereka hidup lebih lewat. Stern menetapkan δ pada ${pct(R.delta)}, dengan hujah bahawa tarikh kelahiran seseorang tidak menjadikan hidupnya kurang bernilai; dengan η = ${R.eta} dan pertumbuhan ${pct(R.g)}, <i>r</i> = ${pct(R.r)}.</p>`,
    cam: { target: [ST.future, 2.4, 0], az: 0, el: 8, dist: 30 }, lit: 'pvnow', look: {}, scene: 'future',
    fig: "Kerosakan satu abad, didiskaun kepada hari ini",
  },
];

export const PLATES = {
  // HL.a
  ods: { text: "Penggunaan sedunia bahan kimia perosak ozon, sebagai indeks (1987 = 100), dilukis secara skema.", facts: s => { const y = M.yearAt(M.U(s, 'treaties')); return [['year', r0(y)], ['index', r0(M.odsIndex(y))]]; } },
  ...Object.fromEntries(M.TREATIES.map(t => [t.key, { text: `${t.name} (${t.year}): ${t.what}.`, facts: () => [['signed', `${t.year}`]] }])),
  tiers: { text: "Undang-undang antarabangsa, kebangsaan dan tempatan.", facts: () => [] },
  factory: { text: "Kilang yang memutuskan sama ada hendak mematuhi peraturan.", facts: () => [["keuntungan daripada pembuangan", `$${k(D.gain)}`]] },
  ngo: { text: "NGO: ia memantau, menerbitkan, melobi dan menyaman, tetapi tidak boleh membuat undang-undang.", facts: () => [] },
  inspector: { text: "Penguatkuasaan: pemeriksaan, pensampelan dan denda.", facts: () => [["kebarangkalian tertangkap", `${D.p * 100}%`]] },
  deter: { text: "Pencegahan: denda yang dijangka berbanding keuntungan.", facts: s => { const F = M.fineAt(M.U(s, 'enforce')); return [['fine', `$${k(F)}`], ["denda jangkaan", `$${k(D.p * F)}`], ["menghalang jika denda melebihi", `$${k(D.fmin)}`]]; } },
  // HL.b
  demand: { text: "Permintaan: apa yang sanggup dibayar pembeli bagi setiap unit tambahan.", facts: () => [['market', `Q = ${K.q}, P = $${K.p}`]] },
  mpc: { text: "Kos persendirian firma bagi setiap unit tambahan.", facts: () => [] },
  msc: { text: "Kos sosial: kos persendirian ditambah kerosakan yang dilakukan kepada orang lain.", facts: () => [["kerosakan seunit", `$${K.e}`], ['optimum', `Q = ${K.qs}, P = $${K.ps}`]] },
  dwl: { text: "Kehilangan kebajikan daripada pengeluaran berlebihan.", facts: () => [['loss', `$${K.dwl} ribu`]] },
  ptax: { text: "Cukai Pigou, meningkat sehingga kerosakan bagi setiap unit.", facts: s => { const t = M.taxAt(M.U(s, 'extern')); return [['tax', `$${r0(t)}`], ['quantity', f(M.qWithTax(t), 1)]]; } },
  revenue: { text: "Jumlah hasil armada daripada tangkapannya.", facts: s => [['now', `$${r0(M.revenue(M.boatsAt(M.U(s, 'commons'))))} ribu`], ["hasil maksimum lestari", `${Fi.msy} boats`]] },
  cost: { text: "Jumlah kos armada.", facts: s => [['now', `$${r0(M.cost(M.boatsAt(M.U(s, 'commons'))))} ribu`]] },
  fleet: { text: "Armada di bawah akses terbuka.", facts: s => { const E = M.boatsAt(M.U(s, 'commons')); return [['boats', r0(E)], ['profit', `$${r0(M.revenue(E) - M.cost(E))} ribu`]]; } },
  firmA: { text: "Firma A: murah untuk dibersihkan.", facts: s => [["dikurangkan pada harga ini", `${r0(M.priceAt(M.U(s, 'tax')) / Fm.sa)} kt`]] },
  firmB: { text: "Firma B: lebih mahal untuk dibersihkan.", facts: s => [["dikurangkan pada harga ini", `${r0(M.priceAt(M.U(s, 'tax')) / Fm.sb)} kt`]] },
  price: { text: "Harga karbon: cukai, atau harga permit.", facts: s => { const p = M.priceAt(M.U(s, 'tax')); return [['price', `$${r0(p)} satu tan`], ["jumlah pengurangan", `${r0(p / Fm.sa + p / Fm.sb)} kt`]]; } },
  wetland: { text: "Sebuah tanah bencah dan perkhidmatannya.", facts: () => [["jumlah nilai", `$${M.TEV.total} juta setahun`]] },
  ...Object.fromEntries(M.TEV.map(t => [t.key, { text: `${t.name}: ${t.eg}.`, facts: () => [['value', `$${t.v} juta setahun`], ['method', t.how]] }])),
  benefits: { text: "Manfaat setiap tahun, dalam wang hari ini.", facts: s => { const r = M.rateAt(M.U(s, 'cba')); return [["kadar diskaun", pct(r)], ["manfaat tahun ke-30 pada hari ini", `$${r0(1000 * M.pv(C.b, r, 30))} ribu`]]; } },
  upfront: { text: "Kos, dibayar sekarang.", facts: () => [['cost', `$${C.cost} juta`]] },
  pvsum: { text: "Nilai kini bagi semua manfaat.", facts: s => { const r = M.rateAt(M.U(s, 'cba')); return [["kadar diskaun", pct(r)], ['NPV', `$${f(M.npv(r), 2)} juta`]]; } },
  // HL.c
  balance: { text: "Menimbang jenis-jenis nilai.", facts: () => [] },
  instrumental: { text: "Nilai instrumental: berguna kepada manusia.", facts: () => M.INSTR.map(([n]) => [n, "satu kegunaan"]) },
  intrinsic: { text: "Nilai intrinsik: bernilai pada dirinya sendiri.", facts: () => [] },
  dam: { text: "Empangan yang dicadangkan.", facts: () => [['gainers', k(Da.gainers)], ['displaced', k(Da.losers)]] },
  ...Object.fromEntries(M.FRAMES.map(fr => [fr.key, { text: `${fr.name}: ${fr.q}`, facts: () => [['verdict', fr.verdict === true ? "bina" : fr.verdict === false ? "bukan seperti yang dirancang" : "bergantung"]] }])),
  poorhalf: { text: "Separuh termiskin penduduk dunia.", facts: () => [["bahagian pelepasan", `kira-kira ${M.POOR_HALF}%`]] },
  middle: { text: "Empat persepuluh di tengah.", facts: () => [["bahagian pelepasan", `kira-kira ${100 - M.POOR_HALF - M.RICH_TENTH}%`]] },
  richtenth: { text: "Sepersepuluh terkaya.", facts: () => [["bahagian pelepasan", `kira-kira ${M.RICH_TENTH}%`]] },
  generations: { text: "Lima generasi merentasi satu abad.", facts: () => [] },
  damage: { text: "Kerosakan dalam seabad, dalam wang tahunnya sendiri.", facts: () => [['damage', `$${k(Fu.damage)} bilion`]] },
  pvnow: { text: "Nilai kini kerosakan itu.", facts: s => { const r = M.futRateAt(M.U(s, 'future')); return [['rate', pct(r)], ["bernilai hari ini", `$${k(M.pv(Fu.damage, r, Fu.years))} bilion`]]; } },
};
