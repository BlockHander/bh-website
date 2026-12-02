// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const mac = k => M.MACROS.find(m => m.key === k);
const share = k => Math.round(100 * M.mealKcal(k) / M.MEAL_KCAL);
const sys = k => M.SYSTEMS.find(x => x.key === k);
const range = a => `${a[0]}–${a[1]}`;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Gizi dan sistem energi", sub: "air, bahan bakar, dan cara otot membuat ATP-nya",
    body: `
      <p class="lede">Seorang atlet berjalan dengan air dan makanan. Air mengangkut, mendinginkan, dan melindungi; makanan menyediakan bahan bakar yang diubah tiga sistem energi menjadi ATP, satu-satunya energi yang dapat dipakai otot.</p>
      <p>Air sekitar ${100 * M.TBW_FRAC}% dari massa tubuh orang dewasa: ${f(M.TBW)} L pada orang dewasa ${M.BM} kg. Porsinya lebih rendah pada orang dengan lemak tubuh lebih banyak (jaringan adiposa menampung sedikit air) dan lebih tinggi pada bayi. Air berada di dua kompartemen utama, yang dipisahkan oleh membran sel:</p>
      ${tbl(['compartment', 'volume', 'where'], M.COMPART.slice(0, 3).map(c => [c.name, `${f(c.L, 1)} L`, c.is]))}
      <p><b>Cairan intraseluler</b> kaya kalium; <b>cairan ekstraseluler</b> (cairan interstisial dan plasma) kaya natrium dan klorida. Air bergerak bebas di antara keduanya secara osmosis, menuju sisi yang memiliki lebih banyak partikel terlarut, sehingga tubuh mengendalikan ke mana air pergi dengan mengendalikan <b>elektrolitnya</b>.</p>
      <p>Air di dalam tubuh adalah <b>medium transpor</b> (plasma membawa glukosa, oksigen, hormon, dan panas), <b>pendingin</b> (keringat yang menguap dari kulit membawa pergi panas), <b>pelumas</b> (cairan sinovial di sendi), <b>pereaksi</b> (reaksi hidrolisis), dan <b>bantalan</b> (di sekeliling otak dan sumsum tulang belakang).</p>
      <p>Bab ini mengikuti air terlebih dahulu (keseimbangan, keringat, dehidrasi), lalu makanan (makronutrien, mikronutrien, pengisian energi), kemudian sistem energi yang mengubah bahan bakar menjadi ATP.</p>
`,
    cam: { target: [ST.body, 4.6, 0], az: -8, el: 10, dist: 50 }, lit: 'icf', look: {}, scene: 'body',
    fig: "Di mana air tubuh berada",
  },
  {
    kicker: "A.2.1 · IB SEHS", title: "Keseimbangan air", sub: "air masuk sama dengan air keluar, dijaga oleh rasa haus dan ginjal",
    body: `
      <p class="lede">Dalam sehari, tubuh menerima air hampir sebanyak yang hilang. Saat istirahat, untuk orang dewasa pada umumnya, kedua sisi mencapai sekitar ${M.IN_TOT} mL.</p>
      ${tbl(["air masuk", 'mL', '%', "air keluar", 'mL', '%'], M.OUT.map((o, i) => { const x = M.IN[i]; return [x ? x.name : '', x ? x.mL : '', x ? M.pct(x.mL, M.IN_TOT) : '', o.name, o.mL, M.pct(o.mL, M.OUT_TOT)]; }))}
      <p><b>Air metabolik</b> dihasilkan oleh respirasi aerobik, ketika oksigen menerima hidrogen di ujung rantai transpor elektron. <b>Kehilangan tak kasatmata</b> adalah air yang menguap dari kulit dan keluar bersama napas tanpa kita sadari.</p>
      <p><b>Ginjal</b> adalah pengatur utama. Ketika plasma menjadi lebih pekat (setelah berkeringat, atau tanpa minum), osmoreseptor di <b>hipotalamus</b> mendeteksinya. Osmoreseptor memicu <b>rasa haus</b>, dan hipofisis posterior melepaskan <b>hormon antidiuretik (ADH)</b>, yang membuat tubulus pengumpul ginjal menyerap kembali lebih banyak air: urine lebih sedikit, dan lebih pekat. Ketika volume darah turun, <b>aldosteron</b> dari korteks adrenal membuat ginjal menahan lebih banyak natrium, dan air mengikutinya.</p>
      <p><b>Elektrolit</b> (natrium, kalium, klorida, kalsium, magnesium) adalah ion yang larut dalam cairan tubuh. Elektrolit membawa muatan untuk impuls saraf dan kontraksi otot serta menentukan ke mana air pergi. Keringat membawa natrium dan klorida, sehingga berkeringat banyak menghilangkan elektrolit dan juga air.</p>
      <p>Saat berolahraga, sisi pengeluaran yang paling berubah: keringat, beberapa ratus mL sehari saat istirahat, bisa mencapai lebih dari satu liter per jam.</p>
`,
    cam: { target: [ST.balance, 6.2, 0], az: -6, el: 8, dist: 52 }, lit: 'output', look: {}, scene: 'balance',
    fig: "Air masuk, air keluar",
  },
  {
    kicker: "A.2.1 · IB SEHS", title: "Mengukur kehilangan keringat", sub: "laju keringat dari timbangan badan",
    body: `
      <p class="lede">Cara paling sederhana mengukur kehilangan keringat adalah menimbang atlet sebelum dan sesudah berolahraga. Hampir seluruh perubahan massa tubuh dalam jangka pendek adalah air, dan 1 kg air sama dengan 1 L.</p>
      <p>Seorang pelari hipotetis, dikeringkan dengan handuk dan ditimbang dengan pakaian ringan yang sama, berlari selama ${M.RUNW.hours} jam:</p>
      ${tbl(['', ''], [["massa sebelum", `${f(M.RUNW.pre, 1)} kg`], ["massa sesudah", `${f(M.RUNW.post, 1)} kg`], ["diminum selama berlari", `${M.RUNW.drink} L`], ["urine yang keluar", `${M.RUNW.urine} L`]])}
      <div class="eq">${tex(String.raw`\text{sweat loss} = \Delta\text{mass} + \text{fluid drunk} - \text{urine} = ${f(M.MASS_LOSS, 1)} + ${M.RUNW.drink} - ${M.RUNW.urine} = ${f(M.SWEAT_L, 2)}\ \text{L}`)}</div>
      <div class="eq">${tex(String.raw`\text{sweat rate} = \frac{${f(M.SWEAT_L, 2)}\ \text{L}}{${M.RUNW.hours}\ \text{h}} = ${f(M.SWEAT_RATE, 1)}\ \text{L/h} \qquad \text{mass lost} = \frac{${f(M.MASS_LOSS, 1)}}{${f(M.RUNW.pre, 1)}} = ${f(M.LOSS_PCT, 1)}\%`)}</div>
      <p>Minuman dan urine harus dihitung: pelari itu berkeringat lebih banyak daripada yang ditunjukkan timbangan saja. Kehilangan ${f(M.LOSS_PCT, 1)}% massa tubuh sedikit di bawah ${M.DEHYD_PCT}%, ambang saat performa daya tahan biasanya mulai terganggu.</p>
      <p>Keringat juga membawa natrium. Pada ${M.RUNW.naSweat} mmol/L yang lazim (bervariasi beberapa kali lipat antarorang), ${f(M.SWEAT_L, 2)} L keringat mengandung ${f(M.NA_MMOL)} mmol, sekitar ${f(M.NA_MG / 1000, 1)} g natrium.</p>
      <p>Untuk rehidrasi setelah berolahraga, atlet dianjurkan minum sekitar ${M.REPLACE[0]}–${M.REPLACE[1]} L untuk setiap kg yang hilang, lebih banyak daripada yang hilang karena urine terus keluar selama minum: di sini ${f(M.REPLACE[0] * M.MASS_LOSS, 1)}–${f(M.REPLACE[1] * M.MASS_LOSS, 1)} L, dengan sedikit natrium untuk membantu tubuh menahannya.</p>
      <p>Laju berkeringat berkisar dari kurang dari 0.5 sampai lebih dari 2 L/jam, naik bersama panas, kelembapan, intensitas, ukuran tubuh, dan aklimatisasi panas, itulah sebabnya pengukuran pribadi lebih baik daripada aturan umum.</p>
`,
    cam: { target: [ST.sweat, 5.0, 0], az: -10, el: 10, dist: 42 }, lit: 'sweatdrops', look: {}, scene: 'sweat',
    fig: "Ditimbang sebelum dan sesudah",
  },
  {
    kicker: "A.2.1 · IB SEHS", title: "Dehidrasi dan hiponatremia", sub: "terlalu sedikit air, dan terlalu banyak",
    body: `
      <p class="lede">Natrium plasma normalnya berada di antara ${M.NA.lo} dan ${M.NA.hi} mmol/L. Kehilangan air lebih cepat daripada natrium membuat plasma pekat; minum air jauh lebih banyak daripada yang hilang membuatnya encer. Dalam kedua kasus air melintasi membran sel, dan ukuran sel berubah.</p>
      <p><b>Dehidrasi</b> adalah defisit air tubuh. Kehilangan lebih dari sekitar ${M.DEHYD_PCT}% massa tubuh mengganggu performa daya tahan dan konsentrasi. Efeknya:</p>
      <ul>
        <li>volume plasma turun, sehingga <b>volume sekuncup turun</b> dan denyut jantung naik untuk mempertahankan curah jantung (<b>pergeseran kardiovaskular</b>);</li>
        <li>aliran darah kulit dan keringat turun, sehingga <b>suhu inti naik</b> lebih cepat dan risiko penyakit panas bertambah;</li>
        <li>olahraga terasa lebih berat (penilaian tingkat kerja yang dirasakan lebih tinggi); urine gelap dan sedikit; rasa haus, sakit kepala, dan pusing menyusul.</li>
      </ul>
      <p>Plasma yang pekat menarik air <i>keluar dari</i> sel: pada gambar, pada ${M.NA.dehyd} mmol/L, sebuah sel menyusut menjadi ${Math.round(100 * M.cellVol(M.NA.dehyd))}% dari volumenya.</p>
      <p><b>Hiponatremia</b> adalah natrium plasma di bawah ${M.NA.lo} mmol/L. Dalam olahraga, hiponatremia sebagian besar berasal dari <b>minum lebih banyak daripada yang dikeluarkan lewat keringat</b> selama lomba panjang, sering terjadi pada pelari yang lebih lambat yang minum di setiap pos dan finis dengan berat lebih besar daripada saat mulai; natrium yang hilang dalam keringat menambahnya. Plasma yang encer mendorong air <i>masuk ke dalam</i> sel: pada ${M.NA.severe} mmol/L sebuah sel membengkak menjadi ${Math.round(100 * M.cellVol(M.NA.severe))}%. Di dalam tengkorak tidak ada ruang untuk membengkak, sehingga tandanya adalah sakit kepala, mual, kebingungan, dan, pada kasus berat, kejang, koma, dan kematian.</p>
      <p>Perlindungan terhadap keduanya sama: ketahui laju berkeringatmu, minum untuk mengganti yang hilang tetapi jangan melebihinya (bertambahnya massa selama lomba adalah tanda peringatan), dan konsumsi natrium pada lomba yang panjang.</p>
`,
    cam: { target: [ST.cell, 4.6, 0], az: -6, el: 8, dist: 48 }, lit: 'cell', look: {}, scene: 'cell',
    fig: "Sebuah sel dalam plasma pekat dan encer",
  },
  {
    kicker: "A.2.2 · IB SEHS", title: "Makronutrien", sub: "karbohidrat, lemak, dan protein, serta energi di dalam masing-masing",
    body: `
      <p class="lede">Makronutrien dimakan dalam satuan gram, dan menyediakan seluruh energi tubuh.</p>
      ${tbl(['macronutrient', "energi per gram", "disimpan sebagai", "kegunaan utama"], M.MACROS.map(m => [m.name, `${m.kcal} kkal (${m.kJ} kJ)`, m.store, m.use]))}
      <ul>
        <li><b>Karbohidrat</b> dibangun dari gula (C, H, dan O): monosakarida (glukosa, fruktosa, galaktosa), disakarida (sukrosa, laktosa, maltosa), dan polisakarida (pati pada tumbuhan, glikogen pada hewan, dan serat, yang tidak bisa kita cerna).</li>
        <li><b>Lemak</b> sebagian besar adalah trigliserida: gliserol dengan tiga asam lemak. Asam lemak jenuh tidak memiliki ikatan rangkap C=C; asam lemak tak jenuh memiliki satu atau lebih.</li>
        <li><b>Protein</b> adalah rantai asam amino; dari 20 jenisnya, sembilan bersifat esensial, artinya harus berasal dari makanan.</li>
      </ul>
      <p>Energi dalam sebuah hidangan adalah gram masing-masing dikali energi per gramnya. Sebuah hidangan pasta hipotetis dengan ${M.MEAL.carb} g karbohidrat, ${M.MEAL.fat} g lemak, dan ${M.MEAL.protein} g protein:</p>
      <div class="eq">${tex(String.raw`E = ${M.MEAL.carb}\times ${mac('carb').kcal} + ${M.MEAL.fat}\times ${mac('fat').kcal} + ${M.MEAL.protein}\times ${mac('protein').kcal} = ${M.mealKcal('carb')} + ${M.mealKcal('fat')} + ${M.mealKcal('protein')} = ${M.MEAL_KCAL}\ \text{kcal}`)}</div>
      <p>Itu adalah ${M.MEAL_KCAL} × ${M.KJ_PER_KCAL} ≈ ${f(M.MEAL_KJ)} kJ. Karbohidrat memberi ${share('carb')}% energi, lemak ${share('fat')}%, dan protein ${share('protein')}%, meskipun karbohidratnya empat kali lebih banyak daripada lemak menurut massa: lemak menyimpan energi lebih dari dua kali lipat per gram.</p>
      <p>Air, serat, vitamin, dan mineral tidak menyediakan energi. Alkohol menyediakan sekitar 7 kkal per gram tetapi tanpa nutrisi.</p>
`,
    cam: { target: [ST.macros, 3.4, 0], az: -8, el: 12, dist: 46 }, lit: 'fat', look: {}, scene: 'macros',
    fig: "Energi dalam sebuah hidangan",
  },
  {
    kicker: "A.2.2 · IB SEHS HL", title: "Mikronutrien dan mikrobioma usus", sub: "jumlah kecil yang penting, dan mikroba yang memakan serat",
    body: `
      <p class="lede">Mikronutrien dibutuhkan dalam miligram atau mikrogram dan tidak menyediakan energi, namun energi tidak dapat dilepaskan tanpa mereka.</p>
      <p><b>Vitamin</b> bersifat organik. Yang larut lemak (A, D, E, K) disimpan di hati dan lemak; yang larut air (kelompok B dan C) tidak banyak disimpan, sehingga dibutuhkan secara teratur. <b>Mineral</b> adalah unsur anorganik: makromineral seperti kalsium, natrium, kalium, dan magnesium, serta unsur renik seperti zat besi, seng, dan yodium.</p>
      ${tbl(['micronutrient', 'role', "jika kurang"], M.MICRO.map(m => [m.name, m.role, m.low]))}
      <p>Atlet paling sering kekurangan zat besi (terutama atlet daya tahan perempuan), vitamin D (berlatih di dalam ruangan, musim dingin), dan kalsium (ketika asupan energi terlalu rendah). Makanan yang bervariasi didahulukan; suplemen masuk akal ketika suatu defisiensi sudah didiagnosis.</p>
      <p><b>Mikrobioma usus</b> adalah komunitas triliunan mikroba, sebagian besar bakteri, yang hidup di usus besar. Mikroba itu <b>memfermentasi serat</b> yang tidak bisa dicerna enzim kita sendiri, menghasilkan <b>asam lemak rantai pendek</b> (asetat, propionat, dan butirat). Butirat adalah bahan bakar utama sel-sel yang melapisi kolon; asam lemak rantai pendek membantu menjaga dinding usus sebagai penghalang yang rapat dan memengaruhi kekebalan serta peradangan.</p>
      <p>Makanan yang kaya serat bervariasi mendukung mikrobioma yang lebih beragam, dan olahraga teratur dikaitkan dengan keragaman yang lebih besar. Olahraga yang sangat panjang atau panas mengalihkan darah dari usus, yang dapat membuat lapisannya lebih bocor dan menyebabkan gangguan perut pada lomba daya tahan. Bukti untuk suplemen probiotik pada atlet masih beragam.</p>
`,
    cam: { target: [ST.gut, 4.0, 0], az: -10, el: 14, dist: 46 }, lit: 'microbes', look: {}, scene: 'gut',
    fig: "Mikroba memakan serat",
  },
  {
    kicker: "A.2.2 · IB SEHS", title: "Pemenuhan bahan bakar untuk kesehatan dan performa", sub: "pengisian karbohidrat, waktu makan, dan protein",
    body: `
      <p class="lede">Demi kesehatan, pola makan seimbang mendapatkan sebagian besar energinya dari karbohidrat (terutama biji-bijian utuh, buah, dan sayuran), membatasi lemak jenuh, gula tambahan, dan garam, serta mencakup banyak serat. Atlet membutuhkan makanan yang sama, dalam jumlah yang disesuaikan dengan latihannya.</p>
      ${tbl(["beban latihan", "karbohidrat per hari"], M.CARB_DAY.map(c => [c.load, `${range(c.g)} g/kg`]))}
      <p>Cadangan glikogen kecil: beberapa ratus gram di otot dan sekitar 100 g di hati, cukup untuk sekitar 90 menit olahraga daya tahan yang berat. <b>Pengisian karbohidrat</b> menaikkannya sebelum lomba yang lebih panjang dari ${M.LOADING.event} menit: kurangi latihan dan makan ${range(M.LOADING.g)} g karbohidrat per kg massa tubuh per hari selama ${range(M.LOADING.hours)} jam. Gambar ini menunjukkan hasil ilustrasinya, glikogen otot naik sampai sekitar ${M.PEAK_X} kali normal.</p>
      <p>Untuk pelari ${M.ATH} kg, ${M.LOADING.g[0]} g/kg adalah ${M.ATH} × ${M.LOADING.g[0]} = ${M.LOAD_G} g sehari, ${M.LOAD_G} × 4 = ${M.LOAD_KCAL} kkal dari karbohidrat saja. Setiap gram glikogen disimpan bersama sekitar 3 g air, sehingga atlet yang terisi penuh bertambah sedikit massanya.</p>
      <ul>
        <li><b>Sebelum:</b> makanan karbohidrat ${range(M.PRE.g)} g/kg, ${range(M.PRE.h)} jam sebelum lomba, rendah lemak dan serat agar cepat keluar dari lambung.</li>
        <li><b>Selama:</b> ${range(M.DURING.g)} g karbohidrat per jam pada lomba 1 sampai ${M.DURING.longH} jam; sampai ${M.DURING.long} g/jam setelahnya, dari campuran gula (glukosa dan fruktosa memakai pengangkut usus yang berbeda).</li>
        <li><b>Sesudah:</b> ${M.RECOVER.g[0]}–${M.RECOVER.g[1]} g/kg karbohidrat per jam selama ${M.RECOVER.h} jam pertama bila sesi berikutnya sudah dekat, karena glikogen paling cepat dibangun kembali tepat setelah berolahraga.</li>
        <li><b>Protein:</b> ${M.PROTEIN.day[0]}–${M.PROTEIN.day[1]} g/kg sehari, disebar, dengan sekitar ${M.PROTEIN.dose} g/kg (${f(M.PROT_DOSE)} g untuk pelari ini) segera setelah latihan dan setiap beberapa jam, untuk memperbaiki dan membangun otot.</li>
      </ul>
`,
    cam: { target: [ST.glycogen, 4.2, 0], az: -6, el: 6, dist: 46 }, lit: 'loaded', look: {}, scene: 'glycogen',
    fig: "Pemuatan karbohidrat",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "ATP dan sistem ATP–CP", sub: "mata uang energi, dan cara tercepat membangunnya kembali",
    body: `
      <p class="lede">Setiap kontraksi otot dibayar dengan ATP. Melepas fosfat ujungnya membebaskan energi yang dipakai kepala miosin untuk langkah dayanya.</p>
      <div class="eq">${tex(String.raw`\text{ATP} + \text{H}_2\text{O} \xrightarrow{\text{ATPase}} \text{ADP} + \text{P}_i + \text{energy}`)}</div>
      <p><b>ATP</b> (adenosin trifosfat) adalah adenin dan ribosa dengan rantai tiga fosfat. Otot hanya menyimpan cukup ATP untuk sekitar ${M.ATP_STORE_S} detik kerja maksimal, sehingga ATP harus dibangun kembali dari ADP secepat ia dipakai. Tiga sistem energi melakukannya; ketiganya berbeda dalam kecepatan dan lamanya bertahan.</p>
      <p>Yang tercepat adalah <b>sistem ATP–CP</b> (sistem fosfokreatin). <b>Fosfokreatin (PCr)</b>, yang tersimpan di sarkoplasma, menyerahkan fosfatnya langsung kepada ADP, dikatalisis oleh kreatin kinase:</p>
      <div class="eq">${tex(String.raw`\text{PCr} + \text{ADP} \xrightarrow{\text{creatine kinase}} \text{ATP} + \text{Cr}`)}</div>
      <ul>
        <li>Sistem ini <b>anaerobik</b> dan hanya satu langkah, sehingga menyediakan ATP dengan laju tertinggi.</li>
        <li>Cadangan PCr kecil: bertahan sekitar ${M.PCR_S[0]}–${M.PCR_S[1]} s usaha maksimal (sprint 100 m, lompatan, lemparan).</li>
        <li>Sistem ini tidak meninggalkan produk sampingan yang melelahkan. PCr dibangun kembali secara aerobik saat pemulihan: sekitar separuh dalam ${M.PCR_HALF} s dan hampir semuanya dalam sekitar ${M.PCR_FULL} menit.</li>
      </ul>
      <p>Waktu pemulihan itulah sebabnya sprint berulang dengan istirahat singkat menjadi lebih lambat, dan mengapa suplemen kreatin, yang menaikkan cadangan PCr otot, paling membantu pada usaha singkat berintensitas tinggi yang berulang.</p>
`,
    cam: { target: [ST.atp + 1, 5.0, 0], az: -6, el: 8, dist: 44 }, lit: 'pcr', look: {}, scene: 'atp',
    fig: "ATP dipecah dan dibangun kembali",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "Glikolisis anaerob", sub: "glukosa menjadi laktat, cepat tetapi singkat",
    body: `
      <p class="lede">Sistem kedua memecah glukosa tanpa membutuhkan oksigen. Sistem ini cepat, tetapi menghasilkan sedikit ATP per glukosa dan produk sampingannya menumpuk.</p>
      <p><b>Glikolisis</b> adalah rangkaian sepuluh langkah yang dikendalikan enzim di sarkoplasma. Bahan bakarnya adalah glukosa dari darah atau glikogen yang tersimpan di otot, dan enzim pengaturnya yang utama adalah fosfofruktokinase (PFK).</p>
      <ol>${M.GLY_STEPS.map(x => `<li>${x.say}.</li>`).join('')}</ol>
      <p>Hasil netonya adalah <b>${M.GLY.net} ATP per glukosa</b> (${M.GLY.fromGlycogen} per unit glukosa yang diambil dari glikogen, yang melewati langkah pertama yang memakai ATP).</p>
      <p>Ketika pasokan oksigen dan mitokondria tidak dapat mengimbangi laju glikolisis, piruvat diubah menjadi <b>laktat</b>. Itu membebaskan NAD⁺ sehingga glikolisis dapat terus berjalan. Sistem ini mendominasi pada usaha berintensitas tinggi dari sekitar 10 detik sampai sekitar 2 menit (lari 400 m, renang 100 m).</p>
      <p>Batasnya adalah keasaman. Ion hidrogen menumpuk bersama laktat dan menurunkan pH di otot, yang menghambat enzim seperti PFK dan mengganggu kontraksi: salah satu penyebab kelelahan pada usaha yang berat. Laktat sendiri bukan sampah: ia dibawa ke hati dan dibangun kembali menjadi glukosa, atau dipakai sebagai bahan bakar oleh jantung dan serat otot lambat.</p>
`,
    cam: { target: [ST.glyco + 1.5, 4.6, 0], az: -6, el: 8, dist: 48 }, lit: 'lactate', look: {}, scene: 'glyco',
    fig: "Glukosa menjadi laktat",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "Sistem aerobik", sub: "pemecahan lengkap di mitokondria",
    body: `
      <p class="lede">Dengan oksigen, bahan bakar dipecah sampai menjadi karbon dioksida dan air, melepaskan jauh lebih banyak ATP, tetapi lebih lambat.</p>
      ${tbl(['stage', 'where', "apa yang terjadi"], M.AERO_STAGES.map(x => [x.name, x.where, x.does]))}
      <ul>
        <li><b>Karbohidrat:</b> piruvat dari glikolisis masuk ke mitokondria. Satu glukosa menghasilkan sekitar ${M.AERO.glucose} ATP seluruhnya.</li>
        <li><b>Lemak:</b> asam lemak dari trigliserida dipotong oleh beta-oksidasi menjadi asetil KoA. Satu palmitat (16 karbon) menghasilkan sekitar ${M.AERO.palmitate} ATP, tetapi membutuhkan lebih banyak oksigen per ATP daripada glukosa. Karena itu lemak adalah bahan bakar utama saat istirahat dan olahraga ringan, dan karbohidrat mengambil alih seiring naiknya intensitas.</li>
        <li><b>Protein:</b> biasanya beberapa persen dari energi, lebih banyak di akhir olahraga yang sangat panjang ketika glikogen menipis.</li>
      </ul>
      <p>Oksigen adalah penerima elektron terakhir di ujung rantai transpor elektron, membentuk air. Tanpanya rantai berhenti, begitu pula siklus Krebs.</p>
      <p>Sistem aerobik lambat mencapai laju penuh, karena pasokan oksigen harus naik terlebih dahulu, dan tidak dapat menyediakan ATP secepat sistem anaerobik. Tetapi kapasitasnya praktis tak terbatas (bertahan selama bahan bakarnya ada) dan produk sampingannya, karbon dioksida dan air, mudah dibuang. Sistem ini menyediakan hampir seluruh energi untuk olahraga yang berlangsung lebih dari beberapa menit, dan untuk pemulihan.</p>
`,
    cam: { target: [ST.aerobic, 4.8, 0], az: -8, el: 12, dist: 50 }, lit: 'atpout', look: {}, scene: 'aerobic',
    fig: "Sebuah mitokondria yang bekerja",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "Sistem energi yang bekerja bersama", sub: "sistem mana yang dominan bergantung pada intensitas dan lamanya",
    body: `
      <p class="lede">Ketiga sistem bekerja sepanjang waktu. Yang berubah menurut intensitas dan lamanya usaha adalah bagian yang disediakan masing-masing.</p>
      ${tbl(['system', 'fuel', "laju ATP", "bertahan (sekuat tenaga)", 'by-products', 'example'], M.SYSTEMS.map(x => [x.name, x.fuel, x.rate, x.lasts, x.by, x.ex]))}
      <p>Gambar ini menunjukkan perkiraan bagian pada usaha maksimal dengan lama berbeda, dari kajian studi oleh Gastin (2001). Bahkan sprint ${M.GASTIN[0][0]} s mendapatkan sekitar ${M.GASTIN[0][1]}% energinya secara aerobik. Kedua sisi seimbang pada sekitar ${Math.round(M.CROSS)} s, dan pada ${M.GASTIN[M.GASTIN.length - 1][0]} s sekitar ${M.GASTIN[M.GASTIN.length - 1][1]}% bersifat aerobik.</p>
      <p>Untuk membaca nilai di antara titik yang terukur, lakukan interpolasi. Untuk usaha maksimal ${M.WORKED_T} s, di antara ${M.GASTIN[4][0]} s (${M.GASTIN[4][1]}%) dan ${M.GASTIN[5][0]} s (${M.GASTIN[5][1]}%):</p>
      <div class="eq">${tex(String.raw`${M.GASTIN[4][1]} + (${M.GASTIN[5][1]} - ${M.GASTIN[4][1]}) \times \frac{${M.WORKED_T} - ${M.GASTIN[4][0]}}{${M.GASTIN[5][0]} - ${M.GASTIN[4][0]}} \approx ${Math.round(M.aerobicPct(M.WORKED_T))}\%\ \text{aerobic}`)}</div>
      <p>jadi sekitar ${100 - Math.round(M.aerobicPct(M.WORKED_T))}% berasal dari sistem ATP–CP dan glikolisis anaerobik bersama-sama.</p>
      <p>Olahraga intermiten memadukan ketiganya dalam hitungan detik. Dalam sepak bola atau bola basket, setiap sprint memakai sistem ATP–CP dan glikolisis, sementara sistem aerobik membangun kembali PCr dan membersihkan laktat pada saat yang lebih ringan, itulah sebabnya kebugaran aerobik yang tinggi membantu pemain mengulang sprint mereka.</p>
`,
    cam: { target: [ST.share, 4.4, 0], az: -6, el: 6, dist: 46 }, lit: 'anaer', look: {}, scene: 'share',
    fig: "Bagian aerobik dan anaerobik",
  },
  {
    kicker: "A.2.3 · IB SEHS HL", title: "Titik belok laktat", sub: "tempat laktat darah mulai naik",
    body: `
      <p class="lede">Laktat dibentuk dan dibuang sepanjang waktu. Pada intensitas rendah, pembuangan mengimbangi dan laktat darah tetap dekat tingkat istirahatnya; di atas intensitas tertentu, produksi mendahului pembuangan dan laktat naik curam.</p>
      <p>Intensitas itu adalah <b>titik belok laktat (LIP)</b>, disebut juga ambang laktat. Titik ini ditemukan dengan uji bertahap: kecepatan naik di tiap tahap dan setetes darah diambil di akhir masing-masing. Seorang pelari hipotetis:</p>
      ${tbl(["kecepatan (km/jam)", ...M.STAGES], [["laktat (mmol/L)", ...M.LAC.map(l => f(l, 1))]])}
      <p>Satu aturan yang umum menempatkan LIP pada tahap pertama ketika laktat ${M.LIP_RISE} mmol/L atau lebih di atas garis dasar: di sini garis dasarnya ${f(M.LAC[0], 1)} mmol/L dan tahap pertama yang mencapai ${f(M.LAC[0] + M.LIP_RISE, 1)} atau lebih adalah <b>${M.LIP_V} km/jam</b> (${f(M.LAC[M.LIP_I], 1)} mmol/L). Penanda kedua, <b>awal akumulasi laktat darah (OBLA)</b>, adalah intensitas ketika laktat mencapai ${M.OBLA} mmol/L yang tetap: sekitar ${f(M.OBLA_V, 1)} km/jam untuk pelari ini.</p>
      <p>Mengapa naik: pada intensitas lebih tinggi lebih banyak serat glikolitik cepat direkrut, adrenalin mempercepat glikolisis, dan laktat dibentuk lebih cepat daripada yang dapat diserap hati, jantung, dan serat otot lambat.</p>
      <p>Pada orang yang tidak terlatih, LIP sering berada pada sekitar 50–60% VO₂maks; pada atlet daya tahan terlatih bisa 70–80% atau lebih. Latihan daya tahan menggeser kurva ke kanan (lebih banyak mitokondria dan kapiler, pembersihan laktat yang lebih baik), sehingga atlet dapat mempertahankan kecepatan yang lebih tinggi sebelum laktat dan H⁺ menumpuk. Pelatih memakai LIP untuk menetapkan kecepatan lomba dan zona latihan.</p>
`,
    cam: { target: [ST.lactate, 4.2, 0], az: -6, el: 6, dist: 46 }, lit: 'lip', look: {}, scene: 'lactate',
    fig: "Uji bertahap laktat",
  },
  {
    kicker: "A.2.3 · IB SEHS HL", title: "Defisit oksigen dan EPOC", sub: "utang oksigen dan cara membayarnya",
    body: `
      <p class="lede">Ketika olahraga dimulai, kerja langsung membutuhkan lebih banyak ATP, tetapi pengambilan oksigen butuh satu atau dua menit untuk naik memenuhinya. Setelah olahraga berhenti, pengambilan tetap di atas tingkat istirahat untuk beberapa saat. Kedua selisih itu tampak pada grafik pengambilan oksigen.</p>
      <p>Seorang pelari hipotetis beristirahat pada ${M.OX.rest} L/menit, lalu berlari stabil dari menit ke-${M.OX.t0} sampai menit ke-${M.OX.t1} dengan kecepatan yang membutuhkan ${M.OX.steady} L/menit.</p>
      <ul>
        <li><b>Defisit oksigen</b> (biru) adalah selisih antara oksigen yang dibutuhkan dan oksigen yang diambil di awal, di sini sekitar ${f(M.DEFICIT, 1)} L. Defisit ini ditutup oleh sistem anaerobik (ATP tersimpan, PCr, dan glikolisis) dan oksigen yang tersimpan pada mioglobin.</li>
        <li><b>Konsumsi oksigen berlebih pascaolahraga (EPOC)</b> (merah) adalah oksigen yang diambil di atas tingkat istirahat saat pemulihan, di sini sekitar ${f(M.EPOC, 1)} L selama ${M.OX.end - M.OX.t1} menit yang ditampilkan. EPOC lebih besar daripada defisit, karena pemulihan memiliki biaya tambahan tersendiri.</li>
      </ul>
      ${tbl(['component', "oksigen di sini", "apa yang dibayarnya"], [["cepat (alaktasid)", `${f(M.EPOC_FAST, 1)} L, selama 2 sampai 3 menit pertama`, "sintesis ulang ATP dan PCr; mengisi kembali mioglobin dengan oksigen"], ["lambat (laktasid)", `${f(M.EPOC_SLOW, 1)} L, menit hingga jam`, "mengubah dan membuang laktat; suhu tubuh, denyut jantung, dan napas yang meningkat; hormon seperti adrenalin; sintesis ulang glikogen"]])}
      <p>Semakin berat dan lama olahraganya, semakin besar dan lama EPOC. Atlet terlatih mencapai keadaan tunak lebih cepat, karena pasokan oksigennya naik lebih cepat, sehingga defisit yang mereka kumpulkan lebih kecil; dan mereka pulih lebih cepat.</p>
`,
    cam: { target: [ST.epoc, 4.2, 0], az: -6, el: 6, dist: 46 }, lit: 'epoc', look: {}, scene: 'epoc',
    fig: "Defisit oksigen dan EPOC",
  },
];

const comp = k => { const c = M.COMPART.find(x => x.key === k); return { text: `${c.name}: ${c.is}.`, facts: () => [['amount', `${f(c.L, 1)} ${k === 'solids' ? 'kg' : 'L'}`], ["bagian dari massa tubuh", `${Math.round(100 * c.L / M.BM)}%`]] }; };
const macro = k => { const m = mac(k); return { text: `${m.name}: ${m.use}. Disimpan sebagai ${m.store}.`, facts: () => [['energy', `${m.kcal} kkal/g (${m.kJ} kJ/g)`], ["dalam hidangan", `${M.MEAL[k]} g → ${M.mealKcal(k)} kkal`]] }; };
export const PLATES = {
  person: { text: `Orang dewasa ${M.BM} kg: sekitar ${100 * M.TBW_FRAC}% massanya adalah air, yang masuk lewat minum dan makan serta keluar lewat urine, keringat, dan napas.`, facts: () => [["air tubuh", `${f(M.TBW)} L`]] },
  icf: comp('icf'), isf: comp('isf'), plasma: comp('plasma'), solids: comp('solids'),
  beam: { text: "Dalam sehari saat istirahat, air masuk dan air keluar seimbang; ginjal menyesuaikan urine untuk menjaganya.", facts: () => [["setiap sisi", `${M.IN_TOT} mL`]] },
  intake: { text: "Air masuk: minuman, air dalam makanan, dan air metabolik hasil respirasi aerobik.", facts: () => M.IN.map(x => [x.name, `${x.mL} mL`]) },
  output: { text: "Air keluar: urine, kehilangan tak kasatmata dari kulit dan paru-paru, keringat, dan tinja. Saat berolahraga, keringat yang paling bertambah.", facts: () => M.OUT.map(x => [x.name, `${x.mL} mL`]) },
  scale: { text: "Menimbang sebelum dan sesudah berolahraga: perubahannya hampir seluruhnya air, 1 kg untuk setiap liter.", facts: () => [['before', `${f(M.RUNW.pre, 1)} kg`], ['after', `${f(M.RUNW.post, 1)} kg`]] },
  athlete: { text: `Seorang pelari hipotetis, berlari ${M.RUNW.hours} jam.`, facts: () => [["massa yang hilang", `${f(M.MASS_LOSS, 1)} kg (${f(M.LOSS_PCT, 1)}%)`], ['urine', `${M.RUNW.urine} L`]] },
  sweatdrops: { text: "Keringat: massa yang hilang, ditambah cairan yang diminum, dikurangi urine.", facts: () => [["kehilangan keringat", `${f(M.SWEAT_L, 2)} L`], ["laju keringat", `${f(M.SWEAT_RATE, 1)} L/h`], ["natrium yang hilang", `${f(M.NA_MMOL)} mmol`]] },
  bottle: { text: "Yang diminum selama berlari harus ditambahkan kembali: ia menggantikan sebagian keringat.", facts: () => [['drunk', `${M.RUNW.drink} L`]] },
  bath: { text: "Cairan ekstraseluler. Konsentrasi natriumnya menentukan arah air melintasi membran sel.", facts: s => [["Na⁺ plasma saat ini", `${Math.round(M.naAt(M.U(s, 'cell')))} mmol/L`], ['normal', `${M.NA.lo}–${M.NA.hi} mmol/L`]] },
  cell: { text: "Sel berperilaku seperti osmometer: volumenya berubah berbanding terbalik dengan konsentrasi di luar. Digambar dengan perubahan empat kali lipat dari yang sebenarnya.", facts: s => [["volume sekarang", `${Math.round(100 * M.cellVol(M.naAt(M.U(s, 'cell'))))}%`]] },
  sodium: { text: "Natrium adalah ion utama di luar sel, sehingga ia menentukan konsentrasi yang diikuti air.", facts: () => [["dehidrasi (gambar)", `${M.NA.dehyd} mmol/L`], ["hiponatremia di bawah", `${M.NA.lo} mmol/L`]] },
  waterflow: { text: "Air bergerak secara osmosis menuju sisi yang lebih pekat: keluar dari sel pada dehidrasi, masuk ke sel pada hiponatremia.", facts: s => { const n = M.naAt(M.U(s, 'cell')); return [['now', n > M.NA.normal + 0.5 ? "keluar dari sel" : n < M.NA.normal - 0.5 ? "masuk ke sel" : 'balanced']]; } },
  carb: macro('carb'), fat: macro('fat'), protein: macro('protein'),
  wall: { text: "Lapisan usus besar. Asam lemak rantai pendek menjadi bahan bakar sel-selnya dan menjaganya sebagai penghalang yang rapat.", facts: () => [["bahan bakar utama sel kolon", 'butyrate']] },
  microbes: { text: "Mikrobioma usus: triliunan mikroba, sebagian besar bakteri, sebagian besar di kolon. Makanan bervariasi yang kaya serat mendukung keragamannya.", facts: () => [["mereka membuat", "asam lemak rantai pendek, beberapa vitamin (K, sebagian B)"]] },
  fiber: { text: "Serat makanan: karbohidrat tumbuhan yang mencapai kolon tanpa tercerna, tempat mikroba memfermentasinya.", facts: () => [["ditemukan pada", "gandum utuh, kacang-kacangan, buah, sayuran"]] },
  scfa: { text: "Asam lemak rantai pendek: asetat, propionat, dan butirat, dibuat dari fermentasi serat.", facts: () => [['effects', "bahan bakar sel kolon; sawar usus; imunitas"]] },
  window: { text: `Pengisian karbohidrat: ${range(M.LOADING.g)} g/kg sehari selama ${range(M.LOADING.hours)} jam, dengan latihan dikurangi, sebelum lomba lebih dari ${M.LOADING.event} menit.`, facts: () => [[`Atlet ${M.ATH} kg`, `${M.LOAD_G} g sehari atau lebih`]] },
  normal: { text: "Glikogen otot pada pola makan latihan biasa, turun sedikit setiap hari latihan (ilustrasi).", facts: () => [['level', "1 × normal"]] },
  loaded: { text: "Glikogen otot dengan pengisian karbohidrat (ilustrasi).", facts: s => { const d = M.DAYS * smooth01(M.U(s, 'glycogen')); return [['day', f(d, 1)], ['diet', M.carbAt(d)], ['glycogen', `${f(M.glyAt(d), 2)} × normal`]]; } },
  atp: { text: "ATP: adenin, ribosa, dan tiga fosfat. Ikatan pada fosfat ujung dipecah untuk melepaskan energi.", facts: () => [["ATP tersimpan bertahan", `sekitar ${M.ATP_STORE_S} s usaha maksimal`]] },
  pcr: { text: "Fosfokreatin menyerahkan fosfatnya kepada ADP dalam satu langkah: cara tercepat membangun kembali ATP.", facts: () => [['lasts', `sekitar ${M.PCR_S[0]}–${M.PCR_S[1]} s usaha maksimal`], ['restored', `separuh dalam ${M.PCR_HALF} s; hampir semua dalam ${M.PCR_FULL} menit`]] },
  energy: { text: "Energi yang dilepaskan saat ATP dipecah menggerakkan langkah daya miosin, pompa kalsium, dan pompa natrium–kalium.", facts: s => [['now', M.ATP_STEPS[M.atpStep(M.U(s, 'atp'))].say]] },
  glucose: { text: "Glikolisis: satu glukosa 6 karbon dipecah menjadi dua piruvat 3 karbon, lalu, tanpa oksigen yang cukup, dua laktat.", facts: s => [['now', M.GLY_STEPS[M.glyStep(M.U(s, 'glyco'))].say]] },
  gatp: { text: `Glikolisis memakai ${M.GLY.used} ATP dan membuat ${M.GLY.made}.`, facts: () => [["neto per glukosa", `${M.GLY.net} ATP`], ["neto per unit glikogen", `${M.GLY.fromGlycogen} ATP`]] },
  lactate: { text: "Pembentukan laktat meregenerasi NAD⁺ sehingga glikolisis dapat berlanjut. H⁺ yang menumpuk menurunkan pH otot.", facts: () => [['dominant', "sekitar 10 s sampai 2 menit usaha keras"]] },
  mito: { text: "Mitokondria: reaksi penghubung, siklus Krebs, dan beta-oksidasi di matriks; rantai transpor elektron di krista.", facts: () => [['needs', 'oxygen']] },
  fuel: { text: "Bahan bakar sistem aerobik: piruvat dari glikolisis dan asam lemak dari trigliserida.", facts: () => [["ATP per glukosa", M.AERO.glucose], ["ATP per palmitat", `about ${M.AERO.palmitate}`]] },
  oxygen: { text: "Oksigen menerima elektron di ujung rantai, membentuk air; karbon dioksida keluar dari reaksi penghubung dan siklus Krebs.", facts: () => [['by-products', "CO₂ dan air"]] },
  atpout: { text: "Sistem aerobik membuat jauh lebih banyak ATP per glukosa daripada glikolisis saja, tetapi dengan laju yang lebih rendah.", facts: () => [["per glukosa", `${M.AERO.glucose} dibanding ${M.GLY.net} ATP`]] },
  aerob: { text: "Bagian aerobik dari energi dalam usaha maksimal, menurut lamanya (perkiraan, Gastin 2001).", facts: s => { const t = shareT(s); return [['effort', `${Math.round(t)} s`], ['aerobic', `${Math.round(M.aerobicPct(t))}%`]]; } },
  anaer: { text: "Bagian anaerobik: sistem ATP–CP dan glikolisis anaerobik bersama-sama.", facts: s => { const t = shareT(s); return [['effort', `${Math.round(t)} s`], ['anaerobic', `${100 - Math.round(M.aerobicPct(t))}%`]]; } },
  cursor: { text: "Seret melalui usaha dari sprint sampai empat menit.", facts: () => [["separuh-separuh pada", `sekitar ${Math.round(M.CROSS)} s`]] },
  stages: { text: "Laktat darah pada akhir tiap tahap uji bertahap (pelari hipotetis).", facts: () => M.STAGES.map((v, i) => [`${v} km/h`, `${f(M.LAC[i], 1)} mmol/L`]).slice(0, 9) },
  lip: { text: "Titik belok laktat: intensitas ketika laktat darah mulai naik tajam.", facts: () => [['here', `${M.LIP_V} km/h`], ["aturan yang dipakai", `${M.LIP_RISE} mmol/L di atas garis dasar`]] },
  obla: { text: `Awal akumulasi laktat darah: intensitas ketika laktat mencapai ${M.OBLA} mmol/L.`, facts: () => [['here', `sekitar ${f(M.OBLA_V, 1)} km/jam`]] },
  need: { text: "Oksigen yang dibutuhkan kerja: naik seperti tangga saat berlari dimulai, dan turun saat berhenti.", facts: () => [['running', `${M.OX.steady} L/min`], ['rest', `${M.OX.rest} L/min`]] },
  vo2: { text: "Pengambilan oksigen: tertinggal di awal dan turun perlahan sesudahnya.", facts: s => { const t = epocT(s); return [['time', `${f(t, 1)} min`], ['uptake', `${f(M.vo2At(t), 2)} L/min`]]; } },
  deficit: { text: "Defisit oksigen: ditutup oleh ATP–CP, glikolisis, dan oksigen mioglobin.", facts: () => [['size', `${f(M.DEFICIT, 2)} L`]] },
  epoc: { text: "EPOC: oksigen di atas tingkat istirahat saat pemulihan. Komponen cepat dahulu, komponen lambat sesudahnya.", facts: () => [["total yang ditampilkan", `${f(M.EPOC, 2)} L`], ['fast', `${f(M.EPOC_FAST, 2)} L`], ['slow', `${f(M.EPOC_SLOW, 2)} L`]] },
};
function smooth01(u) { return 0.999 * M.smooth(0.03, 0.85, u); }
function shareT(s) { return 10 + (M.SPAN - 10) * Math.sin(Math.PI * M.U(s, 'share')) ** 2; }
function epocT(s) { return M.OX.end * 0.999 * M.smooth(0.02, 0.86, M.U(s, 'epoc')); }
