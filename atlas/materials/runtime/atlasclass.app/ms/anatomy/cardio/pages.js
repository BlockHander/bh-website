// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const pathNow = s => M.PATH[M.cycle(s, 'flow', M.PATH.length).k];
const aboNow = s => M.ABO[M.cycle(s, 'abo', M.ABO.length).k];
const condNow = s => { const k = M.condAt(M.clk(s, 'ecg') % (2 * M.BEAT)); return k < 0 ? "tiada: antara denyutan" : M.COND[k].name; };
const receives = r => M.ABO.filter(d => M.canGive(d, r)).map(d => d.type).join(', ');

export const PAGES = [
  {
    kicker: "Bab 6", title: "Darah, jantung dan salur darah", sub: "darah, jantung sebagai pam, salur darah dan tekanan darah, limfa dan imuniti",
    body: `
      <p class="lede">Darah ialah tisu penghubung dengan matriks cecair. Ia membawa oksigen, nutrien, hormon, bahan buangan dan haba, mempertahankan badan, dan menutup kebocorannya sendiri dengan pembekuan.</p>
      <p>Pusingkan sebuah tiub darah dan ia akan terpisah. Rajah menunjukkan hasilnya:</p>
      <ul>
        <li><b>Plasma</b> di atas, kira-kira ${M.SPUN.plasma}% daripada isi padu.</li>
        <li><b>Lapisan buffy</b> nipis yang terdiri daripada sel darah putih dan platelet, di bawah ${M.SPUN.buffy}%.</li>
        <li><b>Sel darah merah</b> di bawah, kira-kira ${M.SPUN.rbc}%. Bahagian itu ialah <b>hematokrit</b>.</li>
      </ul>
      ${tbl(["bahagian plasma", 'what', 'role'], M.PLASMA)}
      ${tbl(["unsur terbentuk", "berapa ramai", 'role'], M.CELLS)}
      <p>Semua unsur terbentuk datang daripada sel stem dalam sumsum tulang merah (<b>hemopoiesis</b>). Bab ini mengikuti darah: selnya, kumpulannya, jantung yang mengepamnya, salur yang membawanya, dan sistem limfa yang mengembalikan apa yang bocor keluar.</p>`,
    cam: { target: [ST.blood, 4.6, 0], az: -10, el: 6, dist: 34 }, lit: 'rbcLayer', look: {}, scene: 'blood',
    fig: "Darah, selepas diputar",
  },
  {
    kicker: '6.1', title: "Sel darah merah dan hemoglobin", sub: "bagaimana darah membawa oksigen",
    body: `
      <p class="lede">Sel darah merah (eritrosit) ialah beg hemoglobin. Sel yang matang tidak mempunyai nukleus dan mitokondria, yang memberi ruang untuk lebih banyak hemoglobin dan bermakna ia tidak menggunakan O₂ yang dibawanya.</p>
      <p>Setiap molekul <b>hemoglobin</b> mempunyai ${M.RBC.hemes} rantai protein, setiap satu memegang kumpulan <b>heme</b> dengan atom ferum yang mengikat satu O₂, jadi satu hemoglobin membawa sehingga ${M.RBC.hemes} O₂. Dalam peparu, tempat O₂ tinggi, hemoglobin memuatkannya; dalam tisu, tempat O₂ rendah, ia melepaskannya. Rajah menggerakkan satu sel ulang-alik.</p>
      <p>Bentuk <b>cakera bikonkaf</b> sel memberi permukaan luas untuk pertukaran gas dan membolehkannya terlipat melalui kapilari yang lebih sempit daripadanya. Sel darah merah hidup sehingga ${M.RBC.life} hari; kemudian makrofaj dalam limpa dan hati menguraikannya, mengitar semula ferum dan menukar heme menjadi <b>bilirubin</b>, yang diekskresikan oleh hati dalam hempedu.</p>
      <p>Penghasilan sel darah merah dikawal oleh <b>eritropoietin (EPO)</b>, hormon daripada buah pinggang yang dibebaskan apabila O₂ darah rendah, seperti di tempat tinggi. Sel darah merah yang terlalu sedikit atau hemoglobin yang terlalu sedikit ialah <b>anemia</b>.</p>`,
    cam: { target: [ST.rbc, 4.8, 0], az: -6, el: 8, dist: 36 }, lit: 'rbcCell', look: {}, scene: 'rbc',
    fig: "Pemuatan dan pembebasan",
  },
  {
    kicker: '6.2', title: "Jenis darah", sub: "kumpulan ABO dan Rh",
    body: `
      <p class="lede">Sel darah merah membawa molekul permukaan, iaitu <b>antigen</b>, yang berbeza antara orang. Jika pemindahan darah membawa masuk sel yang mempunyai antigen yang tidak dimiliki penerima, antibodi penerima mengikatnya dan menyebabkannya berkelompok (aglutinasi) dan pecah.</p>
      ${tbl(['type', "antigen pada sel darah merah", "antibodi dalam plasma", "boleh menerima sel darah merah daripada"], M.ABO.map(t => [t.type, t.antigens.join(' and ') || 'none', t.antibodies, receives(t)]))}
      <p>Peraturannya: sel darah merah penderma tidak boleh membawa antigen yang tidak dimiliki penerima. Jadi jenis O (tiada antigen A atau B) boleh memberi sel darah merah kepada sesiapa sahaja, iaitu <b>penderma universal</b>, dan jenis AB (tiada anti-A atau anti-B) boleh menerima daripada sesiapa sahaja, iaitu <b>penerima universal</b>. Rajah menerangi setiap jenis satu demi satu.</p>
      <p>Kumpulan <b>Rh</b> menambah satu lagi antigen (D): orang Rh positif memilikinya, orang Rh negatif tidak. Tidak seperti anti-A dan anti-B, antibodi anti-Rh terbentuk hanya selepas pendedahan, seperti apabila ibu Rh negatif mengandungkan bayi Rh positif; kehamilan Rh positif yang kemudian boleh diserang (penyakit hemolisis bayi baru lahir), yang dicegah oleh suntikan yang diberikan kepada ibu.</p>`,
    cam: { target: [ST.abo, 4.6, 0], az: -6, el: 6, dist: 40 }, lit: 'typeA', look: {}, scene: 'abo',
    fig: "A, B, AB dan O",
  },
  {
    kicker: '6.3', title: "Jantung dan laluan darah", sub: "empat kebuk, empat injap, dua litar",
    body: `
      <p class="lede">Jantung ialah dua pam yang bersebelahan. Sebelah kanan mengepam darah ke peparu; sebelah kiri mengepamnya ke seluruh badan yang lain.</p>
      <ol>${M.PATH.map(p => `<li><b>${p.name}:</b> ${p.say}.</li>`).join('')}</ol>
      <p>Injap memastikan aliran satu arah: injap <b>trikuspid</b> dan <b>mitral</b> (bikuspid) antara atrium dan ventrikel, injap semilunar <b>pulmonari</b> dan <b>aorta</b> di tempat darah meninggalkan ventrikel. Penutupannya menghasilkan bunyi jantung, “lub” (injap atrioventrikel) dan “dub” (injap semilunar).</p>
      <p><b>Litar pulmonari</b> pendek dan bertekanan rendah; <b>litar sistemik</b> sampai ke setiap organ, jadi dinding ventrikel kiri jauh lebih tebal. Kedua-dua belah mengepam isi padu yang sama pada setiap denyutan. Otot jantung itu sendiri dibekalkan oleh <b>arteri koronari</b>; arteri yang tersumbat melaparkan sebahagian dinding: serangan jantung (infarksi miokardium).</p>
      <p>Rajah menjejaki darah mengelilingi kedua-dua litar, biru apabila rendah O₂ dan merah apabila kaya O₂, menerangi setiap perhentian satu demi satu. Ia dilukis dari hadapan, jadi sebelah kanan jantung berada di sebelah kiri anda.</p>`,
    cam: { target: [ST.flow, 4.6, 0], az: -8, el: 6, dist: 46 }, lit: 'lv', look: {}, scene: 'flow',
    fig: "Dua litar",
  },
  {
    kicker: '6.4', title: "Denyutan jantung dan ECG", sub: "sistem pengaliran",
    body: `
      <p class="lede">Otot jantung berdenyut sendiri. Sel khas menetapkan irama dan menyebarkan setiap isyarat mengikut urutan, jadi atrium mengecut sebelum ventrikel.</p>
      ${tbl(['part', 'does'], M.COND.map(c => [c.name, c.say]))}
      <p>Bersendirian, nodus SA akan mencetus ${M.SA[0]}–${M.SA[1]} kali seminit; ketika rehat, saraf vagus parasimpatetik memperlahankannya kepada kira-kira ${M.HR}. Kelengahan nodus AV kira-kira ${M.AV_MS} ms memberi atrium masa untuk selesai dikosongkan.</p>
      <p><b>Elektrokardiogram (ECG)</b> merakam isyarat ini dari kulit:</p>
      <ul>
        <li><b>Gelombang P:</b> atrium mengalami depolarisasi (kemudian mengecut).</li>
        <li><b>Kompleks QRS:</b> ventrikel mengalami depolarisasi (kemudian mengecut). Atrium mengalami repolarisasi pada masa yang sama, tersembunyi di dalamnya.</li>
        <li><b>Gelombang T:</b> ventrikel mengalami repolarisasi.</li>
      </ul>
      <p>Rajah menerangi setiap bahagian sistem pengaliran apabila surih (bentuk ilustrasi, ${M.HR} denyutan seminit) melukis gelombang yang sepadan.</p>`,
    cam: { target: [ST.ecg, 6.2, 0], az: -6, el: 4, dist: 38 }, lit: 'sa', look: {}, scene: 'ecg',
    fig: "Isyarat dan surih",
  },
  {
    kicker: '6.5', title: "Kitar jantung dan keluaran jantung", sub: "sistol, diastol, dan berapa banyak jantung mengepam",
    body: `
      <p class="lede">Satu denyutan jantung, pengecutan (<b>sistol</b>) dan pengenduran (<b>diastol</b>), ialah satu kitar jantung. Pada ${M.HR} denyutan seminit ia berlangsung 60/${M.HR} s = ${M.CC_MS} ms.</p>
      <ul>
        <li><b>Sistol atrium,</b> kira-kira ${M.CC.atrial} ms: atrium mengisi penuh ventrikel.</li>
        <li><b>Sistol ventrikel,</b> kira-kira ${M.CC.vsys} ms: ventrikel mengecut, injap AV tertutup, injap semilunar terbuka dan darah dikeluarkan.</li>
        <li><b>Diastol,</b> kira-kira ${M.CC.diast} ms: kebuk mengendur dan terisi. Kebanyakan pengisian berlaku di sini, secara pasif.</li>
      </ul>
      <p>Ventrikel kiri terisi kira-kira ${M.EDV} mL (<b>isi padu akhir diastol</b>) dan mengepam keluar kira-kira ${M.SV} mL, iaitu <b>isi padu strok</b>, meninggalkan kira-kira ${M.ESV} mL. Rajah melukis isi padu sepanjang satu kitar (masa ilustrasi).</p>
      <p><b>Keluaran jantung</b> ialah isi padu yang dipam seminit:</p>
      <p class="eq">CO = HR × SV = ${M.HR} denyutan/min × ${M.SV} mL = ${M.HR * M.SV} mL/min ≈ ${M.CO} L/min</p>
      <p>hampir seluruh isi padu darah setiap minit. Senaman boleh menaikkannya beberapa kali ganda, dengan menaikkan kedua-dua kadar denyutan jantung (saraf simpatetik, epinefrin) dan isi padu strok (pengecutan lebih kuat; lebih banyak pengisian, mekanisme <b>Frank–Starling</b>).</p>`,
    cam: { target: [ST.cycle, 5.8, 0], az: -6, el: 4, dist: 38 }, lit: 'lvVol', look: {}, scene: 'cycle',
    fig: "Pengisian dan pengosongan",
  },
  {
    kicker: '6.6', title: "Salur darah dan tekanan darah", sub: "arteri, kapilari, vena; tekanan sistolik, diastolik dan min",
    body: `
      <p class="lede">Arteri membawa darah menjauhi jantung, vena membawanya kembali, dan kapilari, di antara keduanya, ialah tempat pertukaran dengan tisu berlaku.</p>
      ${tbl(['vessel', 'wall', 'job'], M.VESSELS)}
      <p><b>Tekanan darah</b> ialah daya darah pada dinding salur. Dalam arteri besar, ia berayun pada setiap denyutan: nilai biasa orang dewasa ialah <b>${M.BP.sys}/${M.BP.dia} mm Hg</b>, sistolik atas diastolik. Purata yang mendorong aliran ialah <b>tekanan arteri min</b>:</p>
      <p class="eq">MAP = diastolik + (sistolik − diastolik)/3 = ${M.BP.dia} + (${M.BP.sys} − ${M.BP.dia})/3 ≈ ${Math.round(M.MAP)} mm Hg</p>
      <p>(Nilai diastolik lebih berat kerana jantung menghabiskan masa lebih lama dalam diastol.) Tekanan turun secara berterusan di sepanjang litar, paling curam merentasi <b>arteriol</b>, yang dinding berototnya menentukan berapa banyak darah yang diterima setiap organ. Pada vena ia rendah, jadi vena bergantung pada injap dan pada pemerasan oleh otot rangka di sekelilingnya untuk mengembalikan darah. Rajah melukis tekanan di sepanjang litar sistemik (bentuk ilustrasi), berdenyut pada setiap denyutan.</p>
      <p>Tekanan darah tinggi jangka panjang (<b>hipertensi</b>) memberi tekanan kepada jantung dan merosakkan salur; ia selalunya tiada gejala.</p>`,
    cam: { target: [ST.bp, 5.6, 0], az: -6, el: 4, dist: 40 }, lit: 'pressure', look: {}, scene: 'bp',
    fig: "Tekanan di sepanjang jalan",
  },
  {
    kicker: '6.7', title: "Limfa dan imuniti", sub: "sistem limfa; pertahanan semula jadi dan adaptif",
    body: `
      <p class="lede">Pada kapilari, sedikit lebih banyak bendalir bocor keluar daripada yang diambil semula. <b>Sistem limfa</b> mengumpul bendalir itu, yang kini dipanggil <b>limfa</b>, dan mengembalikannya ke dalam darah melalui vena berhampiran jantung.</p>
      <p>Dalam perjalanan, limfa melalui <b>nodus limfa</b>, yang menapisnya. Limfositnya bertemu mana-mana patogen yang dibawanya, itulah sebabnya nodus membengkak semasa jangkitan. Organ limfa lain ialah <b>limpa</b> (menapis darah, menyingkirkan sel darah merah yang tua), <b>timus</b> (sel T matang) dan sumsum tulang merah (semua sel darah dihasilkan).</p>
      ${tbl(['defense', 'what', 'how'], M.DEFENSE)}
      <p>Pertahanan semula jadi bertindak balas dalam beberapa minit hingga jam, dengan cara yang sama setiap kali. Gerak balas adaptif mengambil masa beberapa hari pada kali pertama, tetapi ia khusus, dan ia meninggalkan <b>sel memori</b>, jadi pendedahan kedua dihadapi dengan pantas dan kuat. <b>Vaksin</b> menggunakan perkara ini: bentuk antigen yang tidak berbahaya melatih sistem adaptif lebih awal.</p>`,
    cam: { target: [ST.lymph - 0.6, 4.6, 0], az: -6, el: 8, dist: 46 }, lit: 'node', look: {}, scene: 'lymph',
    fig: "Bendalir kembali ke darah",
  },
];

const step = k => ({ text: `${M.PATH.find(p => p.key === k).name}: ${M.PATH.find(p => p.key === k).say}.`, facts: s => [["diterangi sekarang", pathNow(s).name]] });
const cond = k => ({ text: `${M.COND.find(c => c.key === k).name}: ${M.COND.find(c => c.key === k).say}.`, facts: s => [["sedang mencetus", condNow(s)]] });
const typ = t => ({ text: `Jenis ${t.type}: antigen ${t.antigens.join(' and ') || 'none'}; antibodi plasma ${t.antibodies}.`, facts: () => [["boleh menerima daripada", receives(t)]] });
export const PLATES = {
  tube: { text: "Tiub darah selepas diputar.", facts: () => [['plasma', `${M.SPUN.plasma}%`], ["lapisan buffy", `kurang ${M.SPUN.buffy}%`], ["sel darah merah", `${M.SPUN.rbc}%`]] },
  rbcLayer: { text: "Sel darah merah yang termampat: hematokrit.", facts: () => [['hematocrit', `kira-kira ${M.SPUN.rbc}%`]] },
  buffy: { text: "Lapisan buffy: sel darah putih dan platelet.", facts: () => [["sel darah putih", "5000–10,000 per µL"]] },
  plasma: { text: "Plasma: kebanyakannya air, dengan protein dan zat terlarut.", facts: () => M.PLASMA.map(p => [p[0], p[1]]) },
  lungSide: { text: "Alveolus dalam peparu, tempat O₂ tinggi.", facts: () => [['hemoglobin', "memuatkan O₂"]] },
  tissueSide: { text: "Tisu badan, tempat O₂ rendah.", facts: () => [['hemoglobin', "membebaskan O₂"]] },
  rbcCell: { text: "Sel darah merah: cakera bikonkaf tanpa nukleus.", facts: () => [['lives', `sehingga ${M.RBC.life} hari`], ["dihasilkan di bawah kawalan", "eritropoietin (EPO)"]] },
  hb: { text: "Kumpulan heme hemoglobin, masing-masing dengan atom ferum.", facts: () => [["O₂ bagi setiap hemoglobin", `naik ke ${M.RBC.hemes}`]] },
  o2: { text: "Oksigen terikat pada hemoglobin.", facts: s => [["tapak terisi sekarang", `${Math.round(M.loadAt(M.U(s, 'rbc')) * M.RBC.hemes)} of ${M.RBC.hemes}`]] },
  typeA: typ(M.ABO[0]), typeB: typ(M.ABO[1]), typeAB: typ(M.ABO[2]), typeO: typ(M.ABO[3]),
  antibodies: { text: "Antibodi yang dibawa oleh setiap jenis dalam plasmanya: melawan antigen yang tidak dimilikinya.", facts: s => [["jenis yang diterangi", aboNow(s).type]] },
  ra: step('ra'), rv: step('rv'), lungs: step('lungs'), la: step('la'), lv: step('lv'), bodyH: step('bodyH'),
  bloodFlow: { text: "Darah mengelilingi kedua-dua litar: biru apabila rendah O₂, merah apabila kaya O₂.", facts: s => [["diterangi sekarang", pathNow(s).name]] },
  heartC: { text: "Jantung, lutsinar.", facts: () => [["kadar ketika rehat", `kira-kira ${M.HR} denyutan seminit`]] },
  sa: cond('sa'), av: cond('av'), his: cond('his'), purk: cond('purk'),
  ecgTrace: { text: "ECG: gelombang P, kompleks QRS, gelombang T (bentuk ilustrasi).", facts: s => [['now', M.ecgSay(M.clk(s, 'ecg') % (2 * M.BEAT))]] },
  lvVol: { text: "Isi padu ventrikel kiri sepanjang satu kitar (masa ilustrasi).", facts: () => [['end-diastolic', `kira-kira ${M.EDV} mL`], ["isi padu strok", `kira-kira ${M.SV} mL`], ['end-systolic', `kira-kira ${M.ESV} mL`]] },
  phases: { text: "Tiga fasa bagi satu kitar 800 ms.", facts: () => [["sistol atrium", `${M.CC.atrial} ms`], ["sistol ventrikel", `${M.CC.vsys} ms`], ['diastole', `${M.CC.diast} ms`]] },
  heartV: { text: "Ventrikel, membengkak dan mengecut mengikut isi padunya.", facts: () => [["keluaran jantung", `${M.HR} × ${M.SV} mL ≈ ${M.CO} L/min`]] },
  artery: { text: `Arteri: ${M.VESSELS[0][1]}.`, facts: () => [['job', M.VESSELS[0][2]]] },
  capillary: { text: `Kapilari: ${M.VESSELS[1][1]}.`, facts: () => [['job', M.VESSELS[1][2]]] },
  vein: { text: `Vena: ${M.VESSELS[2][1]}.`, facts: () => [['job', M.VESSELS[2][2]]] },
  pressure: { text: "Tekanan di sepanjang litar sistemik (bentuk ilustrasi): ia berdenyut dalam arteri dan turun paling banyak merentasi arteriol.", facts: () => [['normal', `${M.BP.sys}/${M.BP.dia} mm Hg`]] },
  mapLine: { text: "Tekanan arteri min.", facts: () => [['MAP', `${Math.round(M.MAP)} mm Hg`]] },
  capBed: { text: "Kapilari darah: lebih banyak bendalir bocor keluar daripada yang kembali.", facts: () => [["bendalir yang bocor", "dikumpul sebagai limfa"]] },
  lymphVessel: { text: "Salur limfa, dengan injap, membawa limfa ke arah jantung.", facts: () => [["mengalir ke dalam", "vena berhampiran jantung"]] },
  node: { text: "Nodus limfa, menapis limfa.", facts: () => [['swells', "semasa jangkitan"]] },
  lymphocytes: { text: "Limfosit dalam nodus: sel B dan sel T.", facts: () => [["sel B", 'antibodies'], ["sel T", "menyelaras; membunuh sel yang dijangkiti"]] },
  veinL: { text: "Vena berhampiran jantung, tempat limfa kembali ke dalam darah.", facts: () => [['vein', 'subclavian']] },
};
