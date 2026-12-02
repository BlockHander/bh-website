// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const lvl = s => M.LEVELS[M.cycle(s, 'levels', M.LEVELS.length).k];
const term = s => M.TERMS[M.cycle(s, 'terms', M.TERMS.length).k];
const cav = k => M.CAVITIES.find(c => c.key === k);
const tis = k => M.TISSUES.find(t => t.key === k);
const sys = s => M.SYSTEMS[M.cycle(s, 'systems', M.SYSTEMS.length).k];
const tempU = s => M.U(s, 'negative');

export const PAGES = [
  {
    kicker: "Bab 1", title: "Pelan badan", sub: "aras organisasi, bahasa anatomi dan homeostasis",
    body: `
      <p class="lede">Anatomi ialah struktur badan: apa yang ada dan di mana. Fisiologi ialah fungsinya: bagaimana setiap bahagian berfungsi. Kedua-duanya berkait, kerana bentuk sesuatu bahagian menerangkan apa yang boleh dilakukannya.</p>
      <p>Badan dibina dalam beberapa aras, setiap satu terdiri daripada aras sebelumnya. Rajah mendakinya dengan satu contoh, iaitu jantung:</p>
      <ul>
        <li><b>Kimia</b>: atom dan molekul yang dibentuknya (air, protein).</li>
        <li><b>Sel</b>: sel, unit terkecil yang hidup. Di sini, sel otot jantung.</li>
        <li><b>Tisu</b>: sekumpulan sel serupa yang melakukan satu tugas bersama: tisu otot jantung.</li>
        <li><b>Organ</b>: dua tisu atau lebih membentuk struktur yang mempunyai tugas: jantung.</li>
        <li><b>Sistem organ</b>: organ yang bekerja bersama: sistem kardiovaskular, iaitu jantung dan salur darah.</li>
        <li><b>Organisma</b>: seluruh tubuh manusia, semua ${M.SYSTEMS.length} sistem organ serentak.</li>
      </ul>
      <p>Bab ini menyediakan asas untuk bahagian lain buku ini: perkataan yang digunakan ahli anatomi untuk menyatakan kedudukan sesuatu, bagaimana badan dibahagikan kepada kawasan dan rongga, empat jenis tisu, dan <b>homeostasis</b>, keadaan dalaman yang stabil yang dikekalkan oleh setiap sistem.</p>`,
    cam: { target: [ST.levels + 1.5, 2.4, 0], az: -6, el: 14, dist: 66 }, lit: 'organ', look: {}, scene: 'levels',
    fig: "Aras organisasi",
  },
  {
    kicker: '1.1', title: "Kedudukan anatomi dan istilah arah", sub: "superior, anterior, medial, proksimal, superfisial dan lawannya",
    body: `
      <p class="lede">“Di atas” dan “di hadapan” berubah apabila seseorang berbaring atau berpusing. Anatomi mengelakkan perkara ini dengan menerangkan setiap badan seolah-olah ia berdiri dalam satu pose tetap.</p>
      <p>Dalam <b>kedudukan anatomi</b>, badan berdiri tegak, menghadap ke hadapan, kaki dirapatkan, lengan di sisi dengan tapak tangan menghadap ke hadapan. “Kanan” dan “kiri” sentiasa merujuk kepada orang itu sendiri, bukan pemerhati: dalam rajah, sebelah kanan orang itu berada di sebelah kiri anda.</p>
      ${tbl(['term', 'opposite', 'means', 'example'], M.TERMS.map(t => [t.a, t.b, t.say, t.ex]))}
      <p><b>Proksimal</b> dan <b>distal</b> digunakan untuk anggota badan (dan beberapa tiub, seperti bahagian tubul buah pinggang): bahu adalah proksimal kepada siku, jari adalah distal kepada pergelangan tangan. Pada manusia, <b>anterior</b> bermaksud sama dengan <b>ventral</b> (sebelah perut) dan <b>posterior</b> sama dengan <b>dorsal</b> (sebelah belakang).</p>
      <p>Istilah ini membandingkan dua struktur, jadi ayat memerlukan kedua-duanya: “lutut adalah distal kepada pinggul” ialah pernyataan yang lengkap; “lutut adalah distal” tidak lengkap.</p>`,
    cam: { target: [ST.terms, 5.2, 0], az: -32, el: 8, dist: 30 }, lit: 'pair', look: {}, scene: 'terms',
    fig: "Istilah arah",
  },
  {
    kicker: '1.2', title: "Satah dan keratan", sub: "sagital, frontal dan transversal",
    body: `
      <p class="lede">Untuk melihat bahagian dalam badan, ahli anatomi dan pengimbas memotongnya, sama ada secara nyata atau dalam imej, mengikut permukaan rata yang dipanggil satah. Potongan mengikut satah ialah keratan.</p>
      ${tbl(['plane', "membahagikan badan kepada"], M.PLANES.map(p => [p.name, p.cuts]))}
      <ul>
        <li><b>Satah sagital</b> berjalan secara menegak dari depan ke belakang. Satah <b>midsagital</b> (median) berjalan di tengah; mana-mana satah sagital lain ialah parasagital.</li>
        <li><b>Satah frontal</b>, juga dipanggil koronal, berjalan secara menegak dari sisi ke sisi.</li>
        <li><b>Satah transversal</b> berjalan secara mendatar. “Hirisan” CT atau MRI pada abdomen biasanya ialah keratan transversal.</li>
      </ul>
      <p>Rajah menyapu setiap satah melalui badan satu demi satu. Organ yang sama kelihatan berbeza dalam setiap keratan, maka ahli radiologi sentiasa menyatakan satah yang digunakan dalam sesuatu imej.</p>`,
    cam: { target: [ST.planes, 5.0, 0], az: -38, el: 16, dist: 30 }, lit: 'plane', look: {}, scene: 'planes',
    fig: "Tiga satah keratan",
  },
  {
    kicker: '1.3', title: "Rongga dan kawasan badan", sub: "rongga dorsal dan ventral; kuadran dan kawasan",
    body: `
      <p class="lede">Organ berada dalam ruang tertutup yang dipanggil rongga badan. Rongga ini melindungi organ dan membenarkannya bergerak serta berubah saiz, seperti peparu dan perut.</p>
      <ul>
        <li><b>Rongga dorsal</b> (biru) berada di belakang: <b>rongga kranium</b>, di dalam tengkorak, mengandungi otak; <b>saluran vertebra</b>, di dalam tulang belakang, mengandungi saraf tunjang. Kedua-duanya dilapik oleh meninges.</li>
        <li><b>Rongga ventral</b> (merah) berada di hadapan dan jauh lebih besar. <b>Diafragma</b> membahagikannya kepada <b>rongga toraks</b> di atas (peparu dalam rongga pleuranya, dan jantung dalam rongga perikardiumnya, di kawasan tengah yang dipanggil mediastinum) dan <b>rongga abdominopelvis</b> di bawah: <b>rongga abdomen</b> (perut, usus, hati, limpa) di atas <b>rongga pelvis</b> (pundi kencing, rektum, organ pembiakan).</li>
      </ul>
      <p><b>Membran serus</b> nipis berlapis dua melapik rongga ventral dan menutup organnya: pleura mengelilingi peparu, perikardium mengelilingi jantung, peritoneum dalam abdomen. Bendalir di antara lapisan membenarkan organ menggelongsor tanpa geseran.</p>
      <p>Untuk menerangkan lokasi kesakitan atau organ, doktor membahagikan abdomen kepada ${M.QUADRANTS.length} <b>kuadran</b> (${M.QUADRANTS.join(', ')}) atau, dengan lebih terperinci, ${M.REGIONS} <b>kawasan</b> dalam grid tiga kali tiga. Kesakitan apendisitis lazimnya menetap di kuadran kanan bawah.</p>`,
    cam: { target: [ST.cavities, 5.6, 0], az: -62, el: 8, dist: 26 }, lit: 'thoracic', look: {}, scene: 'cavities',
    fig: "Rongga dorsal dan ventral",
  },
  {
    kicker: '1.4', title: "Empat jenis tisu", sub: "epitelium, penghubung, otot dan saraf",
    body: `
      <p class="lede">Setiap organ dalam badan dibina daripada hanya empat jenis tisu, dalam jumlah dan susunan yang berbeza.</p>
      ${tbl(['tissue', 'does', 'examples'], M.TISSUES.map(t => [t.name, t.does, t.ex]))}
      <ul>
        <li><b>Tisu epitelium</b> ialah sel yang tersusun rapat tepi ke tepi dalam lapisan, dengan hampir tiada apa-apa di antaranya, terletak di atas <b>membran dasar</b>. Ia tidak mempunyai salur darah sendiri. Epitelium dinamakan mengikut lapisan (ringkas: satu; berstrata: beberapa) dan bentuk sel (skuamus: leper; kuboid; silinder: tinggi).</li>
        <li><b>Tisu penghubung</b> sebaliknya: beberapa sel yang bertaburan dalam banyak <b>matriks ekstrasel</b>, terdiri daripada gentian protein (kolagen, elastik, retikular) dalam bahan asas. Matriks menentukan sifat tisu: keras dalam tulang, kenyal dalam kartilaj, cecair dalam darah.</li>
        <li><b>Tisu otot</b> ialah sel yang boleh memendek. Otot rangka menggerakkan tulang di bawah kawalan sedar; otot jantung mengepam jantung; otot licin memerah organ berongga dan salur.</li>
        <li><b>Tisu saraf</b> ialah neuron, yang membawa isyarat elektrik, dan sel glia yang menyokongnya.</li>
      </ul>
      <p>Perut menunjukkan keempat-empatnya: epitelium melapikinya, tisu penghubung mengikatnya, otot licin mengisarnya, dan saraf mengawalnya.</p>`,
    cam: { target: [ST.tissues + 1.5, 1.2, 0], az: -8, el: 24, dist: 58 }, lit: 'epi', look: {}, scene: 'tissues',
    fig: "Empat jenis tisu",
  },
  {
    kicker: '1.5', title: "Homeostasis dan maklum balas negatif", sub: "titik set, reseptor, pusat kawalan, efektor",
    body: `
      <p class="lede">Di luar, suhu berubah-ubah, makanan datang dan pergi, dan anda berlari atau duduk diam. Di dalam, suhu badan, gula darah, tekanan darah dan pH darah kekal dalam julat yang sempit. Mengekalkannya di situ ialah <b>homeostasis</b>.</p>
      <p>Kebanyakannya dilakukan oleh <b>maklum balas negatif</b>: perubahan pada sesuatu pemboleh ubah mencetuskan gerak balas yang menolak pemboleh ubah itu ke arah bertentangan. Setiap gelung mempunyai bahagian yang sama:</p>
      <ul>
        <li>Satu <b>rangsangan</b>: perubahan pada pemboleh ubah yang dikawal.</li>
        <li>Satu <b>reseptor</b> (penderia) yang mengesannya.</li>
        <li>Satu <b>pusat kawalan</b> yang membandingkannya dengan <b>titik set</b> dan memutuskan gerak balas. Bagi suhu, ia ialah hipotalamus, dengan titik set hampir ${M.SET} °C.</li>
        <li>Satu <b>efektor</b>, otot atau kelenjar, yang melaksanakan gerak balas.</li>
      </ul>
      <p>Rajah menjalankan satu jam ilustrasi. Senaman memanaskan badan ke arah ${M.TEMP.hot.toFixed(1)} °C: kelenjar peluh merembes dan salur darah kulit mengembang, menghilangkan haba, dan suhu turun semula. Kemudian, kesejukan menolaknya ke arah ${M.TEMP.cold.toFixed(1)} °C: otot rangka menggigil dan salur darah kulit mengecut, mengekalkan haba. Dalam kedua-dua keadaan, gerak balas <i>melawan</i> perubahan itu.</p>
      <p>Oleh sebab pembetulan hanya bermula selepas berlaku perubahan, pemboleh ubah yang dikawal tidak pernah tepat pada titik set. Ia bergoyang dalam julat kecil di sekelilingnya, iaitu julat normal yang dinyatakan dalam laporan makmal.</p>`,
    cam: { target: [ST.negative, 4.4, 0], az: -6, el: 8, dist: 52 }, lit: 'loop', look: {}, scene: 'negative',
    fig: "Suhu dikekalkan pada titik setnya",
  },
  {
    kicker: '1.5', title: "Suap balik positif", sub: "gerak balas yang menguatkan perubahan, sehingga satu peristiwa menamatkannya",
    body: `
      <p class="lede">Dalam <b>maklum balas positif</b>, gerak balas menolak pemboleh ubah lebih jauh ke arah yang sama. Ini berbahaya jika berterusan, jadi badan hanya menggunakannya untuk peristiwa yang mesti selesai dengan cepat, dan sesuatu di luar gelung menamatkannya.</p>
      <p>Bersalin ialah contoh klasik, dan rajah menjalankannya:</p>
      <ol>
        <li>Kepala bayi menekan serviks dan meregangkannya.</li>
        <li>Reseptor regangan menghantar isyarat ke hipotalamus.</li>
        <li>Pituitari posterior membebaskan <b>oksitosin</b> (biru) ke dalam darah.</li>
        <li>Oksitosin menyebabkan uterus mengecut dengan lebih kuat, yang menolak kepala pada serviks dengan lebih kuat lagi.</li>
      </ol>
      <p>Setiap kontraksi dalam ilustrasi ialah ${M.LABOR.grow} kali lebih kuat daripada yang sebelumnya. Gelung tamat dengan kelahiran: regangan berhenti, dan isyarat juga berhenti.</p>
      <p>Pembekuan darah ialah contoh lain: platelet yang melekat pada salur yang koyak membebaskan bahan kimia yang menarik lebih banyak platelet, sehingga palam menutup koyakan itu. Dalam peperiksaan, tanya sama ada gerak balas mengurangkan perubahan (negatif) atau menambahnya (positif).</p>`,
    cam: { target: [ST.positive, 4.6, 0], az: -6, el: 8, dist: 52 }, lit: 'ploop', look: {}, scene: 'positive',
    fig: "Kontraksi menguatkan dirinya",
  },
  {
    kicker: '1.6', title: "Sistem organ", sub: "sebelas sistem, satu organisma",
    body: `
      <p class="lede">Bahagian lain buku ini membincangkan badan sistem demi sistem. Sistem diasingkan untuk kajian, tetapi tiada satu pun yang bekerja bersendirian.</p>
      ${tbl(['system', "organ utama", "tugas utama"], M.SYSTEMS.map(x => [x.name, x.organs, x.does]))}
      <p>Ambil satu nafas: sistem respirasi membawa masuk oksigen, sistem kardiovaskular membawanya ke otot, otot menggunakannya untuk menggerakkan tulang daripada sistem rangka, sistem saraf yang mengarahkan pergerakan itu, dan sistem kumuh dan respirasi akan menyingkirkan bahan buangan. Setiap gelung homeostasis merentasi sistem dengan cara yang sama.</p>
      <p>Dua sistem mengawal badan: <b>sistem saraf</b>, pantas dan tepat, melalui isyarat elektrik; dan <b>sistem endokrin</b>, lebih perlahan dan meluas, melalui hormon dalam darah.</p>`,
    cam: { target: [ST.systems, 4.6, 0], az: -6, el: 8, dist: 38 }, lit: 'osys', look: {}, scene: 'systems',
    fig: "Sebelas sistem organ",
  },
];

const level = k => ({ text: `Aras ${M.LEVELS.find(l => l.key === k).name}: ${M.LEVELS.find(l => l.key === k).ex}.`, facts: s => [["diterangi sekarang", lvl(s).name]] });
const cavity = k => ({ text: `${cav(k).name.toLowerCase()}, sebahagian daripada rongga ${cav(k).side}.`, facts: () => [['holds', cav(k).holds]] });
const tissue = k => ({ text: `Tisu ${tis(k).name}: ${tis(k).does}.`, facts: () => [['examples', tis(k).ex]] });
export const PLATES = {
  chem: level('chem'), cell: level('cell'), tissue: level('tissue'), organ: level('organ'), system: level('system'), organism: level('organism'),
  person: { text: "Badan dalam kedudukan anatomi: tegak, menghadap ke hadapan, lengan di sisi, tapak tangan menghadap ke hadapan. Kanan dan kiri ialah milik orang itu sendiri.", facts: () => [["digunakan untuk", "setiap istilah arah"]] },
  pair: { text: "Sepasang istilah arah, setiap satu bertentangan dengan yang lain.", facts: s => [['red', term(s).a], ['blue', term(s).b], ['example', term(s).ex]] },
  personP: { text: "Badan, dipotong oleh satu satah pada satu masa.", facts: () => [['planes', M.PLANES.length]] },
  plane: { text: "Satah keratan.", facts: s => { const p = M.PLANES[M.cycle(s, 'planes', 3).k]; return [['plane', p.name], ["terbahagi kepada", p.cuts]]; } },
  shell: { text: "Dinding badan, dilukis lutsinar. Rongga dorsal biru, ventral merah.", facts: () => [["memisahkan rongga ventral", "diafragma"]] },
  cranial: cavity('cranial'), vertebral: cavity('vertebral'), thoracic: cavity('thoracic'), abdominal: cavity('abdominal'), pelvic: cavity('pelvic'),
  diaphragm: { text: "Diafragma: kubah otot rangka antara rongga toraks dan rongga abdominopelvis, dan otot utama pernafasan.", facts: () => [['above', "rongga toraks"], ['below', "rongga abdominopelvis"]] },
  epi: tissue('epi'), conn: tissue('conn'), mus: tissue('mus'), nerv: tissue('nerv'),
  temp: { text: "Suhu badan sepanjang satu jam (surih ilustrasi): ditolak naik oleh senaman, kemudian turun oleh kesejukan, setiap kali dikembalikan.", facts: s => [['now', `${M.tempAt(tempU(s)).toFixed(1)} °C`], ['effectors', M.effectorAt(tempU(s))]] },
  setpoint: { text: "Titik set yang dibandingkan oleh hipotalamus.", facts: () => [['temperature', `kira-kira ${M.SET} °C`]] },
  loop: { text: "Gelung maklum balas negatif: gerak balas melawan rangsangan.", facts: () => M.LOOP.map((n, i) => [n.toLowerCase(), M.LOOP_SAY[i]]) },
  contraction: { text: "Kekuatan setiap kontraksi semasa bersalin (ilustrasi): setiap satu lebih kuat daripada yang sebelumnya sehingga kelahiran.", facts: s => [['now', M.laborStep(M.U(s, 'positive'))]] },
  ploop: { text: "Gelung maklum balas positif: gerak balas menguatkan rangsangan.", facts: () => [["tamat apabila", "bayi dilahirkan"]] },
  oxytocin: { text: "Oksitosin, dihasilkan dalam hipotalamus dan dibebaskan daripada pituitari posterior; ia menyebabkan uterus mengecut.", facts: () => [['effect', "kontraksi yang lebih kuat"]] },
  personS: { text: "Seluruh organisma: setiap sistem bekerja bersama.", facts: () => [['systems', M.SYSTEMS.length]] },
  osys: { text: "Satu sistem organ pada satu masa.", facts: s => [['system', sys(s).name], ['organs', sys(s).organs], ['does', sys(s).does]] },
};
