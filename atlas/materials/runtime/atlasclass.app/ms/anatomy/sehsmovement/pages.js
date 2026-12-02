// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const range = r => `${r[0]}° hingga ${r[1]}°`;
const FX = [2, 4, 6, 8, 10];

export const PAGES = [
  {
    kicker: "Bab 10", title: "Pergerakan dan tuas", sub: "satah, sendi dan tuas badan",
    body: `
      <p class="lede">Untuk menerangkan sesuatu gerakan dengan tepat, semua orang mesti bermula daripada postur yang sama dan menggunakan istilah yang sama. Postur itu ialah <b>posisi anatomi</b>: berdiri tegak, menghadap ke hadapan, kaki rapat, lengan di sisi dan <b>tapak tangan menghadap ke hadapan</b>.</p>
      <p>Setiap istilah arah menerangkan di mana satu bahagian terletak relatif kepada bahagian lain, seolah-olah badan berada dalam posisi itu, walau apa pun yang sebenarnya dilakukannya. Istilah itu berpasangan dengan lawannya:</p>
      ${tbl(['term', 'means', 'example'], M.DIRS.map(d => [d.pair.join(' / '), d.is, d.ex]))}
      <p>Proksimal dan distal digunakan untuk anggota; superior dan inferior untuk kepala dan batang tubuh. Beberapa pasangan lagi:</p>
      ${tbl(['term', 'means'], M.MORE_DIRS)}
      <p>Bab ini menamakan satah yang digunakan badan untuk bergerak, gerakan pada setiap sendi, dan kemudian menganggap tulang dan otot sebagai <b>tuas</b>: otot menarik tulang, yang berputar pada sendi.</p>`,
    cam: { target: [ST.position, 4.8, 0], az: 28, el: 10, dist: 34 }, lit: 'dirs', look: {}, scene: 'position',
    fig: "Kedudukan anatomi",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "Satah dan paksi", sub: "tiga hirisan melalui badan, dan garis yang menjadi paksi putaran gerakan",
    body: `
      <p class="lede">Tiga <b>satah</b> khayalan memotong badan pada sudut tepat antara satu sama lain. Kebanyakan gerakan berlaku dalam salah satunya, berputar pada <b>paksi</b> yang serenjang dengan satah itu.</p>
      ${tbl(['plane', "membahagikan badan kepada", 'axis', 'movements'], M.PLANES.map(p => [p.name, p.divides, p.axis, p.moves]))}
      <p>Rajah mengambil setiap satah secara bergilir: lengan diangkat ke hadapan dalam satah <b>sagital</b>, berputar pada paksi sisi ke sisi melalui bahu; lengan diangkat ke sisi dalam satah <b>frontal</b>, berputar pada paksi hadapan ke belakang; seluruh badan berpusing dalam satah <b>melintang</b> pada paksi menegak.</p>
      ${tbl(['plane', "contoh dalam sukan"], M.PLANES.map(p => [p.name, p.ex]))}
      <p>Gerakan sukan sebenar selalunya menggabungkan satah: servis tenis menggunakan ketiga-tiganya. Menganalisis satu sendi pada satu masa menjadikannya mudah diurus.</p>`,
    cam: { target: [ST.planes, 4.8, 0], az: 36, el: 16, dist: 40 }, lit: 'axis', look: {}, scene: 'planes',
    fig: "Satah dan paksi",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "Fleksi dan ekstensi", sub: "membengkok dan meluruskan, dalam satah sagital",
    body: `
      <p class="lede"><b>Fleksi</b> mengurangkan sudut pada sendi; <b>ekstensi</b> menambahnya, kembali ke arah posisi anatomi. Kedua-duanya berlaku dalam satah sagital.</p>
      ${tbl(['term', 'means'], M.MOVES.filter(m => ["Fleksi", "Sambungan", "Dorsifleksi", "Fleksi plantar"].includes(m.name)).map(m => [m.name, m.is]))}
      <p>Rajah, dilihat dari sisi, melalui empat sendi. Sudut ialah julat tipikal dari posisi anatomi, bukan had yang dicapai oleh setiap orang:</p>
      ${tbl(['movement', 'joint', "julat tipikal"], M.SAGITTAL.map(j => [j.name, j.joint, j.key === 'ankle' ? `${-j.range[0]}° fleksi plantar hingga ${j.range[1]}° dorsifleksi` : `0° hingga ${j.range[1]}° fleksi`]))}
      <p>Pada bahu, fleksi mengangkat lengan ke hadapan; pada lutut, fleksi membawa tumit ke arah punggung. Pada buku lali, istilahnya berubah: mengangkat bahagian atas kaki ke arah tulang kering ialah <b>dorsifleksi</b>, dan menghalakan jari kaki, seperti ketika berjingkat, ialah <b>fleksi plantar</b>.</p>
      <p>Sepakan menunjukkan pasangan itu secara berurutan: lutut melentur apabila kaki diayun ke belakang, kemudian meluruskan apabila diayun ke hadapan.</p>`,
    cam: { target: [ST.flex, 4.8, 0], az: 0, el: 6, dist: 32 }, lit: 'flexbody', look: {}, scene: 'flex',
    fig: "Fleksi dan ekstensi",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "Abduksi, putaran dan sirkumduksi", sub: "menjauhi garis tengah, mengelilingi paksi panjang, dan dalam bentuk kon",
    body: `
      <p class="lede">Gerakan dalam satah frontal membawa anggota menjauhi atau kembali ke arah garis tengah badan; putaran memusingkan sesuatu bahagian pada paksi panjangnya sendiri.</p>
      ${tbl(['term', 'means'], M.MOVES.filter(m => ["Abduksi", "Adduksi", "Putaran", "Sirkumduksi"].includes(m.name)).map(m => [m.name, m.is]))}
      <p>Rajah, dari hadapan:</p>
      ${tbl(['movement', "julat tipikal"], M.FRONTAL.map(j => [j.name, j.key === 'neckrot' ? `kira-kira ${j.range[1]}° ke setiap arah` : j.key === 'circum' ? "satu bulatan penuh" : range(j.range)]))}
      <p><b>Abduksi</b> bahu mengangkat lengan ke sisi, seperti dalam lompat bintang; <b>adduksi</b> membawanya kembali. Putaran kepala ialah pusingan dalam satah melintang pada paksi menegak. <b>Sirkumduksi</b> bukan arah baharu: ia merantaikan fleksi, abduksi, ekstensi dan adduksi, jadi tangan melakar bulatan dan lengan menyapu satu kon. Ia memerlukan sendi lesung dan bebola, seperti bahu atau pinggul, atau sendi yang bergerak dalam dua satah.</p>`,
    cam: { target: [ST.abduct, 5.2, 0], az: 18, el: 10, dist: 34 }, lit: 'abbody', look: {}, scene: 'abduct',
    fig: "Abduksi dan sirkumduksi",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "Lebih banyak istilah pergerakan", sub: "lengan bawah, kaki dan gelang bahu",
    body: `
      <p class="lede">Sesetengah sendi mempunyai gerakan tersendiri, dengan nama tersendiri.</p>
      ${tbl(['movement', 'means'], M.OTHER.map(o => [o.name, o.is]))}
      <p>Dalam rajah, siku dibengkokkan kepada 90° supaya pusingan lengan bawah dapat dilihat. Dengan tapak tangan menghadap ke atas, lengan bawah <b>disupinasikan</b> (seperti tangan memegang mangkuk sup); apabila tapak tangan dipusing ke bawah ia <b>dipronasikan</b>. Tulang radius bergolek melintasi tulang ulna untuk melakukannya, jadi ini ialah putaran pada siku dan pergelangan tangan, bukan bahu.</p>
      <p>Kaki <b>menginversi</b> apabila tapaknya berpusing ke dalam, gerakan di sebalik kebanyakan terkehel buku lali, dan <b>mengeversi</b> apabila berpusing ke luar. Gelang bahu <b>dinaikkan</b> semasa mengangkat bahu dan <b>diturunkan</b> semasa merendahkannya.</p>
      ${tbl(['term', 'means'], M.MORE_MOVES)}`,
    cam: { target: [ST.other, 4.8, 0], az: 24, el: 14, dist: 32 }, lit: 'otbody', look: {}, scene: 'other',
    fig: "Pronasi, inversi, elevasi",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "Menganalisis satu pergerakan: skuat", sub: "sendi demi sendi, fasa demi fasa",
    body: `
      <p class="lede">Analisis gerakan menamakan, bagi setiap sendi dan setiap fasa, gerakan, satahnya dan otot yang menggerakkannya.</p>
      ${tbl(['joint', "turun", "naik", 'plane', "otot utama"], M.SQUAT.map(j => [j.joint, j.down, j.up, j.plane, j.agonist]))}
      <p>Dalam cangkung ilustrasi ini, kedudukan paling bawah mempunyai ${M.SQ.hip}° fleksi pinggul, ${M.SQ.knee}° fleksi lutut dan ${M.SQ.ankle}° dorsifleksi. Ketiga-tiga sendi bergerak dalam satah sagital, jadi pandangan sisi, seperti dalam rajah, menunjukkan keseluruhan gerakan.</p>
      <p>Semasa turun, otot yang akan meluruskan sendi memanjang di bawah beban: pengecutan <b>eksentrik</b> yang mengawal penurunan. Semasa naik, otot yang sama memendek: pengecutan <b>konsentrik</b>. Graviti melakukan fleksi; otot ekstensor bekerja dalam kedua-dua fasa.</p>
      <p>Lengan bergerak ke hadapan (fleksi bahu) untuk mengekalkan pusat jisim di atas kaki apabila pinggul bergerak ke belakang.</p>`,
    cam: { target: [ST.squat, 4.6, 0], az: 0, el: 6, dist: 32 }, lit: 'joints', look: {}, scene: 'squat',
    fig: "Satu skuat",
  },
  {
    kicker: "B.1.1 · IB SEHS HL", title: "Antropometri dan reka bentuk ergonomik", sub: "mengukur manusia untuk memadankan peralatan dengan mereka",
    body: `
      <p class="lede"><b>Antropometri</b> ialah pengukuran saiz dan perkadaran badan: ketinggian, panjang anggota, jangkauan, ukur lilit. <b>Ergonomik</b> menggunakan ukuran itu untuk mereka bentuk peralatan, pakaian dan ruang yang sesuai dengan orang yang menggunakannya.</p>
      <p>Dimensi badan dalam sesuatu populasi biasanya mengikut taburan normal, jadi ia diberikan sebagai <b>persentil</b>: persentil ke-5 ialah nilai yang di bawahnya terletak 5% orang. Bagi populasi andaian dengan min ketinggian ${M.STAT.mean} cm dan sisihan piawai ${M.STAT.sd} cm:</p>
      ${tbl(['percentile', ...M.PCTS.map(p => `${p}th`)], [['z', ...M.PCTS.map(p => f(M.Z[p], 3))], ["ketinggian badan (cm)", ...M.PCTS.map(p => f(M.statureAt(p), 1))]])}
      <div class="eq">${tex(String.raw`x = \mu + z\sigma = ${M.STAT.mean} + (${f(M.Z[95], 3)})(${M.STAT.sd}) = ${f(M.statureAt(95), 1)}\ \text{cm}`)}</div>
      <p>Pereka biasanya menyasarkan <b>persentil ke-5 hingga ke-95</b>, 90% pengguna: ambang pintu dibuat untuk pengguna yang tinggi (ruang kelegaan), kawalan atau rak untuk pengguna yang rendah (jangkauan). Apabila satu saiz tidak sesuai untuk semua, reka bentuk dibuat <b>boleh laras</b>, seperti tempat duduk kereta atau pemijak kaki mesin dayung.</p>
      <p>Dalam sukan, pelana basikal ditetapkan berdasarkan ukuran dalam kaki penunggang. Satu peraturan praktikal yang biasa meletakkan bahagian atas pelana pada ${M.SEAT.k} × ukuran dalam kaki di atas pusat dasar engkol: bagi ukuran dalam kaki ${M.SEAT.inseam} cm, ${M.SEAT.k} × ${M.SEAT.inseam} = ${f(M.SEAT_CM, 1)} cm. Saiz pemegang raket, acuan kasut dan peralatan junior (kayu pemukul yang lebih pendek, bola yang lebih kecil, jaring yang lebih rendah) ialah pilihan antropometri yang lain.</p>`,
    cam: { target: [ST.anthro - 1, 5.2, 0], az: 0, el: 6, dist: 64 }, lit: 'range', look: {}, scene: 'anthro',
    fig: "Lima ketinggian badan",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "Tiga kelas tuas", sub: "fulkrum, beban dan usaha, dalam tiga susunan",
    body: `
      <p class="lede"><b>Tuas</b> ialah rod tegar yang berputar pada satu titik tetap, iaitu <b>fulkrum</b>. <b>Usaha</b> yang dikenakan di satu tempat menggerakkan <b>beban</b> (rintangan) di tempat lain. Dalam badan, tulang ialah rod, sendi ialah fulkrum dan otot membekalkan usaha; bebannya ialah berat bahagian badan itu serta apa-apa yang dipegangnya.</p>
      <p>Yang manakah di tengah menentukan kelas:</p>
      ${tbl(['class', 'arrangement', "dalam badan", "di luar badan"], M.CLASSES.map(c => [c.name, c.order, c.body, c.other]))}
      <p>Cara untuk mengingatinya: <b>${M.MNEMONIC}</b>.</p>
      <p>Dalam rajah, setiap tuas bergoyang bergilir-gilir pada fulkrumnya: anak panah merah ialah usaha, anak panah dan blok biru ialah beban. Kebanyakan tuas dalam badan ialah kelas ketiga, dengan otot melekat dekat dengan sendi.</p>`,
    cam: { target: [ST.classes, 6.4, 0], az: 0, el: 4, dist: 52 }, lit: 'first', look: {}, scene: 'classes',
    fig: "Tiga kelas",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "Kelebihan mekanikal", sub: "lengan daya usaha atas lengan beban",
    body: `
      <p class="lede">Setiap daya memutarkan tuas dengan satu <b>momen</b>: daya × jarak serenjangnya dari fulkrum. Jarak itu ialah <b>lengan</b> daya: <b>lengan usaha</b> bagi usaha, <b>lengan beban</b> bagi beban. Tuas seimbang apabila kedua-dua momen sama:</p>
      <div class="eq">${tex(String.raw`\text{effort} \times \text{effort arm} = \text{load} \times \text{load arm}`)}</div>
      <p><b>Kelebihan mekanikal</b> membandingkan lengan-lengan itu:</p>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{\text{effort arm}}{\text{load arm}} = \frac{\text{load}}{\text{effort}}`)}</div>
      <p>Dalam rajah, fulkrum menggelongsor di sepanjang bar ${M.BEAM.len * M.BEAM.cm} cm dengan beban ${M.BEAM.load} N pada satu hujung:</p>
      ${tbl(["lengan beban (cm)", "lengan daya usaha (cm)", 'MA', "daya usaha (N)"], FX.map(x => [f(x * M.BEAM.cm), f((M.BEAM.len - x) * M.BEAM.cm), f(M.maAt(x), 2), f(M.effortAt(x), 1)]))}
      <p>Dengan MA melebihi 1, usaha yang kecil menggerakkan beban yang besar, tetapi usaha perlu bergerak lebih jauh daripada beban. Dengan MA kurang daripada 1, usaha mesti lebih besar daripada beban, tetapi beban bergerak lebih jauh dan lebih laju daripada titik tempat usaha bertindak: satu pertambahan dalam <b>kelajuan dan julat gerakan</b>. Tuas kelas kedua sentiasa mempunyai MA melebihi 1, tuas kelas ketiga sentiasa kurang daripada 1, dan tuas kelas pertama boleh mempunyai kedua-duanya.</p>`,
    cam: { target: [ST.ma, 4.2, 0], az: 0, el: 8, dist: 46 }, lit: 'fulcrum', look: {}, scene: 'ma',
    fig: "Satu fulkrum yang menggelongsor",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "Kelas pertama: mengangguk kepala", sub: "tengkorak yang diseimbangkan pada tulang atlas",
    body: `
      <p class="lede">Tengkorak bergoyang pada vertebra pertama, atlas, pada <b>sendi atlanto-oksipital</b>: fulkrum. Pusat jisim kepala terletak di hadapannya, jadi beratnya (beban) cenderung menjatuhkan muka ke bawah. Otot ekstensor leher menarik ke bawah bahagian belakang tengkorak (usaha) untuk menahannya. Fulkrum di tengah: tuas kelas pertama.</p>
      <p>Dengan saiz andaian tetapi realistik: kepala ${M.NECK.kg} kg yang beratnya bertindak ${M.NECK.load} cm di hadapan sendi, dan otot ekstensor bertindak ${M.NECK.effort} cm di belakangnya.</p>
      <div class="eq">${tex(String.raw`W = mg = ${M.NECK.kg} \times ${M.G} = ${f(M.NECK_W, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`E \times ${M.NECK.effort} = ${f(M.NECK_W, 1)} \times ${M.NECK.load} \;\Rightarrow\; E = ${f(M.NECK_E, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.NECK.effort}}{${M.NECK.load}} = ${f(M.NECK_MA)}`)}</div>
      <p>Trisep yang meluruskan siku ialah satu lagi tuas kelas pertama: sendi siku terletak antara tempat lekatan trisep pada olekranon dan beban di tangan. Lengan usahanya pendek, jadi MA-nya kurang daripada 1.</p>`,
    cam: { target: [ST.neck, 2.6, 0], az: 0, el: 6, dist: 44 }, lit: 'extensors', look: {}, scene: 'neck',
    fig: "Kepala pada leher",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "Kelas kedua: berjengket", sub: "kaki berputar pada pangkalnya",
    body: `
      <p class="lede">Dalam angkat tumit, kaki berputar pada <b>bebola kaki</b> (fulkrum). Berat badan bertindak ke bawah melalui buku lali (beban), dan otot gastroknemius dan soleus menarik tumit ke atas melalui tendon Achilles (usaha). Beban berada di tengah: tuas kelas kedua.</p>
      <p>Bagi atlet andaian ${M.CALF.kg} kg di atas satu kaki, dengan buku lali ${M.CALF.load} cm dan lekatan tendon Achilles ${M.CALF.effort} cm di belakang bebola kaki:</p>
      <div class="eq">${tex(String.raw`W = ${M.CALF.kg} \times ${M.G} = ${f(M.CALF_W)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`E \times ${M.CALF.effort} = ${f(M.CALF_W)} \times ${M.CALF.load} \;\Rightarrow\; E = ${f(M.CALF_E, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.CALF.effort}}{${M.CALF.load}} = ${f(M.CALF_MA, 2)}`)}</div>
      <p>Lengan usaha sentiasa lebih panjang daripada lengan beban, jadi MA melebihi 1: otot betis mengangkat beban yang lebih besar daripada tarikannya sendiri. Harganya ialah jarak: tumit mesti naik lebih jauh daripada buku lali.</p>
      <p>Ini ialah model buku teks yang dipermudahkan; ahli biomekanik juga menganalisis gerakan yang sama dengan buku lali sebagai fulkrum, tetapi versi yang biasa diajar menganggapnya sebagai kelas kedua.</p>`,
    cam: { target: [ST.calf, 3.2, 0], az: 0, el: 8, dist: 40 }, lit: 'calfmuscle', look: {}, scene: 'calf',
    fig: "Satu angkatan betis",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "Kelas ketiga: kerlingan bisep", sub: "daya besar untuk laju dan julat",
    body: `
      <p class="lede">Siku ialah fulkrum, bisep menarik tulang radius tepat di bawahnya (usaha) dan berat di tangan ialah beban. Usaha berada di tengah: tuas kelas ketiga, jenis yang paling lazim dalam badan.</p>
      <p>Dengan saiz andaian, dumbel ${M.CURL.kg} kg dipegang ${M.CURL.load} cm dari siku, bisep melekat ${M.CURL.effort} cm daripadanya, dan lengan bawah mendatar:</p>
      <div class="eq">${tex(String.raw`W = ${M.CURL.kg} \times ${M.G} = ${f(M.CURL_W, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`E \times ${M.CURL.effort} = ${f(M.CURL_W, 1)} \times ${M.CURL.load} \;\Rightarrow\; E = ${f(M.CURL_E)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.CURL.effort}}{${M.CURL.load}} = ${f(M.CURL_MA, 3)}`)}</div>
      <p>Bisep menarik dengan ${f(M.CURL_E / M.CURL_W, 2)} kali berat dumbel (mengabaikan berat lengan bawah itu sendiri). Manfaatnya dapat dilihat pada dua lengkok dalam rajah: apabila siku melentur dari ${M.CURL_ANG[0]}° ke ${M.CURL_ANG[1]}°, tangan bergerak ${f(M.CURL_SPEED, 2)} kali lebih jauh daripada tempat lekatan, dalam masa yang sama, jadi ia bergerak ${f(M.CURL_SPEED, 2)} kali lebih laju. Pemendekan otot yang singkat menjadi sapuan tangan yang panjang dan pantas: itulah yang diperlukan oleh lontaran atau hayunan raket.</p>
      <p>Lengan-lengan itu ialah jarak serenjang, jadi ia berubah mengikut sudut sendi; nombor ini sah apabila lengan bawah mendatar dan bisep menarik secara menegak.</p>`,
    cam: { target: [ST.curl, 7, 0], az: 0, el: 6, dist: 58 }, lit: 'biceps', look: {}, scene: 'curl',
    fig: "Satu kerlingan bisep",
  },
];

const pct = p => ({ text: `Persentil ke-${p} bagi taburan ketinggian andaian.`, facts: () => [['stature', `${f(M.statureAt(p), 1)} cm`], ['z', f(M.Z[p], 3)]] });
export const PLATES = {
  posbody: { text: "Posisi anatomi: postur rujukan bagi setiap istilah arah dan gerakan.", facts: () => [['palms', 'forward'], ['feet', "bersama, menghadap ke hadapan"]] },
  dirs: { text: "Pasangan istilah arah, dibaca dari posisi anatomi.", facts: () => M.DIRS.map(d => [d.pair.join(' / '), d.is]) },
  plbody: { text: "Badan, bergerak dalam satu satah pada satu masa.", facts: () => M.PLANES.map(p => [p.name, p.ex]) },
  sagittal: { text: "Satah sagital membahagikan badan kepada kiri dan kanan.", facts: () => [['axis', M.PLANES[0].axis], ['movements', M.PLANES[0].moves]] },
  frontal: { text: "Satah frontal membahagikan badan kepada hadapan dan belakang.", facts: () => [['axis', M.PLANES[1].axis], ['movements', M.PLANES[1].moves]] },
  transverse: { text: "Satah melintang membahagikan badan kepada atas dan bawah.", facts: () => [['axis', M.PLANES[2].axis], ['movements', M.PLANES[2].moves]] },
  axis: { text: "Paksi yang menjadi pusat putaran gerakan, pada sudut tepat dengan satahnya.", facts: () => M.PLANES.map(p => [p.name, p.axis]) },
  flexbody: { text: "Fleksi dan ekstensi, dilihat dari sisi.", facts: s => { const t = M.flexAt(s); return [['joint', t.j.joint], ['movement', t.verb], ['angle', `${Math.round(Math.abs(t.ang))}°`]]; } },
  abbody: { text: "Abduksi, adduksi, putaran dan sirkumduksi, dilihat dari hadapan.", facts: s => { const t = M.abductAt(s); return [['movement', t.j.name], ['now', t.verb]]; } },
  cone: { text: "Dalam sirkumduksi, tangan melakar bulatan; lengan menyapu satu kon.", facts: () => [['combines', "fleksi, abduksi, ekstensi, adduksi"]] },
  otbody: { text: "Pergerakan dengan namanya sendiri.", facts: s => { const t = M.otherAt(s); return [['movement', t.j.name], ['now', t.verb]]; } },
  sqbody: { text: "Cangkung dilihat dari sisi (sudut ilustrasi).", facts: s => { const t = M.squatAt(s); return [['phase', t.down ? "ke bawah (eksentrik)" : "ke atas (konsentrik)"]]; } },
  joints: { text: "Pinggul, lutut dan buku lali: ketiga-tiganya bergerak dalam satah sagital.", facts: s => { const t = M.squatAt(s); return [["fleksi pinggul", `${Math.round(t.hip)}°`], ["fleksi lutut", `${Math.round(t.knee)}°`], ['dorsiflexion', `${Math.round(t.ankle)}°`]]; } },
  p5: pct(5), p25: pct(25), p50: pct(50), p75: pct(75), p95: pct(95),
  range: { text: "Julat rekaan yang biasa: persentil ke-5 hingga ke-95.", facts: () => [['from', `${f(M.statureAt(5), 1)} cm`], ['to', `${f(M.statureAt(95), 1)} cm`], ['fits', "90% pengguna"]] },
  ruler: { text: "Ketinggian badan dalam cm.", facts: () => [['mean', `${M.STAT.mean} cm`], ["sisihan piawai", `${M.STAT.sd} cm`]] },
  first: { text: `Kelas pertama: ${M.CLASSES[0].order}.`, facts: () => [["dalam badan", M.CLASSES[0].body], ['MA', "di atas atau di bawah 1"]] },
  second: { text: `Kelas kedua: ${M.CLASSES[1].order}.`, facts: () => [["dalam badan", M.CLASSES[1].body], ['MA', "sentiasa di atas 1"]] },
  third: { text: `Kelas ketiga: ${M.CLASSES[2].order}.`, facts: () => [["dalam badan", M.CLASSES[2].body], ['MA', "sentiasa di bawah 1"]] },
  beam: { text: `Tuas ${M.BEAM.len * M.BEAM.cm} cm dengan beban ${M.BEAM.load} N pada satu hujung.`, facts: () => [['load', `${M.BEAM.load} N`]] },
  fulcrum: { text: "Fulkrum, menggelongsor di sepanjang bar.", facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [["lengan beban", `${f(x * M.BEAM.cm)} cm`], ['MA', f(M.maAt(x), 2)]]; } },
  forces: { text: "Daya usaha yang diperlukan untuk mengimbangi beban.", facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [['load', `${M.BEAM.load} N`], ['effort', `${f(M.effortAt(x), 1)} N`]]; } },
  arms: { text: "Lengan usaha (merah) dan lengan beban (biru), masing-masing dari fulkrum.", facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [["lengan usaha", `${f((M.BEAM.len - x) * M.BEAM.cm)} cm`], ["lengan beban", `${f(x * M.BEAM.cm)} cm`]]; } },
  skull: { text: "Kepala: beratnya ialah beban (andaian).", facts: () => [['mass', `${M.NECK.kg} kg`], ['weight', `${f(M.NECK_W, 1)} N`]] },
  cervical: { text: "Sendi atlanto-oksipital, antara tengkorak dan atlas: fulkrum.", facts: () => [['class', 'first']] },
  extensors: { text: "Ekstensor leher membekalkan daya usaha.", facts: () => [['effort', `${f(M.NECK_E, 1)} N`], ["lengan usaha", `${M.NECK.effort} cm`]] },
  neckforces: { text: "Daya usaha dan beban pada kepala.", facts: () => [['effort', `${f(M.NECK_E, 1)} N`], ['load', `${f(M.NECK_W, 1)} N`]] },
  neckarms: { text: "Lengan tuas kepala.", facts: () => [["lengan usaha", `${M.NECK.effort} cm`], ["lengan beban", `${M.NECK.load} cm`], ['MA', f(M.NECK_MA)]] },
  calffoot: { text: "Kaki sebagai tuas, berputar pada bebolanya.", facts: () => [["lengan beban", `${M.CALF.load} cm`], ['class', 'second']] },
  calfmuscle: { text: "Gastroknemius dan soleus, menarik melalui tendon Achilles.", facts: () => [['effort', `${f(M.CALF_E, 1)} N`], ["lengan usaha", `${M.CALF.effort} cm`]] },
  calfforces: { text: "Usaha dan beban dalam angkat tumit sebelah kaki (andaian).", facts: () => [['effort', `${f(M.CALF_E, 1)} N`], ['load', `${f(M.CALF_W)} N`]] },
  calfarms: { text: "Lengan tuas kaki.", facts: () => [["lengan usaha", `${M.CALF.effort} cm`], ["lengan beban", `${M.CALF.load} cm`], ['MA', f(M.CALF_MA, 2)]] },
  upperarm: { text: "Lengan atas, dan siku: fulkrum.", facts: s => [["sudut siku", `${Math.round(M.curlAt(M.U(s, 'curl')))}°`]] },
  forearm: { text: "Lengan bawah: tuas.", facts: () => [["lengan beban", `${M.CURL.load} cm`]] },
  dumbbell: { text: "Dumbel: beban (andaian).", facts: () => [['mass', `${M.CURL.kg} kg`], ['weight', `${f(M.CURL_W, 1)} N`]] },
  biceps: { text: "Bisep brakii: usaha, melekat dekat dengan siku.", facts: () => [["lengan usaha", `${M.CURL.effort} cm`], ['effort', `${f(M.CURL_E)} N`]] },
  curlforces: { text: "Daya usaha dan beban dengan lengan bawah mendatar.", facts: () => [['effort', `${f(M.CURL_E)} N`], ['load', `${f(M.CURL_W, 1)} N`], ['MA', f(M.CURL_MA, 3)]] },
  paths: { text: "Lengkok yang dilakar oleh tangan dan oleh lekatan bisep.", facts: () => [["tangan ÷ penyisipan", `${f(M.CURL_SPEED, 2)} ×`]] },
};
