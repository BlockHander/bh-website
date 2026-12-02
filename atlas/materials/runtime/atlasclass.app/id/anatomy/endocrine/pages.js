// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const gl = k => M.GLANDS.find(q => q.key === k);
const zn = k => M.ZONES.find(z => z.key === k);
const glandNow = s => M.GLANDS[M.cycle(s, 'glands', M.GLANDS.length).k];
const zoneNow = s => M.ZONES[M.cycle(s, 'adrenal', M.ZONES.length).k];

export const PAGES = [
  {
    kicker: "Bab 5", title: "Hormon dan reproduksi", sub: "kelenjar endokrin, cara kerja dan pengendalian hormon, dan siklus reproduksi",
    body: `
      <p class="lede">Sistem endokrin adalah sistem kendali tubuh yang lambat dan bertahan lama. Kelenjarnya melepaskan <b>hormon</b> ke dalam darah, yang membawanya ke mana-mana; hanya sel dengan <b>reseptor</b> yang cocok yang merespons.</p>
      <p>Dibandingkan dengan sistem saraf, sistem ini bekerja lebih lambat (detik sampai hari, bukan milidetik) tetapi pengaruhnya lebih lama: pertumbuhan, metabolisme, keseimbangan air dan garam, respons stres, dan reproduksi. Kedua sistem bekerja bersama, dan <b>hipotalamus</b> adalah tempat keduanya bertemu.</p>
      ${tbl(['gland', "hormon utama", 'does'], M.GLANDS.map(q => [q.name, q.makes, q.does]))}
      <p>Gambar menyalakan setiap kelenjar satu per satu. Beberapa organ yang biasanya tidak disebut kelenjar juga membuat hormon: di antaranya jantung, ginjal, lambung, dan jaringan lemak.</p>`,
    cam: { target: [ST.glands, 6.2, 0], az: -12, el: 6, dist: 30 }, lit: 'thyroidE', look: {}, scene: 'glands',
    fig: "Kelenjar endokrin",
  },
  {
    kicker: '5.1', title: "Cara kerja hormon", sub: "reseptor, pembawa pesan kedua, dan steroid",
    body: `
      <p class="lede">Hormon tidak berbuat apa-apa sampai berikatan dengan reseptor. Letak reseptor itu bergantung pada apakah hormon larut dalam air atau dalam lemak.</p>
      <ul>
        <li><b>Hormon larut air</b> (peptida dan protein seperti insulin, serta hormon amina seperti epinefrin) tidak bisa melewati membran sel. Hormon ini berikatan dengan <b>reseptor di permukaan sel</b>, yang memicu <b>pembawa pesan kedua</b> di dalam, paling sering <b>AMP siklik (cAMP)</b>. Pembawa pesan kedua mengaktifkan enzim, dan sinyalnya diperkuat: satu molekul hormon bisa mengubah ribuan reaksi.</li>
        <li><b>Hormon larut lemak</b> (steroid yang dibuat dari kolesterol, seperti kortisol, estrogen, dan testosteron, serta hormon tiroid) langsung menembus membran dan berikatan dengan <b>reseptor di dalam sel</b>. Pasangan hormon–reseptor bekerja pada DNA dan mengubah gen mana yang dibaca, sehingga efeknya lebih lambat dimulai tetapi lebih lama bertahan.</li>
      </ul>
      <p>Gambar menunjukkan keduanya: peptida berikatan dengan reseptor permukaan dan cAMP menyebar di dalam (kiri); steroid masuk dan berikatan dengan reseptornya dekat inti (kanan).</p>
      <p>Respons sel juga bergantung pada jumlah reseptor yang dimilikinya: dengan kadar hormon yang terus tinggi, sel bisa membuat lebih sedikit (<b>regulasi turun</b>); dengan kadar rendah, lebih banyak (<b>regulasi naik</b>).</p>`,
    cam: { target: [ST.receptors, 5.4, 0], az: -8, el: 6, dist: 40 }, lit: 'surfaceR', look: {}, scene: 'receptors',
    fig: "Dua cara masuk",
  },
  {
    kicker: '5.2', title: "Hipotalamus dan hipofisis", sub: "penghubung utama antara otak dan kelenjar",
    body: `
      <p class="lede">Kelenjar hipofisis, seukuran kacang polong, menggantung dari hipotalamus dengan sebuah tangkai. Kelenjar ini punya dua bagian yang bekerja dengan cara yang sama sekali berbeda.</p>
      <p><b>Hipofisis anterior</b> adalah jaringan kelenjar. Hipotalamus mengirimkan hormon <b>pelepas</b> dan <b>penghambat</b> kepadanya lewat sekelompok pendek pembuluh darah, yaitu <b>sistem portal</b>, dan sebagai tanggapan, hipofisis anterior membuat dan melepaskan hormonnya sendiri:</p>
      ${tbl(['hormone', 'target', 'effect'], M.ANTERIOR)}
      <p><b>Hipofisis posterior</b> adalah jaringan saraf dan tidak membuat hormon. Neuron di hipotalamus membuat dua hormon, mengirimnya menuruni akson, dan hipofisis posterior menyimpan serta melepaskannya:</p>
      ${tbl(['hormone', 'target', 'effect'], M.POSTERIOR)}
      <p>Gambar bergantian menunjukkan kedua jalur: darah (merah) ke lobus anterior, akson (biru) ke lobus posterior.</p>`,
    cam: { target: [ST.pituitary, 5.0, 0], az: -10, el: 6, dist: 34 }, lit: 'anterior', look: {}, scene: 'pituitary',
    fig: "Dua lobus, dua jalur",
  },
  {
    kicker: '5.3', title: "Umpan balik negatif: tiroid", sub: "bagaimana kadar hormon tetap dalam rentang normal",
    body: `
      <p class="lede">Kebanyakan hormon dikendalikan oleh <b>umpan balik negatif</b>: efek hormon itu sendiri menghentikan pelepasannya. Tiroid adalah contoh standarnya.</p>
      <ol>
        <li>Hipotalamus melepaskan <b>TRH</b> (hormon pelepas tirotropin).</li>
        <li>TRH membuat hipofisis anterior melepaskan <b>TSH</b> (hormon perangsang tiroid).</li>
        <li>TSH membuat tiroid melepaskan <b>T₄ dan T₃</b>, yang dibuat dari asam amino tirosin dan yodium. Jauh lebih banyak T₄ yang dibuat, tetapi T₃ lebih kuat; sel mengubah T₄ menjadi T₃.</li>
        <li>T₃ dan T₄ menaikkan laju metabolisme hampir setiap sel, dan juga memberi umpan balik ke hipotalamus dan hipofisis untuk <b>memperlambat pelepasan TRH dan TSH</b>.</li>
      </ol>
      <p>Ketika kadarnya rendah, umpan balik lemah, sehingga lebih banyak TRH dan TSH mengalir dan kadarnya naik; ketika kadarnya tinggi, umpan balik kuat dan pelepasan turun. Gambar menjalankan lingkar itu.</p>
      <p>Terlalu sedikit yodium dalam makanan berarti terlalu sedikit hormon tiroid, sehingga umpan balik lemah dan TSH tetap tinggi, mendorong kelenjar membesar: <b>gondok</b>. Inilah sebabnya garam dapur diberi yodium.</p>`,
    cam: { target: [ST.thyroid, 5.2, 0], az: -8, el: 6, dist: 38 }, lit: 'feedbackT', look: {}, scene: 'thyroid',
    fig: "Lingkar yang menjaganya tetap stabil",
  },
  {
    kicker: '5.4', title: "Glukosa darah: insulin dan glukagon", sub: "dua hormon dari pankreas, bekerja dengan arah berlawanan",
    body: `
      <p class="lede">Pankreas adalah kelenjar pencernaan sekaligus kelenjar endokrin. <b>Pulau pankreas</b>-nya menjaga glukosa darah puasa dalam rentang sempit, sekitar ${M.GLU.normal[0]}–${M.GLU.normal[1]} mg/dL.</p>
      <ul>
        <li>Setelah makan, glukosa naik; <b>sel beta</b> melepaskan <b>insulin</b>. Insulin membuat sel otot dan sel lemak menyerap glukosa, dan hati menyimpannya sebagai <b>glikogen</b>. Glukosa turun.</li>
        <li>Di antara waktu makan, glukosa turun; <b>sel alfa</b> melepaskan <b>glukagon</b>. Hati memecah glikogen dan membuat glukosa baru, lalu melepaskannya ke darah. Glukosa naik.</li>
      </ul>
      <p>Gambar menunjukkan sepenggal hari sebagai ilustrasi: makan pada setengah jam, kenaikan dan respons insulin, lalu penurunan beberapa jam kemudian yang dijawab oleh glukagon.</p>
      <p>Pada <b>diabetes melitus</b> ini gagal: pada <b>tipe 1</b> sistem imun menghancurkan sel beta, sehingga tidak ada insulin; pada <b>tipe 2</b>, yang lebih umum, sel kurang merespons insulin. Glukosa tetap tinggi (hiperglikemia); kadar puasa ${M.GLU.diabetes} mg/dL atau lebih, pada dua kali pemeriksaan, adalah batas diagnosis yang lazim (American Diabetes Association).</p>`,
    cam: { target: [ST.glucose, 4.4, 0], az: -6, el: 4, dist: 46 }, lit: 'glucoseG', look: {}, scene: 'glucose',
    fig: "Setelah makan",
  },
  {
    kicker: '5.5', title: "Kelenjar adrenal dan stres", sub: "korteks dan medula",
    body: `
      <p class="lede">Setiap kelenjar adrenal, yang berada di atas ginjal, sebenarnya adalah dua kelenjar dalam satu: <b>korteks</b> di luar yang membuat hormon steroid dan <b>medula</b> di dalam yang bekerja seperti bagian dari sistem saraf simpatis.</p>
      ${tbl(['layer', 'makes', 'effect'], M.ZONES.map(z => [z.name, z.makes, z.does]))}
      <p>Respons stres punya dua kecepatan:</p>
      <ul>
        <li><b>Cepat:</b> saraf simpatis merangsang medula, yang melepaskan <b>epinefrin</b> dan <b>norepinefrin</b> (sekitar 4 banding 1) dalam hitungan detik: laju jantung, tekanan darah, dan glukosa darah naik.</li>
        <li><b>Lambat:</b> hipotalamus melepaskan CRH, hipofisis melepaskan ACTH, dan korteks melepaskan <b>kortisol</b>, yang dalam beberapa jam menaikkan glukosa darah (dari protein dan lemak) serta menekan peradangan dan sistem imun. Kortisol tinggi jangka panjang ada harganya: otot menyusut, penyembuhan buruk, lebih banyak infeksi.</li>
      </ul>
      <p>Gambar memotong kelenjar dan menyalakan setiap lapisan satu per satu, dari luar ke dalam.</p>`,
    cam: { target: [ST.adrenal + 1, 4.6, 0], az: -6, el: 8, dist: 34 }, lit: 'fasc', look: {}, scene: 'adrenal',
    fig: "Kelenjar adrenal, dari luar ke dalam",
  },
  {
    kicker: '5.6', title: "Siklus ovarium dan rahim", sub: "FSH, LH, estrogen, dan progesteron selama sekitar 28 hari",
    body: `
      <p class="lede">Sistem reproduksi membuat <b>gamet</b>, yaitu sel telur dan sperma, masing-masing dengan ${M.CHROMO.gamete} kromosom, lewat meiosis. Pada laki-laki, testis membuat sperma terus-menerus sejak pubertas, di bawah kendali FSH dan testosteron (yang dilepas sebagai respons terhadap LH). Pada perempuan, sel telur matang dalam siklus bulanan, yang digambar di sini selama ${M.DAYS} hari yang tipikal (bentuk kurvanya ilustrasi).</p>
      <ul>
        <li><b>Hari 1–${M.MENSES}, menstruasi:</b> lapisan rahim (endometrium) luruh.</li>
        <li><b>Fase folikuler:</b> FSH membuat folikel di ovarium tumbuh; folikel membuat <b>estrogen</b>, yang membangun kembali lapisan rahim.</li>
        <li><b>Ovulasi, sekitar hari ${M.OVULATE}:</b> estrogen tinggi mengubah hipofisis dari umpan balik negatif menjadi positif, dan <b>lonjakan LH</b> membuat folikel melepaskan sel telurnya.</li>
        <li><b>Fase luteal:</b> folikel kosong menjadi <b>korpus luteum</b>, yang membuat <b>progesteron</b> (dan estrogen) agar lapisan rahim tetap siap. Tanpa kehamilan, korpus luteum luruh setelah sekitar dua minggu; progesteron turun dan menstruasi dimulai lagi.</li>
      </ul>
      <p>Panjang siklus berbeda dari orang ke orang; fase luteal adalah bagian yang lebih tetap, sehingga ovulasi terjadi sekitar 14 hari <i>sebelum</i> menstruasi berikutnya.</p>`,
    cam: { target: [ST.cycle, 5.0, 0], az: -6, el: 4, dist: 38 }, lit: 'lhC', look: {}, scene: 'cycle',
    fig: "Satu siklus",
  },
  {
    kicker: '5.7', title: "Pembuahan dan kehamilan", sub: "zigot, pembelahan, implantasi, dan hCG",
    body: `
      <p class="lede">Pembuahan biasanya terjadi di saluran telur. Dari banyak sperma yang mencapai sel telur, hanya satu yang melebur dengannya, dan lapisan sel telur lalu menghalangi yang lain.</p>
      <p>Sel hasil peleburan, yaitu <b>zigot</b>, memiliki ${M.CHROMO.gamete} + ${M.CHROMO.gamete} = ${M.CHROMO.zygote} kromosom. Zigot membelah secara mitosis tanpa tumbuh (<b>pembelahan</b>): 2 sel, 4, 8, lalu bola padat, yaitu <b>morula</b>, kemudian <b>blastokista</b> berongga yang menempel di lapisan rahim sekitar seminggu setelah pembuahan. Gambar menjalankan langkah-langkah pertama.</p>
      <p>Lapisan luar blastokista yang menempel melepaskan <b>human chorionic gonadotropin (hCG)</b>, yang menjaga korpus luteum tetap hidup dan terus membuat progesteron, sehingga lapisan rahim tidak luruh. Tes kehamilan mendeteksi hCG. Kemudian plasenta mengambil alih pembuatan progesteron dan estrogen.</p>
      <p>Kehamilan cukup bulan berlangsung sekitar ${M.WEEKS} minggu sejak pembuahan (sekitar 40 minggu sejak haid terakhir). Persalinan adalah contoh umpan balik positif: peregangan serviks melepaskan <b>oksitosin</b>, yang memperkuat kontraksi, yang meregangkan serviks lebih jauh.</p>`,
    cam: { target: [ST.fert, 5.0, 0], az: -8, el: 6, dist: 32 }, lit: 'zygoteF', look: {}, scene: 'fert',
    fig: "Pembelahan pertama",
  },
];

const gland = k => ({ text: `${gl(k).name}: ${gl(k).makes}; ${gl(k).does}.`, facts: s => [["menyala sekarang", glandNow(s).name]] });
const zone = k => ({ text: `${zn(k).name}: ${zn(k).makes}. ${zn(k).does}.`, facts: s => [["menyala sekarang", zoneNow(s).name]] });
export const PLATES = {
  bodyE: { text: "Tubuh, tembus pandang, untuk memperlihatkan kelenjar endokrin.", facts: () => [["kelenjar yang ditampilkan", `${M.GLANDS.length}`]] },
  hypothalamusE: gland('hypothalamusE'), pituitaryE: gland('pituitaryE'), pineal: gland('pineal'), thyroidE: gland('thyroidE'), parathyroid: gland('parathyroid'),
  thymus: gland('thymus'), adrenalE: gland('adrenalE'), pancreasE: gland('pancreasE'), gonads: gland('gonads'),
  cellsR: { text: "Dua sel target. Hormon hanya memengaruhi sel yang memiliki reseptornya.", facts: () => [['receptor', "khusus untuk satu hormon"]] },
  surfaceR: { text: "Reseptor di membran sel, untuk hormon yang tidak bisa melewatinya.", facts: () => [['hormones', "peptida, protein, epinefrin"]] },
  innerR: { text: "Reseptor di dalam sel, untuk hormon yang berdifusi melewati membran.", facts: () => [['hormones', "steroid, hormon tiroid"], ["memengaruhi", "ekspresi gen"]] },
  hormoneR: { text: "Hormon peptida (kiri) dan hormon steroid (kanan).", facts: s => [['now', M.recStep(M.U(s, 'receptors'))]] },
  cAMP: { text: "AMP siklik, pembawa pesan kedua yang paling umum: meneruskan dan memperkuat sinyal di dalam sel.", facts: () => [["dibuat dari", 'ATP']] },
  hypo: { text: "Hipotalamus dan tangkai (infundibulum) yang menahan hipofisis.", facts: () => [['makes', "hormon pelepas; ADH dan oksitosin"]] },
  anterior: { text: "Hipofisis anterior: jaringan kelenjar, dikendalikan oleh hormon yang tiba lewat darah portal.", facts: () => M.ANTERIOR.map(a => [a[0], a[1]]) },
  posterior: { text: "Hipofisis posterior: jaringan saraf yang menyimpan dan melepaskan dua hormon hipotalamus.", facts: () => M.POSTERIOR.map(a => [a[0], a[1]]) },
  pitH: { text: "Hormon yang bergerak: hormon pelepas ke lobus anterior, ADH dan oksitosin menuruni akson ke lobus posterior.", facts: s => [["rute saat ini", M.cycle(s, 'pituitary', 2).k ? "akson (posterior)" : "darah portal (anterior)"]] },
  axisT: { text: "Poros tiroid, dari atas ke bawah.", facts: () => M.AXIS.slice(0, 3).map((a, i) => [a, `releases ${M.AXIS_H[i]}`]) },
  thyroidT: { text: "Kelenjar tiroid: dua lobus yang dihubungkan oleh ismus, di depan trakea.", facts: () => [['needs', 'iodine'], ["lebih kuat", 'T₃']] },
  downT: { text: "Setiap hormon memicu kelenjar berikutnya di bawahnya.", facts: s => [["pelepasan sekarang", M.driveAt(M.U(s, 'thyroid')) > 0.5 ? 'high' : 'low']] },
  feedbackT: { text: "Umpan balik negatif: hormon tiroid memperlambat pelepasan TRH dan TSH.", facts: s => [["tingkat sekarang", M.levelAt(M.U(s, 'thyroid')) > 0.5 ? "tinggi: umpan balik kuat" : "rendah: umpan balik lemah"]] },
  levelT: { text: "Kadar hormon tiroid dalam darah (relatif).", facts: s => [['now', `${Math.round(100 * M.levelAt(M.U(s, 'thyroid')))}% dari skala`]] },
  glucoseG: { text: "Glukosa darah selama lima jam dengan satu kali makan (ilustrasi).", facts: s => { const t = M.tGlu(M.U(s, 'glucose')); return [['now', `${Math.round(M.gluAt(t))} mg/dL`], ['hour', t.toFixed(1)]]; } },
  normalG: { text: "Rentang puasa normal.", facts: () => [['range', `${M.GLU.normal[0]}–${M.GLU.normal[1]} mg/dL`], ["diabetes (puasa)", `${M.GLU.diabetes} mg/dL atau lebih`]] },
  islets: { text: "Sebuah pulau pankreas, dengan dua hormon yang dilepaskannya ditunjukkan sebagai batang.", facts: () => [["sel beta", 'insulin'], ["sel alfa", 'glucagon']] },
  insulin: { text: "Insulin: dilepaskan saat glukosa tinggi; menurunkannya.", facts: () => [['from', "sel beta"], ['liver', "menyimpan glikogen"]] },
  glucagon: { text: "Glukagon: dilepaskan saat glukosa rendah; menaikkannya.", facts: () => [['from', "sel alfa"], ['liver', "memecah glikogen"]] },
  kidneyA: { text: "Ginjal, dengan kelenjar adrenal di atasnya.", facts: () => [["adrenal juga disebut", "kelenjar suprarenal"]] },
  glom: zone('glom'), fasc: zone('fasc'), retic: zone('retic'), medulla: zone('medulla'),
  hormonesC: { text: "Kadar hormon selama siklus 28 hari (bentuk ilustrasi): FSH, estrogen, penanda hari ini.", facts: s => [['day', `${Math.min(Math.floor(M.dayAt(M.U(s, 'cycle'))) + 1, M.DAYS)}`]] },
  lhC: { text: "LH: lonjakannya, yang dipicu estrogen tinggi, memicu ovulasi.", facts: () => [['ovulation', `sekitar hari ke-${M.OVULATE}`]] },
  progC: { text: "Progesteron, dari korpus luteum setelah ovulasi.", facts: () => [['keeps', "lapisan rahim siap untuk implantasi"]] },
  ovaryC: { text: "Ovarium: folikel tumbuh, berovulasi, dan menjadi korpus luteum.", facts: s => [['now', M.phase(M.dayAt(M.U(s, 'cycle')))]] },
  liningC: { text: "Lapisan rahim: luruh, dibangun kembali, dipertahankan.", facts: s => [['now', M.phase(M.dayAt(M.U(s, 'cycle')))]] },
  eggF: { text: "Sel telur (oosit sekunder), di dalam lapisan pelindungnya.", facts: () => [['chromosomes', `${M.CHROMO.gamete}`]] },
  spermF: { text: "Sperma yang mencapai sel telur.", facts: () => [["kromosom masing-masing", `${M.CHROMO.gamete}`]] },
  zygoteF: { text: "Zigot dan pembelahan pertamanya.", facts: s => [['now', M.FERT[M.fertAt(M.U(s, 'fert'))]], ['chromosomes', `${M.CHROMO.zygote}`]] },
};
