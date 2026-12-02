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
    kicker: "Bab 5", title: "Pemakanan dan sistem tenaga", sub: "air, bahan api, dan cara otot menghasilkan ATP-nya",
    body: `
      <p class="lede">Seorang atlet bergerak dengan air dan makanan. Air mengangkut, menyejukkan dan melindungi; makanan membekalkan bahan api yang diubah oleh tiga sistem tenaga menjadi ATP, satu-satunya tenaga yang boleh digunakan oleh otot.</p>
      <p>Air ialah kira-kira ${100 * M.TBW_FRAC}% daripada jisim badan orang dewasa: ${f(M.TBW)} L pada orang dewasa ${M.BM} kg. Peratusannya lebih rendah pada orang yang mempunyai lebih banyak lemak badan (tisu adipos mengandungi sedikit air) dan lebih tinggi pada bayi. Ia terletak dalam dua petak utama, dipisahkan oleh membran sel:</p>
      ${tbl(['compartment', 'volume', 'where'], M.COMPART.slice(0, 3).map(c => [c.name, `${f(c.L, 1)} L`, c.is]))}
      <p><b>Cecair intrasel</b> kaya dengan kalium; <b>cecair ekstrasel</b> (cecair interstisium dan plasma) kaya dengan natrium dan klorida. Air bergerak bebas antara keduanya melalui osmosis, ke arah sisi yang mempunyai lebih banyak zarah terlarut, jadi badan mengawal ke mana air pergi dengan mengawal <b>elektrolitnya</b>.</p>
      <p>Air dalam badan ialah <b>medium pengangkutan</b> (plasma membawa glukosa, oksigen, hormon dan haba), <b>penyejuk</b> (peluh yang tersejat dari kulit membawa haba pergi), <b>pelincir</b> (cecair sinovia dalam sendi), <b>bahan tindak balas</b> (tindak balas hidrolisis) dan <b>pelindung</b> (di sekeliling otak dan saraf tunjang).</p>
      <p>Bab ini mengikuti air dahulu (imbangan, peluh, dehidrasi), kemudian makanan (makronutrien, mikronutrien, pembekalan tenaga), kemudian sistem tenaga yang mengubah bahan api menjadi ATP.</p>`,
    cam: { target: [ST.body, 4.6, 0], az: -8, el: 10, dist: 50 }, lit: 'icf', look: {}, scene: 'body',
    fig: "Tempat air badan berada",
  },
  {
    kicker: "A.2.1 · IB SEHS", title: "Imbangan air", sub: "air masuk sama dengan air keluar, dikekalkan oleh rasa dahaga dan buah pinggang",
    body: `
      <p class="lede">Dalam sehari badan mengambil air kira-kira sebanyak yang hilang. Ketika rehat, bagi orang dewasa tipikal, kedua-dua belah mencapai kira-kira ${M.IN_TOT} mL.</p>
      ${tbl(["air masuk", 'mL', '%', "air keluar", 'mL', '%'], M.OUT.map((o, i) => { const x = M.IN[i]; return [x ? x.name : '', x ? x.mL : '', x ? M.pct(x.mL, M.IN_TOT) : '', o.name, o.mL, M.pct(o.mL, M.OUT_TOT)]; }))}
      <p><b>Air metabolik</b> dihasilkan oleh respirasi aerobik, apabila oksigen mengambil hidrogen di hujung rantai pengangkutan elektron. <b>Kehilangan tidak ketara</b> ialah air yang tersejat dari kulit dan keluar bersama nafas tanpa kita sedari.</p>
      <p><b>Buah pinggang</b> ialah pengawal atur utama. Apabila plasma menjadi lebih pekat (selepas berpeluh, atau tanpa minum), osmoreseptor dalam <b>hipotalamus</b> mengesannya. Ia mencetuskan <b>dahaga</b>, dan pituitari posterior merembeskan <b>hormon antidiuretik (ADH)</b>, yang menyebabkan duktus pengumpul buah pinggang menyerap semula lebih banyak air: lebih sedikit urin, dan lebih pekat. Apabila isi padu darah menurun, <b>aldosteron</b> daripada korteks adrenal menyebabkan buah pinggang mengekalkan lebih banyak natrium, dan air mengikutinya.</p>
      <p><b>Elektrolit</b> (natrium, kalium, klorida, kalsium, magnesium) ialah ion yang terlarut dalam cecair badan. Ia membawa cas untuk impuls saraf dan pengecutan otot serta menentukan ke mana air pergi. Peluh membawa natrium dan klorida bersamanya, jadi peluh yang banyak menghilangkan elektrolit serta air.</p>
      <p>Dalam senaman, bahagian keluaran paling banyak berubah: peluh, beberapa ratus mL sehari ketika rehat, boleh mencecah lebih daripada satu liter sejam.</p>`,
    cam: { target: [ST.balance, 6.2, 0], az: -6, el: 8, dist: 52 }, lit: 'output', look: {}, scene: 'balance',
    fig: "Air masuk, air keluar",
  },
  {
    kicker: "A.2.1 · IB SEHS", title: "Mengukur kehilangan peluh", sub: "kadar peluh daripada penimbang berat bilik air",
    body: `
      <p class="lede">Cara paling mudah untuk mengukur kehilangan peluh ialah menimbang atlet sebelum dan selepas senaman. Hampir semua perubahan jangka pendek dalam jisim badan ialah air, dan 1 kg air ialah 1 L.</p>
      <p>Seorang pelari andaian, dikeringkan dengan tuala dan ditimbang dalam pakaian ringan yang sama, berlari selama ${M.RUNW.hours} j:</p>
      ${tbl(['', ''], [["jisim sebelum", `${f(M.RUNW.pre, 1)} kg`], ["jisim selepas", `${f(M.RUNW.post, 1)} kg`], ["diminum semasa berlari", `${M.RUNW.drink} L`], ["air kencing yang dikeluarkan", `${M.RUNW.urine} L`]])}
      <div class="eq">${tex(String.raw`\text{sweat loss} = \Delta\text{mass} + \text{fluid drunk} - \text{urine} = ${f(M.MASS_LOSS, 1)} + ${M.RUNW.drink} - ${M.RUNW.urine} = ${f(M.SWEAT_L, 2)}\ \text{L}`)}</div>
      <div class="eq">${tex(String.raw`\text{sweat rate} = \frac{${f(M.SWEAT_L, 2)}\ \text{L}}{${M.RUNW.hours}\ \text{h}} = ${f(M.SWEAT_RATE, 1)}\ \text{L/h} \qquad \text{mass lost} = \frac{${f(M.MASS_LOSS, 1)}}{${f(M.RUNW.pre, 1)}} = ${f(M.LOSS_PCT, 1)}\%`)}</div>
      <p>Minuman dan urin mesti dikira: pelari itu berpeluh lebih banyak daripada yang ditunjukkan oleh penimbang sahaja. Kehilangan ${f(M.LOSS_PCT, 1)}% jisim badan sedikit di bawah ${M.DEHYD_PCT}% iaitu paras apabila prestasi ketahanan biasanya mula terjejas.</p>
      <p>Peluh juga membawa natrium. Pada ${M.RUNW.naSweat} mmol/L yang tipikal (ia berbeza beberapa kali ganda antara individu), ${f(M.SWEAT_L, 2)} L peluh mengandungi ${f(M.NA_MMOL)} mmol, kira-kira ${f(M.NA_MG / 1000, 1)} g natrium.</p>
      <p>Untuk menghidrat semula selepas senaman, atlet dinasihatkan minum kira-kira ${M.REPLACE[0]}–${M.REPLACE[1]} L bagi setiap kg yang hilang, lebih daripada yang hilang kerana urin terus mengalir semasa mereka minum: di sini ${f(M.REPLACE[0] * M.MASS_LOSS, 1)}–${f(M.REPLACE[1] * M.MASS_LOSS, 1)} L, dengan sedikit natrium untuk membantu badan menahannya.</p>
      <p>Kadar peluh berjulat dari kurang 0.5 hingga lebih 2 L/j, meningkat dengan haba, kelembapan, keamatan, saiz badan dan penyesuaian kepada haba, itulah sebabnya ukuran peribadi lebih baik daripada peraturan umum.</p>`,
    cam: { target: [ST.sweat, 5.0, 0], az: -10, el: 10, dist: 42 }, lit: 'sweatdrops', look: {}, scene: 'sweat',
    fig: "Ditimbang sebelum dan selepas",
  },
  {
    kicker: "A.2.1 · IB SEHS", title: "Dehidrasi dan hiponatremia", sub: "terlalu sedikit air, dan terlalu banyak",
    body: `
      <p class="lede">Natrium plasma biasanya berada antara ${M.NA.lo} dan ${M.NA.hi} mmol/L. Kehilangan air lebih cepat daripada natrium dan plasma menjadi pekat; minum air jauh lebih banyak daripada yang hilang dan ia menjadi cair. Dalam kedua-dua kes, air merentasi membran sel, dan sel berubah saiz.</p>
      <p><b>Dehidrasi</b> ialah kekurangan air badan. Kehilangan lebih daripada kira-kira ${M.DEHYD_PCT}% jisim badan menjejaskan prestasi ketahanan dan tumpuan. Kesannya:</p>
      <ul>
        <li>isi padu plasma menurun, jadi <b>isi padu strok menurun</b> dan kadar denyutan jantung meningkat untuk mengekalkan keluaran kardium (<b>hanyutan kardiovaskular</b>);</li>
        <li>aliran darah ke kulit dan peluh menurun, jadi <b>suhu teras naik</b> lebih cepat dan risiko penyakit haba bertambah;</li>
        <li>senaman terasa lebih berat (penilaian tahap usaha yang dirasai lebih tinggi); urin gelap dan sedikit; dahaga, sakit kepala dan pening menyusul.</li>
      </ul>
      <p>Plasma yang pekat menarik air <i>keluar daripada</i> sel: dalam rajah, pada ${M.NA.dehyd} mmol/L, sel mengecut kepada ${Math.round(100 * M.cellVol(M.NA.dehyd))}% daripada isi padunya.</p>
      <p><b>Hiponatremia</b> ialah natrium plasma di bawah ${M.NA.lo} mmol/L. Dalam sukan, ia kebanyakannya datang daripada <b>minum lebih banyak daripada yang dipeluhkan</b> sepanjang acara yang panjang, selalunya oleh pelari yang lebih perlahan yang minum di setiap stesen dan menamatkan acara dengan lebih berat daripada ketika bermula; natrium yang hilang dalam peluh menambahkannya. Plasma yang cair mendorong air <i>masuk ke dalam</i> sel: pada ${M.NA.severe} mmol/L sel membengkak kepada ${Math.round(100 * M.cellVol(M.NA.severe))}%. Dalam tengkorak tiada ruang untuk membengkak, jadi tandanya ialah sakit kepala, loya, kekeliruan dan, dalam kes teruk, sawan, koma dan kematian.</p>
      <p>Perlindungan terhadap kedua-duanya adalah sama: ketahui kadar peluh anda, minum untuk menggantikan kehilangan tetapi tidak melebihinya (bertambah jisim semasa acara ialah tanda amaran), dan ambil natrium dalam acara yang panjang.</p>`,
    cam: { target: [ST.cell, 4.6, 0], az: -6, el: 8, dist: 48 }, lit: 'cell', look: {}, scene: 'cell',
    fig: "Sel dalam plasma yang pekat dan cair",
  },
  {
    kicker: "A.2.2 · IB SEHS", title: "Makronutrien", sub: "karbohidrat, lemak dan protein, dan tenaga dalam setiap satu",
    body: `
      <p class="lede">Makronutrien dimakan dalam gram, dan ia membekalkan semua tenaga badan.</p>
      ${tbl(['macronutrient', "tenaga bagi setiap gram", "disimpan sebagai", "kegunaan utama"], M.MACROS.map(m => [m.name, `${m.kcal} kcal (${m.kJ} kJ)`, m.store, m.use]))}
      <ul>
        <li><b>Karbohidrat</b> dibina daripada gula (C, H dan O): monosakarida (glukosa, fruktosa, galaktosa), disakarida (sukrosa, laktosa, maltosa) dan polisakarida (kanji dalam tumbuhan, glikogen dalam haiwan, dan serat, yang tidak dapat kita cerna).</li>
        <li><b>Lemak</b> kebanyakannya trigliserida: gliserol dengan tiga asid lemak. Asid lemak tepu tidak mempunyai ikatan ganda dua C=C; asid lemak tak tepu mempunyai satu atau lebih.</li>
        <li><b>Protein</b> ialah rantai asid amino; daripada 20, sembilan adalah perlu, bermakna ia mesti datang daripada makanan.</li>
      </ul>
      <p>Tenaga dalam sesuatu hidangan ialah gram setiap satu didarab dengan tenaganya setiap gram. Hidangan pasta andaian dengan ${M.MEAL.carb} g karbohidrat, ${M.MEAL.fat} g lemak dan ${M.MEAL.protein} g protein:</p>
      <div class="eq">${tex(String.raw`E = ${M.MEAL.carb}\times ${mac('carb').kcal} + ${M.MEAL.fat}\times ${mac('fat').kcal} + ${M.MEAL.protein}\times ${mac('protein').kcal} = ${M.mealKcal('carb')} + ${M.mealKcal('fat')} + ${M.mealKcal('protein')} = ${M.MEAL_KCAL}\ \text{kcal}`)}</div>
      <p>Itu ialah ${M.MEAL_KCAL} × ${M.KJ_PER_KCAL} ≈ ${f(M.MEAL_KJ)} kJ. Karbohidrat memberikan ${share('carb')}% tenaga, lemak ${share('fat')}% dan protein ${share('protein')}%, walaupun karbohidrat empat kali ganda lebih banyak daripada lemak mengikut jisim: lemak mengandungi lebih daripada dua kali ganda tenaga setiap gram.</p>
      <p>Air, serat, vitamin dan mineral tidak membekalkan tenaga. Alkohol membekalkan kira-kira 7 kcal setiap gram tetapi tiada nutrien.</p>`,
    cam: { target: [ST.macros, 3.4, 0], az: -8, el: 12, dist: 46 }, lit: 'fat', look: {}, scene: 'macros',
    fig: "Tenaga dalam satu hidangan",
  },
  {
    kicker: "A.2.2 · IB SEHS HL", title: "Mikronutrien dan mikrobiom usus", sub: "kuantiti kecil yang penting, dan mikrob yang memakan serat",
    body: `
      <p class="lede">Mikronutrien diperlukan dalam miligram atau mikrogram dan tidak membekalkan tenaga, namun tenaga tidak dapat dibebaskan tanpanya.</p>
      <p><b>Vitamin</b> bersifat organik. Vitamin larut lemak (A, D, E, K) disimpan dalam hati dan lemak; vitamin larut air (kumpulan B dan C) tidak banyak disimpan, jadi ia diperlukan secara tetap. <b>Mineral</b> ialah unsur bukan organik: makromineral seperti kalsium, natrium, kalium dan magnesium, dan unsur surih seperti besi, zink dan iodin.</p>
      ${tbl(['micronutrient', 'role', "jika kekurangan"], M.MICRO.map(m => [m.name, m.role, m.low]))}
      <p>Atlet paling kerap kekurangan besi (terutamanya atlet ketahanan wanita), vitamin D (berlatih di dalam bangunan, musim sejuk) dan kalsium (apabila pengambilan tenaga terlalu rendah). Diet yang pelbagai diutamakan; suplemen masuk akal apabila kekurangan didiagnosis.</p>
      <p><b>Mikrobiom usus</b> ialah komuniti berjuta-juta juta mikrob, kebanyakannya bakteria, yang hidup dalam usus besar. Ia <b>menapai serat</b> yang tidak dapat dicerna oleh enzim kita sendiri, menghasilkan <b>asid lemak rantai pendek</b> (asetat, propionat dan butirat). Butirat ialah bahan api utama bagi sel yang melapisi kolon; asid lemak rantai pendek membantu mengekalkan dinding usus sebagai sawar yang rapat dan mempengaruhi imuniti serta keradangan.</p>
      <p>Diet yang kaya dengan serat yang pelbagai menyokong mikrobiom yang lebih pelbagai, dan senaman yang tetap dikaitkan dengan kepelbagaian yang lebih besar. Senaman yang sangat lama atau panas mengalihkan darah daripada usus, yang boleh menjadikan lapisannya lebih bocor dan menyebabkan gangguan perut dalam acara ketahanan. Bukti tentang suplemen probiotik pada atlet masih bercampur.</p>`,
    cam: { target: [ST.gut, 4.0, 0], az: -10, el: 14, dist: 46 }, lit: 'microbes', look: {}, scene: 'gut',
    fig: "Mikrob memakan serat",
  },
  {
    kicker: "A.2.2 · IB SEHS", title: "Memberi bahan api untuk kesihatan dan prestasi", sub: "pemuatan karbohidrat, masa pengambilan, dan protein",
    body: `
      <p class="lede">Untuk kesihatan, diet seimbang mendapat kebanyakan tenaganya daripada karbohidrat (kebanyakannya bijirin penuh, buah dan sayur), mengehadkan lemak tepu, gula tambahan dan garam, dan termasuk banyak serat. Atlet memerlukan makanan yang sama, dalam kuantiti yang sepadan dengan latihan mereka.</p>
      ${tbl(["beban latihan", "karbohidrat sehari"], M.CARB_DAY.map(c => [c.load, `${range(c.g)} g/kg`]))}
      <p>Simpanan glikogen adalah kecil: beberapa ratus gram dalam otot dan kira-kira 100 g dalam hati, cukup untuk kira-kira 90 minit senaman ketahanan yang berat. <b>Pemuatan karbohidrat</b> menaikkannya sebelum acara yang lebih panjang daripada ${M.LOADING.event} minit: kurangkan latihan dan makan ${range(M.LOADING.g)} g karbohidrat setiap kg jisim badan sehari selama ${range(M.LOADING.hours)} jam. Rajah menunjukkan keputusan ilustrasi, glikogen otot meningkat kepada kira-kira ${M.PEAK_X} kali ganda biasa.</p>
      <p>Bagi pelari ${M.ATH} kg, ${M.LOADING.g[0]} g/kg ialah ${M.ATH} × ${M.LOADING.g[0]} = ${M.LOAD_G} g sehari, ${M.LOAD_G} × 4 = ${M.LOAD_KCAL} kcal daripada karbohidrat sahaja. Setiap gram glikogen disimpan bersama kira-kira 3 g air, jadi atlet yang dimuatkan bertambah sedikit jisim.</p>
      <ul>
        <li><b>Sebelum:</b> hidangan karbohidrat ${range(M.PRE.g)} g/kg, ${range(M.PRE.h)} j sebelum acara, rendah lemak dan serat supaya ia cepat meninggalkan perut.</li>
        <li><b>Semasa:</b> ${range(M.DURING.g)} g karbohidrat sejam dalam acara selama 1 hingga ${M.DURING.longH} j; sehingga ${M.DURING.long} g/j selepas itu, daripada gula campuran (glukosa dan fruktosa menggunakan pengangkut usus yang berbeza).</li>
        <li><b>Selepas:</b> ${M.RECOVER.g[0]}–${M.RECOVER.g[1]} g/kg karbohidrat sejam bagi ${M.RECOVER.h} j pertama apabila sesi seterusnya tidak lama lagi, kerana glikogen dibina semula paling pantas sejurus selepas senaman.</li>
        <li><b>Protein:</b> ${M.PROTEIN.day[0]}–${M.PROTEIN.day[1]} g/kg sehari, diagihkan, dengan kira-kira ${M.PROTEIN.dose} g/kg (${f(M.PROT_DOSE)} g bagi pelari ini) sejurus selepas latihan dan setiap beberapa jam, untuk membaiki dan membina otot.</li>
      </ul>`,
    cam: { target: [ST.glycogen, 4.2, 0], az: -6, el: 6, dist: 46 }, lit: 'loaded', look: {}, scene: 'glycogen',
    fig: "Pemuatan karbohidrat",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "ATP dan sistem ATP–CP", sub: "mata wang tenaga, dan cara paling pantas untuk membinanya semula",
    body: `
      <p class="lede">Setiap pengecutan otot dibayar dengan ATP. Memecahkan fosfat hujungnya membebaskan tenaga yang digunakan oleh kepala miosin untuk hentaman kuasa.</p>
      <div class="eq">${tex(String.raw`\text{ATP} + \text{H}_2\text{O} \xrightarrow{\text{ATPase}} \text{ADP} + \text{P}_i + \text{energy}`)}</div>
      <p><b>ATP</b> (adenosin trifosfat) terdiri daripada adenina dan ribosa dengan rantai tiga fosfat. Otot hanya menyimpan cukup untuk kira-kira ${M.ATP_STORE_S} saat kerja sepenuh tenaga, jadi ATP mesti dibina semula daripada ADP secepat ia digunakan. Tiga sistem tenaga melakukannya; ia berbeza dalam kelajuan dan berapa lama ia bertahan.</p>
      <p>Yang paling pantas ialah <b>sistem ATP–CP</b> (sistem fosfokreatin). <b>Fosfokreatin (PCr)</b>, yang disimpan dalam sarkoplasma, menyerahkan fosfatnya terus kepada ADP, dimangkinkan oleh kreatin kinase:</p>
      <div class="eq">${tex(String.raw`\text{PCr} + \text{ADP} \xrightarrow{\text{creatine kinase}} \text{ATP} + \text{Cr}`)}</div>
      <ul>
        <li>Ia <b>anaerobik</b> dan mengambil satu langkah, jadi ia membekalkan ATP pada kadar tertinggi.</li>
        <li>Simpanan PCr adalah kecil: ia bertahan kira-kira ${M.PCR_S[0]}–${M.PCR_S[1]} s usaha maksimum (pecutan 100 m, lompatan, lontaran).</li>
        <li>Ia tidak meninggalkan hasil sampingan yang menyebabkan keletihan. PCr dibina semula secara aerobik semasa pemulihan: kira-kira separuh dalam ${M.PCR_HALF} s dan hampir semuanya dalam kira-kira ${M.PCR_FULL} minit.</li>
      </ul>
      <p>Masa pemulihan itulah sebab pecutan berulang dengan rehat singkat menjadi lebih perlahan, dan sebab suplemen kreatin, yang menaikkan simpanan PCr otot, paling membantu dalam usaha singkat berintensiti tinggi yang berulang.</p>`,
    cam: { target: [ST.atp + 1, 5.0, 0], az: -6, el: 8, dist: 44 }, lit: 'pcr', look: {}, scene: 'atp',
    fig: "ATP dipecahkan dan dibina semula",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "Glikolisis anaerob", sub: "glukosa kepada laktat, pantas tetapi singkat",
    body: `
      <p class="lede">Sistem kedua memecahkan glukosa tanpa memerlukan oksigen. Ia pantas, tetapi menghasilkan sedikit ATP bagi setiap glukosa dan hasil sampingannya terkumpul.</p>
      <p><b>Glikolisis</b> ialah rantai sepuluh langkah yang dikawal oleh enzim dalam sarkoplasma. Bahan apinya ialah glukosa daripada darah atau glikogen yang disimpan dalam otot, dan enzim pengawal selia utamanya ialah fosfofruktokinase (PFK).</p>
      <ol>${M.GLY_STEPS.map(x => `<li>${x.say}.</li>`).join('')}</ol>
      <p>Hasil bersihnya ialah <b>${M.GLY.net} ATP bagi setiap glukosa</b> (${M.GLY.fromGlycogen} bagi setiap unit glukosa yang diambil daripada glikogen, yang melangkau langkah pertama yang menggunakan ATP).</p>
      <p>Apabila penghantaran oksigen dan mitokondria tidak dapat mengimbangi kadar glikolisis, piruvat ditukar menjadi <b>laktat</b>. Itu membebaskan NAD⁺ supaya glikolisis dapat terus berjalan. Sistem ini mendominasi dalam usaha berintensiti tinggi dari kira-kira 10 saat hingga kira-kira 2 minit (larian 400 m, renang 100 m).</p>
      <p>Hadnya ialah keasidan. Ion hidrogen terkumpul bersama laktat dan merendahkan pH dalam otot, yang merencat enzim seperti PFK dan mengganggu pengecutan: satu punca keletihan dalam usaha yang berat. Laktat sendiri bukan bahan buangan: ia dibawa ke hati dan dibina semula menjadi glukosa, atau digunakan sebagai bahan api oleh jantung dan oleh gentian sentap perlahan.</p>`,
    cam: { target: [ST.glyco + 1.5, 4.6, 0], az: -6, el: 8, dist: 48 }, lit: 'lactate', look: {}, scene: 'glyco',
    fig: "Glukosa kepada laktat",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "Sistem aerobik", sub: "penguraian lengkap dalam mitokondria",
    body: `
      <p class="lede">Dengan oksigen, bahan api dipecahkan sepenuhnya menjadi karbon dioksida dan air, membebaskan jauh lebih banyak ATP, tetapi lebih perlahan.</p>
      ${tbl(['stage', 'where', "apa yang berlaku"], M.AERO_STAGES.map(x => [x.name, x.where, x.does]))}
      <ul>
        <li><b>Karbohidrat:</b> piruvat daripada glikolisis memasuki mitokondria. Satu glukosa menghasilkan kira-kira ${M.AERO.glucose} ATP keseluruhannya.</li>
        <li><b>Lemak:</b> asid lemak daripada trigliserida dipotong oleh pengoksidaan beta menjadi asetil KoA. Satu palmitat (16 karbon) menghasilkan kira-kira ${M.AERO.palmitate} ATP, tetapi memerlukan lebih banyak oksigen bagi setiap ATP berbanding glukosa. Jadi lemak ialah bahan api utama ketika rehat dan dalam senaman ringan, dan karbohidrat mengambil alih apabila keamatan meningkat.</li>
        <li><b>Protein:</b> biasanya beberapa peratus tenaga, lebih banyak lewat dalam senaman yang sangat panjang apabila glikogen semakin kurang.</li>
      </ul>
      <p>Oksigen ialah penerima elektron akhir di hujung rantai pengangkutan elektron, membentuk air. Tanpanya, rantai itu berhenti, begitu juga kitar Krebs.</p>
      <p>Sistem aerobik lambat mencapai kadar penuh, kerana penghantaran oksigen mesti meningkat dahulu, dan ia tidak dapat membekalkan ATP sepantas sistem anaerobik. Tetapi kapasitinya hampir tidak terhad (ia bertahan selagi ada bahan api) dan hasil sampingannya, karbon dioksida dan air, mudah disingkirkan. Ia membekalkan hampir semua tenaga untuk senaman yang berlangsung lebih daripada beberapa minit, dan untuk pemulihan.</p>`,
    cam: { target: [ST.aerobic, 4.8, 0], az: -8, el: 12, dist: 50 }, lit: 'atpout', look: {}, scene: 'aerobic',
    fig: "Satu mitokondrion sedang bekerja",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "Sistem tenaga bekerja bersama", sub: "sistem yang mana mendominasi bergantung pada keamatan dan tempoh",
    body: `
      <p class="lede">Ketiga-tiga sistem berjalan sepanjang masa. Apa yang berubah dengan keamatan dan tempoh usaha ialah bahagian yang dibekalkan oleh setiap satu.</p>
      ${tbl(['system', 'fuel', "kadar ATP", "bertahan (sekuat tenaga)", 'by-products', 'example'], M.SYSTEMS.map(x => [x.name, x.fuel, x.rate, x.lasts, x.by, x.ex]))}
      <p>Rajah menunjukkan bahagian anggaran dalam usaha sepenuh tenaga yang berlainan tempoh, daripada kajian yang dikaji semula oleh Gastin (2001). Walaupun pecutan ${M.GASTIN[0][0]} s memperoleh kira-kira ${M.GASTIN[0][1]}% tenaganya secara aerobik. Kedua-dua belah adalah sama pada kira-kira ${Math.round(M.CROSS)} s, dan menjelang ${M.GASTIN[M.GASTIN.length - 1][0]} s kira-kira ${M.GASTIN[M.GASTIN.length - 1][1]}% adalah aerobik.</p>
      <p>Untuk membaca nilai di antara titik yang diukur, lakukan interpolasi. Bagi usaha sepenuh tenaga ${M.WORKED_T} s, antara ${M.GASTIN[4][0]} s (${M.GASTIN[4][1]}%) dan ${M.GASTIN[5][0]} s (${M.GASTIN[5][1]}%):</p>
      <div class="eq">${tex(String.raw`${M.GASTIN[4][1]} + (${M.GASTIN[5][1]} - ${M.GASTIN[4][1]}) \times \frac{${M.WORKED_T} - ${M.GASTIN[4][0]}}{${M.GASTIN[5][0]} - ${M.GASTIN[4][0]}} \approx ${Math.round(M.aerobicPct(M.WORKED_T))}\%\ \text{aerobic}`)}</div>
      <p>jadi kira-kira ${100 - Math.round(M.aerobicPct(M.WORKED_T))}% datang daripada sistem ATP–CP dan glikolisis anaerobik bersama-sama.</p>
      <p>Sukan berselang mencampurkannya dalam beberapa saat. Dalam bola sepak atau bola keranjang, setiap pecutan bergantung pada sistem ATP–CP dan glikolisis, manakala sistem aerobik membina semula PCr dan membersihkan laktat dalam tempoh yang lebih santai, itulah sebabnya kecergasan aerobik yang tinggi membantu pemain mengulang pecutan mereka.</p>`,
    cam: { target: [ST.share, 4.4, 0], az: -6, el: 6, dist: 46 }, lit: 'anaer', look: {}, scene: 'share',
    fig: "Bahagian aerobik dan anaerobik",
  },
  {
    kicker: "A.2.3 · IB SEHS HL", title: "Titik infleksi laktat", sub: "tempat laktat darah mula meningkat",
    body: `
      <p class="lede">Laktat dihasilkan dan disingkirkan sepanjang masa. Pada keamatan rendah, penyingkiran mengimbangi dan laktat darah kekal hampir paras rehatnya; di atas keamatan tertentu, penghasilan mengatasi penyingkiran dan laktat meningkat dengan curam.</p>
      <p>Keamatan itu ialah <b>titik infleksi laktat (LIP)</b>, juga dipanggil ambang laktat. Ia dikesan dengan ujian berperingkat: laju meningkat pada setiap peringkat dan setitik darah diambil pada akhir setiap satu. Seorang pelari andaian:</p>
      ${tbl(["laju (km/j)", ...M.STAGES], [["laktat (mmol/L)", ...M.LAC.map(l => f(l, 1))]])}
      <p>Satu peraturan lazim meletakkan LIP pada peringkat pertama yang laktatnya ${M.LIP_RISE} mmol/L atau lebih di atas garis asas: di sini garis asas ialah ${f(M.LAC[0], 1)} mmol/L dan peringkat pertama pada atau di atas ${f(M.LAC[0] + M.LIP_RISE, 1)} ialah <b>${M.LIP_V} km/j</b> (${f(M.LAC[M.LIP_I], 1)} mmol/L). Penanda kedua, <b>permulaan pengumpulan laktat darah (OBLA)</b>, ialah keamatan apabila laktat mencapai ${M.OBLA} mmol/L yang tetap: kira-kira ${f(M.OBLA_V, 1)} km/j bagi pelari ini.</p>
      <p>Sebab ia meningkat: pada keamatan yang lebih tinggi, lebih banyak gentian glikolitik pantas direkrut, adrenalina mempercepat glikolisis, dan laktat dihasilkan lebih cepat daripada yang dapat diambil oleh hati, jantung dan gentian sentap perlahan.</p>
      <p>Pada orang yang tidak terlatih, LIP selalunya pada kira-kira 50–60% daripada VO₂maks; pada atlet ketahanan yang terlatih ia boleh mencapai 70–80% atau lebih. Latihan ketahanan menganjakkan lengkung ke kanan (lebih banyak mitokondrion dan kapilari, pembersihan laktat yang lebih baik), jadi atlet boleh mengekalkan kadar yang lebih pantas sebelum laktat dan H⁺ terkumpul. Jurulatih menggunakan LIP untuk menetapkan kadar perlumbaan dan zon latihan.</p>`,
    cam: { target: [ST.lactate, 4.2, 0], az: -6, el: 6, dist: 46 }, lit: 'lip', look: {}, scene: 'lactate',
    fig: "Satu ujian laktat berperingkat",
  },
  {
    kicker: "A.2.3 · IB SEHS HL", title: "Defisit oksigen dan EPOC", sub: "hutang oksigen dan bagaimana ia dibayar",
    body: `
      <p class="lede">Apabila senaman bermula, kerja itu memerlukan lebih banyak ATP serta-merta, tetapi pengambilan oksigen mengambil masa satu atau dua minit untuk naik memenuhinya. Selepas senaman berhenti, pengambilan kekal di atas paras rehat untuk seketika. Kedua-dua jurang itu kelihatan pada graf pengambilan oksigen.</p>
      <p>Seorang pelari andaian berehat pada ${M.OX.rest} L/min, kemudian berlari dengan stabil dari minit ${M.OX.t0} hingga minit ${M.OX.t1} pada kadar yang memerlukan ${M.OX.steady} L/min.</p>
      <ul>
        <li><b>Defisit oksigen</b> (biru) ialah perbezaan antara oksigen yang diperlukan dengan oksigen yang diambil pada permulaan, di sini kira-kira ${f(M.DEFICIT, 1)} L. Ia ditampung oleh sistem anaerobik (ATP yang disimpan, PCr dan glikolisis) dan oksigen yang disimpan pada mioglobin.</li>
        <li><b>Penggunaan oksigen berlebihan selepas senaman (EPOC)</b> (merah) ialah oksigen yang diambil melebihi paras rehat semasa pemulihan, di sini kira-kira ${f(M.EPOC, 1)} L sepanjang ${M.OX.end - M.OX.t1} minit yang ditunjukkan. EPOC lebih besar daripada defisit, kerana pemulihan mempunyai kos tambahan tersendiri.</li>
      </ul>
      ${tbl(['component', "oksigen di sini", "apa yang dibayarnya"], [["pantas (alaktasid)", `${f(M.EPOC_FAST, 1)} L, dalam 2 hingga 3 minit pertama`, "pensintesan semula ATP dan PCr; memuatkan semula mioglobin dengan oksigen"], ["perlahan (laktasid)", `${f(M.EPOC_SLOW, 1)} L, minit hingga jam`, "menukar dan menyingkirkan laktat; suhu badan, kadar denyutan jantung dan pernafasan yang meningkat; hormon seperti adrenalina; pensintesan semula glikogen"]])}
      <p>Semakin berat dan lama senaman, semakin besar dan lama EPOC. Atlet terlatih mencapai keadaan mantap lebih awal, kerana penghantaran oksigen mereka meningkat lebih cepat, jadi defisit yang terkumpul lebih kecil; dan mereka pulih lebih cepat.</p>`,
    cam: { target: [ST.epoc, 4.2, 0], az: -6, el: 6, dist: 46 }, lit: 'epoc', look: {}, scene: 'epoc',
    fig: "Defisit oksigen dan EPOC",
  },
];

const comp = k => { const c = M.COMPART.find(x => x.key === k); return { text: `${c.name}: ${c.is}.`, facts: () => [['amount', `${f(c.L, 1)} ${k === 'solids' ? 'kg' : 'L'}`], ["bahagian jisim badan", `${Math.round(100 * c.L / M.BM)}%`]] }; };
const macro = k => { const m = mac(k); return { text: `${m.name}: ${m.use}. Disimpan sebagai ${m.store}.`, facts: () => [['energy', `${m.kcal} kcal/g (${m.kJ} kJ/g)`], ["dalam hidangan", `${M.MEAL[k]} g → ${M.mealKcal(k)} kcal`]] }; };
export const PLATES = {
  person: { text: `Orang dewasa ${M.BM} kg: kira-kira ${100 * M.TBW_FRAC}% daripada jisim ialah air, diambil melalui minum dan makan dan hilang dalam urin, peluh dan nafas.`, facts: () => [["air badan", `${f(M.TBW)} L`]] },
  icf: comp('icf'), isf: comp('isf'), plasma: comp('plasma'), solids: comp('solids'),
  beam: { text: "Sepanjang sehari ketika rehat, air masuk dan air keluar seimbang; buah pinggang melaraskan urin untuk mengekalkannya.", facts: () => [["setiap sisi", `${M.IN_TOT} mL`]] },
  intake: { text: "Air masuk: minuman, air dalam makanan, dan air metabolik yang dihasilkan oleh respirasi aerobik.", facts: () => M.IN.map(x => [x.name, `${x.mL} mL`]) },
  output: { text: "Air keluar: urin, kehilangan tidak ketara daripada kulit dan paru-paru, peluh dan najis. Dalam senaman, peluh bertambah paling banyak.", facts: () => M.OUT.map(x => [x.name, `${x.mL} mL`]) },
  scale: { text: "Menimbang sebelum dan selepas senaman: perubahan itu hampir semuanya air, 1 kg bagi setiap liter.", facts: () => [['before', `${f(M.RUNW.pre, 1)} kg`], ['after', `${f(M.RUNW.post, 1)} kg`]] },
  athlete: { text: `Seorang pelari andaian, berlari selama ${M.RUNW.hours} j.`, facts: () => [["jisim hilang", `${f(M.MASS_LOSS, 1)} kg (${f(M.LOSS_PCT, 1)}%)`], ['urine', `${M.RUNW.urine} L`]] },
  sweatdrops: { text: "Peluh: jisim yang hilang, tambah cecair yang diminum, tolak urin.", facts: () => [["kehilangan peluh", `${f(M.SWEAT_L, 2)} L`], ["kadar peluh", `${f(M.SWEAT_RATE, 1)} L/h`], ["natrium yang hilang", `${f(M.NA_MMOL)} mmol`]] },
  bottle: { text: "Apa yang diminum semasa larian mesti ditambah semula: ia menggantikan sebahagian peluh.", facts: () => [['drunk', `${M.RUNW.drink} L`]] },
  bath: { text: "Cecair ekstrasel. Kepekatan natriumnya menentukan arah air merentasi membran sel.", facts: s => [["Na⁺ plasma sekarang", `${Math.round(M.naAt(M.U(s, 'cell')))} mmol/L`], ['normal', `${M.NA.lo}–${M.NA.hi} mmol/L`]] },
  cell: { text: "Sel bertindak seperti osmometer: isi padunya berubah secara songsang dengan kepekatan di luar. Dilukis pada empat kali ganda perubahan sebenar.", facts: s => [["isi padu sekarang", `${Math.round(100 * M.cellVol(M.naAt(M.U(s, 'cell'))))}%`]] },
  sodium: { text: "Natrium ialah ion utama di luar sel, jadi ia menentukan kepekatan yang diikuti oleh air.", facts: () => [["dehidrasi (rajah)", `${M.NA.dehyd} mmol/L`], ["hiponatremia di bawah", `${M.NA.lo} mmol/L`]] },
  waterflow: { text: "Air bergerak melalui osmosis ke arah sisi yang lebih pekat: keluar daripada sel dalam dehidrasi, masuk ke dalam sel dalam hiponatremia.", facts: s => { const n = M.naAt(M.U(s, 'cell')); return [['now', n > M.NA.normal + 0.5 ? "keluar daripada sel" : n < M.NA.normal - 0.5 ? "masuk ke dalam sel" : 'balanced']]; } },
  carb: macro('carb'), fat: macro('fat'), protein: macro('protein'),
  wall: { text: "Lapisan usus besar. Asid lemak rantai pendek menjadi bahan api bagi selnya dan mengekalkannya sebagai sawar yang rapat.", facts: () => [["bahan api utama sel kolon", 'butyrate']] },
  microbes: { text: "Mikrobiom usus: berjuta-juta juta mikrob, kebanyakannya bakteria, kebanyakannya dalam kolon. Diet yang pelbagai dan kaya serat menyokong kepelbagaian.", facts: () => [["mereka menghasilkan", "asid lemak rantai pendek, sesetengah vitamin (K, sesetengah B)"]] },
  fiber: { text: "Serat pemakanan: karbohidrat tumbuhan yang sampai ke kolon tanpa dicerna, tempat mikrob menapainya.", facts: () => [["terdapat dalam", "bijirin penuh, kacang, buah, sayur"]] },
  scfa: { text: "Asid lemak rantai pendek: asetat, propionat dan butirat, dihasilkan daripada penapaian serat.", facts: () => [['effects', "memberi bahan api kepada sel kolon; sawar usus; imuniti"]] },
  window: { text: `Pemuatan karbohidrat: ${range(M.LOADING.g)} g/kg sehari selama ${range(M.LOADING.hours)} j, dengan latihan dikurangkan, sebelum acara melebihi ${M.LOADING.event} min.`, facts: () => [[`atlet ${M.ATH} kg`, `${M.LOAD_G} g sehari atau lebih`]] },
  normal: { text: "Glikogen otot pada diet latihan biasa, merosot sedikit pada setiap hari latihan (ilustrasi).", facts: () => [['level', "1 × biasa"]] },
  loaded: { text: "Glikogen otot dengan pemuatan karbohidrat (ilustrasi).", facts: s => { const d = M.DAYS * smooth01(M.U(s, 'glycogen')); return [['day', f(d, 1)], ['diet', M.carbAt(d)], ['glycogen', `${f(M.glyAt(d), 2)} × normal`]]; } },
  atp: { text: "ATP: adenina, ribosa dan tiga fosfat. Ikatan kepada fosfat hujung dipecahkan untuk membebaskan tenaga.", facts: () => [["ATP yang tersimpan bertahan", `kira-kira ${M.ATP_STORE_S} s sepenuh tenaga`]] },
  pcr: { text: "Fosfokreatin menyerahkan fosfatnya kepada ADP dalam satu langkah: cara paling pantas untuk membina semula ATP.", facts: () => [['lasts', `kira-kira ${M.PCR_S[0]}–${M.PCR_S[1]} s sepenuh tenaga`], ['restored', `separuh dalam ${M.PCR_HALF} s; hampir semua dalam ${M.PCR_FULL} min`]] },
  energy: { text: "Tenaga yang dibebaskan apabila ATP dipecahkan menggerakkan hentaman kuasa miosin, pam kalsium dan pam natrium–kalium.", facts: s => [['now', M.ATP_STEPS[M.atpStep(M.U(s, 'atp'))].say]] },
  glucose: { text: "Glikolisis: satu glukosa 6-karbon dipecahkan kepada dua piruvat 3-karbon, kemudian, tanpa oksigen yang mencukupi, dua laktat.", facts: s => [['now', M.GLY_STEPS[M.glyStep(M.U(s, 'glyco'))].say]] },
  gatp: { text: `Glikolisis menggunakan ${M.GLY.used} ATP dan menghasilkan ${M.GLY.made}.`, facts: () => [["bersih bagi setiap glukosa", `${M.GLY.net} ATP`], ["bersih bagi setiap unit glikogen", `${M.GLY.fromGlycogen} ATP`]] },
  lactate: { text: "Pembentukan laktat menjana semula NAD⁺ supaya glikolisis dapat diteruskan. H⁺ yang terkumpul merendahkan pH otot.", facts: () => [['dominant', "kira-kira 10 s hingga 2 min usaha berat"]] },
  mito: { text: "Mitokondrion: tindak balas pautan, kitar Krebs dan pengoksidaan beta dalam matriks; rantai pengangkutan elektron pada krista.", facts: () => [['needs', 'oxygen']] },
  fuel: { text: "Bahan api untuk sistem aerobik: piruvat daripada glikolisis dan asid lemak daripada trigliserida.", facts: () => [["ATP bagi setiap glukosa", M.AERO.glucose], ["ATP bagi setiap palmitat", `about ${M.AERO.palmitate}`]] },
  oxygen: { text: "Oksigen mengambil elektron di hujung rantai, membentuk air; karbon dioksida keluar daripada tindak balas pautan dan kitar Krebs.", facts: () => [['by-products', "CO₂ dan air"]] },
  atpout: { text: "Sistem aerobik menghasilkan jauh lebih banyak ATP bagi setiap glukosa berbanding glikolisis sahaja, tetapi pada kadar yang lebih rendah.", facts: () => [["bagi setiap glukosa", `${M.AERO.glucose} berbanding ${M.GLY.net} ATP`]] },
  aerob: { text: "Bahagian aerobik tenaga dalam usaha sepenuh tenaga, mengikut tempohnya (anggaran, Gastin 2001).", facts: s => { const t = shareT(s); return [['effort', `${Math.round(t)} s`], ['aerobic', `${Math.round(M.aerobicPct(t))}%`]]; } },
  anaer: { text: "Bahagian anaerobik: sistem ATP–CP dan glikolisis anaerobik bersama-sama.", facts: s => { const t = shareT(s); return [['effort', `${Math.round(t)} s`], ['anaerobic', `${100 - Math.round(M.aerobicPct(t))}%`]]; } },
  cursor: { text: "Seret merentasi usaha dari pecutan hingga empat minit.", facts: () => [["separuh-separuh pada", `kira-kira ${Math.round(M.CROSS)} s`]] },
  stages: { text: "Laktat darah pada akhir setiap peringkat ujian berperingkat (pelari andaian).", facts: () => M.STAGES.map((v, i) => [`${v} km/h`, `${f(M.LAC[i], 1)} mmol/L`]).slice(0, 9) },
  lip: { text: "Titik infleksi laktat: keamatan apabila laktat darah mula meningkat dengan curam.", facts: () => [['here', `${M.LIP_V} km/h`], ["peraturan yang digunakan", `${M.LIP_RISE} mmol/L di atas garis asas`]] },
  obla: { text: `Permulaan pengumpulan laktat darah: keamatan apabila laktat mencapai ${M.OBLA} mmol/L.`, facts: () => [['here', `kira-kira ${f(M.OBLA_V, 1)} km/j`]] },
  need: { text: "Oksigen yang diperlukan oleh kerja: melonjak naik apabila larian bermula, dan turun semula apabila berhenti.", facts: () => [['running', `${M.OX.steady} L/min`], ['rest', `${M.OX.rest} L/min`]] },
  vo2: { text: "Pengambilan oksigen: ia ketinggalan pada permulaan dan menurun secara beransur-ansur selepas itu.", facts: s => { const t = epocT(s); return [['time', `${f(t, 1)} min`], ['uptake', `${f(M.vo2At(t), 2)} L/min`]]; } },
  deficit: { text: "Defisit oksigen: ditampung oleh ATP–CP, glikolisis dan oksigen mioglobin.", facts: () => [['size', `${f(M.DEFICIT, 2)} L`]] },
  epoc: { text: "EPOC: oksigen di atas paras rehat semasa pemulihan. Komponen cepat dahulu, komponen perlahan selepas itu.", facts: () => [["jumlah yang ditunjukkan", `${f(M.EPOC, 2)} L`], ['fast', `${f(M.EPOC_FAST, 2)} L`], ['slow', `${f(M.EPOC_SLOW, 2)} L`]] },
};
function smooth01(u) { return 0.999 * M.smooth(0.03, 0.85, u); }
function shareT(s) { return 10 + (M.SPAN - 10) * Math.sin(Math.PI * M.U(s, 'share')) ** 2; }
function epocT(s) { return M.OX.end * 0.999 * M.smooth(0.02, 0.86, M.U(s, 'epoc')); }
