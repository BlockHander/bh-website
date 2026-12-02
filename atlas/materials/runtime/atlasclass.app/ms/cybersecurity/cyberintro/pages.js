// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every person, message, network and log is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const sci = v => { const e = Math.floor(Math.log10(v)); return `${(v / 10 ** e).toFixed(1)} × 10<sup>${e}</sup>`; };
const time = s => s < 86400 ? `${(s / 3600).toFixed(1)} hours` : `${sci(s / M.YEAR_S)} years`;
const n0 = v => Math.round(v).toLocaleString('en-US');
const [KP, KF, KR] = M.KINDS;
const lst = a => `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Pengenalan kepada keselamatan", sub: "kejuruteraan sosial, kata laluan, Wi-Fi awam dan AI",
    body: `
      <p class="lede">Penyerang jarang memecahkan sistem secara berdepan. Ia mencari jalan masuk yang paling mudah: orang yang boleh dipujuk bertindak, kata laluan yang boleh ditekakan, rangkaian yang boleh dipalsukan.</p>
      <p>Rajah menjalankan tiga jalan sebegini terhadap satu sasaran, satu demi satu. <b>Mesej</b> yang dibina supaya sasaran mengklik (kejuruteraan sosial); aliran <b>tekaan</b> terhadap kata laluan yang lemah (pengesahan lemah); dan <b>rangkaian Wi-Fi palsu</b> dengan nama hampir sama dengan kafe, yang menghantar trafik sasaran kepada penyerang (Wi-Fi awam).</p>
      <p>Bab ini ialah Unit 1 AP Keselamatan Siber, kira-kira ${M.PERIODS} waktu kelas dalam rangka kerja kursus. Ia merangkumi kejuruteraan sosial (1.1), tanda serangan kata laluan dan pengesahan yang lebih kukuh (1.2), penyerang dan serangan terhadap rangkaian awam (1.3), bagaimana penyerang menggunakan AI (1.4), dan bagaimana pembela menggunakannya (1.5).</p>
      <p>Unit ini memulakan tiga kemahiran kursus: menerangkan bagaimana kelemahan mewujudkan <b>risiko</b>, mencari cara untuk <b>mengurangkannya</b>, dan <b>mengesan</b> serangan daripada tanda aktiviti mencurigakan dalam log, yang dipanggil <b>penunjuk kompromi</b> (IoC). Peperiksaan memberi pemberat kepada kemahiran, bukan unit: ${lst(M.SKILLS)} masing-masing ${M.SKILL_W} daripada bahagian aneka pilihan.</p>`,
    cam: { target: [ST.open - 0.2, 1.2, -0.6], az: -4, el: 26, dist: 44 }, lit: 'adversary', look: {}, scene: 'open',
    fig: "Tiga jalan serangan",
  },
  {
    kicker: '1.1', title: "Kejuruteraan sosial", sub: "memanipulasi manusia, bukan mesin",
    body: `
      <p class="lede">Serangan <b>kejuruteraan sosial</b> menggunakan taktik psikologi untuk memanipulasi pengguna supaya mendedahkan maklumat sensitif, memuat turun fail berniat jahat, atau mengklik pautan berniat jahat.</p>
      <p>Membuat sasaran mendedahkan maklumat dipanggil <b>elicitation</b>. Dua tindakan lain memberi penyerang jalan masuk ke peranti sasaran atau ke halaman tempat sasaran menaip kata laluan.</p>
      <p>Kejuruteraan sosial boleh dilakukan secara bersemuka, tetapi sering dilakukan melalui <b>e-mel</b>, <b>mesej teks</b> atau <b>mesej media sosial</b>. Rajah menghantar satu mesej melalui setiap saluran dan menunjukkan tindakan yang diingini: melalui ${M.CHANNELS[0][1]}, ${M.ACTIONS[0]}; melalui ${M.CHANNELS[1][1]}, ${M.ACTIONS[1]}; melalui ${M.CHANNELS[2][1]}, ${M.ACTIONS[2]}.</p>
      <p>Tiada kelemahan teknikal diperlukan: serangan berjaya jika sasaran melakukan apa yang diminta mesej. Sebab itulah pertahanan bermula dengan mengenali mesej itu.</p>`,
    cam: { target: [ST.se - 0.2, 2.2, 0], az: -4, el: 8, dist: 40 }, lit: 'channels', look: {}, scene: 'se',
    fig: "Tiga saluran, tiga tindakan",
  },
  {
    kicker: '1.1', title: "Ugutan dan kesegeraan", sub: "mengapa orang bertindak sebelum berfikir",
    body: `
      <p class="lede">Penyerang sering menggunakan dua taktik psikologi. <b>Ugutan</b> ialah mengancam sasaran dengan akibat buruk jika mereka tidak akur. <b>Kesegeraan</b> ialah mewujudkan sebab mengapa sasaran perlu bertindak dengan cepat.</p>
      <p>Kedua-duanya bergantung pada prinsip psikologi yang biasa. Ugutan memanfaatkan keengganan semula jadi manusia terhadap akibat buruk: dengan menarik perhatian kepadanya, penyerang menggunakan <b>ketakutan</b> untuk mendorong sasaran bertindak. Kesegeraan memanfaatkan reaksi semula jadi untuk bertindak pantas terhadap keperluan yang terhad masa: sasaran yang merasa ditekan untuk membalas <b>tidak meluangkan masa</b> untuk menimbang sama ada tindakan itu munasabah atau selamat.</p>
      <p>Rajah menyalakan petunjuk e-mel pancingan data hipotesis satu demi satu:</p>
      ${pre(M.EMAIL)}
      <p>Kesegeraan: “dalam masa ${M.DEADLINE_H} jam”, dalam subjek dan sekali lagi dalam isi. Ugutan: akaun “dipadam secara kekal”, fail “hilang”. Dan dua penunjuk lagi: domain pengirim <code>papertrai1-support.example</code> meniru <code>papertrail.example</code> yang sebenar dengan angka satu menggantikan huruf l, dan pautan menuju ke domain penyerupa itu.</p>
      <p>Tindak balas yang selamat ialah memperlahankan diri: jangan guna pautan dalam mesej; pergi sendiri ke tapak atau aplikasi sebenar dan semak.</p>`,
    cam: { target: [ST.cues + 0.9, 2.4, 0], az: 0, el: 6, dist: 50 }, lit: 'cuetags', look: {}, scene: 'cues',
    fig: "Petunjuk e-mel pancingan data",
  },
  {
    kicker: '1.1', title: "Apa yang mangsa hilang", sub: "maklumat, kod, dan kawalan peranti",
    body: `
      <p class="lede">Kerosakan akibat serangan kejuruteraan sosial bergantung pada apa yang diserahkan mangsa.</p>
      <p><b>Maklumat peribadi</b> yang boleh membawa kepada penyamaran: nama, nombor telefon, alamat, tempat kerja, nama haiwan peliharaan, tarikh lahir. Ini fakta yang sama yang digunakan banyak laman web sebagai <b>soalan cabaran</b> untuk mengesahkan identiti. Dalam rajah, ${M.INFO.map(([k]) => k).join(', ')} mangsa sampai kepada penyerang, yang menjawab “${M.CHALLENGE.q}” dengan “${M.CHALLENGE.a}”.</p>
      <p><b>Maklumat selamat</b> seperti <b>kata laluan sekali guna</b> (OTP) atau kod log masuk. Dengan kod ${M.OTP}, penyerang boleh log masuk ke perkhidmatan <b>sebagai mangsa</b>.</p>
      <p><b>Perisian hasad.</b> Muat turun atau klik boleh memasang perisian hasad pada peranti, mencuri maklumat daripada pelayar web (di sini ${lst(M.STOLEN)}), atau mengarahkan mangsa ke laman web tempat bukti kelayakan log masuk mereka ditangkap.</p>`,
    cam: { target: [ST.impact, 2.2, 0], az: 0, el: 8, dist: 36 }, lit: 'handed', look: {}, scene: 'impact',
    fig: "Maklumat, kod, perisian hasad",
  },
  {
    kicker: '1.2', title: "Tanda serangan kata laluan", sub: "membaca log log masuk sesebuah akaun",
    body: `
      <p class="lede">Dalam <b>serangan kata laluan dalam talian</b>, penyerang cuba log masuk ke peranti atau perkhidmatan menggunakan kata laluan biasa, corak kata laluan biasa, atau kata laluan yang dicuri.</p>
      <p>Tandanya, dalam log log masuk: <b>banyak percubaan gagal dalam tempoh singkat</b>, percubaan log masuk pada <b>waktu luar biasa</b>, dan percubaan daripada <b>peranti tidak dikenali</b>.</p>
      <p>Aktiviti sebuah akaun hipotesis:</p>
      ${pre([M.LOG_HEAD, ...M.LOG.map(M.logLine)])}
      <p>Pemilik log masuk daripada satu komputer riba yang dikenali pada ${M.HOME.ip}, pada hujung minggu dan waktu petang (biru pada graf). Kemudian, awal pagi Selasa, ${M.failsFrom(M.ATTACK.ip)} percubaan gagal datang daripada peranti tidak dikenali di ${M.ATTACK.ip}, berselang ${M.ATTACK.every} s, ${M.BURST_S} s dari yang pertama hingga yang terakhir: semua tanda serentak (merah). Kejayaan yang menyusul ialah baris paling buruk dalam log: serangan itu berjaya, dan akaun itu tidak lagi milik pemilik seorang.</p>
      <p>Letusan yang sekerap ini ialah skrip, bukan orang menaip. Mengira kegagalan bagi setiap alamat IP dan setiap minit ialah cara pembela mengesannya.</p>`,
    cam: { target: [ST.log - 1.6, 3.2, 0], az: 0, el: 4, dist: 64 }, lit: 'burst', look: {}, scene: 'log',
    fig: "Letusan log masuk gagal",
  },
  {
    kicker: '1.2', title: "Pengesahan lemah", sub: "corak, dan kamus yang dibina daripada kehidupan seseorang",
    body: `
      <p class="lede">Ramai orang mencipta kata laluan dengan corak biasa, dan penyerang mengetahuinya.</p>
      <p>Coraknya: bermula dengan satu atau dua perkataan, tambah nombor dua digit (selalunya tahun), dan letak aksara khas di hujung; masukkan nama keluarga atau haiwan peliharaan; masukkan tarikh yang bermakna secara peribadi.</p>
      <p>Jadi penyerang membina <b>kamus</b> kata laluan yang mungkin daripada maklumat peribadi yang dikumpul tentang sasaran (hari lahir, ulang tahun, nama haiwan peliharaan dan keluarga), dan <b>alat automatik</b> menghantarnya satu demi satu.</p>
      <p>Dalam rajah, penyerang mengetahui haiwan peliharaan (${M.TARGET.pet}), kakak (${M.TARGET.sister}) dan bulan serta tahun lahir (${M.TARGET.month}/${M.TARGET.born}) sasaran hipotesis. ${D()} memberi ${M.DICT.length} calon. Kata laluan sasaran, ${M.SECRET}, mengikut corak itu dengan tepat: ia tekaan ${M.HIT + 1}.</p>`,
    cam: { target: [ST.dict - 0.9, 2.6, 0], az: 0, el: 6, dist: 52 }, lit: 'dictionary', look: {}, scene: 'dict',
    fig: "Kamus daripada maklumat peribadi",
  },
  {
    kicker: '1.2', title: "Panjang, rawak dan unik", sub: "kata laluan yang tidak ditemui kamus",
    body: `
      <p class="lede">Pengguna patut mencipta kata laluan yang <b>panjang</b>, <b>rawak</b> dan <b>unik</b>, dan mengelakkan nama, tarikh, atau perkataan atau nombor lain yang bermakna secara peribadi.</p>
      <p>Panjang dan rawak menjadikan tekaan sia-sia. Rajah mengira kata laluan yang mesti dicuba penyerang (skala log), pada ${M.RATE.toLocaleString('en-US')} tekaan sesaat hipotesis; secara purata yang betul ditemui di pertengahan jalan:</p>
      ${tbl(['password', 'possible', "masa purata"], M.KINDS.map(k => [`${k.name}<br><code>${esc(k.ex)}</code>`, `${k.how} = ${sci(k.count)}`, time(M.avgSeconds(k))]))}
      <p>Corak itu tumbang dalam ${time(M.avgSeconds(KP))}, dan kamus perkataan sasaran sendiri jauh lebih kecil lagi. Lima perkataan rawak mengambil kira-kira ${time(M.avgSeconds(KF))}.</p>
      <p><b>Unik</b> penting kerana kata laluan yang dicuri dicuba pada tapak lain: kata laluan yang digunakan semula daripada tapak yang dibolosi bukan tekaan langsung.</p>
      <p><b>Pengurus kata laluan</b> boleh menjana dan menyimpan kata laluan yang kuat (seperti 16 aksara rawak), atau pengguna boleh mencipta <b>frasa laluan</b> yang panjang dan unik untuk akaun mereka.</p>`,
    cam: { target: [ST.strength + 0.2, 2.2, 0], az: 0, el: 6, dist: 30 }, lit: 'krandom', look: {}, scene: 'strength',
    fig: "Berapa banyak kata laluan untuk dicuba",
  },
  {
    kicker: '1.2', title: "Pengesahan berbilang faktor", sub: "kata laluan sahaja tidak mencukupi",
    body: `
      <p class="lede">Apabila tersedia, pengguna patut mendayakan <b>pengesahan berbilang faktor</b> (MFA), yang memerlukan bukti identiti tambahan, seperti kod sekali guna, selain kata laluan.</p>
      <p>MFA ialah lapisan keselamatan tambahan: kata laluan yang ditekakan, dipancing atau dicuri sahaja tidak lagi membuka akaun.</p>
      <p>Rajah menjalankan satu borang log masuk dua kali. Penyerang dengan kata laluan yang dicuri melepasi langkah pertama, kemudian diminta kod yang dihantar ke telefon pemilik, yang tidak dimilikinya: dinafikan. Pemilik menaip kata laluan yang sama, kemudian kod (${M.MFA_CODE}, hipotesis) daripada telefon: berjaya log masuk.</p>
      <p>MFA ialah satu sebab serangan 1.1 meminta kod sekali guna. Mangsa yang membacakan kod kepada penyerang turut menyerahkan faktor kedua: perkhidmatan sebenar tidak pernah memintanya.</p>`,
    cam: { target: [ST.mfa - 0.2, 2.0, 0], az: 0, el: 8, dist: 28 }, lit: 'factor', look: {}, scene: 'mfa',
    fig: "Kata laluan dicuri, kemudian kod",
  },
  {
    kicker: '1.3', title: "Penyerang", sub: "kemahiran dan motivasi",
    body: `
      <p class="lede">Penyerang boleh dikelaskan mengikut <b>tahap kemahiran</b>.</p>
      <p><b>Penyerang berkemahiran rendah</b> bergantung pada alat siber berniat jahat yang dicipta orang lain dan boleh dibeli dalam talian. Alat yang digunakan mengeksploitasi <b>kelemahan yang diketahui</b>.</p>
      <p><b>Penyerang berkemahiran tinggi</b> boleh mencipta alat siber berniat jahat baharu atau mengubah suai yang sedia ada untuk menyesuaikan diri dengan teknik dan alat pertahanan baharu. Mereka juga boleh menemui kelemahan yang tidak didokumenkan, dikenali sebagai <b>zero day</b>.</p>
      <p>Dalam rajah, penyerang berkemahiran rendah membeli alat dan menggunakannya pada satu daripada ${M.KNOWN_VULNS} kelemahan sistem yang diketahui; penyerang berkemahiran tinggi membina alat dan menemui kelemahan yang tiada sesiapa senaraikan.</p>
      <p>Penyerang juga mempunyai pelbagai <b>motivasi</b>: ${lst(M.MOTIVES)}. Siapa penyerang itu, dan mengapa, memberitahu pembela apa yang mungkin mereka serang dan sejauh mana gigihnya.</p>`,
    cam: { target: [ST.adv - 1.4, 2.2, 0], az: 0, el: 10, dist: 50 }, lit: 'highskill', look: {}, scene: 'adv',
    fig: "Berkemahiran rendah dan berkemahiran tinggi",
  },
  {
    kicker: '1.3', title: "Kembar jahat", sub: "rangkaian wayarles yang menyerupai",
    body: `
      <p class="lede">Dalam serangan <b>kembar jahat</b> (evil twin), penyerang menyediakan titik akses wayarles (WAP) sendiri dengan pengecam set perkhidmatan (SSID), iaitu nama rangkaian, yang serupa atau sama dengan rangkaian sasaran.</p>
      <p>Mangsa mungkin memilih dan menyambung ke kembar jahat tanpa disedari, membolehkan penyerang menangkap trafik rangkaian mereka. Dalam rajah, rangkaian kafe (hipotesis) ialah “${M.SSID.real}”; rangkaian penyerang, di sebelahnya, ialah “${M.SSID.twin}”. Komputer riba menyertai kembar itu, dan setiap paket melalui tangan penyerang.</p>
      <p>Apa yang boleh dibaca penyerang bergantung pada protokol. Ia <b>tidak dapat membaca trafik yang menggunakan protokol disulitkan seperti HTTPS</b>: paket itu kekal tertutup. <b>Pertanyaan DNS</b> yang tidak disulitkan (komputer riba bertanya di mana ${M.DNSQ}) boleh dibaca, dan menunjukkan tapak yang dilawati mangsa.</p>
      <p>Pertahanannya: pastikan nama mana-mana rangkaian wayarles yang anda sertai <b>sepadan tepat</b> dengan nama rangkaian yang anda maksudkan. Rangkaian palsu juga boleh memaparkan halaman log masuk palsu (portal tawanan) yang meminta kata laluan akaun; jangan berikannya.</p>`,
    cam: { target: [ST.twin - 0.6, 1.2, 0.4], az: -4, el: 30, dist: 44 }, lit: 'eviltwin', look: {}, scene: 'twin',
    fig: "Kembar jahat",
  },
  {
    kicker: '1.3', title: "Pengacauan isyarat dan war driving", sub: "dua lagi serangan wayarles",
    body: `
      <p class="lede">Dalam serangan <b>pengacauan isyarat</b> (jamming), penyerang membanjiri sesuatu kawasan dengan isyarat elektromagnet (EM) yang kuat dalam julat frekuensi yang sama dengan rangkaian wayarles.</p>
      <p>Isyarat pengacau menghalang trafik sah antara titik akses (AP) dan penggunanya. Serangan yang menghalang pengguna daripada mengakses sumber ialah serangan <b>penafian perkhidmatan</b> (DoS). Di sebelah kiri rajah, semasa pengacau hidup, trafik pengguna terhenti.</p>
      <p>Dalam serangan <b>war driving</b>, penyerang cuba mengesan <b>beacon</b> rangkaian wayarles, iaitu pengumuman yang dihantar titik akses, sambil memandu atau berjalan di sekitar sasaran.</p>
      <p>Isyarat yang dikesan memberitahu penyerang jenis rangkaian wayarles yang digunakan (di sini “${M.BEACON.ssid}” hipotesis, ${M.BEACON.security}) dan menunjukkan di mana isyarat meluas <b>di luar bangunan fizikal</b>. Di sebelah kanan, kereta mendengar rangkaian kakitangan pada kira-kira ${Math.round(M.HEARD_FRAC * 100)}% daripada pusingannya, semuanya di luar dinding: tempat penyerang boleh bekerja tanpa pernah masuk.</p>`,
    cam: { target: [ST.jam + 1.0, 0.6, 0], az: -2, el: 38, dist: 64 }, lit: 'jammer', look: {}, scene: 'jam',
    fig: "Pengacau isyarat; kereta mendengar beacon",
  },
  {
    kicker: '1.3', title: "Melindungi data pada Wi-Fi awam", sub: "penyulitan, dan VPN",
    body: `
      <p class="lede">Kebanyakan protokol internet disulitkan untuk melindungi trafik rangkaian. Tetapi tidak semuanya, jadi individu boleh menimbang <b>kepekaan data mereka</b> dalam memilih sama ada hendak menyertai rangkaian Wi-Fi tidak disulitkan sama sekali.</p>
      <p>Sesetengah data, seperti <b>pertanyaan DNS</b>, boleh terdedah pada rangkaian tidak disulitkan: sesiapa berdekatan, atau pemilik rangkaian, boleh mengetahui tapak yang dilawati.</p>
      <p>Individu boleh mempertimbangkan <b>rangkaian persendirian maya</b> (VPN), yang menyulitkan semua trafik mereka ke sistem pengendali VPN. Dalam rajah, trafik berjalan di dalam terowong melepasi titik akses kafe dan penyedia perkhidmatan, yang hanya melihat data tersulit.</p>
      <p>VPN tidak menjadikan trafik tidak kelihatan kepada semua orang. Ia dinyahsulit di pelayan VPN: <b>penyedia VPN boleh melihat trafik</b>. VPN memindahkan kepercayaan daripada kafe dan penyedia perkhidmatan kepada pengendali VPN.</p>
      <p>Secara keseluruhan, tabiatnya ialah: sertai hanya rangkaian yang namanya sepadan tepat dengan yang anda maksudkan, utamakan sambungan tersulit seperti HTTPS, dan gunakan VPN apabila data itu penting.</p>`,
    cam: { target: [ST.vpn, 0.8, 0], az: -4, el: 20, dist: 50 }, lit: 'tunnel', look: {}, scene: 'vpn',
    fig: "Terowong VPN",
  },
  {
    kicker: '1.4', title: "Suara klon AI", sub: "penyamaran, dan rahsia kongsi",
    body: `
      <p class="lede">Penyerang boleh menggunakan alat berkuasa AI yang memanfaatkan <b>sampel suara dan imej</b> sedia ada seseorang untuk mencipta avatar digital orang itu.</p>
      <p>Dengan alat itu, penyerang boleh menyamar sebagai seseorang melalui telefon malah dalam panggilan video, yang boleh membawa kepada kerugian kewangan atau perkongsian maklumat sensitif atau peribadi. Apabila lebih banyak organisasi menerima pakai <b>pengesahan berasaskan suara</b>, penyamaran suara mempunyai kesan berpotensi yang lebih besar.</p>
      <p>Dalam rajah (hipotesis), ${M.VOICE_S} s suara seorang remaja, daripada ${M.POSTS} siaran video awam, cukup untuk alat mengklonnya. Suara klon itu menelefon saudara, cemas, meminta wang jaminan.</p>
      <p>Perlindungannya: tetapkan <b>rahsia kongsi</b> dengan rakan rapat dan saudara-mara, iaitu perkataan atau frasa rahsia yang hanya diketahui anda berdua, untuk saling mengesahkan dalam keadaan berisiko tinggi. Saudara itu meminta perkataan tersebut, dan klon tidak mempunyai jawapan.</p>
      <p>Dan dayakan <b>MFA</b>: jika penyerang mengklon suara untuk memasuki sistem yang menggunakan pengesahan suara, memerlukan faktor kedua masih boleh menghalangnya.</p>`,
    cam: { target: [ST.clone - 1.4, 2.6, 0], az: 0, el: 6, dist: 50 }, lit: 'fakecall', look: {}, scene: 'clone',
    fig: "Suara klon menelefon",
  },
  {
    kicker: '1.4', title: "AI generatif dalam serangan", sub: "pancingan data, kebocoran, peracunan dan peninjauan",
    body: `
      <p class="lede">Alat AI generatif, seperti <b>model bahasa besar</b> (LLM), membantu penyerang dalam beberapa cara.</p>
      <p><b>Pancingan data dalam sebarang bahasa.</b> Bahasa yang tidak semula jadi dahulu menjadi cara untuk mengesan pancingan data yang ditulis oleh penutur bukan natif. Dengan LLM, mesej dalam mana-mana bahasa sasaran kelihatan seperti ditulis penutur natif, jadi petunjuk itu hilang.</p>
      <p><b>Mengekstrak maklumat.</b> Penyerang boleh mereka gesaan yang mengekstrak maklumat selamat atau sensitif daripada LLM; ia boleh datang daripada <b>input pengguna</b> dan daripada set data besar yang digunakan untuk melatih model. <b>Peracunan.</b> Penyerang boleh menerbitkan atau mengubah laman web dengan maklumat palsu supaya ia dimasukkan ke dalam set latihan LLM dan model mengulanginya (dalam rajah, nombor talian bantuan palsu).</p>
      <p><b>Peninjauan dan kod.</b> Alat AI boleh mengimbas internet untuk mengumpul apa yang disiarkan sasaran di media sosial dan laman web awam, dan alat pengekodan AI boleh membantu menulis perisian hasad baharu, mengubah kod aplikasi supaya bertindak jahat, atau mencari kelemahan dalam pangkalan kod yang besar.</p>
      <p>Perlindungan: jangan masukkan data peribadi atau sensitif ke dalam alat AI seperti chatbot atau pembantu maya (sesetengahnya menyuap input pengguna kembali ke dalam latihan), dan nilai output AI dengan teliti, sahkannya dengan sumber yang bereputasi, stabil dan bukan berasaskan AI.</p>`,
    cam: { target: [ST.llm - 1.0, 2.8, 0], az: 0, el: 6, dist: 50 }, lit: 'llm', look: {}, scene: 'llm',
    fig: "LLM yang digunakan menentang penggunanya",
  },
  {
    kicker: '1.5', title: "AI dalam pertahanan, dengan penyemak", sub: "konfigurasi, kod dan peraturan pengesanan",
    body: `
      <p class="lede">Pembela turut menggunakan alat berkuasa AI, dan peraturannya sama setiap kali: orang yang berpengetahuan menyemak cadangan itu sebelum digunakan.</p>
      <p>Alat AI boleh menyemak <b>konfigurasi keselamatan</b>, seperti peraturan tembok api dan kawalan akses, dan mencadangkan pilihan yang lebih selamat: disemak oleh <b>juruteknik keselamatan</b> yang berpengetahuan. Ia boleh menganalisis <b>kod aplikasi</b> untuk mengenal pasti kelemahan dan mencadangkan pengurangan: disemak oleh <b>pengatur cara</b> yang berpengetahuan. Ia boleh mencadangkan <b>peraturan untuk sistem pengesanan automatik</b>: disemak oleh <b>jurutera pengesanan</b> yang berpengetahuan sebelum ditambah.</p>
      <p>Dalam rajah (hipotesis), alat membuat ${M.RECS.length} cadangan:</p>
      ${tbl(['recommendation', "disemak oleh", 'result'], M.RECS.map(r => [`${r.kind}: ${r.text}`, r.who, r.ok ? 'approved' : 'rejected']))}
      <p>${M.APPLIED} adalah baik dan masuk ke sistem langsung. Yang terakhir akan memutuskan semua pengguna daripada pelayan fail, maka juruteknik menolaknya. Alat itu pantas; penyemak mengetahui kegunaan sistem itu.</p>`,
    cam: { target: [ST.review - 0.8, 2.2, 0], az: 0, el: 10, dist: 46 }, lit: 'reviewer', look: {}, scene: 'review',
    fig: "Setiap cadangan disemak",
  },
  {
    kicker: '1.5', title: "Pengesanan lebih pantas, lebih tepat", sub: "berjuta peristiwa, beberapa amaran",
    body: `
      <p class="lede">Daripada berjuta peristiwa digital yang berlaku pada rangkaian setiap hari, sebahagiannya berkemungkinan mewakili penyerang yang sedang bekerja. Manusia tidak dapat memeriksa semuanya dengan teliti.</p>
      <p>Rangkaian hipotesis merekod ${n0(M.EVENTS)} peristiwa sehari. Penganalisis yang meneliti satu seminit meliputi ${M.PER_SHIFT} dalam syif ${M.SHIFT_H} jam: ${n0(M.DAYS_ALL)} syif untuk peristiwa sehari.</p>
      <p>Alat berkuasa AI boleh <b>dilatih</b> untuk menganalisis peristiwa digital dengan cepat dan mengasingkan yang berkemungkinan berniat jahat daripada yang tidak berbahaya. Jika alat itu membenderakan ${(M.FLAG_RATE * 100).toFixed(2)}% daripadanya, itu ${n0(M.FLAGGED)} sehari: satu syif seorang penganalisis.</p>
      <p>Alat itu boleh diprogramkan untuk <b>memberi amaran</b> kepada kakitangan keselamatan siber manusia apabila aktiviti yang berkemungkinan berniat jahat dikesan, atau mengambil <b>tindakan pembetulan tertentu</b> berdasarkan jenisnya: dalam rajah, menyekat alamat ${M.BLOCKED_IP}.</p>
      <p>Jadi pasukan pengesanan dan tindak balas ancaman menangkap aktiviti berniat jahat dan campur tangan dengan cepat, mencegah kehilangan, bahaya, kerosakan dan kemusnahan kepada infrastruktur dan data digital.</p>`,
    cam: { target: [ST.triage - 2.4, 1.6, 0], az: 0, el: 14, dist: 46 }, lit: 'sorter', look: {}, scene: 'triage',
    fig: "Peristiwa diasingkan kepada amaran",
  },
];
function D() { return `${M.D_WORDS.length} perkataan × ${M.D_NUMS.length} nombor (${M.D_NUMS.join(', ')}) × ${M.D_SYMS.length} simbol (${M.D_SYMS.join(' ')})`; }

const at = (s, k) => M.U(s, k);
export const PLATES = {
  target: { text: "Sasaran: seorang dan sebuah komputer riba. Setiap jalan berfungsi melalui orang itu, kata laluan, atau rangkaian.", facts: () => [['avenues', M.AVENUES.length]] },
  adversary: { text: "Penyerang: mencuba jalan masuk yang paling mudah.", facts: s => [['now', M.AVENUES[M.openAt(at(s, 'open')).k][2]]] },
  msg: { text: "Kejuruteraan sosial: mesej yang direka supaya sasaran mengklik, memuat turun atau mendedahkan.", facts: () => [["topik unit", '1.1']] },
  login: { text: "Pengesahan lemah: alat automatik meneka sehingga kata laluan berjaya.", facts: () => [["topik unit", '1.2']] },
  wifi: { text: "Wi-Fi awam: rangkaian bernama seperti kafe, dikendalikan oleh penyerang.", facts: () => [['real', `“${M.SSID.real}”`], ['fake', `“${M.SSID.twin}”`]] },
  seadv: { text: "Penyerang bekerja pada tingkah laku sasaran dengan taktik psikologi.", facts: () => [['tactics', "ugutan, kesegeraan"]] },
  victim: { text: "Sasaran diminta mengambil satu tindakan.", facts: () => M.ACTIONS.map((a, i) => [`${i + 1}`, a]) },
  channels: { text: "Kejuruteraan sosial sering dilakukan melalui e-mel, mesej teks atau mesej media sosial; ia juga boleh dilakukan secara bersemuka.", facts: s => [['now', M.CHANNELS[M.seAt(at(s, 'se')).k][1]]] },
  action: { text: "Apa yang penyerang mahu: maklumat (elicitation), muat turun berniat jahat, atau klik pada pautan berniat jahat.", facts: s => [['now', M.ACTIONS[M.seAt(at(s, 'se')).k]]] },
  email: { text: "E-mel pancingan data hipotesis. Perkhidmatan dan kedua-dua domain adalah rekaan (.example dikhaskan untuk contoh).", facts: () => [['sender', 'papertrai1-support.example'], ["domain sebenar", 'papertrail.example']] },
  cuetags: { text: "Penunjuk: kesegeraan dan ugutan (taktik), pengirim menyerupai dan pautan menyerupai.", facts: s => { const c = M.CUES[M.cuesAt(at(s, 'cues')).k]; return [['cue', c.kind], ['what', c.what]]; } },
  clock: { text: "Kesegeraan: sebab untuk bertindak sekarang, sebelum berhenti menyemak.", facts: () => [['deadline', `${M.DEADLINE_H} hours`]] },
  victim2: { text: "Mangsa menyerahkan sesuatu: maklumat, kod, atau klik yang menjalankan perisian hasad.", facts: s => [['now', M.IMPACTS[M.impactAt(at(s, 'impact')).k]]] },
  adv2: { text: "Penyerang kemudian bertindak sebagai mangsa.", facts: () => [["jawapan cabaran", M.CHALLENGE.a], ["kod sekali guna", M.OTP]] },
  account: { text: "Akaun mangsa: soalan cabaran dan kod sekali guna berdiri di antaranya dengan penyerang, sehingga mangsa menyerahkannya.", facts: () => [['challenge', M.CHALLENGE.q]] },
  handed: { text: "Apa yang diserahkan menentukan kesannya: penyamaran, log masuk sebagai mangsa, atau peranti yang menjalankan perisian hasad.", facts: () => [['information', M.INFO.map(([k]) => k).join(', ')], ['code', M.OTP], ['malware', M.MALWARE]] },
  logbook: { text: "Log log masuk akaun hipotesis: hari dan waktu, alamat IP, peranti, hasil.", facts: () => [['entries', M.LOG.length], ['failed', M.LOG.filter(e => !e.ok).length]] },
  burst: { text: "Tanda serangan kata laluan dalam talian, semuanya serentak: banyak kegagalan dalam masa singkat, pada waktu luar biasa, daripada peranti tidak dikenali.", facts: () => [["alamat IP", M.ATTACK.ip], ["percubaan gagal", M.failsFrom(M.ATTACK.ip)], ['over', `${M.BURST_S} s`], ['then', "satu kejayaan"]] },
  known: { text: "Log masuk pemilik sendiri: satu komputer riba yang dikenali, pada waktu petang dan hujung minggu.", facts: () => [["alamat IP", M.HOME.ip], ['device', "komputer riba yang dikenali"]] },
  personal: { text: "Maklumat peribadi yang dikumpul tentang sasaran (hipotesis).", facts: () => [['pet', M.TARGET.pet], ['sister', M.TARGET.sister], ['born', `${M.TARGET.month}/${M.TARGET.born}`]] },
  pattern: { text: "Corak biasa: satu atau dua perkataan, nombor dua digit (selalunya tahun), aksara khas di hujung.", facts: () => [['example', M.SECRET]] },
  dictionary: { text: "Setiap gabungan perkataan, nombor dan simbol biasa sasaran.", facts: () => [['candidates', M.DICT.length], ["yang betul", `number ${M.HIT + 1}`]] },
  tool: { text: "Alat automatik menghantar satu calon demi satu.", facts: s => { const d = M.dictAt(at(s, 'dict')); return [["tekaan setakat ini", d.open ? M.HIT + 1 : Math.max(0, d.guess + 1)]]; } },
  tlogin: { text: "Log masuk sasaran. Ia terbuka kepada tekaan yang sepadan.", facts: s => [['state', M.dictAt(at(s, 'dict')).open ? `dibuka oleh ${M.SECRET}` : 'locked']] },
  kpattern: { text: `Corak biasa: ${KP.how}.`, facts: () => [['possible', sci(KP.count)], ["masa purata", time(M.avgSeconds(KP))]] },
  kphrase: { text: `Frasa laluan lima perkataan rawak: ${KF.how.replace(/<[^>]+>/g, '')}.`, facts: () => [['possible', sci(KF.count)], ["masa purata", time(M.avgSeconds(KF))]] },
  krandom: { text: "Enam belas aksara rawak, seperti yang dijana pengurus kata laluan.", facts: () => [['possible', sci(KR.count)], ["masa purata", time(M.avgSeconds(KR))]] },
  form: { text: "Log masuk dengan MFA: kata laluan, kemudian kod sekali guna.", facts: s => { const m = M.mfaAt(at(s, 'mfa')); return [['who', m.side ? 'owner' : 'adversary'], ['result', m.end > 0.5 ? (m.side ? "berjaya log masuk" : 'denied') : '…']]; } },
  mfaadv: { text: "Penyerang dengan kata laluan yang dicuri. Tanpa faktor kedua, itu tidak mencukupi.", facts: () => [['has', 'password'], ['lacks', "kod"]] },
  owner: { text: "Pemilik mempunyai kedua-dua faktor: kata laluan dan telefon yang menerima kod.", facts: () => [['code', M.MFA_CODE]] },
  factor: { text: "Faktor kedua: kod sekali guna yang dihantar ke telefon pemilik, bukti identiti tambahan.", facts: () => [['code', M.MFA_CODE]] },
  system: { text: "Sistem dengan kelemahan yang diketahui, dan satu yang tidak didokumenkan.", facts: () => [['known', M.KNOWN_VULNS], ['undocumented', 1]] },
  zeroday: { text: "Zero day: kelemahan yang tidak didokumenkan, ditemui oleh penyerang berkemahiran tinggi.", facts: () => [['documented', 'no']] },
  lowskill: { text: "Berkemahiran rendah: bergantung pada alat buatan orang lain, dibeli dalam talian, yang mengeksploitasi kelemahan yang diketahui.", facts: () => [['tool', 'bought'], ['target', "kelemahan yang diketahui"]] },
  highskill: { text: "Berkemahiran tinggi: mencipta atau mengubah suai alat untuk menyesuaikan diri dengan pertahanan baharu, dan boleh menemui zero day.", facts: () => [['tool', "dibina atau diubah suai"], ['target', "zero day juga"]] },
  twinlaptop: { text: "Komputer riba pelanggan: ia menyertai rangkaian yang diberitahu kepadanya, mengikut nama.", facts: () => M.NEARBY.map((n, i) => [`network ${i + 1}`, n]) },
  realap: { text: "Titik akses sebenar kafe (hipotesis).", facts: () => [['SSID', M.SSID.real]] },
  eviltwin: { text: "Kembar jahat: titik akses penyerang sendiri dengan SSID yang serupa. Semua yang dihantar melaluinya boleh ditangkap.", facts: () => [['SSID', M.SSID.twin], ["berbeza oleh", "satu tanda sempang"]] },
  internet: { text: "Seluruh Internet yang lain: kembar menyampaikan trafik, jadi mangsa tidak perasan apa-apa.", facts: () => [] },
  traffic: { text: "Paket HTTPS kekal tertutup: penyerang tidak dapat membacanya. Pertanyaan DNS yang tidak disulitkan boleh dibaca.", facts: s => { const u = at(s, 'twin'); let k = -1; for (let j = 0; j < M.TWIN_PK; j++) if (M.twinPacket(u, j) >= 0) k = j; return [['packet', k < 0 ? '—' : M.isHttps(k) ? "HTTPS: tidak boleh dibaca" : `DNS: ${M.DNSQ}`]]; } },
  jamnet: { text: "Rangkaian wayarles: titik akses dan peranti penggunanya.", facts: s => [['traffic', M.jamAt(at(s, 'jam')).jam > 0.5 ? 'blocked' : 'flowing']] },
  jammer: { text: "Pengacau membanjiri kawasan dengan isyarat EM yang kuat dalam julat frekuensi rangkaian: penafian perkhidmatan.", facts: s => [['jamming', M.jamAt(at(s, 'jam')).jam > 0.5 ? 'on' : 'off']] },
  building: { text: "Bangunan sasaran. Isyarat rangkaian kakitangannya meluas melepasi dinding (berlorek).", facts: () => [['SSID', M.BEACON.ssid], ['security', M.BEACON.security]] },
  wardriver: { text: "War driver memandu mengelilingi sasaran, mendengar beacon.", facts: s => { const p = M.lapPoint(at(s, 'jam')); return [['beacon', M.heard(p) ? 'heard' : "tidak didengar"], ["bahagian pusingan yang didengar", `${Math.round(M.HEARD_FRAC * 100)}%`]]; } },
  hops: { text: "Laluan trafik anda ke laman web: titik akses kafe, penyedia perkhidmatan, pelayan VPN.", facts: () => M.VPN_HOPS.map(([, n], i) => [`${i + 1}`, n]) },
  tunnel: { text: "VPN menyulitkan semua trafik sehingga sistem pengendali VPN.", facts: () => [["disulitkan melepasi", "kafe, penyedia perkhidmatan"], ["boleh dibaca di", "pelayan VPN"]] },
  vpnpk: { text: "Trafik anda: tertutup dalam terowong, boleh dibaca selepas pelayan VPN, termasuk oleh penyedia VPN.", facts: () => [] },
  posts: { text: "Siaran video awam: sampel suara yang boleh dikumpul sesiapa sahaja (hipotesis).", facts: () => [...M.SAMPLE_S.map((v, i) => [`post ${i + 1}`, `${v} s`]), ['total', `${M.VOICE_S} s`]] },
  voicetool: { text: "Alat berkuasa AI yang mencipta salinan digital suara daripada sampel.", facts: () => [] },
  fakecall: { text: "Suara klon menelefon saudara dan meminta wang.", facts: () => [["kedengaran seperti", "sasaran dengan tepat"]] },
  relative: { text: "Saudara mendengar suara yang dikenali, jadi suara itu tidak membuktikan apa-apa.", facts: () => [] },
  secret: { text: "Rahsia kongsi: perkataan atau frasa yang hanya diketahui mereka berdua, diminta dalam panggilan berisiko tinggi.", facts: () => [["klon mengetahuinya", 'no']] },
  llm: { text: "Model bahasa besar: dilatih pada set data besar, dan dalam sesetengah alat pada gesaan pengguna juga.", facts: s => [['step', M.LLM_STEPS[M.llmAt(at(s, 'llm')).k]]] },
  webpages: { text: "Halaman web yang mungkin menjadi data latihan. Satu telah ditanam dengan maklumat palsu.", facts: () => [['planted', M.FALSE_FACT]] },
  prompt: { text: "Gesaan pengguna dengan data peribadi, yang disimpan oleh sesetengah alat untuk latihan.", facts: () => [['typed', M.PROMPT_SECRET]] },
  llmadv: { text: "Penyerang mereka gesaan untuk menarik semula maklumat sensitif keluar.", facts: () => [] },
  phish: { text: "Pancingan data yang ditulis oleh LLM: fasih dalam sebarang bahasa, jadi perkataan yang janggal tidak lagi membongkarnya.", facts: () => M.LANGS.map(([l, t]) => [l, t]) },
  aitool: { text: "Alat berkuasa AI yang menyemak peraturan tembok api, kawalan akses, kod dan peraturan pengesanan.", facts: () => [['recommendations', M.RECS.length]] },
  reviewer: { text: "Orang yang berpengetahuan menyemak setiap cadangan sebelum digunakan.", facts: s => { const r = M.RECS[M.reviewAt(at(s, 'review')).k]; return [['reviewer', r.who], ['decision', r.ok ? 'approved' : 'rejected']]; } },
  production: { text: "Sistem langsung: hanya perubahan yang disemak dan diluluskan sampai kepadanya.", facts: () => [['applied', `${M.APPLIED} of ${M.RECS.length}`]] },
  rec: { text: "Satu cadangan dalam perjalanan.", facts: s => { const r = M.RECS[M.reviewAt(at(s, 'review')).k]; return [[r.kind, r.text]]; } },
  events: { text: "Peristiwa yang direkod rangkaian: log masuk, sambungan, bacaan fail (nombor hipotesis).", facts: () => [["sehari", n0(M.EVENTS)], ["syif penganalisis untuk membaca semuanya", n0(M.DAYS_ALL)]] },
  sorter: { text: "Alat berkuasa AI yang dilatih untuk mengasingkan peristiwa yang berkemungkinan berniat jahat daripada yang tidak berbahaya, dengan cepat.", facts: () => [['flagged', `${(M.FLAG_RATE * 100).toFixed(2)}%`], ["amaran sehari", n0(M.FLAGGED)]] },
  alerts: { text: "Peristiwa yang diasingkan sebagai berkemungkinan berniat jahat, dihantar sebagai amaran.", facts: () => [["sehari", n0(M.FLAGGED)]] },
  analyst: { text: "Penganalisis keselamatan: boleh meneliti beberapa ratus peristiwa sesyif, bukan berjuta.", facts: () => [["sesyif", M.PER_SHIFT]] },
  response: { text: "Tindakan pembetulan yang diambil alat itu sendiri bagi satu jenis aktiviti: menyekat sumber.", facts: () => [['blocked', M.BLOCKED_IP]] },
};
