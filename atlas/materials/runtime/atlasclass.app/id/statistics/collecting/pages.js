// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, MY } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2), f3 = x => x.toFixed(3);
const n = M.POP.n, ph = "<i>p̂</i>";
const lic = g => M.ALL.filter(i => M.gradeOf(i) === g && M.LIC[i]).length;
const FRAME_LIC = M.FRAME.filter(i => M.LIC[i]).length;
const SHOWN = M.TRIPLES.slice(0, M.DIG.show), FIRST = SHOWN.filter(x => x.why === 'use').map(x => x.v);
const groups5 = M.DIGITS.slice(0, 3 * M.DIG.show).match(/.{1,5}/g);
const pad3 = v => String(v).padStart(3, '0');
const [SA, SB, SC] = M.STRIPS;
const R_LO = Math.min(...M.RDIFFS), R_HI = Math.max(...M.RDIFFS);
const CAF_FIRST = M.PAIR_ORDER.first;
const BL_D = M.BLOCK.drinkers, BL_N = M.BLOCK.n - M.BLOCK.drinkers;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Mengumpulkan data", sub: "sampel, eksperimen, dan bias",
    body: `
      <p class="lede">Apa yang dapat dikatakan data bergantung pada cara data itu dikumpulkan. Sampel yang baik memungkinkanmu berbicara mewakili seluruh populasi; eksperimen yang baik memungkinkanmu berbicara tentang sebab dan akibat.</p>
      <p>Gambar ini menunjukkan sekolah dengan ${M.N} siswa, masing-masing satu bola. Bola yang gelap memiliki SIM: ${M.COUNT} siswa, dengan proporsi ${M.P}. Orang yang melakukan survei tidak akan tahu angka itu. Mereka akan menanyai sebuah sampel.</p>
      <p>Komputer memilih ${n} siswa secara acak (merah), dan proporsi mereka yang punya SIM, ${ph}, jatuh ke plot titik. Setiap sampel memberi jawaban berbeda, tetapi jawaban-jawaban itu menumpuk di sekitar nilai sebenarnya.</p>
      <p>Bab ini membahas cara memperoleh data yang dapat dipercaya: bagaimana memilih siapa yang diukur, cara sampel bisa keliru, cara merancang eksperimen, dan kesimpulan apa yang diizinkan oleh tiap jenis studi.</p>`,
    cam: { target: [ST.pop, 0.6, 0], az: 0, el: 4, dist: 40 }, lit: 'sample', look: {}, scene: 'pop',
    fig: "Mengambil sampel sebuah sekolah",
  },
  {
    kicker: '3.1', title: "Pengantar statistika", sub: "apakah data yang kita kumpulkan mengatakan yang sebenarnya?",
    body: `
      <p class="lede">Data bervariasi. Dua sampel acak dari populasi yang sama memberi jawaban berbeda, dan statistika adalah ilmu yang mempelajari variasi itu.</p>
      <p>${M.KPOP} sampel berukuran ${n} menghasilkan nilai ${ph} dari ${f2(M.PH_LO)} sampai ${f2(M.PH_HI)}. Tidak ada yang salah dikerjakan: inilah <b>variabilitas sampling</b>, variasi kebetulan dari sampel acak. Nilai-nilai itu berpusat di ${f3(M.PH_MEAN)}, dekat dengan nilai sebenarnya ${M.P}, dan simpangan bakunya ${f3(M.PH_SD)}.</p>
      <p>Jadi jawaban dari satu sampel adalah sebuah taksiran, bukan kebenaran. Sebelum memercayai suatu angka, tanyakan bagaimana angka itu dihasilkan:</p>
      <table class="data">
        <tr><th>pertanyaan</th><th>mengapa penting</th></tr>
        <tr><td>Siapa yang diukur, dan bagaimana mereka dipilih?</td><td>Hanya sampel acak yang dapat mewakili populasi.</td></tr>
        <tr><td>Apakah ada perlakuan yang diberikan, dan siapa yang menentukan siapa yang menerimanya?</td><td>Hanya penugasan acak yang menunjukkan sebab dan akibat.</td></tr>
        <tr><td>Apa yang diukur, dan bagaimana pertanyaannya diajukan?</td><td>Pertanyaan yang mengarahkan atau pengukuran yang buruk menyesatkan, bagaimanapun sampelnya dipilih.</td></tr>
        <tr><td>Mungkinkah kebetulan saja menjelaskan hasilnya?</td><td>Selalu ada variasi; suatu pola harus lebih besar daripada yang dihasilkan oleh kebetulan.</td></tr>
      </table>
      <p>Dua pertanyaan pertama adalah isi bab ini. Yang terakhir adalah sisa mata pelajaran ini: apakah suatu hasil lebih besar daripada yang wajar dihasilkan oleh variasi acak.</p>`,
    cam: { target: [ST.pop, -2.7, 0], az: 0, el: 3, dist: 31 }, lit: 'dotplot', look: {}, scene: 'pop',
    fig: "Setiap sampel memberi jawaban berbeda",
  },
  {
    kicker: '3.2', title: "Pengantar perencanaan studi", sub: "populasi, sampel, dan sensus",
    body: `
      <p class="lede"><b>Populasi</b> adalah seluruh kelompok yang ingin kamu ketahui. <b>Sampel</b> adalah bagian darinya yang benar-benar kamu ukur.</p>
      <p>Sebutkan populasi dengan tepat: “semua ${M.N} siswa di sekolah ini”, bukan “remaja”. Kesimpulan hanya berlaku sejauh populasi yang disampel.</p>
      <p><b>Sensus</b> mengukur setiap anggota populasi. Untuk satu sekolah hal ini bisa dilakukan; untuk satu negara, sensus lambat dan mahal, dan untuk beberapa pertanyaan mustahil (menguji setiap bola lampu sampai padam tidak menyisakan satu pun untuk dijual). Sampel yang dipilih dengan baik lebih murah dan cepat, dan biasanya sudah cukup.</p>
      <p><b>Parameter</b> adalah angka yang menggambarkan populasi; <b>statistik</b> menggambarkan sampel, dan digunakan untuk menaksir parameter:</p>
      <div class="eq">${tex(String.raw`p = \frac{${M.COUNT}}{${M.N}} = ${M.P} \qquad \hat{p} = \frac{${Math.round(M.PHATS[0] * n)}}{${n}} = ${f2(M.PHATS[0])}\ \text{(sample 1)}`)}</div>
      <p>Parameter biasanya tidak diketahui dan tetap; statistik diketahui dan bervariasi dari sampel ke sampel. Proporsi adalah <i>p</i> dan ${ph}; rata-rata adalah μ dan <i>x̄</i>.</p>
      <p><b>Generalisasi.</b> Hasil dapat diperluas dari sampel ke populasi hanya jika sampel dipilih secara acak dari populasi itu. Data dari siapa saja yang kebetulan mudah dijangkau hanya menggambarkan orang-orang itu.</p>`,
    cam: { target: [ST.pop - 0.5, 4.9, 0], az: 0, el: 3, dist: 37 }, lit: 'population', look: {}, scene: 'pop',
    fig: "Populasi",
  },
  {
    kicker: '3.2', title: "Studi observasional dan eksperimen", sub: "mengamati, atau memberi perlakuan",
    body: `
      <p class="lede"><b>Studi observasional</b> mencatat apa yang sudah dilakukan subjeknya, tanpa mengubah apa pun. <b>Eksperimen</b> dengan sengaja memberikan <b>perlakuan</b> dan mengukur responsnya.</p>
      <p>Apakah kopi sebelum ujian membantu? ${M.OBS.n} siswa yang sama dikelompokkan dua kali. Bola gelap tidur 8 jam atau lebih.</p>
      <p><b>Atas: observasional.</b> Para siswa memilih sendiri. Siswa yang lelah mengambil kopi, sehingga kelompok kopi memiliki ${M.OBS_COUNTS.obs[0]} dari 12 yang cukup istirahat dan kelompok lainnya ${M.OBS_COUNTS.obs[1]} dari 12. Jika skor kedua kelompok berbeda, apakah itu karena kopi atau tidur? Kita tidak dapat mengetahuinya.</p>
      <p>Tidur adalah <b>variabel perancu</b>: berkaitan dengan variabel penjelas (kopi) dan memengaruhi respons (skor), sehingga kedua pengaruh itu tidak dapat dipisahkan.</p>
      <p><b>Bawah: eksperimen.</b> Pengacakan menentukan, dan tidur tidak berperan: ${M.OBS_COUNTS.exp[0]} dan ${M.OBS_COUNTS.exp[1]} yang cukup istirahat. Penugasan acak cenderung menyeimbangkan setiap variabel lain di antara kelompok, baik yang kamu ketahui maupun yang tidak.</p>
      <p>Jadi studi observasional hanya dapat menunjukkan <b>asosiasi</b>, tidak pernah sebab dan akibat. Studi <b>retrospektif</b> menengok catatan masa lalu; studi <b>prospektif</b> mengikuti subjeknya ke depan dan mencatat seiring waktu. Survei sampel juga merupakan studi observasional.</p>
      <p>Aturan untuk seluruh bab ini: generalisasi ke populasi membutuhkan <b>sampling acak</b>; menyimpulkan sebab dan akibat membutuhkan <b>penugasan acak</b>.</p>`,
    cam: { target: [ST.obs, 0.0, 0], az: 0, el: 3, dist: 41 }, lit: 'obsStudy', look: {}, scene: 'obs',
    fig: "Dipilih, atau ditetapkan secara acak",
  },
  {
    kicker: '3.3', title: "Pengambilan sampel acak dan pengumpulan data", sub: "sampel acak sederhana",
    body: `
      <p class="lede"><b>Sampel acak sederhana</b> (SRS) berukuran <i>n</i> dipilih sedemikian rupa sehingga setiap himpunan yang terdiri dari <i>n</i> individu dalam populasi memiliki peluang yang sama untuk menjadi sampel.</p>
      <p><b>Dengan tabel digit acak:</b></p>
      <p>1. <b>Beri label</b> setiap siswa dengan bilangan tiga digit yang berbeda, 001 sampai ${M.N}.<br>2. <b>Baca</b> digit tiga demi tiga.<br>3. <b>Lewati</b> 000, bilangan di atas ${M.N}, dan pengulangan, sampai ${n} siswa terpilih.</p>
      <table class="data"><tr>${groups5.map(g => `<td>${g}</td>`).join('')}</tr></table>
      <table class="data">
        <tr><th>digit</th>${SHOWN.map(x => `<td>${x.t}</td>`).join('')}</tr>
        <tr><th></th>${SHOWN.map(x => `<td>${x.why === 'use' ? '✓' : x.why === 'repeat' ? 'rep.' : '–'}</td>`).join('')}</tr>
      </table>
      <p>${FIRST.length} siswa pertama yang terpilih adalah ${FIRST.map(pad3).join(', ')}. Jika dilanjutkan sepanjang tabel, ${M.TRIPLES.length} kelompok tiga digit memberikan seluruh ${n}. Dalam sampel ini ${Math.round(M.SRS_PHAT * n)} dari ${n} punya SIM: ${ph} = ${f2(M.SRS_PHAT)}.</p>
      <p><b>Dengan pembangkit bilangan acak:</b> bangkitkan bilangan bulat dari 1 sampai ${M.N}, abaikan pengulangan, sampai terkumpul ${n}. Atau tulis setiap nama pada secarik kertas yang identik, aduk rata dalam topi, dan tarik ${n}.</p>
      <p>Sampel orang diambil <b>tanpa pengembalian</b>: setelah terpilih, seorang siswa tidak dapat dipilih lagi. Pengambilan <b>dengan pengembalian</b> mengembalikan setiap orang, sehingga bisa terambil dua kali.</p>
      <p>Dalam SRS, peluang setiap siswa terpilih adalah <i>n</i>/<i>N</i> = ${n}/${M.N} = ${n / M.N}. Namun peluang yang sama bagi individu belum cukup: metode pada halaman berikutnya memberi setiap siswa ${n / M.N} yang sama, tetapi tidak setiap himpunan yang terdiri dari ${n} mungkin terjadi.</p>`,
    cam: { target: [ST.methods - 0.6, MY.srs + 0.7, 0], az: 0, el: 3, dist: 36 }, lit: 'srs', look: {}, scene: 'srs',
    fig: "Sampel acak sederhana",
  },
  {
    kicker: '3.3', title: "Sampel berstrata, klaster, dan sistematis", sub: "peluang, selangkah demi selangkah",
    body: `
      <p class="lede">Metode acak lainnya menggunakan peluang secara bertahap. Masing-masing bisa lebih murah daripada SRS, atau lebih presisi.</p>
      <p><b>Sampel acak berstrata.</b> Bagi populasi menjadi kelompok-kelompok individu yang mirip, yaitu <b>strata</b>; ambil SRS dari setiap stratum lalu gabungkan. Di sini strata-nya adalah kelas, masing-masing ${M.STRAT_N} siswa dari setiap kelas.</p>
      <table class="data">
        <tr><th>kelas</th>${M.POP.grades.map(g => `<td>${g}</td>`).join('')}</tr>
        <tr><th>punya SIM</th>${M.POP.grades.map((_, g) => `<td>${lic(g)} dari ${M.PER}</td>`).join('')}</tr>
      </table>
      <p>Strata sebaiknya seragam di dalamnya dan berbeda antarstrata, seperti kelas-kelas di sini. Dengan begitu setiap kelas mendapat bagiannya dalam sampel, dan estimasinya bervariasi lebih kecil dari sampel ke sampel daripada SRS dengan ukuran yang sama. Sampel ini menghasilkan ${ph} = ${f2(M.STRAT_PHAT)}.</p>
      <p><b>Sampel klaster.</b> Bagi populasi menjadi kelompok-kelompok, biasanya menurut lokasi (ruangan, jalan, kotak): yaitu <b>klaster</b>. Pilih beberapa klaster secara acak lalu ambil semua anggotanya. Di sini ${M.CLUSTER.take} dari ${M.POP.cols} kelompok wali, dengan seluruh ${M.CL_IDX.length} siswa di dalamnya: ${ph} = ${f3(M.CL_PHAT)}. Klaster paling baik bila setiap klaster beragam, seperti salinan kecil populasi; keuntungannya adalah biaya, satu kunjungan per klaster.</p>
      <p>Jangan tertukar: sampel berstrata mengambil <b>sebagian dari setiap</b> stratum; sampel klaster mengambil <b>semua dari sebagian</b> klaster.</p>
      <p><b>Sampel acak sistematis.</b> Ambil setiap individu ke-<i>k</i> dalam daftar, dengan awal acak di antara <i>k</i> yang pertama. Di sini <i>k</i> = ${M.N}/${n} = ${M.SYS.k}, dan awalnya ${M.SYS.start}: siswa ${M.SYS_LABELS.slice(0, 3).join(', ')}, …, ${M.SYS_LABELS.at(-1)}, sehingga ${ph} = ${f2(M.SYS_PHAT)}. Cara ini cepat, dan baik-baik saja kecuali jika daftarnya mengulang pola setiap <i>k</i> urutan.</p>
    `,
    cam: { target: [ST.methods, -3.3, 0], az: 0, el: 3, dist: 55 }, lit: 'strat', look: {}, scene: 'strat',
    fig: "Strata, klaster, setiap kelipatan ke-10",
  },
  {
    kicker: '3.4', title: "Masalah yang mungkin muncul dalam pengambilan sampel", sub: "jenis-jenis bias",
    body: `
      <p class="lede">Metode pengambilan sampel itu <b>bias</b> jika secara sistematis menguntungkan hasil tertentu: pada banyak sampel, statistiknya meleset dari parameter ke arah yang sama.</p>
      <p>Portal sekolah hanya mencantumkan kelas 10 sampai 12; kelas 9 belum ada di dalamnya. Daftar tempat sampel benar-benar diambil disebut <b>kerangka sampel</b>, dan tidak menyertakan sebagian populasi di dalamnya disebut <b>undercoverage</b> (cakupan kurang). Pada daftar itu ${FRAME_LIC} dari ${M.FRAME.length} punya SIM, ${f3(M.P_FRAME)} dibandingkan ${M.P} untuk seluruh sekolah, sehingga sampel dari daftar itu melebihkan proporsinya.</p>
      <table class="data">
        <tr><th>bias</th><th>bagaimana terjadinya</th></tr>
        <tr><td>undercoverage</td><td>sebagian populasi lebih kecil kemungkinannya (atau tidak mungkin) terpilih</td></tr>
        <tr><td>respons sukarela</td><td>orang memilih dirinya sendiri (jajak pendapat daring, telepon masuk); mereka yang berpendapat kuat, sering kali negatif, paling banyak menjawab</td></tr>
        <tr><td>kemudahan</td><td>yang paling mudah dijangkau dipilih: survei yang dibagikan di tempat parkir siswa kebanyakan menjangkau pengendara</td></tr>
        <tr><td>nonrespons</td><td>orang yang terpilih tidak bisa dihubungi atau tidak mau menjawab, dan mereka berbeda dari yang menjawab</td></tr>
        <tr><td>bias respons</td><td>jawaban tidak benar: berbohong tentang perilaku yang memalukan, ingin menyenangkan pewawancara, salah mengingat</td></tr>
        <tr><td>kata-kata pertanyaan</td><td>pertanyaan yang mengarahkan atau membingungkan menggiring jawaban: “Bukankah Anda setuju bahwa…”</td></tr>
      </table>
      <p>Nonrespons adalah masalah orang yang terpilih tetapi tidak menjawab; respons sukarela adalah masalah orang yang tidak pernah dipilih namun tetap menjawab.</p>
      <p>Pada ujian, sebutkan biasnya, jelaskan bagaimana bias itu muncul dalam konteks ini, dan katakan ke arah mana bias mendorong estimasi serta alasannya.</p>
    `,
    cam: { target: [ST.bias - 0.6, 7.0, 0], az: 0, el: 3, dist: 36 }, lit: 'frame', look: {}, scene: 'bias',
    fig: "Kerangka sampel yang melewatkan sebagian orang",
  },
  {
    kicker: '3.4', title: "Bias dan variabilitas", sub: "meleset dari target, dan tersebar",
    body: `
      <p class="lede">Bias dan variabilitas adalah dua kesalahan yang berbeda. Bias adalah kesalahan metode; variabilitas sampling selalu ada pada setiap sampel acak.</p>
      <p>Empat puluh sampel dengan setiap metode, parameter <i>p</i> = ${M.P} berwarna biru:</p>
      <table class="data">
        <tr><th>metode</th><th>rata-rata ${ph}</th><th>SD ${ph}</th></tr>
        ${M.STRIPS.map(S => `<tr><td>${S.name}</td><td>${f3(S.m)}</td><td>${f3(S.s)}</td></tr>`).join('')}
      </table>
      <p><b>Atas:</b> berpusat pada <i>p</i>: tak bias, tetapi jawabannya menyebar. <b>Tengah</b> (merah): diambil dari daftar portal, berpusat di sekitar ${f2(SB.m)}. Setiap sampel meleset ke arah yang sama; itulah bias. <b>Bawah:</b> sampel berukuran ${SC.n}, berpusat pada <i>p</i> dengan sebaran kurang dari setengah sebaran sampel berukuran ${SA.n}.</p>
      <p>Sampel acak yang lebih besar mengurangi variabilitas. Namun tidak menghilangkan bias: ${SC.n} siswa dari daftar portal tetap akan berpusat di sekitar ${f3(M.P_FRAME)}, hanya lebih rapat. Obat bagi bias adalah metode yang lebih baik; obat bagi variabilitas adalah sampel yang lebih besar.</p>
      <p>Kesalahan umum: “sampelnya terlalu kecil, jadi bias”. Sampel acak yang kecil itu bervariasi, bukan bias.</p>
    `,
    cam: { target: [ST.bias, -6.6, 0], az: 0, el: 3, dist: 41 }, lit: 'stripB', look: {}, scene: 'bias',
    fig: "Bias, bervariasi, keduanya, tidak keduanya",
  },
  {
    kicker: '3.5', title: "Pengantar rancangan eksperimen", sub: "unit, perlakuan, faktor, dan respons",
    body: `
      <p class="lede">Eksperimen sengaja memberi perlakuan kepada subjeknya dan mengukur bagaimana mereka merespons.</p>
      <p>Apakah kafein mempercepat reaksi? ${M.EXP.n} relawan masing-masing minum sebutir pil, menunggu, lalu menekan tombol saat lampu menyala.</p>
      <table class="data">
        <tr><th>istilah</th><th>arti</th><th>di sini</th></tr>
        <tr><td><b>unit eksperimen</b></td><td>yang dikenai perlakuan; manusia disebut <b>subjek</b></td><td>${M.EXP.n} relawan</td></tr>
        <tr><td><b>faktor</b> (variabel penjelas)</td><td>yang diubah oleh peneliti</td><td>kafein</td></tr>
        <tr><td><b>taraf</b></td><td>nilai yang ditetapkan untuk suatu faktor</td><td>pil kafein, plasebo</td></tr>
        <tr><td><b>perlakuan</b></td><td>kondisi yang diterima sebuah unit: satu taraf dari setiap faktor</td><td>2 perlakuan</td></tr>
        <tr><td><b>variabel respons</b></td><td>yang diukur pada setiap unit</td><td>waktu reaksi (ms)</td></tr>
      </table>
      <p>Dengan dua faktor, perlakuannya adalah kombinasi taraf-tarafnya: kafein (ya, tidak) dan tidur (4 jam, 8 jam) akan menghasilkan 2 × 2 = 4 perlakuan.</p>
      <p>Para relawan diacak menjadi dua kelompok masing-masing ${M.EXP.n / 2}: <b>rancangan acak lengkap</b>. <b>Kelompok kontrol</b> meminum plasebo; kelompok ini menunjukkan apa yang terjadi tanpa perlakuan. Rata-rata waktu reaksi: kafein ${f1(M.MCAF)} ms, plasebo ${f1(M.MPLA)} ms.</p>
      <p>Para relawan bukan sampel acak dari siapa pun: eksperimen hampir selalu memakai siapa saja yang bersedia ikut. Itu membatasi seberapa jauh hasilnya dapat digeneralisasi (3.7).</p>
    `,
    cam: { target: [ST.exp, 1.8, 0], az: 0, el: 3, dist: 37 }, lit: 'units', look: {}, scene: 'exp',
    fig: "Eksperimen kafein",
  },
  {
    kicker: '3.5', title: "Prinsip-prinsip rancangan eksperimen", sub: "perbandingan, penugasan acak, kontrol, replikasi",
    body: `
      <p class="lede">Eksperimen yang dirancang dengan baik bertumpu pada empat prinsip.</p>
      <p><b>1. Perbandingan.</b> Setidaknya dua perlakuan, atau satu perlakuan dan satu kelompok kontrol. Waktu reaksi setelah kafein tidak berarti apa-apa tanpa waktu reaksi tanpa kafein.</p>
      <p><b>2. Penugasan acak.</b> Unit ditugaskan ke perlakuan secara acak. Ini menyeimbangkan variabel lain yang memengaruhi respons (tidur, usia, latihan) di antara kelompok, sehingga selisih yang tersisa disebabkan oleh perlakuan atau kebetulan, bukan oleh <b>perancu</b> (confounding).</p>
      <p><b>3. Kontrol.</b> Jaga semua hal lain tetap sama untuk setiap unit: waktu yang sama, layar yang sama, petunjuk yang sama. Itu menghilangkan sumber variasi dan perancu.</p>
      <p><b>4. Replikasi.</b> Cukup banyak unit dalam setiap kelompok sehingga perbedaan kebetulan di antara kelompok cenderung saling meniadakan. Satu relawan per kelompok bisa menunjukkan apa saja.</p>
      <p><b>Plasebo dan buta.</b> Orang merespons hanya karena diberi perlakuan: <b>efek plasebo</b>. <b>Plasebo</b> adalah perlakuan tiruan yang tampak sama dengan yang asli, sehingga kedua kelompok punya harapan yang sama. Pada eksperimen <b>buta tunggal</b>, subjek (atau pengukurnya) tidak tahu siapa mendapat apa; pada eksperimen <b>buta ganda</b>, keduanya tidak tahu.</p>
      <p><b>Menjelaskan penugasan acak</b> (soal ujian yang sering muncul): beri nomor relawan 1 sampai ${M.EXP.n}, tulis nomornya pada kertas yang identik, kocok dalam topi dan tarik ${M.EXP.n / 2}; mereka mendapat kafein, sisanya plasebo. Jelaskan caranya, dengan apa, dan siapa mendapat yang mana.</p>
    `,
    cam: { target: [ST.exp, 2.0, 0], az: 0, el: 3, dist: 36 }, lit: 'groups', look: {}, scene: 'exp',
    fig: "Ditetapkan dengan pengacakan",
  },
  {
    kicker: '3.6', title: "Memilih rancangan eksperimen", sub: "rancangan acak lengkap dan rancangan acak kelompok",
    body: `
      <p class="lede"><b>Rancangan acak lengkap</b> menugaskan semua unit ke perlakuan secara acak. <b>Rancangan acak kelompok</b> (blok) lebih dulu mengurutkan unit ke dalam <b>blok</b> berisi unit yang mirip, lalu menugaskan secara acak di dalam setiap blok.</p>
      <p>Peminum kopi rutin mungkin nyaris tidak merespons satu dosis lagi. Jika kebetulan sebagian besar dari mereka masuk ke kelompok kafein, efeknya akan tampak lebih kecil. Maka buat blok berdasarkan kebiasaan minum kopi:</p>
      <table class="data">
        <tr><th>blok</th><th>unit</th><th>kafein</th><th>plasebo</th></tr>
        <tr><td>peminum kopi</td><td>${BL_D}</td><td>${BL_D / 2}</td><td>${BL_D / 2}</td></tr>
        <tr><td>bukan peminum kopi</td><td>${BL_N}</td><td>${BL_N / 2}</td><td>${BL_N / 2}</td></tr>
      </table>
      <p>Setiap blok adalah eksperimen acak lengkap kecil, dan perlakuan dibandingkan di dalam setiap blok. Variasi yang disebabkan oleh kebiasaan minum kopi dikeluarkan dari perbandingan, sehingga efek perlakuan diestimasi dengan lebih presisi.</p>
      <p>Buat blok berdasarkan variabel yang kamu duga memengaruhi respons. Pemblokan bagi eksperimen sama seperti penstrataan bagi sampel: kelompokkan unit yang mirip terlebih dulu, lalu gunakan peluang di dalam setiap kelompok. Blok dibentuk sebelum penugasan acak, dan blok bukanlah perlakuan.</p>
      <p>“Kendalikan yang bisa kamu kendalikan, blokkan yang tidak bisa kamu kendalikan, acak sisanya.”</p>
    `,
    cam: { target: [ST.block, 1.5, 0], az: 0, el: 3, dist: 35 }, lit: 'blocks', look: {}, scene: 'block',
    fig: "Blok dulu, lalu acak",
  },
  {
    kicker: '3.6', title: "Rancangan berpasangan", sub: "blok berisi dua",
    body: `
      <p class="lede"><b>Rancangan berpasangan</b> (matched pairs) membandingkan dua perlakuan pada pasangan unit yang sangat mirip, atau pada satu unit yang mendapat kedua perlakuan.</p>
      <p>Di sini setiap dari ${M.PAIRS.n} sukarelawan diuji dua kali, sekali setelah tiap pil, pada hari yang berbeda. Lemparan koin menentukan urutannya: ${CAF_FIRST} mendapat kafein lebih dulu, ${M.PAIRS.n - CAF_FIRST} mendapat plasebo lebih dulu. Orang menjadi lebih cepat karena latihan, sehingga urutan yang tetap akan mencampuradukkan efek kafein dengan efek latihan; pengacakan urutan menyeimbangkannya.</p>
      <table class="data">
        <tr><th>sukarelawan</th>${M.PAIR_DATA.map((_, j) => `<td>${j + 1}</td>`).join('')}</tr>
        <tr><th>kafein</th>${M.PAIR_DATA.map(p => `<td>${p.caf}</td>`).join('')}</tr>
        <tr><th>plasebo</th>${M.PAIR_DATA.map(p => `<td>${p.pla}</td>`).join('')}</tr>
        <tr><th>selisih</th>${M.PAIR_DATA.map(p => `<td>${p.d}</td>`).join('')}</tr>
      </table>
      <p>Analisis memakai <b>selisih</b>, plasebo dikurangi kafein, satu untuk tiap sukarelawan: rata-rata ${f1(M.PD_MEAN)} ms, simpangan baku ${f1(M.PD_SD)} ms. Setiap sukarelawan menjadi kontrol bagi dirinya sendiri, sehingga perbedaan waktu reaksi yang besar antarorang hilang.</p>
      <p>Pasangan juga bisa berupa dua unit yang dicocokkan dengan cermat: anak kembar, dua bagian dari sebuah ladang, dua siswa dengan nilai yang sama. Lalu lemparan koin menentukan anggota pasangan yang mendapat tiap perlakuan.</p>`,
    cam: { target: [ST.pairs, 2.2, 0], az: 0, el: 3, dist: 33 }, lit: 'subjects', look: {}, scene: 'pairs',
    fig: "Setiap relawan, dua kali",
  },
  {
    kicker: '3.7', title: "Inferensi dan eksperimen", sub: "apakah selisihnya signifikan secara statistik?",
    body: `
      <p class="lede">Selisih antarkelompok perlakuan <b>signifikan secara statistik</b> jika terlalu besar untuk dijelaskan secara masuk akal oleh kebetulan dari pengacakan penugasan saja.</p>
      <p>Dalam eksperimen kafein (3.5):</p>
      <div class="eq">${tex(String.raw`\bar{x}_{\text{placebo}} - \bar{x}_{\text{caffeine}} = ${f1(M.MPLA)} - ${f1(M.MCAF)} = ${f1(M.DIFF)}\ \text{ms}`)}</div>
      <p>Bahkan jika kafein tidak berpengaruh, kedua kelompok yang masing-masing berisi ${M.EXP.n / 2} akan sedikit berbeda, tergantung siapa yang kebetulan masuk ke kelompok mana. Seberapa besar? Misalkan setiap sukarelawan akan memiliki waktu reaksi yang sama dengan pil apa pun. Bagikan lagi ${M.EXP.n} waktu itu secara acak ke dalam dua kelompok yang masing-masing berisi ${M.EXP.n / 2}, lalu hitung selisih rata-ratanya. Lakukan ${M.RAND.R} kali.</p>
      <p>Kebetulan saja menghasilkan selisih dari ${f1(R_LO)} sampai ${f1(R_HI)} ms, berpusat di sekitar 0; ${M.AS_BIG === 0 ? 'none' : M.AS_BIG} dari ${M.RAND.R} sebesar ${f1(M.DIFF)} ms. Jadi selisih sebesar ini sangat kecil kemungkinannya terjadi hanya karena kebetulan: selisih ini signifikan secara statistik, dan memberi bukti meyakinkan bahwa kafein memperpendek waktu reaksi bagi sukarelawan seperti ini.</p>
      <p>Signifikan berarti “bukan kebetulan yang masuk akal”, bukan “besar” atau “penting”. Dan selisih yang tidak signifikan tidak membuktikan bahwa perlakuan tidak berpengaruh; bisa jadi studinya terlalu kecil untuk melihatnya.</p>`,
    cam: { target: [ST.rand, 0.4, 0], az: 0, el: 3, dist: 34 }, lit: 'randDist', look: {}, scene: 'rand',
    fig: "Apa yang dilakukan peluang saja",
  },
  {
    kicker: '3.7', title: "Cakupan inferensi", sub: "apa yang boleh Anda simpulkan dari rancangan suatu studi",
    body: `
      <p class="lede">Pemilihan acak memungkinkan Anda menggeneralisasi ke populasi asal sampel. Penugasan acak memungkinkan Anda menyimpulkan sebab-akibat. Masing-masing punya satu tugas.</p>
      <table class="data">
        <tr><th></th><th>penugasan acak</th><th>tanpa penugasan acak</th></tr>
        <tr><th>pemilihan acak</th><td>sebab-akibat, untuk populasi</td><td>hanya asosiasi, untuk populasi</td></tr>
        <tr><th>tanpa pemilihan acak</th><td>sebab-akibat, untuk unit seperti yang diteliti</td><td>hanya asosiasi, untuk yang diteliti</td></tr>
      </table>
      <p><b>Eksperimen kafein</b> (lit): sukarelawan, ditugaskan secara acak. Kafein menyebabkan reaksi lebih cepat, tetapi hanya untuk orang seperti para sukarelawan ini.</p>
      <p><b>Survei SIM</b>: SRS dari sekolah, tanpa perlakuan. Proporsi sampel mengestimasi proporsi sekolah; tidak ada yang menyangkut sebab-akibat.</p>
      <p><b>Studi kopi yang membiarkan siswa memilih</b> (3.2): tidak keduanya. Studi ini menunjukkan asosiasi di antara siswa tersebut, yang mungkin dijelaskan oleh tidur.</p>
      <p>Kesalahan umum: menyatakan bahwa eksperimen acak pada sukarelawan berlaku untuk semua orang; menyatakan sebab-akibat dari survei acak yang besar. Sampel besar tidak menggantikan penugasan acak, dan penugasan acak tidak menggantikan pemilihan acak.</p>`,
    cam: { target: [ST.scope + 0.2, 0.2, 0], az: 0, el: 3, dist: 40 }, lit: 'scopeAsg', look: {}, scene: 'scope',
    fig: "Pemilihan dan penetapan",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const popNow = s => { const st = M.popAt(M.clk(s, 'pop')); return Math.min(st.k, M.KPOP - 1); };
const shown = (key, s) => M.shownOf(key, M.clk(s, key));
const scopeText = {
  scopeBoth: "Sampel acak, ditugaskan secara acak ke perlakuan: rancangan terkuat. Selisih yang signifikan menunjukkan sebab-akibat, dan kesimpulannya meluas ke populasi yang disampel.",
  scopeSel: "Sampel acak, tanpa perlakuan yang diberikan (survei). Hasilnya dapat digeneralisasi ke populasi, tetapi yang ditunjukkan hanyalah asosiasi.",
  scopeAsg: "Sukarelawan, ditugaskan secara acak: sebagian besar eksperimen. Selisih yang signifikan menunjukkan sebab-akibat, tetapi hanya untuk unit seperti yang ada dalam studi.",
  scopeNone: "Sukarelawan, kelompok apa adanya: tidak ada yang acak. Data hanya menggambarkan subjek ini, dan hanya menunjukkan asosiasi.",
};
export const PLATES = {
  population: { text: `Setiap siswa di sekolah, satu bola per siswa: populasi. Bola gelap memiliki SIM. Parameter p adalah proporsinya: ${M.COUNT}/${M.N}.`,
    facts: () => [['students', `${M.N}`], ["dengan SIM", `${M.COUNT}`], ['p', `${M.P}`]] },
  sample: { text: `${n} siswa dalam sampel ini, pemilik SIM lebih dulu. Setiap himpunan ${n} siswa memiliki peluang yang sama untuk terambil.`,
    facts: s => { const k = popNow(s); return [['sample', `${k + 1}`], ["dengan SIM", `${Math.round(M.PHATS[k] * n)} of ${n}`], ['p̂', f2(M.PHATS[k])]]; } },
  dotplot: { text: "Satu titik untuk p̂ setiap sampel. Titik-titik itu tersebar di sekitar p secara kebetulan: variabilitas sampling.", facts: () => [['samples', `${M.KPOP}`], ["rata-rata p̂", f3(M.PH_MEAN)], ["SD p̂", f3(M.PH_SD)]] },
  param: { text: "Parameter: proporsi seluruh sekolah yang memiliki SIM. Tetap, dan dalam praktik tidak diketahui.", facts: () => [['p', `${M.P}`]] },
  obsStudy: { text: "Siswa memilih sendiri. Yang lelah memilih kopi, sehingga tidur bercampur dengan kopi: variabel perancu.", facts: () => [["cukup istirahat, kopi", `${M.OBS_COUNTS.obs[0]} dari 12`], ["cukup istirahat, tanpa kopi", `${M.OBS_COUNTS.obs[1]} dari 12`]] },
  expStudy: { text: "Pengocokan acak yang memilih. Tidur kurang lebih seimbang di antara kedua kelompok, sehingga tidak dapat menjelaskan selisih di antara keduanya.", facts: () => [["cukup istirahat, kopi", `${M.OBS_COUNTS.exp[0]} dari 12`], ["cukup istirahat, tanpa kopi", `${M.OBS_COUNTS.exp[1]} dari 12`]] },
  srs: { text: `Siswa diberi label 001–${M.N}, dipilih dengan membaca angka acak tiga demi tiga, melewati angka berulang dan angka di luar rentang.`, facts: s => [['chosen', `${M.SRS_IDX.slice(0, shown('srs', s)).length} of ${n}`], ['p̂', f2(M.SRS_PHAT)]] },
  strat: { text: `SRS sebanyak ${M.STRAT_N} dalam setiap kelas. Kepemilikan SIM sangat berbeda antarkelas, sehingga cara ini membuat estimasi lebih stabil daripada SRS.`, facts: () => M.POP.grades.map((g, k) => [`grade ${g}`, `${M.STRAT[k].filter(i => M.LIC[i]).length} dari ${M.STRAT_N} memiliki SIM`]) },
  cluster: { text: `${M.CLUSTER.take} kelompok wali dipilih secara acak dan setiap siswa di dalamnya diambil. Setiap kelompok memiliki dua siswa dari tiap kelas, sehingga masing-masing adalah salinan kecil sekolah.`, facts: () => [['groups', M.CL_GROUPS.map(g => g + 1).join(', ')], ['students', `${M.CL_IDX.length}`], ['p̂', f3(M.CL_PHAT)]] },
  sys: { text: `Awal acak di antara ${M.SYS.k} pertama, lalu setiap siswa ke-${M.SYS.k} dalam daftar.`, facts: () => [['start', `${M.SYS.start}`], ['k', `${M.SYS.k}`], ['p̂', f2(M.SYS_PHAT)]] },
  frame: { text: "Daftar tempat sampel diambil. Kelas 9 tidak ada di dalamnya: undercoverage. Mereka tidak pernah bisa terpilih, dan sedikit yang mengendarai kendaraan.", facts: () => [["ada di daftar", `${M.FRAME.length} of ${M.N}`], ["proporsi yang punya SIM", f3(M.P_FRAME)], ["seluruh sekolah", `${M.P}`]] },
  stripA: { text: "Sampel 20 dari seluruh sekolah: berpusat pada p (tak bias), tetapi menyebar.", facts: () => [["rata-rata p̂", f3(SA.m)], ['SD', f3(SA.s)]] },
  stripB: { text: "Sampel 20 dari daftar portal: berpusat terlalu tinggi. Bias: setiap sampel meleset dengan cara yang sama.", facts: () => [["rata-rata p̂", f3(SB.m)], ['SD', f3(SB.s)], ["proporsi daftar", f3(M.P_FRAME)]] },
  stripC: { text: "Sampel 80 dari seluruh sekolah: tetap berpusat pada p, dan lebih kurang menyebar. Sampel acak yang lebih besar mengurangi variabilitas, bukan bias.", facts: () => [["rata-rata p̂", f3(SC.m)], ['SD', f3(SC.s)]] },
  biasParam: { text: "Parameter yang berusaha dicapai oleh sampel-sampel itu.", facts: () => [['p', `${M.P}`]] },
  units: { text: `Unit eksperimen: ${M.EXP.n} sukarelawan. Masing-masing ditugaskan ke suatu perlakuan secara acak lalu diukur.`, facts: () => [['subjects', `${M.EXP.n}`], ['caffeine', `${M.EXP.n / 2}`], ['placebo', `${M.EXP.n / 2}`]] },
  groups: { text: "Dua kelompok perlakuan, dibentuk dengan pengocokan acak. Kelompok plasebo adalah kelompok kontrol.", facts: () => [['treatments', "kafein, plasebo"], ["unit di tiap kelompok", `${M.EXP.n / 2}`]] },
  responses: { text: "Variabel respons, waktu reaksi, untuk setiap sukarelawan, menurut kelompok; garis menunjukkan rata-rata kelompok.", facts: () => [["rata-rata kafein", `${f1(M.MCAF)} ms`], ["rata-rata plasebo", `${f1(M.MPLA)} ms`], ['difference', `${f1(M.DIFF)} ms`]] },
  blocks: { text: "Sukarelawan diurutkan dulu menurut kebiasaan minum kopi (gelap: peminum rutin), lalu dibagi secara acak dalam tiap blok: kiri kafein, kanan plasebo.", facts: () => [["peminum kopi", `${BL_D / 2} + ${BL_D / 2}`], ['non-drinkers', `${BL_N / 2} + ${BL_N / 2}`]] },
  subjects: { text: "Setiap kolom adalah satu sukarelawan, diuji dua kali. Merah: kafein, biru: plasebo. Lemparan koin menentukan urutan.", facts: () => [["kafein dulu", `${CAF_FIRST}`], ["plasebo dulu", `${M.PAIRS.n - CAF_FIRST}`]] },
  pdiffs: { text: "Waktu plasebo dikurangi waktu kafein untuk tiap sukarelawan. Sebagian besar positif: lebih cepat dengan kafein.", facts: () => [["selisih rata-rata", `${f1(M.PD_MEAN)} ms`], ['SD', `${f1(M.PD_SD)} ms`]] },
  shuffle: { text: "Ke-24 waktu reaksi, tidak diubah, dibagikan lagi secara acak ke dalam dua kelompok yang masing-masing 12 (merah dan biru). Garis menunjukkan rata-rata kedua kelompok.", facts: s => { const st = M.randAt(M.clk(s, 'rand')); return [['reshuffle', st.held ? "sesuai penetapan" : `${Math.min(st.k, M.RAND.R - 1) + 1}`]]; } },
  randDist: { text: "Selisih rata-rata yang dihasilkan oleh kebetulan saja, satu titik untuk setiap pengocokan ulang. Berpusat di sekitar 0.", facts: () => [['reshuffles', `${M.RAND.R}`], ['range', `${f1(R_LO)} sampai ${f1(R_HI)} ms`], ["sebesar yang teramati", `${M.AS_BIG}`]] },
  observed: { text: "Selisih yang sebenarnya ditemukan eksperimen. Melampaui hampir semua yang dihasilkan kebetulan saja: signifikan secara statistik.", facts: () => [['observed', `${f1(M.DIFF)} ms`]] },
  ...Object.fromEntries(M.SCOPE.map(c => [c.key, { text: scopeText[c.key], facts: () => [["digeneralisasi ke populasi", c.sel ? 'yes' : 'no'], ["sebab dan akibat", c.asg ? 'yes' : 'no']] }])),
};
