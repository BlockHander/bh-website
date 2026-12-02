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
    kicker: "Bab 5", title: "Hormon dan pembiakan", sub: "kelenjar endokrin, bagaimana hormon bertindak dan dikawal, dan kitar pembiakan",
    body: `
      <p class="lede">Sistem endokrin ialah sistem kawalan badan yang perlahan dan tahan lama. Kelenjarnya membebaskan <b>hormon</b> ke dalam darah, yang membawanya ke mana-mana; hanya sel yang mempunyai <b>reseptor</b> yang sepadan bertindak balas.</p>
      <p>Berbanding sistem saraf, ia bertindak lebih perlahan (saat hingga hari, bukan milisaat) tetapi kesannya lebih lama: pertumbuhan, metabolisme, keseimbangan air dan garam, gerak balas tekanan dan pembiakan. Kedua-dua sistem bekerja bersama, dan <b>hipotalamus</b> ialah tempat ia bertemu.</p>
      ${tbl(['gland', "hormon utama", 'does'], M.GLANDS.map(q => [q.name, q.makes, q.does]))}
      <p>Rajah menerangi setiap kelenjar satu demi satu. Beberapa organ yang biasanya tidak dipanggil kelenjar juga menghasilkan hormon: jantung, buah pinggang, perut dan tisu lemak antaranya.</p>`,
    cam: { target: [ST.glands, 6.2, 0], az: -12, el: 6, dist: 30 }, lit: 'thyroidE', look: {}, scene: 'glands',
    fig: "Kelenjar endokrin",
  },
  {
    kicker: '5.1', title: "Bagaimana hormon bertindak", sub: "reseptor, utusan kedua dan steroid",
    body: `
      <p class="lede">Hormon tidak melakukan apa-apa sehingga ia mengikat reseptor. Lokasi reseptor itu bergantung pada sama ada hormon larut dalam air atau dalam lemak.</p>
      <ul>
        <li><b>Hormon larut air</b> (peptida dan protein seperti insulin, dan hormon amina seperti epinefrin) tidak boleh merentasi membran sel. Ia mengikat <b>reseptor pada permukaan sel</b>, yang mencetuskan <b>utusan kedua</b> di dalam, selalunya <b>AMP kitaran (cAMP)</b>. Utusan kedua mengaktifkan enzim, dan isyarat diperkuat: satu molekul hormon boleh mengubah beribu tindak balas.</li>
        <li><b>Hormon larut lemak</b> (steroid yang dihasilkan daripada kolesterol, seperti kortisol, estrogen dan testosteron, dan hormon tiroid) melalui membran terus dan mengikat <b>reseptor di dalam sel</b>. Pasangan hormon–reseptor bertindak pada DNA dan mengubah gen yang dibaca, jadi kesan ini lebih lambat bermula tetapi bertahan lebih lama.</li>
      </ul>
      <p>Rajah menunjukkan kedua-duanya: peptida mengikat reseptor permukaan dan cAMP merebak di dalam (kiri); steroid memasuki dan mengikat reseptornya berhampiran nukleus (kanan).</p>
      <p>Gerak balas sel juga bergantung pada bilangan reseptor yang dimilikinya: dengan aras hormon tinggi yang berterusan, sel boleh menghasilkan kurang reseptor (<b>regulasi turun</b>); dengan aras rendah, lebih banyak (<b>regulasi naik</b>).</p>`,
    cam: { target: [ST.receptors, 5.4, 0], az: -8, el: 6, dist: 40 }, lit: 'surfaceR', look: {}, scene: 'receptors',
    fig: "Dua cara masuk",
  },
  {
    kicker: '5.2', title: "Hipotalamus dan pituitari", sub: "pautan utama antara otak dan kelenjar",
    body: `
      <p class="lede">Kelenjar pituitari, sebesar kacang pea, tergantung pada hipotalamus dengan tangkai. Ia mempunyai dua bahagian yang bekerja dengan cara yang sama sekali berbeza.</p>
      <p><b>Pituitari anterior</b> ialah tisu kelenjar. Hipotalamus menghantar hormon <b>pembebas</b> dan <b>perencat</b> kepadanya melalui satu set salur darah pendek, iaitu <b>sistem portal</b>, dan sebagai tindak balas, ia menghasilkan dan membebaskan hormonnya sendiri:</p>
      ${tbl(['hormone', 'target', 'effect'], M.ANTERIOR)}
      <p><b>Pituitari posterior</b> ialah tisu saraf dan tidak menghasilkan hormon. Neuron dalam hipotalamus menghasilkan dua hormon, menghantarnya turun melalui akson, dan pituitari posterior menyimpan dan membebaskannya:</p>
      ${tbl(['hormone', 'target', 'effect'], M.POSTERIOR)}
      <p>Rajah bergilir antara dua laluan: darah (merah) ke lobus anterior, akson (biru) ke lobus posterior.</p>`,
    cam: { target: [ST.pituitary, 5.0, 0], az: -10, el: 6, dist: 34 }, lit: 'anterior', look: {}, scene: 'pituitary',
    fig: "Dua lobus, dua laluan",
  },
  {
    kicker: '5.3', title: "Maklum balas negatif: tiroid", sub: "bagaimana aras hormon kekal dalam julat",
    body: `
      <p class="lede">Kebanyakan hormon dikawal oleh <b>maklum balas negatif</b>: kesan hormon itu sendiri menghentikan pembebasannya. Tiroid ialah contoh piawai.</p>
      <ol>
        <li>Hipotalamus membebaskan <b>TRH</b> (hormon pembebas tirotropin).</li>
        <li>TRH menyebabkan pituitari anterior membebaskan <b>TSH</b> (hormon perangsang tiroid).</li>
        <li>TSH menyebabkan tiroid membebaskan <b>T₄ dan T₃</b>, yang dibina daripada asid amino tirosin dan iodin. Jauh lebih banyak T₄ dihasilkan, tetapi T₃ lebih kuat; sel menukar T₄ menjadi T₃.</li>
        <li>T₃ dan T₄ menaikkan kadar metabolisme hampir setiap sel, dan juga memberi maklum balas kepada hipotalamus dan pituitari untuk <b>memperlahankan</b> pembebasan TRH dan TSH.</li>
      </ol>
      <p>Apabila aras rendah, maklum balas lemah, jadi lebih banyak TRH dan TSH mengalir dan aras meningkat; apabila aras tinggi, maklum balas kuat dan pembebasan menurun. Rajah menjalankan gelung itu.</p>
      <p>Iodin yang terlalu sedikit dalam diet bermakna hormon tiroid yang terlalu sedikit, jadi maklum balas lemah dan TSH kekal tinggi, mendorong kelenjar membesar: <b>goiter</b>. Inilah sebabnya garam meja diberi iodin.</p>`,
    cam: { target: [ST.thyroid, 5.2, 0], az: -8, el: 6, dist: 38 }, lit: 'feedbackT', look: {}, scene: 'thyroid',
    fig: "Gelung yang mengekalkannya stabil",
  },
  {
    kicker: '5.4', title: "Glukosa darah: insulin dan glukagon", sub: "dua hormon daripada pankreas, bekerja dalam arah yang bertentangan",
    body: `
      <p class="lede">Pankreas ialah kelenjar pencernaan dan juga kelenjar endokrin. <b>Pulau Langerhans</b>nya mengekalkan glukosa darah ketika berpuasa dalam julat yang sempit, kira-kira ${M.GLU.normal[0]}–${M.GLU.normal[1]} mg/dL.</p>
      <ul>
        <li>Selepas makan, glukosa meningkat; <b>sel beta</b> membebaskan <b>insulin</b>. Insulin membolehkan sel otot dan lemak mengambil glukosa, dan hati menyimpannya sebagai <b>glikogen</b>. Glukosa menurun.</li>
        <li>Antara waktu makan, glukosa menurun; <b>sel alfa</b> membebaskan <b>glukagon</b>. Hati menguraikan glikogen dan menghasilkan glukosa baharu, membebaskannya ke dalam darah. Glukosa meningkat.</li>
      </ul>
      <p>Rajah melukis sebahagian daripada satu hari ilustrasi: makan pada setengah jam, kenaikan dan gerak balas insulin, kemudian penurunan beberapa jam kemudian yang ditangani oleh glukagon.</p>
      <p>Dalam <b>diabetes mellitus</b>, ini gagal: dalam <b>jenis 1</b>, sistem imun memusnahkan sel beta, jadi tiada insulin; dalam <b>jenis 2</b>, yang lebih biasa, sel bertindak balas dengan lemah terhadap insulin. Glukosa kekal tinggi (hiperglisemia); aras berpuasa ${M.GLU.diabetes} mg/dL atau lebih, pada dua ujian, ialah had diagnostik biasa (American Diabetes Association).</p>`,
    cam: { target: [ST.glucose, 4.4, 0], az: -6, el: 4, dist: 46 }, lit: 'glucoseG', look: {}, scene: 'glucose',
    fig: "Selepas makan",
  },
  {
    kicker: '5.5', title: "Kelenjar adrenal dan tekanan", sub: "korteks dan medula",
    body: `
      <p class="lede">Setiap kelenjar adrenal, di atas buah pinggang, sebenarnya dua kelenjar dalam satu: <b>korteks</b> luar yang menghasilkan hormon steroid dan <b>medula</b> dalam yang bertindak seperti sebahagian sistem saraf simpatetik.</p>
      ${tbl(['layer', 'makes', 'effect'], M.ZONES.map(z => [z.name, z.makes, z.does]))}
      <p>Gerak balas tekanan mempunyai dua kelajuan:</p>
      <ul>
        <li><b>Pantas:</b> saraf simpatetik merangsang medula, yang membebaskan <b>epinefrin</b> dan <b>norepinefrin</b> (kira-kira 4 berbanding 1) dalam beberapa saat: kadar denyutan jantung, tekanan darah dan glukosa darah meningkat.</li>
        <li><b>Perlahan:</b> hipotalamus membebaskan CRH, pituitari membebaskan ACTH, dan korteks membebaskan <b>kortisol</b>, yang dalam beberapa jam menaikkan glukosa darah (daripada protein dan lemak) dan menekan keradangan serta sistem imun. Kortisol tinggi jangka panjang mempunyai kesan buruk: otot mengecil, penyembuhan lambat, lebih banyak jangkitan.</li>
      </ul>
      <p>Rajah membelah kelenjar itu dan menerangi setiap lapisan satu demi satu, dari luar ke dalam.</p>`,
    cam: { target: [ST.adrenal + 1, 4.6, 0], az: -6, el: 8, dist: 34 }, lit: 'fasc', look: {}, scene: 'adrenal',
    fig: "Kelenjar adrenal, dari luar ke dalam",
  },
  {
    kicker: '5.6', title: "Kitar ovari dan uterus", sub: "FSH, LH, estrogen dan progesteron sepanjang kira-kira 28 hari",
    body: `
      <p class="lede">Sistem pembiakan menghasilkan <b>gamet</b>, iaitu ovum dan sperma, masing-masing dengan ${M.CHROMO.gamete} kromosom, melalui meiosis. Pada lelaki, testis menghasilkan sperma secara berterusan sejak akil baligh, di bawah FSH dan testosteron (dibebaskan sebagai tindak balas kepada LH). Pada perempuan, ovum matang dalam kitar bulanan, yang dilukis oleh rajah sepanjang ${M.DAYS} hari yang biasa (bentuknya ialah ilustrasi).</p>
      <ul>
        <li><b>Hari 1–${M.MENSES}, haid:</b> lapisan uterus (endometrium) dibuang.</li>
        <li><b>Fasa folikel:</b> FSH menyebabkan folikel dalam ovari membesar; folikel menghasilkan <b>estrogen</b>, yang membina semula lapisan dinding.</li>
        <li><b>Ovulasi, kira-kira hari ${M.OVULATE}:</b> estrogen tinggi menukar pituitari daripada maklum balas negatif kepada positif, dan <b>lonjakan LH</b> menyebabkan folikel membebaskan ovumnya.</li>
        <li><b>Fasa luteal:</b> folikel yang kosong menjadi <b>korpus luteum</b>, yang menghasilkan <b>progesteron</b> (dan estrogen) untuk mengekalkan lapisan dinding sedia. Jika tiada kehamilan, ia terurai selepas kira-kira dua minggu; progesteron menurun dan haid bermula semula.</li>
      </ul>
      <p>Panjang kitar berbeza antara orang; fasa luteal ialah bahagian yang lebih tetap, jadi ovulasi berlaku kira-kira 14 hari <i>sebelum</i> haid yang seterusnya.</p>`,
    cam: { target: [ST.cycle, 5.0, 0], az: -6, el: 4, dist: 38 }, lit: 'lhC', look: {}, scene: 'cycle',
    fig: "Satu kitaran",
  },
  {
    kicker: '5.7', title: "Persenyawaan dan kehamilan", sub: "zigot, pembelahan, implantasi dan hCG",
    body: `
      <p class="lede">Persenyawaan biasanya berlaku dalam tiub uterus. Daripada banyak sperma yang sampai kepada ovum, hanya satu yang bergabung dengannya, dan lapisan luar ovum kemudian menghalang yang lain.</p>
      <p>Sel yang bergabung, iaitu <b>zigot</b>, mempunyai ${M.CHROMO.gamete} + ${M.CHROMO.gamete} = ${M.CHROMO.zygote} kromosom. Ia membahagi melalui mitosis tanpa membesar (<b>pembelahan</b>): 2 sel, 4, 8, kemudian bebola pepejal, iaitu <b>morula</b>, kemudian <b>blastosista</b> berongga yang melekat pada lapisan uterus kira-kira seminggu selepas persenyawaan. Rajah menjalankan langkah pertama.</p>
      <p>Lapisan luar blastosista yang melekat membebaskan <b>gonadotropin korionik manusia (hCG)</b>, yang mengekalkan korpus luteum hidup dan menghasilkan progesteron, jadi lapisan dinding tidak dibuang. Ujian kehamilan mengesan hCG. Kemudian plasenta mengambil alih penghasilan progesteron dan estrogen.</p>
      <p>Kehamilan cukup bulan berlangsung kira-kira ${M.WEEKS} minggu dari persenyawaan (kira-kira 40 dari haid terakhir). Bersalin ialah contoh maklum balas positif: regangan serviks membebaskan <b>oksitosin</b>, yang menguatkan kontraksi, yang meregangkan serviks lebih banyak lagi.</p>`,
    cam: { target: [ST.fert, 5.0, 0], az: -8, el: 6, dist: 32 }, lit: 'zygoteF', look: {}, scene: 'fert',
    fig: "Pembahagian pertama",
  },
];

const gland = k => ({ text: `${gl(k).name}: ${gl(k).makes}; ${gl(k).does}.`, facts: s => [["diterangi sekarang", glandNow(s).name]] });
const zone = k => ({ text: `${zn(k).name}: ${zn(k).makes}. ${zn(k).does}.`, facts: s => [["diterangi sekarang", zoneNow(s).name]] });
export const PLATES = {
  bodyE: { text: "Badan, lutsinar, untuk menunjukkan kelenjar endokrin.", facts: () => [["kelenjar yang ditunjukkan", `${M.GLANDS.length}`]] },
  hypothalamusE: gland('hypothalamusE'), pituitaryE: gland('pituitaryE'), pineal: gland('pineal'), thyroidE: gland('thyroidE'), parathyroid: gland('parathyroid'),
  thymus: gland('thymus'), adrenalE: gland('adrenalE'), pancreasE: gland('pancreasE'), gonads: gland('gonads'),
  cellsR: { text: "Dua sel sasaran. Hormon hanya menjejaskan sel yang mempunyai reseptornya.", facts: () => [['receptor', "khusus kepada satu hormon"]] },
  surfaceR: { text: "Reseptor dalam membran sel, untuk hormon yang tidak boleh merentasinya.", facts: () => [['hormones', "peptida, protein, epinefrin"]] },
  innerR: { text: "Reseptor di dalam sel, untuk hormon yang meresap melalui membran.", facts: () => [['hormones', "steroid, hormon tiroid"], ["mempengaruhi", "ekspresi gen"]] },
  hormoneR: { text: "Hormon peptida (kiri) dan hormon steroid (kanan).", facts: s => [['now', M.recStep(M.U(s, 'receptors'))]] },
  cAMP: { text: "AMP kitaran, utusan kedua yang paling biasa: ia menyampaikan dan menguatkan isyarat di dalam sel.", facts: () => [["dibuat daripada", 'ATP']] },
  hypo: { text: "Hipotalamus dan tangkai (infundibulum) yang memegang pituitari.", facts: () => [['makes', "hormon pembebas; ADH dan oksitosin"]] },
  anterior: { text: "Pituitari anterior: tisu kelenjar, dikawal oleh hormon yang tiba dalam darah portal.", facts: () => M.ANTERIOR.map(a => [a[0], a[1]]) },
  posterior: { text: "Pituitari posterior: tisu saraf yang menyimpan dan membebaskan dua hormon hipotalamus.", facts: () => M.POSTERIOR.map(a => [a[0], a[1]]) },
  pitH: { text: "Hormon bergerak: hormon pembebas ke lobus anterior, ADH dan oksitosin turun melalui akson ke posterior.", facts: s => [["laluan sekarang", M.cycle(s, 'pituitary', 2).k ? "akson (posterior)" : "darah portal (anterior)"]] },
  axisT: { text: "Paksi tiroid, dari atas ke bawah.", facts: () => M.AXIS.slice(0, 3).map((a, i) => [a, `releases ${M.AXIS_H[i]}`]) },
  thyroidT: { text: "Kelenjar tiroid: dua lobus yang dicantum oleh isthmus, di hadapan trakea.", facts: () => [['needs', 'iodine'], ["lebih kuat", 'T₃']] },
  downT: { text: "Setiap hormon mencetuskan kelenjar seterusnya di bawah.", facts: s => [["dibebaskan sekarang", M.driveAt(M.U(s, 'thyroid')) > 0.5 ? 'high' : 'low']] },
  feedbackT: { text: "Maklum balas negatif: hormon tiroid memperlahankan pembebasan TRH dan TSH.", facts: s => [["aras sekarang", M.levelAt(M.U(s, 'thyroid')) > 0.5 ? "tinggi: maklum balas kuat" : "rendah: maklum balas lemah"]] },
  levelT: { text: "Aras hormon tiroid dalam darah (relatif).", facts: s => [['now', `${Math.round(100 * M.levelAt(M.U(s, 'thyroid')))}% daripada skala`]] },
  glucoseG: { text: "Glukosa darah sepanjang lima jam dengan satu hidangan (ilustrasi).", facts: s => { const t = M.tGlu(M.U(s, 'glucose')); return [['now', `${Math.round(M.gluAt(t))} mg/dL`], ['hour', t.toFixed(1)]]; } },
  normalG: { text: "Julat normal ketika berpuasa.", facts: () => [['range', `${M.GLU.normal[0]}–${M.GLU.normal[1]} mg/dL`], ["diabetes (berpuasa)", `${M.GLU.diabetes} mg/dL atau lebih`]] },
  islets: { text: "Satu pulau Langerhans, dengan dua hormon yang dibebaskannya ditunjukkan sebagai bar.", facts: () => [["sel beta", 'insulin'], ["sel alfa", 'glucagon']] },
  insulin: { text: "Insulin: dibebaskan apabila glukosa tinggi; merendahkannya.", facts: () => [['from', "sel beta"], ['liver', "menyimpan glikogen"]] },
  glucagon: { text: "Glukagon: dibebaskan apabila glukosa rendah; menaikkannya.", facts: () => [['from', "sel alfa"], ['liver', "menguraikan glikogen"]] },
  kidneyA: { text: "Buah pinggang, dengan kelenjar adrenal di atasnya.", facts: () => [["adrenal juga dipanggil", "kelenjar suprarenal"]] },
  glom: zone('glom'), fasc: zone('fasc'), retic: zone('retic'), medulla: zone('medulla'),
  hormonesC: { text: "Aras hormon sepanjang kitar 28 hari (bentuk ilustrasi): FSH, estrogen, penanda hari ini.", facts: s => [['day', `${Math.min(Math.floor(M.dayAt(M.U(s, 'cycle'))) + 1, M.DAYS)}`]] },
  lhC: { text: "LH: lonjakannya, dicetuskan oleh estrogen tinggi, mencetuskan ovulasi.", facts: () => [['ovulation', `kira-kira hari ${M.OVULATE}`]] },
  progC: { text: "Progesteron, daripada korpus luteum selepas ovulasi.", facts: () => [['keeps', "lapisan dinding sedia untuk implantasi"]] },
  ovaryC: { text: "Ovari: folikel membesar, berovulasi, dan menjadi korpus luteum.", facts: s => [['now', M.phase(M.dayAt(M.U(s, 'cycle')))]] },
  liningC: { text: "Lapisan uterus: dibuang, dibina semula, dikekalkan.", facts: s => [['now', M.phase(M.dayAt(M.U(s, 'cycle')))]] },
  eggF: { text: "Ovum (oosit sekunder), di dalam lapisan luarnya.", facts: () => [['chromosomes', `${M.CHROMO.gamete}`]] },
  spermF: { text: "Sperma sampai kepada ovum.", facts: () => [["kromosom setiap satu", `${M.CHROMO.gamete}`]] },
  zygoteF: { text: "Zigot dan pembahagian pertamanya (pembelahan).", facts: s => [['now', M.FERT[M.fertAt(M.U(s, 'fert'))]], ['chromosomes', `${M.CHROMO.zygote}`]] },
};
