// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every organization, person, log and dollar figure is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const usd = v => `$${v.toLocaleString('en-US')}`;
const R = M.RESP;
const cap = s => s[0].toUpperCase() + s.slice(1);
const pre = lines => `<pre class="code">${lines.join('\n')}</pre>`;
const logLines = M.DOORLOG.map(([t, b, s], i) => (M.FLAGGED.includes(i) ? `<span class="r">${t}  door SRV-1  badge ${b}  open ${s.toFixed(1)} s</span>` : `${t}  door SRV-1  badge ${b}  open ${s.toFixed(1)} s`));
const flagged = M.FLAGGED.map(i => M.DOORLOG[i]);
const [rHigh, rMod, rLow] = M.PRISK;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Mengamankan ruang", sub: "risiko, kawalan dan keselamatan fizikal",
    body: `
      <p class="lede">Penyerang yang boleh mencapai peranti boleh memintas banyak kawalan teknikal yang melindunginya. Mengamankan ruang fizikal ialah lapisan pertahanan pertama.</p>
      <p>Rajah ialah pejabat (hipotesis). Seorang pekerja menggesek kad melalui pintu dari lobi; penyerang masuk rapat di belakangnya sebelum pintu tertutup. Tiada sesiapa memerhati koridor, dan pintu bilik pelayan tiada kunci. Dalam ${M.ADV[M.ADV.length - 2][0]} saat penyerang berdiri di pelayan, tanpa meneka kata laluan atau melepasi tembok api.</p>
      <p>Untuk melihat kelemahan sesuatu ruang, berfikirlah seperti penyerang: apa yang bernilai di sini, siapa yang mahukannya, dan kelemahan mana yang membolehkan mereka mencapainya?</p>
      <p>Bab ini ialah Unit 2 AP Keselamatan Siber, Mengamankan Ruang. Mula-mula ia menggariskan idea yang digunakan seluruh kursus (2.1): siapa menyerang dan bagaimana, cara menilai dan mengurus risiko, dan cara memilih kawalan keselamatan. Kemudian ia menggunakannya pada bangunan: serangan dan kelemahan fizikal (2.2), melindungi ruang (2.3) dan mengesan pelanggaran fizikal (2.4). Peperiksaan ini dibahagikan mengikut kemahiran, bukan unit: menganalisis risiko, mengurangkan risiko dan mengesan serangan masing-masing 25–40% daripada bahagian aneka pilihan.</p>`,
    cam: { target: [ST.plan, 0, 0.4], az: -4, el: 58, dist: 54 }, lit: 'people', look: {}, scene: 'plan',
    fig: "Masuk ke pejabat dengan tailgating",
  },
  {
    kicker: '2.1', title: "Kejuruteraan sosial", sub: "tekanan, digunakan dengan sengaja",
    body: `
      <p class="lede">Jurutera sosial menggunakan taktik psikologi untuk memanipulasi sasaran supaya mengambil tindakan yang diingini: mendedahkan kata laluan, menahan pintu, menyambung pemacu.</p>
      <p>Mesej dalam rajah (hipotesis) menggunakan tujuh taktik, dinyalakan satu demi satu:</p>
      <ul>
        <li><b>Pretexting</b>: sebab yang boleh dipercayai untuk menghubungi sasaran (pemindahan peti mel).</li>
        <li><b>Kewibawaan</b>: menyamar sebagai seseorang yang berkuasa ke atas sasaran, atau menyampaikan arahan orang itu (ketua pegawai maklumat).</li>
        <li><b>Ugutan</b>: menyatakan akibat negatif jika tuntutan tidak dipenuhi (dikunci dan dilaporkan).</li>
        <li><b>Konsensus</b>: tekanan sosial, membuat sasaran percaya semua orang lain melakukannya.</li>
        <li><b>Kekurangan</b>: perasaan ketersediaan terhad (hanya 10 slot).</li>
        <li><b>Kebiasaan</b>: berpura-pura menjadi, atau mengenali, seseorang yang rapat dengan sasaran, untuk meminjam kepercayaan.</li>
        <li><b>Kesegeraan</b>: tarikh akhir yang memerlukan tindakan pantas untuk mengelak akibat negatif (3 petang hari ini).</li>
      </ul>
      <p>Taktik ini bekerjasama. Kesegeraan dan ugutan tidak meninggalkan masa untuk menyemak; kewibawaan dan kebiasaan membuat menyemak terasa biadab.</p>`,
    cam: { target: [ST.pressure + 1.2, 1.6, 0], az: -2, el: 8, dist: 34 }, lit: 'cue', look: {}, scene: 'pressure',
    fig: "Tujuh taktik dalam satu mesej",
  },
  {
    kicker: '2.1', title: "Penyerang", sub: "siapa menyerang, dan mengapa",
    body: `
      <p class="lede">Mengetahui siapa yang berkemungkinan menyerang, dan mengapa, memberitahu pembela apa yang akan mereka kejar dan sejauh mana mereka akan berusaha.</p>
      <p><b>Script kiddie</b> ialah penyerang berkemahiran rendah yang menggunakan alat yang dibangunkan orang lain tanpa memahami cara alat itu berfungsi. Mereka sering didorong oleh ketamakan atau keinginan untuk diiktiraf.</p>
      <p><b>Hacktivist</b> didorong oleh sebab sosial, politik atau peribadi. Mereka menjejaskan komputer dan rangkaian untuk menyokong tujuan mereka atau menghentikan bahaya yang dirasakan, percaya matlamat mereka mewajarkan kaedah haram mereka.</p>
      <p><b>Orang dalam</b> (insider) ialah ancaman yang unik kerana mereka sudah mempunyai bukti kelayakan dan akses yang sah kepada sistem dan data: dalam rajah orang dalam berdiri di dalam dinding. Mereka boleh direkrut oleh pihak ketiga berniat jahat dan boleh didorong oleh ketamakan atau dendam.</p>
      <p><b>Pengganas siber</b> didorong oleh politik atau kepercayaan dan berusaha mengganggu seluruh komuniti, wilayah atau negara, contohnya dengan menyerang grid kuasa, loji rawatan air atau infrastruktur awam lain. Mereka bertindak secara bebas atau untuk kerajaan atau organisasi jenayah.</p>
      <p><b>Organisasi jenayah transnasional</b> mencari keuntungan kewangan, terutamanya dengan menggunakan ransomware dan mencuri harta intelek (IP) korporat untuk dijual di pasaran haram.</p>`,
    cam: { target: [ST.foes + 0.4, 0.6, 0.6], az: -4, el: 30, dist: 44 }, lit: 'foes', look: {}, scene: 'foes',
    fig: "Lima jenis penyerang",
  },
  {
    kicker: '2.1', title: "Fasa sesuatu serangan", sub: "daripada meninjau hingga tidak meninggalkan jejak",
    body: `
      <p class="lede">Serangan siber bertujuan mengganggu, membahayakan, mencuri atau memusnahkan peranti, rangkaian atau data. Penyerang bekerja dalam fasa, walaupun tidak setiap serangan menggunakan kesemuanya.</p>
      ${tbl(['phase', "apa yang dilakukan penyerang"], M.PHASES.map(([p, d]) => [cap(p), d]))}
      <p>Dalam <b>peninjauan</b> (reconnaissance) penyerang mengumpul seberapa banyak maklumat tentang sasaran, selalunya risikan sumber terbuka (OSINT): halaman kakitangan, siaran media sosial, iklan kerja. Untuk <b>akses awal</b> mereka membina tapak pijak pada satu komputer, selalunya melalui kejuruteraan sosial atau bukti kelayakan yang terjejas atau lemah.</p>
      <p>Untuk mengekalkan akses itu tanpa perlu memperolehnya semula, mereka mewujudkan <b>kegigihan</b> (persistence), selalunya dengan perisian hasad seperti trojan akses jauh (RAT) atau rootkit yang menggunakan protokol perintah dan kawalan (C2) untuk menerima arahan dan menghantar balik output.</p>
      <p>Dalam <b>pergerakan sisi</b> mereka meningkatkan keistimewaan dengan mencapai komputer dan akaun yang mempunyai kebenaran lebih tinggi. Semasa <b>mengambil tindakan</b>, mereka mengumpul data sasaran dan mengeksfiltrasinya, mengganggu perkhidmatan atau memusnahkan data. Akhir sekali, ramai cuba <b>mengelak pengesanan</b> dengan membuang atau menyunting fail log dan memadam fail yang mereka tanam.</p>`,
    cam: { target: [ST.phases + 0.2, 0, -0.4], az: -4, el: 40, dist: 46 }, lit: 'intrusion', look: {}, scene: 'phases',
    fig: "Satu serangan, fasa demi fasa",
  },
  {
    kicker: '2.1', title: "Aset, ancaman dan kelemahan", sub: "apa yang membentuk risiko",
    body: `
      <p class="lede"><b>Risiko</b> berlaku apabila ancaman boleh mengeksploitasi kelemahan untuk menjejaskan aset.</p>
      <p><b>Aset</b> ialah apa-apa yang bernilai: ${M.ASSETS.slice(0, -1).join(', ')} dan ${M.ASSETS[M.ASSETS.length - 1]}. Di sini ia ialah pelayan yang menyimpan data pelanggan.</p>
      <p><b>Ancaman</b> ialah apa yang boleh menyebabkan bahaya: penyerang manusia, atau bencana alam. <b>Kelemahan</b> ialah kekurangan atau kecacatan yang boleh membolehkan aset dijejaskan: di sini, pintu tanpa kunci.</p>
      <p>Pada separuh pertama rajah, ketiga-tiganya sejajar: ancaman melalui pintu yang tidak berkunci dan sampai ke pelayan. Pada separuh kedua, kunci menghapuskan kelemahan, dan ancaman yang sama berhenti di pintu. Aset sama bernilai seperti sebelumnya, dan penyerang sama bertekad, tetapi jalan masuk ini tertutup.</p>
      <p>Jadi penilaian risiko bermula dengan menyenaraikan aset, ancaman kepada setiap satu, dan kelemahan khusus yang boleh digunakan ancaman terhadapnya.</p>`,
    cam: { target: [ST.triple + 0.2, 0.4, 0.2], az: -6, el: 42, dist: 28 }, lit: 'vuln', look: {}, scene: 'triple',
    fig: "Ancaman, kelemahan, aset",
  },
  {
    kicker: '2.1', title: "Kebarangkalian dan keterukan", sub: "dua faktor penilaian risiko",
    body: `
      <p class="lede">Penilaian risiko mempertimbangkan dua faktor: <b>kebarangkalian</b> serangan terhadap kelemahan tertentu, dan <b>keterukan</b> kerosakan yang dijangka jika ia berlaku.</p>
      <p>Kebarangkalian bergantung pada <b>nilai sasaran</b> (penyerang mengejar apa yang mereka anggap bernilai), <b>kemahiran yang diperlukan</b> (eksploitasi yang didokumenkan dengan baik memerlukan kemahiran kurang, jadi lebih ramai penyerang boleh melakukannya) dan <b>motivasi serta keupayaan penyerang yang berkemungkinan</b> (yang mahir dan bermotivasi boleh melakukan eksploitasi yang lebih kompleks).</p>
      <p>Keterukan sering diukur dengan <b>kos kewangan</b>, yang boleh termasuk kesan reputasi dan operasi.</p>
      <p>Penilaian <b>kualitatif</b> menarafkan setiap risiko dengan perkataan. Rajah meletakkan ${M.RISKS.length} risiko kepada klinik veterinar (hipotesis) pada grid kebarangkalian berbanding keterukan; kadar setiap sel menggabungkan kedua-duanya, dari ${M.RATINGS[0]} hingga ${M.RATINGS[M.RATINGS.length - 1]}:</p>
      ${tbl(['risk', 'likelihood', 'severity', 'rating'], M.RISKS.map(r => [`${r.n}. ${r.name}`, M.LIKE[r.l], M.SEV[r.s], r.rate]))}
      <p>Motif meningkatkan kebarangkalian walaupun tanpa keuntungan: hacktivist yang menentang dasar klinik tidak memperoleh apa-apa daripada mengubah wajah laman webnya, namun ia sasaran bernilai tinggi bagi mereka.</p>`,
    cam: { target: [ST.matrix + 0.6, 2.2, 0], az: -2, el: 10, dist: 34 }, lit: 'risks', look: { quant: 0 }, scene: 'matrix',
    fig: "Matriks risiko kualitatif",
  },
  {
    kicker: '2.1', title: "Menarafkan dan mendokumenkan risiko", sub: "kualitatif atau kuantitatif",
    body: `
      <p class="lede">Hasil penilaian risiko boleh <b>kualitatif</b> (rendah, sederhana, tinggi, teruk; atau “berkemungkinan, kesan tinggi”) atau <b>kuantitatif</b>: nombor pada skala seperti 1–10, atau kesan yang boleh dikira seperti kerugian dolar setahun.</p>
      <p>Rajah memberi ${M.RISKS.length} risiko yang sama kadar kuantitatif, anggaran kerugian setahun (hipotesis), sebagai ketinggian setiap lajur. Nombor memudahkan risiko dibandingkan dan disusun:</p>
      ${tbl(['risk', 'qualitative', 'quantitative'], M.RISKS_BY_LOSS.map(r => [`${r.n}. ${r.name}`, r.rate, `${usd(r.loss)} setahun`]))}
      <p>Dokumentasi penilaian risiko patut merangkumi:</p>
      <ul>
        <li>aset yang terdedah dan nilainya;</li>
        <li>huraian ancaman yang berkemungkinan kepada aset;</li>
        <li>butiran kelemahan khusus bagi aset khusus, dan bagaimana ia akan dieksploitasi;</li>
        <li>penjelasan keterukan kerosakan (kewangan, operasi, reputasi) jika aset dijejaskan, dan kebarangkalian kompromi itu;</li>
        <li>kadar akhir, kuantitatif atau kualitatif, bagi setiap risiko.</li>
      </ul>`,
    cam: { target: [ST.matrix + 0.6, 2.4, 0], az: -14, el: 22, dist: 36 }, lit: 'losses', look: { quant: 1 }, scene: 'matrix',
    fig: "Risiko yang sama, dalam dolar",
  },
  {
    kicker: '2.1', title: "Mengurus risiko", sub: "elak, pindah, kurangkan, terima",
    body: `
      <p class="lede">Setelah risiko dikenal pasti dan dinilai, organisasi mempunyai empat pilihan: <b>mengelak</b>, <b>memindahkan</b>, <b>mengurangkan</b> atau <b>menerimanya</b>.</p>
      <p>Rajah mengikuti satu risiko (hipotesis): komputer riba kakitangan yang menyimpan rekod pelanggan, anggaran kerugian ${usd(R.start)} setahun akibat kecurian.</p>
      <p><b>Pengelakan</b> menghentikan aktiviti yang menjana risiko. Kakitangan memerlukan komputer riba untuk bekerja, dan jika sesuatu aktiviti ialah bahagian kritikal misi organisasi, pengelakan tidak mungkin.</p>
      <p><b>Pemindahan</b> meletakkan beban pada entiti lain, seperti syarikat insurans, kerajaan atau pengguna. Polisi insurans menanggung ${usd(R.transfer)} daripadanya.</p>
      <p><b>Pengurangan</b> melaksanakan kawalan keselamatan untuk mengurangkan kebarangkalian atau kesan risiko. Penyulitan dan kunci kabel menghapuskan ${usd(R.mitigate)}.</p>
      <p>Apa yang tinggal, ${usd(R.start)} − ${usd(R.transfer)} − ${usd(R.mitigate)} = ${usd(R.residual)}, ialah <b>risiko baki</b>: tahap risiko yang sanggup <b>diterima</b> organisasi. Penerimaan mengakui bahawa keselamatan mutlak tidak boleh dicapai.</p>
      <p>Untuk menjimatkan wang dan masa kakitangan, organisasi mengutamakan kawalan yang kos efektif dan mudah dipasang serta diselenggara. Kawalan <b>kos efektif</b> kosnya lebih rendah untuk dipasang dan diselenggara berbanding kerugian yang dijangka daripada serangan: kawalan di sini berkos ${usd(R.control)} setahun dan menghapuskan ${usd(R.mitigate)} kerugian yang dijangka.</p>`,
    cam: { target: [ST.respond + 0.2, 1.4, 0], az: -4, el: 16, dist: 44 }, lit: 'riskcol', look: {}, scene: 'respond',
    fig: "Satu risiko, empat tindak balas",
  },
  {
    kicker: '2.1', title: "Segi tiga CIA", sub: "apa yang dilindungi oleh kawalan",
    body: `
      <p class="lede">Setiap kawalan keselamatan menangani sekurang-kurangnya satu daripada tiga prinsip: <b>kerahsiaan</b>, <b>integriti</b> dan <b>ketersediaan</b>.</p>
      ${tbl(['principle', "memastikan bahawa", "tanpanya"], M.CIA.map(([p, a, b]) => [cap(p), a, b]))}
      <p>Rajah mengambil satu rekod pelanggan dan memecahkan setiap prinsip secara bergilir. Kerahsiaan gagal apabila salinan keluar kepada seseorang yang tidak dibenarkan melihatnya. Integriti gagal apabila nilai diubah: baki tertera ${M.CIA_VAL[1]} sedangkan asalnya ${M.CIA_VAL[0]}, dan rekod tidak lagi boleh dipercayai. Ketersediaan gagal apabila rekod ada tetapi pengguna yang dibenarkan tidak dapat mencapainya.</p>
      <p>Menamakan prinsip yang terjejas membantu memilih kawalan: penyulitan melindungi kerahsiaan, semakan cincangan mengesan kehilangan integriti, dan bekalan kuasa sandaran melindungi ketersediaan.</p>`,
    cam: { target: [ST.cia, 0.8, 0.2], az: -4, el: 30, dist: 30 }, lit: 'cia', look: {}, scene: 'cia',
    fig: "Kerahsiaan, integriti, ketersediaan",
  },
  {
    kicker: '2.1', title: "Jenis dan fungsi kawalan", sub: "apa itu kawalan, dan apa yang dilakukannya",
    body: `
      <p class="lede">Kawalan keselamatan boleh dikelaskan mengikut <b>jenis</b>, iaitu apa ia, dan mengikut <b>fungsi</b>, iaitu apa yang dilakukannya.</p>
      <p>Mengikut jenis: kawalan <b>fizikal</b> menyediakan keselamatan dalam ruang fizikal (kunci, pagar, kamera, bolard, pengawal keselamatan); kawalan <b>teknikal</b> menyediakan keselamatan dalam ruang digital (tembok api, perisian anti-perisian hasad, penyulitan); kawalan <b>pengurusan</b> ialah peraturan, garis panduan, dasar dan prosedur yang menentukan keselamatan yang patut ada (dasar kata laluan, semakan akses berkala, pelan tindak balas insiden, IRP).</p>
      <p>Mengikut fungsi: kawalan <b>pencegahan</b> menangani kelemahan yang berpotensi untuk menghalang penyerang daripada menyerang (kunci, penyulitan); kawalan <b>pengesanan</b> membantu mengenal pasti serangan apabila ia berlaku (sistem pengesanan pencerobohan, IDS; kamera; sistem pengurusan maklumat dan peristiwa keselamatan, SIEM); kawalan <b>pembetulan</b> membaiki masalah dan membantu memulihkan sistem ke keadaan beroperasi (menampal kelemahan, membaiki pembaca kad yang rosak, sistem pencegahan pencerobohan, IPS).</p>
      <p>Setiap kawalan mempunyai jenis dan fungsi. Kamera ialah fizikal dan pengesanan; penyulitan ialah teknikal dan pencegahan. Rajah meletakkan satu contoh dalam setiap sel.</p>`,
    cam: { target: [ST.grid + 0.6, 1.8, 0], az: -2, el: 8, dist: 36 }, lit: 'ctl', look: {}, scene: 'grid',
    fig: "Kawalan mengikut jenis dan fungsi",
  },
  {
    kicker: '2.1', title: "Pertahanan berlapis", sub: "lapisan, supaya satu kegagalan bukan pengakhirannya",
    body: `
      <p class="lede">Strategi <b>pertahanan berlapis</b> (defense in depth) menggunakan pelbagai jenis kawalan keselamatan untuk melindungi data dan sistem sensitif.</p>
      <p>Lapisan boleh termasuk ${M.LAYERS.slice(0, -1).join(', ')} dan ${M.LAYERS[M.LAYERS.length - 1]}. Dalam rajah, data berada di tengah dan setiap cincin ialah satu lapisan.</p>
      <p>Penyerang melepasi ${M.STOP} pertama: lapisan manusia gagal apabila ${M.PASS[0]}; lapisan fizikal dilepasi sebaik sahaja mereka ${M.PASS[1]}; lapisan rangkaian dilepasi apabila penyerang ${M.PASS[2]}. Lapisan ${M.LAYERS[M.STOP]} (${M.STOPPED_BY}) menghentikan mereka, dan lapisan aplikasi serta data tidak pernah disentuh.</p>
      <p>Pelapisan perlu atas dua sebab. Ancaman berbeza masing-masing memerlukan kawalan yang paling sesuai untuk mengurangkannya: pengawal tidak berbuat apa-apa terhadap pancingan data, dan penapis spam tidak berbuat apa-apa terhadap tailgater. Dan apabila satu kawalan dipintas, kawalan lain mungkin masih menghalang akses atau mengehadkan kerosakan: strategi ini <b>berdaya tahan</b>.</p>`,
    cam: { target: [ST.rings, 0, 0.6], az: -4, el: 46, dist: 36 }, lit: 'rings', look: {}, scene: 'rings',
    fig: "Enam lapisan di sekeliling data",
  },
  {
    kicker: '2.2', title: "Piggybacking dan tailgating", sub: "melalui pintu yang dibuka orang lain",
    body: `
      <p class="lede">Penyerang sering menggunakan kejuruteraan sosial dalam serangan fizikal. Dua serangan membawa mereka melalui pintu yang dibuka oleh orang yang dibenarkan.</p>
      <p><b>Tailgating</b> ialah memperoleh akses tanpa kebenaran ke kawasan terhad dengan mengekori rapat individu yang dibenarkan <b>tanpa kesedaran atau pengetahuan individu itu</b>. Pada separuh pertama rajah, pekerja menggesek kad masuk dan tidak menoleh ke belakang.</p>
      <p><b>Piggybacking</b> menggunakan kejuruteraan sosial untuk memanipulasi individu yang dibenarkan supaya <b>memberi</b> akses. Pada separuh kedua, penyerang membawa kotak besar, dan pekerja menahan pintu untuknya.</p>
      <p>Taktik piggybacking biasa: membawa sesuatu yang besar supaya orang yang dibenarkan menahan pintu terbuka, berpura-pura menjadi orang yang dibenarkan yang terlupa token aksesnya, atau berpura-pura menjadi pekerja penyelenggaraan yang perlu masuk ke kawasan untuk pemeriksaan atau pembaikan.</p>
      <p>Perbezaannya ialah pengetahuan orang yang dibenarkan: tidak sedar ialah tailgating; dipujuk ialah piggybacking.</p>`,
    cam: { target: [ST.door - 1.8, 0.6, 0], az: -8, el: 34, dist: 30 }, lit: 'pawns', look: {}, scene: 'door',
    fig: "Tailgating, kemudian piggybacking",
  },
  {
    kicker: '2.2', title: "Shoulder surfing, dumpster diving, pengklonan kad", sub: "mencuri apa yang ditinggalkan dalam pandangan",
    body: `
      <p class="lede">Tiga lagi serangan fizikal mengumpul apa yang sasaran biarkan terdedah.</p>
      <p><b>Shoulder surfing</b>: penyerang memerhati ketika pengguna mengakses maklumat sensitif supaya dapat menggunakannya kemudian. Kadangkala mereka menggunakan kamera untuk merakam sasaran bagi dianalisis kemudian. Dalam rajah, penyerang membaca PIN yang ditaip di meja.</p>
      <p><b>Dumpster diving</b>: penyerang menggeledah sampah fizikal sasaran untuk maklumat yang boleh membantu mencapai matlamat: kata laluan pada nota melekit, carta organisasi, invois vendor untuk pretext.</p>
      <p><b>Pengklonan kad</b>: penyerang membuat salinan kad akses pengguna yang dibenarkan, supaya mereka boleh mencapai setiap sumber yang dibenarkan kepada pengguna itu. Salinan membawa nombor kad yang sama, ${M.BADGE_ID}, jadi pintu tidak dapat membezakan salinan daripada yang asal.</p>`,
    cam: { target: [ST.snoop, 0.6, 0.6], az: -4, el: 26, dist: 38 }, lit: 'surf', look: {}, scene: 'snoop',
    fig: "Tiga cara mencuri apa yang kelihatan",
  },
  {
    kicker: '2.2', title: "Kelemahan fizikal", sub: "kehilangan, kerosakan, gangguan, kemusnahan",
    body: `
      <p class="lede"><b>Ancaman</b> termasuk penyerang manusia yang berusaha menyebabkan bahaya atau gangguan, dan bencana alam. <b>Kelemahan</b> ialah kekurangan atau kecacatan yang boleh membolehkan aset dijejaskan.</p>
      <p>Kompromi biasa: akses tanpa kebenaran kepada data sensitif atau ruang fizikal terhad; gangguan perkhidmatan; kecurian atau pemusnahan sumber digital atau fizikal; dan pengubahsuaian data tanpa kebenaran.</p>
      <p><b>Port.</b> Dengan akses fizikal kepada peranti dan portnya, penyerang boleh menyambung keylogger atau pemacu luaran yang mengandungi perisian hasad, yang boleh mengumpul data daripada pengguna atau memberi mereka kawalan peranti. Mereka juga boleh memusnahkan peranti secara fizikal, menjadikannya, datanya dan perkhidmatannya tidak tersedia.</p>
      <p><b>Kuasa.</b> Apabila penyerang mengganggu kuasa kepada peranti, peranti dan perkhidmatannya menjadi tidak tersedia. Mereka mungkin merosakkan fius atau pemutus litar dalam kotak elektrik, mencabut atau memotong pendawaian, atau merosakkan pencawang dan transformer.</p>
      <p><b>Bencana.</b> Bencana alam boleh merosakkan atau memusnahkan komputer dan data serta mengganggu perkhidmatan digital yang disediakan komputer.</p>
      <p>Dan penyerang yang sampai ke kawasan dengan maklumat sensitif boleh sahaja mencuri atau menyalinnya.</p>`,
    cam: { target: [ST.ports - 0.9, 0.8, 0.4], az: -6, el: 26, dist: 36 }, lit: 'workstation', look: {}, scene: 'ports',
    fig: "Satu port, satu pemutus litar, satu banjir",
  },
  {
    kicker: '2.2', title: "Menilai risiko fizikal", sub: "tinggi, sederhana dan rendah",
    body: `
      <p class="lede">Akses fizikal kepada peranti boleh membolehkan penyerang memintas banyak kawalan teknikal dan lapisan keselamatan. Jadi kelemahan fizikal dinilai dan didokumenkan seperti mana-mana risiko lain.</p>
      <p>Risiko <b>tinggi</b> timbul apabila maklumat atau sistem sensitif terdedah dalam ruang fizikal tanpa akses yang cukup terhad dan terkawal. Di pejabat: ${rHigh[2]}.</p>
      <p>Risiko <b>sederhana</b> timbul apabila bahagian organisasi yang tidak kritikal atau tidak sensitif dibiarkan tidak terlindung dengan cara yang boleh memberi penyerang tapak pijak untuk akses awal kepada sumber lain. Di pejabat: ${rMod[2]}.</p>
      <p>Risiko <b>rendah</b> timbul apabila aset yang terdedah bernilai rendah dan kelemahan itu tidak mungkin dieksploitasi. Di pejabat: ${rLow[2]}.</p>
      <p>Komputer penyambut tetamu tidak menyimpan apa-apa yang penting, tetapi ia ialah jalan masuk: apa yang menjadikannya sederhana ialah apa yang disambungkannya.</p>`,
    cam: { target: [ST.plan, 0, 0.4], az: -4, el: 64, dist: 54 }, lit: 'riskzones', look: { risk: 1 }, scene: 'planrisk',
    fig: "Risiko fizikal di pejabat",
  },
  {
    kicker: '2.3', title: "Kawalan pengurusan", sub: "latihan dan dasar stesen kerja",
    body: `
      <p class="lede">Banyak perlindungan fizikal bersifat pengurusan: peraturan yang diikuti orang. Dua yang paling penting.</p>
      <p><b>Latihan kesedaran keselamatan</b> mengajar pekerja bagaimana mereka menyumbang kepada keselamatan: mengesan percubaan kejuruteraan sosial seperti pancingan data, tidak menggesek kad untuk orang lain masuk ke kawasan terhad, dan mencegah kecurian peranti.</p>
      <p><b>Dasar keselamatan stesen kerja</b> menggariskan langkah yang melindungi tempat kerja fizikal. Ia mungkin berperingkat, berdasarkan jenis data yang dikendalikan pada stesen kerja. Dalam rajah, meja melanggar setiap peraturan, kemudian dasar dikenakan satu peraturan pada satu masa:</p>
      <ul>${M.POLICY.map(([r]) => `<li>${cap(r)}${r.startsWith('clear') ? " (kadangkala dipanggil dasar meja bersih)" : r.startsWith('a privacy') ? ", atau penghalang fizikal lain, supaya orang lain tidak dapat melihat skrin" : r.startsWith('lock') ? " apabila tidak dijaga, untuk mencegah akses tanpa kebenaran" : ''}.</li>`).join('')}</ul>`,
    cam: { target: [ST.desk + 0.2, 1.2, 0.4], az: -8, el: 22, dist: 22 }, lit: 'policy', look: {}, scene: 'desk',
    fig: "Stesen kerja, sebelum dan selepas dasar",
  },
  {
    kicker: '2.3', title: "Kawalan fizikal", sub: "menghalang, mencegah, dan membenarkan masuk seorang demi seorang",
    body: `
      <p class="lede">Untuk memilih kawalan, pembela mempertimbangkan bagaimana penyerang boleh menggunakan kelemahan untuk menyerang, dan bagaimana mencegah, mengesan atau membetulkan serangan itu.</p>
      <p><b>Pagar, get dan bolard</b> di sekeliling bangunan menghalang penyerang daripada cuba mengaksesnya secara fizikal. <b>Kunci</b> pada pintu, kabinet pelayan dan komputer menghalang peranti diakses atau dicuri. <b>Pembaca kad</b> merekod kad mana digunakan pada pintu masuk mana dan bila, serta menafikan kad tanpa kebenaran.</p>
      <p><b>Vestibul kawalan akses</b> (dua pintu, hanya satu terbuka pada satu masa) dan <b>pintu pusing</b> menghalang orang yang dibenarkan daripada dengan sengaja atau tidak sengaja membenarkan orang tanpa kebenaran masuk. Dalam rajah, dua orang melangkah masuk dengan satu kad; pintu dalam tidak akan terbuka dengan dua orang di dalam, dan penyerang terpaksa keluar.</p>
      <p>Organisasi boleh <b>melumpuhkan port USB</b> supaya pemacu luaran tidak dapat memuatkan perisian hasad. <b>Bekalan kuasa tanpa gangguan</b> (UPS) memberi peranti kuasa sandaran semasa gangguan bekalan; <b>penjana</b> membekalkan kuasa kepada bangunan atau set peranti kritikal.</p>
      <p>Pengurangan diutamakan mengikut <b>keterukan</b> risiko dan <b>kos</b> pengurangan (angka hipotesis):</p>
      ${tbl(['risk', 'severity', 'mitigation', 'cost'], M.MITIGATIONS.map(m => [m.risk, M.SEV_WORD[m.sev], m.fix, m.cost ? usd(m.cost) : 'none']))}`,
    cam: { target: [ST.site - 1.6, 0.4, 0.4], az: -6, el: 46, dist: 36 }, lit: 'vestibule', look: {}, scene: 'site',
    fig: "Vestibul membenarkan masuk seorang demi seorang",
  },
  {
    kicker: '2.4', title: "Mengesan serangan fizikal", sub: "kamera, penderia, pengawal dan orang",
    body: `
      <p class="lede">Kawalan pengesanan hanya berfungsi jika diletakkan dengan baik.</p>
      <p><b>Kamera</b> menangkap rekod visual aktiviti penyerang; suapan patut dirakam dan dipantau, dan rakaman membantu siasatan selepas insiden. Letakkannya untuk liputan dan sudut, di luar jangkauan penyerang, di tempat ia akan menangkap sesuatu yang berguna. Titik masuk dan keluar sering diawasi: di sini pintu masuk, pintu belakang dan bilik pelayan.</p>
      <p><b>Penderia gerakan</b> memberi amaran kepada keselamatan tentang pergerakan. Letakkannya di tempat lalu lintas tidak dijangka, seperti bilik pelayan, atau tempat bahan sensitif disimpan dan hanya sedikit orang mempunyai akses. Di kawasan sibuk, ia menimbulkan begitu banyak penggera palsu sehingga penggera sebenar kurang diambil serius. Ia paling baik <b>dipasangkan dengan kamera</b>: apabila penderia bilik pelayan berbunyi, kamera bilik pelayan mengesahkan pelanggaran.</p>
      <p><b>Pengawal keselamatan</b> memantau kawasan dan bertindak balas. Pengawal <b>pegun</b> memberi perlindungan berterusan kepada kawasan, pintu masuk atau barang bernilai tinggi, dan paling berkesan di tempat trafik menumpu (pintu pagar, pintu masuk utama dan lobi, pintu masuk ke kawasan yang lebih selamat). Pengawal <b>peronda</b> lebih sukar dirancang untuk dielak, mewujudkan tekanan masa, dan sesuai untuk perimeter dan kawasan luar.</p>
      <p><b>Pekerja</b> yang bekerja dalam sesuatu ruang sering yang pertama menyedari seseorang yang bukan sepatutnya di situ, dan boleh memberi amaran kepada keselamatan.</p>`,
    cam: { target: [ST.plan + 0.8, 0, 0.4], az: -4, el: 60, dist: 60 }, lit: 'motion', look: { detect: 1 }, scene: 'plandetect',
    fig: "Kamera, penderia gerakan, dua pengawal",
  },
  {
    kicker: '2.4', title: "Pengesanan dalam log", sub: "pintu terbuka terlalu lama",
    body: `
      <p class="lede">Apabila pekerja mesti menggesek kad untuk membuka kunci pintu terhad, penderia boleh merekod berapa lama pintu kekal terbuka. Pintu yang terbuka lebih lama daripada biasa ialah tanda piggybacking atau tailgating.</p>
      <p>Log pintu bilik pelayan untuk satu hari (hipotesis):</p>
      ${pre(logLines)}
      <p>Satu bukaan biasa berlangsung kira-kira ${M.NORMAL_OPEN.toFixed(1)} s (median). ${flagged.length === 2 ? "Dua" : flagged.length} bukaan, pada ${flagged.map(r => r[0]).join(' and ')}, berlangsung ${flagged.map(r => `${r[2].toFixed(1)} s`).join(' and ')}, melebihi had ${M.OPEN_LIMIT} s yang ditetapkan untuk semakan, dan kedua-duanya menggunakan kad ${flagged[0][1]}: satu kad, tetapi masa untuk lebih daripada seorang.</p>
      <p>Kemudian pembela beralih kepada kamera. Rakaman langsung dan tersimpan menjejak laluan dan tindakan penyerang setelah pelanggaran dikesan, dan kamera yang dipasangkan dengan perisian pengecaman wajah boleh menaikkan amaran apabila individu tanpa kebenaran memasuki kawasan terkawal.</p>`,
    cam: { target: [ST.doorlog + 0.4, 2.2, 0], az: -2, el: 6, dist: 32 }, lit: 'logbars', look: {}, scene: 'doorlog',
    fig: "Masa pintu terbuka daripada log kad akses",
  },
];

const at = (s, k) => M.T(s, k);
const where = t => M.inServerRoom(M.kf(M.ADV, t)) ? "bilik pelayan" : "dalam perjalanan";
export const PLATES = {
  office: { text: "Pejabat (hipotesis): lobi, pejabat terbuka di belakang pintu kad akses, koridor, bilik rekod dan bilik pelayan.", facts: () => [['rooms', M.ROOMS.length], ['desks', M.DESKS.length]] },
  serverroom: { text: "Aset: pelayan yang menyimpan data pelanggan. Pintunya tiada kunci, dan koridor di luar tidak diawasi.", facts: () => [['racks', M.RACKS.length], ["kunci pintu", 'none']] },
  badgedoor: { text: "Pintu kad akses: satu kad membukanya, tetapi ia tidak dapat melihat berapa ramai orang yang melaluinya.", facts: s => [['door', M.kf(M.D1_OPEN, at(s, 'plan'))[0] > 0.05 ? 'open' : 'shut']] },
  people: { text: "Seorang pekerja (biru) dan penyerang (merah) yang mengekori rapat, tanpa disedari.", facts: s => [['now', M.planPhase(at(s, 'plan'))]] },
  riskzones: { text: "Tiga peringkat risiko fizikal CED, diletakkan di pejabat ini.", facts: () => M.PRISK.map(([lvl, room]) => [room, lvl]) },
  cameras: { text: "Kamera di titik masuk dan keluar serta di bilik pelayan, masing-masing dengan medan pandangannya di lantai.", facts: s => { const t = at(s, 'plandetect'), p = M.kf(M.ADV, t); return M.CAMS.map(c => [c[0], M.inCam(c, p) ? "nampak penyerang" : '—']); } },
  motion: { text: "Penderia gerakan di tempat tiada sesiapa patut bergerak: bilik pelayan. Ia dipasangkan dengan kamera bilik itu untuk mengesahkan penggera.", facts: s => { const t = at(s, 'plandetect'); return [['sensor', t >= M.T_MOTION && t < M.PLAN_FADE[1] ? "gerakan dikesan" : 'quiet'], ['camera', t >= M.T_VERIFY && t < M.PLAN_FADE[1] ? "pelanggaran disahkan" : '—']]; } },
  guards: { text: "Pengawal pegun di tempat trafik menumpu, dan pengawal peronda di perimeter.", facts: () => [['stationary', 'lobby'], ['patrolling', "di luar, satu pusingan setiap gelung"]] },
  message: { text: "Mesej (hipotesis) yang dibina daripada taktik kejuruteraan sosial.", facts: () => [['tactics', M.CUES.length]] },
  cue: { text: "Taktik pada baris yang menyala.", facts: s => { const p = M.pressureAt(at(s, 'pressure')), c = M.PRESSURE[p.line]; return [['tactic', c[0]], ['how', c[2]]]; } },
  org: { text: "Organisasi: semua yang berada di dalam dindingnya hanya dicapai dengan bukti kelayakan.", facts: () => [['inside', "orang dalam"]] },
  foes: { text: "Lima jenis penyerang, masing-masing dengan motif tipikal.", facts: s => { const f = M.FOES[M.foesAt(at(s, 'foes')).k]; return [['type', f[0]], ['motive', f[1]], ['note', f[2]]]; } },
  netp: { text: "Rangkaian kecil (hipotesis): dua stesen kerja, pelayan pentadbir, pelayan data dan pelayan log di belakang penghala.", facts: () => [['devices', Object.keys(M.NETP.at).length - 1]] },
  intrusion: { text: "Kemajuan penyerang, satu fasa pada satu masa.", facts: s => { const p = M.phasesAt(at(s, 'phases')); return [['phase', `${p.k + 1} daripada ${M.PHASES.length}: ${M.PHASES[p.k][0]}`], ['doing', M.PHASES[p.k][1]]]; } },
  logs: { text: "Rekod pelayan log tentang apa yang berlaku, sehingga penyerang menyuntingnya.", facts: () => [['entries', M.LOGS.length]] },
  asset: { text: "Aset: pelayan yang menyimpan data pelanggan.", facts: () => [['asset', 'data']] },
  vuln: { text: "Kelemahan: pintu tanpa kunci. Dengan kunci, jalan masuk ini tertutup.", facts: s => [['door', M.tripleAt(at(s, 'triple')).open ? "tiada kunci" : 'locked']] },
  threat: { text: "Ancaman: penyerang yang mahukan data itu.", facts: s => [["sampai ke aset", M.tripleAt(at(s, 'triple')).hit ? "ya: risiko menjadi nyata" : 'no']] },
  lock: { text: "Kunci: kawalan fizikal pencegahan yang menghapuskan kelemahan.", facts: () => [['type', 'physical'], ['function', 'preventative']] },
  matrix: { text: "Kebarangkalian melintang, keterukan menegak. Kadar kualitatif setiap sel menggabungkan kedua-duanya.", facts: () => [['scale', M.RATINGS.join(', ')]] },
  risks: { text: "Risiko kepada klinik veterinar (hipotesis), masing-masing diletakkan mengikut kebarangkalian dan keterukannya.", facts: s => { const r = M.RISKS[M.matrixAt(at(s, 'matrix')).lit]; return [['risk', `${r.n}. ${r.name}`], ['likelihood', M.LIKE[r.l]], ['severity', M.SEV[r.s]], ['rating', r.rate]]; } },
  losses: { text: "Kadar kuantitatif: anggaran kerugian setahun bagi setiap risiko (hipotesis), sebagai ketinggian lajurnya.", facts: () => M.RISKS_BY_LOSS.map(r => [`${r.n}. ${r.name}`, `${usd(r.loss)}`]) },
  stations: { text: "Empat cara mengurus risiko, mengikut susunan baki dicapai.", facts: () => [['options', M.RESPONSES.join(', ')]] },
  riskcol: { text: `Risiko: anggaran ${usd(R.start)} setahun (hipotesis). Ketinggiannya ialah apa yang tinggal daripadanya.`, facts: s => { const r = M.respondAt(at(s, 'respond')); return [['at', M.RESPONSES[r.station]], ["risiko tinggal", `${usd(Math.round(r.left / 1000) * 1000)} setahun`]]; } },
  insurer: { text: "Pemindahan: syarikat insurans menanggung sebahagian beban.", facts: () => [['transferred', usd(R.transfer)]] },
  control: { text: "Pengurangan: penyulitan dan kunci kabel.", facts: () => [['removes', usd(R.mitigate)], ['costs', `${usd(R.control)} setahun`], ["kos efektif", M.COST_EFFECTIVE ? 'yes' : 'no']] },
  record: { text: "Rekod pelanggan (hipotesis).", facts: () => [['balance', M.CIA_VAL[0]]] },
  cia: { text: "Kerahsiaan, integriti dan ketersediaan, dipecahkan satu demi satu.", facts: s => { const c = M.CIA[M.ciaAt(at(s, 'cia')).k]; return [['principle', c[0]], ['ensures', c[1]], ["tanpanya", c[2]]]; } },
  ctlgrid: { text: "Tiga jenis kawalan di sisi, tiga fungsi melintang.", facts: () => [['types', M.TYPES.join(', ')], ['functions', M.FUNCS.join(', ')]] },
  ctl: { text: "Satu contoh bagi setiap jenis dan fungsi.", facts: s => { const c = M.CONTROLS[M.gridAt(at(s, 'grid')).k]; return [['control', c[2]], ['type', M.TYPES[c[0]]], ['function', M.FUNCS[c[1]]]]; } },
  rings: { text: "Enam lapisan pertahanan di sekeliling data.", facts: () => M.LAYERS.map((l, i) => [`${i + 1}`, l]) },
  intruder: { text: "Penyerang, bergerak ke dalam.", facts: s => { const r = M.ringsAt(at(s, 'rings')); return [["lapisan dilepasi", `${Math.min(r.crossed, M.STOP)} of ${M.LAYERS.length}`], ["dihentikan oleh", r.halted ? `lapisan ${M.LAYERS[M.STOP]}` : '—']]; } },
  door1: { text: "Pintu kad akses ke kawasan terhad, dengan pembaca kadnya.", facts: s => [['door', M.doorAt(at(s, 'door')).door > 0.05 ? 'open' : 'shut']] },
  pawns: { text: "Pekerja (biru) dan penyerang (merah).", facts: s => { const d = M.doorAt(at(s, 'door')); return [['attack', d.piggy ? 'piggybacking' : 'tailgating'], ['employee', d.piggy ? "menahan pintu: dipujuk" : 'unaware']]; } },
  surf: { text: "Shoulder surfing: membaca apa yang ditaip atau dilihat pengguna.", facts: () => [["apa yang dilihat", `PIN ${M.PIN}`]] },
  dumpster: { text: "Dumpster diving: sampah masih menyimpan maklumat.", facts: () => [['found', "kata laluan pada nota melekit"]] },
  clone: { text: "Pengklonan kad: nombor kad dibaca dan ditulis pada kad kosong.", facts: () => [["nombor kad", M.BADGE_ID], ["salinan membuka", "semua yang dibuka oleh yang asal"]] },
  workstation: { text: "Stesen kerja dengan port USB terdedah.", facts: s => [["disambung", M.portsAt(at(s, 'ports')).k === 0 ? "pemacu USB dengan perisian hasad" : '—']] },
  power: { text: "Kotak elektrik yang membekalkan pelayan.", facts: s => { const p = M.portsAt(at(s, 'ports')); return [['server', p.k === 1 && p.on > 0.5 ? "tidak tersedia: tiada kuasa" : 'running']]; } },
  flood: { text: "Bencana alam: air sampai ke peralatan.", facts: () => [['threat', "bencana alam"]] },
  desk: { text: "Meja di pejabat terbuka.", facts: () => [['rules', M.POLICY.length]] },
  policy: { text: "Dasar keselamatan stesen kerja, dikenakan peraturan demi peraturan.", facts: s => { const d = M.deskAt(at(s, 'desk')); return M.POLICY.map(([r], i) => [r, d.fix[i] > 0.5 ? 'done' : "belum"]); } },
  perimeter: { text: "Pagar, get dan bolard: kawalan fizikal yang menghalang.", facts: () => [['function', "menghalang, mencegah"]] },
  vestibule: { text: "Vestibul kawalan akses: pintu dalam hanya terbuka apabila pintu luar tertutup dan seorang berada di dalam.", facts: s => { const v = M.vestAt(at(s, 'site')); return [['inside', v.two ? "dua orang: pintu dalam kekal berkunci" : "seorang atau tiada"]]; } },
  vestpeople: { text: "Pekerja (biru) dan penyerang (merah) cuba mengekori dengan kad yang sama.", facts: () => [['badges', 1]] },
  logbars: { text: "Berapa lama pintu bilik pelayan terbuka pada setiap penggunaan kad (hipotesis). Merah: melebihi had semakan.", facts: () => [['openings', M.DOORLOG.length], ['flagged', M.FLAGGED.length], ['median', `${M.NORMAL_OPEN.toFixed(1)} s`]] },
  limit: { text: `Had semakan: ${M.OPEN_LIMIT} s.`, facts: () => [['limit', `${M.OPEN_LIMIT} s`]] },
};
