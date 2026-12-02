// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program, value and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const num = v => v === null || v === undefined ? '' : (v < 0 ? '−' : '') + Math.abs(v);
// a listing on the page: the reference sheet's pseudocode, with chosen lines in red or blue
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const list = xs => xs.length < 3 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`;
const T = M.TICKET;
const avgTable = `<table class="data"><tr><th>input</th><th>jumlah selepas gelung</th><th>dipaparkan</th></tr>${M.AVG_SETS.map((s, j) => `<tr><td>${s.map(num).join(', ')}</td><td>${num(M.avgTrace(s).at(-1).total)}</td><td>${num(M.AVG_OUT[j])}</td></tr>`).join('')}</table>`;
const testTable = `<table class="data"><tr><th>umur (input)</th><th>dijangka</th><th>sebenar</th><th></th></tr>${M.TEST_ROWS.map(r => `<tr><td>${r.age}</td><td>$${r.want}</td><td>$${r.got}</td><td>${r.ok ? 'pass' : "<b>gagal</b>"}</td></tr>`).join('')}</table>`;
// the hand trace of findMax as written: one row per element
const maxRows = M.MAX_TR[0].filter(s => s.line === M.MAX_DEBUG);
const traceTable = `<table class="data"><tr><th>num</th><th>num &gt; max?</th><th>max selepas</th><th>DISPLAY memaparkan</th></tr>${maxRows.map((s, j) => `<tr><td>${num(s.num)}</td><td>${M.MAX_IN[j] > (j ? maxRows[j - 1].max : 0) ? 'true' : 'false'}</td><td>${num(s.max)}</td><td>${num(s.out.at(-1))}</td></tr>`).join('')}</table>`;
const [L0, L1, L2] = M.LANE_TR;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Pembangunan kreatif", sub: "kolaborasi, reka bentuk dan penyahpepijatan",
    body: `
      <p class="lede">Aturcara tidak ditulis dalam satu laluan. Ia disiasat, direka bentuk, dibina secara kasar, diuji, dan dikaji semula, pusingan demi pusingan, sehingga ia melakukan apa yang diperlukan penggunanya.</p>
      <p>Rajah menjalankan satu proses pembangunan yang biasa: <b>${list(M.PHASES)}</b>. Bola merah ialah kerja yang sedang dilakukan; di setiap stesen ia boleh menghantar pasukan kembali ke fasa terdahulu. Setiap pusingan menjadikan aturcara (biru) lebih lengkap: versi ${M.LAPS} selepas ${M.LAPS} pusingan.</p>
      <p>Proses boleh tersusun dan disengajakan, mengikut fasa dalam pelan, atau bersifat penerokaan, mencuba idea dan mengekalkan yang berkesan. Terdapat banyak proses; empat fasa ini lazim bagi kebanyakannya.</p>
      <p>Bab ini ialah Idea Besar 1 AP Computer Science Principles, <b>Pembangunan Kreatif</b>: ${M.EXAM.weight} daripada peperiksaan aneka pilihan. Ia merangkumi bekerja bersama (1.1), apa yang dilakukan oleh aturcara dan dengan input serta output apa (1.2), bagaimana aturcara direka bentuk, dibina dan didokumenkan (1.3), dan bagaimana ralat dijumpai dan dibaiki (1.4). Ia juga kerja bagi <b>tugasan prestasi Create</b>, halaman terakhir bab ini.</p>`,
    cam: { target: [ST.loop - 2.2, 0.1, 0], az: -6, el: 6, dist: 33 }, lit: 'artifact', look: {}, scene: 'loop',
    fig: "Proses pembangunan, pusingan demi pusingan",
  },
  {
    kicker: '1.1', title: "Inovasi pengkomputeran", sub: "dan perspektif yang memperbaikinya",
    body: `
      <p class="lede">Satu <b>inovasi pengkomputeran</b> mengandungi aturcara sebagai bahagian penting fungsinya.</p>
      <p>Ia boleh <b>fizikal</b>, seperti kereta pandu sendiri; <b>perisian pengkomputeran bukan fizikal</b>, seperti perisian penyuntingan gambar; atau <b>konsep pengkomputeran bukan fizikal</b>, seperti e-dagang.</p>
      <p>Inovasi diperbaiki melalui <b>kolaborasi</b>. Kolaborasi yang berkesan menghasilkan inovasi yang mencerminkan kepelbagaian bakat dan perspektif orang yang mereka bentuknya, dan <b>perspektif yang pelbagai membantu mengelakkan bias</b>: pasukan yang semua ahlinya berkongsi satu pengalaman cenderung membina untuk pengalaman itu.</p>
      <p>Rajah ialah pasukan hipotesis yang menyenaraikan kes yang mesti dikendalikan oleh aplikasinya. ${M.PEOPLE[0].name} seorang sahaja memikirkan ${M.ALONE} daripada ${M.CASES}. Tiga pembangun bersama-sama memikirkan ${M.TEAM}. Selebihnya datang daripada <b>merujuk kepada pengguna</b>: ${M.ALL} daripada ${M.CASES}.</p>
      <p>Itulah sebabnya perundingan dan komunikasi dengan pengguna penting. Maklumat yang dikumpulkan daripada bakal pengguna membantu pembangun memahami tujuan aturcara daripada pelbagai perspektif, dan membina aturcara yang menggabungkannya sepenuhnya.</p>`,
    cam: { target: [ST.persp - 0.4, -0.3, 0], az: -8, el: 6, dist: 32 }, lit: 'cases', look: {}, scene: 'persp',
    fig: "Perspektif, ditambah bersama",
  },
  {
    kicker: '1.1', title: "Bekerja bersama", sub: "pengaturcaraan berpasangan, alat dalam talian, kemahiran interpersonal",
    body: `
      <p class="lede">Kumpulan membangunkan inovasi dengan model kolaborasi yang biasa. Satu ialah <b>pengaturcaraan berpasangan</b>.</p>
      <p>Dua pengaturcara berkongsi satu komputer. <b>Pemandu</b> (merah) menaip kod; <b>juru arah</b> (biru) menyemak setiap baris semasa ditulis, mengesan kesilapan dan berfikir ke hadapan. Separuh jalan melalui rajah mereka bertukar: peranan mengikut papan kekunci, bukan orangnya. Aturcara yang mereka tulis ialah yang pada halaman seterusnya.</p>
      <p><b>Alat dalam talian</b> menyokong kolaborasi dengan membolehkan pengaturcara berkongsi idea dan dokumen serta memberi maklum balas padanya, sama ada mereka bekerja dalam bilik yang sama atau tidak.</p>
      <p>Pasukan yang berkesan mengamalkan <b>kemahiran interpersonal</b>, termasuk tetapi tidak terhad kepada:</p>
      <ul><li><b>komunikasi</b>: menyatakan dengan jelas apa yang anda lakukan dan mengapa, dan mendengar;</li>
      <li><b>pembinaan konsensus</b>: mencapai keputusan yang boleh disokong oleh seluruh pasukan;</li>
      <li><b>penyelesaian konflik</b>: menyelesaikan perselisihan tentang kerja tanpa merosakkan pasukan;</li>
      <li><b>rundingan</b>: mengimbangi kehendak ahli yang berbeza untuk mencapai persetujuan.</li></ul>`,
    cam: { target: [ST.pair, 0.0, 0], az: -10, el: 8, dist: 30 }, lit: 'pair', look: {}, scene: 'pair',
    fig: "Pemandu dan juru arah",
  },
  {
    kicker: '1.2', title: "Aturcara dan segmen kod", sub: "apa yang dilakukan oleh aturcara, dan bagaimana",
    body: `
      <p class="lede">Satu <b>aturcara</b> ialah koleksi pernyataan aturcara yang melaksanakan tugas tertentu apabila dijalankan oleh komputer. Aturcara sering dirujuk sebagai <b>perisian</b>.</p>
      ${pre(M.AVG)}
      <p>Satu <b>segmen kod</b> ialah koleksi pernyataan aturcara yang menjadi sebahagian daripada aturcara: di sini, gelung pada baris ${M.AVG_SEG[0] + 1}–${M.AVG_SEG[1] + 1} (biru dalam rajah).</p>
      <p>Aturcara boleh diperihalkan secara <b>umum</b>, mengikut apa yang dilakukannya: “ia memaparkan purata tiga nombor yang ditaip pengguna.” Atau <b>dengan lebih terperinci</b>, mengikut apa yang dilakukannya dan bagaimana pernyataannya melakukannya: “ia menetapkan <code>total</code> kepada 0; tiga kali, ia membaca nombor ke dalam <code>n</code> dan menambahnya kepada <code>total</code>; kemudian ia memaparkan <code>total / 3</code>.”</p>
      <p>Aturcara perlu <b>berfungsi untuk pelbagai input</b> dan situasi. Rajah menjalankannya dua kali:</p>
      ${avgTable}
      <p><b>Kelakuan</b>nya ialah cara ia berfungsi semasa pelaksanaan, selalunya diperihalkan mengikut cara pengguna berinteraksi dengannya: pengguna menaip tiga nombor, dan satu nombor muncul.</p>
      <p>Setiap inovasi mempunyai <b>tujuan</b>: menyelesaikan masalah, atau meneruskan minat melalui ekspresi kreatif. Pembangun yang memahami tujuan itu lebih mampu membangunkan aturcara.</p>`,
    cam: { target: [ST.prog - 0.6, 0.1, 0], az: -6, el: 5, dist: 33 }, lit: 'segment', look: {}, scene: 'prog',
    fig: "Satu aturcara, dijalankan pada dua set input",
  },
  {
    kicker: '1.2', title: "Input dan output", sub: "data masuk, data keluar, dalam pelbagai bentuk",
    body: `
      <p class="lede"><b>Input aturcara</b> ialah data yang dihantar kepada komputer untuk diproses oleh aturcara. <b>Output aturcara</b> ialah sebarang data yang dihantar dari aturcara ke peranti.</p>
      <p>Kedua-duanya wujud dalam pelbagai bentuk: <b>sentuhan</b> (satu sentuhan, satu getaran), <b>audio</b> (perkataan yang dituturkan, bunyi), <b>visual</b> (imej kamera, skrin) atau <b>teks</b>. Rajah menghantar satu input bagi setiap bentuk secara bergilir ke dalam aturcara, dan satu output bagi setiap bentuk keluar daripadanya.</p>
      <p>Input boleh datang daripada <b>pengguna</b> atau daripada <b>aturcara lain</b>; output teks di bahagian kanan bawah pergi kepada aturcara lain, yang menjadikannya input.</p>
      <p>Input biasanya mempengaruhi output yang dihasilkan aturcara. Dan output biasanya berdasarkan input aturcara <b>atau keadaan terdahulunya</b>: nilai yang telah disimpannya. Aturcara ini menyimpan kiraan (biru) input yang telah diterimanya, jadi sentuhan yang sama pada skrin boleh menghasilkan output yang berbeza pada kali kedua.</p>
      <p>Dalam aturcara purata pada halaman lepas, tiga panggilan kepada <code>INPUT()</code> ialah inputnya, dan <code>DISPLAY</code> menghantar outputnya ke skrin.</p>`,
    cam: { target: [ST.io, 0, 0], az: -6, el: 5, dist: 36 }, lit: 'data', look: {}, scene: 'io',
    fig: "Input masuk, output keluar",
  },
  {
    kicker: '1.2', title: "Peristiwa", sub: "pernyataan dijalankan apabila dicetuskan",
    body: `
      <p class="lede">Satu <b>peristiwa</b> dikaitkan dengan tindakan dan membekalkan data input kepada aturcara.</p>
      <p>Peristiwa dijana apabila kekunci ditekan, tetikus diklik, aturcara dimulakan, atau mana-mana tindakan lain yang ditakrifkan berlaku yang menjejaskan aliran pelaksanaan.</p>
      <p>Dalam <b>pengaturcaraan dipacu peristiwa</b>, pernyataan aturcara dilaksanakan apabila dicetuskan dan bukan melalui aliran kawalan berjujukan. Tiada apa-apa dijalankan baris demi baris dari atas: setiap peristiwa menjalankan prosedur yang mengendalikannya, dan aturcara menunggu peristiwa seterusnya.</p>
      ${pre(M.EV_LINES)}
      <p>Helaian rujukan peperiksaan tidak mempunyai sintaks peristiwa, jadi di sini setiap pengendali ialah prosedur dan persekitaran hipotesis memanggilnya apabila peristiwanya berlaku. Dalam rajah, aturcara bermula, butang diklik tiga kali, satu kekunci ditekan dan butang diklik sekali lagi. Nilai yang dipaparkan ialah ${M.EV_TRACE.at(-1).out.join(', ')}.</p>
      <p><code>count</code> kepunyaan seluruh aturcara, jadi output setiap klik bergantung pada peristiwa sebelumnya.</p>`,
    cam: { target: [ST.events - 0.2, 0.3, 0], az: -6, el: 5, dist: 34 }, lit: 'event', look: {}, scene: 'events',
    fig: "Peristiwa dan pengendalinya",
  },
  {
    kicker: '1.3', title: "Proses pembangunan", sub: "lelaran dan tokokan",
    body: `
      <p class="lede">Proses pembangunan boleh tersusun dan disengajakan, atau bersifat penerokaan. Terdapat banyak proses; kebanyakannya menggunakan fasa <b>menyiasat dan merefleksi</b>, <b>mereka bentuk</b>, <b>membuat prototaip</b> dan <b>menguji</b>.</p>
      <p>Proses yang <b>berlelaran</b> memerlukan penghalusan dan semakan berdasarkan maklum balas, ujian atau refleksi sepanjang proses. Ini mungkin memerlukan fasa terdahulu dikunjungi semula. Pada baris bawah, seluruh aturcara wujud sejak laluan pertama, secara kasar; setiap pusingan maklum balas (merah) menghantarnya kembali, dan setiap bahagian menjadi lebih lengkap.</p>
      <p>Proses yang <b>bertokokan</b> memecahkan masalah kepada bahagian yang lebih kecil dan memastikan setiap bahagian berfungsi sebelum menambahnya kepada keseluruhan. Pada baris atas, satu bahagian dibina dan diuji pada satu masa, dan menyertai keseluruhan hanya apabila ujiannya lulus.</p>
      <p>Keduanya bukan berlawanan. Kebanyakan pasukan melakukan kedua-duanya: mereka membina bahagian demi bahagian, dan menyemak semula setiap bahagian, dan keseluruhannya, apabila maklum balas tiba.</p>`,
    cam: { target: [ST.process - 0.2, 0, 0], az: -6, el: 5, dist: 34 }, lit: 'incremental', look: {}, scene: 'process',
    fig: "Tokokan dan lelaran",
  },
  {
    kicker: '1.3', title: "Penyiasatan dan reka bentuk", sub: "keperluan, spesifikasi, papan cerita, modul",
    body: `
      <p class="lede">Reka bentuk aturcara bermula dengan <b>penyiasatan</b>, untuk menentukan <b>keperluan</b>nya.</p>
      <p>Penyiasatan mengenal pasti kekangan aturcara, dan kebimbangan serta minat orang yang akan menggunakannya. Ia boleh dilakukan dengan ${list(M.INVESTIGATE.map(s => `<b>${s}</b>`))}.</p>
      <p><b>Keperluan aturcara</b> memerihalkan cara aturcara berfungsi, dan mungkin termasuk huraian interaksi pengguna yang mesti disediakannya. <b>Spesifikasi</b> aturcara mentakrifkan keperluannya. Bagi aplikasi hipotesis yang menempah bilik belajar perpustakaan: ${M.REQS.map((r, j) => `(${j + 1}) ${r.toLowerCase().replace(/\.$/, '')}`).join('; ')}.</p>
      <p><b>Fasa reka bentuk</b> menggariskan cara menyempurnakan spesifikasi. Ia mungkin termasuk:</p>
      <ul>${M.DESIGN.map(d => `<li>${d}</li>`).join('')}</ul>
      <p>Rajah melukis dua daripadanya: <b>papan cerita</b> antara muka, satu skrin bagi setiap langkah, dengan ketukan pengguna membawa mereka dari skrin ke skrin; dan aturcara yang disusun ke dalam <b>modul</b>, satu bagi setiap keperluan.</p>`,
    cam: { target: [ST.design - 1.1, 0.4, 0], az: -6, el: 5, dist: 36 }, lit: 'storyboard', look: {}, scene: 'design',
    fig: "Daripada penyiasatan kepada reka bentuk",
  },
  {
    kicker: '1.3', title: "Dokumentasi", sub: "dan mengakui kod daripada orang lain",
    body: `
      <p class="lede"><b>Dokumentasi aturcara</b> ialah huraian bertulis tentang fungsi segmen kod, peristiwa, prosedur atau aturcara, dan tentang cara ia dibangunkan.</p>
      <p><b>Komen</b> ialah satu bentuk dokumentasi yang ditulis ke dalam aturcara untuk dibaca oleh manusia; ia tidak menjejaskan cara aturcara berjalan. Tidak semua persekitaran pengaturcaraan menyokong komen, dan helaian rujukan peperiksaan tidak mempunyainya, jadi dalam rajah dokumentasi setiap prosedur diletakkan di sebelahnya.</p>
      ${pre(M.DOC_LINES, { b: [M.DOC_ACK[0], M.DOC_ACK[0] + 1, M.DOC_ACK[0] + 2, M.DOC_ACK[0] + 3] })}
      <p><code>average([${M.DOC_EX.join(', ')}])</code> memulangkan ${M.average(M.DOC_EX)}. Dokumentasi ditulis <b>sepanjang pembangunan</b>: kad bagi <code>average</code> bertambah bersama kodnya. Ia membantu dalam membangunkan dan menyelenggara aturcara yang betul, bersendirian atau dalam pasukan, kerana pembaca seterusnya (selalunya penulis, kemudian) dapat melihat kegunaan setiap bahagian.</p>
      <p>Adalah penting untuk <b>mengakui</b> sebarang segmen kod yang dibangunkan secara kolaboratif atau oleh sumber lain. Pengakuan itu boleh berada dalam dokumentasi aturcara, dan harus termasuk <b>asal usul atau nama pengarang asal</b>. Dalam rajah, <code>isEven</code> (biru) datang daripada sumber lain, dan kadnya menyatakan sedemikian.</p>`,
    cam: { target: [ST.docs - 0.6, 0.6, 0], az: -6, el: 5, dist: 34 }, lit: 'docs', look: {}, scene: 'docs',
    fig: "Dokumentasi dan pengakuan",
  },
  {
    kicker: '1.4', title: "Ralat sintaks, masa larian dan logik", sub: "bila setiap satu menunjukkan dirinya",
    body: `
      <p class="lede">Tiga atur cara, setiap satu bertujuan memaparkan setiap markah dalam <code>[${M.SCORES.join(', ')}]</code>; setiap satu mempunyai satu kesilapan.</p>
      <p><b>Ralat sintaks</b> ialah kesilapan dalam atur cara apabila peraturan bahasa pengaturcaraan tidak dipatuhi. Dalam atur cara pertama, baris ${M.LANES[0].bad + 1} tiada kurungan penutup. Atur cara tidak berjalan langsung: tiada baris dijalankan, dan tiada apa-apa dipaparkan.</p>
      <p><b>Ralat masa larian</b> ialah kesilapan yang berlaku semasa atur cara dilaksanakan; setiap bahasa pengaturcaraan mentakrifkan ralat masa larian sendiri. Atur cara kedua menambah 1 pada <code>i</code> sebelum memaparkan, jadi ia memaparkan ${L1.out.join(' and ')}, kemudian meminta <code>scores[${M.SCORES.length + 1}]</code>. Pada lembaran rujukan, indeks yang kurang daripada 1 atau lebih besar daripada panjang senarai ialah ralat, dan atur cara ditamatkan.</p>
      <p><b>Ralat logik</b> ialah kesilapan dalam algoritma atau atur cara yang menyebabkannya berkelakuan secara salah atau tidak dijangka. Atur cara ketiga mengulang satu kali terlalu sedikit. Tiada apa-apa yang menghentikannya: ia berjalan hingga akhir, tetapi hanya memaparkan ${L2.out.length} daripada ${M.SCORES.length} markah. Hanya dengan membandingkan outputnya dengan output yang dijangka, ralat itu kelihatan.</p>
      ${pre(M.LANES[2].lines, { r: [M.LANES[2].bad] })}
      <p>Setelah dibetulkan, baris 3 ialah <code>REPEAT LENGTH(scores) TIMES</code>.</p>`,
    cam: { target: [ST.errors - 0.3, 0.2, 0], az: -4, el: 4, dist: 40 }, lit: 'runtime', look: {}, scene: 'errors',
    fig: "Tiga jenis ralat",
  },
  {
    kicker: '1.4', title: "Ralat limpahan", sub: "nombor di luar julat",
    body: `
      <p class="lede">Satu <b>ralat limpahan (overflow)</b> berlaku apabila komputer cuba mengendalikan nombor yang berada di luar julat nilai yang ditakrifkan.</p>
      <p>Banyak bahasa pengaturcaraan menyimpan integer dalam bilangan bit yang tetap, yang menghadkan julat nilai. Ambil bahasa hipotesis yang menyimpan nombor bulat dalam ${M.BITS} bit: yang terbesar yang boleh disimpannya ialah ${M.bits(M.BIG)}, iaitu ${M.BIG}.</p>
      <p>Rajah mengira naik dari ${M.OV_FROM}. Setiap langkah membalikkan bit yang berubah. Pada ${M.BIG}, menambah 1 memerlukan bit kelima (${M.BIG + 1} ialah ${(M.BIG + 1).toString(2)}), dan stor hanya mempunyai ${M.BITS}: satu limpahan. Apa yang berlaku seterusnya bergantung pada bahasa: ada yang berhenti dengan ralat, yang lain mengekalkan bit yang muat dan meneruskan dengan nilai yang salah (di sini, 0).</p>
      <p>Bahasa sebenar menggunakan lebih banyak bit, jadi hadnya jauh lebih besar, tetapi ia tetap had. Bahasa pada helaian rujukan peperiksaan berbeza: di sana, saiz integer hanya dihadkan oleh memori komputer.</p>`,
    cam: { target: [ST.overflow - 1.0, 0.2, 0], az: -10, el: 8, dist: 24 }, lit: 'overflow', look: {}, scene: 'overflow',
    fig: "Stor 4-bit melimpah",
  },
  {
    kicker: '1.4', title: "Pengujian", sub: "input yang ditakrifkan, output yang dijangka",
    body: `
      <p class="lede"><b>Pengujian</b> menggunakan input yang ditentukan untuk memastikan sesuatu algoritma atau aturcara menghasilkan keputusan yang dijangkakan. Pengaturcara menggunakan keputusan itu untuk menyemaknya semula.</p>
      <p><b>Keperluan</b> sebuah panggung hipotesis: bagi umur di bawah ${T.child}, atau ${T.senior} dan ke atas, harga tiket ialah $${T.low}; semua orang lain membayar $${T.full}. Keperluan inilah yang memberitahu penguji input mana yang perlu dicuba dan apa yang dijangkakan bagi setiap satu.</p>
      ${pre(M.PRICE_LINES, { r: [M.PRICE_BAD] })}
      <p>Input ujian yang baik menunjukkan <b>keputusan jangkaan yang berbeza</b> dan terletak <b>pada atau tepat di luar nilai ekstrem</b> (minimum dan maksimum) data input, iaitu tempat kesilapan sering berlaku: di sini ${T.child - 1} dan ${T.child} di kedua-dua belah satu sempadan, ${T.senior - 1} dan ${T.senior} di kedua-dua belah sempadan yang satu lagi, serta umur terkecil, 0.</p>
      ${testTable}
      <p>Ujian pada ${M.FAILS.join(', ')} gagal: kod itu menulis <code>age ≥ ${T.senior - 1}</code> sedangkan keperluan bermaksud <code>age ≥ ${T.senior}</code>, iaitu ralat logik. Ujian pada umur biasa seperti 40 tidak akan menemuinya.</p>`,
    cam: { target: [ST.testing - 0.6, 0.3, 0], az: -5, el: 5, dist: 34 }, lit: 'tests', look: {}, scene: 'testing',
    fig: "Kes ujian untuk price(age)",
  },
  {
    kicker: '1.4', title: "Mencari dan membetulkan ralat", sub: "penjejakan, visualisasi, penyahpepijatan, paparan",
    body: `
      <p class="lede">Cara berkesan untuk mencari dan membetulkan ralat: <b>kes ujian</b>, <b>penjejakan tangan</b>, <b>visualisasi</b>, <b>penyahpepijat</b>, dan <b>menambah pernyataan output tambahan</b>.</p>
      <p><code>findMax</code> sepatutnya memulangkan nombor terbesar dalam sebuah senarai. Apabila diuji pada <code>[${M.MAX_IN.join(', ')}]</code>, ia memulangkan ${num(M.MAX_RET[0])}, bukan ${num(M.MAX_WANT)}. Untuk mengetahui sebabnya, pengaturcara menambah <code>DISPLAY(max)</code> dalam gelung (biru): satu pernyataan output tambahan.</p>
      ${pre(M.MAX_LINES, { r: [M.MAX_BAD], b: [M.MAX_DEBUG] })}
      <p><b>Penjejakan tangan</b> bagi aturcara itu, satu baris bagi setiap elemen:</p>
      ${traceTable}
      <p><code>max</code> tidak pernah berubah: tiada elemen yang lebih besar daripada 0. <b>Penyahpepijat</b> menunjukkan perkara yang sama dengan menjeda aturcara dan memaparkan pemboleh ubahnya (sel dalam rajah, satu <b>visualisasi</b> keadaannya). Ralat itu terdapat pada baris ${M.MAX_BAD + 1}: <code>max</code> bermula pada 0, lebih besar daripada setiap elemen dalam senarai yang semuanya negatif.</p>
      <p>Pembetulannya ialah <code>${esc(M.MAX_FIX.trim())}</code>: mulakan daripada satu elemen dalam senarai. Larikan semula, output tambahan menunjukkan ${M.MAX_TR[1].at(-1).out.map(num).join(', ')}, dan ia memulangkan ${num(M.MAX_RET[1])}. Kemudian <code>DISPLAY</code> tambahan itu dibuang.</p>`,
    cam: { target: [ST.debug - 1.4, 0.4, 0], az: -5, el: 5, dist: 35 }, lit: 'maxout', look: {}, scene: 'debug',
    fig: "Menyahpepijat findMax",
  },
  {
    kicker: '1.1–1.4', title: "Tugasan prestasi Create", sub: "aturcara anda sendiri, dan soalan tentangnya",
    body: `
      <p class="lede"><b>Tugasan prestasi Create</b> ialah bab ini yang dipraktikkan: sebuah aturcara pilihan anda sendiri, dibangunkan dengan proses, dokumentasi dan pengujian daripada 1.1–1.4.</p>
      <p>Anda menghantar tiga perkara dalam <b>AP Digital Portfolio</b>: <b>kod aturcara</b> anda, sebuah <b>video</b> aturcara itu berjalan, dan sebuah <b>Rujukan Projek Peribadi (PPR)</b>. Anda diberi sekurang-kurangnya ${M.EXAM.ptHours} jam masa kelas untuknya. Aturcara anda mesti mengandungi unsur tertentu, seperti senarai dan prosedur.</p>
      <p>Pada hari peperiksaan datang <b>jawapan bertulis</b>: ${M.EXAM.wrMin} minit, ${M.EXAM.wrQs} soalan tentang kod dalam PPR anda sendiri, yang boleh anda lihat semasa menjawab.</p>
      <ul>${M.WR.map(w => `<li>${w.replace(/^(WR [^:]+):/, '<b>$1</b>:')}</li>`).join('')}</ul>
      <p>Tugasan dan jawapan bertulis bersama-sama merupakan ${M.EXAM.ptShare} daripada skor AP; peperiksaan aneka pilihan (${M.EXAM.mcq} soalan dalam ${M.EXAM.mcqMin} minit) ialah ${M.EXAM.mcqShare} yang selebihnya.</p>
      <p>Oleh itu soalan bab ini kembali tentang aturcara anda sendiri: apakah tujuan dan fungsinya, apakah input dan outputnya, apa yang anda uji dan dengan input yang mana, dan apakah ralat yang anda temui dan betulkan.</p>`,
    cam: { target: [ST.create - 0.2, 0.2, 0], az: -6, el: 5, dist: 34 }, lit: 'written', look: {}, scene: 'create',
    fig: "Dihantar, kemudian dijawab",
  },
];

const lp = s => M.loopAt(M.U(s, 'loop'));
const pg = s => M.progAt(M.U(s, 'prog'));
const ev = s => M.eventsAt(M.U(s, 'events'));
const ov = s => M.overflowAt(M.U(s, 'overflow'));
const dbg = s => M.debugAt(M.U(s, 'debug'));
export const PLATES = {
  phases: { text: `Satu proses pembangunan yang lazim: ${list(M.PHASES)}. Mana-mana fasa boleh menghantar kerja itu kembali ke fasa yang lebih awal.`, facts: s => [["fasa kini", lp(s).fade > 0.5 ? '—' : M.PHASES[lp(s).phase]], ['lap', `${lp(s).lap + 1} of ${M.LAPS}`]] },
  work: { text: "Kerja yang sedang dilakukan, berpindah dari fasa ke fasa. Maklum balas daripada pengujian dan refleksi menghantarnya berpusing semula.", facts: s => [['phase', M.PHASES[lp(s).phase]]] },
  artifact: { text: "Aturcara itu, lebih lengkap selepas setiap pusingan: prototaip kasar dahulu, diperhalusi oleh apa yang ditemui oleh pengujian dan refleksi.", facts: s => [["versi dibina", `${Math.floor(lp(s).built + 0.001)} of ${M.LAPS}`]] },
  cases: { text: `${M.CASES} keperluan dan situasi yang mesti dikendalikan oleh sebuah apl hipotesis (biru setelah seseorang memikirkannya).`, facts: () => [["seorang pembangun", `${M.ALONE} of ${M.CASES}`], ["tiga orang pembangun", `${M.TEAM} of ${M.CASES}`], ["dengan pengguna dirujuk", `${M.ALL} of ${M.CASES}`]] },
  team: { text: "Tiga pembangun yang berlainan pengalaman, dan pengguna yang mereka rujuk. Setiap seorang menambah kes yang terlepas oleh yang lain: perspektif yang pelbagai membantu mengelakkan bias.", facts: () => M.PEOPLE.map(p => [p.name, `${p.sees.length} cases`]) },
  desk: { text: "Satu komputer, satu papan kekunci, dikongsi oleh pasangan itu.", facts: s => [["baris ditulis", `${M.pairAt(M.U(s, 'pair')).lines} of ${M.PAIR_LINES.length}`]] },
  pair: { text: "Pengaturcaraan berpasangan: pemandu menulis, navigator menyemak setiap baris dan berfikir ke hadapan. Mereka bertukar peranan secara kerap.", facts: s => [["memandu sekarang", M.pairAt(M.U(s, 'pair')).swap < 0.5 ? 'A' : 'B']] },
  program: { text: "Sebuah aturcara: pernyataan yang melaksanakan tugas tertentu apabila dilarikan. Aturcara ini memaparkan purata tiga nombor yang ditaip oleh pengguna.", facts: () => [['statements', `${M.AVG.length} lines`]] },
  segment: { text: "Satu segmen kod: pernyataan yang menjadi sebahagian daripada aturcara. Yang ini ialah gelung yang membaca tiga input dan menyimpan jumlah berjalan.", facts: () => [['lines', `${M.AVG_SEG[0] + 1}–${M.AVG_SEG[1] + 1}`]] },
  vars: { text: "Pemboleh ubah semasa aturcara berjalan: total, jumlah berjalan, dan n, input yang baru dibaca.", facts: s => { const g = pg(s), t = g.k >= 0 ? g.tr[g.k] : null; return [['total', t ? num(t.total) : '—'], ['n', t && t.n !== null ? num(t.n) : '—']]; } },
  avgio: { text: "Inputnya, ditaip oleh pengguna dan dibaca oleh INPUT(); outputnya, dipaparkan pada skrin.", facts: s => { const g = pg(s); return [['inputs', M.AVG_SETS[g.run].map(num).join(', ')], ['output', num(M.AVG_OUT[g.run])]]; } },
  ioprog: { text: "Sebuah aturcara yang menerima input dan menghantar output. Ia menyimpan kiraan input yang diterima: outputnya bergantung pada keadaan tersimpan itu, bukan hanya pada input.", facts: s => [['count', `${M.ioAt(M.U(s, 'io')).count}`]] },
  inputs: { text: "Input, dalam pelbagai bentuk: sentuhan, audio, visual dan teks. Input boleh datang daripada pengguna atau daripada aturcara lain.", facts: () => M.INS.map(([f, d]) => [f, d]) },
  outputs: { text: "Output: data yang dihantar daripada aturcara ke sesuatu peranti, dalam bentuk yang sama.", facts: () => M.OUTS.map(([f, d]) => [f, d]) },
  data: { text: "Data yang bergerak: input kepada aturcara untuk diproses, output daripadanya ke sesuatu peranti.", facts: s => { const k = M.ioAt(M.U(s, 'io')).k; return [['input', `${M.INS[k][0]}: ${M.INS[k][1]}`], ['output', `${M.OUTS[k][0]}: ${M.OUTS[k][1]}`]]; } },
  handlers: { text: "Tiga prosedur, masing-masing dilarikan apabila peristiwanya berlaku dan bukan mengikut tertib dari atas: pengaturcaraan dipacu peristiwa.", facts: () => Object.entries(M.HANDLERS).map(([e, h]) => [M.EV_NAME[e], M.EV_LINES[h.at].replace('PROCEDURE ', '')]) },
  sources: { text: "Tindakan yang menjana peristiwa: aturcara bermula, klik tetikus, tekanan kekunci.", facts: () => [["peristiwa dalam gelung", `${M.EVENTS.length}`]] },
  event: { text: "Satu peristiwa: dikaitkan dengan satu tindakan, ia membekalkan input kepada aturcara dan mencetuskan pengendalinya.", facts: s => { const e = ev(s); return [['event', e.k >= 0 ? `${e.k + 1}: ${M.EV_NAME[e.e]}` : '—']]; } },
  evstate: { text: "count, yang dikongsi oleh setiap pengendali, dan nilai yang telah dipaparkan setakat ini.", facts: s => { const e = ev(s), c = e.cnt >= 0 ? M.EV_TRACE[e.cnt] : null, t = e.set >= 0 ? M.EV_TRACE[e.set] : null; return [['count', c ? num(c.count) : '—'], ['displayed', t ? t.out.map(num).join(' ') : '—']]; } },
  incremental: { text: "Tokokan: masalah dipecahkan kepada bahagian; setiap bahagian dibuat berfungsi, dan diuji, sebelum digabungkan ke dalam keseluruhan.", facts: s => { const p = M.processAt(M.U(s, 'process')); return [['piece', p.k >= 0 ? M.MODULES[p.k] : '—']]; } },
  iterative: { text: "Lelaran: seluruh aturcara, diperhalusi dan disemak semula pada setiap pusingan selepas maklum balas, pengujian atau refleksi.", facts: s => { const p = M.processAt(M.U(s, 'process')); return [['pass', p.k >= 0 ? `${p.k + 1} daripada 4` : '—']]; } },
  feedback: { text: "Maklum balas: apa yang ditemui oleh pengujian, pengguna dan refleksi, yang menghantar kerja kembali ke fasa yang lebih awal.", facts: () => [] },
  investigate: { text: "Penyiasatan: mencari keperluan, kekangan, serta kebimbangan dan kepentingan orang yang akan menggunakan aturcara itu.", facts: () => M.INVESTIGATE.map((m, j) => [`${j + 1}`, m]) },
  spec: { text: "Spesifikasi: ia menentukan keperluan, yang menerangkan bagaimana aturcara mesti berfungsi dan interaksi yang mesti disediakannya.", facts: () => M.REQS.map((r, j) => [`R${j + 1}`, r]) },
  storyboard: { text: "Papan cerita: antara muka pengguna dilukis skrin demi skrin, mengikut tertib pengguna menemuinya.", facts: () => M.SCREENS.map((n, j) => [`screen ${j + 1}`, n]) },
  modules: { text: "Aturcara yang disusun kepada modul: komponen fungsian, satu bagi setiap keperluan.", facts: () => M.MODS.map((n, j) => [`R${j + 1}`, n]) },
  doccode: { text: "Dua prosedur. Yang pertama ditulis oleh pasukan; yang kedua (biru) diadaptasi daripada sumber lain.", facts: () => [['lines', `${M.DOC_LINES.length}`]] },
  docs: { text: "Dokumentasi: apa yang dilakukan oleh setiap prosedur dan bagaimana ia dibangunkan, ditulis semasa kod itu ditulis.", facts: () => M.DOCS.map((d, j) => [j ? 'isEven' : 'average', d.split(': ')[1]]) },
  source: { text: "Kod daripada sumber lain. Menggunakannya tidak mengapa; mengakuinya, dengan asal usul atau pengarang asalnya, adalah wajib.", facts: () => [["diakui dalam", "dokumentasi"]] },
  syntax: { text: "Ralat sintaks: peraturan bahasa dilanggar (kurungan tertinggal). Aturcara tidak berjalan langsung.", facts: () => [['displays', 'nothing']] },
  runtime: { text: "Ralat masa larian: ia berlaku semasa aturcara berjalan. Di sini indeks senarai melebihi hujung senarai lalu menghentikan aturcara.", facts: () => [["dipaparkan sebelum ia berhenti", L1.out.join(' ')]] },
  expect: { text: "Apa yang sepatutnya dipaparkan oleh ketiga-tiga aturcara: setiap skor, mengikut tertib.", facts: () => [['scores', M.SCORES.join(', ')]] },
  logic: { text: "Ralat logik: aturcara berjalan hingga akhir tetapi berkelakuan tidak betul. Hanya perbandingan dengan output jangkaan yang mendedahkannya.", facts: () => [['displays', L2.out.join(' ')], ['expected', M.SCORES.join(' ')]] },
  register: { text: `Storan ${M.BITS} bit memuatkan nombor bulat 0 hingga ${M.BIG}. Jubin biru ialah 1.`, facts: s => { const o = ov(s); return [['value', o.over ? `${M.BIG + 1} (tidak muat)` : `${o.v}`], ['bits', o.over ? (M.BIG + 1).toString(2) : M.bits(o.v)]]; } },
  overflow: { text: `${M.BIG} + 1 = ${M.BIG + 1}, yang memerlukan ${M.BITS + 1} bit: di luar julat yang boleh dimuatkan oleh storan itu.`, facts: () => [['largest', `${M.BIG} = ${M.bits(M.BIG)}`], ['next', `${M.BIG + 1} = ${(M.BIG + 1).toString(2)}`]] },
  pricecode: { text: "Prosedur yang diuji. Baris 3 mempunyai ralat logik pada sempadan warga emas.", facts: () => [['written', M.PRICE_LINES[M.PRICE_BAD].trim()], ["sepatutnya", M.PRICE_FIX.trim()]] },
  tests: { text: "Kes ujian: input yang ditentukan, masing-masing dengan output yang dijangkakan oleh keperluan. Biru lulus; merah gagal.", facts: () => [['tests', `${M.TESTS.length}`], ['failing', M.FAILS.join(', ')]] },
  maxcode: { text: "findMax, dengan DISPLAY tambahan (biru) ditambah untuk memerhati max berubah. Dalam larian kedua, baris 3 dibetulkan.", facts: s => [["baris 3", (dbg(s).run ? M.MAX_FIX : M.MAX_LINES[M.MAX_BAD]).trim()]] },
  numlist: { text: "Input ujian. Elemen yang sedang dilihat berwarna merah.", facts: () => [['numList', `[${M.MAX_IN.map(num).join(', ')}]`], ['largest', num(M.MAX_WANT)]] },
  maxvars: { text: "num dan max semasa prosedur berjalan: apa yang ditunjukkan oleh penyahpepijat apabila ia menjeda aturcara.", facts: s => { const d = dbg(s), t = d.k >= 0 ? d.tr[d.k] : null; return [['num', t && t.num !== null ? num(t.num) : '—'], ['max', t ? num(t.max) : '—']]; } },
  maxout: { text: "Apa yang ditunjukkan oleh DISPLAY(max) tambahan selepas setiap elemen: ralat dibuat kelihatan.", facts: () => [["seperti yang ditulis", M.MAX_TR[0].at(-1).out.map(num).join(' ')], ['fixed', M.MAX_TR[1].at(-1).out.map(num).join(' ')]] },
  submit: { text: "Tugasan prestasi Create: kod aturcara anda, video aturcara itu berjalan, dan Rujukan Projek Peribadi anda.", facts: () => [["masa kelas", `sekurang-kurangnya ${M.EXAM.ptHours} jam`]] },
  portfolio: { text: "AP Digital Portfolio, tempat tugasan itu dihantar.", facts: () => [["tugasan + jawapan bertulis", `${M.EXAM.ptShare} daripada skor`]] },
  written: { text: "Jawapan bertulis akhir kursus: soalan tentang kod dalam PPR anda sendiri, yang anda lihat semasa menjawab.", facts: () => [['time', `${M.EXAM.wrMin} minutes`], ['questions', `${M.EXAM.wrQs}`]] },
};
