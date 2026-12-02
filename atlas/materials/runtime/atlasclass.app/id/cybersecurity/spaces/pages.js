// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every organization, person, log and dollar figure is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const usd = v => `$${v.toLocaleString('en-US')}`;
const R = M.RESP;
const cap = s => s[0].toUpperCase() + s.slice(1);
const pre = lines => `<pre class="code">${lines.join('\n')}</pre>`;
const logLines = M.DOORLOG.map(([t, b, s], i) => (M.FLAGGED.includes(i) ? `<span class="r">${t}  pintu SRV-1  lencana ${b}  terbuka ${s.toFixed(1)} s</span>` : `${t}  pintu SRV-1  lencana ${b}  terbuka ${s.toFixed(1)} s`));
const flagged = M.FLAGGED.map(i => M.DOORLOG[i]);
const [rHigh, rMod, rLow] = M.PRISK;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Mengamankan ruang", sub: "risiko, kontrol, dan keamanan fisik",
    body: `
      <p class="lede">Penyerang yang dapat menjangkau sebuah perangkat dapat melewati banyak kontrol teknis yang melindunginya. Mengamankan ruang fisik adalah lapisan pertahanan pertama.</p>
      <p>Figur adalah sebuah kantor (hipotetis). Seorang karyawan menggesek lencana di pintu dari lobi; penyerang masuk tepat di belakangnya sebelum pintu tertutup. Tidak ada yang mengawasi lorong, dan pintu ruang server tidak berkunci. Dalam ${M.ADV[M.ADV.length - 2][0]} detik penyerang sudah berdiri di depan server, tanpa menebak kata sandi atau melewati firewall.</p>
      <p>Untuk melihat kelemahan sebuah ruang, berpikirlah seperti penyerang: apa yang berharga di sini, siapa yang menginginkannya, dan kelemahan mana yang memungkinkan mereka menjangkaunya?</p>
      <p>Bab ini adalah Unit 2 AP Cybersecurity, Securing Spaces. Pertama ia memaparkan gagasan yang dipakai seluruh kursus (2.1): siapa yang menyerang dan bagaimana, cara menilai dan mengelola risiko, dan cara memilih kontrol keamanan. Lalu menerapkannya pada sebuah gedung: serangan dan kerentanan fisik (2.2), melindungi suatu ruang (2.3), dan mendeteksi pembobolan fisik (2.4). Ujian dibobot berdasarkan keterampilan, bukan unit: menganalisis risiko, memitigasi risiko, dan mendeteksi serangan masing-masing 25–40% dari bagian pilihan ganda.</p>`,
    cam: { target: [ST.plan, 0, 0.4], az: -4, el: 58, dist: 54 }, lit: 'people', look: {}, scene: 'plan',
    fig: "Masuk ke kantor dengan tailgating",
  },
  {
    kicker: '2.1', title: "Rekayasa sosial", sub: "tekanan, diterapkan dengan sengaja",
    body: `
      <p class="lede">Perekayasa sosial memakai taktik psikologis untuk memanipulasi target agar melakukan tindakan yang diinginkan: mengungkapkan kata sandi, menahan pintu, mencolokkan drive.</p>
      <p>Pesan pada figur (hipotetis) memakai tujuh taktik, dinyalakan satu per satu:</p>
      <ul>
        <li><b>Pretexting</b>: alasan yang masuk akal untuk menghubungi target (pemindahan kotak surat).</li>
        <li><b>Otoritas</b>: menyamar sebagai orang yang berkuasa atas target, atau menyampaikan perintah orang itu (chief information officer).</li>
        <li><b>Intimidasi</b>: menyatakan akibat buruk bila tuntutan tidak dipenuhi (dikunci dan dilaporkan).</li>
        <li><b>Konsensus</b>: tekanan sosial, membuat target percaya bahwa semua orang lain melakukannya.</li>
        <li><b>Kelangkaan</b>: kesan ketersediaan terbatas (hanya 10 slot).</li>
        <li><b>Keakraban</b>: berpura-pura menjadi, atau mengenal, seseorang yang dekat dengan target, untuk meminjam kepercayaan.</li>
        <li><b>Desakan</b>: tenggat yang menuntut tindakan cepat untuk menghindari akibat buruk (pukul 3 sore hari ini).</li>
      </ul>
      <p>Taktik-taktik ini bekerja bersama. Desakan dan intimidasi tidak menyisakan waktu untuk memeriksa; otoritas dan keakraban membuat memeriksa terasa tidak sopan.</p>`,
    cam: { target: [ST.pressure + 1.2, 1.6, 0], az: -2, el: 8, dist: 34 }, lit: 'cue', look: {}, scene: 'pressure',
    fig: "Tujuh taktik dalam satu pesan",
  },
  {
    kicker: '2.1', title: "Penyerang", sub: "siapa yang menyerang, dan mengapa",
    body: `
      <p class="lede">Mengetahui siapa yang mungkin menyerang, dan mengapa, memberi tahu pembela apa yang akan mereka incar dan seberapa gigih mereka mencoba.</p>
      <p><b>Script kiddie</b> adalah penyerang berketerampilan rendah yang memakai alat buatan orang lain tanpa memahami cara kerjanya. Mereka sering dimotivasi oleh keserakahan atau keinginan akan pengakuan.</p>
      <p><b>Hacktivist</b> dimotivasi oleh tujuan sosial, politik, atau pribadi. Mereka meretas komputer dan jaringan untuk mendukung tujuannya atau menghentikan bahaya yang mereka anggap ada, dengan meyakini tujuan mereka membenarkan cara yang melanggar hukum.</p>
      <p><b>Orang dalam (insider)</b> adalah ancaman yang unik karena sudah memiliki kredensial dan akses yang sah ke sistem dan data: pada figur, insider berdiri di dalam dinding. Mereka dapat direkrut oleh pihak ketiga yang jahat dan dapat dimotivasi oleh keserakahan atau balas dendam.</p>
      <p><b>Cyberterrorist</b> dimotivasi oleh politik atau keyakinan dan berusaha mengganggu seluruh komunitas, wilayah, atau negara, misalnya dengan menyerang jaringan listrik, instalasi pengolahan air, atau infrastruktur sipil lainnya. Mereka bertindak sendiri atau untuk pemerintah atau organisasi kriminal.</p>
      <p><b>Organisasi kriminal transnasional</b> mengincar keuntungan finansial, terutama dengan menyebarkan ransomware dan mencuri kekayaan intelektual (IP) perusahaan untuk dijual di pasar ilegal.</p>`,
    cam: { target: [ST.foes + 0.4, 0.6, 0.6], az: -4, el: 30, dist: 44 }, lit: 'foes', look: {}, scene: 'foes',
    fig: "Lima jenis penyerang",
  },
  {
    kicker: '2.1', title: "Fase-fase sebuah serangan", sub: "dari mengintai hingga tidak meninggalkan jejak",
    body: `
      <p class="lede">Serangan siber bertujuan mengganggu, merugikan, mencuri, atau menghancurkan perangkat, jaringan, atau data. Penyerang bekerja dalam fase-fase, meski tidak setiap serangan memakai semuanya.</p>
      ${tbl(['phase', "apa yang dilakukan penyerang"], M.PHASES.map(([p, d]) => [cap(p), d]))}
      <p>Pada <b>reconnaissance</b>, penyerang mengumpulkan informasi sebanyak mungkin tentang target, sering berupa open source intelligence (OSINT): halaman staf, unggahan media sosial, iklan lowongan. Untuk <b>akses awal</b>, mereka membangun pijakan pada satu komputer, sering lewat rekayasa sosial atau kredensial yang diretas atau lemah.</p>
      <p>Agar tetap memiliki akses tanpa perlu merebutnya lagi, mereka membangun <b>persistensi</b>, sering dengan malware seperti remote access trojan (RAT) atau rootkit yang memakai protokol command and control (C2) untuk menerima perintah dan mengirim kembali keluarannya.</p>
      <p>Pada <b>pergerakan lateral</b>, mereka menaikkan hak istimewa dengan menjangkau komputer dan akun yang berizin lebih tinggi. Saat <b>mengambil tindakan</b>, mereka mengumpulkan data yang dituju lalu mengeksfiltrasinya, mengganggu layanan, atau menghancurkan data. Terakhir, banyak yang berusaha <b>menghindari deteksi</b> dengan menghapus atau mengedit berkas log dan menghapus berkas yang mereka tanam.</p>`,
    cam: { target: [ST.phases + 0.2, 0, -0.4], az: -4, el: 40, dist: 46 }, lit: 'intrusion', look: {}, scene: 'phases',
    fig: "Sebuah serangan, fase demi fase",
  },
  {
    kicker: '2.1', title: "Aset, ancaman, dan kerentanan", sub: "apa yang membentuk risiko",
    body: `
      <p class="lede"><b>Risiko</b> terjadi ketika sebuah ancaman dapat mengeksploitasi kerentanan untuk membahayakan sebuah aset.</p>
      <p><b>Aset</b> adalah segala sesuatu yang berharga: ${M.ASSETS.slice(0, -1).join(', ')} dan ${M.ASSETS[M.ASSETS.length - 1]}. Di sini aset adalah server yang menyimpan data pelanggan.</p>
      <p><b>Ancaman</b> adalah apa yang dapat menimbulkan bahaya: penyerang manusia, atau bencana alam. <b>Kerentanan</b> adalah kelemahan atau cacat yang dapat membuat aset diretas: di sini, pintu tanpa kunci.</p>
      <p>Pada paruh pertama figur, ketiganya sejajar: ancaman melewati pintu yang tidak terkunci dan sampai ke server. Pada paruh kedua, sebuah kunci menghilangkan kerentanan, dan ancaman yang sama berhenti di pintu. Aset tetap sama berharganya, dan penyerang sama bertekadnya, tetapi jalan masuk ini tertutup.</p>
      <p>Jadi penilaian risiko dimulai dengan mendaftar aset, ancaman terhadap masing-masing, dan kerentanan khusus yang dapat dipakai ancaman terhadapnya.</p>`,
    cam: { target: [ST.triple + 0.2, 0.4, 0.2], az: -6, el: 42, dist: 28 }, lit: 'vuln', look: {}, scene: 'triple',
    fig: "Sebuah ancaman, sebuah kerentanan, sebuah aset",
  },
  {
    kicker: '2.1', title: "Kemungkinan dan keparahan", sub: "dua faktor penilaian risiko",
    body: `
      <p class="lede">Penilaian risiko mempertimbangkan dua faktor: <b>kemungkinan (likelihood)</b> serangan terhadap suatu kerentanan tertentu, dan <b>keparahan (severity)</b> kerusakan yang diperkirakan bila itu terjadi.</p>
      <p>Kemungkinan bergantung pada <b>nilai target</b> (penyerang mengincar apa yang mereka anggap berharga), <b>keterampilan yang dibutuhkan</b> (eksploit yang terdokumentasi baik butuh keterampilan lebih rendah, sehingga lebih banyak penyerang dapat melakukannya), dan <b>motivasi serta kemampuan penyerang yang mungkin</b> (yang terampil dan bermotivasi dapat melakukan eksploit yang lebih rumit).</p>
      <p>Keparahan sering diukur dengan <b>biaya finansial</b>, yang dapat mencakup dampak reputasi dan operasional.</p>
      <p>Penilaian <b>kualitatif</b> memberi peringkat setiap risiko dengan kata-kata. Figur menempatkan ${M.RISKS.length} risiko bagi sebuah klinik hewan (hipotetis) pada kisi kemungkinan terhadap keparahan; peringkat tiap sel menggabungkan keduanya, dari ${M.RATINGS[0]} hingga ${M.RATINGS[M.RATINGS.length - 1]}:</p>
      ${tbl(['risk', 'likelihood', 'severity', 'rating'], M.RISKS.map(r => [`${r.n}. ${r.name}`, M.LIKE[r.l], M.SEV[r.s], r.rate]))}
      <p>Motif meningkatkan kemungkinan bahkan tanpa keuntungan: hacktivist yang menentang kebijakan klinik tidak memperoleh apa pun dari merusak tampilan situs webnya, namun itu target bernilai tinggi baginya.</p>`,
    cam: { target: [ST.matrix + 0.6, 2.2, 0], az: -2, el: 10, dist: 34 }, lit: 'risks', look: { quant: 0 }, scene: 'matrix',
    fig: "Matriks risiko kualitatif",
  },
  {
    kicker: '2.1', title: "Memberi peringkat dan mendokumentasikan risiko", sub: "kualitatif atau kuantitatif",
    body: `
      <p class="lede">Hasil penilaian risiko dapat bersifat <b>kualitatif</b> (rendah, sedang, tinggi, parah; atau “mungkin, berdampak tinggi”) atau <b>kuantitatif</b>: angka pada skala seperti 1–10, atau dampak yang dapat diukur seperti kerugian dolar per tahun.</p>
      <p>Figur memberi ${M.RISKS.length} risiko yang sama peringkat kuantitatif, perkiraan kerugian per tahun (hipotetis), sebagai tinggi setiap kolom. Angka memudahkan perbandingan dan pemeringkatan risiko:</p>
      ${tbl(['risk', 'qualitative', 'quantitative'], M.RISKS_BY_LOSS.map(r => [`${r.n}. ${r.name}`, r.rate, `${usd(r.loss)} per tahun`]))}
      <p>Dokumentasi penilaian risiko sebaiknya memuat:</p>
      <ul>
        <li>aset yang rentan dan nilainya;</li>
        <li>deskripsi ancaman yang mungkin terhadap aset;</li>
        <li>rincian kerentanan khusus untuk aset tertentu, dan bagaimana kerentanan itu akan dieksploitasi;</li>
        <li>penjelasan keparahan kerusakan (finansial, operasional, reputasi) bila sebuah aset diretas, dan kemungkinan peretasan itu;</li>
        <li>peringkat akhir, kuantitatif atau kualitatif, untuk setiap risiko.</li>
      </ul>`,
    cam: { target: [ST.matrix + 0.6, 2.4, 0], az: -14, el: 22, dist: 36 }, lit: 'losses', look: { quant: 1 }, scene: 'matrix',
    fig: "Risiko yang sama, dalam dolar",
  },
  {
    kicker: '2.1', title: "Mengelola risiko", sub: "hindari, alihkan, mitigasi, terima",
    body: `
      <p class="lede">Setelah sebuah risiko diidentifikasi dan dinilai, organisasi memiliki empat pilihan: <b>menghindari</b>, <b>mengalihkan</b>, <b>memitigasi</b>, atau <b>menerimanya</b>.</p>
      <p>Figur mengikuti satu risiko (hipotetis): laptop staf yang menyimpan rekaman pelanggan, dengan perkiraan kerugian ${usd(R.start)} per tahun akibat pencurian.</p>
      <p><b>Penghindaran</b> menghentikan kegiatan yang menimbulkan risiko. Staf membutuhkan laptop untuk bekerja, dan jika suatu kegiatan merupakan bagian penting dari misi organisasi, penghindaran tidak mungkin dilakukan.</p>
      <p><b>Pengalihan</b> menempatkan beban pada entitas lain, seperti perusahaan asuransi, pemerintah, atau konsumen. Polis asuransi menanggung ${usd(R.transfer)} darinya.</p>
      <p><b>Mitigasi</b> menerapkan kontrol keamanan untuk mengurangi kemungkinan atau dampak risiko. Enkripsi dan kunci kabel menghilangkan ${usd(R.mitigate)}.</p>
      <p>Yang tersisa, ${usd(R.start)} − ${usd(R.transfer)} − ${usd(R.mitigate)} = ${usd(R.residual)}, adalah <b>risiko residual</b>: tingkat risiko yang bersedia <b>diterima</b> organisasi. Penerimaan mengakui bahwa keamanan mutlak tidak dapat dicapai.</p>
      <p>Untuk menghemat uang dan waktu staf, organisasi mengutamakan kontrol yang hemat biaya serta mudah dipasang dan dirawat. Kontrol yang <b>hemat biaya (cost-effective)</b> biaya pemasangan dan perawatannya lebih rendah daripada kerugian yang diharapkan akibat serangan: kontrol di sini berbiaya ${usd(R.control)} per tahun dan menghilangkan ${usd(R.mitigate)} kerugian yang diharapkan.</p>`,
    cam: { target: [ST.respond + 0.2, 1.4, 0], az: -4, el: 16, dist: 44 }, lit: 'riskcol', look: {}, scene: 'respond',
    fig: "Satu risiko, empat respons",
  },
  {
    kicker: '2.1', title: "Segitiga CIA", sub: "apa yang dilindungi sebuah kontrol",
    body: `
      <p class="lede">Setiap kontrol keamanan menangani sedikitnya satu dari tiga prinsip: <b>kerahasiaan</b>, <b>integritas</b>, dan <b>ketersediaan</b>.</p>
      ${tbl(['principle', "memastikan bahwa", "tanpanya"], M.CIA.map(([p, a, b]) => [cap(p), a, b]))}
      <p>Figur mengambil satu rekaman pelanggan dan merusak setiap prinsip secara bergantian. Kerahasiaan gagal ketika salinan keluar ke orang yang tidak berwenang melihatnya. Integritas gagal ketika sebuah nilai diubah: saldo tertulis ${M.CIA_VAL[1]} padahal semula ${M.CIA_VAL[0]}, dan rekaman tidak lagi dapat dipercaya. Ketersediaan gagal ketika rekaman ada tetapi pengguna berwenang tidak dapat menjangkaunya.</p>
      <p>Menyebut prinsip yang dipertaruhkan membantu memilih kontrolnya: enkripsi melindungi kerahasiaan, pemeriksaan hash mendeteksi hilangnya integritas, dan catu daya cadangan melindungi ketersediaan.</p>`,
    cam: { target: [ST.cia, 0.8, 0.2], az: -4, el: 30, dist: 30 }, lit: 'cia', look: {}, scene: 'cia',
    fig: "Kerahasiaan, integritas, ketersediaan",
  },
  {
    kicker: '2.1', title: "Jenis dan fungsi kontrol", sub: "apa itu kontrol, dan apa yang dilakukannya",
    body: `
      <p class="lede">Kontrol keamanan dapat diklasifikasikan menurut <b>jenis (type)</b>, yaitu apa kontrol itu, dan menurut <b>fungsi (function)</b>, yaitu apa yang dilakukannya.</p>
      <p>Menurut jenis: kontrol <b>fisik</b> memberi keamanan di ruang fisik (kunci, pagar, kamera, bollard, petugas keamanan); kontrol <b>teknis</b> memberi keamanan di ruang digital (firewall, perangkat lunak anti-malware, enkripsi); kontrol <b>manajerial</b> adalah aturan, pedoman, kebijakan, dan prosedur yang menetapkan keamanan apa yang harus ada (kebijakan kata sandi, tinjauan akses berkala, rencana respons insiden, IRP).</p>
      <p>Menurut fungsi: kontrol <b>preventif</b> menangani kerentanan potensial untuk menghentikan penyerang sebelum menyerang (kunci, enkripsi); kontrol <b>detektif</b> membantu mengidentifikasi serangan saat terjadi (intrusion detection system, IDS; kamera; sistem security information and event management, SIEM); kontrol <b>korektif</b> memperbaiki masalah dan membantu memulihkan sistem ke keadaan beroperasi (penambalan kerentanan, memperbaiki pembaca kartu yang rusak, intrusion prevention system, IPS).</p>
      <p>Setiap kontrol memiliki jenis sekaligus fungsi. Kamera bersifat fisik dan detektif; enkripsi bersifat teknis dan preventif. Figur menempatkan satu contoh di setiap sel.</p>`,
    cam: { target: [ST.grid + 0.6, 1.8, 0], az: -2, el: 8, dist: 36 }, lit: 'ctl', look: {}, scene: 'grid',
    fig: "Kontrol menurut jenis dan fungsi",
  },
  {
    kicker: '2.1', title: "Pertahanan berlapis (defense in depth)", sub: "lapisan-lapisan, sehingga satu kegagalan bukan akhir segalanya",
    body: `
      <p class="lede">Strategi <b>defense in depth</b>, atau pertahanan berlapis, memakai beberapa jenis kontrol keamanan untuk melindungi data dan sistem yang sensitif.</p>
      <p>Lapisannya dapat mencakup ${M.LAYERS.slice(0, -1).join(', ')} dan ${M.LAYERS[M.LAYERS.length - 1]}. Pada figur, data berada di tengah dan setiap cincin adalah satu lapisan.</p>
      <p>Penyerang menembus ${M.STOP} lapisan pertama: lapisan manusia gagal ketika ${M.PASS[0]}; lapisan fisik terlewati begitu mereka ${M.PASS[1]}; lapisan jaringan terlewati ketika penyerang ${M.PASS[2]}. Lapisan ${M.LAYERS[M.STOP]} (${M.STOPPED_BY}) menghentikan mereka, dan lapisan aplikasi dan data tidak pernah tersentuh.</p>
      <p>Pelapisan diperlukan karena dua alasan. Ancaman yang berbeda masing-masing membutuhkan kontrol yang paling cocok untuk memitigasinya: penjaga tidak berguna melawan phishing, dan filter spam tidak berguna melawan pelaku tailgating. Dan ketika satu kontrol dilewati, kontrol lain mungkin masih mencegah akses atau membatasi kerusakan: strateginya <b>tangguh (resilient)</b>.</p>`,
    cam: { target: [ST.rings, 0, 0.6], az: -4, el: 46, dist: 36 }, lit: 'rings', look: {}, scene: 'rings',
    fig: "Enam lapisan di sekeliling data",
  },
  {
    kicker: '2.2', title: "Piggybacking dan tailgating", sub: "melewati pintu yang dibukakan orang lain",
    body: `
      <p class="lede">Penyerang sering memakai rekayasa sosial dalam serangan fisik. Dua serangan membawa mereka melewati pintu yang dibuka orang berwenang.</p>
      <p><b>Tailgating</b> adalah memperoleh akses tanpa izin ke area terlarang dengan mengikuti dari dekat seseorang yang berwenang <b>tanpa disadari atau diketahui orang itu</b>. Pada paruh pertama figur, karyawan menggesek lencana dan tidak pernah menoleh ke belakang.</p>
      <p><b>Piggybacking</b> memakai rekayasa sosial untuk memanipulasi orang berwenang agar <b>memberikan</b> akses. Pada paruh kedua, penyerang membawa kotak besar, dan karyawan menahan pintu untuknya.</p>
      <p>Taktik piggybacking yang umum: membawa sesuatu yang besar agar orang berwenang menahan pintu terbuka, berpura-pura menjadi orang berwenang yang lupa token aksesnya, atau berpura-pura menjadi petugas pemeliharaan yang perlu masuk ke suatu area untuk inspeksi atau perbaikan.</p>
      <p>Bedanya ada pada pengetahuan orang berwenang itu: tidak sadar adalah tailgating; dibujuk adalah piggybacking.</p>`,
    cam: { target: [ST.door - 1.8, 0.6, 0], az: -8, el: 34, dist: 30 }, lit: 'pawns', look: {}, scene: 'door',
    fig: "Tailgating, lalu piggybacking",
  },
  {
    kicker: '2.2', title: "Shoulder surfing, dumpster diving, kloning kartu", sub: "mencuri apa yang tertinggal terlihat",
    body: `
      <p class="lede">Tiga serangan fisik lagi mengumpulkan apa yang dibiarkan terbuka oleh target.</p>
      <p><b>Shoulder surfing</b>: penyerang mengamati saat pengguna mengakses informasi sensitif agar dapat memakainya nanti. Kadang mereka memakai kamera untuk merekam target untuk dianalisis kemudian. Pada figur, penyerang membaca PIN yang diketik di sebuah meja.</p>
      <p><b>Dumpster diving</b>: penyerang memeriksa sampah fisik target untuk mencari informasi yang dapat membantu mencapai tujuannya: kata sandi pada sticky note, bagan organisasi, faktur vendor sebagai pretext.</p>
      <p><b>Kloning kartu</b>: penyerang membuat salinan kartu akses pengguna berwenang, sehingga dapat menjangkau setiap sumber daya yang boleh diakses pengguna itu. Salinan membawa nomor kartu yang sama, ${M.BADGE_ID}, sehingga pintu tidak dapat membedakan salinan dari aslinya.</p>`,
    cam: { target: [ST.snoop, 0.6, 0.6], az: -4, el: 26, dist: 38 }, lit: 'surf', look: {}, scene: 'snoop',
    fig: "Tiga cara mencuri apa yang terlihat",
  },
  {
    kicker: '2.2', title: "Kerentanan fisik", sub: "kehilangan, kerusakan, gangguan, kehancuran",
    body: `
      <p class="lede"><b>Ancaman</b> mencakup penyerang manusia yang ingin menimbulkan bahaya atau gangguan, dan bencana alam. <b>Kerentanan</b> adalah kelemahan atau cacat yang dapat membuat aset diretas.</p>
      <p>Peretasan yang umum: akses tanpa izin ke data sensitif atau ruang fisik terlarang; gangguan layanan; pencurian atau perusakan sumber daya digital atau fisik; dan perubahan data tanpa izin.</p>
      <p><b>Port.</b> Dengan akses fisik ke sebuah perangkat dan port-nya, penyerang dapat mencolokkan keylogger atau drive eksternal berisi malware, yang dapat mengumpulkan data dari pengguna atau bahkan memberi mereka kendali atas perangkat. Mereka juga dapat menghancurkan perangkat secara fisik, sehingga perangkat, data, dan layanannya tidak tersedia.</p>
      <p><b>Daya listrik.</b> Ketika penyerang mengganggu daya ke sebuah perangkat, perangkat dan layanannya menjadi tidak tersedia. Mereka dapat merusak sekring atau pemutus sirkuit di kotak listrik, mencabut atau memotong kabel, atau merusak gardu dan transformator.</p>
      <p><b>Bencana.</b> Bencana alam dapat merusak atau menghancurkan komputer dan data serta mengganggu layanan digital yang disediakan komputer.</p>
      <p>Dan penyerang yang mencapai area berisi informasi sensitif bisa saja langsung mencuri atau menyalinnya.</p>`,
    cam: { target: [ST.ports - 0.9, 0.8, 0.4], az: -6, el: 26, dist: 36 }, lit: 'workstation', look: {}, scene: 'ports',
    fig: "Sebuah port, sebuah pemutus sirkuit, sebuah banjir",
  },
  {
    kicker: '2.2', title: "Menilai risiko fisik", sub: "tinggi, sedang, dan rendah",
    body: `
      <p class="lede">Akses fisik ke perangkat dapat memungkinkan penyerang melewati banyak kontrol teknis dan lapisan keamanan. Jadi kerentanan fisik dinilai dan didokumentasikan seperti risiko lainnya.</p>
      <p>Risiko <b>tinggi</b> muncul ketika informasi atau sistem sensitif terpapar di ruang fisik tanpa akses yang cukup dibatasi dan dikendalikan. Di kantor ini: ${rHigh[2]}.</p>
      <p>Risiko <b>sedang</b> muncul ketika bagian organisasi yang tidak kritis atau tidak sensitif dibiarkan tak terlindungi sehingga dapat memberi penyerang pijakan untuk akses awal ke sumber daya lain. Di kantor ini: ${rMod[2]}.</p>
      <p>Risiko <b>rendah</b> muncul ketika aset yang rentan bernilai rendah dan kerentanannya kecil kemungkinan dieksploitasi. Di kantor ini: ${rLow[2]}.</p>
      <p>Komputer resepsionis tidak menyimpan hal penting, tetapi ia adalah jalan masuk: yang membuatnya sedang adalah apa yang terhubung dengannya.</p>`,
    cam: { target: [ST.plan, 0, 0.4], az: -4, el: 64, dist: 54 }, lit: 'riskzones', look: { risk: 1 }, scene: 'planrisk',
    fig: "Risiko fisik di kantor",
  },
  {
    kicker: '2.3', title: "Kontrol manajerial", sub: "pelatihan dan kebijakan workstation",
    body: `
      <p class="lede">Banyak perlindungan fisik bersifat manajerial: aturan yang diikuti orang. Dua yang terpenting.</p>
      <p><b>Pelatihan kesadaran keamanan (security awareness training)</b> mengajarkan karyawan bagaimana mereka berkontribusi pada keamanan: mendeteksi upaya rekayasa sosial seperti phishing, tidak membawa masuk orang lain dengan lencananya ke area terlarang, dan mencegah pencurian perangkat.</p>
      <p><b>Kebijakan keamanan workstation</b> memaparkan langkah-langkah yang melindungi tempat kerja fisik. Kebijakan ini dapat bertingkat, menurut jenis data yang ditangani di sebuah workstation. Pada figur, meja melanggar setiap aturan, lalu kebijakan diterapkan satu aturan setiap kali:</p>
      <ul>${M.POLICY.map(([r]) => `<li>${cap(r)}${r.startsWith('clear') ? " (kadang disebut kebijakan meja bersih)" : r.startsWith('a privacy') ? ", atau penghalang fisik lain, agar orang lain tidak dapat melihat layar" : r.startsWith('lock') ? " tanpa pengawasan, untuk mencegah akses tanpa izin" : ''}.</li>`).join('')}</ul>`,
    cam: { target: [ST.desk + 0.2, 1.2, 0.4], az: -8, el: 22, dist: 22 }, lit: 'policy', look: {}, scene: 'desk',
    fig: "Sebuah workstation, sebelum dan sesudah kebijakan",
  },
  {
    kicker: '2.3', title: "Kontrol fisik", sub: "menangkal, mencegah, dan meloloskan satu per satu",
    body: `
      <p class="lede">Untuk memilih kontrol, pembela mempertimbangkan bagaimana penyerang dapat memakai kerentanan untuk menyerang, dan bagaimana mencegah, mendeteksi, atau memperbaiki serangan itu.</p>
      <p><b>Pagar, gerbang, dan bollard</b> di sekeliling gedung menangkal penyerang yang mencoba mengaksesnya secara fisik. <b>Kunci</b> pada pintu, kabinet server, dan komputer mencegah perangkat diakses atau dicuri. <b>Pembaca kartu</b> mencatat lencana mana dipakai di pintu masuk mana dan kapan, serta menolak lencana tanpa izin.</p>
      <p><b>Vestibule kontrol akses</b> (dua pintu, hanya satu yang terbuka setiap kali) dan <b>turnstile</b> mencegah orang berwenang dengan sengaja atau tidak sengaja meloloskan orang yang tidak berwenang. Pada figur, dua orang melangkah masuk dengan satu lencana; pintu dalam tidak akan terbuka dengan dua orang di dalam, dan penyerang harus keluar.</p>
      <p>Organisasi dapat <b>menonaktifkan port USB</b> agar drive eksternal tidak dapat memuat malware. <b>Uninterruptible power supply</b> (UPS) memberi perangkat daya cadangan saat listrik padam; <b>generator</b> memasok daya ke gedung atau sekumpulan perangkat kritis.</p>
      <p>Mitigasi diprioritaskan menurut <b>keparahan</b> risiko dan <b>biaya</b> mitigasi (angka hipotetis):</p>
      ${tbl(['risk', 'severity', 'mitigation', 'cost'], M.MITIGATIONS.map(m => [m.risk, M.SEV_WORD[m.sev], m.fix, m.cost ? usd(m.cost) : 'none']))}`,
    cam: { target: [ST.site - 1.6, 0.4, 0.4], az: -6, el: 46, dist: 36 }, lit: 'vestibule', look: {}, scene: 'site',
    fig: "Vestibule meloloskan satu orang setiap kali",
  },
  {
    kicker: '2.4', title: "Mendeteksi serangan fisik", sub: "kamera, sensor, penjaga, dan manusia",
    body: `
      <p class="lede">Kontrol detektif hanya bekerja bila ditempatkan dengan baik.</p>
      <p><b>Kamera</b> menangkap rekaman visual aktivitas penyerang; siarannya sebaiknya direkam dan dipantau, dan rekamannya membantu penyelidikan setelah insiden. Tempatkan untuk cakupan dan sudut, di luar jangkauan penyerang, di tempat yang menangkap sesuatu yang berguna. Titik ingress dan egress sering diawasi: di sini pintu masuk, pintu keluar belakang, dan ruang server.</p>
      <p><b>Sensor gerak</b> memberi tahu petugas keamanan tentang gerakan. Tempatkan di tempat lalu lintas tidak diharapkan, seperti ruang server, atau tempat bahan sensitif disimpan dan sedikit orang punya akses. Di area ramai sensor ini menimbulkan begitu banyak alarm palsu sehingga alarm sungguhan kurang ditanggapi serius. Sensor bekerja paling baik <b>dipasangkan dengan kamera</b>: ketika sensor ruang server berbunyi, kamera ruang server memastikan pembobolan.</p>
      <p><b>Petugas keamanan</b> memantau suatu area dan menanggapi. Penjaga <b>stasioner</b> memberi perlindungan terus-menerus pada area, pintu masuk, atau barang bernilai tinggi, dan paling efektif di tempat lalu lintas menyempit (gerbang masuk, pintu masuk utama dan lobi, pintu masuk ke area yang lebih aman). Penjaga <b>patroli</b> lebih sulit diperhitungkan, menciptakan tekanan waktu, dan cocok untuk perimeter dan area luar.</p>
      <p><b>Karyawan</b> yang bekerja di suatu ruang sering pertama menyadari orang yang tidak semestinya berada di sana, dan dapat memberi tahu petugas keamanan.</p>`,
    cam: { target: [ST.plan + 0.8, 0, 0.4], az: -4, el: 60, dist: 60 }, lit: 'motion', look: { detect: 1 }, scene: 'plandetect',
    fig: "Kamera, sensor gerak, dua penjaga",
  },
  {
    kicker: '2.4', title: "Deteksi di dalam log", sub: "pintu terbuka terlalu lama",
    body: `
      <p class="lede">Ketika karyawan harus menggesek lencana untuk membuka pintu terlarang, sensor dapat mencatat berapa lama pintu tetap terbuka. Pintu yang terbuka lebih lama dari biasanya adalah tanda piggybacking atau tailgating.</p>
      <p>Log pintu ruang server untuk satu hari (hipotetis):</p>
      ${pre(logLines)}
      <p>Satu pembukaan yang khas berlangsung sekitar ${M.NORMAL_OPEN.toFixed(1)} s (median). ${flagged.length === 2 ? "Dua" : flagged.length} pembukaan, pada ${flagged.map(r => r[0]).join(' and ')}, berlangsung ${flagged.map(r => `${r[2].toFixed(1)} s`).join(' and ')}, melebihi batas ${M.OPEN_LIMIT} s yang ditetapkan untuk ditinjau, dan keduanya memakai lencana ${flagged[0][1]}: satu lencana, tetapi waktunya cukup untuk lebih dari satu orang.</p>
      <p>Lalu pembela beralih ke kamera. Rekaman langsung dan tersimpan melacak jalur dan tindakan penyerang setelah pembobolan terdeteksi, dan kamera yang dipasangkan dengan perangkat lunak pengenalan wajah dapat memberi peringatan ketika individu yang tidak berwenang memasuki area terkendali.</p>`,
    cam: { target: [ST.doorlog + 0.4, 2.2, 0], az: -2, el: 6, dist: 32 }, lit: 'logbars', look: {}, scene: 'doorlog',
    fig: "Waktu pintu terbuka dari log lencana",
  },
];

const at = (s, k) => M.T(s, k);
const where = t => M.inServerRoom(M.kf(M.ADV, t)) ? "ruang server" : "dalam perjalanan";
export const PLATES = {
  office: { text: "Sebuah kantor (hipotetis): lobi, kantor terbuka di balik pintu berlencana, lorong, ruang arsip, dan ruang server.", facts: () => [['rooms', M.ROOMS.length], ['desks', M.DESKS.length]] },
  serverroom: { text: "Aset: server yang menyimpan data pelanggan. Pintunya tidak berkunci, dan lorong di luarnya tidak diawasi.", facts: () => [['racks', M.RACKS.length], ["kunci pintu", 'none']] },
  badgedoor: { text: "Pintu berlencana: satu lencana membukanya, tetapi ia tidak dapat melihat berapa orang yang lewat.", facts: s => [['door', M.kf(M.D1_OPEN, at(s, 'plan'))[0] > 0.05 ? 'open' : 'shut']] },
  people: { text: "Seorang karyawan (biru) dan penyerang (merah) yang mengikuti dari dekat, tanpa disadari.", facts: s => [['now', M.planPhase(at(s, 'plan'))]] },
  riskzones: { text: "Tiga tingkat risiko fisik menurut CED, ditempatkan di kantor ini.", facts: () => M.PRISK.map(([lvl, room]) => [room, lvl]) },
  cameras: { text: "Kamera di titik ingress dan egress serta di ruang server, masing-masing dengan bidang pandangnya di lantai.", facts: s => { const t = at(s, 'plandetect'), p = M.kf(M.ADV, t); return M.CAMS.map(c => [c[0], M.inCam(c, p) ? "melihat penyerang" : '—']); } },
  motion: { text: "Sensor gerak di tempat yang tidak seharusnya ada gerakan: ruang server. Dipasangkan dengan kamera ruangan untuk memverifikasi alarm.", facts: s => { const t = at(s, 'plandetect'); return [['sensor', t >= M.T_MOTION && t < M.PLAN_FADE[1] ? "gerakan terdeteksi" : 'quiet'], ['camera', t >= M.T_VERIFY && t < M.PLAN_FADE[1] ? "pembobolan terverifikasi" : '—']]; } },
  guards: { text: "Penjaga stasioner di tempat lalu lintas menyempit, dan penjaga patroli di perimeter.", facts: () => [['stationary', 'lobby'], ['patrolling', "di luar, satu putaran per loop"]] },
  message: { text: "Sebuah pesan (hipotetis) yang disusun dari taktik rekayasa sosial.", facts: () => [['tactics', M.CUES.length]] },
  cue: { text: "Taktik pada baris yang menyala.", facts: s => { const p = M.pressureAt(at(s, 'pressure')), c = M.PRESSURE[p.line]; return [['tactic', c[0]], ['how', c[2]]]; } },
  org: { text: "Organisasi: semua yang berada di dalam temboknya hanya dapat dijangkau dengan kredensial.", facts: () => [['inside', "orang dalam (insider)"]] },
  foes: { text: "Lima jenis penyerang, masing-masing dengan motif yang khas.", facts: s => { const f = M.FOES[M.foesAt(at(s, 'foes')).k]; return [['type', f[0]], ['motive', f[1]], ['note', f[2]]]; } },
  netp: { text: "Jaringan kecil (hipotetis): dua workstation, server admin, server data, dan server log di belakang sebuah router.", facts: () => [['devices', Object.keys(M.NETP.at).length - 1]] },
  intrusion: { text: "Kemajuan penyerang, satu fase setiap kali.", facts: s => { const p = M.phasesAt(at(s, 'phases')); return [['phase', `${p.k + 1} dari ${M.PHASES.length}: ${M.PHASES[p.k][0]}`], ['doing', M.PHASES[p.k][1]]]; } },
  logs: { text: "Catatan server log tentang apa yang terjadi, sampai penyerang mengeditnya.", facts: () => [['entries', M.LOGS.length]] },
  asset: { text: "Aset: server yang menyimpan data pelanggan.", facts: () => [['asset', 'data']] },
  vuln: { text: "Kerentanan: pintu tanpa kunci. Dengan kunci, jalan masuk ini tertutup.", facts: s => [['door', M.tripleAt(at(s, 'triple')).open ? "tanpa kunci" : 'locked']] },
  threat: { text: "Ancaman: penyerang yang menginginkan data.", facts: s => [["menjangkau aset", M.tripleAt(at(s, 'triple')).hit ? "ya: risiko menjadi nyata" : 'no']] },
  lock: { text: "Kunci: kontrol fisik preventif yang menghilangkan kerentanan.", facts: () => [['type', 'physical'], ['function', 'preventative']] },
  matrix: { text: "Kemungkinan ke samping, keparahan ke atas. Peringkat kualitatif tiap sel menggabungkan keduanya.", facts: () => [['scale', M.RATINGS.join(', ')]] },
  risks: { text: "Risiko bagi sebuah klinik hewan (hipotetis), masing-masing ditempatkan menurut kemungkinan dan keparahannya.", facts: s => { const r = M.RISKS[M.matrixAt(at(s, 'matrix')).lit]; return [['risk', `${r.n}. ${r.name}`], ['likelihood', M.LIKE[r.l]], ['severity', M.SEV[r.s]], ['rating', r.rate]]; } },
  losses: { text: "Peringkat kuantitatif: perkiraan kerugian per tahun tiap risiko (hipotetis), sebagai tinggi kolomnya.", facts: () => M.RISKS_BY_LOSS.map(r => [`${r.n}. ${r.name}`, `${usd(r.loss)}`]) },
  stations: { text: "Empat cara mengelola risiko, menurut urutan tercapainya risiko residual.", facts: () => [['options', M.RESPONSES.join(', ')]] },
  riskcol: { text: `Risiko: perkiraan ${usd(R.start)} per tahun (hipotetis). Tingginya adalah sisa risikonya.`, facts: s => { const r = M.respondAt(at(s, 'respond')); return [['at', M.RESPONSES[r.station]], ["sisa risiko", `${usd(Math.round(r.left / 1000) * 1000)} per tahun`]]; } },
  insurer: { text: "Pengalihan: perusahaan asuransi menanggung sebagian beban.", facts: () => [['transferred', usd(R.transfer)]] },
  control: { text: "Mitigasi: enkripsi dan kunci kabel.", facts: () => [['removes', usd(R.mitigate)], ['costs', `${usd(R.control)} per tahun`], ["hemat biaya", M.COST_EFFECTIVE ? 'yes' : 'no']] },
  record: { text: "Satu rekaman pelanggan (hipotetis).", facts: () => [['balance', M.CIA_VAL[0]]] },
  cia: { text: "Kerahasiaan, integritas, dan ketersediaan, dirusak satu per satu.", facts: s => { const c = M.CIA[M.ciaAt(at(s, 'cia')).k]; return [['principle', c[0]], ['ensures', c[1]], ["tanpanya", c[2]]]; } },
  ctlgrid: { text: "Tiga jenis kontrol di sisi samping, tiga fungsi di sisi atas.", facts: () => [['types', M.TYPES.join(', ')], ['functions', M.FUNCS.join(', ')]] },
  ctl: { text: "Satu contoh untuk setiap jenis dan fungsi.", facts: s => { const c = M.CONTROLS[M.gridAt(at(s, 'grid')).k]; return [['control', c[2]], ['type', M.TYPES[c[0]]], ['function', M.FUNCS[c[1]]]]; } },
  rings: { text: "Enam lapisan pertahanan di sekeliling data.", facts: () => M.LAYERS.map((l, i) => [`${i + 1}`, l]) },
  intruder: { text: "Penyerang, bergerak ke dalam.", facts: s => { const r = M.ringsAt(at(s, 'rings')); return [["lapisan dilewati", `${Math.min(r.crossed, M.STOP)} of ${M.LAYERS.length}`], ["dihentikan oleh", r.halted ? `lapisan ${M.LAYERS[M.STOP]}` : '—']]; } },
  door1: { text: "Pintu berlencana menuju area terlarang, dengan pembaca kartunya.", facts: s => [['door', M.doorAt(at(s, 'door')).door > 0.05 ? 'open' : 'shut']] },
  pawns: { text: "Karyawan (biru) dan penyerang (merah).", facts: s => { const d = M.doorAt(at(s, 'door')); return [['attack', d.piggy ? 'piggybacking' : 'tailgating'], ['employee', d.piggy ? "menahan pintu: dibujuk" : 'unaware']]; } },
  surf: { text: "Shoulder surfing: membaca apa yang diketik atau dilihat pengguna.", facts: () => [["yang terlihat", `PIN ${M.PIN}`]] },
  dumpster: { text: "Dumpster diving: sampah masih menyimpan informasi.", facts: () => [['found', "kata sandi pada sticky note"]] },
  clone: { text: "Kloning kartu: nomor kartu dibaca dan ditulis ke kartu kosong.", facts: () => [["nomor kartu", M.BADGE_ID], ["salinan membuka", "semua yang dibuka aslinya"]] },
  workstation: { text: "Sebuah workstation dengan port USB terbuka.", facts: s => [["dicolokkan", M.portsAt(at(s, 'ports')).k === 0 ? "drive USB berisi malware" : '—']] },
  power: { text: "Kotak listrik yang memasok sebuah server.", facts: s => { const p = M.portsAt(at(s, 'ports')); return [['server', p.k === 1 && p.on > 0.5 ? "tidak tersedia: tanpa daya" : 'running']]; } },
  flood: { text: "Bencana alam: air mencapai peralatan.", facts: () => [['threat', "bencana alam"]] },
  desk: { text: "Sebuah meja di kantor terbuka.", facts: () => [['rules', M.POLICY.length]] },
  policy: { text: "Kebijakan keamanan workstation, diterapkan aturan demi aturan.", facts: s => { const d = M.deskAt(at(s, 'desk')); return M.POLICY.map(([r], i) => [r, d.fix[i] > 0.5 ? 'done' : "belum"]); } },
  perimeter: { text: "Pagar, gerbang, dan bollard: kontrol fisik yang menangkal.", facts: () => [['function', "menangkal, mencegah"]] },
  vestibule: { text: "Vestibule kontrol akses: pintu dalam terbuka hanya ketika pintu luar tertutup dan satu orang berada di dalam.", facts: s => { const v = M.vestAt(at(s, 'site')); return [['inside', v.two ? "dua orang: pintu dalam tetap terkunci" : "satu atau tidak ada"]]; } },
  vestpeople: { text: "Seorang karyawan (biru) dan penyerang (merah) mencoba mengikuti dengan lencana yang sama.", facts: () => [['badges', 1]] },
  logbars: { text: "Berapa lama pintu ruang server terbuka pada setiap pemakaian lencana (hipotetis). Merah: lebih lama dari batas tinjauan.", facts: () => [['openings', M.DOORLOG.length], ['flagged', M.FLAGGED.length], ['median', `${M.NORMAL_OPEN.toFixed(1)} s`]] },
  limit: { text: `Batas tinjauan: ${M.OPEN_LIMIT} s.`, facts: () => [['limit', `${M.OPEN_LIMIT} s`]] },
};
