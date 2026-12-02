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
    kicker: "Bab 4", title: "Komunikasi sel dan kitar sel", sub: "isyarat, dan pembahagian yang dicetuskannya",
    body: `
      <p class="lede">Sel berhubung antara satu sama lain dengan molekul. Isyarat tiba, reseptor menangkapnya, dan rantai protein di dalam sel menyampaikannya sehingga sesuatu berubah: gen dihidupkan, enzim mula bekerja, sel membahagi.</p>
      <p>Di sebelah kanan, satu molekul epinefrin mengikat reseptor pada sel hati. Di dalam sel, setiap protein menghidupkan beberapa protein berikutnya, jadi satu isyarat di permukaan berakhir sebagai beribu-ribu enzim aktif yang memecahkan glikogen.</p>
      <p>Bab ini mengikuti isyarat sedemikian: sejauh mana ia bergerak, bagaimana reseptor menukarkannya kepada gerak balas, apa yang berlaku apabila lintasan rosak, dan bagaimana suap balik mengekalkan badan stabil. Kemudian bab ini beralih kepada gerak balas yang paling penting untuk pertumbuhan dan pembaikan, iaitu kitar sel, serta isyarat dan titik semak yang mengawalnya. Apabila kawalan ini gagal, kanser terhasil.</p>`,
    cam: { target: [ST.path - 0.6, 0.6, 0], az: 18, el: 12, dist: 38 }, lit: 'targets', look: {}, scene: 'path',
    fig: "Satu isyarat, banyak tindak balas",
  },
  {
    kicker: '4.1', title: "Komunikasi sel", sub: "melalui sentuhan, secara setempat, dan pada jarak jauh",
    body: `
      <p class="lede">Isyarat ialah molekul (<b>ligan</b>) yang dilepaskan oleh satu sel dan dikesan oleh sel lain. Jarak yang perlu dilaluinya membahagikan pengisyaratan kepada tiga jenis.</p>
      <p><b>Sentuhan langsung.</b> Sel haiwan yang bercantum melalui <b>simpang jurang</b>, dan sel tumbuhan yang bercantum melalui <b>plasmodesmata</b>, berkongsi sitoplasma: ion dan molekul kecil melaluinya terus. Sel juga boleh berisyarat melalui sentuhan, apabila protein pada permukaan satu sel mengikat reseptor pada sel lain. Sel imun yang mempersembahkan antigen mengaktifkan sel T pembantu dengan cara ini.</p>
      <p><b>Pengisyaratan setempat.</b> Sel merembeskan pengawal atur setempat yang meresap ke sel berhampiran (pengisyaratan parakrin). Faktor pertumbuhan berfungsi begini, dan morfogen dalam embrio memberitahu sel kedudukannya. Pada sinaps, neuron melepaskan neurotransmiter merentasi jurang sempit kepada satu sasaran. Bakteria juga melepaskan isyarat: apabila bilangan sel mencukupi, isyarat mencapai ambang dan populasi bergerak balas bersama-sama (<b>pengesanan kuorum</b>).</p>
      <p><b>Pengisyaratan jarak jauh.</b> Sel endokrin melepaskan <b>hormon</b> ke dalam darah, yang membawanya ke seluruh badan: insulin, hormon pertumbuhan manusia, hormon tiroid, testosteron dan estrogen. Tumbuhan menghantar hormon melalui tisu vaskularnya, atau, seperti etilena, melalui udara.</p>
      <p>Isyarat sampai kepada banyak sel tetapi hanya sel yang mempunyai <b>reseptor</b> sepadan yang bergerak balas. Dalam rajah, hormon melepasi sel yang tiada reseptor dan bertindak pada sel yang memilikinya.</p>`,
    cam: { target: [ST.comm, -0.4, 0], az: 0, el: 5, dist: 46 }, lit: 'local', look: {}, scene: 'comm',
    fig: "Tiga jarak",
  },
  {
    kicker: '4.2', title: "Pengenalan kepada transduksi isyarat", sub: "penerimaan, transduksi, tindak balas",
    body: `
      <p class="lede">Setiap lintasan pengisyaratan mempunyai tiga peringkat. <b>Penerimaan</b>: ligan mengikat reseptornya. <b>Transduksi</b>: reseptor berubah bentuk dan menyampaikan isyarat melalui satu siri molekul. <b>Gerak balas</b>: sel melakukan sesuatu.</p>
      <p>Reseptor ialah protein yang tapak pengikatannya sepadan dengan bentuk dan cas ligannya, seperti tapak aktif enzim sepadan dengan substratnya. Itulah sebabnya isyarat hanya bertindak pada sel yang mempunyai reseptornya, dan mengapa molekul yang berbentuk serupa boleh menyekat atau menirunya.</p>
      <p>Kedudukan reseptor bergantung pada ligan:</p>
      <table class="data">
        <tr><th>ligan</th><th>contoh</th><th>reseptor</th></tr>
        <tr><td>berkutub atau besar</td><td>epinefrin, insulin, kebanyakan peptida</td><td>dalam membran plasma, tapak pengikatan di luar</td></tr>
        <tr><td>kecil, tak berkutub</td><td>hormon steroid (testosteron, estrogen), hormon tiroid</td><td>dalam sitoplasma atau nukleus</td></tr>
      </table>
      <p>Di sebelah kiri, ligan larut air tidak dapat merentasi dwilapisan; ia mengikat reseptor membran yang perubahan bentuknya sampai kepada protein relai di dalam. Di sebelah kanan, steroid meresap melalui dwilapisan, mengikat reseptor dalam sitoplasma, dan pasangan itu memasuki nukleus sebagai <b>faktor transkripsi</b> yang menghidupkan gen.</p>
      <p>Gerak balas termasuk perubahan dalam ekspresi gen, aktiviti enzim, sitorangka, pembahagian sel dan kematian sel. Banyak lintasan sampai ke sana melalui <b>pengubahsuaian protein</b>, selalunya dengan menambah kumpulan fosfat, satu protein demi satu protein.</p>`,
    cam: { target: [ST.recv, 0.5, 0], az: 12, el: 10, dist: 33 }, lit: 'receptor', look: {}, scene: 'recv',
    fig: "Dua tempat untuk reseptor",
  },
  {
    kicker: '4.3', title: "Lintasan transduksi isyarat", sub: "utusan kedua, kinase dan pengamplifikasian",
    body: `
      <p class="lede">Epinefrin (adrenalin) mengarahkan sel hati melepaskan glukosa. Ia tidak pernah memasuki sel; rantai protein membawa mesejnya ke dalam.</p>
      <p>Epinefrin mengikat <b>reseptor berganding protein G</b> (GPCR), yang merentasi membran tujuh kali. Reseptor berubah bentuk dan mengaktifkan <b>protein G</b>, yang menukar GDP dengan GTP dan menghidupkan enzim <b>adenilil siklase</b>. Enzim itu menukarkan ATP kepada AMP kitaran (<b>cAMP</b>), suatu <b>utusan kedua</b>: kecil, cepat dihasilkan dan meresap melalui sitoplasma. (Ca<sup>2+</sup> dan IP<sub>3</sub> ialah utusan kedua dalam lintasan lain.)</p>
      <p>cAMP mengaktifkan <b>protein kinase A</b>. <b>Kinase</b> memindahkan kumpulan fosfat daripada ATP kepada protein lain, mengubah bentuk dan aktivitinya. Kinase memfosforilkan kinase, suatu <b>lata pemfosforilan</b>, sehingga kinase terakhir mengaktifkan glikogen fosforilase, yang memotong glukosa daripada glikogen. <b>Fosfatase</b> menanggalkan fosfat, jadi lintasan dimatikan apabila isyarat berhenti.</p>
      <p><b>Pengamplifikasian.</b> Setiap langkah mengaktifkan banyak salinan langkah berikutnya. Dengan nombor ini bagi setiap langkah:</p>
      <table class="data">
        <tr><th>satu molekul epinefrin menghasilkan</th><th>molekul</th></tr>
        ${M.AMP_STEPS.map(([w, n]) => `<tr><td>${w}</td><td>${big(n)}</td></tr>`).join('')}
      </table>
      <p>Gandaan itu didarabkan: ${tex.inline(String.raw`${M.AMP.gPerR}\times${M.AMP.campPerAC}\times${M.AMP.pkaPerCamp}\times${M.AMP.phkPerPKA}\times${M.AMP.phPerPhk}\times${M.AMP.g1pPerPh} = ${M.AMP_TOTAL / 10 ** Math.floor(Math.log10(M.AMP_TOTAL))}\times10^{${Math.floor(Math.log10(M.AMP_TOTAL))}}`)}. Lata beberapa langkah juga memberi lebih banyak tempat untuk mengawal isyarat, dan membolehkan satu isyarat bercabang kepada beberapa gerak balas.</p>
      <p>Reseptor lain berfungsi secara berbeza. <b>Reseptor tirosina kinase</b> berpasangan apabila ligannya mengikat dan memfosforilkan dirinya sendiri, memulakan beberapa lintasan serentak. <b>Saluran ion bergerbang ligan</b> terbuka untuk membenarkan ion melaluinya.</p>`,
    cam: { target: [ST.path - 0.6, 0.8, 0], az: -8, el: 6, dist: 36 }, lit: 'camp', look: {}, scene: 'path',
    fig: "Lata epinefrin",
  },
  {
    kicker: '4.3', title: "Perubahan dalam lintasan transduksi isyarat", sub: "mutasi, ubat dan toksin",
    body: `
      <p class="lede">Gerak balas hanya sebaik setiap pautan dalam lintasannya. Ubah mana-mana komponen, melalui mutasi atau bahan kimia, dan gerak balas turut berubah.</p>
      <p>Di sebelah kanan, tiga salinan satu lintasan menerima denyut ligan yang sama (surihan kelabu):</p>
      <table class="data">
        <tr><th>lintasan</th><th>apa yang berubah</th><th>gerak balas</th></tr>
        <tr><td>normal</td><td>tiada</td><td>hidup selagi ligan terikat, mati selepas itu</td></tr>
        <tr><td>reseptor disekat</td><td>antagonis memenuhi tapak pengikatan</td><td>tiada, walau berapa banyak ligan</td></tr>
        <tr><td>relai melekat hidup</td><td>mutasi mengekalkan relai aktif</td><td>sentiasa hidup, dengan atau tanpa ligan</td></tr>
      </table>
      <p><b>Mutasi.</b> Perubahan pada domain pengikatan reseptor boleh menghalangnya mengikat ligan; perubahan di tempat lain boleh menyebabkannya terus berisyarat tanpa ligan sama sekali. Protein relai yang tidak lagi dapat dimatikan terus menyuruh sel membahagi; protein Ras termutasi sedemikian terdapat dalam banyak kanser.</p>
      <p><b>Bahan kimia.</b> <b>Antagonis</b> mengikat reseptor tanpa mengaktifkannya: penyekat beta menduduki reseptor epinefrin pada jantung dan menurunkan tekanan darah, dan antihistamin menyekat reseptor histamin. <b>Agonis</b> meniru ligan. Toksin kolera mengubah protein G dalam sel usus supaya kekal aktif; cAMP kekal tinggi, sel mengepam keluar Cl<sup>−</sup>, dan air mengikutinya, menyebabkan cirit-birit yang teruk.</p>
      <p>Penyakit mengikut logik yang sama: dalam diabetes jenis 2, sel sasaran bergerak balas dengan lemah terhadap insulin, jadi isyarat dihantar tetapi gerak balas tidak mencukupi.</p>`,
    cam: { target: [ST.change, 0.6, 0], az: 0, el: 5, dist: 43 }, lit: 'stuck', look: {}, scene: 'change',
    fig: "Satu lintasan, tiga cara",
  },
  {
    kicker: '4.4', title: "Suap balik negatif", sub: "satu perubahan mencetuskan pembetulannya sendiri",
    body: `      <p class="lede">Dalam <b>suap balik negatif</b>, gerak balas menentang perubahan yang mencetuskannya, lalu mengembalikan sistem kepada <b>titik set</b>nya. Inilah cara badan mengekalkan glukosa darah, suhu dan keseimbangan air hampir malar: <b>homeostasis</b>.</p>
      <p>Selepas makan, glukosa darah meningkat. Sel β dalam pankreas mengesannya dan merembeskan <b>insulin</b>. Insulin memberi isyarat kepada sel hati, otot dan lemak untuk mengambil glukosa, dan kepada hati untuk menyimpannya sebagai glikogen, jadi glukosa menurun semula. Apabila glukosa jatuh di bawah titik set, sel α merembeskan <b>glukagon</b>, hati memecahkan glikogen, dan glukosa meningkat semula.</p>
      <table class="data">
        <tr><th>minit selepas makan</th>${M.GLU_ROWS.map(r => `<td>${r[0]}</td>`).join('')}</tr>
        <tr><th>glukosa (mg/dL)</th>${M.GLU_ROWS.map(r => `<td>${r[1]}</td>`).join('')}</tr>
        <tr><th>insulin (µU/mL)</th>${M.GLU_ROWS.map(r => `<td>${r[2]}</td>`).join('')}</tr>
      </table>
      <p>Glukosa memuncak kira-kira ${Math.round(M.GLU_PEAK_T)} minit selepas makan dan hampir kembali kepada ${G.set} mg/dL pada minit ke-${G.ts[4]}. Insulin meningkat bersama glukosa dan menurun apabila glukosa pulih: pembetulan itu mematikan dirinya sendiri.</p>
      <p><b>Apabila gelung terputus.</b> Dalam diabetes jenis 1, sel β dimusnahkan dan tiada insulin dihasilkan (lengkung kelabu): glukosa bermula tinggi dan kekal tinggi. Dalam penyakit Graves, antibodi merangsang tiroid seperti hormon pengawalaturnya sendiri; tiroid menghasilkan hormon yang semakin banyak, dan hormon itu tidak lagi menghentikan rangsangannya.</p>`,
    cam: { target: [ST.neg + 0.4, 0, 0], az: 0, el: 3, dist: 33 }, lit: 'glucose', look: {}, scene: 'neg',
    fig: "Glukosa darah selepas makan",
  },
  {
    kicker: '4.4', title: "Suap balik positif", sub: "satu perubahan yang mendorong dirinya sendiri lebih jauh",
    body: `      <p class="lede">Dalam <b>suap balik positif</b>, gerak balas menguatkan perubahan yang mencetuskannya, menjadikan sistem bergerak lebih jauh dari keadaan asalnya. Ia digunakan untuk peristiwa yang mesti disiapkan dengan cepat, dan sesuatu di luar gelung mesti menamatkannya.</p>
      <p><b>Kelahiran.</b> Kepala bayi meregangkan serviks. Saraf memberi isyarat kepada otak, dan pituitari posterior merembeskan <b>oksitosin</b>. Oksitosin menyebabkan rahim mengecut lebih kuat, yang meregangkan serviks lebih banyak, lalu merembeskan lebih banyak oksitosin. Dalam rajah, setiap pengecutan ialah ${M.POS.gain} kali pengecutan sebelumnya. Kelahiran menghilangkan regangan, dan gelung berhenti.</p>
      <p><b>Penyusuan.</b> Bayi yang menyusu mencetuskan hormon yang merembeskan susu, jadi bayi menyusu lebih banyak; menyapih menamatkannya. <b>Pemasakan buah.</b> Buah yang masak menghasilkan gas etilena, yang mempercepat pemasakan pada dirinya dan pada buah berhampiran. <b>Pembekuan darah.</b> Platelet pada luka merembeskan bahan kimia yang menarik lebih banyak platelet, sehingga luka tertutup.</p>
      <table class="data">
        <tr><th></th><th>suap balik negatif</th><th>suap balik positif</th></tr>
        <tr><td>gerak balas</td><td>menentang perubahan</td><td>menguatkan perubahan</td></tr>
        <tr><td>hasilnya</td><td>kestabilan di sekitar titik set</td><td>perubahan pantas yang selesai</td></tr>
        <tr><td>contoh</td><td>glukosa darah, suhu badan</td><td>kelahiran, penyusuan, pemasakan</td></tr>
      </table>`,
    cam: { target: [ST.pos + 2.0, 2.3, 0], az: 0, el: 3, dist: 37 }, lit: 'loop', look: {}, scene: 'pos',
    fig: "Regangan, oksitosin, kontraksi",
  },
  {
    kicker: '4.5', title: "Kitaran sel", sub: "interfasa, kemudian pembahagian",
    body: `      <p class="lede"><b>Kitar sel</b> ialah hayat sel dari satu pembahagian ke pembahagian seterusnya. Kebanyakannya ialah <b>antara fasa</b>, ketika sel membesar dan menyalin DNAnya; <b>fasa M</b> yang singkat membahagikannya.</p>
      <table class="data">
        <tr><th>fasa</th><th>apa yang berlaku</th><th>jam</th></tr>
        ${P.map(p => `<tr><td>${p.name}</td><td>${p.what}</td><td>${p.h}</td></tr>`).join('')}
      </table>
      <p>Bagi sel manusia dalam kultur, seluruh kitar mengambil masa kira-kira ${M.CYCLE_H} jam, ${g1.h + sp.h + g2.h} daripadanya ialah antara fasa. Pada graf, DNA setiap sel berganda daripada 2C kepada 4C melalui S, kekal pada 4C melalui G<sub>2</sub> dan mitosis, dan separuh apabila satu sel menjadi dua.</p>
      <p>Selepas S, setiap satu daripada ${M.HUMAN.n2} kromosom sel manusia ialah dua <b>kromatid kembar</b> yang serupa, bercantum pada sentromer: ${M.HUMAN.n2} kromosom, ${2 * M.HUMAN.n2} kromatid. Mitosis memberikan satu daripada setiap pasangan kepada setiap sel anak, jadi kedua-duanya mendapat ${M.HUMAN.n2} dan secara genetik serupa dengan induk. Mitosis membina badan yang membesar, membaiki tisu, dan ialah cara banyak organisma membiak secara aseks.</p>
      <p><b>G<sub>0</sub>.</b> Sel yang terkhusus sering meninggalkan kitar dan berhenti membahagi. Kebanyakan sel saraf dan otot matang kekal dalam G<sub>0</sub>; sel hati boleh kembali ke kitar apabila hati cedera.</p>
      <p><b>Menentukan masa daripada gambar sekilas.</b> Dalam sampel sel yang sedang membahagi, pecahan dalam setiap fasa ialah pecahan kitar yang dihabiskan di situ. Jika ${M.MI.inM} daripada ${M.MI.cells} sel berada dalam mitosis, M berlangsung ${M.MI.inM}/${M.MI.cells} × ${M.CYCLE_H} j = ${f(M.MI.inM / M.MI.cells * M.CYCLE_H)} j.</p>`,
    cam: { target: [ST.cycle, 0.8, 0], az: 0, el: 3, dist: 37 }, lit: 's', look: {}, scene: 'cycle',
    fig: "Kitaran, dan DNA bagi setiap sel",
  },
  {
    kicker: '4.5', title: "Mitosis", sub: "replikasi, penyusunan, pemisahan",
    body: `      <p class="lede">Mitosis berkongsi satu salinan lengkap genom dengan setiap sel anak. Ia berlaku mengikut urutan: kromosom yang sudah <b>direplikasi</b> dalam S memampat, <b>menjajar</b> di tengah sel, dan <b>berpisah</b> ke hujung yang bertentangan.</p>
      <p>Sel di sebelah kanan mempunyai 2<i>n</i> = ${M.MIT.n2}: dua pasangan homolog, merah daripada satu induk, biru daripada induk yang lain. Ia ialah proses berterusan; nama-nama biasa menandakan peringkatnya.</p>
      <p><b>Profasa.</b> Kromatin memampat menjadi kromosom padat, setiap satu terdiri daripada dua kromatid kembar. Membran nukleus terurai, dan dua sentrosom bergerak berjauhan, menumbuhkan <b>gelendong</b> mikrotubul di antara keduanya.</p>
      <p><b>Metafasa.</b> Mikrotubul dari kutub yang bertentangan melekat pada sentromer setiap kromosom, satu pada setiap kembar, dan kromosom tersusun pada <b>plat metafasa</b>.</p>
      <p><b>Anafasa.</b> Kromatid kembar berpisah dan ditarik ke kutub yang bertentangan. Setiap kromatid kini ialah kromosom tersendiri: seketika sel mempunyai ${2 * M.MIT.n2}.</p>
      <p><b>Telofasa dan sitokinesis.</b> Membran nukleus terbentuk di sekeliling setiap set, dan kromosom mengendur. <b>Sitokinesis</b> membahagikan sitoplasma: sel haiwan tercubit menjadi dua pada alur pembelahan; sel tumbuhan membina plat sel merentasi bahagian tengah.</p>
      <table class="data">
        <tr><th></th><th>kromosom</th><th>kromatid (molekul DNA)</th></tr>
        <tr><td>G<sub>1</sub></td><td>${M.MIT.n2}</td><td>${M.MIT.n2}</td></tr>
        <tr><td>G<sub>2</sub> hingga metafasa</td><td>${M.MIT.n2}</td><td>${2 * M.MIT.n2}</td></tr>
        <tr><td>anafasa</td><td>${2 * M.MIT.n2}</td><td>${2 * M.MIT.n2}</td></tr>
        <tr><td>setiap sel anak</td><td>${M.MIT.n2}</td><td>${M.MIT.n2}</td></tr>
      </table>
      <p>Peperiksaan AP menuntut urutan peristiwa ini (replikasi, penjajaran, pemisahan) dan apa yang dicapai oleh setiap satu, bukan nama fasa.</p>`,
    cam: { target: [ST.mitosis, 0.4, 0], az: 0, el: 3, dist: 28 }, lit: 'chromosomes', look: {}, scene: 'mitosis',
    fig: "Mitosis, 2n = 4",
  },
  {
    kicker: '4.6', title: "Pengawalaturan kitaran sel", sub: "titik semak, siklin dan CDK",
    body: `      <p class="lede">Sel membahagi hanya apabila sepatutnya. Pada <b>titik semak</b>, kitar berhenti sehingga keadaan sesuai.</p>
      <table class="data">
        <tr><th>titik semak</th><th>soalannya</th></tr>
        ${M.CHECKS.map(k => `<tr><td>${k.name}</td><td>${k.asks}</td></tr>`).join('')}
      </table>
      <p>Sel yang gagal pada titik semak G<sub>1</sub> tidak memasuki S; ia mungkin memasuki G<sub>0</sub>. Sel yang gagal pada titik semak M bertahan dalam metafasa, jadi tiada kromosom yang hilang.</p>
      <p><b>Siklin dan CDK.</b> <b>Kinase bergantung siklin</b> (CDK) ada sepanjang kitar tetapi hanya aktif apabila terikat pada <b>siklin</b>. Siklin dihasilkan secara stabil sepanjang antara fasa (lengkung merah) dan dimusnahkan dalam mitosis. Apabila siklin telah terkumpul secukupnya, kompleks siklin–CDK memfosforilkan protein yang membawa sel ke peringkat seterusnya. Kompleks yang mencetuskan mitosis ialah <b>MPF</b> (biru). Apabila siklin dimusnahkan dalam anafasa, MPF dimatikan dan sel dapat menamatkan pembahagian.</p>
      <p>Isyarat dari luar masuk di sini. <b>Faktor pertumbuhan</b>, seperti faktor pertumbuhan terbitan platelet pada luka, terikat pada reseptor dan memulakan lintasan yang menaikkan paras siklin dan menolak sel melepasi titik semak G<sub>1</sub>.</p>`,
    cam: { target: [ST.reg, 0.6, 0], az: 0, el: 3, dist: 37 }, lit: 'cyclin', look: {}, scene: 'reg',
    fig: "Siklin, CDK dan MPF sepanjang dua kitaran",
  },
  {
    kicker: '4.6', title: "Kanser dan apoptosis", sub: "apabila kawalan gagal",
    body: `      <p class="lede">Gangguan pada kitar sel boleh berakhir dengan dua cara: sel yang membahagi apabila tidak sepatutnya, atau sel yang dibuat mati.</p>
      <p><b>Kanser</b> ialah pembahagian sel yang tidak terkawal, disebabkan mutasi pada gen yang mengawal atur kitar. Sel normal dalam piring berhenti membahagi apabila bersentuhan (<b>perencatan bergantung ketumpatan</b>) dan membahagi hanya apabila melekat pada permukaan (<b>pergantungan penambatan</b>). Sel kanser mengabaikan kedua-duanya dan bertimbun menjadi tumor.</p>
      <p>Dua jenis gen terlibat. <b>Proto-onkogen</b> mengekod protein yang menggalakkan pembahagian, seperti reseptor faktor pertumbuhan dan protein geganti; mutasi yang menjadikannya terlalu aktif, iaitu <b>onkogen</b>, berfungsi seperti pemecut yang ditekan terus. <b>Gen penindas tumor</b> mengekod brek. Yang paling terkenal, <b>p53</b>, menghentikan kitar apabila DNA rosak dan, jika kerosakan tidak dapat dibaiki, memulakan apoptosis. Kanser biasanya memerlukan beberapa mutasi sedemikian dalam satu titisan sel.</p>
      <p><b>Apoptosis</b> ialah kematian sel terprogram. Sel mengecut, DNAnya dipotong-potong, dan ia pecah menjadi serpihan berbalut membran yang ditelan oleh sel lain, tanpa menumpahkan kandungannya ke dalam tisu. Ia menyingkirkan sel yang rosak, dan membentuk badan: dalam embrio manusia, ia menyingkirkan tisu di antara jari.</p>
      <p><b>Penggandaan.</b> Kultur sel kanser yang berganda setiap ${M.GROW.td} jam, bermula daripada ${big(M.GROW.n0)} sel:</p>
      <table class="data">
        <tr><th>jam</th>${M.GROW.hours.map(h => `<td>${h}</td>`).join('')}</tr>
        <tr><th>sel</th>${M.GROW.hours.map(h => `<td>${big(M.cancerCount(h))}</td>`).join('')}</tr>
      </table>
      <p>${tex.inline(String.raw`N = N_0 \cdot 2^{t/T_d}`)}: selepas ${M.GROW.hours[4]} j, ${M.GROW.hours[4] / M.GROW.td} penggandaan, ${big(M.cancerCount(M.GROW.hours[4]) / M.GROW.n0)} kali ganda bilangan sel.</p>`,
    cam: { target: [ST.cancer, 0.4, 0], az: 16, el: 34, dist: 24 }, lit: 'clone', look: {}, scene: 'cancer',
    fig: "Satu tumor, dan satu sel yang mati",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const on = x => x > 0.5 ? 'on' : 'off';
export const PLATES = {
  contact: { text: "Simpang lompang ialah saluran protein yang menghubungkan sitoplasma dua sel haiwan; plasmodesmata melakukan perkara yang sama antara sel tumbuhan. Ion dan molekul kecil melaluinya terus.", facts: () => [['distance', "sel bersebelahan"], ['example', "sel otot jantung berkontraksi bersama"]] },
  touch: { text: "Pengisyaratan melalui sentuhan tanpa saluran: satu molekul pada permukaan sel mengikat reseptor pada sel yang lain. Sel persembah antigen mengaktifkan sel T pembantu dengan cara ini.", facts: () => [['distance', "sel yang bersentuhan"], ['example', "sel imun"]] },
  local: { text: "Sel merembes pengawal selia setempat yang meresap ke sel berdekatan yang mempunyai reseptornya. Ia cepat diambil atau dipecahkan, jadi ia bertindak berdekatan sahaja.", facts: () => [['distance', 'micrometres'], ['examples', "faktor pertumbuhan, neurotransmiter, morfogen"]] },
  endocrine: { text: "Sel endokrin membebaskan hormon ke dalam darah, yang membawanya ke seluruh badan; hanya sel yang mempunyai reseptornya akan bertindak balas.", facts: () => [['distance', "seluruh badan"], ['examples', "insulin, hormon pertumbuhan, hormon tiroid, testosteron, estrogen"]] },
  membrane: { text: "Dwilapisan fosfolipid: kepala berkutub di luar, ekor tak berkutub di dalam. Molekul isyarat yang berkutub dan besar tidak dapat menyeberanginya, jadi reseptornya terletak di dalamnya.", facts: () => [] },
  receptor: { text: "Reseptor membran mengikat ligannya di luar sel dan berubah bentuk. Perubahan itu sampai ke bahagian dalam, lalu mengaktifkan protein geganti pertama.", facts: s => [["ligan terikat", on(M.recvBound(M.local(s, M.RECV)))], ['relay', on(M.recvBound(M.local(s, M.RECV)))]] },
  ligand: { text: "Molekul isyarat. Bentuk dan casnya sepadan dengan tapak pengikat reseptor, seperti substrat sepadan dengan enzim. Ia mengikat secara berbalik dan kemudian pergi.", facts: s => [['bound', on(M.recvBound(M.local(s, M.RECV)))]] },
  steroid: { text: "Hormon steroid kecil dan tak berkutub, jadi ia meresap melalui dwilapisan. Testosteron dan estrogen berfungsi dengan cara ini.", facts: () => [['receptor', "di dalam sel"]] },
  intracellular: { text: "Reseptor intrasel mengikat hormonnya dalam sitoplasma atau nukleus. Bersama-sama, ia bertindak sebagai faktor transkripsi, menghidupkan atau mematikan gen.", facts: () => [['response', "perubahan dalam ekspresi gen"]] },
  dna: { text: "Kompleks hormon–reseptor mengikat DNA berhampiran gen dan meningkatkan transkripsinya: lebih banyak mRNA (merah), kemudian lebih banyak protein.", facts: () => [] },
  pmem: { text: "Membran plasma sel hati, dengan reseptor, protein G dan adenilil siklase di dalamnya atau pada permukaan dalamnya.", facts: () => [] },
  gpcr: { text: "Reseptor berpasangan protein G: satu protein yang merentasi membran tujuh kali. Pengikatan epinefrin mengubah bentuknya, dan ia mengaktifkan protein G di dalam.", facts: s => [["ligan terikat", on(M.smooth(M.local(s, M.PATH), ...M.PATH.bind) * M.pathOn(M.local(s, M.PATH)))]] },
  epi: { text: "Epinefrin, utusan pertama. Ia berkutub, jadi ia kekal di luar sel dan bertindak melalui reseptornya.", facts: () => [["dihasilkan oleh", "kelenjar adrenal"], ["kesan pada hati", "membebaskan glukosa"]] },
  gprotein: { text: "Protein G: dihidupkan apabila ia membebaskan GDP dan mengikat GTP, dimatikan apabila ia menghidrolisis GTP itu. Subunit α-nya menyelinap di sepanjang membran ke adenilil siklase.", facts: s => { const t = M.local(s, M.PATH); return [['state', M.smooth(t, ...M.PATH.gprot) * M.pathOn(t) > 0.5 ? "aktif (GTP)" : "tidak aktif (GDP)"]]; } },
  ac: { text: "Adenilil siklase, enzim dalam membran. Dihidupkan oleh protein G, ia menukar ATP kepada banyak molekul cAMP.", facts: () => [['makes', "cAMP daripada ATP"], [`cAMP bagi setiap enzim (model)`, `${M.AMP.campPerAC}`]] },
  camp: { text: "AMP kitaran, utusan kedua: kecil, dihasilkan dengan pantas dan dalam bilangan yang banyak, ia meresap melalui sitoplasma dan mengaktifkan protein kinase A. Enzim fosfodiesterase memecahkannya apabila isyarat berhenti.", facts: s => [['level', `${Math.round(100 * M.campOn(M.local(s, M.PATH)))}% daripada puncak`]] },
  k1: { text: "Protein kinase A, dibebaskan oleh cAMP. Kinase memindahkan kumpulan fosfat daripada ATP ke protein lain, lalu menghidupkannya.", facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 0) * 1)} daripada 1`]] },
  k2: { text: "Kinase seterusnya, masing-masing difosforilkan (manik hitam) oleh kinase di atasnya. Dalam rajah, setiap kinase mengaktifkan tiga.", facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 1) * 3)} daripada 3`]] },
  k3: { text: "Tingkat ketiga: sembilan kinase daripada satu di atas. Fosfatase menanggalkan fosfat, jadi lata ditetapkan semula apabila isyarat tamat.", facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 2) * 9)} daripada 9`]] },
  targets: { text: "Sasaran: glikogen fosforilase, yang memotong unit glukosa daripada glikogen. Satu isyarat di permukaan, banyak enzim bekerja: pengamplifikasian.", facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 3) * 27)} daripada 27`], ["gandaan dalam rajah", '3 × 3 × 3 = 27']] },
  normal: { text: "Lintasan yang berfungsi: geganti aktif hanya semasa ligan terikat, dan tindak balas mengikuti isyarat naik dan turun.", facts: s => [['ligand', on(M.ligandIn(M.local(s, M.CHANGE)))], ['relay', on(M.ligandIn(M.local(s, M.CHANGE)))]] },
  blocked: { text: "Antagonis menduduki tapak pengikat. Ligan tidak dapat mengikat, jadi tiada tindak balas, seperti apabila penyekat beta menduduki reseptor epinefrin.", facts: s => [['ligand', on(M.ligandIn(M.local(s, M.CHANGE)))], ['relay', 'off']] },
  stuck: { text: "Geganti mutan yang tidak dapat mematikan dirinya. Tindak balas sentiasa hidup, ada isyarat atau tidak. Protein Ras mutan berbuat demikian dalam banyak kanser.", facts: s => [['ligand', on(M.ligandIn(M.local(s, M.CHANGE)))], ['relay', 'on']] },
  range: { text: `Julat puasa normal glukosa darah, kira-kira ${G.lo}–${G.hi} mg/dL, dengan titik set pada ${G.set} mg/dL.`, facts: () => [["titik set", `${G.set} mg/dL`]] },
  glucose: { text: "Glukosa darah selepas makan: ia naik apabila gula diserap, kemudian insulin mengembalikannya ke titik set. Suap balik negatif.", facts: s => { const t = M.gluT(s); return [['time', `${Math.round(t)} min`], ['glucose', `${Math.round(M.glucose(t))} mg/dL`]]; } },
  insulin: { text: "Insulin, daripada sel β dalam pankreas. Ia naik apabila glukosa naik dan menyuruh sel hati, otot dan lemak mengambil glukosa; ia turun apabila glukosa kembali normal.", facts: s => { const t = M.gluT(s); return [['time', `${Math.round(t)} min`], ['insulin', `${Math.round(M.insulin(t))} µU/mL`]]; } },
  diabetes: { text: "Tanpa insulin (diabetes jenis 1), tiada apa yang menyuruh sel mengambil glukosa: ia bermula tinggi, meningkat selepas makan dan kekal tinggi.", facts: s => { const t = M.gluT(s); return [['glucose', `${Math.round(M.diabetic(t))} mg/dL`]]; } },
  loop: { text: "Gelung suap balik positif: setiap langkah mendorong langkah seterusnya dengan lebih kuat, jadi isyarat membesar setiap kali, sehingga kelahiran memutuskan gelung.", facts: s => { const t = M.posT(s); return t < M.POS.n * M.POS.per ? [['contraction', `${M.pulseNo(t)} of ${M.POS.n}`], ['strength', `${f(M.POS.gain ** (M.pulseNo(t) - 1), 2)} × yang pertama`]] : [['loop', "berhenti: kelahiran"]]; } },
  contractions: { text: `Kontraksi uterus, masing-masing ${M.POS.gain} kali ganda sekuat yang sebelumnya dalam rajah.`, facts: s => [['now', `${f(M.contraction(M.posT(s)), 2)}`]] },
  oxytocin: { text: "Oksitosin, dibebaskan oleh pituitari posterior apabila serviks diregangkan. Ia menguatkan kontraksi, yang meregangkan serviks lebih lagi.", facts: s => [['level', f(M.oxy(M.posT(s)), 2)]] },
  g1: { text: `G1: sel membesar, membuat protein dan organel, dan menjalankan tugasnya. Kira-kira ${g1.h} j di sini. Pusat semak G1 di hujungnya menentukan sama ada sel membahagi.`, facts: () => [['DNA', '2C']] },
  s: { text: `S: setiap kromosom direplikasi, jadi DNA setiap sel berganda daripada 2C kepada 4C. Kira-kira ${sp.h} j di sini.`, facts: s => { const h = M.cycleH(s); return [["DNA sekarang", `${f(M.dnaC(h), 2)}C`]]; } },
  g2: { text: `G2: pertumbuhan lagi dan protein yang diperlukan untuk membahagi. Kira-kira ${g2.h} j. DNA kekal 4C.`, facts: () => [['DNA', '4C']] },
  m: { text: `M: mitosis membahagi nukleus, sitokinesis membahagi sitoplasma. Kira-kira ${mp.h} j, fasa yang paling singkat.`, facts: () => [['DNA', "4C, kemudian 2C dalam setiap sel anak"]] },
  g0: { text: "G0: keadaan tidak membahagi di luar kitar. Kebanyakan sel saraf dan otot matang berada di sini; sesetengah sel, seperti sel hati, kembali ke G1 apabila diisyaratkan.", facts: () => [] },
  hand: { text: "Satu sel mengikuti kitarannya.", facts: s => { const h = M.cycleH(s); return [['hour', f(h % M.CYCLE_H)], ['phase', P[M.phaseAt(h)].plain]]; } },
  dnaC: { text: "DNA setiap sel: 2C dalam G1, meningkat sepanjang S apabila DNA disalin, 4C dalam G2 dan mitosis, dan 2C dalam setiap sel anak.", facts: s => { const h = M.cycleH(s); return [['hour', f(h)], ['DNA', `${f(M.dnaC(h), 2)}C`]]; } },
  cellm: { text: "Membran plasma. Dalam sel haiwan, cincin filamen aktin mencubitnya ke dalam pada alur belahan sehingga ia terpisah menjadi dua sel.", facts: s => [['cells', `${M.counts(M.mitT(s)).cells}`]] },
  chromosomes: { text: "Dua pasang homolog: satu kromosom panjang dan satu pendek daripada setiap ibu bapa (merah, biru). Setiap satu ialah dua kromatid kembar sehingga anafasa.", facts: s => { const c = M.counts(M.mitT(s)); return [["kromosom dalam sel", `${c.chromosomes}`], ['chromatids', `${c.chromatids}`]]; } },
  spindle: { text: "Mikrotubul tumbuh daripada dua sentrosom. Ia melekat pada sentromer setiap kromosom dari kedua-dua belah, menyusun kromosom dalam satu barisan, kemudian memendek untuk menarik kromatid kembar berpisah.", facts: () => [] },
  envelope: { text: "Sampul nukleus pecah menjadi serpihan pada permulaan mitosis, supaya gelendong dapat sampai ke kromosom, dan terbentuk semula mengelilingi setiap set pada akhirnya.", facts: () => [] },
  plate: { text: "Plat metafasa: satah di tengah-tengah antara kutub tempat kromosom tersusun, satu kromatid kembar menghadap setiap kutub.", facts: () => [] },
  cyclin: { text: "Siklin dihasilkan secara stabil sepanjang interfasa dan dimusnahkan semasa mitosis, jadi parasnya naik dan turun sekali setiap kitar.", facts: s => { const h = M.regH(s); return [['hour', f(h % M.CYCLE_H)], ['cyclin', f(M.cyclin(h), 2)]]; } },
  cdk: { text: "Kinase bersandar siklin: parasnya kekal tetap, tetapi ia aktif hanya apabila terikat pada siklin.", facts: () => [['level', `${M.REG.cdk} (constant)`]] },
  mpf: { text: "MPF, kompleks siklin–CDK yang mencetuskan mitosis. Aktif hanya apabila siklin tinggi; ia memfosforilkan protein yang memeluwap kromosom dan memecahkan sampul nukleus.", facts: s => { const h = M.regH(s); return [['activity', f(M.mpf(h), 2)]]; } },
  checkpoints: { text: "Pusat semak pada hujung G1, hujung G2, dan dalam metafasa. Kitar diteruskan hanya apabila setiap satu dipenuhi.", facts: () => M.CHECKS.map(k => [k.name.replace(/<\/?sub>/g, ''), k.asks]) },
  tissue: { text: "Sel normal membentuk satu lapisan dan berhenti membahagi apabila menyentuh jirannya (perencatan bersandar ketumpatan).", facts: () => [] },
  clone: { text: "Sel dengan mutasi dalam kawalan kitarnya membahagi berulang kali, tidak mengendahkan jirannya, dan keturunannya menyusun menjadi tumor.", facts: s => [["sel dalam klon", `${M.cloneSize(M.cloneT(s))}`]] },
  apoptosis: { text: "Apoptosis: sel yang rosak mengecut dan pecah menjadi serpihan bermembran yang ditelan oleh sel jiran. Kandungannya tidak pernah tumpah.", facts: () => [] },
};
