// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const ty = k => M.TYPES.find(t => t.key === k);
const lv = k => M.LEVELS.find(l => l.key === k);
const src = k => M.SOURCES.find(x => x.key === k);
const step = s => M.STEPS[M.stepAt(M.U(s, 'crossbridge'))].say;
const len = s => M.lenAt(M.U(s, 'sarcomere'));

export const PAGES = [
  {
    kicker: "Bab 3", title: "Otot dan pergerakan", sub: "tiga jenis otot; bagaimana otot mengecut dan menggerakkan tulang",
    body: `
      <p class="lede">Setiap pergerakan yang dilakukan badan, daripada denyutan jantung hingga pecutan hingga makanan bergerak melalui usus, ialah tisu otot yang memendek. Ada tiga jenis, dibina berbeza untuk tugas yang berbeza.</p>
      ${tbl(['muscle', 'cells', 'control', 'found'], M.TYPES.map(t => [t.name, t.cells, t.control, t.where]))}
      <p>Otot <b>berjalur</b> (rangka dan jantung) kelihatan bergaris di bawah mikroskop kerana protein pengecutnya tersusun dalam unit berulang. Otot <b>licin</b> mempunyai protein yang sama tetapi tersusun kurang teratur, jadi ia tidak bergaris; ia mengecut dengan lebih perlahan dan boleh mengekalkan pengecutan untuk masa yang lama.</p>
      <p>Sel jantung bercantum hujung ke hujung oleh <b>cakera interkalat</b>, yang menghantar isyarat elektrik terus dari sel ke sel, jadi jantung mengecut sebagai satu. Otot licin dalam usus mengecut dalam gelombang dengan sendirinya.</p>
      <p>Badan mempunyai lebih daripada ${M.MUSCLES} otot rangka. Selain menggerakkan rangka, ia mengekalkan postur, menjaga bukaan (sfinkter) dan menghasilkan kebanyakan haba badan: menggigil ialah otot rangka mengecut untuk menghangatkan badan.</p>`,
    cam: { target: [ST.types, 2.0, 0], az: -10, el: 20, dist: 64 }, lit: 'skeletal', look: {}, scene: 'types',
    fig: "Tiga jenis otot",
  },
  {
    kicker: '3.1', title: "Di dalam otot rangka", sub: "otot, fasikel, gentian, miofibril, sarkomer",
    body: `
      <p class="lede">Otot rangka ialah berkas dalam berkas, masing-masing dibalut lapisan tisu penghubungnya sendiri, hingga ke filamen protein yang melakukan penarikan.</p>
      ${tbl(['level', "apa itu"], M.LEVELS.map(l => [l.name, l.is]))}
      <p>Balutan tisu penghubung (endomisium mengelilingi setiap gentian, perimisium mengelilingi setiap fasikel, epimisium mengelilingi seluruh otot) bersatu di hujungnya menjadi <b>tendon</b>, yang melekatkan otot pada tulang. Otot menarik tendonnya; ia tidak boleh menolak.</p>
      <p><b>Gentian otot</b> ialah satu sel yang sangat panjang, terbentuk apabila banyak sel embrio bercantum, itulah sebabnya ia mempunyai banyak nukleus. Membran selnya ialah <b>sarkolema</b>; lipatannya, iaitu <b>tubul T</b>, membawa isyarat elektrik jauh ke dalam gentian. Membalut setiap miofibril ialah <b>retikulum sarkoplasma</b>, simpanan ion kalsium.</p>
      <p>Setiap <b>miofibril</b> ialah rantai <b>sarkomer</b>, hujung ke hujung. Sarkomer ialah tempat pengecutan berlaku, dan halaman seterusnya membukanya.</p>`,
    cam: { target: [ST.hierarchy, 2.2, 0], az: -10, el: 16, dist: 84 }, lit: 'fiber', look: {}, scene: 'hierarchy',
    fig: "Dari otot ke sarkomer",
  },
  {
    kicker: '3.2', title: "Filamen menggelongsor", sub: "aktin, miosin dan jalur sarkomer",
    body: `
      <p class="lede">Sarkomer memendek tanpa mana-mana filamennya menjadi lebih pendek. Filamen nipis menggelongsor melepasi filamen tebal, menarik hujung sarkomer merapat.</p>
      <ul>
        <li><b>Filamen nipis</b> (merah) kebanyakannya <b>aktin</b>, tertambat pada <b>cakera Z</b> di setiap hujung sarkomer.</li>
        <li><b>Filamen tebal</b> (biru) ialah <b>miosin</b>, dipegang di tengah oleh <b>garis M</b>. Setiap molekul miosin mempunyai kepala yang boleh memegang aktin.</li>
      </ul>
      <p>Pertindihan menghasilkan jalur. <b>Jalur A</b> ialah panjang filamen tebal; <b>jalur I</b>, di kedua-dua belah cakera Z, hanya mempunyai filamen nipis; <b>zon H</b>, di tengah jalur A, hanya mempunyai filamen tebal.</p>
      <p>Dalam rajah, apabila kepala miosin menarik filamen nipis ke arah garis M, cakera Z bergerak merapat. Perhatikan jalur: <b>jalur A kekal sama panjang</b> (filamen tebal tidak berubah), manakala <b>jalur I dan zon H mengecil</b>, zon H sehingga tiada pada pengecutan penuh. Pemerhatian itu, yang dibuat pada 1954, ialah bukti untuk model filamen menggelongsor.</p>
      <p>Setiap sarkomer di sepanjang setiap miofibril memendek serentak, jadi seluruh gentian memendek.</p>`,
    cam: { target: [ST.sarcomere, 3.6, 0], az: -8, el: 10, dist: 38 }, lit: 'thin', look: {}, scene: 'sarcomere',
    fig: "Sarkomer memendek",
  },
  {
    kicker: '3.2', title: "Dari saraf ke titian silang", sub: "simpang neuromuskular, kalsium dan kitar titian silang",
    body: `
      <p class="lede">Otot rangka mengecut hanya apabila neuron motor mengarahkannya, dan arahan itu mesti ditukar menjadi peristiwa kimia pada filamen.</p>
      <ol>
        <li>Pada <b>simpang neuromuskular</b>, neuron motor membebaskan <b>asetilkolin (ACh)</b>, yang mengikat reseptor pada sarkolema.</li>
        <li>Itu memulakan keupayaan tindakan dalam gentian otot, yang bergerak di sepanjang sarkolema dan menuruni tubul T.</li>
        <li>Retikulum sarkoplasma membebaskan <b>ion kalsium (Ca²⁺)</b> di antara filamen.</li>
        <li>Kalsium mengikat <b>troponin</b>, yang menggerakkan <b>tropomiosin</b> keluar daripada tapak pengikat pada aktin.</li>
        <li>Kepala miosin mengikat aktin dan menarik, dalam kitar yang dijalankan oleh rajah.</li>
      </ol>
      ${tbl(["kitar titian silang", ''], M.STEPS.map((x, i) => [`${i + 1}`, x.say]))}
      <p>ATP diperlukan untuk <i>melepaskan</i> kepala, bukan sekadar menjana kuasanya. Selepas kematian, ATP habis dan kepala kekal terkunci pada aktin: kekakuan <b>rigor mortis</b>.</p>
      <p>Pengecutan berakhir apabila saraf berhenti mencetus: asetilkolinesterase menguraikan ACh, kalsium dipam semula ke dalam retikulum sarkoplasma (yang juga menggunakan ATP), dan tropomiosin menutup tapak itu semula.</p>`,
    cam: { target: [ST.crossbridge, 3.0, 0], az: -8, el: 8, dist: 46 }, lit: 'myosin', look: {}, scene: 'crossbridge',
    fig: "Kitar titian silang",
  },
  {
    kicker: '3.3', title: "Kedutan, penjumlahan dan tetanus", sub: "bagaimana otot menggredkan daya; unit motor",
    body: `
      <p class="lede">Satu potensial tindakan dalam sebuah gentian menghasilkan satu <b>kecutan</b>: tarikan singkat yang meningkat dan menurun dalam sepecahan saat. Pergerakan yang lancar dan kuat datang daripada penjumlahan kecutan dan penggunaan lebih banyak gentian.</p>
      <p>Rajah menunjukkan lakaran ilustrasi ketegangan dalam otot selama satu saat, apabila rangsangan (biru) tiba semakin laju:</p>
      <ul>
        <li><b>Kecutan tunggal</b>: setiap kecutan mempunyai <b>tempoh pendam</b> yang singkat (langkah pada halaman terakhir), <b>fasa pengecutan</b> dan <b>fasa pengenduran</b>. Rangsangan yang berjauhan memberi kecutan yang berasingan.</li>
        <li><b>Penjumlahan gelombang</b>: rangsangan kedua sebelum gentian sempat mengendur ditambah pada yang pertama, jadi ketegangan naik lebih tinggi kerana kalsium belum disingkirkan.</li>
        <li><b>Tetanus</b>: rangsangan begitu laju sehingga gentian tidak sempat mengendur; ketegangan naik ke maksimum yang licin dan tetap. Hampir setiap gerakan sedar ialah tetanus yang singkat.</li>
      </ul>
      <p><b>Unit motor</b> ialah satu neuron motor dan semua gentian yang dikawalnya. Otot untuk gerakan halus (mata, jari) mempunyai unit motor yang kecil dengan beberapa gentian; otot postur yang besar mempunyai unit yang terdiri daripada beratus-ratus atau beribu-ribu gentian. Untuk menarik dengan lebih kuat, sistem saraf <b>merekrut</b> lebih banyak unit motor yang lebih besar.</p>
      <p>Walaupun ketika rehat, beberapa unit sentiasa aktif, memberi otot sedikit kekejangan: <b>tonus otot</b>.</p>`,
    cam: { target: [ST.twitch, 3.0, 0], az: -6, el: 6, dist: 52 }, lit: 'tension', look: {}, scene: 'twitch',
    fig: "Kecutan, penjumlahan, tetanus",
  },
  {
    kicker: '3.4', title: "Tenaga untuk pengecutan", sub: "kreatina fosfat, glikolisis, respirasi aerobik; keletihan",
    body: `
      <p class="lede">Otot yang bekerja menggunakan ATP dengan cepat, dan sebuah gentian hanya menyimpan cukup untuk beberapa saat. Ia terus bekerja dengan bertukar antara tiga cara untuk menghasilkan lebih banyak ATP.</p>
      ${tbl(['source', 'lasts'], M.SOURCES.map(x => [x.name, x.lasts]))}
      <ul>
        <li><b>Kreatina fosfat</b> menyerahkan fosfatnya terus kepada ADP: pengisian semula yang paling cepat, habis dalam larian pecut yang singkat.</li>
        <li><b>Glikolisis anaerobik</b> memecahkan glukosa tanpa oksigen, menghasilkan ${M.ATP_PER_GLUCOSE.anaerobic} ATP bagi setiap glukosa dan <b>laktat</b> (asid laktik). Ia cepat tetapi membazir.</li>
        <li><b>Respirasi aerobik</b> dalam mitokondria menggunakan oksigen untuk membakar glukosa dan asid lemak sepenuhnya, menghasilkan kira-kira ${M.ATP_PER_GLUCOSE.aerobic} ATP bagi setiap glukosa. Ia lambat meningkat tetapi membekalkan hampir semua tenaga untuk usaha yang lama.</li>
      </ul>
      <p>Rajah menunjukkan corak ilustrasi sepanjang dua minit kerja keras: setiap sumber memuncak dan memberi laluan kepada yang seterusnya. Selepas usaha itu, badan terus bernafas dengan kuat untuk memulihkan oksigen dan kreatina fosfat serta menyingkirkan laktat (lebihan penggunaan oksigen selepas senaman, dahulu dipanggil hutang oksigen).</p>
      <p>Gentian berbeza antara satu sama lain. Gentian <b>oksidatif perlahan</b> (merah, kerana mioglobin dan banyak kapilari) bekerja secara aerobik dan tahan keletihan: postur, larian jarak jauh. Gentian <b>glikolitik pantas</b> (pucat) mengecut dengan kuat dan laju tetapi cepat letih: larian pecut, mengangkat berat.</p>`,
    cam: { target: [ST.energy, 2.4, 0], az: -6, el: 6, dist: 52 }, lit: 'cp', look: {}, scene: 'energy',
    fig: "Dari mana datangnya ATP",
  },
  {
    kicker: '3.5', title: "Otot menggerakkan tulang", sub: "tuas, punca dan peletakan, antagonis",
    body: `
      <p class="lede">Otot menggerakkan tulang dengan menariknya melintasi sendi. Tulang ialah tuas, dan sendi ialah fulkrumnya.</p>
      <p>Setiap otot mempunyai <b>punca</b>, iaitu tempat lekatannya pada tulang yang kekal diam, dan <b>peletakan</b> pada tulang yang bergerak. Otot biseps brakii bermula pada skapula dan melekat pada radius tepat di bawah siku.</p>
      ${tbl(['lever', 'arrangement', 'example'], M.LEVERS.map(l => [l.cls, l.order, l.ex]))}
      <p>Lengan bawah dalam rajah ialah <b>tuas kelas ketiga</b>: usaha (biseps, merah) bertindak di antara fulkrum (siku) dan beban (biru). Dengan nombor andaian, biseps melekat ${M.ARM.effort} cm daripada siku dan pemberat ${M.ARM.kg} kg dipegang ${M.ARM.load} cm jauhnya. Dengan mengimbangkan kesan pusingan, usaha × ${M.ARM.effort} = beban × ${M.ARM.load}, jadi biseps mesti menarik dengan ${M.ARM.load / M.ARM.effort} kali berat itu: ${Math.round(M.LOAD_N)} N × ${M.ARM.load / M.ARM.effort} = ${Math.round(M.EFFORT_N)} N, dengan lengan mendatar.</p>
      <p>Itu ialah kelemahan mekanikal (${M.ARM.effort}/${M.ARM.load} = ${M.MA}), tetapi ia memberi kelajuan dan julat: pemendekan otot yang kecil mengayunkan tangan sejauh-jauhnya.</p>
      <p>Otot bekerja secara berpasangan yang berlawanan. Otot yang melakukan sesuatu gerakan ialah <b>agonis</b> (penggerak utama); otot yang melakukan gerakan bertentangan ialah <b>antagonis</b>, dan ia mengendur. Semasa membengkokkan siku, biseps ialah agonis dan trisep ialah antagonis; semasa meluruskannya, peranan itu bertukar. <b>Sinergis</b> membantu agonis.</p>`,
    cam: { target: [ST.lever + 1, 5.4, 0], az: -6, el: 6, dist: 34 }, lit: 'biceps', look: {}, scene: 'lever',
    fig: "Lengan bawah sebagai tuas",
  },
];

const tissue = k => ({ text: `Otot ${ty(k).name}: ${ty(k).cells}.`, facts: () => [['control', ty(k).control], ['found', ty(k).where]] });
const level = k => ({ text: `${lv(k).name}: ${lv(k).is}.`, facts: s => [["diterangi sekarang", M.LEVELS[M.cycle(s, 'hierarchy', M.LEVELS.length).k].name]] });
const source = k => ({ text: `${src(k).name}: bertahan ${src(k).lasts}.`, facts: s => { const t = M.SPAN * M.U(s, 'energy'); return [['time', `${Math.round(t)} s`], ["bahagian sekarang", `${Math.round(100 * src(k).f(t))}% daripada puncak`]]; } });
export const PLATES = {
  skeletal: tissue('skeletal'), cardiac: tissue('cardiac'), smooth: tissue('smooth'),
  muscle: level('muscle'), fascicle: level('fascicle'), fiber: level('fiber'), myofibril: level('myofibril'), sarcomere: level('sarcomere'),
  zdisc: { text: "Cakera Z: sempadan sarkomer. Ia bergerak rapat apabila sarkomer memendek.", facts: s => [['sarcomere', `${len(s).toFixed(2)} (unit ilustrasi)`]] },
  thick: { text: "Filamen tebal: miosin, dipegang di tempatnya oleh garis M. Panjangnya ialah jalur A, yang tidak pernah berubah.", facts: () => [["Jalur A", `${M.SARC.thick} (unit ilustrasi)`]] },
  thin: { text: "Filamen nipis: aktin, berlabuh pada cakera Z, menggelongsor ke arah garis M.", facts: s => { const b = M.bands(len(s)); return [["Jalur I", b.I.toFixed(2)], ["Zon H", b.H.toFixed(2)]]; } },
  actin: { text: "Filamen nipis: manik aktin dengan tapak pengikat untuk miosin.", facts: s => [['now', step(s)]] },
  tropomyosin: { text: "Tropomiosin terletak di atas tapak pengikat; troponin, yang terikat padanya, menggerakkannya apabila kalsium mengikat.", facts: () => [["dialihkan sebanyak", "Ca²⁺ mengikat troponin"]] },
  myosin: { text: "Kepala miosin pada filamen tebal: ia mengikat aktin, berputar, melepaskan, dan menarik semula.", facts: s => [['now', step(s)]] },
  ions: { text: "Ion kalsium daripada retikulum sarkoplasma memulakan kitaran; ATP membolehkan setiap kepala melepaskan diri dan menarik semula.", facts: () => [["tanpa ATP", "kepala kekal terikat: rigor"]] },
  tension: { text: "Ketegangan dalam otot (ilustrasi): kecutan, kemudian penjumlahan, kemudian tetanus.", facts: s => { const t = M.U(s, 'twitch'); return [['time', `${t.toFixed(2)} s`], ['now', M.phaseAt(t)]]; } },
  stimuli: { text: "Setiap tanda ialah satu potensial tindakan yang sampai ke otot.", facts: () => [['stimuli', `${M.STIM.length} dalam satu saat`]] },
  atp: source('atp'), cp: source('cp'), glyco: source('glyco'), aero: source('aero'),
  now: { text: "Berapa lama usaha itu berlangsung.", facts: s => [['time', `${Math.round(M.SPAN * M.U(s, 'energy'))} s`]] },
  humerus: { text: "Lengan atas, tempat biseps bermula (pada skapula, di atas).", facts: () => [['bone', 'humerus']] },
  fulcrum: { text: "Siku: fulkrum tempat lengan bawah berputar.", facts: () => [['joint', 'hinge']] },
  forearm: { text: "Lengan bawah: tuas kelas ketiga.", facts: () => [["lengan usaha", `${M.ARM.effort} cm`], ["lengan beban", `${M.ARM.load} cm`], ["kelebihan mekanikal", `${M.MA}`]] },
  load: { text: `Pemberat ${M.ARM.kg} kg dipegang di tangan (andaian).`, facts: () => [['weight', `${Math.round(M.LOAD_N)} N`]] },
  biceps: { text: "Biseps brakii, agonis untuk lenturan siku. Peletakannya dekat dengan fulkrum, jadi ia menarik jauh lebih kuat daripada berat beban.", facts: () => [["usaha yang diperlukan", `${Math.round(M.EFFORT_N)} N, lengan mendatar`], ['antagonist', "trisep brakii"]] },
};
