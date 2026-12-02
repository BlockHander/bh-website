// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 1,000
const pct = x => `${Math.round(x * 100)}%`;
const G = M.GROW, O = M.OVER, N = M.NIGER;
const R = c => M.rni(c.cbr, c.cdr);
const country = name => M.COUNTRIES.find(c => c.name === name);
const US = country("Amerika Syarikat"), JP = country("Jepun");
const GROW_N = M.GROW_EX.N;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Populasi", sub: "bagaimana populasi tumbuh, mendatar, merosot dan berubah",
    body: `
      <p class="lede">Populasi ialah semua individu satu spesies yang hidup di satu kawasan. Saiznya berubah melalui kelahiran, kematian dan pergerakan masuk dan keluar, dan alam sekitar menentukan setakat mana ia boleh berkembang.</p>
      <p>Bab ini bermula dengan strategi: spesies dengan nic sempit atau luas, spesies yang menghasilkan banyak anak atau sedikit, dan lengkung kemandirian yang terhasil daripadanya. Kemudian ia beralih kepada had: muatan tampung, lebihan dan kematian mendadak, serta lengkung pertumbuhan berbentuk J dan S dengan sumber yang melimpah atau terhad.</p>
      <p>Separuh kedua menerapkan idea yang sama kepada manusia. Rajah menunjukkan tiga model gambar rajah struktur umur, setiap kumpulan umur meningkat satu jalur pada satu masa: dasar yang lebar bermakna populasi yang berkembang, dasar yang sempit bermakna populasi yang mengecil. Halaman terakhir mengukur kesuburan, kadar kelahiran dan kematian, kadar pertambahan semula jadi dan masa penggandaan, serta mengikuti sebuah negara melalui transisi demografi.</p>`,
    cam: { target: [ST.ages, -0.2, 0], az: 8, el: 10, dist: 44 }, lit: 'rapid', look: {}, scene: 'ages',
    fig: "Tiga populasi, tiga masa depan",
  },
  {
    kicker: '3.1', title: "Spesies generalis dan khusus", sub: "nic luas, nic sempit dan dunia yang berubah",
    body: `
      <p class="lede"><b>Nic</b> sesuatu spesies ialah peranannya dan keadaan yang diperlukannya: apa yang dimakannya, tempat tinggalnya, suhu yang ditoleransinya. Sesetengah nic luas, sesetengahnya sempit.</p>
      <p><b>Spesies khusus</b> mempunyai nic sempit. Ia memerlukan makanan atau habitat tertentu, dan menggunakannya dengan baik. Panda gergasi hampir tidak makan apa-apa selain buluh; koala makan daun eukalipsus. Dalam persekitaran yang stabil, spesies khusus berjaya, kerana hanya sedikit yang bersaing dengannya untuk apa yang paling dikuasainya.</p>
      <p><b>Spesies generalis</b> mempunyai nic luas. Rakun, tikus, koyote dan lipas makan banyak jenis makanan dan hidup di banyak habitat, termasuk bandar. Tiada satu kehilangan pun yang membuatnya kelaparan.</p>
      <p><b>Rajah.</b> Dua spesies model berkongsi sepuluh jenis makanan. Spesies khusus (merah) mendapat ${pct(Math.max(...M.DIET.spec))} makanannya daripada satu makanan; spesies generalis menyebarkan makanannya merentasi kesemua sepuluh. Kemudian kematian mendadak menghapuskan kebanyakan makanan yang menjadi sandaran spesies khusus (blok biru jatuh). Pada saat paling teruk spesies khusus hanya menemui ${pct(M.FOOD_LOW.spec)} makanan biasanya dan bilangannya turut merosot; spesies generalis masih menemui ${pct(M.FOOD_LOW.gen)}.</p>
      <p><b>Yang manakah lebih berjaya?</b> Spesies khusus diutamakan apabila keadaan kekal sama; spesies generalis diutamakan apabila persekitaran berubah, sama ada oleh kemarau, penyakit baharu, atau manusia membersihkan hutan. Itulah sebabnya spesies khusus lebih berkemungkinan menjadi terancam, dan spesies generalis lebih berkemungkinan menjadi spesies invasif yang berjaya.</p>`,
    cam: { target: [ST.niche - 0.2, -0.6, 0], az: -6, el: 8, dist: 42 }, lit: 'spec', look: {}, scene: 'niche',
    fig: "Spesies khusus dan generalis",
  },
  {
    kicker: '3.2', title: "Spesies terpilih-K dan terpilih-r", sub: "banyak anak dibiarkan kepada nasib, atau beberapa dibesarkan dengan penuh perhatian",
    body: `
      <p class="lede">Strategi pembiakan sesuatu spesies ialah satu pertukaran: tenaga untuk pembiakan boleh menghasilkan banyak anak kecil atau beberapa anak besar.</p>
      <p><b>Spesies terpilih-r</b> (r untuk kadar pertumbuhan) menghasilkan banyak anak kecil, matang awal, dan memberikan sedikit atau tiada penjagaan ibu bapa, jadi kebanyakan anak mati muda. Ramai yang membiak hanya sekali. Populasinya tumbuh pantas selepas gangguan dan sering melebihi lalu merosot. Serangga, tikus, rumpai, tiram dan banyak ikan ialah terpilih-r.</p>
      <p><b>Spesies terpilih-K</b> (K untuk muatan tampung) menghasilkan beberapa anak besar, matang lewat, membiak beberapa kali sepanjang hayat, dan melabur banyak dalam penjagaan ibu bapa. Populasinya kekal dekat muatan tampung dan ia pesaing yang kuat apabila sumber terhad. Gajah, ikan paus, kera besar dan manusia ialah terpilih-K.</p>
      <p><b>Rajah.</b> Dalam satu musim model, ibu bapa terpilih-r melepaskan ${M.RK.r.young} anak dan meninggalkannya; kebanyakannya dimakan atau kelaparan, dan ${M.RK.r.live} hidup. Ibu bapa terpilih-K membesarkan ${M.RK.K.young} anak di sisinya, dan kedua-duanya terselamat.</p>
      <p><b>Gangguan.</b> Populasi spesies terpilih-K pulih perlahan daripada kehilangan, jadi spesies terpilih-K lebih berisiko akibat perubahan habitat, pemburuan berlebihan dan spesies invasif. Spesies terpilih-r pulih dengan pantas, dan banyak spesies invasif ialah terpilih-r. Kebanyakan spesies berada di antara kedua-dua ekstrem itu.</p>
      <table class="data">
        <tr><th></th><th>terpilih-r</th><th>terpilih-K</th></tr>
        <tr><td>anak</td><td>banyak, kecil</td><td>sedikit, besar</td></tr>
        <tr><td>penjagaan ibu bapa</td><td>sedikit atau tiada</td><td>banyak</td></tr>
        <tr><td>kematangan</td><td>awal</td><td>lewat</td></tr>
        <tr><td>populasi</td><td>meledak dan merosot</td><td>kekal dekat K</td></tr>
      </table>`,
    cam: { target: [ST.rk, 0.2, 0], az: 0, el: 34, dist: 40 }, lit: 'ryoung', look: {}, scene: 'rk',
    fig: "Satu musim pembiakan, dua strategi",
  },
  {
    kicker: '3.3', title: "Lengkung kemandirian", sub: "berapa ramai dalam satu kohort masih hidup pada setiap umur",
    body: `
      <p class="lede"><b>Lengkung kemandirian</b> mengikuti satu kohort, kumpulan yang lahir pada masa yang sama, dan memplotkan berapa ramai yang masih hidup pada setiap umur. Bilangan yang hidup dilukis pada skala log, jadi langkah menurun yang sama bermakna pecahan hilang yang sama.</p>
      <p>Setiap lengkung model bermula dengan ${k(M.SURV.born)} dilahirkan dan berakhir dengan 1 pada jangka hayat maksimum.</p>
      <p><b>Jenis I</b> (biru): kebanyakannya hidup hingga tua, kemudian mati dalam tempoh singkat. Kematian datang lewat, seperti pada manusia dan gajah, spesies dengan sedikit anak dan banyak penjagaan ibu bapa.</p>
      <p><b>Jenis II</b> (hitam): pecahan tetap mati pada setiap umur, jadi pada skala log garisnya lurus. Banyak burung kicau dan sesetengah cicak hampir dengan ini.</p>
      <p><b>Jenis III</b> (merah): kebanyakannya mati sangat muda, dan beberapa yang sampai dewasa hidup lama. Tiram, penyu laut dan kebanyakan ikan melepaskan telur atau anak dalam bilangan yang besar tanpa penjagaan.</p>
      <p>Pada 10% jangka hayat, ${M.HALF[0]} kohort Jenis I masih hidup, ${M.HALF[1]} Jenis II, dan hanya ${M.HALF[2]} Jenis III.</p>
      <p><b>Mengaitkan idea.</b> Spesies terpilih-K cenderung mempunyai lengkung Jenis I dan spesies terpilih-r lengkung Jenis III. Lengkung sebenar berubah mengikut keadaan: kemandirian manusia bergerak ke arah Jenis I apabila penjagaan kesihatan, sanitasi dan pemakanan bertambah baik.</p>`,
    cam: { target: [ST.surv + 0.2, -0.4, 0], az: -4, el: 6, dist: 34 }, lit: 'three', look: {}, scene: 'surv',
    fig: "Lengkung kemandirian",
  },
  {
    kicker: '3.4', title: "Muatan tampung", sub: "lebihan, penyusutan sumber dan kematian mendadak",
    body: `
      <p class="lede"><b>Muatan tampung</b> (<i>K</i>) sesuatu persekitaran ialah populasi terbesar sesuatu spesies yang dapat ditampungnya, ditetapkan oleh makanan, air, ruang dan sumber lainnya.</p>
      <p>Apabila populasi tumbuh melepasi <i>K</i>, ia berada dalam <b>lebihan</b>. Ia menggunakan sumber lebih cepat daripada pembaharuannya, yang merosakkan persekitaran: makanan diragut berlebihan, air dicemari, tanah terhakis.</p>
      <p>Kesan utama lebihan ialah <b>kematian mendadak</b>: penurunan populasi yang mendadak, selalunya teruk, apabila kekurangan sumber membawa kebuluran, penyakit atau konflik.</p>
      <p><b>Rajah.</b> Populasi model bermula pada ${O.N0} dengan <i>K</i> = ${k(O.K)}. Kelahirannya bertindak balas terhadap kesesakan beberapa tahun lewat, jadi ia terus tumbuh melepasi <i>K</i> kepada kira-kira ${k(Math.round(M.PEAK.N / 10) * 10)} pada tahun ${Math.round(M.PEAK.t)}. Stok makanannya (biru) diragut hingga ${pct(M.FOOD_MIN)} daripada yang belum disentuh. Kemudian ia mati mendadak kepada kira-kira ${Math.round(M.TROUGH.N / 10) * 10} pada tahun ${Math.round(M.TROUGH.t)}, dan berayun dalam kitaran yang semakin kecil sekitar <i>K</i> semasa makanan tumbuh semula.</p>
      <p><b>Kes sebenar.</b> Pada ${M.MATTHEW[0][0]}, ${M.MATTHEW[0][1]} ekor rusa kutub dilepaskan di Pulau St. Matthew, Alaska, yang tiada serigala. Bilangannya kira-kira ${k(M.MATTHEW[1][1])} pada ${M.MATTHEW[1][0]} dan kira-kira ${k(M.MATTHEW[2][1])} pada ${M.MATTHEW[2][0]}, ketika itu ia telah meragut berlebihan liken yang menjadi makanannya pada musim sejuk. Selepas musim sejuk yang keras pada 1963–64 hanya ${M.MATTHEW[3][1]} yang tinggal pada ${M.MATTHEW[3][0]}. Dengan likennya hilang, pulau itu kemudian hanya dapat menampung jauh lebih sedikit rusa kutub berbanding sebelumnya.</p>`,
    cam: { target: [ST.over + 0.2, -0.3, 0], az: -4, el: 6, dist: 34 }, lit: 'overN', look: {}, scene: 'over',
    fig: "Lebihan dan kematian mendadak",
  },
  {
    kicker: '3.5', title: "Pertumbuhan populasi dan ketersediaan sumber", sub: "lengkung J, lengkung S dan kebersandaran kepadatan",
    body: `
      <p class="lede">Pertumbuhan populasi dihadkan oleh faktor persekitaran, terutamanya oleh sumber dan ruang yang tersedia. Sumber adalah terhad pada setiap skala.</p>
      <p><b>Pertumbuhan eksponen.</b> Apabila sumber melimpah, setiap individu menambah anak pada kadar yang sama, jadi semakin ramai, semakin pantas populasi tumbuh. Apabila diplotkan melawan masa, populasi itu membentuk <b>lengkung J</b>. Tiada populasi sebenar yang dapat mengekalkannya lama.</p>
      <p><b>Pertumbuhan logistik.</b> Apabila populasi tumbuh, setiap individu mendapat bahagian makanan, air dan ruang yang lebih kecil. Kelahiran berkurang dan kematian meningkat, dan pertumbuhan menjadi perlahan sehingga populasi mendatar pada muatan tampung. Apabila diplotkan melawan masa, ia membentuk <b>lengkung S</b>:</p>
      <div class="eq">${tex(String.raw`\frac{\Delta N}{\Delta t} = rN\left(1 - \frac{N}{K}\right)`)}</div>
      <p>dengan <i>r</i> ialah kadar pertumbuhan per kapita tanpa kesesakan. Dalam rajah <i>r</i> = ${G.r} setahun dan <i>K</i> = ${G.K}. Pada <i>N</i> = ${GROW_N}, populasi bertambah sebanyak ${G.r} × ${GROW_N} × (1 − ${GROW_N}/${G.K}) = ${M.GROW_EX.rate.toFixed(0)} individu setahun. Graf sebelah kanan menunjukkan pertumbuhan bagi setiap individu menurun secara garis lurus daripada ${G.r} kepada sifar pada <i>K</i>.</p>
      <p><b>Faktor bersandar kepadatan</b> bertindak lebih kuat apabila populasi semakin sesak: persaingan untuk makanan, air dan wilayah, penyakit merebak, pemangsa. <b>Faktor tidak bersandar kepadatan</b> menimpa tanpa mengira kepadatan: ribut, kebakaran, gelombang haba, kemarau, banjir.</p>
      <p><b>Asas sumber yang mengecil.</b> Apabila sumber mengecil, ia cenderung dikongsi dengan lebih tidak sama rata, dan hasilnya lebih banyak kematian, kurang kelahiran, atau kedua-duanya.</p>`,
    cam: { target: [ST.grow - 0.4, -0.4, 0], az: -4, el: 6, dist: 44 }, lit: 'scurve', look: {}, scene: 'grow',
    fig: "Lengkung J dan lengkung S",
  },
  {
    kicker: '3.6', title: "Gambar rajah struktur umur", sub: "kelahiran lampau sesuatu populasi, dan masa depannya",
    body: `
      <p class="lede"><b>Gambar rajah struktur umur</b> (piramid populasi) menunjukkan berapa ramai orang dalam setiap kumpulan umur, lelaki di sebelah kiri dan perempuan di sebelah kanan. Bentuknya memberitahu anda sama ada populasi sedang berkembang, stabil atau mengecil.</p>
      <p><b>Pertumbuhan pesat</b> (piramid berdasar lebar): setiap kumpulan kanak-kanak baharu lebih besar daripada yang sebelumnya. Banyak negara di Afrika sub-Sahara dan Asia Selatan mempunyai bentuk ini.</p>
      <p><b>Pertumbuhan perlahan atau stabil</b> (sisi lurus): setiap kumpulan kanak-kanak kira-kira sama besar dengan yang sebelumnya; sisinya menyempit hanya pada usia tua.</p>
      <p><b>Menurun</b> (lebih sempit di dasar berbanding tengah): kurang kanak-kanak dilahirkan berbanding dahulu. Jepun dan Itali mempunyai bentuk ini.</p>
      <p><b>Rajah.</b> Tiga populasi model dengan kemandirian yang sama tetapi kelahiran berbeza. Bar naik satu jalur 5 tahun bagi setiap gelung: jalur merah ialah kanak-kanak terbaharu, jalur biru ialah umur 15–44, orang yang akan mempunyai anak seterusnya. Dalam model pertumbuhan pesat, ${pct(M.YOUNG[0])} orang berumur bawah 15 dan ${pct(M.OLD[0])} berumur 65 atau lebih; dalam model yang menurun, ${pct(M.YOUNG[2])} dan ${pct(M.OLD[2])}.</p>
      <p><b>Momentum.</b> Dasar yang lebar bermakna kumpulan besar yang hampir mencapai umur melahirkan anak, jadi populasi yang berkembang pesat terus berkembang selama beberapa dekad walaupun setiap wanita mempunyai anak yang lebih sedikit. Dasar yang sempit bermakna tenaga kerja yang mengecil menyokong bilangan warga emas yang semakin bertambah.</p>`,
    cam: { target: [ST.ages, -0.2, 0], az: 0, el: 6, dist: 44 }, lit: 'rapid', look: {}, scene: 'ages',
    fig: "Tiga gambar rajah struktur umur",
  },
  {
    kicker: '3.7', title: "Kadar kesuburan jumlah", sub: "bilangan purata anak bagi setiap wanita",
    body: `
      <p class="lede"><b>Kadar kesuburan jumlah</b> (TFR) ialah bilangan purata anak yang akan dimiliki seorang wanita dalam sesuatu populasi sepanjang hayatnya pada kadar kelahiran semasa.</p>
      <p><b>Kesuburan aras penggantian</b> ialah TFR yang membolehkan setiap generasi menggantikan dirinya dengan tepat. Ia kira-kira ${M.REPLACE} di tempat kadar kematian kanak-kanak rendah: dua anak untuk menggantikan ibu bapa, ditambah sedikit kerana sesetengah kanak-kanak mati sebelum mempunyai anak sendiri dan sedikit lebih banyak lelaki dilahirkan berbanding perempuan. Ia lebih tinggi di tempat kadar kematian kanak-kanak tinggi.</p>
      <p><b>Rajah.</b> Setiap titik ialah seorang wanita, dan setiap baris ialah satu generasi, bermula daripada ${M.TFR.start} wanita. Pada TFR ${M.REPLACE} setiap generasi sama saiz. Pada TFR ${M.TFR.cases[0].tfr} ia mengecil kepada ${Math.round(M.women(M.TFR.cases[0].tfr, 2))} dalam dua generasi; pada TFR ${M.TFR.cases[2].tfr} ia membesar kepada ${Math.round(M.women(M.TFR.cases[2].tfr, 2))}.</p>
      <table class="data">
        <tr><th>negara</th><th>TFR</th><th>sumber</th></tr>
        ${M.TFR_REAL.map(([c, t, s]) => `<tr><td>${c}</td><td>${t}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p><b>Apa yang merendahkan TFR:</b> akses kepada pendidikan untuk wanita, perancang keluarga dan kontraseptif, umur lebih lewat semasa hamil pertama, wanita bekerja di luar rumah, dan dasar kerajaan (dasar satu anak China, 1980–2015). <b>Apa yang menaikkannya:</b> kanak-kanak bekerja di ladang atau menjaga ibu bapa pada usia tua, norma budaya atau agama, dan kadar kematian bayi yang tinggi.</p>
      <p><b>Kadar kematian bayi</b> ialah bilangan bayi yang mati sebelum hari jadi pertama mereka bagi setiap 1,000 kelahiran hidup. Di tempat ia tinggi, keluarga cenderung mempunyai lebih ramai anak; apabila ia menurun, TFR biasanya turut menurun.</p>`,
    cam: { target: [ST.tfr - 0.9, -0.8, 0], az: 0, el: 8, dist: 42 }, lit: 'tfr_high', look: {}, scene: 'tfr',
    fig: "Generasi pada tiga kadar kesuburan",
  },
  {
    kicker: '3.8', title: "Dinamik populasi manusia", sub: "kadar kelahiran dan kematian, pertambahan semula jadi dan masa penggandaan",
    body: `
      <p class="lede">Pertumbuhan dan kemerosotan populasi manusia ditentukan oleh empat kadar: kelahiran, kematian, imigrasi dan emigrasi. Kadar kelahiran dan kematian bergantung pada akses kepada pendidikan, perancang keluarga, penjagaan kesihatan dan pemakanan.</p>
      <p><b>Kadar kelahiran kasar</b> (CBR) dan <b>kadar kematian kasar</b> (CDR) ialah kelahiran dan kematian bagi setiap 1,000 orang setahun. <b>Kadar pertambahan semula jadi</b> (RNI) menolak satu daripada yang lain dan ditulis sebagai peratusan:</p>
      <div class="eq">${tex(String.raw`\text{RNI}\ (\%) = \frac{\text{CBR} - \text{CDR}}{10}`)}</div>
      <p>Kadar pertumbuhan keseluruhan juga mengira penghijrahan: (kelahiran + pendatang) − (kematian + penghijrah), dibahagi dengan populasi.</p>
      <p><b>Masa penggandaan.</b> Populasi yang tumbuh pada peratusan yang tetap berganda dalam kira-kira 70 dibahagi dengan peratusan itu, iaitu <b>petua 70</b>:</p>
      <div class="eq">${tex(String.raw`t_{\text{double}} \approx \frac{70}{\text{annual growth rate (\%)}}`)}</div>
      <table class="data">
        <tr><th>2023</th><th>CBR</th><th>CDR</th><th>RNI</th><th>masa penggandaan</th></tr>
        ${M.COUNTRIES.map(c => `<tr><td>${c.name}</td><td>${c.cbr.toFixed(1)}</td><td>${c.cdr.toFixed(1)}</td><td>${F(R(c), 2)}%</td><td>${R(c) > 0 ? `${k(Math.round(M.double70(R(c))))} yr` : 'shrinking'}</td></tr>`).join('')}
      </table>
      <p><b>Contoh.</b> Niger: (${N.cbr} − ${N.cdr}) / 10 = ${M.NIGER_RNI}%, dan 70 / ${M.NIGER_RNI} ≈ ${Math.round(M.NIGER_DBL)} tahun. Rajah mengisi populasi pada kadar itu: kelahiran (merah) jauh melebihi kematian, dan ia berganda tiga kali dalam ${Math.round(3 * M.NIGER_DBL)} tahun. RNI Amerika Syarikat hanya ${F(R(US), 2)}%; populasinya tumbuh lebih pantas daripada itu kerana imigrasi. RNI Jepun ialah ${F(R(JP), 2)}%: lebih banyak kematian daripada kelahiran, jadi tanpa penghijrahan ia mengecil.</p>
      <p><b>Had.</b> Pertumbuhan populasi manusia dipengaruhi oleh <b>faktor tidak bersandar kepadatan</b> (ribut besar, kebakaran, gelombang haba, kemarau) dan <b>faktor bersandar kepadatan</b> (akses kepada air dan udara bersih, makanan, penularan penyakit, wilayah). Thomas Malthus berhujah pada 1798 bahawa populasi akan melebihi bekalan makanannya. Dunia melepasi 8 bilion orang pada 2022, dan berapa ramai orang yang dapat ditampung oleh Bumi bergantung pada berapa banyak yang digunakan oleh setiap orang.</p>`,
    cam: { target: [ST.rni - 0.2, -0.2, 0], az: 4, el: 8, dist: 40 }, lit: 'dcurve', look: {}, scene: 'rni',
    fig: "Kelahiran, kematian dan masa penggandaan",
  },
  {
    kicker: '3.9', title: "Transisi demografi", sub: "kadar kematian menurun dahulu, kadar kelahiran mengikutinya",
    body: `
      <p class="lede"><b>Model transisi demografi</b> menerangkan bagaimana kadar kelahiran dan kematian berubah apabila sesebuah negara membangun dari segi ekonomi, dalam empat peringkat.</p>
      <p><b>Peringkat 1, pra-industri.</b> Kadar kelahiran dan kematian kedua-duanya tinggi (kira-kira ${Math.round(M.cbr(0))} dan ${Math.round(M.cdr(0))} setiap 1,000 dalam model). Penyakit, kebuluran dan sanitasi yang buruk mengekalkan kematian yang tinggi; populasi tumbuh perlahan.</p>
      <p><b>Peringkat 2, peralihan.</b> Bekalan makanan, air bersih, sanitasi dan perubatan yang lebih baik mengurangkan kadar kematian, tetapi kadar kelahiran kekal tinggi. Jurang antara keduanya (merah) paling lebar di sini, kira-kira ${Math.round(M.GAP_MAX.gap)} setiap 1,000, kadar pertumbuhan ${F(M.GAP_MAX.gap / 10, 1)}% setahun, dan populasi tumbuh paling pantas.</p>
      <p><b>Peringkat 3, perindustrian.</b> Kadar kelahiran menurun: orang berpindah ke bandar, kanak-kanak bersekolah dan bukannya bekerja, wanita mendapat pendidikan dan pekerjaan, dan kontraseptif tersebar. Pertumbuhan menjadi perlahan.</p>
      <p><b>Peringkat 4, pasca-industri.</b> Kadar kelahiran dan kematian kedua-duanya rendah (kira-kira ${Math.round(M.cbr(4))} dan ${Math.round(M.cdr(4))} setiap 1,000). Populasi stabil atau menurun perlahan, dan ramai orang berusia lanjut. Sesetengah negara, seperti Jepun, mempunyai kadar kelahiran di bawah kadar kematian.</p>
      <p>Populasi (biru) meningkat curam melalui peringkat 2 dan 3; negara model itu berakhir kira-kira ${Math.round(M.dtmPop(4))} kali ganda lebih besar daripada permulaannya. Negara membangun, kebanyakannya pada peringkat 2 dan 3, cenderung berkembang lebih pantas daripada negara maju pada peringkat 4.</p>`,
    cam: { target: [ST.dtm + 0.2, -0.1, 0], az: -4, el: 6, dist: 34 }, lit: 'gap', look: {}, scene: 'dtm',
    fig: "Transisi demografi",
  },
];

const tfrCase = key => M.TFR.cases.find(c => c.key === key);
const gens = tfr => Array.from({ length: M.TFR.gens }, (_, n) => Math.round(M.women(tfr, n))).join(' → ');
const pyr = key => M.AGES.pops.findIndex(p => p.key === key);
export const PLATES = {
  spec: { text: "Makanan spesies khusus: kebanyakannya daripada satu jenis makanan. Ia cekap menggunakan makanan itu, dan tidak berdaya tanpanya.", facts: s => [["bahagian makanan teratas", pct(Math.max(...M.DIET.spec))], ["makanan biasa yang dapat ditemui kini", pct(M.food('spec', M.dieOff(s.c)))]] },
  gen: { text: "Makanan spesies generalis: tersebar merentasi banyak makanan, jadi kehilangan satu hanya sedikit merugikannya.", facts: s => [["bahagian makanan teratas", pct(Math.max(...M.DIET.gen))], ["makanan biasa yang dapat ditemui kini", pct(M.food('gen', M.dieOff(s.c)))]] },
  food: { text: "Sepuluh jenis makanan. Kematian mendadak menimpa makanan yang menjadi sandaran spesies khusus, kemudian ia tumbuh semula.", facts: s => [['die-off', pct(M.dieOff(s.c))]] },
  specpop: { text: "Spesies khusus, sebanyak yang dapat disokong oleh makanan mereka.", facts: s => [['animals', `${Math.round(M.NICHE.full * M.food('spec', M.dieOff(s.c)))}`]] },
  genpop: { text: "Spesies generalis, sebanyak yang dapat disokong oleh makanan mereka.", facts: s => [['animals', `${Math.round(M.NICHE.full * M.food('gen', M.dieOff(s.c)))}`]] },
  rpar: { text: "Ibu bapa terpilih-r: matang awal, menghasilkan banyak anak kecil dan meninggalkannya.", facts: () => [["anak setiap musim", `${M.RK.r.young}`]] },
  kpar: { text: "Ibu bapa terpilih-K: matang lewat, menghasilkan beberapa anak besar dan membesarkannya.", facts: () => [["anak setiap musim", `${M.RK.K.young}`]] },
  ryoung: { text: "Banyak anak kecil tanpa penjagaan: kebanyakannya dimakan atau kelaparan.", facts: s => [["hidup kini", `${M.rAlive(s.c)} of ${M.RK.r.young}`], ["terselamat sepanjang musim", `${M.RK.r.live}`]] },
  kyoung: { text: "Beberapa anak besar, diberi makan dan dikawal: kebanyakannya terselamat.", facts: () => [["terselamat sepanjang musim", `${M.RK.K.live} of ${M.RK.K.young}`]] },
  ...Object.fromEntries(M.SURV.types.map((T, i) => [T.key, { text: `${T.name}: ${["kebanyakannya hidup hingga tua dan mati lewat", "pecahan tetap mati pada setiap umur", "kebanyakannya mati muda; beberapa yang terselamat hidup lama"][i]}. Contoh: ${T.eg}.`, facts: s => { const a = M.survAge(s.c); return [['age', `${Math.round(a)}% daripada jangka hayat`], ['alive', `${k(Math.round(M.survivors(T.k, a)))} of ${k(M.SURV.born)}`]]; } }])),
  overK: { text: "Muatan tampung: populasi terbesar yang dapat ditampung oleh habitat.", facts: () => [['K', k(O.K)]] },
  overN: { text: "Populasi melebihi K kerana kelahirannya bertindak balas terhadap kesesakan dengan lewat, kemudian mati mendadak apabila makanannya habis.", facts: s => { const t = M.overT(s.c); return [['year', F(t, 1)], ['N', k(Math.round(M.overN(t)))], ['peak', `${k(Math.round(M.PEAK.N))} pada tahun ${F(M.PEAK.t, 1)}`]]; } },
  overF: { text: "Stok makanan, sebagai bahagian daripada yang belum disentuh. Populasi di atas K memakannya lebih cepat daripada ia tumbuh semula: kemerosotan alam sekitar.", facts: s => [["stok makanan", pct(M.overF(M.overT(s.c)))], ['lowest', pct(M.FOOD_MIN)]] },
  jcurve: { text: `Pertumbuhan eksponen daripada ${G.N0} pada r = ${G.r} setahun: lengkung J bagi populasi dengan sumber tanpa had.`, facts: () => [] },
  growK: { text: `Muatan tampung, K = ${G.K}.`, facts: () => [['K', `${G.K}`]] },
  scurve: { text: "Pertumbuhan logistik: hampir eksponen semasa sumber melimpah, menjadi perlahan apabila ia berkurang, mendatar pada K.", facts: s => { const t = M.growT(s.c); return [['year', F(t, 1)], ['N', `${Math.round(M.sN(t))}`]]; } },
  srate: { text: "Pertumbuhan bagi setiap individu menurun apabila populasi menjadi sesak: kebersandaran kepadatan.", facts: s => { const n = M.sN(M.growT(s.c)); return [['N', `${Math.round(n)}`], ["kadar per kapita", `${F(M.perCap(n), 3)} setahun`]]; } },
  ...Object.fromEntries(M.AGES.pops.map((p, i) => [p.key, { text: `${p.name}: ${["setiap kumpulan kanak-kanak baharu lebih besar daripada yang sebelumnya", "setiap kumpulan kanak-kanak baharu kira-kira sama besar", "setiap kumpulan kanak-kanak baharu lebih kecil daripada yang sebelumnya"][i]}. Merah: kanak-kanak terbaharu; biru: umur 15–44.`, facts: () => [["bawah 15", pct(M.YOUNG[pyr(p.key)])], ["65 tahun ke atas", pct(M.OLD[pyr(p.key)])]] }])),
  ...Object.fromEntries(['low', 'rep', 'high'].map(key => [`tfr_${key}`, { text: `Jumlah kadar kesuburan ${tfrCase(key).tfr}. Setiap titik ialah seorang wanita; setiap baris satu generasi.`, facts: () => [["wanita setiap generasi", gens(tfrCase(key).tfr)]] }])),
  tank: { text: "Populasi sebagai stok: kelahiran mengalir masuk, kematian mengalir keluar. Aras naik pada kadar pertambahan semula jadi.", facts: s => [['population', `${F(M.dblN(M.dblT(s.c)), 2)} × permulaan`]] },
  births: { text: `Kelahiran pada kadar kelahiran kasar Niger 2023, ${N.cbr} per 1,000 orang setahun.`, facts: () => [['CBR', `${N.cbr} per 1,000`]] },
  deaths: { text: `Kematian pada kadar kematian kasar Niger 2023, ${N.cdr} per 1,000 orang setahun.`, facts: () => [['CDR', `${N.cdr} per 1,000`]] },
  dcurve: { text: `Pertumbuhan pada ${M.NIGER_RNI}% setahun menggandakan populasi kira-kira setiap ${Math.round(M.NIGER_DBL)} tahun: ×2, ×4, ×8.`, facts: s => { const t = M.dblT(s.c); return [['year', F(t, 1)], ['population', `${F(M.dblN(t), 2)} × permulaan`]]; } },
  cbr: { text: "Kadar kelahiran kasar: tinggi sehingga orang berpindah ke bandar, mendidik anak dan menggunakan perancang keluarga.", facts: s => [['now', `${F(M.cbr(M.dtmX(s.c)), 1)} per 1,000`]] },
  cdr: { text: "Kadar kematian kasar: jatuh dahulu, dengan makanan lebih baik, air bersih, sanitasi dan perubatan.", facts: s => [['now', `${F(M.cdr(M.dtmX(s.c)), 1)} per 1,000`]] },
  gap: { text: "Kadar kelahiran tolak kadar kematian: kadar pertambahan semula jadi. Paling luas pada peringkat 2.", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1}`], ['RNI', `${F(M.rni(M.cbr(x), M.cdr(x)), 2)}%`]]; } },
  dpop: { text: "Populasi, mengikut skalanya sendiri: ia tumbuh paling pantas semasa jurang itu luas.", facts: s => [['population', `${F(M.dtmPop(M.dtmX(s.c)), 1)} × permulaan`]] },
};
