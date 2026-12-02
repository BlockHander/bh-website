// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const pathNow = s => M.PATH[M.cycle(s, 'flow', M.PATH.length).k];
const aboNow = s => M.ABO[M.cycle(s, 'abo', M.ABO.length).k];
const condNow = s => { const k = M.condAt(M.clk(s, 'ecg') % (2 * M.BEAT)); return k < 0 ? "tidak ada: di antara denyut" : M.COND[k].name; };
const receives = r => M.ABO.filter(d => M.canGive(d, r)).map(d => d.type).join(', ');

export const PAGES = [
  {
    kicker: "Bab 6", title: "Darah, jantung, dan pembuluh", sub: "darah, jantung sebagai pompa, pembuluh dan tekanan darah, limfe dan kekebalan",
    body: `
      <p class="lede">Darah adalah jaringan ikat dengan matriks cair. Darah membawa oksigen, nutrisi, hormon, zat sisa, dan kalor, melindungi tubuh, dan menutup kebocorannya sendiri dengan pembekuan.</p>
      <p>Putar sebuah tabung darah dalam sentrifus dan darah akan terpisah. Gambar menunjukkan hasilnya:</p>
      <ul>
        <li><b>Plasma</b> di atas, sekitar ${M.SPUN.plasma}% dari volume.</li>
        <li><b>Lapisan buffy</b> tipis berisi sel darah putih dan trombosit, kurang dari ${M.SPUN.buffy}%.</li>
        <li><b>Sel darah merah</b> di dasar, sekitar ${M.SPUN.rbc}%. Persentase itu disebut <b>hematokrit</b>.</li>
      </ul>
      ${tbl(["bagian plasma", 'what', 'role'], M.PLASMA)}
      ${tbl(["unsur berbentuk", "berapa banyak", 'role'], M.CELLS)}
      <p>Semua unsur berbentuk berasal dari sel punca di sumsum tulang merah (<b>hemopoiesis</b>). Bab ini mengikuti darah: sel-selnya, golongannya, jantung yang memompanya, pembuluh yang mengalirkannya, dan sistem limfatik yang mengembalikan apa yang bocor keluar.</p>`,
    cam: { target: [ST.blood, 4.6, 0], az: -10, el: 6, dist: 34 }, lit: 'rbcLayer', look: {}, scene: 'blood',
    fig: "Darah setelah diputar",
  },
  {
    kicker: '6.1', title: "Sel darah merah dan hemoglobin", sub: "bagaimana darah membawa oksigen",
    body: `
      <p class="lede">Sel darah merah (eritrosit) adalah kantong hemoglobin. Sel yang matang tidak punya inti dan mitokondria, sehingga ada ruang untuk lebih banyak hemoglobin dan sel itu tidak memakai O₂ yang dibawanya.</p>
      <p>Setiap molekul <b>hemoglobin</b> punya ${M.RBC.hemes} rantai protein, masing-masing memegang gugus <b>heme</b> dengan satu atom besi yang mengikat satu O₂, jadi satu hemoglobin membawa hingga ${M.RBC.hemes} O₂. Di paru-paru, tempat O₂ tinggi, hemoglobin memuat O₂; di jaringan, tempat O₂ rendah, hemoglobin melepasnya. Gambar menggerakkan satu sel bolak-balik.</p>
      <p>Bentuk <b>cakram bikonkaf</b> sel ini memberi permukaan luas untuk pertukaran gas dan membuatnya bisa melipat melewati kapiler yang lebih sempit dari dirinya. Sel darah merah hidup hingga ${M.RBC.life} hari; lalu makrofag di limpa dan hati menguraikannya, mendaur ulang besinya, dan mengubah heme menjadi <b>bilirubin</b>, yang dikeluarkan hati dalam empedu.</p>
      <p>Pembentukan sel darah merah dikendalikan oleh <b>eritropoietin (EPO)</b>, hormon dari ginjal yang dilepas saat O₂ darah rendah, seperti di dataran tinggi. Sel darah merah atau hemoglobin yang terlalu sedikit disebut <b>anemia</b>.</p>`,
    cam: { target: [ST.rbc, 4.8, 0], az: -6, el: 8, dist: 36 }, lit: 'rbcCell', look: {}, scene: 'rbc',
    fig: "Memuat dan melepas",
  },
  {
    kicker: '6.2', title: "Golongan darah", sub: "golongan ABO dan Rh",
    body: `
      <p class="lede">Sel darah merah membawa molekul permukaan, yaitu <b>antigen</b>, yang berbeda antarorang. Jika transfusi membawa sel dengan antigen yang tidak dimiliki penerima, antibodi penerima mengikatnya dan membuatnya menggumpal (aglutinasi) lalu pecah.</p>
      ${tbl(['type', "antigen pada sel darah merah", "antibodi dalam plasma", "dapat menerima sel darah merah dari"], M.ABO.map(t => [t.type, t.antigens.join(' and ') || 'none', t.antibodies, receives(t)]))}
      <p>Aturannya: sel darah merah donor tidak boleh membawa antigen yang tidak dimiliki penerima. Jadi golongan O (tanpa antigen A atau B) bisa memberi sel darah merah kepada siapa saja, yaitu <b>donor universal</b>, dan golongan AB (tanpa anti-A maupun anti-B) bisa menerima dari siapa saja, yaitu <b>resipien universal</b>. Gambar menyalakan setiap golongan satu per satu.</p>
      <p>Golongan <b>Rh</b> menambah satu antigen lagi (D): orang Rh-positif memilikinya, orang Rh-negatif tidak. Berbeda dengan anti-A dan anti-B, antibodi anti-Rh terbentuk hanya setelah terpapar, misalnya ketika ibu Rh-negatif mengandung bayi Rh-positif; kehamilan Rh-positif berikutnya kemudian bisa diserang (penyakit hemolitik pada bayi baru lahir), yang bisa dicegah dengan suntikan yang diberikan kepada ibu.</p>`,
    cam: { target: [ST.abo, 4.6, 0], az: -6, el: 6, dist: 40 }, lit: 'typeA', look: {}, scene: 'abo',
    fig: "A, B, AB, dan O",
  },
  {
    kicker: '6.3', title: "Jantung dan jalur darah", sub: "empat bilik, empat katup, dua sirkuit",
    body: `
      <p class="lede">Jantung adalah dua pompa yang berdampingan. Sisi kanan memompa darah ke paru-paru; sisi kiri memompanya ke seluruh tubuh lainnya.</p>
      <ol>${M.PATH.map(p => `<li><b>${p.name}:</b> ${p.say}.</li>`).join('')}</ol>
      <p>Katup menjaga aliran satu arah: katup <b>trikuspid</b> dan <b>mitral</b> (bikuspid) di antara atrium dan ventrikel, serta katup semilunar <b>pulmonal</b> dan <b>aorta</b> tempat darah meninggalkan ventrikel. Penutupannya menghasilkan bunyi jantung, “lub” (katup atrioventrikular) dan “dub” (katup semilunar).</p>
      <p><b>Sirkuit paru</b> pendek dan bertekanan rendah; <b>sirkuit sistemik</b> mencapai setiap organ, sehingga dinding ventrikel kiri jauh lebih tebal. Kedua sisi memompa volume yang sama setiap denyut. Otot jantung sendiri diberi makan oleh <b>arteri koroner</b>; arteri yang tersumbat membuat sebagian dinding kekurangan pasokan: serangan jantung (infark miokard).</p>
      <p>Gambar melacak darah mengelilingi kedua sirkuit, biru saat O₂ rendah dan merah saat kaya O₂, menyalakan setiap perhentian satu per satu. Gambar dibuat dari depan, jadi sisi kanan jantung ada di sebelah kirimu.</p>`,
    cam: { target: [ST.flow, 4.6, 0], az: -8, el: 6, dist: 46 }, lit: 'lv', look: {}, scene: 'flow',
    fig: "Dua sirkuit",
  },
  {
    kicker: '6.4', title: "Denyut jantung dan EKG", sub: "sistem konduksi",
    body: `
      <p class="lede">Otot jantung berdenyut sendiri. Sel-sel khusus mengatur iramanya dan menyebarkan setiap sinyal secara berurutan, sehingga atrium berkontraksi sebelum ventrikel.</p>
      ${tbl(['part', 'does'], M.COND.map(c => [c.name, c.say]))}
      <p>Sendirian, nodus SA akan menyala ${M.SA[0]}–${M.SA[1]} kali per menit; saat istirahat saraf vagus parasimpatis memperlambatnya menjadi sekitar ${M.HR}. Penundaan nodus AV sekitar ${M.AV_MS} ms memberi atrium waktu untuk selesai mengosongkan diri.</p>
      <p><b>Elektrokardiogram (EKG)</b> merekam sinyal-sinyal ini dari kulit:</p>
      <ul>
        <li><b>Gelombang P:</b> atrium mengalami depolarisasi (lalu berkontraksi).</li>
        <li><b>Kompleks QRS:</b> ventrikel mengalami depolarisasi (lalu berkontraksi). Atrium mengalami repolarisasi pada saat yang sama, tersembunyi di dalamnya.</li>
        <li><b>Gelombang T:</b> ventrikel mengalami repolarisasi.</li>
      </ul>
      <p>Gambar menyalakan setiap bagian sistem konduksi saat jejak (bentuk ilustrasi, ${M.HR} denyut per menit) menggambar gelombang yang sesuai.</p>`,
    cam: { target: [ST.ecg, 6.2, 0], az: -6, el: 4, dist: 38 }, lit: 'sa', look: {}, scene: 'ecg',
    fig: "Sinyal dan jejak",
  },
  {
    kicker: '6.5', title: "Siklus jantung dan curah jantung", sub: "sistol, diastol, dan seberapa banyak jantung memompa",
    body: `
      <p class="lede">Satu denyut jantung, kontraksi (<b>sistol</b>) dan relaksasi (<b>diastol</b>), adalah satu siklus jantung. Pada ${M.HR} denyut per menit, siklus berlangsung 60/${M.HR} s = ${M.CC_MS} ms.</p>
      <ul>
        <li><b>Sistol atrium,</b> sekitar ${M.CC.atrial} ms: atrium mengisi penuh ventrikel.</li>
        <li><b>Sistol ventrikel,</b> sekitar ${M.CC.vsys} ms: ventrikel berkontraksi, katup AV menutup, katup semilunar membuka, dan darah dikeluarkan.</li>
        <li><b>Diastol,</b> sekitar ${M.CC.diast} ms: bilik-bilik mengendur dan terisi. Sebagian besar pengisian terjadi di sini, secara pasif.</li>
      </ul>
      <p>Ventrikel kiri terisi sampai sekitar ${M.EDV} mL (<b>volume akhir diastol</b>) dan memompa keluar sekitar ${M.SV} mL, yaitu <b>volume sekuncup</b>, menyisakan sekitar ${M.ESV} mL. Gambar menunjukkan volume sepanjang satu siklus (waktu ilustrasi).</p>
      <p><b>Curah jantung</b> adalah volume yang dipompa per menit:</p>
      <p class="eq">CO = HR × SV = ${M.HR} denyut/menit × ${M.SV} mL = ${M.HR * M.SV} mL/menit ≈ ${M.CO} L/menit</p>
      <p>kira-kira sebanyak seluruh volume darah setiap menit. Olahraga bisa menaikkannya beberapa kali lipat, dengan menaikkan laju jantung (saraf simpatis, epinefrin) sekaligus volume sekuncup (kontraksi lebih kuat; pengisian lebih banyak, mekanisme <b>Frank–Starling</b>).</p>`,
    cam: { target: [ST.cycle, 5.8, 0], az: -6, el: 4, dist: 38 }, lit: 'lvVol', look: {}, scene: 'cycle',
    fig: "Terisi dan mengosong",
  },
  {
    kicker: '6.6', title: "Pembuluh dan tekanan darah", sub: "arteri, kapiler, vena; tekanan sistolik, diastolik, dan rata-rata",
    body: `
      <p class="lede">Arteri membawa darah menjauhi jantung, vena membawanya kembali, dan kapiler, di antara keduanya, adalah tempat pertukaran dengan jaringan.</p>
      ${tbl(['vessel', 'wall', 'job'], M.VESSELS)}
      <p><b>Tekanan darah</b> adalah gaya darah pada dinding pembuluh. Di arteri besar, tekanan berayun pada setiap denyut: nilai normal orang dewasa adalah <b>${M.BP.sys}/${M.BP.dia} mm Hg</b>, sistolik per diastolik. Rata-rata yang menggerakkan aliran adalah <b>tekanan arteri rata-rata</b>:</p>
      <p class="eq">MAP = diastolik + (sistolik − diastolik)/3 = ${M.BP.dia} + (${M.BP.sys} − ${M.BP.dia})/3 ≈ ${Math.round(M.MAP)} mm Hg</p>
      <p>(Nilai diastolik lebih berbobot karena jantung lebih lama berada dalam diastol.) Tekanan turun terus sepanjang sirkuit, paling curam di <b>arteriol</b>, yang dinding berototnya menentukan berapa banyak darah yang diterima setiap organ. Di vena tekanannya rendah, jadi vena mengandalkan katup dan pemerasan oleh otot rangka di sekitarnya untuk mengembalikan darah. Gambar menunjukkan tekanan sepanjang sirkuit sistemik (bentuk ilustrasi), berdenyut pada setiap denyut jantung.</p>
      <p>Tekanan darah tinggi jangka panjang (<b>hipertensi</b>) membebani jantung dan merusak pembuluh; sering kali tanpa gejala.</p>`,
    cam: { target: [ST.bp, 5.6, 0], az: -6, el: 4, dist: 40 }, lit: 'pressure', look: {}, scene: 'bp',
    fig: "Tekanan sepanjang jalur",
  },
  {
    kicker: '6.7', title: "Limfe dan kekebalan", sub: "sistem limfatik; pertahanan bawaan dan adaptif",
    body: `
      <p class="lede">Di kapiler, sedikit lebih banyak cairan yang bocor keluar daripada yang diserap kembali. <b>Sistem limfatik</b> mengumpulkan cairan itu, yang kini disebut <b>limfe</b>, dan mengembalikannya ke darah lewat vena dekat jantung.</p>
      <p>Dalam perjalanan, limfe melewati <b>kelenjar limfe</b>, yang menyaringnya. Limfositnya bertemu patogen yang mungkin dibawa limfe, itulah sebabnya kelenjar membengkak saat infeksi. Organ limfatik lainnya adalah <b>limpa</b> (menyaring darah, membuang sel darah merah tua), <b>timus</b> (sel T menjadi matang), dan sumsum tulang merah (tempat semua sel darah dibuat).</p>
      ${tbl(['defense', 'what', 'how'], M.DEFENSE)}
      <p>Pertahanan bawaan merespons dalam hitungan menit sampai jam, dengan cara yang sama setiap kali. Respons adaptif butuh beberapa hari pada pertama kali, tetapi spesifik, dan meninggalkan <b>sel memori</b>, sehingga paparan kedua dihadapi dengan cepat dan kuat. <b>Vaksin</b> memanfaatkan hal ini: bentuk antigen yang tidak berbahaya melatih sistem adaptif lebih dulu.</p>`,
    cam: { target: [ST.lymph - 0.6, 4.6, 0], az: -6, el: 8, dist: 46 }, lit: 'node', look: {}, scene: 'lymph',
    fig: "Cairan kembali ke darah",
  },
];

const step = k => ({ text: `${M.PATH.find(p => p.key === k).name}: ${M.PATH.find(p => p.key === k).say}.`, facts: s => [["menyala sekarang", pathNow(s).name]] });
const cond = k => ({ text: `${M.COND.find(c => c.key === k).name}: ${M.COND.find(c => c.key === k).say}.`, facts: s => [["menyala sekarang", condNow(s)]] });
const typ = t => ({ text: `Golongan ${t.type}: antigen ${t.antigens.join(' and ') || 'none'}; antibodi plasma ${t.antibodies}.`, facts: () => [["dapat menerima dari", receives(t)]] });
export const PLATES = {
  tube: { text: "Tabung darah setelah diputar.", facts: () => [['plasma', `${M.SPUN.plasma}%`], ["lapisan buffy", `di bawah ${M.SPUN.buffy}%`], ["sel darah merah", `${M.SPUN.rbc}%`]] },
  rbcLayer: { text: "Sel darah merah yang terpadatkan: hematokrit.", facts: () => [['hematocrit', `sekitar ${M.SPUN.rbc}%`]] },
  buffy: { text: "Lapisan buffy: sel darah putih dan trombosit.", facts: () => [["sel darah putih", "5000–10,000 per µL"]] },
  plasma: { text: "Plasma: sebagian besar air, dengan protein dan zat terlarut.", facts: () => M.PLASMA.map(p => [p[0], p[1]]) },
  lungSide: { text: "Sebuah alveolus di paru-paru, tempat O₂ tinggi.", facts: () => [['hemoglobin', "memuat O₂"]] },
  tissueSide: { text: "Jaringan tubuh, tempat O₂ rendah.", facts: () => [['hemoglobin', "melepas O₂"]] },
  rbcCell: { text: "Sel darah merah: cakram bikonkaf tanpa inti.", facts: () => [['lives', `sampai ${M.RBC.life} hari`], ["dibuat di bawah kendali", "eritropoietin (EPO)"]] },
  hb: { text: "Gugus heme hemoglobin, masing-masing dengan satu atom besi.", facts: () => [["O₂ per hemoglobin", `naik ke ${M.RBC.hemes}`]] },
  o2: { text: "Oksigen terikat pada hemoglobin.", facts: s => [["tempat terisi sekarang", `${Math.round(M.loadAt(M.U(s, 'rbc')) * M.RBC.hemes)} of ${M.RBC.hemes}`]] },
  typeA: typ(M.ABO[0]), typeB: typ(M.ABO[1]), typeAB: typ(M.ABO[2]), typeO: typ(M.ABO[3]),
  antibodies: { text: "Antibodi yang dibawa setiap golongan dalam plasmanya: melawan antigen yang tidak dimilikinya.", facts: s => [["golongan yang menyala", aboNow(s).type]] },
  ra: step('ra'), rv: step('rv'), lungs: step('lungs'), la: step('la'), lv: step('lv'), bodyH: step('bodyH'),
  bloodFlow: { text: "Darah mengelilingi kedua sirkuit: biru saat O₂ rendah, merah saat kaya O₂.", facts: s => [["menyala sekarang", pathNow(s).name]] },
  heartC: { text: "Jantung, tembus pandang.", facts: () => [["laju saat istirahat", `sekitar ${M.HR} denyut per menit`]] },
  sa: cond('sa'), av: cond('av'), his: cond('his'), purk: cond('purk'),
  ecgTrace: { text: "EKG: gelombang P, kompleks QRS, gelombang T (bentuk ilustrasi).", facts: s => [['now', M.ecgSay(M.clk(s, 'ecg') % (2 * M.BEAT))]] },
  lvVol: { text: "Volume ventrikel kiri sepanjang satu siklus (waktu ilustrasi).", facts: () => [['end-diastolic', `sekitar ${M.EDV} mL`], ["volume sekuncup", `sekitar ${M.SV} mL`], ['end-systolic', `sekitar ${M.ESV} mL`]] },
  phases: { text: "Tiga fase dari satu siklus 800 ms.", facts: () => [["sistol atrium", `${M.CC.atrial} ms`], ["sistol ventrikel", `${M.CC.vsys} ms`], ['diastole', `${M.CC.diast} ms`]] },
  heartV: { text: "Ventrikel, membengkak dan menyusut mengikuti volumenya.", facts: () => [["curah jantung", `${M.HR} × ${M.SV} mL ≈ ${M.CO} L/menit`]] },
  artery: { text: `Arteri: ${M.VESSELS[0][1]}.`, facts: () => [['job', M.VESSELS[0][2]]] },
  capillary: { text: `Kapiler: ${M.VESSELS[1][1]}.`, facts: () => [['job', M.VESSELS[1][2]]] },
  vein: { text: `Vena: ${M.VESSELS[2][1]}.`, facts: () => [['job', M.VESSELS[2][2]]] },
  pressure: { text: "Tekanan sepanjang sirkuit sistemik (bentuk ilustrasi): berdenyut di arteri dan turun paling banyak di arteriol.", facts: () => [['normal', `${M.BP.sys}/${M.BP.dia} mm Hg`]] },
  mapLine: { text: "Tekanan arteri rata-rata.", facts: () => [['MAP', `${Math.round(M.MAP)} mm Hg`]] },
  capBed: { text: "Kapiler darah: lebih banyak cairan bocor keluar daripada yang kembali.", facts: () => [["cairan yang bocor", "dikumpulkan sebagai limfe"]] },
  lymphVessel: { text: "Pembuluh limfatik, berkatup, membawa limfe menuju jantung.", facts: () => [["bermuara ke", "vena dekat jantung"]] },
  node: { text: "Kelenjar limfe, menyaring limfe.", facts: () => [['swells', "saat infeksi"]] },
  lymphocytes: { text: "Limfosit dalam kelenjar: sel B dan sel T.", facts: () => [["sel B", 'antibodies'], ["sel T", "mengoordinasi; membunuh sel yang terinfeksi"]] },
  veinL: { text: "Vena dekat jantung, tempat limfe kembali ke darah.", facts: () => [['vein', 'subclavian']] },
};
