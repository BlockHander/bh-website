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
    kicker: "Bab 7 · IB SEHS HL", title: "Keletihan dan pemulihan", sub: "mengapa otot letih, dan bagaimana ia pulih",
    body: `
      <p class="lede"><b>Keletihan</b> ialah kejatuhan keupayaan menghasilkan daya atau kuasa, dicetuskan oleh senaman dan dipulihkan oleh rehat. Puncanya bergantung pada jenis senaman: pecutan memenatkan otot dengan cara yang berbeza daripada maraton.</p>
      <p>Ujian pecutan berulang menunjukkannya. Pemain hipotetik melakukan ${M.SPR.n} pecutan selama ${M.SPR.work} s dengan rehat ${M.SPR.rest} s di antaranya, dan kuasa puncak diukur pada setiap satu:</p>
      ${tbl(['sprint', ...M.POWER.map((_, i) => i + 1)], [["kuasa puncak (W)", ...M.POWER]])}
      <p><b>Indeks keletihan</b> meringkaskan berapa banyak kuasa jatuh:</p>
      <div class="eq">${tex(String.raw`\text{fatigue index} = \frac{\text{highest} - \text{lowest}}{\text{highest}} \times 100 = \frac{${M.P_PEAK} - ${M.P_LOW}}{${M.P_PEAK}} \times 100 = ${f(M.FI, 1)}\%`)}</div>
      <p>Kuasa jatuh paling pantas pada pecutan pertama, kerana simpanan fosfokreatina susut lebih cepat daripada rehat ${M.SPR.rest} s dapat membinanya semula, kemudian mendatar apabila sistem aerobik membekalkan lebih banyak tenaga. Pemain yang lebih cergas, dengan pemulihan PCr yang lebih pantas, mempunyai indeks keletihan yang lebih rendah.</p>
      <p>Bab ini memisahkan <b>di mana</b> keletihan timbul (pusat atau periferi), kemudian <b>apa</b> yang menyebabkannya (kehabisan PCr dan glikogen, H⁺, dehidrasi dan haba), kemudian bagaimana badan <b>pulih</b>, dan apa yang berlaku apabila pemulihan tidak mencukupi: terlebih latihan.</p>`,
    cam: { target: [ST.sprints, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'power', look: {}, scene: 'sprints',
    fig: "Pecutan berulang",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Keletihan pusat dan periferi", sub: "dalam sistem saraf, atau dalam otot itu sendiri",
    body: `
      <p class="lede">Daya memerlukan rantaian tidak terputus daripada otak ke jambatan silang. Keletihan boleh timbul di mana-mana sepanjangnya.</p>
      ${tbl(['link', 'type', 'role'], M.CHAIN.map(c => [c.name, c.side, c.is]))}
      <p><b>Keletihan pusat</b> ialah kejatuhan dorongan yang dihantar oleh sistem saraf kepada otot: lebih sedikit unit motor direkrut, menyala kurang kerap. Otot masih boleh mengecut lebih kuat jika dirangsang terus. Punca termasuk:</p>
      <ul>${M.CENTRAL.map(x => `<li>${x}</li>`).join('')}</ul>
      <p>Ia bersifat pelindung: otak mengurangkan dorongan sebelum otot atau suhu badan sampai ke keadaan berbahaya, itulah sebabnya keletihan dirasai sebelum keletihan sebenar, dan mengapa motivasi, muzik atau penonton boleh mengubah prestasi.</p>
      <p><b>Keletihan periferi</b> timbul pada atau melepasi simpang neuromuskular, dalam gentian otot itu sendiri. Punca termasuk:</p>
      <ul>${M.PERIPHERAL.map(x => `<li>${x}</li>`).join('')}</ul>
      <p>Dalam rajah, potensi tindakan (biru) membawa dorongan menuruni rantaian; pautan yang menyala bertukar antara tapak pusat dan periferi. Dalam kebanyakan senaman sebenar, kedua-duanya menyumbang.</p>`,
    cam: { target: [ST.chain, 4.6, 0], az: -8, el: 8, dist: 56 }, lit: 'fiber', look: {}, scene: 'chain',
    fig: "Otak ke otot",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Susutan fosfokreatina", sub: "keletihan akibat usaha maksimum yang singkat",
    body: `
      <p class="lede">Dalam usaha bersungguh-sungguh selama beberapa saat, ATP dibina semula terutamanya daripada fosfokreatina (PCr). Simpanannya kecil, dan apabila ia susut, kuasa jatuh.</p>
      <p>Dalam rajah ilustrasi, pecutan ${M.PCR.sprint} s meninggalkan kira-kira ${f(M.pcrEnd)}% PCr semasa rehat. Pemulihan adalah aerobik: mitokondria membina semula PCr menggunakan ATP daripada fosforilasi oksidatif, jadi ia memerlukan oksigen dan masa. Dengan separuh hayat kira-kira ${M.PCR.half} s, bahagian PCr yang digunakan yang kembali ialah</p>
      <div class="eq">${tex(String.raw`\text{restored} = 100\% \times \left(1 - 0.5^{\,t/${M.PCR.half}\,\text{s}}\right)`)}</div>
      ${tbl(['rest', ...M.REST_TIMES.map(r => `${r} s`)], [["% dipulihkan", ...M.REST_TIMES.map(r => f(M.restored(r), 1))]])}
      <p>Itulah sebabnya selang rehat dalam latihan pecutan adalah panjang (2–3 minit atau lebih) apabila tujuannya ialah kualiti, dan pendek apabila tujuannya ialah melatih toleransi keletihan. Fosfat tak organik (Pi), yang dibebaskan apabila PCr digunakan, juga terkumpul dan secara langsung mengurangkan daya jambatan silang, jadi ia menambah keletihan.</p>
      <p>Melatih sistem aerobik mempercepat pemulihan PCr, yang membantu pemain mengulang pecutan. Suplemen kreatina menaikkan simpanan PCr dan membantu dalam usaha berintensiti tinggi yang berulang.</p>`,
    cam: { target: [ST.pcr, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'pcrline', look: {}, scene: 'pcr',
    fig: "PCr digunakan dan dibina semula",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Susutan glikogen", sub: "keletihan akibat acara daya tahan yang panjang",
    body: `
      <p class="lede">Dalam senaman yang berlangsung lebih daripada kira-kira 90 minit pada kadar yang baik, had selalunya ialah bahan api: glikogen otot dan hati susut.</p>
      <ul>
      <li>Apabila <b>glikogen otot</b> jatuh, gentian tidak lagi dapat menjalankan glikolisis cukup pantas, dan pengoksidaan lemak tidak dapat membekalkan ATP dengan secepat itu. Kadar mesti turun: dalam larian maraton, “melanggar dinding”.</li>
      <li>Apabila <b>glikogen hati</b> jatuh, glukosa darah menurun (hipoglisemia). Otak bergantung pada glukosa, jadi ini menyebabkan keletihan <b>pusat</b>: pening, kurang tumpuan dan kehilangan dorongan.</li>
      </ul>
      <p>Dalam rajah ilustrasi, penunggang basikal yang minum air sahaja menghabiskan glikogen otot sehingga tahap “dinding” selepas kira-kira ${Math.round(M.wallAt(M.GLY.without))} minit. Mengambil ${M.CARB_H} g karbohidrat sejam mengekalkan glukosa darah dan menjimatkan sebahagian glikogen otot, melewatkannya sehingga kira-kira ${Math.round(M.wallAt(M.GLY.with))} minit.</p>
      <p>Kehabisan glikogen juga khusus mengikut gentian: gentian sentakan lambat kosong dahulu pada kadar sederhana; pecutan lewat merekrut gentian sentakan pantas yang glikogennya masih ada, sehingga ia juga habis.</p>
      <p>Pencegahan mengikut strategi pembekalan tenaga: latih sistem aerobik (lebih banyak lemak digunakan pada kadar tertentu), pemuatan karbohidrat sebelum acara panjang, makan karbohidrat sebelum dan semasa, dan atur rentak dengan sekata.</p>`,
    cam: { target: [ST.glycogen, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'without', look: {}, scene: 'glycogen',
    fig: "Glikogen dalam perjalanan berbasikal yang panjang",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "H⁺ dan asidosis", sub: "keletihan usaha keras yang berlangsung kira-kira satu minit",
    body: `
      <p class="lede">Apabila glikolisis anaerobik berjalan pantas, ion hidrogen terkumpul dalam otot lebih cepat daripada ia boleh disanggah atau dibuang, dan pH jatuh.</p>
      <p>pH ialah skala logaritma: [H⁺] = 10<sup>−pH</sup> mol/L. Dalam rajah hipotetik, pH otot jatuh daripada ${f(M.PH.rest, 1)} kepada ${f(M.PH.end, 1)}:</p>
      <div class="eq">${tex(String.raw`\frac{[\text{H}^+]_{${f(M.PH.end, 1)}}}{[\text{H}^+]_{${f(M.PH.rest, 1)}}} = 10^{\,${f(M.PH.rest, 1)} - ${f(M.PH.end, 1)}} = 10^{${f(M.PH.rest - M.PH.end, 1)}} \approx ${f(M.H_RATIO, 1)}`)}</div>
      <p>kejatuhan “hanya” ${f(M.PH.rest - M.PH.end, 1)} unit ialah ${f(M.H_RATIO, 1)} kali ganda ion hidrogen (${Math.round(M.hplus(M.PH.rest))} kepada ${Math.round(M.hplus(M.PH.end))} nmol/L).</p>
      <p>Bagaimana asidosis dianggap menyumbang kepada keletihan:</p>
      <ul>
      <li>ia merencat <b>fosfofruktokinase (PFK)</b>, melambatkan glikolisis;</li>
      <li>ia mengganggu pembebasan <b>kalsium</b> dan pengikatan kalsium kepada troponin, mengurangkan pembentukan jambatan silang;</li>
      <li>ia merangsang reseptor kesakitan, menambah rasa usaha (kesan pusat).</li>
      </ul>
      <p>Laktat itu sendiri tidak lagi dilihat sebagai punca: ia ialah bahan api, dan keletihan usaha sedemikian datang daripada H⁺ bersama fosfat tak organik. Bikarbonat dalam darah menyanggah H⁺ (dan suplemen natrium bikarbonat boleh membantu dalam acara 1–7 minit); latihan menaikkan kapasiti penyanggah otot dan keupayaannya membuang H⁺ dan laktat.</p>`,
    cam: { target: [ST.acid, 4.0, 0], az: -10, el: 10, dist: 48 }, lit: 'hions', look: {}, scene: 'acid',
    fig: "Satu gentian menjadi berasid",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Dehidrasi dan hipertermia", sub: "keletihan akibat bersenam dalam cuaca panas",
    body: `
      <p class="lede">Otot yang bersenam melepaskan kebanyakan tenaganya sebagai haba. Dalam keadaan panas dan lembap, kehilangan haba itu menjadi had, dan dehidrasi memburukkannya.</p>
      <ul>
      <li><b>Persaingan untuk darah:</b> darah diperlukan oleh otot dan oleh kulit untuk kehilangan haba. Apabila isi padu plasma jatuh dengan berpeluh, isi padu strok jatuh dan kadar denyutan jantung meningkat (hanyutan kardiovaskular); kurang darah yang boleh diperuntukkan untuk kedua-duanya.</li>
      <li><b>Kurang penyejukan:</b> atlet yang dehidrasi kurang berpeluh dan menghantar kurang darah ke kulit, jadi suhu teras naik lebih cepat.</li>
      <li><b>Brek pelindung:</b> apabila suhu teras dan otak menghampiri kira-kira ${M.HEAT.critical} °C, otak mengurangkan dorongan kepada otot: keletihan <b>pusat</b> yang melindungi daripada strok haba.</li>
      </ul>
      <p>Dalam rajah ilustrasi, pelari yang minum untuk menggantikan peluh mendatar hampir ${f(M.HEAT.fluids, 1)} °C selepas sejam, manakala pelari yang sama tanpa cecair naik melepasi ${M.HEAT.critical} °C selepas kira-kira ${Math.round(M.critAt)} minit.</p>
      <p>Glikogen juga digunakan lebih pantas dalam haba. Pencegahan: aklimatisasi (10–14 hari latihan dalam haba menaikkan isi padu plasma dan kadar peluh dan merendahkan suhu teras pada kadar tertentu), hidrat sebelum dan semasa, pra-sejuk (buburan ais, jaket penyejuk), dan laraskan kadar dan masa.</p>`,
    cam: { target: [ST.heat, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'dry', look: {}, scene: 'heat',
    fig: "Suhu teras dalam cuaca panas",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Pemulihan: EPOC", sub: "untuk apa oksigen tambahan selepas senaman",
    body: `
      <p class="lede">Selepas senaman, pengambilan oksigen kekal di atas tahap rehat selama beberapa minit hingga beberapa jam. Penggunaan oksigen lebihan selepas senaman (EPOC) ini membayar untuk memulihkan badan.</p>
      ${tbl(['component', 'when', "apa yang dipulihkannya"], M.EPOC_PHASES.map(p => [p.name, p.when, p.does]))}
      <p>Dalam rajah hipotetik, pengambilan jatuh daripada ${f(M.vo2At(0), 1)} L/min kembali ke arah ${M.EP.rest} L/min. Sepanjang ${M.EP.span} minit yang ditunjukkan, komponen pantas mengambil kira-kira ${f(M.EP_FAST, 1)} L oksigen dan komponen perlahan kira-kira ${f(M.EP_SLOW, 1)} L: komponen perlahan lebih kecil bagi setiap minit tetapi berlangsung jauh lebih lama.</p>
      <ul>
      <li><b>Komponen pantas</b> kebanyakannya tamat dalam 2–3 minit. Inilah sebabnya PCr sebahagian besarnya dipulihkan dalam beberapa minit rehat.</li>
      <li><b>Komponen perlahan</b> meliputi pembuangan laktat (kebanyakannya dioksidakan sebagai bahan api; sebahagian dibina semula menjadi glukosa dalam hati), kerja tambahan jantung dan otot pernafasan yang masih bekerja keras, suhu badan yang meningkat, dan kesan hormon seperti adrenalina. Selepas senaman yang panjang atau sangat intensif ia boleh berlangsung berjam-jam.</li>
      </ul>
      <p>Segala yang mempercepat badan kembali ke rehat, daripada penyejukan aktif hingga menyejuk dalam haba, memendekkan komponen perlahan.</p>`,
    cam: { target: [ST.epoc, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'fast', look: {}, scene: 'epoc',
    fig: "EPOC pantas dan perlahan",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Sintesis semula glikogen", sub: "pengisian semula bahan api mengambil masa sehari, dan masa penting",
    body: `
      <p class="lede">Selepas senaman ketahanan yang meletihkan, glikogen mengambil masa jauh lebih lama untuk dibina semula daripada PCr: kira-kira sehari dengan karbohidrat yang cukup, dan lebih lama tanpanya.</p>
      ${tbl(["selepas bersenam", "kadar (ilustrasi)", "kembali penuh"], M.RS_PLANS.map(p => [p.name, `${p.rate} mmol/kg/h${p.delay ? `, selepas ${p.delay} j pada kadar yang lebih rendah` : ''}`, M.rsHours(p) > M.RS.span ? `lebih daripada ${M.RS.span} j` : `kira-kira ${Math.round(M.rsHours(p))} j`]))}
      <p>Mengambil kadar ilustrasi ${plan('early').rate} mmol/kg sejam, daripada ${M.RS.from} kepada ${M.RS.full} mmol/kg mengambil masa</p>
      <div class="eq">${tex(String.raw`\frac{${M.RS.full} - ${M.RS.from}\ \text{mmol/kg}}{${plan('early').rate}\ \text{mmol/kg/h}} = ${f((M.RS.full - M.RS.from) / plan('early').rate)}\ \text{h}`)}</div>
      <ul>
      <li><b>Masa:</b> beberapa jam pertama selepas senaman adalah yang paling pantas, kerana otot lebih peka kepada insulin dan glikogen sintase paling aktif. Makan karbohidrat (${f(M.RECOVER.g[0], 1)}–${f(M.RECOVER.g[1], 1)} g/kg sejam untuk ${M.RECOVER.h} j pertama) serta-merta paling penting apabila sesi seterusnya dalam masa sehari.</li>
      <li><b>Jumlah:</b> diet karbohidrat rendah meninggalkan simpanan kurang walaupun selepas 2 hari.</li>
      <li>Menambah protein pada snek pemulihan membantu pembaikan otot dan boleh membantu sintesis glikogen apabila pengambilan karbohidrat rendah.</li>
      </ul>
      <p>Jadi atlet yang berlatih dua kali sehari, atau dalam kejohanan, mengisi semula serta-merta; dengan beberapa hari antara acara, jumlah karbohidrat harian lebih penting daripada masanya.</p>`,
    cam: { target: [ST.resynth, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'early', look: {}, scene: 'resynth',
    fig: "Mengisi semula glikogen",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Pemulihan aktif dan pasif; tidur", sub: "terus bergerak dengan perlahan, kemudian tidur dengan cukup",
    body: `
      <p class="lede">Cara atlet menghabiskan beberapa jam selepas senaman keras mengubah kepantasan pemulihannya.</p>
      <p><b>Pemulihan aktif</b> (berjoging perlahan, berenang atau berbasikal pada intensiti rendah) mengekalkan aliran darah melalui otot. Gentian otot yang bekerja, jantung dan hati mengambil laktat dan menggunakannya, jadi laktat darah jatuh lebih pantas daripada apabila berehat diam (<b>pemulihan pasif</b>). Dalam rajah ilustrasi, bermula pada ${M.LR.start} mmol/L:</p>
      ${tbl(['', `selepas ${M.LR.at} min`], [["pemulihan aktif", `${f(M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`], ["pemulihan pasif", `${f(M.lacAt(M.LR.at, M.LR.tauPassive), 1)} mmol/L`]])}
      <p>Pemulihan aktif paling berguna antara saringan, pusingan atau perlawanan pada hari yang sama. Rehat pasif masih diperlukan untuk membina semula PCr antara pecutan, yang mana sebarang kerja tambahan akan memperlahankannya.</p>
      <p><b>Tidur</b> ialah alat pemulihan yang paling penting. Hormon pertumbuhan dibebaskan terutamanya dalam tidur nyenyak, menyokong pembaikan tisu; tidur memulihkan sistem saraf dan fungsi imun. Orang dewasa memerlukan kira-kira ${M.SLEEP.adult[0]}–${M.SLEEP.adult[1]} jam semalam dan remaja ${M.SLEEP.teen[0]}–${M.SLEEP.teen[1]}. Tidur yang terlalu sedikit memburukkan masa tindak balas, ketahanan, mood dan pembuatan keputusan, dan dikaitkan dengan lebih banyak kecederaan dan penyakit. Tidur sebentar, waktu tidur yang konsisten dan mengehadkan skrin dan kafein lewat hari membantu.</p>
      <p>Pemakanan dan penghidratan semula (halaman terdahulu) melengkapkan gambaran pemulihan.</p>`,
    cam: { target: [ST.lactate, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'active', look: {}, scene: 'lactate',
    fig: "Pemulihan aktif berbanding pasif",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Rendaman air sejuk dan strategi lain", sub: "apa yang ditunjukkan dan tidak ditunjukkan oleh bukti",
    body: `
      <p class="lede">Mandian ais adalah biasa selepas perlawanan. Bukti untuknya wujud tetapi terhad, dan bergantung pada matlamat.</p>
      <p>Protokol biasa ialah rendaman hingga pinggang atau dada dalam air pada ${M.CWI.range[0]}–${M.CWI.range[1]} °C selama ${M.CWI.dur[0]}–${M.CWI.dur[1]} minit (rajah: ${M.CWI.temp} °C selama ${M.CWI.min} minit). Mekanisme yang dicadangkan: penyejukan merendahkan suhu tisu dan melambatkan pengaliran saraf (kurang kesakitan); saluran darah di kaki mengecut, yang mungkin mengehadkan pembengkakan; dan tekanan air menolak cecair dari kaki kembali ke arah jantung.</p>
      <ul>
      <li><b>Apa yang cenderung ditunjukkan oleh kajian:</b> rendaman air sejuk boleh mengurangkan sakit otot dan keletihan yang dirasakan pada sehari atau dua hari berikutnya, dan mungkin membantu prestasi apabila acara berdekatan.</li>
      <li><b>Apa yang tidak ditunjukkan dengan jelas:</b> kesan besar atau konsisten terhadap seberapa pantas fungsi otot sebenarnya pulih; banyak kajian adalah kecil, dan atlet tahu sama ada mereka direndam, jadi kesan plasebo sukar dikecualikan.</li>
      <li><b>Kos yang mungkin:</b> rendaman air sejuk secara tetap sejurus selepas latihan rintangan didapati mengurangkan peningkatan jangka panjang dalam saiz dan kekuatan otot, mungkin dengan meredam keradangan dan pengisyaratan yang mendorong penyesuaian.</li>
      </ul>
      <p>Jadi ia lebih sesuai untuk kejohanan dan jadual perlawanan yang padat berbanding blok latihan yang matlamatnya penyesuaian. <b>Pakaian mampatan</b> dan <b>urutan</b> menunjukkan kesan kecil pada sakit otot dan pemulihan yang dirasakan. Tiada satu pun daripadanya menggantikan tidur, makanan dan rehat yang dirancang.</p>`,
    cam: { target: [ST.cold, 4.4, 0], az: -14, el: 14, dist: 40 }, lit: 'water', look: {}, scene: 'cold',
    fig: "Mandian air batu",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Latihan berlebihan", sub: "apabila pemulihan tidak dapat mengejar",
    body: `
      <p class="lede">Latihan keras dimaksudkan untuk menyebabkan keletihan jangka pendek. Masalah bermula apabila beban terus melebihi keupayaan pulih.</p>
      ${tbl(['state', "prestasi pulih dalam"], M.OVER.map(o => [o.name, o.back]))}
      <ul>
      <li><b>Terlebih regangan berfungsi</b> ialah tempoh beban lebih yang dirancang dan singkat: prestasi menurun, kemudian superpampasan selepas beberapa hari latihan yang lebih ringan. Ia sebahagian daripada periodisasi yang baik.</li>
      <li><b>Terlebih regangan tidak berfungsi</b> berlangsung lebih lama: minggu hingga bulan untuk pulih, tanpa keuntungan pada akhirnya.</li>
      <li><b>Sindrom terlebih latihan</b> ialah kemerosotan jangka panjang prestasi walaupun berehat, berlangsung berbulan-bulan atau lebih lama.</li>
      </ul>
      <p>Tandanya termasuk prestasi jatuh walaupun berlatih, keletihan berterusan dan kaki berat, gangguan mood (mudah marah, motivasi rendah, kemurungan), tidur yang tidak baik, jangkitan kerap, kehilangan selera makan dan berat badan, dan perubahan kadar denyutan jantung rehat atau kebolehubahan kadar denyutan jantung. Tiada satu ujian pun yang mengesahkannya; punca lain (penyakit, ketersediaan tenaga rendah, anemia) mesti dikecualikan.</p>
      <p>Pencegahan: periodisasikan latihan dengan minggu pemulihan, tingkatkan beban secara beransur-ansur, makan secukupnya, tidur secukupnya, dan <b>pantau</b>: beban latihan dan RPE, soal selidik mood, tidur, dan kadar denyutan jantung rehat. Rawatannya ialah rehat, kadangkala berbulan-bulan, itulah sebabnya mencegahnya sangat penting.</p>`,
    cam: { target: [ST.over, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'ots', look: {}, scene: 'over',
    fig: "Tiga hasil daripada satu blok latihan yang berat",
  },
];

const link = k => { const c = M.CHAIN.find(x => x.key === k); return { text: `${c.name} (${c.side}): ${c.is}.`, facts: () => [["keletihan di sini ialah", c.side]] }; };
const rs = k => { const p = plan(k); return { text: `${p.name} (ilustrasi).`, facts: s => { const t = trace(s, 'resynth', 0, M.RS.span); return [['hours', f(t, 1)], ['glycogen', `${Math.round(M.rsAt(p, t))} mmol/kg`]]; } }; };
const ov = k => { const o = M.OVER.find(x => x.key === k); return { text: `${o.name}: prestasi kembali dalam ${o.back} (ilustrasi).`, facts: () => [['lowest', `${f(Math.min(...Array.from({ length: 121 }, (_, i) => o.f(i / 10))), 2)} × permulaan`]] }; };
export const PLATES = {
  power: { text: "Kuasa puncak dalam setiap pecutan (hipotetik).", facts: () => [['highest', `${M.P_PEAK} W`], ['lowest', `${M.P_LOW} W`]] },
  index: { text: "Indeks keletihan: sejauh mana kuasa jatuh, sebagai % daripada yang tertinggi.", facts: () => [["indeks keletihan", `${f(M.FI, 1)}%`]] },
  brain: link('brain'), cord: link('cord'), neuron: link('neuron'), nmj: link('nmj'), fiber: link('fiber'),
  signals: { text: "Potensi tindakan yang membawa dorongan. Dengan keletihan pusat ia datang kurang kerap.", facts: () => [["punca pusat", M.CENTRAL.length], ["punca periferi", M.PERIPHERAL.length]] },
  sprint: { text: `Pecutan bersungguh-sungguh ${M.PCR.sprint} s.`, facts: () => [["PCr tinggal", `${f(M.pcrEnd)}%`]] },
  pcrline: { text: "Fosfokreatina otot: digunakan dalam pecutan, dibina semula secara aerobik dalam pemulihan (ilustrasi).", facts: s => { const t = trace(s, 'pcr', 0, M.PCR.span); return [['time', `${Math.round(t)} s`], ['PCr', `${f(M.pcrAt(t))}%`]]; } },
  resttimes: { text: "Berapa banyak PCr yang digunakan kembali selepas setiap rehat.", facts: () => M.REST_TIMES.map(r => [`${r} s`, `${f(M.restored(r), 1)}%`]) },
  without: { text: "Glikogen otot pada perjalanan basikal dengan air sahaja (ilustrasi).", facts: () => [["di tembok selepas", `kira-kira ${Math.round(M.wallAt(M.GLY.without))} min`]] },
  with: { text: `Glikogen otot dengan ${M.CARB_H} g karbohidrat sejam (ilustrasi).`, facts: () => [["di tembok selepas", `kira-kira ${Math.round(M.wallAt(M.GLY.with))} min`]] },
  wall: { text: "Tahap yang kadar mesti jatuh.", facts: () => [['level', `${M.GLY.wall} mmol/kg`]] },
  cell: { text: "Sarkoplasma gentian otot, tempat glikolisis berjalan.", facts: () => [['buffers', "protein, fosfat, bikarbonat (dalam darah)"]] },
  hions: { text: "Ion hidrogen: dilukis berkadar dengan kepekatannya.", facts: s => { const ph = M.phAt(M.U(s, 'acid')); return [['pH', f(ph, 2)], ['[H⁺]', `${Math.round(M.hplus(ph))} nmol/L`]]; } },
  gauge: { text: "pH otot: skala log, jadi kejatuhan kecil ialah kenaikan besar dalam H⁺.", facts: () => [['rest', f(M.PH.rest, 1)], ["penghujung satu minit yang berat", f(M.PH.end, 1)], ["nisbah H⁺", `${f(M.H_RATIO, 1)}×`]] },
  dry: { text: "Suhu teras tanpa cecair (ilustrasi).", facts: () => [["selepas 60 min", `${f(M.coreAt(60, M.HEAT.dry), 1)} °C`], [`melepasi ${M.HEAT.critical} °C pada`, `kira-kira ${Math.round(M.critAt)} min`]] },
  fluids: { text: "Suhu teras sambil minum untuk menggantikan peluh (ilustrasi).", facts: () => [["selepas 60 min", `${f(M.coreAt(60, M.HEAT.fluids), 1)} °C`]] },
  critical: { text: "Berhampiran suhu teras ini otak mengurangkan dorongan kepada otot.", facts: () => [['about', `${M.HEAT.critical} °C`]] },
  fast: { text: `${M.EPOC_PHASES[0].name}: ${M.EPOC_PHASES[0].does}.`, facts: () => [["oksigen (rajah)", `${f(M.EP_FAST, 2)} L`], ['lasts', M.EPOC_PHASES[0].when]] },
  slow: { text: `${M.EPOC_PHASES[1].name}: ${M.EPOC_PHASES[1].does}.`, facts: () => [["oksigen (rajah)", `${f(M.EP_SLOW, 2)} L`], ['lasts', M.EPOC_PHASES[1].when]] },
  recvo2: { text: "Pengambilan oksigen dalam pemulihan (hipotetik).", facts: () => [["pada akhir senaman", `${f(M.vo2At(0), 1)} L/min`], ['resting', `${M.EP.rest} L/min`]] },
  early: rs('early'), late: rs('late'), low: rs('low'),
  full: { text: "Simpanan glikogen otot penuh (ilustrasi).", facts: () => [['level', `${M.RS.full} mmol/kg`]] },
  active: { text: "Pemulihan aktif: laktat darah jatuh lebih pantas (ilustrasi).", facts: () => [[`selepas ${M.LR.at} min`, `${f(M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`]] },
  passive: { text: "Pemulihan pasif: berehat diam (ilustrasi).", facts: () => [[`selepas ${M.LR.at} min`, `${f(M.lacAt(M.LR.at, M.LR.tauPassive), 1)} mmol/L`]] },
  mark20: { text: `${M.LR.at} minit ke dalam pemulihan.`, facts: () => [['difference', `${f(M.lacAt(M.LR.at, M.LR.tauPassive) - M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`]] },
  tub: { text: "Mandian air batu.", facts: () => [['water', `${M.CWI.range[0]}–${M.CWI.range[1]} °C`], ['time', `${M.CWI.dur[0]}–${M.CWI.dur[1]} min`]] },
  water: { text: "Air sejuk: boleh mengurangkan sakit otot selama sehari atau dua; penggunaan tetap selepas latihan kekuatan boleh menumpulkan peningkatan.", facts: () => [['here', `${M.CWI.temp} °C`]] },
  athlete: { text: "Direndam hingga ke pinggang.", facts: () => [['time', `${M.CWI.min} min`]] },
  ripples: { text: "Riak pada permukaan.", facts: () => [['moves', "ketika atlet berehat"]] },
  thermo: { text: "Suhu air.", facts: () => [['reading', `${M.CWI.temp} °C`]] },
  for: ov('for'), nfor: ov('nfor'), ots: ov('ots'),
};
