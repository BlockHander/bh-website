// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const plan = k => M.RS_PLANS.find(p => p.key === k);
const trace = (s, key, a, b) => a + (b - a) * 0.999 * M.smooth(0.03, 0.86, M.U(s, key));

export const PAGES = [
  {
    kicker: "Bab 7 · IB SEHS HL", title: "Kelelahan dan pemulihan", sub: "mengapa otot lelah, dan bagaimana otot pulih",
    body: `
      <p class="lede"><b>Kelelahan</b> adalah turunnya kemampuan menghasilkan gaya atau daya, dipicu oleh olahraga dan pulih dengan istirahat. Penyebabnya bergantung pada jenis olahraganya: lari cepat melelahkan otot dengan cara yang berbeda dari maraton.</p>
      <p>Tes sprint berulang menunjukkannya. Seorang pemain hipotetis melakukan ${M.SPR.n} sprint masing-masing ${M.SPR.work} s dengan istirahat ${M.SPR.rest} s di antaranya, dan daya puncak diukur pada tiap sprint:</p>
      ${tbl(['sprint', ...M.POWER.map((_, i) => i + 1)], [["daya puncak (W)", ...M.POWER]])}
      <p><b>Indeks kelelahan</b> merangkum seberapa besar daya turun:</p>
      <div class="eq">${tex(String.raw`\text{fatigue index} = \frac{\text{highest} - \text{lowest}}{\text{highest}} \times 100 = \frac{${M.P_PEAK} - ${M.P_LOW}}{${M.P_PEAK}} \times 100 = ${f(M.FI, 1)}\%`)}</div>
      <p>Daya turun paling cepat pada beberapa sprint pertama, karena cadangan fosfokreatin habis lebih cepat daripada yang bisa dibangun kembali dalam istirahat ${M.SPR.rest} s, lalu mendatar ketika sistem aerob menyediakan lebih banyak energi. Pemain yang lebih bugar, dengan pemulihan PCr yang lebih cepat, punya indeks kelelahan yang lebih rendah.</p>
      <p>Bab ini memisahkan <b>di mana</b> kelelahan muncul (sentral atau perifer), lalu <b>apa</b> penyebabnya (habisnya PCr dan glikogen, H⁺, dehidrasi, dan panas), lalu bagaimana tubuh <b>pulih</b>, dan apa yang terjadi ketika pemulihan tidak cukup: overtraining.</p>`,
    cam: { target: [ST.sprints, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'power', look: {}, scene: 'sprints',
    fig: "Sprint berulang",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Kelelahan sentral dan perifer", sub: "di sistem saraf, atau di otot itu sendiri",
    body: `
      <p class="lede">Gaya membutuhkan rantai yang tak terputus dari otak sampai ke jembatan silang. Kelelahan bisa muncul di mana saja sepanjang rantai itu.</p>
      ${tbl(['link', 'type', 'role'], M.CHAIN.map(c => [c.name, c.side, c.is]))}
      <p><b>Kelelahan sentral</b> adalah turunnya dorongan yang dikirim sistem saraf ke otot: lebih sedikit unit motorik yang direkrut, dan picunya lebih jarang. Otot sebenarnya masih bisa berkontraksi lebih kuat jika dirangsang langsung. Penyebabnya antara lain:</p>
      <ul>${M.CENTRAL.map(x => `<li>${x}</li>`).join('')}</ul>
      <p>Ini bersifat melindungi: otak mengurangi dorongan sebelum otot atau suhu tubuh mencapai keadaan berbahaya, itulah sebabnya kelelahan terasa sebelum kelelahan total yang sebenarnya, dan mengapa motivasi, musik, atau penonton bisa mengubah performa.</p>
      <p><b>Kelelahan perifer</b> muncul di sambungan neuromuskular atau setelahnya, di dalam serabut otot itu sendiri. Penyebabnya antara lain:</p>
      <ul>${M.PERIPHERAL.map(x => `<li>${x}</li>`).join('')}</ul>
      <p>Pada gambar, potensial aksi (biru) membawa dorongan menyusuri rantai; tautan yang menyala berpindah antara tempat sentral dan perifer. Pada kebanyakan olahraga nyata, keduanya berperan.</p>`,
    cam: { target: [ST.chain, 4.6, 0], az: -8, el: 8, dist: 56 }, lit: 'fiber', look: {}, scene: 'chain',
    fig: "Dari otak ke otot",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Habisnya fosfokreatin", sub: "kelelahan pada usaha singkat dan maksimal",
    body: `
      <p class="lede">Pada usaha habis-habisan selama beberapa detik, ATP dibangun kembali terutama dari fosfokreatin (PCr). Cadangannya kecil, dan saat habis, daya turun.</p>
      <p>Pada gambar ilustrasi, sprint ${M.PCR.sprint} s menyisakan sekitar ${f(M.pcrEnd)}% dari PCr saat istirahat. Pemulihannya aerob: mitokondria membangun kembali PCr memakai ATP dari fosforilasi oksidatif, jadi butuh oksigen dan waktu. Dengan waktu paruh sekitar ${M.PCR.half} s, bagian PCr terpakai yang sudah kembali adalah</p>
      <div class="eq">${tex(String.raw`\text{restored} = 100\% \times \left(1 - 0.5^{\,t/${M.PCR.half}\,\text{s}}\right)`)}</div>
      ${tbl(['rest', ...M.REST_TIMES.map(r => `${r} s`)], [["% pulih", ...M.REST_TIMES.map(r => f(M.restored(r), 1))]])}
      <p>Itulah sebabnya jeda istirahat dalam latihan sprint panjang (2–3 menit atau lebih) bila tujuannya kualitas, dan pendek bila tujuannya melatih toleransi terhadap kelelahan. Fosfat anorganik (Pi), yang dilepas saat PCr dipakai, juga menumpuk dan langsung mengurangi gaya jembatan silang, sehingga menambah kelelahan.</p>
      <p>Melatih sistem aerob mempercepat pemulihan PCr, yang membantu pemain mengulang sprint. Suplemen kreatin menaikkan cadangan PCr dan membantu pada usaha berintensitas tinggi yang berulang.</p>`,
    cam: { target: [ST.pcr, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'pcrline', look: {}, scene: 'pcr',
    fig: "PCr terpakai dan dibangun kembali",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Habisnya glikogen", sub: "kelelahan pada ajang ketahanan yang panjang",
    body: `
      <p class="lede">Pada olahraga yang berlangsung lebih dari sekitar 90 menit dengan kecepatan yang baik, batasnya sering kali bahan bakar: glikogen otot dan hati menipis.</p>
      <ul>
        <li>Saat <b>glikogen otot</b> turun, serabut otot tidak bisa lagi menjalankan glikolisis cukup cepat, dan oksidasi lemak tidak bisa memasok ATP secepat itu. Kecepatan harus turun: pada lari maraton, ini disebut “menabrak tembok”.</li>
        <li>Saat <b>glikogen hati</b> turun, glukosa darah menurun (hipoglikemia). Otak bergantung pada glukosa, sehingga ini menyebabkan kelelahan <b>sentral</b>: pusing, sulit berkonsentrasi, dan hilangnya dorongan.</li>
      </ul>
      <p>Pada gambar ilustrasi, seorang pesepeda yang hanya minum air menghabiskan glikogen otot sampai tingkat “tembok” setelah sekitar ${Math.round(M.wallAt(M.GLY.without))} menit. Mengonsumsi ${M.CARB_H} g karbohidrat per jam menjaga glukosa darah tetap tinggi dan menghemat sebagian glikogen otot, sehingga menundanya sampai sekitar ${Math.round(M.wallAt(M.GLY.with))} menit.</p>
      <p>Habisnya glikogen juga bergantung pada jenis serabut: serabut lambat habis lebih dulu pada kecepatan sedang; lonjakan di akhir merekrut serabut cepat yang glikogennya masih ada, sampai akhirnya habis juga.</p>
      <p>Pencegahannya mengikuti strategi bahan bakar: latih sistem aerob (lebih banyak lemak terpakai pada kecepatan tertentu), lakukan pemuatan karbohidrat sebelum acara panjang, makan karbohidrat sebelum dan selama acara, dan atur kecepatan secara merata.</p>`,
    cam: { target: [ST.glycogen, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'without', look: {}, scene: 'glycogen',
    fig: "Glikogen pada perjalanan sepeda yang panjang",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "H⁺ dan asidosis", sub: "kelelahan akibat usaha keras yang berlangsung sekitar satu menit",
    body: `
      <p class="lede">Ketika glikolisis anaerob berjalan cepat, ion hidrogen menumpuk di otot lebih cepat daripada yang bisa disangga atau dibuang, dan pH turun.</p>
      <p>pH adalah skala logaritmik: [H⁺] = 10<sup>−pH</sup> mol/L. Pada gambar hipotetis, pH otot turun dari ${f(M.PH.rest, 1)} menjadi ${f(M.PH.end, 1)}:</p>
      <div class="eq">${tex(String.raw`\frac{[\text{H}^+]_{${f(M.PH.end, 1)}}}{[\text{H}^+]_{${f(M.PH.rest, 1)}}} = 10^{\,${f(M.PH.rest, 1)} - ${f(M.PH.end, 1)}} = 10^{${f(M.PH.rest - M.PH.end, 1)}} \approx ${f(M.H_RATIO, 1)}`)}</div>
      <p>penurunan “hanya” ${f(M.PH.rest - M.PH.end, 1)} satuan berarti ion hidrogen ${f(M.H_RATIO, 1)} kali lebih banyak (${Math.round(M.hplus(M.PH.rest))} menjadi ${Math.round(M.hplus(M.PH.end))} nmol/L).</p>
      <p>Cara asidosis diduga berperan dalam kelelahan:</p>
      <ul>
        <li>ia menghambat <b>fosfofruktokinase (PFK)</b>, sehingga glikolisis melambat;</li>
        <li>ia mengganggu pelepasan <b>kalsium</b> dan pengikatan kalsium pada troponin, sehingga pembentukan jembatan silang berkurang;</li>
        <li>ia merangsang reseptor nyeri, menambah sensasi usaha (efek sentral).</li>
      </ul>
      <p>Laktat sendiri tidak lagi dianggap sebagai penyebabnya: ia adalah bahan bakar, dan kelelahan pada usaha semacam itu berasal dari H⁺ bersama fosfat anorganik. Bikarbonat dalam darah menyangga H⁺ (dan suplemen natrium bikarbonat dapat membantu pada acara 1–7 menit); latihan menaikkan kapasitas penyangga otot dan kemampuannya membuang H⁺ dan laktat.</p>`,
    cam: { target: [ST.acid, 4.0, 0], az: -10, el: 10, dist: 48 }, lit: 'hions', look: {}, scene: 'acid',
    fig: "Serabut otot menjadi asam",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Dehidrasi dan hipertermia", sub: "kelelahan akibat olahraga dalam cuaca panas",
    body: `
      <p class="lede">Otot yang berolahraga melepaskan sebagian besar energinya sebagai panas. Dalam kondisi panas dan lembap, membuang panas itu menjadi batasnya, dan dehidrasi memperburuknya.</p>
      <ul>
        <li><b>Berebut darah:</b> darah dibutuhkan baik oleh otot maupun oleh kulit untuk melepas panas. Saat volume plasma turun karena berkeringat, volume sekuncup turun dan denyut jantung naik (cardiovascular drift); lebih sedikit darah yang bisa dibagi untuk keduanya.</li>
        <li><b>Pendinginan berkurang:</b> atlet yang dehidrasi berkeringat lebih sedikit dan mengirim lebih sedikit darah ke kulit, sehingga suhu inti naik lebih cepat.</li>
        <li><b>Rem pelindung:</b> saat suhu inti dan suhu otak mendekati sekitar ${M.HEAT.critical} °C, otak mengurangi dorongan ke otot: kelelahan <b>sentral</b> yang melindungi dari sengatan panas.</li>
      </ul>
      <p>Pada gambar ilustrasi, seorang pelari yang minum untuk mengganti keringat mendatar di sekitar ${f(M.HEAT.fluids, 1)} °C setelah satu jam, sedangkan pelari yang sama tanpa cairan naik melewati ${M.HEAT.critical} °C setelah sekitar ${Math.round(M.critAt)} menit.</p>
      <p>Glikogen juga terpakai lebih cepat di cuaca panas. Pencegahan: aklimatisasi (10–14 hari latihan di cuaca panas menaikkan volume plasma dan laju keringat serta menurunkan suhu inti pada kecepatan tertentu), terhidrasi sebelum dan selama berolahraga, pra-pendinginan (es serut, rompi pendingin), dan sesuaikan kecepatan dan waktunya.</p>`,
    cam: { target: [ST.heat, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'dry', look: {}, scene: 'heat',
    fig: "Suhu inti dalam cuaca panas",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Pemulihan: EPOC", sub: "untuk apa oksigen tambahan setelah olahraga",
    body: `
      <p class="lede">Setelah olahraga, pengambilan oksigen tetap di atas tingkat istirahat selama beberapa menit hingga beberapa jam. Kelebihan konsumsi oksigen pascaolahraga (EPOC) ini membayar pemulihan tubuh.</p>
      ${tbl(['component', 'when', "apa yang dipulihkannya"], M.EPOC_PHASES.map(p => [p.name, p.when, p.does]))}
      <p>Pada gambar hipotetis, pengambilan oksigen turun dari ${f(M.vo2At(0), 1)} L/min kembali menuju ${M.EP.rest} L/min. Selama ${M.EP.span} menit yang ditampilkan, komponen cepat memakai sekitar ${f(M.EP_FAST, 1)} L oksigen dan komponen lambat sekitar ${f(M.EP_SLOW, 1)} L: komponen lambat lebih kecil per menit tetapi berlangsung jauh lebih lama.</p>
      <ul>
        <li><b>Komponen cepat</b> sebagian besar selesai dalam 2–3 menit. Inilah sebabnya PCr sebagian besar pulih dalam beberapa menit istirahat.</li>
        <li><b>Komponen lambat</b> mencakup pembuangan laktat (sebagian besar dioksidasi sebagai bahan bakar; sebagian dibangun kembali menjadi glukosa di hati), kerja tambahan jantung dan otot pernapasan yang masih bekerja keras, suhu tubuh yang meningkat, dan efek hormon seperti adrenalin. Setelah olahraga yang lama atau sangat intens, ini bisa berlangsung berjam-jam.</li>
      </ul>
      <p>Segala sesuatu yang mempercepat tubuh kembali beristirahat, dari pendinginan aktif sampai mendinginkan diri di cuaca panas, memperpendek komponen lambat.</p>`,
    cam: { target: [ST.epoc, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'fast', look: {}, scene: 'epoc',
    fig: "EPOC cepat dan lambat",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Resintesis glikogen", sub: "pengisian ulang butuh sehari, dan waktunya penting",
    body: `
      <p class="lede">Setelah olahraga ketahanan yang menguras tenaga, glikogen butuh waktu jauh lebih lama untuk dibangun kembali daripada PCr: sekitar sehari jika karbohidratnya cukup, dan lebih lama jika tidak.</p>
      ${tbl(["setelah olahraga", "laju (ilustrasi)", "kembali penuh"], M.RS_PLANS.map(p => [p.name, `${p.rate} mmol/kg/h${p.delay ? `, setelah ${p.delay} jam dengan laju lebih rendah` : ''}`, M.rsHours(p) > M.RS.span ? `lebih dari ${M.RS.span} jam` : `sekitar ${Math.round(M.rsHours(p))} jam`]))}
      <p>Dengan laju ilustrasi ${plan('early').rate} mmol/kg per jam, dari ${M.RS.from} menjadi ${M.RS.full} mmol/kg membutuhkan</p>
      <div class="eq">${tex(String.raw`\frac{${M.RS.full} - ${M.RS.from}\ \text{mmol/kg}}{${plan('early').rate}\ \text{mmol/kg/h}} = ${f((M.RS.full - M.RS.from) / plan('early').rate)}\ \text{h}`)}</div>
      <ul>
        <li><b>Waktu:</b> beberapa jam pertama setelah olahraga adalah yang tercepat, karena otot lebih peka terhadap insulin dan glikogen sintase paling aktif. Makan karbohidrat (${f(M.RECOVER.g[0], 1)}–${f(M.RECOVER.g[1], 1)} g/kg per jam selama ${M.RECOVER.h} jam pertama) segera setelah olahraga paling penting jika sesi berikutnya dalam waktu sehari.</li>
        <li><b>Jumlah:</b> diet rendah karbohidrat membuat cadangan tetap kurang bahkan setelah 2 hari.</li>
        <li>Menambahkan protein pada camilan pemulihan membantu perbaikan otot dan dapat membantu sintesis glikogen saat asupan karbohidrat rendah.</li>
      </ul>
      <p>Jadi atlet yang berlatih dua kali sehari, atau dalam turnamen, mengisi ulang segera; bila ada beberapa hari di antara pertandingan, total karbohidrat harian lebih penting daripada waktunya.</p>`,
    cam: { target: [ST.resynth, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'early', look: {}, scene: 'resynth',
    fig: "Mengisi kembali glikogen",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Pemulihan aktif dan pasif; tidur", sub: "tetap bergerak ringan, lalu tidur cukup",
    body: `
      <p class="lede">Cara atlet menghabiskan jam-jam setelah olahraga berat mengubah seberapa cepat ia pulih.</p>
      <p><b>Pemulihan aktif</b> (jogging ringan, berenang, atau bersepeda dengan intensitas rendah) menjaga darah tetap mengalir melalui otot. Serabut otot yang bekerja, jantung, dan hati mengambil laktat dan memakainya, sehingga laktat darah turun lebih cepat daripada saat diam beristirahat (<b>pemulihan pasif</b>). Pada gambar ilustrasi, mulai dari ${M.LR.start} mmol/L:</p>
      ${tbl(['', `setelah ${M.LR.at} menit`], [["pemulihan aktif", `${f(M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`], ["pemulihan pasif", `${f(M.lacAt(M.LR.at, M.LR.tauPassive), 1)} mmol/L`]])}
      <p>Pemulihan aktif paling berguna di antara babak penyisihan, ronde, atau pertandingan pada hari yang sama. Istirahat pasif tetap dibutuhkan untuk membangun kembali PCr di antara sprint, karena kerja tambahan apa pun akan memperlambatnya.</p>
      <p><b>Tidur</b> adalah alat pemulihan yang terpenting. Hormon pertumbuhan dilepas terutama saat tidur lelap, mendukung perbaikan jaringan; tidur memulihkan sistem saraf dan fungsi kekebalan. Orang dewasa butuh sekitar ${M.SLEEP.adult[0]}–${M.SLEEP.adult[1]} jam semalam dan remaja ${M.SLEEP.teen[0]}–${M.SLEEP.teen[1]}. Tidur yang terlalu sedikit memperburuk waktu reaksi, daya tahan, suasana hati, dan pengambilan keputusan, dan dikaitkan dengan lebih banyak cedera dan penyakit. Tidur siang, jam tidur yang konsisten, serta membatasi layar dan kafein di sore hari membantu.</p>
      <p>Nutrisi dan rehidrasi (halaman sebelumnya) melengkapi gambaran pemulihan.</p>`,
    cam: { target: [ST.lactate, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'active', look: {}, scene: 'lactate',
    fig: "Pemulihan aktif dibandingkan pasif",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Perendaman air dingin dan strategi lain", sub: "apa yang ditunjukkan dan tidak ditunjukkan oleh bukti",
    body: `
      <p class="lede">Perendaman air es lazim dilakukan setelah pertandingan. Buktinya nyata tetapi terbatas, dan bergantung pada tujuannya.</p>
      <p>Protokol yang umum adalah merendam tubuh sampai pinggang atau dada dalam air bersuhu ${M.CWI.range[0]}–${M.CWI.range[1]} °C selama ${M.CWI.dur[0]}–${M.CWI.dur[1]} menit (pada gambar: ${M.CWI.temp} °C selama ${M.CWI.min} menit). Mekanisme yang diusulkan: pendinginan menurunkan suhu jaringan dan memperlambat hantaran saraf (nyeri berkurang); pembuluh darah di kaki menyempit, yang mungkin membatasi pembengkakan; dan tekanan air mendorong cairan dari kaki kembali ke jantung.</p>
      <ul>
        <li><b>Yang cenderung ditunjukkan studi:</b> perendaman air dingin dapat mengurangi nyeri otot dan kelelahan yang dirasakan dalam sehari atau dua hari berikutnya, dan mungkin membantu performa ketika pertandingan berdekatan.</li>
        <li><b>Yang tidak ditunjukkan dengan jelas:</b> efek besar atau konsisten pada seberapa cepat fungsi otot sebenarnya pulih; banyak studi berskala kecil, dan atlet tahu apakah mereka direndam atau tidak, sehingga efek plasebo sulit disingkirkan.</li>
        <li><b>Kemungkinan biayanya:</b> perendaman air dingin secara rutin tepat setelah latihan beban ternyata mengurangi peningkatan jangka panjang pada ukuran dan kekuatan otot, kemungkinan dengan meredam peradangan dan pensinyalan yang mendorong adaptasi.</li>
      </ul>
      <p>Jadi cara ini lebih cocok untuk turnamen dan jadwal pertandingan yang padat daripada blok latihan yang bertujuan adaptasi. <b>Pakaian kompresi</b> dan <b>pijat</b> menunjukkan efek kecil pada nyeri dan pemulihan yang dirasakan. Tak satu pun menggantikan tidur, makanan, dan istirahat yang terencana.</p>`,
    cam: { target: [ST.cold, 4.4, 0], az: -14, el: 14, dist: 40 }, lit: 'water', look: {}, scene: 'cold',
    fig: "Mandi es",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Overtraining", sub: "ketika pemulihan tidak mengimbangi",
    body: `
      <p class="lede">Latihan keras memang dimaksudkan untuk menimbulkan kelelahan jangka pendek. Masalah dimulai ketika beban terus melebihi kapasitas untuk pulih.</p>
      ${tbl(['state', "performa pulih dalam"], M.OVER.map(o => [o.name, o.back]))}
      <ul>
        <li><b>Overreaching fungsional</b> adalah periode beban berlebih yang terencana dan singkat: performa turun, lalu mengalami superkompensasi setelah beberapa hari latihan yang lebih ringan. Ini bagian dari periodisasi yang baik.</li>
        <li><b>Overreaching non-fungsional</b> berlangsung lebih lama: butuh berminggu-minggu hingga berbulan-bulan untuk pulih, tanpa peningkatan di akhir.</li>
        <li><b>Sindrom overtraining</b> adalah penurunan performa jangka panjang meskipun sudah istirahat, berlangsung berbulan-bulan atau lebih.</li>
      </ul>
      <p>Tandanya antara lain performa turun meskipun berlatih, kelelahan yang menetap dan kaki terasa berat, gangguan suasana hati (mudah marah, motivasi rendah, depresi), tidur yang buruk, sering terkena infeksi, hilangnya nafsu makan dan berat badan, serta perubahan denyut jantung istirahat atau variabilitas denyut jantung. Tidak ada satu tes pun yang memastikannya; penyebab lain (penyakit, ketersediaan energi rendah, anemia) harus disingkirkan.</p>
      <p>Pencegahan: periodisasikan latihan dengan minggu pemulihan, naikkan beban bertahap, makan cukup, tidur cukup, dan <b>pantau</b>: beban latihan dan RPE, kuesioner suasana hati, tidur, dan denyut jantung istirahat. Pengobatannya adalah istirahat, kadang berbulan-bulan, itulah sebabnya mencegahnya sangat penting.</p>`,
    cam: { target: [ST.over, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'ots', look: {}, scene: 'over',
    fig: "Tiga hasil dari satu blok latihan berat",
  },
];

const link = k => { const c = M.CHAIN.find(x => x.key === k); return { text: `${c.name} (${c.side}): ${c.is}.`, facts: () => [["kelelahan di sini adalah", c.side]] }; };
const rs = k => { const p = plan(k); return { text: `${p.name} (ilustrasi).`, facts: s => { const t = trace(s, 'resynth', 0, M.RS.span); return [['hours', f(t, 1)], ['glycogen', `${Math.round(M.rsAt(p, t))} mmol/kg`]]; } }; };
const ov = k => { const o = M.OVER.find(x => x.key === k); return { text: `${o.name}: performa kembali dalam ${o.back} (ilustrasi).`, facts: () => [['lowest', `${f(Math.min(...Array.from({ length: 121 }, (_, i) => o.f(i / 10))), 2)} × awal`]] }; };
export const PLATES = {
  power: { text: "Daya puncak pada tiap sprint (hipotetis).", facts: () => [['highest', `${M.P_PEAK} W`], ['lowest', `${M.P_LOW} W`]] },
  index: { text: "Indeks kelelahan: seberapa jauh daya turun, sebagai % dari yang tertinggi.", facts: () => [["indeks kelelahan", `${f(M.FI, 1)}%`]] },
  brain: link('brain'), cord: link('cord'), neuron: link('neuron'), nmj: link('nmj'), fiber: link('fiber'),
  signals: { text: "Potensial aksi yang membawa dorongan. Pada kelelahan sentral, frekuensinya lebih jarang.", facts: () => [["penyebab sentral", M.CENTRAL.length], ["penyebab perifer", M.PERIPHERAL.length]] },
  sprint: { text: `Sprint habis-habisan ${M.PCR.sprint} s.`, facts: () => [["PCr tersisa", `${f(M.pcrEnd)}%`]] },
  pcrline: { text: "Fosfokreatin otot: terpakai saat sprint, dibangun kembali secara aerob saat pemulihan (ilustrasi).", facts: s => { const t = trace(s, 'pcr', 0, M.PCR.span); return [['time', `${Math.round(t)} s`], ['PCr', `${f(M.pcrAt(t))}%`]]; } },
  resttimes: { text: "Seberapa banyak PCr terpakai yang kembali setelah tiap istirahat.", facts: () => M.REST_TIMES.map(r => [`${r} s`, `${f(M.restored(r), 1)}%`]) },
  without: { text: "Glikogen otot pada perjalanan sepeda dengan air saja (ilustrasi).", facts: () => [["di titik “tembok” setelah", `sekitar ${Math.round(M.wallAt(M.GLY.without))} menit`]] },
  with: { text: `Glikogen otot dengan ${M.CARB_H} g karbohidrat per jam (ilustrasi).`, facts: () => [["di titik “tembok” setelah", `sekitar ${Math.round(M.wallAt(M.GLY.with))} menit`]] },
  wall: { text: "Tingkat di mana kecepatan harus turun.", facts: () => [['level', `${M.GLY.wall} mmol/kg`]] },
  cell: { text: "Sarkoplasma serabut otot, tempat glikolisis berjalan.", facts: () => [['buffers', "protein, fosfat, bikarbonat (dalam darah)"]] },
  hions: { text: "Ion hidrogen: digambar sebanding dengan konsentrasinya.", facts: s => { const ph = M.phAt(M.U(s, 'acid')); return [['pH', f(ph, 2)], ['[H⁺]', `${Math.round(M.hplus(ph))} nmol/L`]]; } },
  gauge: { text: "pH otot: skala logaritmik, jadi penurunan kecil berarti kenaikan besar H⁺.", facts: () => [['rest', f(M.PH.rest, 1)], ["akhir satu menit yang berat", f(M.PH.end, 1)], ["rasio H⁺", `${f(M.H_RATIO, 1)}×`]] },
  dry: { text: "Suhu inti tanpa cairan (ilustrasi).", facts: () => [["setelah 60 menit", `${f(M.coreAt(60, M.HEAT.dry), 1)} °C`], [`melewati ${M.HEAT.critical} °C pada `, `sekitar ${Math.round(M.critAt)} menit`]] },
  fluids: { text: "Suhu inti dengan minum untuk mengganti keringat (ilustrasi).", facts: () => [["setelah 60 menit", `${f(M.coreAt(60, M.HEAT.fluids), 1)} °C`]] },
  critical: { text: "Di sekitar suhu inti ini, otak mengurangi dorongan ke otot.", facts: () => [['about', `${M.HEAT.critical} °C`]] },
  fast: { text: `${M.EPOC_PHASES[0].name}: ${M.EPOC_PHASES[0].does}.`, facts: () => [["oksigen (gambar)", `${f(M.EP_FAST, 2)} L`], ['lasts', M.EPOC_PHASES[0].when]] },
  slow: { text: `${M.EPOC_PHASES[1].name}: ${M.EPOC_PHASES[1].does}.`, facts: () => [["oksigen (gambar)", `${f(M.EP_SLOW, 2)} L`], ['lasts', M.EPOC_PHASES[1].when]] },
  recvo2: { text: "Pengambilan oksigen saat pemulihan (hipotetis).", facts: () => [["pada akhir olahraga", `${f(M.vo2At(0), 1)} L/min`], ['resting', `${M.EP.rest} L/min`]] },
  early: rs('early'), late: rs('late'), low: rs('low'),
  full: { text: "Cadangan glikogen otot penuh (ilustrasi).", facts: () => [['level', `${M.RS.full} mmol/kg`]] },
  active: { text: "Pemulihan aktif: laktat darah turun lebih cepat (ilustrasi).", facts: () => [[`setelah ${M.LR.at} menit`, `${f(M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`]] },
  passive: { text: "Pemulihan pasif: diam beristirahat (ilustrasi).", facts: () => [[`setelah ${M.LR.at} menit`, `${f(M.lacAt(M.LR.at, M.LR.tauPassive), 1)} mmol/L`]] },
  mark20: { text: `${M.LR.at} menit setelah pemulihan dimulai.`, facts: () => [['difference', `${f(M.lacAt(M.LR.at, M.LR.tauPassive) - M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`]] },
  tub: { text: "Mandi es.", facts: () => [['water', `${M.CWI.range[0]}–${M.CWI.range[1]} °C`], ['time', `${M.CWI.dur[0]}–${M.CWI.dur[1]} menit`]] },
  water: { text: "Air dingin: dapat mengurangi nyeri sehari atau dua hari; pemakaian rutin setelah latihan kekuatan dapat menumpulkan peningkatan.", facts: () => [['here', `${M.CWI.temp} °C`]] },
  athlete: { text: "Terendam sampai pinggang.", facts: () => [['time', `${M.CWI.min} min`]] },
  ripples: { text: "Riak di permukaan.", facts: () => [['moves', "saat atlet mulai tenang"]] },
  thermo: { text: "Suhu air.", facts: () => [['reading', `${M.CWI.temp} °C`]] },
  for: ov('for'), nfor: ov('nfor'), ots: ov('ots'),
};
