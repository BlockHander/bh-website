// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js. Kestrel Bottles and every other business, town, survey and score here are
// hypothetical, made up to teach with.
import * as M from './model.js';
import { ST } from './world.js';

const $ = M.usd, pc = v => `${Math.round(100 * v)}%`, sgn = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const K = M.CO;
const scoreTable = tbl(['factor', M.TOWNS[0], M.TOWNS[1]], [...M.SCORES.map(r => [r.f, `${sgn(r.a)} (${r.why[0]})`, `${sgn(r.b)} (${r.why[1]})`]), ["<b>jumlah</b>", `<b>${sgn(M.TOTAL[0])}</b>`, `<b>${sgn(M.TOTAL[1])}</b>`]]);
const orgTable = tbl(['', 'revenue', 'costs', "keuntungan atau lebihan"], M.ORGS.map((o, i) => [`<b>${o.k}</b>`, $(o.rev), $(o.cost), $(M.PROFIT[i])]));
const ethicsTable = tbl(['stakeholder', ...M.OPTIONS.map((o, i) => (i ? "jual secara senyap" : 'recall'))], [...M.STAKE.map((k, i) => [`${k.k} (${k.in ? 'internal' : 'external'})`, ...M.OPTIONS.map(o => sgn(o.v[i]))]), ["<b>jumlah</b>", ...M.NET.map(v => `<b>${sgn(v)}</b>`)]]);
const formTable = tbl(['', "siapa yang memutuskan", "pemilik bertanggungan peribadi?", "akses kepada pembiayaan"], M.FORMS.map(f => [`<b>${f.k}</b>`, f.control, f.shield ? 'no' : 'yes', f.funding >= 5 ? 'greatest' : 'limited']));
const supplierTable = tbl(['', "harga setiap penutup", "kadar kecacatan", "masa pesanan", "risiko utama"], M.SUPPLIERS.map(s => [`<b>${s.k}</b>`, $(s.cost), `${s.defect}%`, `${s.lead} days`, s.risk]));
const makeTable = tbl(['', "botol sehari", "sebulan", "kos sebotol"], M.MAKE.map(m => [`<b>${m.k}</b>`, m.per.toLocaleString('en-US'), (m.per * M.DAYS).toLocaleString('en-US'), $(m.cost)]));
const SB = M.SCALE.before, SA = M.SCALE.after;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Perniagaan, persaingan dan idea baharu", sub: "daripada masalah kepada perusahaan",
    body: `
      <p class="lede">Setiap perniagaan, daripada kedai kejiranan hingga syarikat global, bermula sebagai idea dan hanya bertahan dengan menjual produk yang menyelesaikan masalah pelanggan, memenuhi keperluan mereka atau memuaskan kehendak mereka.</p>
      <p>Bab ini mengikuti jalan itu: apa itu perniagaan dan bagaimana ia mencipta nilai; bagaimana pasaran berfungsi dan bagaimana perniagaan bersaing di dalamnya; daya luaran yang menjadikan pasaran menarik atau berisiko; dari mana idea baharu datang dan bagaimana ia diuji; visi, matlamat dan etika yang membimbing keputusan; bagaimana perniagaan diorganisasikan; dan bagaimana ia membuat dan menghantar produknya.</p>
      <p><b>Business Canvas Project</b> dalam kursus ini, yang dibina sepanjang Unit 1–4, meminta anda membangunkan idea produk anda sendiri merentas enam komponen: ${M.CANVAS.slice(0, -1).join(', ').toLowerCase()} dan ${M.CANVAS.at(-1).toLowerCase()}. Rajah menjatuhkan tujuh hasil kerja Unit 1 ke atas kanvas, satu demi satu. Pada hari peperiksaan, soalan respons bebas pertama meminta anda mempromosikan produk itu dan mempertahankannya dengan bukti anda sendiri.</p>
      <p>Satu contoh yang berterusan merentasi bab ini: <b>${K}</b>, sebuah syarikat permulaan hipotetikal yang membuat botol air berpenebat yang kalis bocor untuk pelajar.</p>`,
    cam: { target: [ST.canvas, 0, 0.8], az: 0, el: 58, dist: 60 }, lit: 'cards', look: {}, scene: 'canvas',
    fig: "Business Canvas, Unit 1",
  },
  {
    kicker: '1.1', title: "Apakah perniagaan?", sub: "pelanggan, pengguna dan kesesuaian masalah-penyelesaian",
    body: `
      <p class="lede"><b>Perniagaan</b> ialah organisasi yang mengeluarkan dan mengedarkan <b>produk</b>: barangan, perkhidmatan, atau kedua-duanya. Ia boleh berada dalam apa-apa saiz, diukur melalui liputan geografinya, bilangan pekerjanya atau hasilnya, dan ia boleh melayani pelanggan secara bersemuka atau maya.</p>
      <p><b>Pelanggan</b> ialah individu atau perniagaan yang membeli barangan atau perkhidmatan. <b>Pengguna</b> ialah individu yang menggunakannya, sama ada dia yang membelinya atau tidak. Dalam rajah, ${M.BUYER.customer} membeli sebotol ${K} dan ${M.BUYER.consumer} membawanya ke sekolah: ibu bapa itu pelanggan, anak itu pengguna.</p>
      <p>Perniagaan mencari masalah, keperluan dan kehendak pelanggan, yang dipanggil <b>peluang pasaran</b>, dan membangunkan barangan dan perkhidmatan untuk menanganinya. Produk yang menjawab peluang itu mencapai <b>kesesuaian masalah-penyelesaian</b>.</p>
      <p>Tiada perniagaan yang dapat memuaskan setiap bakal pelanggan. Ia mesti memilih masalah, keperluan dan kehendak mana yang hendak diberi tumpuan, dan pelanggan mana yang hendak dilayani. ${K} menimbang tiga kumpulan:</p>
      <ul>${M.GROUPS.map(g => `<li><b>${g.k}</b>: ${g.need}${g.served ? " (kumpulan yang dipilihnya)" : ''};</li>`).join('')}</ul>
      <p>Ia memilih yang pertama, yang masalahnya diselesaikan oleh penutup kalis bocornya, dan menyerahkan yang lain kepada pesaing.</p>`,
    cam: { target: [ST.fit - 0.4, 1.2, 0.6], az: 0, el: 20, dist: 82 }, lit: 'target', look: {}, scene: 'fit',
    fig: "Memilih siapa yang hendak dilayani",
  },
  {
    kicker: '1.1', title: "Penciptaan nilai dan penawanan nilai", sub: "nilai, harga dan kos",
    body: `
      <p class="lede"><b>Nilai</b> ialah nilai atau manfaat sesuatu produk kepada pelanggannya. Mencipta dan menawannya adalah dua perkara yang berbeza.</p>
      <p><b>Penciptaan nilai</b> berlaku apabila perniagaan menyediakan produk yang menjawab masalah, keperluan dan kehendak pelanggan. Seorang pelajar yang bukunya kekal kering mendapat sesuatu yang berbaloi dibayar.</p>
      <p><b>Penawanan nilai</b> berlaku apabila perniagaan dapat mengenakan harga yang lebih tinggi kepada pelanggan untuk produk itu berbanding kos mengeluarkannya. Rajah menyusun sebotol ${K} (angka hipotetikal):</p>
      <ul>
        <li>kos pengeluarannya ${$(M.VAL.cost)} (kelabu);</li>
        <li>ia dijual pada harga ${$(M.VAL.price)}, jadi perniagaan menawan ${$(M.VAL.price)} − ${$(M.VAL.cost)} = <b>${$(M.CAPTURE)}</b> sebotol (merah);</li>
        <li>pelanggan biasa menilainya berbaloi ${$(M.VAL.worth)}, jadi pelanggan menyimpan ${$(M.VAL.worth)} − ${$(M.VAL.price)} = ${$(M.KEEP)} nilai di atas harga (biru).</li>
      </ul>
      <p>Perniagaan boleh mencipta nilai tetapi gagal menawannya: produk yang disukai pelanggan tetapi kos membuatnya lebih tinggi daripada yang sanggup mereka bayar mencipta nilai tetapi tidak menawan apa-apa. Menaikkan harga menawan lebih banyak, tetapi hanya selagi pelanggan masih menilai produk itu lebih berbaloi daripada kosnya kepada mereka.</p>`,
    cam: { target: [ST.value + 1.6, 4.4, 0], az: -8, el: 8, dist: 40 }, lit: 'capture', look: {}, scene: 'value',
    fig: "Nilai sebotol",
  },
  {
    kicker: '1.2', title: "Pasaran dan harga pasaran", sub: "pembeli dan penjual dalam pertukaran sukarela",
    body: `
      <p class="lede">Perniagaan beroperasi dalam <b>pasaran</b>, yang boleh bersifat tempatan, serantau atau global. Pasaran ialah mana-mana ruang fizikal atau maya tempat perniagaan (penjual) berinteraksi dengan pelanggan mereka (pembeli).</p>
      <p>Pertukaran dalam pasaran adalah <b>sukarela</b>: tiada siapa yang wajib membeli atau menjual. Setiap urus niaga menjana <b>hasil</b> bagi penjual dan mencipta nilai bagi pembeli, yang mendapat produk yang diperlukan atau dikehendakinya.</p>
      <p>Penjual mencari harga yang lebih tinggi, untuk memperoleh keuntungan; pembeli mencari harga yang lebih rendah, untuk menjimat. Dalam <b>pasaran bersaing</b> kedua-dua tekanan ini bertemu, dan cenderung menetapkan <b>harga pasaran semasa</b>.</p>
      <p>Rajah ialah pasar tani hipotetikal untuk pain strawberi. Penjual memulakan dengan meminta ${M.ASKS.map(a => $(a)).join(', ')}; pembeli memulakan dengan menawar ${M.OFFERS.map(a => $(a)).join(', ')}. Penjual yang meminta jauh lebih tinggi daripada yang lain tidak menjual apa-apa, dan pembeli yang menawar jauh lebih rendah daripada mereka tidak membeli apa-apa, jadi harga mohon jatuh dan tawaran naik sehingga urus niaga berlaku pada kira-kira <b>${$(M.PRICE)}</b>.</p>
      <p>Ekonomi melukis pertemuan ini sebagai lengkung penawaran dan permintaan; melukis graf itu di luar skop peperiksaan ini, yang meminta anda menerangkan interaksi itu dengan kata-kata.</p>`,
    cam: { target: [ST.market + 0.6, 3.9, 0], az: 0, el: 8, dist: 48 }, lit: 'price', look: {}, scene: 'market',
    fig: "Satu harga muncul",
  },
  {
    kicker: '1.2', title: "Kelebihan daya saing", sub: "setakat mana pasaran bersaing, dan bagaimana firma menang di dalamnya",
    body: `
      <p class="lede"><b>Kelebihan daya saing</b> ialah keupayaan mengatasi <b>pesaing</b> (perniagaan lain dalam pasaran yang sama). Ia membawa kepada <b>bahagian pasaran</b> yang lebih besar dan berpotensi keuntungan yang lebih besar.</p>
      <p>Pasaran berbeza dari segi tahap persaingannya, bergantung pada bilangan perniagaan dan produk pesaing, setakat mana perniagaan mencipta <b>produk berbeza</b> (dengan ciri pembeza), dan betapa mudahnya pesaing menawarkan produk yang serupa atau seakan-akan pada harga yang lebih rendah. Tahap persaingan itu menentukan strategi yang digunakan perniagaan. Rajah menghantar sebuah firma baharu ke empat pasaran:</p>
      <ul>
        <li><b>Komoditi.</b> Pasaran bagi banyak barangan pertanian dan komoditi lain cenderung sangat bersaing: gandum tetap gandum. Perniagaan di situ mencari kelebihan dengan mengeluarkan secekap mungkin, supaya dapat mengenakan harga serendah mungkin.</li>
        <li><b>Pesaing berbeza.</b> Apabila produk berbeza, perniagaan menunjukkan kepada pelanggan bahawa produk mereka lebih unggul: kualiti lebih tinggi, ciri unik, perkhidmatan pelanggan lebih baik, harga lebih rendah atau pemasaran lebih berkesan.</li>
        <li><b>Halangan kemasukan.</b> Perniagaan boleh mencipta atau mengukuhkan halangan yang menyukarkan firma baharu bersaing: ${M.BARRIERS.slice(0, -1).join(', ')} dan ${M.BARRIERS.at(-1)}. Paten utiliti AS, sebagai contoh, umumnya bertahan ${M.PATENT_YEARS} tahun dari tarikh pemfailannya.</li>
        <li><b>Monopoli.</b> Pasaran dengan hanya satu perniagaan yang mengeluarkan satu barangan atau perkhidmatan unik tidak mempunyai persaingan. Monopoli tidak perlu bersaing untuk mendapatkan pelanggan, dan ia mungkin melindungi kedudukan itu dengan mengekalkan halangan kemasukannya.</li>
      </ul>`,
    cam: { target: [ST.compete, 1.0, 1.2], az: 0, el: 32, dist: 92 }, lit: 'entrant', look: {}, scene: 'compete',
    fig: "Empat pasaran, satu pendatang",
  },
  {
    kicker: '1.3', title: "Faktor PESTEL", sub: "enam daya luaran terhadap setiap perniagaan",
    body: `
      <p class="lede"><b>Faktor PESTEL</b> ialah daya politik, ekonomi, sosial, teknologi, alam sekitar dan undang-undang yang membentuk landskap perniagaan dan menentukan jenis perniagaan yang berdaya maju dalam sesuatu pasaran. Rajah menolak ${K} dengan setiap satu secara bergilir, biru ialah peluang dan merah ialah ancaman.</p>
      <ul>
        <li><b>Politik</b>: dasar dan dinamik politik seperti dasar perdagangan, cukai dan subsidi, mandat, larangan dan kestabilan politik. Ia menggalakkan sesetengah aktiviti dan tidak menggalakkan yang lain: subsidi dan mandat menyokong sesuatu aktiviti, larangan menghadkannya, dan cukai membiayai kerajaan dan mungkin juga menghadkan apa yang dicukai. (${cap(M.PESTEL[0].ex)}.)</li>
        <li><b>Ekonomi</b>: kestabilan ekonomi, pendapatan isi rumah, inflasi, pengangguran dan kadar faedah. Kestabilan dan prestasi ekonomi menentukan berapa banyak pengguna, perniagaan dan kerajaan berbelanja, dan atas apa. Kebanyakan perniagaan paling baik dalam ekonomi yang kukuh dan stabil, tetapi sesetengahnya berkembang dengan memenuhi keperluan dalam ekonomi yang lemah, seperti kedai diskaun dan bengkel pembaikan. (${cap(M.PESTEL[1].ex)}.)</li>
        <li><b>Sosial</b>: trend dalam masyarakat dan budaya, seperti demografi, norma budaya, trend gaya hidup dan pertumbuhan penduduk. Perniagaan pengguna bertahan dengan memenuhi keperluan dan kehendak yang dibentuk oleh trend ini. (${cap(M.PESTEL[2].ex)}.)</li>
        <li><b>Teknologi</b>: akses internet, pengeluaran automatik dan kadar inovasi. Sistem pengeluaran, pengedaran dan komunikasi dengan pelanggan bergantung pada teknologi yang ada. (${cap(M.PESTEL[3].ex)}.)</li>
        <li><b>Alam sekitar</b>: geografi, akses kepada sumber boleh diperbaharui dan tidak boleh diperbaharui, dasar pengurusan sisa dan pandangan pengguna tentang alam sekitar. Iklim, sumber dan bencana alam boleh mengekang pengeluaran dan pengedaran, dan pandangan pelanggan membentuk apa yang mereka beli. (${cap(M.PESTEL[4].ex)}.)</li>
        <li><b>Undang-undang</b>: undang-undang pekerjaan, perlindungan pengguna, kesihatan dan keselamatan, alam sekitar, harta intelek dan antitrust. Ia mengubah kos operasi dan menentukan sama ada sesetengah operasi sah sama sekali. (${cap(M.PESTEL[5].ex)}.)</li>
      </ul>`,
    cam: { target: [ST.pestel, 0.5, 1.0], az: 0, el: 50, dist: 50 }, lit: 'factors', look: {}, scene: 'pestel',
    fig: "Enam daya pada satu perniagaan",
  },
  {
    kicker: '1.3', title: "Menilai pasaran dengan PESTEL", sub: "daya tarikan, risiko dan kerjaya",
    body: `
      <p class="lede">Perniagaan menilai peluang pasaran dengan <b>rangka kerja PESTEL</b>: ia mengenal pasti faktor yang penting bagi produk atau ideanya dan menilai bagaimana setiap satu menjadikan pasaran lebih menarik atau lebih berisiko.</p>
      <p>Perniagaan lebih cenderung memasuki pasaran yang faktor PESTEL-nya sesuai dengan model perniagaannya: sumber dan proses pengeluarannya serta bakal pelanggannya. Perniagaan teknologi mencari internet berkelajuan tinggi dan elektrik yang murah; restoran ladang-ke-meja mencari pelanggan yang menghargai makanan yang ditanam secara tempatan. Rajah menilai dua bandar hipotetikal untuk restoran sedemikian, daripada −2 (risiko) hingga +2 (menarik):</p>
      ${scoreTable}
      <p>${M.TOWNS[0]} mendapat skor ${sgn(M.TOTAL[0])} berbanding ${sgn(M.TOTAL[1])} bagi ${M.TOWNS[1]}: pelanggan yang lebih kaya di ${M.TOWNS[1]} kurang penting kepada restoran ini berbanding ladang berdekatan dan pengunjung yang mahukan makanan tempatan. Perniagaan lain akan menimbang bandar yang sama secara berbeza.</p>
      <p>Faktor-faktor itu juga membentuk <b>kerjaya</b>. Pekerjaan yang ada di sesuatu tempat bergantung pada perniagaan yang berdaya maju di situ. Dan apabila faktor PESTEL berubah, landskap dan pekerjaan turut berubah: sesetengah pekerja diberhentikan semasa kemelesetan ekonomi. Perubahan juga boleh menjejaskan perniagaan yang sudah berada dalam pasaran, dengan mengubah apa yang diperlukan, dikehendaki atau mampu dibeli pelanggannya, sistem pengeluaran dan pengedaran yang menjadi sandarannya, atau akses kepada sumber.</p>`,
    cam: { target: [ST.score - 0.4, 1.0, 0], az: 0, el: 4, dist: 40 }, lit: 'totals', look: {}, scene: 'score',
    fig: "Kad skor PESTEL",
  },
  {
    kicker: '1.4', title: "Dari mana idea perniagaan datang", sub: "usahawan, risiko dan ganjaran",
    body: `
      <p class="lede"><b>Usahawan</b> ialah orang yang membangunkan perniagaan baharu dan menanggung risiko serta potensi ganjarannya.</p>
      <p>Usahawan dan perniagaan sedia ada menjana idea produk baharu dengan beberapa cara: memerhati, menemu bual dan meninjau bakal pelanggan untuk mencari keperluan; melabur dalam penyelidikan pasaran dan teknikal untuk mencari jurang dalam pasaran; dan membangunkan keupayaan baharu melalui eksperimen.</p>
      <p>Membawa produk baharu ke pasaran adalah <b>berisiko</b>. Ia memerlukan sumber kewangan, fizikal dan manusia, kesemuanya memerlukan wang, dan tiada apa yang menjamin produk itu akan memperoleh hasil yang cukup untuk menampung kos tersebut, apatah lagi keuntungan. Pelancaran ${K} (hipotetikal) memerlukan:</p>
      <ul>${M.LAUNCH.map(r => `<li>sumber <b>${r.k}</b>: ${r.what}, ${$(r.v)};</li>`).join('')}</ul>
      <p>Itu ${$(M.FIXED)} sebelum jualan pertama. Setiap botol yang dijual pada harga ${$(M.VAL.price)} meninggalkan ${$(M.MARGIN)} selepas kos pengeluaran ${$(M.VAL.cost)}, jadi ${M.COVER} botol mesti dijual semata-mata untuk menampung pelancaran itu. Rajah menjalankan dua tahun pertama: menjual ${M.CASES[0].units} botol memperoleh keuntungan ${$(M.result(M.CASES[0].units))}; menjual ${M.CASES[1].units} meninggalkan perniagaan itu kekurangan ${$(-M.result(M.CASES[1].units))}.</p>
      <p>Mengapa mengambil risiko? Potensi memperoleh ${M.INCENTIVES[0]}, ${M.INCENTIVES[1]}, atau ${M.INCENTIVES[2]}.</p>`,
    cam: { target: [ST.risk + 1.0, 3.6, 0], az: 0, el: 4, dist: 36 }, lit: 'gap', look: {}, scene: 'risk',
    fig: "Kos pelancaran berbanding jualan",
  },
  {
    kicker: '1.4', title: "Pemikiran reka bentuk", sub: "sahkan masalah, kemudian produk",
    body: `
      <p class="lede"><b>Proses pemikiran reka bentuk keusahawanan</b> bermula dengan pelanggan, bukan dengan produk. Token dalam rajah mengelilingi gelung itu sekali.</p>
      <ol>
        <li><b>Kenal pasti dan sahkan masalah.</b> Perhatikan, temu bual atau tinjau bakal pelanggan. Pengesahan di sini bermaksud mengumpul bukti bahawa masalah, keperluan atau kehendak itu wujud, dapat ditakrifkan dengan jelas, dan dialami oleh ramai bakal pelanggan. Pengasas ${K} menemu bual ${M.INTERVIEW.n} pelajar yang membawa botol dalam beg galas; ${M.INTERVIEW.yes} (${pc(M.share(M.INTERVIEW))}) pernah mengalami satu kebocoran dalam sebulan lalu, lebih daripada ${pc(M.INTERVIEW.bar)} yang diperlukan hipotesisnya.</li>
        <li><b>Bangunkan penyelesaian.</b> Sumbang saran, lakar dan buat prototaip idea produk.</li>
        <li><b>Sahkan idea</b> dengan mengumpul maklum balas awal tentang <b>produk berdaya maju minimum</b> (MVP): versi idea yang paling ringkas, dengan ciri terasnya sahaja. Ia mungkin lakaran, huraian atau model. Kestrel menunjukkan ${M.MVP.what} kepada ${M.MVP.n} pelajar; ${M.MVP.yes} (${pc(M.share(M.MVP))}) berkata mereka akan membelinya pada harga ${$(M.VAL.price)}, melebihi ${pc(M.MVP.bar)} yang diharapkannya.</li>
      </ol>
      <p>Setiap langkah ialah <b>ujian hipotesis</b>: satu tuntutan, bukti yang dikumpul, dan satu keputusan. Sekiranya kurang daripada ${pc(M.INTERVIEW.bar)} melaporkan kebocoran, masalah itu tidak akan disahkan, dan pengasas akan kembali ke permulaan gelung. Business Canvas Project meminta bukti yang sama, dan peperiksaan meminta anda menerangkannya.</p>`,
    cam: { target: [ST.design, 0.8, 0.6], az: 0, el: 44, dist: 44 }, lit: 'loop', look: {}, scene: 'design',
    fig: "Gelung pemikiran reka bentuk",
  },
  {
    kicker: '1.5', title: "Nilai, kecekapan, visi dan misi", sub: "apa yang membimbing pilihan sesebuah perniagaan",
    body: `
      <p class="lede"><b>Nilai teras</b> ialah kepercayaan dan prinsip yang menentukan yang membimbing tindakan seseorang atau perniagaan: contohnya ${M.VALUES.join(', ')}. Perniagaan menyampaikannya untuk menyelaraskan pekerja kepada tujuan bersama dan mengarahkan pembuat keputusan ke arah tindakan yang selaras dengan kepercayaan itu.</p>
      <p><b>Kecekapan teras</b> ialah keupayaan, kemahiran dan kepakaran yang membolehkan seseorang atau perniagaan mengatasi pesaing dan mencapai kelebihan daya saing: contohnya ${M.COMPETENCIES.join(', ')}. Perniagaan mempertimbangkannya semasa memutuskan peluang mana yang hendak dikejar dan bagaimana memperuntukkan sumber untuk memenuhi keperluan pelanggan. Dalam rajah, ${K}, yang kuat dalam ${M.COMPETENCIES[M.OWN[0]]} dan ${M.COMPETENCIES[M.OWN[1]]}, membuka pintu yang bersandarkan kedua-duanya dan melepaskan ${M.OPPS[1].k}.</p>
      <p>Orang juga berbuat demikian: nilai dan kecekapan anda sendiri membentuk pendidikan, kerjaya dan pekerjaan yang anda kejar.</p>
      <p><b>Pernyataan visi</b> ialah huraian ringkas tentang nilai teras dan aspirasi sesebuah perniagaan. <b>Pernyataan misi</b> menerangkan apa yang dilakukan perniagaan dan bagaimana ia akan mencapai matlamat jangka panjangnya. Milik Kestrel (hipotetikal):</p>
      <ul><li>Visi: “${M.VISION}”</li><li>Misi: “${M.MISSION}”</li></ul>
      <p>Kedua-dua pernyataan itu memberitahu pekerja dan pengurus matlamat jangka panjang dan nilai yang patut membimbing keputusan mereka, memberi mereka rasa tujuan bersama. Ia juga memberitahu bakal pelanggan dan pelabur apa yang diperjuangkan oleh perniagaan itu.</p>`,
    cam: { target: [ST.values - 1.0, 1.0, 3.2], az: 0, el: 42, dist: 56 }, lit: 'opps', look: {}, scene: 'values',
    fig: "Nilai, kecekapan, peluang",
  },
  {
    kicker: '1.5', title: "Matlamat: keuntungan dan tujuan", sub: "perniagaan, perusahaan sosial, badan bukan untung",
    body: `
      <p class="lede">Perniagaan berusaha mencapai dan meningkatkan keuntungan, memenuhi misi dan matlamat yang dinyatakan, dan kekal berdaya saing dan berdaya maju dalam jangka panjang. Keuntungan ialah hasil tolak kos, jadi perniagaan memperbaikinya dengan menaikkan hasil, mengurangkan kos, atau kedua-duanya.</p>
      <p>Rajah membandingkan tiga organisasi sepanjang setahun (angka hipotetikal):</p>
      ${orgTable}
      <ul>
        <li><b>Sebuah perniagaan</b> menyimpan keuntungannya untuk pemiliknya. Apabila ${K} mengurangkan kosnya sebanyak ${$(M.LIFT)}, keuntungannya naik daripada ${$(M.PROFIT[0])} kepada ${$(M.PROFIT[0] + M.LIFT)}; menaikkan hasil dengan jumlah yang sama akan memberikan kesan yang sama.</li>
        <li><b>Perusahaan sosial</b> menjana keuntungan sambil mengejar objektif sosial. Kesannya terhadap sesuatu cabaran sosial boleh datang melalui produknya, operasinya atau model kewangannya: di sini, ${M.ORGS[1].who}.</li>
        <li><b>Organisasi bukan untung</b> berkhidmat untuk kebaikan awam dan bukan memperoleh keuntungan untuk pemilik. Mengikut undang-undang, sebarang lebihan (hasil yang melebihi kos) mesti dilaburkan semula dalam organisasi itu. Badan bukan untung sering bergantung pada geran dan derma: ${M.NP_SOURCES.map(([k, v]) => `${$(v)} in ${k}`).join(', ')} membentuk ${$(M.ORGS[2].rev)} bank makanan ini.</li>
      </ul>`,
    cam: { target: [ST.goals + 0.2, 4.2, 0], az: 0, el: 4, dist: 46 }, lit: 'profit', look: {}, scene: 'goals',
    fig: "Tiga jenis matlamat",
  },
  {
    kicker: '1.6', title: "Etika perniagaan", sub: "menggalakkan tingkah laku beretika; menghadapi dilema",
    body: `
      <p class="lede">Tingkah laku tidak beretika, seperti memalsukan atau menyembunyikan maklumat, menyalahgunakan harta syarikat, atau mencederakan pekerja atau pelanggan, boleh berlaku pada setiap peringkat perniagaan. <b>Struktur insentif</b> boleh menggoda orang untuk mendapatkan faedah bagi diri sendiri secara tidak beretika: bonus yang dibayar hanya untuk jualan boleh memberi ganjaran kepada penyembunyian kecacatan produk.</p>
      <p>Perniagaan menggalakkan tingkah laku beretika dengan <b>kod tatakelakuan</b>, latihan dalam garis panduan etika, akibat dalaman bagi pelanggaran etika, dan pemimpin yang menjadi teladan tingkah laku beretika. Amalan beretika juga menarik pelanggan dan pekerja serta membina kesetiaan jenama, dan cara perniagaan bertindak balas terhadap tingkah laku tidak beretika atau dilema mempengaruhi hubungannya dengan pelanggan dan pekerja, imej awamnya dan keuntungannya.</p>
      <p><b>Dilema etika</b> timbul apabila nilai teras seperti ketelusan, keadilan atau empati bercanggah dengan nilai lain atau dengan matlamat perniagaan. ${K} (hipotetikal) mendapati 1 daripada ${1 / M.LIDS.bad} penutup dalam kelompok ${M.LIDS.n.toLocaleString('en-US')} adalah rosak: kira-kira ${M.BAD} botol akan bocor. Menggantikan setiap penutup akan menelan kos ${$(M.RECALL)}.</p>
      <p>Pemimpin menimbang kesan setiap tindak balas terhadap <b>pihak berkepentingan dalaman</b> (orang yang terlibat secara langsung dalam operasi, keputusan dan hasil perniagaan: pemilik, pengurus, pekerja) dan <b>pihak berkepentingan luaran</b> (orang di luarnya yang berkepentingan dalam keputusannya: pelanggan, agensi kerajaan, ahli komuniti), dan terhadap reputasi dan budayanya. Satu pendekatan ialah menimbang faedah dan kos bagi setiap kumpulan dan memilih tindak balas dengan jumlah faedah terbesar atau jumlah kemudaratan terkecil:</p>
      ${ethicsTable}
      <p>Pendekatan lain ialah memilih tindak balas yang paling selaras dengan visi dan matlamat perniagaan. Di sini kedua-duanya menuju kepada tarik balik.</p>`,
    cam: { target: [ST.ethics - 2.4, 2.0, 0], az: 0, el: 12, dist: 66 }, lit: 'weigh', look: {}, scene: 'ethics',
    fig: "Menimbang satu dilema",
  },
  {
    kicker: '1.7', title: "Bentuk organisasi perniagaan", sub: "kawalan, liabiliti dan pembiayaan",
    body: `
      <p class="lede">Jenis utama organisasi perniagaan ialah <b>pemilikan tunggal</b>, <b>perkongsian</b>, <b>syarikat liabiliti terhad</b> (LLC) dan <b>perbadanan</b>.</p>
      ${formTable}
      <ul>
        <li>Apabila disusun sebagai pemilikan tunggal, perkongsian atau LLC, pemilik mengekalkan kawalan ke atas keputusan dan keuntungan. Tetapi perniagaan ini mempunyai akses yang kurang kepada pembiayaan, yang boleh menghadkan sejauh mana ia berkembang.</li>
        <li>Pemilik tunggal dan rakan kongsi <b>bertanggungan peribadi</b> atas semua hutang dan kewajipan perniagaan: pemiutang boleh menuntut simpanan dan harta mereka sendiri. Menubuhkan LLC mengelakkan liabiliti peribadi itu. Dalam rajah, satu hutang (merah) sampai kepada pemilik melainkan perisai liabiliti terhad (biru) menghalangnya.</li>
        <li>Apabila perniagaan menjadi perbadanan, pemiliknya melepaskan kawalan ke atas keputusan kepada <b>pemegang saham</b> dan <b>lembaga pengarah</b> yang dipilih. Perbadanan biasanya mempunyai akses terbesar kepada pembiayaan dan ruang terbanyak untuk berkembang, dan syarikat itu sendiri, bukan pemiliknya secara individu, mengawal keuntungan dan bertanggungan atas hutang.</li>
      </ul>
      <p>Pemilik pemilikan tunggal, perkongsian atau LLC memperoleh pendapatan daripada keuntungan perniagaan, dan dengan itu menanggung risikonya.</p>`,
    cam: { target: [ST.forms + 0.6, 1.0, 1.0], az: 0, el: 30, dist: 90 }, lit: 'shield', look: {}, scene: 'forms',
    fig: "Siapa yang bertanggungan",
  },
  {
    kicker: '1.7', title: "Peranan dan jabatan", sub: "daripada setiap peranan kepada carta organisasi",
    body: `
      <p class="lede"><b>Pemilik tunggal</b> memikul tanggungjawab utama bagi setiap bahagian perniagaan dan mungkin memainkan banyak peranan: ${M.HATS.join(', ')}. <b>Rakan kongsi</b> berkongsi tanggungjawab itu dan juga memainkan banyak peranan, biasanya dibahagikan mengikut kekuatan dan minat setiap rakan kongsi.</p>
      <p>Apabila perniagaan berkembang, ia memerlukan lebih ramai pekerja dengan kemahiran khusus, dan ramai yang menyusun peranan ke dalam <b>jabatan khusus</b> (atau pasukan). <b>Pemimpin eksekutif</b> seperti CEO bertanggungjawab atas visi, operasi, strategi dan prestasi keseluruhan; <b>pengurus</b> mengetuai jabatan dan melapor kepada mereka; dan dalam perbadanan, para eksekutif melapor kepada lembaga pengarah dan pemegang saham. Jabatan membangunkan kepakaran dalam bidang fungsinya, yang membantu perniagaan memenuhi keperluan pelanggan dengan cekap dan berkesan:</p>
      <ul>${M.DEPTS.map(d => `<li><b>${cap(d.k)}</b>: ${d.does}.</li>`).join('')}</ul>
      <p>Dengan lebih tepat, jualan dan pemasaran menarik dan mengekalkan pelanggan; penyelidikan dan pembangunan berinovasi untuk memenuhi keperluan mereka dengan lebih baik; operasi menjalankan proses teknikal membuat barangan atau membangunkan perkhidmatan dan menyampaikannya kepada pelanggan; perakaunan memantau kesihatan kewangan; kewangan mengesyorkan strategi untuk meningkatkan prestasi; dan sumber manusia memastikan tenaga kerja mempunyai pengetahuan, kemahiran dan kebolehan untuk membuat produk, memasarkannya, menjualnya dan menguruskan wang.</p>
      <p>Perniagaan boleh <b>mengalih daya</b> sesuatu fungsi kepada perniagaan lain apabila itu berkemungkinan meningkatkan kecekapan atau mengurangkan kos, contohnya apabila ia tidak mempunyai pekerja dengan kemahiran yang betul atau kos buruhnya sendiri tinggi. ${K} mengalih daya ${M.OUTSOURCE}.</p>`,
    cam: { target: [ST.org - 0.8, 3.0, 0], az: 0, el: 8, dist: 70 }, lit: 'depts', look: {}, scene: 'org',
    fig: "Organisasi berkembang",
  },
  {
    kicker: '1.8', title: "Proses pengeluaran", sub: "artisan atau pengeluaran besar-besaran",
    body: `
      <p class="lede">Perniagaan menyediakan proses untuk mengeluarkan dan mengedarkan barangan dan perkhidmatannya. Perniagaan yang membuat barangan memilih antara dua jenis yang luas.</p>
      <ul>
        <li><b>Proses artisan</b> memerlukan buruh mahir dan perhatian kepada perincian.</li>
        <li><b>Proses pengeluaran besar-besaran</b> lazimnya menggunakan teknologi, barisan pemasangan dan jentera untuk membuat barangan dalam kuantiti yang lebih besar.</li>
      </ul>
      <p>Rajah meletakkan kedua-duanya bersebelahan bagi ${K} (angka hipotetikal, sepanjang ${M.DAYS} hari bekerja sebulan):</p>
      ${makeTable}
      <p>Semasa memilih proses, perniagaan menimbang keutamaan pelanggannya (kualiti, harga, penyesuaian), kecekapan terasnya sendiri, dan landskap persaingan. Pelanggan yang mahukan hadiah terukir yang unik mungkin membayar ${$(M.MAKE[0].cost)} atau lebih untuk botol artisan; pelajar yang membandingkan harga dalam talian mahukan botol ${$(M.VAL.price)} yang dimungkinkan oleh pengeluaran besar-besaran, pada ${$(M.MAKE[1].cost)} sebotol.</p>`,
    cam: { target: [ST.make + 0.5, 1.2, 0], az: 0, el: 22, dist: 70 }, lit: 'line', look: {}, scene: 'make',
    fig: "Artisan dan pengeluaran besar-besaran",
  },
  {
    kicker: '1.8', title: "Rantaian bekalan", sub: "daripada bahan mentah kepada pelanggan",
    body: `
      <p class="lede"><b>Rantaian bekalan</b> menghubungkan semua orang yang terlibat dalam mengeluarkan dan mengedarkan sesuatu produk, daripada memperoleh bahan mentah hingga menyampaikannya kepada pelanggan akhir. Ia boleh bersifat tempatan, serantau atau global.</p>
      <p>Bagi <b>barangan</b>, bahan mentah dan komponen (seperti cip komputer, atau keluli dan penutup Kestrel) diperoleh dan diangkut ke kemudahan pembuatan, tempat pekerja dan peralatan menjadikannya barangan siap. Ini mungkin dihantar ke gudang, kemudian pusat pengedaran atau kedai runcit, kemudian pelanggan. Pesanan dalam rajah mengambil masa ${M.TRANSIT} hari (hipotetikal). Bagi <b>perkhidmatan</b>, perniagaan memperoleh pekerja, sumber dan sistem penghantaran yang diperlukan untuk menyediakannya secara bersemuka atau maya.</p>
      <p>Semasa memilih pembekal, perniagaan menimbang kos, kualiti, kecekapan, kemudahan dan risiko. Bencana alam, ketidakstabilan politik, kekurangan sumber, kesilapan pengeluaran dan reputasi pembekal boleh melewatkan penghantaran atau menaikkan kos, mengancam kelebihan daya saing dan keuntungan: dalam rajah, ${M.DELAY.what}, menambah ${M.DELAY.days} hari.</p>
      ${supplierTable}
      <p>Strategi kelebihan daya saing sesebuah firma membentuk rantaiannya:</p>
      <ul>
        <li><b>Harga rendah</b>: pengeluaran besar-besaran dan rantaian yang dibina untuk mengurangkan kos, dengan sumber yang lebih murah dan proses yang lebih cekap. Sesetengah perniagaan <b>berskala</b>, membina rantaian baharu yang berkapasiti lebih tinggi atau lebih cekap supaya hasil meningkat lebih daripada kos. Barisan baharu Kestrel menaikkan hasil daripada ${$(SB.rev)} kepada ${$(SA.rev)} (naik ${$(SA.rev - SB.rev)}) manakala kos naik ${$(SA.cost - SB.cost)}.</li>
        <li><b>Kualiti tinggi</b>, melalui pengeluaran artisan atau besar-besaran: sumber dan kaedah pengeluaran berkualiti tinggi, seperti kadar kecacatan Pembekal B yang lebih rendah.</li>
        <li><b>Halangan kemasukan</b>: perjanjian eksklusif atau terhad, seperti pembekal yang tidak boleh menjual komponen itu kepada pesaing, atau peruncit yang tidak boleh menyetok produk pesaing.</li>
      </ul>`,
    cam: { target: [ST.chain, 1.4, 1.0], az: 0, el: 24, dist: 84 }, lit: 'parcel', look: {}, scene: 'chain',
    fig: "Rantaian bekalan bagi barangan",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const C = s => M.clk(s);
export const PLATES = {
  canvas: { text: "Enam komponen Business Canvas Project. Unit 1–4 kursus ini mengisinya, unit demi unit.", facts: () => M.CANVAS.map((k, i) => [`${i + 1}`, k]) },
  cards: { text: "Hasil kerja Unit 1, masing-masing diletakkan pada komponennya.", facts: s => { const d = M.DELIV[M.delivNow(s.reduced ? M.CANVAS_STILL : s.c).k]; return [['now', d.k], ['component', M.CANVAS[d.on]], ['topic', d.topic]]; } },
  groups: { text: "Bakal pelanggan yang tidak dipilih perniagaan untuk dilayani, masing-masing dengan masalahnya sendiri.", facts: () => M.GROUPS.slice(1).map(g => [g.k, g.need]) },
  target: { text: "Pelanggan yang dipilih perniagaan: masalah mereka ialah masalah yang diselesaikan produknya.", facts: () => [['who', M.GROUPS[0].k], ['problem', M.GROUPS[0].need]] },
  bottle: { text: `Produk ${M.CO}: botol berpenebat yang kalis bocor (hipotetikal).`, facts: () => [['price', $(M.VAL.price)], ["kos pengeluaran", $(M.VAL.cost)]] },
  buyer: { text: "Pelanggan membeli; pengguna menggunakan. Di sini mereka orang yang berbeza.", facts: () => [['customer', M.BUYER.customer], ['consumer', M.BUYER.consumer]] },
  cost: { text: "Berapa kos perniagaan untuk mengeluarkan sebotol.", facts: () => [['cost', $(M.VAL.cost)]] },
  capture: { text: "Nilai yang ditawan: harga di atas kos pengeluaran.", facts: () => [['price', $(M.VAL.price)], ['cost', $(M.VAL.cost)], ['captured', $(M.CAPTURE)]] },
  keep: { text: "Nilai yang diperoleh pelanggan di atas apa yang mereka bayar.", facts: () => [['worth', $(M.VAL.worth)], ['price', $(M.VAL.price)], ['kept', $(M.KEEP)]] },
  scale: { text: "Dolar sebotol, ditanda pada kos, harga dan nilai.", facts: () => [['cost', $(M.VAL.cost)], ['price', $(M.VAL.price)], ['worth', $(M.VAL.worth)]] },
  ladder: { text: "Harga bagi sepain strawberi, satu dolar setiap langkah (hipotetikal).", facts: () => [] },
  sellers: { text: "Penjual mencari harga yang lebih tinggi, untuk memperoleh keuntungan.", facts: s => M.ASKS.map((a, i) => [`seller ${i + 1}`, $(+M.quote(a, C(s)).toFixed(2))]) },
  buyers: { text: "Pembeli mencari harga yang lebih rendah, untuk menjimat.", facts: s => M.OFFERS.map((a, i) => [`buyer ${i + 1}`, $(+M.quote(a, C(s)).toFixed(2))]) },
  price: { text: "Harga pasaran semasa, tempat tekanan pembeli dan penjual bertemu.", facts: () => [['price', $(M.PRICE)]] },
  markets: { text: "Empat pasaran, daripada yang paling bersaing hingga yang paling kurang.", facts: () => M.MARKETS.map(m => [m.k, m.eg]) },
  walls: { text: "Halangan kemasukan: rintangan yang menyukarkan firma baharu bersaing.", facts: () => M.BARRIERS.map((b, i) => [`${i + 1}`, b]) },
  entrant: { text: "Sebuah firma baharu cuba memasuki.", facts: s => { const m = M.MARKETS[M.mktNow(C(s)).k]; return [['market', m.k], ["pendatang baharu", m.entry], ["bagaimana firma menang", m.how]]; } },
  firm: { text: `${M.CO}, di dalam persekitaran perniagaannya (hipotetikal).`, facts: () => [] },
  factors: { text: "Enam faktor PESTEL, masing-masing daya dari luar perniagaan.", facts: s => { const p = M.PESTEL[M.pestelNow(C(s)).k]; return [['factor', p.f], ['example', p.ex], ['effect', p.s > 0 ? "satu peluang" : "satu ancaman"]]; } },
  push: { text: "Tolakan faktor itu: biru ialah peluang, merah ialah ancaman.", facts: s => { const p = M.PESTEL[M.pestelNow(C(s)).k]; return [['factor', p.f], ['effect', p.s > 0 ? 'opportunity' : 'threat']]; } },
  scorecard: { text: "Penilaian PESTEL sebuah restoran ladang-ke-meja bagi dua bandar, −2 hingga +2 (hipotetikal).", facts: s => { const r = M.SCORES[M.scoreNow(C(s)).k]; return [['factor', r.f], [M.TOWNS[0], `${sgn(r.a)}: ${r.why[0]}`], [M.TOWNS[1], `${sgn(r.b)}: ${r.why[1]}`]]; } },
  totals: { text: "Jumlah enam penilaian bagi setiap bandar.", facts: () => M.TOWNS.map((t, i) => [t, sgn(M.TOTAL[i])]) },
  costs: { text: "Apa yang diperlukan pelancaran sebelum jualan pertama: sumber kewangan, fizikal dan manusia.", facts: () => [...M.LAUNCH.map(r => [r.k, `${r.what}, ${$(r.v)}`]), ['total', $(M.FIXED)]] },
  margin: { text: `Setiap botol yang dijual meninggalkan ${$(M.MARGIN)} kepada kos pelancaran.`, facts: s => { const c = M.CASES[M.caseNow(C(s)).k]; return [['case', c.k], ['bottles', `${c.units}`], ["mendatangkan", $(c.units * M.MARGIN)]]; } },
  gap: { text: "Perbezaannya: keuntungan jika jualan menampung kos, kekurangan jika tidak.", facts: () => M.CASES.map(c => [c.k, $(M.result(c.units))]) },
  loop: { text: "Proses pemikiran reka bentuk: sahkan masalah, bangunkan penyelesaian, sahkannya dengan MVP, dan ulang lagi jika bukti berkata demikian.", facts: () => M.STAGES.map((k, i) => [`${i + 1}`, k]) },
  token: { text: "Idea itu, bergerak melalui proses.", facts: s => [['stage', M.STAGES[Math.min(Math.floor(M.stageAt(C(s))), M.STAGES.length - 1)]]] },
  evidence: { text: "Keputusan setiap ujian berbanding bahagian yang diperlukan hipotesisnya (hipotetikal).", facts: () => [['problem', `${M.INTERVIEW.yes} daripada ${M.INTERVIEW.n} (${pc(M.share(M.INTERVIEW))}); ambang ${pc(M.INTERVIEW.bar)}`], ['MVP', `${M.MVP.yes} daripada ${M.MVP.n} (${pc(M.share(M.MVP))}); ambang ${pc(M.MVP.bar)}`]] },
  values: { text: "Nilai teras: kepercayaan dan prinsip yang membimbing tindakan.", facts: () => M.VALUES.map((v, i) => [`${i + 1}`, v]) },
  competencies: { text: "Kecekapan teras: keupayaan yang membolehkan perniagaan mengatasi pesaing. Biru: milik Kestrel sendiri.", facts: () => M.OWN.map(i => ["Kestrel", M.COMPETENCIES[i]]) },
  opps: { text: "Peluang yang ditimbang perniagaan.", facts: s => { const o = M.OPPS[M.oppNow(C(s)).k]; return [['opportunity', o.k], ["bersandarkan", o.uses >= 0 ? M.COMPETENCIES[o.uses] : "tiada satu pun kecekapannya"]]; } },
  pointer: { text: "Pilihan: kejar peluang yang menggunakan apa yang paling baik dilakukan perniagaan.", facts: () => [] },
  revenue: { text: "Hasil sepanjang tahun (hipotetikal).", facts: () => M.ORGS.map(o => [o.k, $(o.rev)]) },
  spend: { text: "Kos sepanjang tahun (hipotetikal).", facts: () => M.ORGS.map(o => [o.k, $(o.cost)]) },
  profit: { text: "Hasil yang melebihi kos: keuntungan untuk pemilik, atau lebihan badan bukan untung, dilaburkan semula mengikut undang-undang.", facts: () => M.ORGS.map((o, i) => [o.k, `${$(M.PROFIT[i])}, kepada ${o.to}`]) },
  firm2: { text: `${M.CO}, menghadapi kelompok yang rosak (hipotetikal).`, facts: () => [['lids', M.LIDS.n.toLocaleString('en-US')], ['faulty', `about ${M.BAD}`], ["kos tarik balik", $(M.RECALL)]] },
  internal: { text: "Pihak berkepentingan dalaman: terlibat secara langsung dalam operasi, keputusan dan hasil perniagaan.", facts: () => M.STAKE.filter(k => k.in).map(k => ['', k.k]) },
  external: { text: "Pihak berkepentingan luaran: di luar perniagaan, dengan kepentingan dalam keputusannya.", facts: () => M.STAKE.filter(k => !k.in).map(k => ['', k.k]) },
  weigh: { text: "Faedah atau kemudaratan setiap tindak balas kepada setiap kumpulan pihak berkepentingan: satu penilaian, −3 hingga +3.", facts: s => { const o = M.OPTIONS[M.optNow(C(s)).k]; return M.STAKE.map((k, i) => [k.k, sgn(o.v[i])]); } },
  net: { text: "Jumlah merentas pihak berkepentingan: jumlah faedah terbesar, atau jumlah kemudaratan terkecil, menang menurut pendekatan ini.", facts: () => M.OPTIONS.map((o, i) => [o.k, sgn(M.NET[i])]) },
  forms: { text: "Empat jenis utama organisasi perniagaan.", facts: () => M.FORMS.map(f => [f.k, `control: ${f.control}`]) },
  owners: { text: "Pemilik: seorang pemilik tunggal, rakan kongsi, ahli LLC, atau ramai pemegang saham.", facts: s => { const f = M.FORMS[M.formNow(C(s)).k]; return [['form', f.k], ['decides', f.control]]; } },
  shield: { text: "Liabiliti terhad: perniagaan, bukan pemiliknya, yang menjawab atas hutangnya (LLC dan perbadanan).", facts: () => M.FORMS.map(f => [f.k, f.shield ? "liabiliti terhad" : "bertanggungan peribadi"]) },
  funding: { text: "Akses kepada pembiayaan: perbadanan mempunyai yang paling banyak (ketinggian sebagai ilustrasi).", facts: () => [] },
  debt: { text: "Satu hutang yang terhutang oleh perniagaan, dan sejauh mana tuntutan pemiutang sampai.", facts: s => { const f = M.FORMS[M.formNow(C(s)).k]; return [['form', f.k], ["sampai kepada pemilik", f.shield ? 'no' : 'yes']]; } },
  founder: { text: "Pemilik tunggal memikul setiap peranan.", facts: () => M.HATS.map((h, i) => [`${i + 1}`, h]) },
  exec: { text: "Kepimpinan eksekutif: CEO, bertanggungjawab kepada lembaga pengarah dan pemegang saham.", facts: () => [] },
  depts: { text: "Jabatan khusus, masing-masing diketuai pengurus yang melapor kepada para eksekutif.", facts: s => { const d = M.DEPTS[M.deptNow(C(s)).k]; return [['department', d.k], ['does', d.does]]; } },
  outsource: { text: "Satu fungsi diserahkan kepada perniagaan lain, untuk kecekapan atau kos yang lebih rendah.", facts: () => [['outsourced', M.OUTSOURCE]] },
  artisan: { text: "Proses artisan: buruh mahir dan perhatian kepada perincian (angka hipotetikal).", facts: () => [["sehari", `${M.MAKE[0].per}`], ["kos sebotol", $(M.MAKE[0].cost)]] },
  line: { text: "Pengeluaran besar-besaran: teknologi, barisan pemasangan dan jentera (angka hipotetikal).", facts: () => [["sehari", M.MAKE[1].per.toLocaleString('en-US')], ["kos sebotol", $(M.MAKE[1].cost)]] },
  stations: { text: "Rantaian bekalan bagi barangan, daripada bahan mentah kepada pelanggan (hari hipotetikal).", facts: () => M.LEG_DAYS.map((d, i) => [`${M.CHAIN[i]} → ${M.CHAIN[i + 1]}`, `${d} days`]) },
  parcel: { text: "Satu pesanan bergerak melalui rantaian.", facts: s => { const p = M.parcelAt(C(s)); return [['at', M.CHAIN[Math.min(Math.round(p.s), M.CHAIN.length - 1)]], ['trip', p.k ? `terganggu: ${M.TRANSIT + M.DELAY.days} hari` : `${M.TRANSIT} days`]]; } },
  disrupt: { text: "Risiko rantaian bekalan: kelewatan dan kos.", facts: () => [['event', M.DELAY.what], ['delay', `${M.DELAY.days} days`]] },
};
