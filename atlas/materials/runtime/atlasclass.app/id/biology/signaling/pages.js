// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const G = M.GLU, P = M.PHASES, g1 = P[0], sp = P[1], g2 = P[2], mp = P[3];

export const PAGES = [
  {
    kicker: "Bab 4", title: "Komunikasi sel dan siklus sel", sub: "sinyal, dan pembelahan yang dipicunya",
    body: `
      <p class="lede">Sel berkomunikasi satu sama lain dengan molekul. Sebuah sinyal tiba, reseptor menangkapnya, dan rantai protein di dalam sel meneruskannya sampai sesuatu berubah: gen menyala, enzim mulai bekerja, sel membelah.</p>
      <p>Di sebelah kanan, satu molekul epinefrin berikatan dengan reseptor pada sel hati. Di dalam sel, setiap protein mengaktifkan beberapa protein berikutnya, sehingga satu sinyal di permukaan berakhir sebagai ribuan enzim aktif yang menguraikan glikogen.</p>
      <p>Bab ini mengikuti sinyal semacam itu: seberapa jauh sinyal menjalar, bagaimana reseptor mengubahnya menjadi respons, apa yang terjadi saat jalur rusak, dan bagaimana umpan balik menjaga tubuh tetap stabil. Lalu bab ini beralih ke respons yang paling penting untuk pertumbuhan dan perbaikan, yaitu siklus sel, serta sinyal dan titik periksa yang mengendalikannya. Ketika kendali itu gagal, hasilnya adalah kanker.</p>`,
    cam: { target: [ST.path - 0.6, 0.6, 0], az: 18, el: 12, dist: 38 }, lit: 'targets', look: {}, scene: 'path',
    fig: "Satu sinyal, banyak respons",
  },
  {
    kicker: '4.1', title: "Komunikasi sel", sub: "melalui kontak, secara lokal, dan jarak jauh",
    body: `
      <p class="lede">Sinyal adalah molekul (<b>ligan</b>) yang dilepaskan satu sel dan dideteksi sel lain. Jarak yang harus ditempuhnya membagi pensinyalan menjadi tiga jenis.</p>
      <p><b>Kontak langsung.</b> Sel hewan yang dihubungkan oleh <b>taut celah</b> (gap junction), dan sel tumbuhan yang dihubungkan oleh <b>plasmodesmata</b>, berbagi sitoplasma: ion dan molekul kecil langsung berpindah. Sel juga dapat memberi sinyal lewat sentuhan, ketika protein di permukaan satu sel berikatan dengan reseptor di sel lain. Sel imun yang menyajikan antigen mengaktifkan sel T penolong dengan cara ini.</p>
      <p><b>Pensinyalan lokal.</b> Sel mengeluarkan regulator lokal yang berdifusi ke sel di dekatnya (pensinyalan parakrin). Faktor pertumbuhan bekerja dengan cara ini, dan morfogen pada embrio memberi tahu sel posisinya. Pada sinapsis, neuron melepaskan neurotransmiter melintasi celah sempit ke satu target. Bakteri juga melepaskan sinyal: ketika jumlah sel cukup banyak, sinyal mencapai ambang dan populasi merespons bersama (<b>penginderaan kuorum</b>).</p>
      <p><b>Pensinyalan jarak jauh.</b> Sel endokrin melepaskan <b>hormon</b> ke dalam darah, yang membawanya ke seluruh tubuh: insulin, hormon pertumbuhan manusia, hormon tiroid, testosteron, dan estrogen. Tumbuhan mengirim hormon melalui jaringan pembuluhnya, atau, seperti etilena, melalui udara.</p>
      <p>Sinyal menjangkau banyak sel, tetapi hanya sel dengan <b>reseptor</b> yang cocok yang merespons. Pada gambar, hormon melewati sel yang tidak punya reseptor dan bekerja pada sel yang memilikinya.</p>`,
    cam: { target: [ST.comm, -0.4, 0], az: 0, el: 5, dist: 46 }, lit: 'local', look: {}, scene: 'comm',
    fig: "Tiga jarak",
  },
  {
    kicker: '4.2', title: "Pengantar transduksi sinyal", sub: "penerimaan, transduksi, respons",
    body: `
      <p class="lede">Setiap jalur pensinyalan memiliki tiga tahap. <b>Penerimaan</b>: ligan berikatan dengan reseptornya. <b>Transduksi</b>: reseptor berubah bentuk dan meneruskan sinyal melalui serangkaian molekul. <b>Respons</b>: sel melakukan sesuatu.</p>
      <p>Reseptor adalah protein yang sisi pengikatannya cocok dengan bentuk dan muatan ligannya, seperti sisi aktif enzim yang cocok dengan substratnya. Itulah sebabnya sinyal hanya bekerja pada sel yang memiliki reseptornya, dan mengapa molekul berbentuk mirip dapat memblokir atau meniru sinyal itu.</p>
      <p>Letak reseptor bergantung pada ligannya:</p>
      <table class="data">
        <tr><th>ligan</th><th>contoh</th><th>reseptor</th></tr>
        <tr><td>polar atau besar</td><td>epinefrin, insulin, sebagian besar peptida</td><td>pada membran plasma, sisi pengikatan di luar</td></tr>
        <tr><td>kecil, nonpolar</td><td>hormon steroid (testosteron, estrogen), hormon tiroid</td><td>di sitoplasma atau inti</td></tr>
      </table>
      <p>Di sebelah kiri, ligan yang larut dalam air tidak dapat menembus lapisan ganda; ligan itu berikatan dengan reseptor membran yang perubahan bentuknya sampai ke protein relai di dalam. Di sebelah kanan, steroid berdifusi menembus lapisan ganda, berikatan dengan reseptor di sitoplasma, dan pasangan itu masuk ke inti sebagai <b>faktor transkripsi</b> yang mengaktifkan gen.</p>
      <p>Respons mencakup perubahan ekspresi gen, aktivitas enzim, sitoskeleton, pembelahan sel, dan kematian sel. Banyak jalur mencapainya melalui <b>modifikasi protein</b>, paling sering dengan menambahkan gugus fosfat, satu protein demi satu protein.</p>`,
    cam: { target: [ST.recv, 0.5, 0], az: 12, el: 10, dist: 33 }, lit: 'receptor', look: {}, scene: 'recv',
    fig: "Dua tempat untuk reseptor",
  },
  {
    kicker: '4.3', title: "Jalur transduksi sinyal", sub: "pembawa pesan kedua, kinase, dan amplifikasi",
    body: `
      <p class="lede">Epinefrin (adrenalin) memerintahkan sel hati untuk melepaskan glukosa. Epinefrin tidak pernah masuk ke sel; rantai protein membawa pesannya ke dalam.</p>
      <p>Epinefrin berikatan dengan <b>reseptor berpasangan protein G</b> (GPCR), yang menembus membran tujuh kali. Reseptor berubah bentuk dan mengaktifkan <b>protein G</b>, yang menukar GDP dengan GTP dan mengaktifkan enzim <b>adenilil siklase</b>. Enzim itu mengubah ATP menjadi AMP siklik (<b>cAMP</b>), sebuah <b>pembawa pesan kedua</b>: kecil, cepat dibuat, dan berdifusi di sitoplasma. (Ca<sup>2+</sup> dan IP<sub>3</sub> adalah pembawa pesan kedua pada jalur lain.)</p>
      <p>cAMP mengaktifkan <b>protein kinase A</b>. <b>Kinase</b> memindahkan gugus fosfat dari ATP ke protein lain, mengubah bentuk dan aktivitasnya. Kinase memfosforilasi kinase, sebuah <b>kaskade fosforilasi</b>, sampai kinase terakhir mengaktifkan glikogen fosforilase, yang memotong glukosa dari glikogen. <b>Fosfatase</b> melepaskan fosfat, sehingga jalur mati ketika sinyal berhenti.</p>
      <p><b>Amplifikasi.</b> Setiap langkah mengaktifkan banyak salinan langkah berikutnya. Dengan angka-angka ini untuk tiap langkah:</p>
      <table class="data">
        <tr><th>satu molekul epinefrin menghasilkan</th><th>molekul</th></tr>
        ${M.AMP_STEPS.map(([w, n]) => `<tr><td>${w}</td><td>${big(n)}</td></tr>`).join('')}
      </table>
      <p>Penguatan itu dikalikan: ${tex.inline(String.raw`${M.AMP.gPerR}\times${M.AMP.campPerAC}\times${M.AMP.pkaPerCamp}\times${M.AMP.phkPerPKA}\times${M.AMP.phPerPhk}\times${M.AMP.g1pPerPh} = ${M.AMP_TOTAL / 10 ** Math.floor(Math.log10(M.AMP_TOTAL))}\times10^{${Math.floor(Math.log10(M.AMP_TOTAL))}}`)}. Kaskade dengan beberapa langkah juga memberi lebih banyak tempat untuk mengatur sinyal, dan memungkinkan satu sinyal bercabang ke beberapa respons.</p>
      <p>Reseptor lain bekerja secara berbeda. <b>Reseptor tirosin kinase</b> berpasangan ketika ligannya berikatan dan memfosforilasi dirinya sendiri, memulai beberapa jalur sekaligus. <b>Kanal ion berpintu ligan</b> terbuka untuk melewatkan ion.</p>`,
    cam: { target: [ST.path - 0.6, 0.8, 0], az: -8, el: 6, dist: 36 }, lit: 'camp', look: {}, scene: 'path',
    fig: "Kaskade epinefrin",
  },
  {
    kicker: '4.3', title: "Perubahan pada jalur transduksi sinyal", sub: "mutasi, obat, dan toksin",
    body: `
      <p class="lede">Respons hanya sebaik setiap mata rantai pada jalurnya. Ubah komponen apa pun, lewat mutasi atau bahan kimia, dan responsnya ikut berubah.</p>
      <p>Di sebelah kanan, tiga salinan satu jalur menerima denyut ligan yang sama (kurva abu-abu):</p>
      <table class="data">
        <tr><th>jalur</th><th>yang berubah</th><th>respons</th></tr>
        <tr><td>normal</td><td>tidak ada</td><td>aktif selama ligan terikat, mati setelahnya</td></tr>
        <tr><td>reseptor terblokir</td><td>antagonis mengisi sisi pengikatan</td><td>tidak ada, berapa pun jumlah ligan</td></tr>
        <tr><td>relai selalu aktif</td><td>mutasi membuat relai tetap aktif</td><td>selalu aktif, dengan atau tanpa ligan</td></tr>
      </table>
      <p><b>Mutasi.</b> Perubahan pada domain pengikatan reseptor dapat membuatnya tidak mampu mengikat ligannya; perubahan di bagian lain dapat membuatnya terus memberi sinyal tanpa ligan sama sekali. Protein relai yang tidak lagi bisa dimatikan terus menyuruh sel membelah; protein Ras termutasi semacam ini ditemukan pada banyak kanker.</p>
      <p><b>Bahan kimia.</b> <b>Antagonis</b> berikatan dengan reseptor tanpa mengaktifkannya: penghambat beta menempati reseptor epinefrin pada jantung dan menurunkan tekanan darah, dan antihistamin memblokir reseptor histamin. <b>Agonis</b> meniru ligan. Toksin kolera mengubah protein G pada sel usus sehingga tetap aktif; cAMP tetap tinggi, sel memompa keluar Cl<sup>−</sup>, dan air mengikutinya, menyebabkan diare berat.</p>
      <p>Penyakit mengikuti logika yang sama: pada diabetes tipe 2, sel target merespons insulin dengan lemah, sehingga sinyal dikirim tetapi responsnya kurang.</p>`,
    cam: { target: [ST.change, 0.6, 0], az: 0, el: 5, dist: 43 }, lit: 'stuck', look: {}, scene: 'change',
    fig: "Satu jalur, tiga cara",
  },
  {
    kicker: '4.4', title: "Umpan balik negatif", sub: "suatu perubahan memicu koreksinya sendiri",
    body: `      <p class="lede">Pada <b>umpan balik negatif</b>, respons melawan perubahan yang menyebabkannya, sehingga sistem kembali ke <b>titik setel</b>-nya. Dengan cara inilah tubuh menjaga glukosa darah, suhu, dan keseimbangan air tetap hampir konstan: <b>homeostasis</b>.</p>
      <p>Setelah makan, glukosa darah naik. Sel β di pankreas mendeteksinya dan melepaskan <b>insulin</b>. Insulin memberi sinyal kepada sel hati, otot, dan lemak untuk menyerap glukosa, dan kepada hati untuk menyimpannya sebagai glikogen, sehingga glukosa turun kembali. Ketika glukosa turun di bawah titik setel, sel α melepaskan <b>glukagon</b>, hati memecah glikogen, dan glukosa naik lagi.</p>
      <table class="data">
        <tr><th>menit setelah makan</th>${M.GLU_ROWS.map(r => `<td>${r[0]}</td>`).join('')}</tr>
        <tr><th>glukosa (mg/dL)</th>${M.GLU_ROWS.map(r => `<td>${r[1]}</td>`).join('')}</tr>
        <tr><th>insulin (µU/mL)</th>${M.GLU_ROWS.map(r => `<td>${r[2]}</td>`).join('')}</tr>
      </table>
      <p>Glukosa mencapai puncak sekitar ${Math.round(M.GLU_PEAK_T)} menit setelah makan dan mendekati ${G.set} mg/dL lagi pada menit ke-${G.ts[4]}. Insulin naik bersama glukosa dan turun setelah glukosa kembali: koreksi ini mematikan dirinya sendiri.</p>
      <p><b>Ketika lingkaran umpan balik rusak.</b> Pada diabetes tipe 1, sel β dihancurkan dan insulin tidak dibuat (kurva abu-abu): glukosa mulai tinggi dan tetap tinggi. Pada penyakit Graves, antibodi merangsang tiroid seperti yang dilakukan hormon pengaturnya sendiri; tiroid membuat hormon makin banyak, yang tidak lagi mematikan rangsangannya.</p>`,
    cam: { target: [ST.neg + 0.4, 0, 0], az: 0, el: 3, dist: 33 }, lit: 'glucose', look: {}, scene: 'neg',
    fig: "Glukosa darah setelah makan",
  },
  {
    kicker: '4.4', title: "Umpan balik positif", sub: "suatu perubahan yang mendorong dirinya sendiri semakin jauh",
    body: `      <p class="lede">Pada <b>umpan balik positif</b>, respons memperkuat perubahan yang menyebabkannya, menggerakkan sistem makin jauh dari keadaan awal. Mekanisme ini dipakai untuk peristiwa yang harus selesai dengan cepat, dan sesuatu di luar lingkaran harus mengakhirinya.</p>
      <p><b>Persalinan.</b> Kepala bayi meregangkan serviks. Saraf memberi sinyal ke otak, dan hipofisis posterior melepaskan <b>oksitosin</b>. Oksitosin membuat rahim berkontraksi lebih kuat, yang meregangkan serviks lebih jauh, yang melepaskan lebih banyak oksitosin. Pada gambar, setiap kontraksi ${M.POS.gain} kali kontraksi sebelumnya. Kelahiran menghilangkan regangan, dan lingkaran berhenti.</p>
      <p><b>Laktasi.</b> Bayi yang menyusu memicu hormon yang mengeluarkan susu, sehingga bayi menyusu lebih banyak; penyapihan mengakhirinya. <b>Pematangan buah.</b> Buah yang matang membuat gas etilen, yang mempercepat pematangan pada buah itu sendiri dan buah di dekatnya. <b>Pembekuan darah.</b> Trombosit pada luka melepaskan zat kimia yang menarik lebih banyak trombosit, sampai luka tertutup.</p>
      <table class="data">
        <tr><th></th><th>umpan balik negatif</th><th>umpan balik positif</th></tr>
        <tr><td>responsnya</td><td>melawan perubahan</td><td>memperkuat perubahan</td></tr>
        <tr><td>hasilnya</td><td>kestabilan di sekitar titik setel</td><td>perubahan cepat yang tuntas</td></tr>
        <tr><td>contoh</td><td>glukosa darah, suhu tubuh</td><td>persalinan, laktasi, pematangan buah</td></tr>
      </table>`,
    cam: { target: [ST.pos + 2.0, 2.3, 0], az: 0, el: 3, dist: 37 }, lit: 'loop', look: {}, scene: 'pos',
    fig: "Regangan, oksitosin, kontraksi",
  },
  {
    kicker: '4.5', title: "Siklus sel", sub: "interfase, lalu pembelahan",
    body: `      <p class="lede"><b>Siklus sel</b> adalah kehidupan sel dari satu pembelahan ke pembelahan berikutnya. Sebagian besarnya adalah <b>interfase</b>, ketika sel tumbuh dan menggandakan DNA-nya; <b>fase M</b> yang singkat membelahnya.</p>
      <table class="data">
        <tr><th>fase</th><th>yang terjadi</th><th>jam</th></tr>
        ${P.map(p => `<tr><td>${p.name}</td><td>${p.what}</td><td>${p.h}</td></tr>`).join('')}
      </table>
      <p>Pada sel manusia dalam kultur, seluruh siklus berlangsung sekitar ${M.CYCLE_H} jam, ${g1.h + sp.h + g2.h} jam di antaranya adalah interfase. Pada grafik, DNA per sel berlipat ganda dari 2C menjadi 4C selama S, tetap 4C selama G<sub>2</sub> dan mitosis, dan menjadi setengahnya ketika satu sel menjadi dua.</p>
      <p>Setelah S, masing-masing dari ${M.HUMAN.n2} kromosom sel manusia terdiri dari dua <b>kromatid kembar</b> identik yang terhubung pada sentromer: ${M.HUMAN.n2} kromosom, ${2 * M.HUMAN.n2} kromatid. Mitosis memberikan satu dari setiap pasangan kepada tiap sel anak, sehingga keduanya memperoleh ${M.HUMAN.n2} dan identik secara genetik dengan induknya. Mitosis membangun tubuh yang tumbuh, memperbaiki jaringan, dan menjadi cara banyak organisme berkembang biak secara aseksual.</p>
      <p><b>G<sub>0</sub>.</b> Sel yang berspesialisasi sering keluar dari siklus dan berhenti membelah. Sebagian besar sel saraf dan otot dewasa tetap berada di G<sub>0</sub>; sel hati dapat kembali ke siklus ketika hati cedera.</p>
      <p><b>Menentukan waktu dari satu cuplikan.</b> Pada sampel sel yang sedang membelah, fraksi sel pada tiap fase sama dengan fraksi siklus yang dihabiskan di fase itu. Jika ${M.MI.inM} dari ${M.MI.cells} sel berada dalam mitosis, M berlangsung ${M.MI.inM}/${M.MI.cells} × ${M.CYCLE_H} jam = ${f(M.MI.inM / M.MI.cells * M.CYCLE_H)} jam.</p>`,
    cam: { target: [ST.cycle, 0.8, 0], az: 0, el: 3, dist: 37 }, lit: 's', look: {}, scene: 'cycle',
    fig: "Siklus, dan DNA per sel",
  },
  {
    kicker: '4.5', title: "Mitosis", sub: "replikasi, penjajaran, pemisahan",
    body: `      <p class="lede">Mitosis membagikan satu salinan lengkap genom kepada setiap sel anak. Prosesnya berurutan: kromosom yang sudah <b>direplikasi</b> pada S mengalami kondensasi, <b>menjajar</b> di tengah sel, dan <b>berpisah</b> ke ujung yang berlawanan.</p>
      <p>Sel di sebelah kanan memiliki 2<i>n</i> = ${M.MIT.n2}: dua pasang kromosom homolog, merah dari satu induk, biru dari induk lainnya. Prosesnya berkesinambungan; nama-nama yang lazim hanya menandai tahapannya.</p>
      <p><b>Profase.</b> Kromatin mengondensasi menjadi kromosom padat, masing-masing terdiri dari dua kromatid kembar. Selubung inti terurai, dan dua sentrosom bergerak saling menjauh, menumbuhkan <b>gelendong</b> mikrotubulus di antara keduanya.</p>
      <p><b>Metafase.</b> Mikrotubulus dari kutub yang berlawanan melekat pada sentromer tiap kromosom, satu pada setiap kromatid kembar, dan kromosom berbaris pada <b>lempeng metafase</b>.</p>
      <p><b>Anafase.</b> Kromatid kembar berpisah dan ditarik ke kutub yang berlawanan. Setiap kromatid kini menjadi kromosom tersendiri: untuk sesaat sel memiliki ${2 * M.MIT.n2}.</p>
      <p><b>Telofase dan sitokinesis.</b> Selubung inti terbentuk di sekeliling tiap set, dan kromosom mengendur. <b>Sitokinesis</b> membagi sitoplasma: sel hewan terjepit menjadi dua pada alur pembelahan; sel tumbuhan membangun lempeng sel di bagian tengah.</p>
      <table class="data">
        <tr><th></th><th>kromosom</th><th>kromatid (molekul DNA)</th></tr>
        <tr><td>G<sub>1</sub></td><td>${M.MIT.n2}</td><td>${M.MIT.n2}</td></tr>
        <tr><td>G<sub>2</sub> sampai metafase</td><td>${M.MIT.n2}</td><td>${2 * M.MIT.n2}</td></tr>
        <tr><td>anafase</td><td>${2 * M.MIT.n2}</td><td>${2 * M.MIT.n2}</td></tr>
        <tr><td>setiap sel anak</td><td>${M.MIT.n2}</td><td>${M.MIT.n2}</td></tr>
      </table>
      <p>Ujian AP menanyakan urutan peristiwa ini (replikasi, penjajaran, pemisahan) dan apa yang dicapai masing-masing, bukan nama fasenya.</p>`,
    cam: { target: [ST.mitosis, 0.4, 0], az: 0, el: 3, dist: 28 }, lit: 'chromosomes', look: {}, scene: 'mitosis',
    fig: "Mitosis, 2n = 4",
  },
  {
    kicker: '4.6', title: "Pengaturan siklus sel", sub: "titik periksa, siklin, dan CDK",
    body: `      <p class="lede">Sel membelah hanya ketika seharusnya. Pada <b>titik pemeriksaan</b>, siklus berhenti sampai kondisinya tepat.</p>
      <table class="data">
        <tr><th>titik pemeriksaan</th><th>yang dipertanyakan</th></tr>
        ${M.CHECKS.map(k => `<tr><td>${k.name}</td><td>${k.asks}</td></tr>`).join('')}
      </table>
      <p>Sel yang gagal pada titik pemeriksaan G<sub>1</sub> tidak masuk ke S; sel itu mungkin masuk ke G<sub>0</sub>. Sel yang gagal pada titik pemeriksaan M tertahan di metafase, sehingga tidak ada kromosom yang hilang.</p>
      <p><b>Siklin dan CDK.</b> <b>Kinase bergantung siklin</b> (CDK) ada sepanjang siklus tetapi aktif hanya ketika terikat pada <b>siklin</b>. Siklin dibuat terus-menerus selama interfase (kurva merah) dan dihancurkan pada mitosis. Setelah cukup banyak siklin terkumpul, kompleks siklin–CDK memfosforilasi protein yang membawa sel ke tahap berikutnya. Kompleks yang memicu mitosis adalah <b>MPF</b> (biru). Ketika siklin dihancurkan pada anafase, MPF mati dan sel dapat menyelesaikan pembelahan.</p>
      <p>Sinyal dari luar masuk di sini. <b>Faktor pertumbuhan</b>, seperti faktor pertumbuhan turunan trombosit pada luka, berikatan dengan reseptor dan memulai jalur yang menaikkan kadar siklin serta mendorong sel melewati titik pemeriksaan G<sub>1</sub>.</p>`,
    cam: { target: [ST.reg, 0.6, 0], az: 0, el: 3, dist: 37 }, lit: 'cyclin', look: {}, scene: 'reg',
    fig: "Siklin, CDK, dan MPF selama dua siklus",
  },
  {
    kicker: '4.6', title: "Kanker dan apoptosis", sub: "saat kendali gagal",
    body: `      <p class="lede">Gangguan pada siklus sel dapat berakhir dengan dua cara: sel yang membelah padahal tidak seharusnya, atau sel yang dibuat mati.</p>
      <p><b>Kanker</b> adalah pembelahan sel yang tak terkendali, disebabkan oleh mutasi pada gen-gen yang mengatur siklus. Sel normal dalam cawan berhenti membelah ketika saling bersentuhan (<b>penghambatan bergantung kepadatan</b>) dan membelah hanya ketika menempel pada permukaan (<b>ketergantungan pada penempelan</b>). Sel kanker mengabaikan keduanya dan menumpuk menjadi tumor.</p>
      <p>Dua jenis gen terlibat. <b>Proto-onkogen</b> menyandi protein yang memacu pembelahan, seperti reseptor faktor pertumbuhan dan protein penyampai; mutasi yang membuatnya terlalu aktif, yaitu <b>onkogen</b>, bekerja seperti pedal gas yang terus ditekan. <b>Gen penekan tumor</b> menyandi remnya. Yang paling dikenal, <b>p53</b>, menghentikan siklus ketika DNA rusak dan, jika kerusakan tidak dapat diperbaiki, memulai apoptosis. Kanker biasanya memerlukan beberapa mutasi seperti itu dalam satu garis sel.</p>
      <p><b>Apoptosis</b> adalah kematian sel terprogram. Sel mengerut, DNA-nya dipotong-potong, dan sel pecah menjadi fragmen berselaput membran yang ditelan oleh sel lain, tanpa menumpahkan isinya ke jaringan. Apoptosis menyingkirkan sel yang rusak dan membentuk tubuh: pada embrio manusia, apoptosis menghilangkan jaringan di antara jari-jari.</p>
      <p><b>Penggandaan.</b> Kultur sel kanker yang berlipat ganda setiap ${M.GROW.td} jam, dimulai dari ${big(M.GROW.n0)} sel:</p>
      <table class="data">
        <tr><th>jam</th>${M.GROW.hours.map(h => `<td>${h}</td>`).join('')}</tr>
        <tr><th>sel</th>${M.GROW.hours.map(h => `<td>${big(M.cancerCount(h))}</td>`).join('')}</tr>
      </table>
      <p>${tex.inline(String.raw`N = N_0 \cdot 2^{t/T_d}`)}: setelah ${M.GROW.hours[4]} jam, ${M.GROW.hours[4] / M.GROW.td} kali penggandaan, jumlah sel menjadi ${big(M.cancerCount(M.GROW.hours[4]) / M.GROW.n0)} kali lipat.</p>`,
    cam: { target: [ST.cancer, 0.4, 0], az: 16, el: 34, dist: 24 }, lit: 'clone', look: {}, scene: 'cancer',
    fig: "Sebuah tumor, dan sel yang mati",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const on = x => x > 0.5 ? 'on' : 'off';
export const PLATES = {
  contact: { text: "Taut celah (gap junction) adalah saluran protein yang menghubungkan sitoplasma dua sel hewan; plasmodesmata melakukan hal yang sama di antara sel tumbuhan. Ion dan molekul kecil melewatinya secara langsung.", facts: () => [['distance', "sel-sel yang berdekatan"], ['example', "sel otot jantung berkontraksi bersama"]] },
  touch: { text: "Pensinyalan melalui kontak tanpa saluran: molekul di permukaan satu sel berikatan dengan reseptor pada sel lain. Sel penyaji antigen mengaktifkan sel T penolong dengan cara ini.", facts: () => [['distance', "sel-sel yang bersentuhan"], ['example', "sel imun"]] },
  local: { text: "Sel mengeluarkan regulator lokal yang berdifusi ke sel-sel di dekatnya yang memiliki reseptornya. Regulator ini segera diserap atau dipecah, sehingga hanya bekerja di dekat sel penghasilnya.", facts: () => [['distance', 'micrometres'], ['examples', "faktor pertumbuhan, neurotransmiter, morfogen"]] },
  endocrine: { text: "Sel endokrin melepaskan hormon ke dalam darah, yang membawanya ke seluruh tubuh; hanya sel yang memiliki reseptornya yang merespons.", facts: () => [['distance', "seluruh tubuh"], ['examples', "insulin, hormon pertumbuhan, hormon tiroid, testosteron, estrogen"]] },
  membrane: { text: "Lapisan ganda fosfolipid: kepala polar di luar, ekor nonpolar di dalam. Molekul sinyal yang polar dan besar tidak dapat melintasinya, sehingga reseptornya berada di dalam membran.", facts: () => [] },
  receptor: { text: "Reseptor membran mengikat ligannya di luar sel dan berubah bentuk. Perubahan itu sampai ke bagian dalam, tempat protein relai pertama diaktifkan.", facts: s => [["ligan terikat", on(M.recvBound(M.local(s, M.RECV)))], ['relay', on(M.recvBound(M.local(s, M.RECV)))]] },
  ligand: { text: "Molekul sinyal. Bentuk dan muatannya cocok dengan sisi pengikatan reseptor, seperti substrat yang cocok dengan enzim. Ia berikatan secara reversibel dan kemudian lepas.", facts: s => [['bound', on(M.recvBound(M.local(s, M.RECV)))]] },
  steroid: { text: "Hormon steroid berukuran kecil dan nonpolar, sehingga berdifusi menembus lapisan ganda. Testosteron dan estrogen bekerja dengan cara ini.", facts: () => [['receptor', "di dalam sel"]] },
  intracellular: { text: "Reseptor intrasel mengikat hormonnya di sitoplasma atau nukleus. Bersama-sama keduanya bertindak sebagai faktor transkripsi, yang mengaktifkan atau mematikan gen.", facts: () => [['response', "perubahan ekspresi gen"]] },
  dna: { text: "Kompleks hormon–reseptor berikatan dengan DNA di dekat suatu gen dan meningkatkan transkripsinya: lebih banyak mRNA (merah), lalu lebih banyak protein.", facts: () => [] },
  pmem: { text: "Membran plasma sel hati, dengan reseptor, protein G, dan adenilil siklase di dalamnya atau pada sisi dalamnya.", facts: () => [] },
  gpcr: { text: "Reseptor berpasangan protein G: satu protein yang melintasi membran tujuh kali. Pengikatan epinefrin mengubah bentuknya, dan ia mengaktifkan protein G di dalam.", facts: s => [["ligan terikat", on(M.smooth(M.local(s, M.PATH), ...M.PATH.bind) * M.pathOn(M.local(s, M.PATH)))]] },
  epi: { text: "Epinefrin, pembawa pesan pertama. Ia polar, sehingga tetap di luar sel dan bekerja melalui reseptornya.", facts: () => [["dibuat oleh", "kelenjar adrenal"], ["efek pada hati", "melepaskan glukosa"]] },
  gprotein: { text: "Protein G: aktif saat melepas GDP dan mengikat GTP, nonaktif saat menghidrolisis GTP. Subunit α-nya meluncur di sepanjang membran menuju adenilil siklase.", facts: s => { const t = M.local(s, M.PATH); return [['state', M.smooth(t, ...M.PATH.gprot) * M.pathOn(t) > 0.5 ? "aktif (GTP)" : "tidak aktif (GDP)"]]; } },
  ac: { text: "Adenilil siklase, enzim di dalam membran. Setelah diaktifkan oleh protein G, ia mengubah ATP menjadi banyak molekul cAMP.", facts: () => [['makes', "cAMP dari ATP"], [`cAMP per enzim (model)`, `${M.AMP.campPerAC}`]] },
  camp: { text: "AMP siklik, pembawa pesan kedua: kecil, dibuat dengan cepat dan dalam jumlah besar, berdifusi melalui sitoplasma dan mengaktifkan protein kinase A. Enzim fosfodiesterase memecahnya saat sinyal berhenti.", facts: s => [['level', `${Math.round(100 * M.campOn(M.local(s, M.PATH)))}% dari puncak`]] },
  k1: { text: "Protein kinase A, yang dilepaskan oleh cAMP. Kinase memindahkan gugus fosfat dari ATP ke protein lain dan mengaktifkannya.", facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 0) * 1)} dari 1`]] },
  k2: { text: "Kinase berikutnya, masing-masing difosforilasi (manik hitam) oleh kinase di atasnya. Pada gambar, setiap kinase mengaktifkan tiga kinase.", facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 1) * 3)} dari 3`]] },
  k3: { text: "Tingkat ketiga: sembilan kinase dari satu kinase di puncak. Fosfatase melepas gugus fosfat, sehingga kaskade kembali ke awal saat sinyal berakhir.", facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 2) * 9)} dari 9`]] },
  targets: { text: "Targetnya: glikogen fosforilase, yang memotong unit glukosa dari glikogen. Satu sinyal di permukaan, banyak enzim bekerja: amplifikasi.", facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 3) * 27)} dari 27`], ["penguatan pada gambar", '3 × 3 × 3 = 27']] },
  normal: { text: "Jalur yang berfungsi: relai hanya aktif selama ligan terikat, dan responsnya mengikuti sinyal naik dan turun.", facts: s => [['ligand', on(M.ligandIn(M.local(s, M.CHANGE)))], ['relay', on(M.ligandIn(M.local(s, M.CHANGE)))]] },
  blocked: { text: "Antagonis menempati sisi pengikatan. Ligan tidak dapat berikatan, sehingga tidak ada respons, seperti saat penghambat beta menempati reseptor epinefrin.", facts: s => [['ligand', on(M.ligandIn(M.local(s, M.CHANGE)))], ['relay', 'off']] },
  stuck: { text: "Relai mutan yang tidak dapat mematikan dirinya sendiri. Responsnya selalu aktif, ada sinyal atau tidak. Protein Ras mutan melakukan ini pada banyak kanker.", facts: s => [['ligand', on(M.ligandIn(M.local(s, M.CHANGE)))], ['relay', 'on']] },
  range: { text: `Kisaran normal glukosa darah saat puasa, sekitar ${G.lo}–${G.hi} mg/dL, dengan titik setel pada ${G.set} mg/dL.`, facts: () => [["titik setel", `${G.set} mg/dL`]] },
  glucose: { text: "Glukosa darah setelah makan: naik saat gula diserap, lalu insulin mengembalikannya ke titik setel. Umpan balik negatif.", facts: s => { const t = M.gluT(s); return [['time', `${Math.round(t)} min`], ['glucose', `${Math.round(M.glucose(t))} mg/dL`]]; } },
  insulin: { text: "Insulin, dari sel β di pankreas. Kadarnya naik saat glukosa naik dan memerintahkan sel hati, otot, dan lemak untuk menyerap glukosa; kadarnya turun setelah glukosa kembali normal.", facts: s => { const t = M.gluT(s); return [['time', `${Math.round(t)} min`], ['insulin', `${Math.round(M.insulin(t))} µU/mL`]]; } },
  diabetes: { text: "Tanpa insulin (diabetes tipe 1), tidak ada yang memerintahkan sel menyerap glukosa: kadarnya sudah tinggi di awal, naik setelah makan, dan tetap tinggi.", facts: s => { const t = M.gluT(s); return [['glucose', `${Math.round(M.diabetic(t))} mg/dL`]]; } },
  loop: { text: "Lingkaran umpan balik positif: setiap langkah mendorong langkah berikutnya lebih kuat, sehingga sinyal bertambah besar setiap putaran, sampai kelahiran memutus lingkaran itu.", facts: s => { const t = M.posT(s); return t < M.POS.n * M.POS.per ? [['contraction', `${M.pulseNo(t)} of ${M.POS.n}`], ['strength', `${f(M.POS.gain ** (M.pulseNo(t) - 1), 2)} × yang pertama`]] : [['loop', "berhenti: kelahiran"]]; } },
  contractions: { text: `Kontraksi rahim, masing-masing ${M.POS.gain} kali sekuat kontraksi sebelumnya pada gambar.`, facts: s => [['now', `${f(M.contraction(M.posT(s)), 2)}`]] },
  oxytocin: { text: "Oksitosin, dilepaskan oleh hipofisis posterior saat serviks teregang. Ia memperkuat kontraksi, yang meregangkan serviks lebih jauh.", facts: s => [['level', f(M.oxy(M.posT(s)), 2)]] },
  g1: { text: `G1: sel tumbuh, membuat protein dan organel, serta menjalankan fungsinya. Sekitar ${g1.h} jam di sini. Titik periksa G1 di akhir fase ini menentukan apakah sel membelah.`, facts: () => [['DNA', '2C']] },
  s: { text: `S: setiap kromosom direplikasi, sehingga DNA per sel menjadi dua kali lipat dari 2C ke 4C. Sekitar ${sp.h} jam di sini.`, facts: s => { const h = M.cycleH(s); return [["DNA sekarang", `${f(M.dnaC(h), 2)}C`]]; } },
  g2: { text: `G2: pertumbuhan lebih lanjut dan pembentukan protein yang diperlukan untuk membelah. Sekitar ${g2.h} jam. DNA tetap 4C.`, facts: () => [['DNA', '4C']] },
  m: { text: `M: mitosis membelah nukleus, sitokinesis membelah sitoplasma. Sekitar ${mp.h} jam, fase terpendek.`, facts: () => [['DNA', "4C, lalu 2C di setiap sel anak"]] },
  g0: { text: "G0: keadaan tidak membelah di luar siklus. Sebagian besar sel saraf dan otot dewasa berada di sini; beberapa sel, seperti sel hati, kembali ke G1 saat diberi sinyal.", facts: () => [] },
  hand: { text: "Satu sel menjalani siklusnya.", facts: s => { const h = M.cycleH(s); return [['hour', f(h % M.CYCLE_H)], ['phase', P[M.phaseAt(h)].plain]]; } },
  dnaC: { text: "DNA per sel: 2C pada G1, naik selama S saat DNA disalin, 4C pada G2 dan mitosis, dan 2C pada masing-masing sel anak.", facts: s => { const h = M.cycleH(s); return [['hour', f(h)], ['DNA', `${f(M.dnaC(h), 2)}C`]]; } },
  cellm: { text: "Membran plasma. Pada sel hewan, cincin filamen aktin menjepitnya ke dalam pada alur pembelahan sampai terpisah menjadi dua sel.", facts: s => [['cells', `${M.counts(M.mitT(s)).cells}`]] },
  chromosomes: { text: "Dua pasang homolog: satu kromosom panjang dan satu pendek dari masing-masing induk (merah, biru). Masing-masing terdiri dari dua kromatid saudara sampai anafase.", facts: s => { const c = M.counts(M.mitT(s)); return [["kromosom dalam sel", `${c.chromosomes}`], ['chromatids', `${c.chromatids}`]]; } },
  spindle: { text: "Mikrotubulus tumbuh dari dua sentrosom. Mereka menempel pada sentromer setiap kromosom dari kedua sisi, menyejajarkan kromosom, lalu memendek untuk menarik kromatid saudara terpisah.", facts: () => [] },
  envelope: { text: "Selubung inti pecah menjadi potongan-potongan pada awal mitosis, sehingga gelendong dapat mencapai kromosom, dan terbentuk kembali mengelilingi setiap set kromosom di akhir mitosis.", facts: () => [] },
  plate: { text: "Lempeng metafase: bidang di tengah antara kedua kutub tempat kromosom berbaris, dengan satu kromatid saudara menghadap tiap kutub.", facts: () => [] },
  cyclin: { text: "Siklin dibuat terus-menerus selama interfase dan dihancurkan selama mitosis, sehingga kadarnya naik dan turun sekali per siklus.", facts: s => { const h = M.regH(s); return [['hour', f(h % M.CYCLE_H)], ['cyclin', f(M.cyclin(h), 2)]]; } },
  cdk: { text: "Kinase yang bergantung pada siklin: kadarnya tetap konstan, tetapi hanya aktif saat berikatan dengan siklin.", facts: () => [['level', `${M.REG.cdk} (constant)`]] },
  mpf: { text: "MPF, kompleks siklin–CDK yang memicu mitosis. Aktif hanya saat siklin tinggi; ia memfosforilasi protein yang memadatkan kromosom dan memecah selubung inti.", facts: s => { const h = M.regH(s); return [['activity', f(M.mpf(h), 2)]]; } },
  checkpoints: { text: "Titik periksa di akhir G1, di akhir G2, dan pada metafase. Siklus berlanjut hanya jika setiap titik periksa terpenuhi.", facts: () => M.CHECKS.map(k => [k.name.replace(/<\/?sub>/g, ''), k.asks]) },
  tissue: { text: "Sel normal membentuk satu lapisan dan berhenti membelah saat bersentuhan dengan sel tetangganya (penghambatan bergantung kepadatan).", facts: () => [] },
  clone: { text: "Sel dengan mutasi pada pengendali siklusnya membelah berulang kali, mengabaikan sel tetangganya, dan keturunannya menumpuk menjadi tumor.", facts: s => [["sel dalam klon", `${M.cloneSize(M.cloneT(s))}`]] },
  apoptosis: { text: "Apoptosis: sel yang rusak menyusut dan pecah menjadi fragmen berselubung membran yang ditelan oleh sel-sel tetangga. Isinya tidak pernah tumpah.", facts: () => [] },
};
