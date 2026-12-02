// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
// a × 10ⁿ, in HTML and in tex
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const nm = x => (x * 1e9).toFixed(0), mm = (x, n = 2) => (x * 1e3).toFixed(n);
const S = M.STRING;

export const PAGES = [
  {
    kicker: "Bab 18", title: "Gelombang, bunyi, dan optika fisis", sub: "gelombang, interferensi, dan cahaya",
    body: `
      <p class="lede">Gelombang membawa energi dari satu tempat ke tempat lain sementara zat yang dilaluinya tetap di tempatnya. Tali yang dipetik, udara dalam pipa, dan cahaya sendiri semuanya melakukannya.</p>
      <p>Pada gambar, tali yang diikat di kedua ujungnya bergetar dalam tiga lengkungan. Dua gelombang merambat sepanjang tali ke arah berlawanan dan dijumlahkan sehingga beberapa titik tidak pernah bergerak sama sekali. Di bawahnya, udara dalam pipa terbuka dan pipa tertutup melakukan hal yang sama sepanjang pipa.</p>
      <p>Bab ini dimulai dengan apa itu gelombang dan seberapa cepat ia bergerak, lalu mengikuti gelombang ke batas medium, melalui polarisator, dan melewati sumber yang bergerak. Kemudian gelombang dijumlahkan: layangan, gelombang berdiri, dan pita terang dan gelap yang dibuat cahaya melalui celah dan pada selaput tipis, bukti bahwa cahaya adalah gelombang.</p>`,
    cam: { target: [ST.stand, -0.3, 0], az: 0, el: 6, dist: 34 }, lit: 'standing', look: {}, scene: 'stand',
    fig: "Sebuah tali dan dua pipa dalam gelombang berdiri",
  },
  {
    kicker: '18.1', title: "Sifat pulsa gelombang dan gelombang", sub: "energi berpindah, medium tetap",
    body: `
      <p class="lede"><b>Gelombang</b> membawa energi dan momentum dari satu tempat ke tempat lain tanpa membawa materi bersamanya. Tiap bagian medium bergerak sedikit lalu kembali; gangguannya yang merambat.</p>
      <p><b>Gelombang mekanik</b>, seperti gelombang pada tali atau bunyi, memerlukan medium untuk merambat. <b>Gelombang elektromagnetik</b> tidak memerlukannya: cahaya melintasi ruang hampa dengan <i>c</i> = ${sci(M.C_LIGHT)} m/s.</p>
      <p>Pada gelombang <b>transversal</b> medium bergerak tegak lurus arah rambat gelombang, seperti tali pada gambar. Pada gelombang <b>longitudinal</b> medium bergerak bolak-balik sepanjang arah itu, membentuk <b>rapatan</b>, tempat medium berdesakan, dan <b>renggangan</b>, tempat medium merenggang. Bunyi di udara bersifat longitudinal.</p>
      <p>Laju gelombang ditentukan oleh mediumnya, bukan oleh seberapa keras atau seberapa sering ia digetarkan. Pada tali dengan tegangan <i>F</i><sub>T</sub> dan massa per panjang <i>m</i>/ℓ:</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{F_T}{m/\ell}}`)}</div>
      <p><b>Contoh.</b> Tali dengan <i>m</i>/ℓ = ${S.mu.toFixed(4)} kg/m ditegangkan dengan ${f(S.FT)} N:</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{${f(S.FT)}\ \text{N}}{${S.mu.toFixed(4)}\ \text{kg/m}}} = ${f(M.V_STRING)}\ \text{m/s}`)}</div>
      <p>Tegangan empat kali lipat menggandakan laju, menjadi ${f(M.V_STRING4, 0)} m/s. Bunyi merambat sekitar ${M.V_SOUND} m/s di udara pada 20 °C, dan lebih cepat di udara yang lebih hangat.</p>
      <p><b>Amplitudo</b> adalah simpangan terbesar dari keadaan diam. Amplitudo yang lebih besar membawa lebih banyak energi. Untuk bunyi, amplitudo adalah seberapa jauh tekanan berayun di atas dan di bawah normal, dan ia menentukan kerasnya bunyi.</p>`,
    cam: { target: [ST.pulse, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'bit', look: {}, scene: 'pulse',
    fig: "Pulsa transversal dan gelombang longitudinal",
  },
  {
    kicker: '18.2', title: "Gelombang periodik", sub: "λ = v/f",
    body: `
      <p class="lede">Sumber yang mengulang geraknya memancarkan <b>gelombang periodik</b>. Tiap titik medium menjalani siklus yang sama, berulang-ulang.</p>
      <p><b>Periode</b> <i>T</i> adalah waktu untuk satu siklus, dan <b>frekuensi</b> <i>f</i> adalah jumlah siklus per detik:</p>
      <div class="eq">${tex(String.raw`T = \frac{1}{f}`)}</div>
      <p><b>Panjang gelombang</b> λ adalah panjang satu siklus sepanjang gelombang, dari puncak ke puncak. Dalam satu periode gelombang bergerak sejauh satu panjang gelombang, sehingga</p>
      <div class="eq">${tex(String.raw`v = \frac{\lambda}{T} = \lambda f \qquad \lambda = \frac{v}{f}`)}</div>
      <p><b>Contoh.</b> Tali pada 14.1 (<i>v</i> = ${f(M.V_STRING)} m/s) digetarkan pada ${f(M.PER.f)} Hz:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{${f(M.V_STRING)}}{${f(M.PER.f)}} = ${M.PER_LAM.toFixed(2)}\ \text{m} \\ T &= \frac{1}{${f(M.PER.f)}} = ${M.PER_T.toFixed(4)}\ \text{s}\end{aligned}`)}</div>
      <p>Kedua grafik tampak mirip tetapi mengatakan hal yang berbeda. Simpangan terhadap posisi, potret seluruh tali, menunjukkan λ: ${tex.inline(String.raw`y(x) = A\cos(2\pi x/\lambda)`)}. Simpangan terhadap waktu, untuk satu titik, menunjukkan <i>T</i>: ${tex.inline(String.raw`y(t) = A\cos(2\pi f t)`)}.</p>
      <p>Sumber menentukan frekuensi; medium menentukan laju. Jadi untuk bunyi, <b>nada</b> yang lebih tinggi berarti frekuensi yang lebih tinggi dan panjang gelombang yang lebih pendek: garpu tala ${M.SOUND.f} Hz membuat gelombang sepanjang ${M.SOUND_LAM.toFixed(3)} m di udara. Amplitudo tidak bergantung pada frekuensi, tetapi pada amplitudo yang sama gelombang berfrekuensi lebih tinggi membawa lebih banyak energi.</p>`,
    cam: { target: [ST.per, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'point', look: {}, scene: 'per',
    fig: "Potret dan riwayat gelombang 40.0 Hz",
  },
  {
    kicker: '18.3', title: "Perilaku gelombang di batas", sub: "dipantulkan, diteruskan, kadang terbalik",
    body: `
      <p class="lede">Ketika gelombang mencapai batas antara dua medium, sebagian <b>dipantulkan</b> kembali dan sebagian <b>diteruskan</b> ke medium baru.</p>
      <p>Memasuki medium tempat gelombang merambat <b>lebih lambat</b> (tali yang lebih berat, misalnya), pulsa pantul kembali <b>terbalik</b>. Memasuki medium tempat gelombang merambat <b>lebih cepat</b>, pulsa kembali tegak. Pulsa yang diteruskan selalu tegak.</p>
      <p>Tali yang diikat pada dinding adalah kasus ekstrem dari medium lambat: ujungnya tidak dapat bergerak, dan seluruh pulsa dipantulkan terbalik. Tali yang ujungnya bebas meluncur memantulkannya tegak.</p>
      <p><b>Frekuensi</b> tidak berubah di batas: medium baru digetarkan oleh medium lama, siklus demi siklus. Lajunya berubah, sehingga panjang gelombang ikut berubah.</p>
      <p><b>Contoh.</b> Gelombang ${f(M.PER.f)} Hz dari 14.2 berpindah ke tali yang ${M.BND_MU} kali lebih berat per meter, dengan tegangan yang sama:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v_2 &= \sqrt{\frac{${f(S.FT)}}{${M.BND_MU}(${S.mu.toFixed(4)})}} = ${f(M.V_HEAVY)}\ \text{m/s} \\ \lambda_2 &= \frac{${f(M.V_HEAVY)}}{${f(M.PER.f)}} = ${(M.V_HEAVY / M.PER.f).toFixed(2)}\ \text{m}\end{aligned}`)}</div>
      <p>Separuh laju, separuh panjang gelombang, ${f(M.PER.f)} Hz yang sama. Pada gambar, pulsa yang diteruskan lebih sempit pada tali lambat dan lebih lebar pada tali cepat, karena alasan yang sama.</p>`,
    cam: { target: [ST.bnd, 0, 0], az: 0, el: 5, dist: 28 }, lit: 'lightHeavy', look: {}, scene: 'bnd',
    fig: "Sebuah pulsa mengenai tali yang lebih berat, dan yang lebih ringan",
  },
  {
    kicker: '18.4', title: "Polarisasi", sub: "hanya gelombang transversal yang dapat terpolarisasi",
    body: `
      <p class="lede">Pada gelombang transversal, medium atau medan bergerak melintang terhadap arah rambat, dan melintang dapat berarti atas-bawah, kiri-kanan, atau apa pun di antaranya. Gelombang yang bergerak hanya dalam satu arah <b>terpolarisasi</b>.</p>
      <p>Cahaya dari Matahari atau bohlam <b>tidak terpolarisasi</b>: medan listriknya mengarah ke segala arah melintang berkas, berubah-ubah sepanjang waktu. <b>Polarisator</b> hanya meneruskan bagian medan yang sejajar sumbunya, sehingga yang keluar terpolarisasi sepanjang sumbu itu dan memiliki intensitas (daya per luas) yang lebih rendah.</p>
      <p>Polarisator kedua, <b>analisator</b>, yang diputar ke sumbu yang sama meneruskan cahaya itu. Jika diputar menjauh, ia meneruskan lebih sedikit, dan bila bersilangan pada 90° ia tidak meneruskan sama sekali.</p>
      <p>Hanya gelombang transversal yang dapat terpolarisasi. Cahaya dapat, yang merupakan bukti bahwa cahaya adalah gelombang transversal. Bunyi tidak dapat: udaranya bergerak hanya sepanjang arah rambat, sehingga tidak ada arah melintang untuk dipilih.</p>
      <p>Cahaya yang dipantulkan dari air atau jalan terpolarisasi sebagian, kebanyakan kiri-kanan. Kacamata hitam terpolarisasi memiliki sumbu vertikal, sehingga menahan sebagian besar silau itu sambil meneruskan sisa pemandangan.</p>`,
    cam: { target: [ST.pol + 0.4, 0, 0], az: 30, el: 18, dist: 30 }, lit: 'analyzer', look: {}, scene: 'pol',
    fig: "Sebuah polarisator dan analisator yang berputar",
  },
  {
    kicker: '18.5', title: "Gelombang elektromagnetik", sub: "medan yang membawa dirinya sendiri",
    body: `
      <p class="lede"><b>Gelombang elektromagnetik</b> adalah medan listrik dan medan magnet yang berosilasi bersama. Setiap medan yang berubah membangkitkan medan yang lain, sehingga gelombang tidak memerlukan medium.</p>
      <p>Kedua medan saling tegak lurus dan tegak lurus arah rambat: gelombang EM bersifat transversal. Keduanya naik dan turun serempak. Dalam ruang hampa setiap gelombang EM merambat pada <i>c</i> = ${sci(M.C_LIGHT)} m/s, sehingga λ = <i>c</i>/<i>f</i>.</p>
      <p><b>Contoh.</b> Stasiun radio FM yang menyiarkan pada ${f(M.FM.f / 1e6, 0)} MHz, dan cahaya hijau dengan panjang gelombang ${nm(M.GREEN.lam)} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{${sciT(M.C_LIGHT)}}{${sciT(M.FM.f)}} = ${M.FM_LAM.toFixed(2)}\ \text{m} \\ f &= \frac{${sciT(M.C_LIGHT)}}{${sciT(M.GREEN.lam)}} = ${sciT(M.GREEN_F)}\ \text{Hz}\end{aligned}`)}</div>
      <p><b>Spektrum elektromagnetik</b> adalah seluruh rentangnya, berurutan dari panjang gelombang yang makin pendek (dan frekuensi yang makin tinggi):</p>
      <p class="eq">${M.SPECTRUM.join(' → ')}</p>
      <p>Cahaya tampak adalah pita sempit di tengah, dari merah (panjang gelombang terpanjang) melalui jingga, kuning, hijau, dan biru sampai ungu (terpendek). Urutannya yang penting, bukan batas persis tiap pita.</p>`,
    cam: { target: [ST.em, -0.5, 0], az: 16, el: 12, dist: 30 }, lit: 'efield', look: {}, scene: 'em',
    fig: "Gelombang elektromagnetik dan spektrumnya",
  },
  {
    kicker: '18.6', title: "Efek Doppler", sub: "lebih tinggi di depan, lebih rendah di belakang",
    body: `
      <p class="lede">Sirene ambulans terdengar lebih tinggi saat mendekatimu dan nadanya turun saat melewati dan menjauh. Perubahan itu adalah <b>efek Doppler</b>.</p>
      <p>Sumber memancarkan satu puncak per periode, masing-masing menyebar dengan laju gelombang dari tempat sumber berada saat puncak itu dipancarkan. Sumber yang bergerak menuju pendengar menaruh tiap puncak baru lebih dekat di belakang yang sebelumnya, sehingga puncak-puncak tiba menumpuk: panjang gelombang lebih pendek dan frekuensi teramati <b>lebih tinggi</b>. Di belakang sumber, puncak-puncak itu merenggang: panjang gelombang lebih panjang dan frekuensi <b>lebih rendah</b>.</p>
      <p>Hal yang sama terjadi bila pendengar yang bergerak: menuju sumber, lebih banyak puncak mencapai pendengar tiap detik. Yang penting adalah gerak relatif. Mendekat: lebih tinggi; menjauh: lebih rendah. Makin besar laju relatif, makin besar pergeserannya.</p>
      <p>Sumber itu sendiri tidak mengubah frekuensinya. Pendengar yang bergerak bersamanya mendengar nada yang sebenarnya.</p>
      <p>Cahaya juga menunjukkan efek ini. Bintang atau galaksi yang menjauhi kita cahayanya bergeser ke panjang gelombang yang lebih panjang (pergeseran merah); yang mendekat bergeser ke yang lebih pendek.</p>
      <p>Pada gambar, sumber berayun bolak-balik hingga ${f(M.DOP_RATIO, 2)} kali laju gelombang.</p>`,
    cam: { target: [ST.dop, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'crests', look: {}, scene: 'dop',
    fig: "Puncak-puncak dari sumber yang bergerak",
  },
  {
    kicker: '18.7', title: "Interferensi gelombang dan layangan", sub: "gelombang dijumlahkan di tempat mereka bertemu",
    body: `
      <p class="lede">Ketika dua gelombang bertemu dalam medium yang sama, simpangan di tiap titik adalah jumlah simpangan yang akan ditimbulkan oleh masing-masing gelombang sendirian. Itulah <b>prinsip superposisi</b>.</p>
      <p>Dua pulsa bertabrakan, dijumlahkan selama tumpang tindih, dan berlalu tanpa berubah, seolah-olah yang lain tidak pernah ada. Di tempat dua puncak atau dua lembah bertemu, simpangannya bertambah: <b>interferensi konstruktif</b>. Di tempat puncak bertemu lembah, keduanya saling meniadakan: <b>interferensi destruktif</b>.</p>
      <p>Dua bunyi dengan frekuensi sedikit berbeda bergeser masuk dan keluar dari keserempakan. Saat serempak mereka dijumlahkan dan bunyinya keras; saat tak serempak mereka saling meniadakan dan bunyinya lembut. Kerasnya naik dan turun pada <b>frekuensi layangan</b>:</p>
      <div class="eq">${tex(String.raw`|f_\text{beat}| = |f_1 - f_2|`)}</div>
      <p><b>Contoh.</b> Garpu tala ${M.FORKS.f1} Hz dan ${M.FORKS.f2} Hz yang dibunyikan bersama menghasilkan ${M.FORKS_BEAT} layangan per detik. Pada gambar, ${M.BEAT.f1} Hz dan ${M.BEAT.f2} Hz menghasilkan ${M.BEAT_F} layangan dalam detik yang ditampilkan.</p>
      <p>Pemusik menyetem dengan cara ini: bunyikan nada terhadap acuan dan sesuaikan sampai layangan melambat dan berhenti. Layangan memberi tahu selisih antar frekuensi, bukan mana yang lebih tinggi; untuk mengetahuinya, ubah salah satu sedikit dan lihat apakah layangan menjadi lebih cepat atau lebih lambat.</p>`,
    cam: { target: [ST.sup, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'beats', look: {}, scene: 'sup',
    fig: "Pulsa yang saling melewati, dan layangan",
  },
  {
    kicker: '18.8', title: "Gelombang berdiri", sub: "simpul, perut, dan harmonik",
    body: `
      <p class="lede">Dua gelombang identik yang merambat berlawanan arah, seperti gelombang pada tali dan pantulannya dari ujung, menjumlah menjadi <b>gelombang berdiri</b>: pola yang berosilasi di tempat tanpa merambat.</p>
      <p>Pada <b>simpul</b> kedua gelombang selalu saling meniadakan dan medium tidak pernah bergerak. Di tengah-tengah antara simpul, pada <b>perut</b>, medium bergerak paling jauh. Simpul-simpul yang bertetangga terpisah setengah panjang gelombang.</p>
      <p>Hanya panjang gelombang tertentu yang muat. Tali yang diikat di kedua ujungnya memiliki simpul di tiap ujung, sehingga memuat bilangan bulat setengah panjang gelombang, dan <b>harmoniknya</b> adalah</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\lambda_n = \frac{2L}{n} \qquad f_n = \frac{nv}{2L} \\ n = 1, 2, 3, \dots\end{gathered}`)}</div>
      <p><b>Contoh.</b> Tali dengan laju ${f(M.V_STRING)} m/s itu panjangnya ${M.STAND.L.toFixed(2)} m. Nada dasarnya ${f(M.STAND_F1)} Hz, dan harmonik ketiga pada gambar ${f(M.standF(3), 0)} Hz, dengan λ = ${M.STAND_LAM.toFixed(3)} m.</p>
      <p>Dalam pipa, udara bergerak bolak-balik sepanjang pipa. Ujung <b>terbuka</b> adalah perut simpangan; ujung <b>tertutup</b> adalah simpul. Pipa yang terbuka di kedua ujung berperilaku seperti tali (dan seperti tali yang bebas di kedua ujung): setiap harmonik, ${tex.inline(String.raw`f_n = nv/2L`)}. Pipa tertutup di satu ujung memiliki simpul di satu ujung dan perut di ujung lain, sehingga memuat bilangan ganjil seperempat panjang gelombang: ${tex.inline(String.raw`f_n = nv/4L`)}, dengan <i>n</i> hanya ganjil. Begitu pula tali yang diikat di satu ujung dan bebas di ujung lain.</p>
      <table class="data">
        <tr><th>pipa ${M.PIPE.L.toFixed(3)} m, <i>v</i> = ${M.V_SOUND} m/s</th><td><i>n</i> = 1</td><td>2</td><td>3</td></tr>
        <tr><th>terbuka di kedua ujung (Hz)</th><td>${f(M.OPEN_F(1), 0)}</td><td>${f(M.OPEN_F(2), 0)}</td><td>${f(M.OPEN_F(3), 0)}</td></tr>
        <tr><th>tertutup di satu ujung (Hz)</th><td>${f(M.CLOSED_F(1))}</td><td>tidak ada</td><td>${f(M.CLOSED_F(3))}</td></tr>
      </table>`,
    cam: { target: [ST.stand, -0.3, 0], az: 0, el: 6, dist: 32 }, lit: 'nodes', look: {}, scene: 'stand',
    fig: "Gelombang berdiri pada tali dan dalam pipa",
  },
  {
    kicker: '18.9', title: "Difraksi", sub: "gelombang menyebar melalui celah dan di sekitar tepi",
    body: `
      <p class="lede">Gelombang yang melewati bukaan, atau melewati tepi, menyebar ke daerah di belakangnya. Itulah <b>difraksi</b>. Ia paling kuat bila bukaan sebesar panjang gelombangnya.</p>
      <p>Bunyi, dengan panjang gelombang sekitar satu meter, membelok di sekitar ambang pintu, sehingga kamu mendengar di balik sudut. Cahaya, dengan panjang gelombang sekitar ${nm(M.SS.lam)} nm, memerlukan celah yang jauh lebih sempit sebelum penyebarannya mudah terlihat.</p>
      <p>Cahaya melalui celah tunggal selebar <i>a</i> membentuk pusat terang yang lebar dengan pita yang lebih redup di sampingnya. Cahaya dari kedua separuh celah saling meniadakan pada sudut-sudut tempat selisih lintasan melintasi celah, ${tex.inline(String.raw`\Delta D = a\sin\theta`)}, adalah bilangan bulat panjang gelombang:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}a\sin\theta = m\lambda \qquad a\frac{y_\text{min}}{L} \approx m\lambda \\ m = 1, 2, 3, \dots\end{gathered}`)}</div>
      <p>Bentuk kedua memakai hampiran sudut kecil untuk layar yang berjarak <i>L</i>.</p>
      <p><b>Contoh.</b> Cahaya ${nm(M.SS.lam)} nm melewati celah selebar ${mm(M.SS.a, 4)} mm ke layar sejauh ${f(M.SS.L, 2)} m. Pita gelap pertama berada pada</p>
      <div class="eq">${tex(String.raw`\begin{aligned}y_1 &= \frac{\lambda L}{a} = \frac{(${sciT(M.SS.lam)})(${f(M.SS.L, 2)})}{${sciT(M.SS.a)}} \\ &= ${(M.SS_Y1 * 100).toFixed(2)}\ \text{cm}\end{aligned}`)}</div>
      <p>Pita terang pusat membentang dari satu minimum pertama ke minimum pertama lainnya, ${(2 * M.SS_Y1 * 100).toFixed(2)} cm, dua kali selebar yang lain. Celah yang lebih sempit menyebarkan pola lebih lebar. Pola juga bergantung pada bentuk bukaan: lubang bundar membuat cakram terang dengan cincin di sekelilingnya.</p>`,
    cam: { target: [ST.slit + 2.2, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'slitScreen', look: {}, scene: 'slit',
    fig: "Sebuah celah tunggal dan pita-pitanya",
  },
  {
    kicker: '18.10', title: "Interferensi celah ganda dan kisi difraksi", sub: "d sin θ = mλ",
    body: `
      <p class="lede">Cahaya melalui dua celah sempit yang berjarak <i>d</i> menyebar dari masing-masing dan tumpang tindih. Kedua celah disinari gelombang yang sama, sehingga bertindak sebagai dua sumber yang serempak, dan pada layar mereka membuat <b>pita</b> terang dan gelap yang berjarak sama.</p>
      <p>Untuk mencapai titik pada sudut θ, cahaya dari satu celah menempuh jarak lebih jauh daripada cahaya dari celah lain sebesar ${tex.inline(String.raw`\Delta D = d\sin\theta`)}. Bila itu bilangan bulat panjang gelombang, gelombang tiba serempak dan pitanya terang:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}d\sin\theta = m\lambda \qquad d\frac{y_\text{max}}{L} \approx m\lambda \\ m = 0, 1, 2, \dots\end{gathered}`)}</div>
      <p>Di tengah-tengahnya, tempat Δ<i>D</i> adalah bilangan bulat ditambah setengah panjang gelombang, keduanya saling meniadakan. Pita terang berjarak sama, Δ<i>y</i> = λ<i>L</i>/<i>d</i>, dan meredup ke arah sisi karena mengikuti pola celah tunggal masing-masing celah.</p>
      <p><b>Contoh.</b> Celah berjarak ${mm(M.DS.d, 3)} mm, cahaya ${nm(M.DS.lam)} nm, layar sejauh ${f(M.DS.L, 2)} m:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta y &= \frac{(${sciT(M.DS.lam)})(${f(M.DS.L, 2)})}{${sciT(M.DS.d)}} \\ &= ${mm(M.DS_DY)}\ \text{mm}\end{aligned}`)}</div>
      <p>Percobaan celah ganda Young menunjukkan ini pada 1801. Partikel akan membuat dua pita terang; hanya gelombang yang dapat saling meniadakan sehingga membuat pita gelap, jadi ini bukti bahwa cahaya adalah gelombang.</p>
      <p><b>Kisi difraksi</b> memiliki banyak celah berjarak sama. Maksimum terangnya berada pada sudut yang sama, d sin θ = mλ, tetapi jauh lebih tajam dan lebih terang. Dengan cahaya putih, pusat (<i>m</i> = 0) tetap putih, dan tiap orde yang lebih tinggi menyebar menjadi spektrum dengan ungu paling dekat ke pusat dan merah paling jauh. Untuk ${M.GRATING.lines} garis per mm, merah orde pertama (${nm(M.RED)} nm) berada pada ${f(M.gratingDeg(M.RED))}° dan ungu (${nm(M.VIOLET)} nm) pada ${f(M.gratingDeg(M.VIOLET))}°.</p>`,
    cam: { target: [ST.dbl + 2.8, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'paths', look: {}, scene: 'dbl',
    fig: "Dua celah dan pita-pitanya",
  },
  {
    kicker: '18.11', title: "Interferensi lapisan tipis", sub: "warna dari dua pemantulan",
    body: `
      <p class="lede">Warna gelembung sabun atau lapisan minyak berasal dari cahaya yang dipantulkan permukaan atas selaput berinterferensi dengan cahaya yang dipantulkan permukaan bawahnya.</p>
      <p>Pemantulan dari medium berindeks bias <b>lebih tinggi</b> membalik gelombang: perubahan fase 180°, setengah siklus. Pemantulan dari indeks <b>lebih rendah</b> tidak membaliknya, dan cahaya yang masuk ke medium baru tidak pernah terbalik.</p>
      <p>Pada datang tegak lurus, pemantulan kedua menempuh tambahan 2<i>t</i> melalui selaput setebal <i>t</i>, tempat panjang gelombangnya λ/<i>n</i>. Hitung pembalikannya, lalu bandingkan: jika tepat satu pemantulan membalik, keduanya tiba serempak bila 2<i>t</i> adalah bilangan bulat ditambah setengah dari λ/<i>n</i>; jika keduanya atau tidak satu pun membalik, bila 2<i>t</i> adalah bilangan bulat dari λ/<i>n</i> (Δ<i>D</i> = <i>m</i>λ).</p>
      <p><b>Contoh.</b> Selaput sabun (<i>n</i> = ${M.SOAP.n}) memiliki udara di kedua sisinya, sehingga hanya pemantulan atas yang membalik. Selaput tertipis yang memantulkan cahaya ${nm(M.SOAP.lam)} nm dengan terang memiliki 2<i>t</i> = ½(λ/<i>n</i>):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{\lambda}{4n} = \frac{${nm(M.SOAP.lam)}\ \text{nm}}{4(${M.SOAP.n})} \\ &= ${(M.SOAP_T * 1e9).toFixed(1)}\ \text{nm}\end{aligned}`)}</div>
      <p>Tiap ketebalan memperkuat panjang gelombang yang berbeda, sehingga selaput dengan ketebalan yang berubah menunjukkan pita warna. Selaput yang jauh lebih tipis daripada panjang gelombang hampir tidak memantulkan apa pun: pemantulan atas yang terbalik meniadakan pemantulan bawah, dan gelembung menjadi gelap tepat sebelum pecah.</p>
      <p><b>Lapisan antirefleksi</b> pada lensa bekerja dengan cara sebaliknya. Magnesium fluorida (<i>n</i> = ${M.AR.n}) pada kaca (<i>n</i> = ${M.AR.glass}): kedua pemantulan terjadi dari indeks yang lebih tinggi, keduanya membalik, dan keduanya saling meniadakan bila lapisan setebal seperempat panjang gelombang di dalam lapisan, ${tex.inline(String.raw`t = \lambda/4n`)} = ${(M.AR_T * 1e9).toFixed(1)} nm untuk cahaya ${nm(M.AR.lam)} nm.</p>`,
    cam: { target: [ST.film - 0.3, 0, 0], az: 0, el: 5, dist: 30 }, lit: 'sum', look: {}, scene: 'film',
    fig: "Dua pemantulan dari selaput sabun",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
export const PLATES = {
  string: { text: "Tali panjang dengan satu pulsa yang merambat di sepanjangnya. Tiap bagian tali bergerak naik lalu turun saat pulsa lewat; pulsanya sendiri bergerak sepanjang tali.", facts: s => [["pulsa pada", `${f(M.pulseX(s.c))} (satuan gambar)`], ["laju pada tali sebenarnya", `${f(M.V_STRING)} m/s`]] },
  bit: { text: "Satu bagian tali. Ia bergerak lurus naik dan turun saat pulsa lewat dan berakhir di tempat semula: gelombang membawa energi, bukan materi.", facts: s => [['height', `${f(M.pulseY(1.0, s.c), 2)} (satuan gambar)`]] },
  speed: { text: `Kecepatan gelombang. Pada tali, ia hanya bergantung pada tegangan dan massa per panjang: ${f(S.FT)} N dan ${S.mu.toFixed(4)} kg/m memberikan ${f(M.V_STRING)} m/s.`, facts: () => [["v = √(F_T/(m/ℓ))", `${f(M.V_STRING)} m/s`]] },
  coils: { text: "Deretan kumparan, seperti pegas yang diregangkan. Masing-masing bergerak bolak-balik sepanjang deretan; tempat yang berdesakan (rapatan) dan tempat yang merenggang (renggangan) merambat di sepanjangnya. Bunyi di udara adalah gelombang jenis ini.", facts: () => [['wavelength', "rapatan ke rapatan"]] },
  coil: { text: "Satu kumparan. Ia berosilasi di sekitar tempatnya sendiri dan tidak pernah ikut merambat bersama gelombang.", facts: s => [['displacement', `${f(M.longXi(1.0, s.c), 2)} (satuan gambar)`]] },
  snapshot: { text: `Seluruh tali pada satu saat: simpangan terhadap posisi. Puncak ke puncak adalah satu panjang gelombang, ${M.PER_LAM.toFixed(2)} m.`, facts: () => [["λ = v/f", `${M.PER_LAM.toFixed(2)} m`], ['amplitude', cm(M.PER.A)]] },
  point: { text: `Satu titik pada tali, ${M.PER_X0} m dari ujung. Ia bergerak naik dan turun; ia tidak bergerak sepanjang tali.`, facts: s => [['displacement', cm(M.perY(M.PER_X0, s.c))]] },
  lambda: { text: "Panjang gelombang: panjang satu siklus penuh gelombang, di sini dari satu puncak ke puncak berikutnya.", facts: () => [['λ', `${M.PER_LAM.toFixed(2)} m`]] },
  perV: { text: "Gelombang bergerak sejauh satu panjang gelombang dalam tiap periode, sehingga v = λ/T = λf.", facts: () => [['v', `${f(M.V_STRING)} m/s`]] },
  history: { text: "Simpangan titik yang ditandai terhadap waktu. Satu siklus memerlukan satu periode.", facts: s => [['t', `${(M.perTime(s.c) * 1000).toFixed(1)} ms`], ['displacement', cm(M.perY(M.PER_X0, s.c))]] },
  period: { text: "Periode: waktu untuk satu siklus, T = 1/f.", facts: () => [['T', `${(M.PER_T * 1000).toFixed(1)} ms`], ['f', `${f(M.PER.f)} Hz`]] },
  amp: { text: "Amplitudo: simpangan terbesar dari keadaan diam. Ia ditentukan oleh seberapa keras tali digetarkan, bukan oleh frekuensi.", facts: () => [['A', cm(M.PER.A)]] },
  lightHeavy: { text: "Tali ringan diikat pada tali berat. Pulsa melambat pada tali berat, dan pantulannya kembali terbalik.", facts: () => [['reflected', `${f(M.reflF(2, 1), 2)} dari tinggi (terbalik)`], ['transmitted', `${f(M.transF(2, 1), 2)} dari tinggi`]] },
  heavyLight: { text: "Tali berat diikat pada tali ringan. Pulsa mempercepat pada tali ringan, dan pantulannya kembali tegak.", facts: () => [['reflected', `${f(M.reflF(1, 2), 2)} dari tinggi (tegak)`], ['transmitted', `${f(M.transF(1, 2), 2)} dari tinggi`]] },
  polarizer: { text: "Polarisator dengan sumbu vertikal. Ia meneruskan bagian medan listrik sepanjang sumbunya dan menyerap sisanya, sehingga cahaya yang keluar terpolarisasi vertikal dan kurang intens.", facts: () => [['axis', 'vertical']] },
  analyzer: { text: "Polarisator kedua, diputar sebesar θ dari yang pertama. Makin besar putarannya, makin sedikit cahaya yang lewat; pada 90° tidak ada.", facts: s => [['θ', `${f(M.polAngle(s.c), 0)}°`], ["medan yang diteruskan", `${(100 * M.polPass(s.c)).toFixed(0)}%`]] },
  field: { text: "Medan listrik cahaya, digambar sebagai anak panah sepanjang berkas. Sebelum polarisator ia mengarah ke segala arah melintang berkas; sesudahnya, hanya sepanjang sumbu.", facts: () => [['direction', "selalu tegak lurus berkas"]] },
  efield: { text: "Medan listrik: atas-bawah, melintang arah rambat.", facts: () => [["serempak dengan", "medan magnet"]] },
  bfield: { text: "Medan magnet: tegak lurus medan listrik dan arah rambat, naik dan turun bersamanya.", facts: () => [] },
  cdir: { text: "Setiap gelombang elektromagnetik merambat dengan laju yang sama dalam ruang hampa.", facts: () => [['c', `${sci(M.C_LIGHT)} m/s`]] },
  spectrum: { text: "Spektrum elektromagnetik, dari panjang gelombang terpanjang sampai terpendek. Cahaya tampak adalah pita sempit dari merah sampai ungu.", facts: () => [['order', M.SPECTRUM.join(', ')]] },
  source: { text: "Sumber bunyi yang berayun bolak-balik. Frekuensinya sendiri tidak pernah berubah.", facts: s => [['velocity', `${f(M.dopV(s.c) / M.DOP.v, 2)} dari laju gelombang`]] },
  crests: { text: "Setiap puncak menyebar melingkar dari tempat sumber berada saat puncak itu dipancarkan. Di depan sumber yang bergerak mereka menumpuk; di belakangnya mereka merenggang.", facts: () => [["satu puncak setiap", `${M.DOP.Te} s (digambar)`]] },
  earR: { text: "Pendengar di sebelah kanan. Selama sumber bergerak menuju pendengar, puncak-puncak tiba lebih rapat: nada lebih tinggi.", facts: s => [['hears', M.dopV(s.c) > 0.15 ? "lebih tinggi daripada sumber" : M.dopV(s.c) < -0.15 ? "lebih rendah daripada sumber" : "nada sumber itu sendiri"]] },
  earL: { text: "Pendengar di sebelah kiri. Selama sumber bergerak menjauhinya, puncak-puncak tiba lebih berjauhan: nada lebih rendah.", facts: s => [['hears', M.dopV(s.c) < -0.15 ? "lebih tinggi daripada sumber" : M.dopV(s.c) > 0.15 ? "lebih rendah daripada sumber" : "nada sumber itu sendiri"]] },
  constructive: { text: "Dua pulsa tegak yang bertemu. Selama tumpang tindih, simpangan tali adalah jumlahnya, dua kali lebih tinggi; lalu masing-masing berlanjut tanpa berubah.", facts: () => [["saat tumpang tindih penuh", "2 × tinggi"]] },
  destructive: { text: "Sebuah pulsa tegak dan sebuah pulsa terbalik. Saat tumpang tindih penuh keduanya saling meniadakan dan tali sesaat datar; lalu masing-masing berlanjut tanpa berubah.", facts: () => [["saat tumpang tindih penuh", '0']] },
  twoWaves: { text: `Dua gelombang ${M.BEAT.f1} Hz dan ${M.BEAT.f2} Hz selama satu detik. Mereka mulai serempak, bergeser menjauh, dan kembali serempak.`, facts: () => [['f₁', `${M.BEAT.f1} Hz`], ['f₂', `${M.BEAT.f2} Hz`]] },
  beats: { text: "Jumlahnya. Ia keras di tempat keduanya serempak dan senyap di tempat keduanya saling meniadakan: layangan.", facts: s => [["f_layangan = |f₁ − f₂|", `${M.BEAT_F} Hz`], ['t', `${M.beatT(s.c).toFixed(2)} s`]] },
  standing: { text: `Tali sepanjang ${M.STAND.L.toFixed(2)} m, diikat di kedua ujung, pada harmonik ketiganya: tiga setengah panjang gelombang termuat.`, facts: () => [['f₃', `${f(M.standF(3), 0)} Hz`], ["λ₃ = 2L/3", `${M.STAND_LAM.toFixed(3)} m`]] },
  nodes: { text: "Simpul, yang tidak pernah bergerak, terpisah setengah panjang gelombang. Perut, di tengah-tengahnya, berayun paling jauh.", facts: () => [['nodes', `${M.STAND.n + 1}`], ['antinodes', `${M.STAND.n}`]] },
  openPipe: { text: "Pipa terbuka di kedua ujung, pada nada dasarnya. Udara bergerak paling jauh di ujung terbuka (perut) dan tidak bergerak sama sekali di tengah (simpul): setengah panjang gelombang termuat.", facts: () => [["f₁ = v/2L", `${f(M.OPEN_F(1), 0)} Hz`]] },
  closedPipe: { text: "Pipa tertutup di satu ujung, pada nada dasarnya. Udara tidak dapat bergerak di ujung tertutup (simpul) dan bergerak paling jauh di ujung terbuka: seperempat panjang gelombang termuat.", facts: () => [["f₁ = v/4L", `${f(M.CLOSED_F(1))} Hz`], ["harmonik berikutnya", `${f(M.CLOSED_F(3))} Hz (n = 3)`]] },
  slit: { text: "Celahnya. Lebarnya berubah pada gambar: makin sempit dibandingkan panjang gelombang, makin lebar gelombang menyebar.", facts: s => [['a', `${(M.slitA(s.c) / M.SLIT.lamD).toFixed(1)} λ`]] },
  slitWaves: { text: "Puncak lurus tiba di celah; melewatinya mereka menyebar menjadi lengkungan, kebanyakan di dalam pita terang pusat.", facts: () => [] },
  slitScreen: { text: "Layar dan intensitas di atasnya: pusat terang yang lebar dan pita gelap di tempat a sin θ = mλ.", facts: s => [["pita gelap pertama", `θ = ${f(Math.asin(M.SLIT.lamD / M.slitA(s.c)) * 180 / Math.PI)}°`]] },
  slits: { text: "Dua celah sempit disinari gelombang yang sama, sehingga memancarkan gelombang yang serempak.", facts: () => [['d', `${(M.DBL.d / M.DBL.lamD).toFixed(0)} λ (digambar)`]] },
  dblWaves: { text: "Puncak-puncak dari kedua celah. Di tempat puncak merah dan biru berpotongan, gelombang dijumlahkan; di antaranya, puncak bertemu lembah dan keduanya saling meniadakan.", facts: () => [] },
  dblScreen: { text: "Pita terang berjarak sama, meredup ke arah tepi tempat mereka mengikuti pola celah tunggal masing-masing celah.", facts: () => [] },
  paths: { text: "Lintasan dari tiap celah ke sebuah titik pada layar. Terang bila selisihnya bilangan bulat panjang gelombang, gelap bila selisihnya setengah lebih banyak.", facts: s => { const d = M.dblPath(M.dblProbe(s.c)) / M.DBL.lamD; return [['ΔD', `${d.toFixed(2)} λ`], ['here', Math.abs(d - Math.round(d)) < 0.12 ? 'bright' : Math.abs(d - Math.round(d)) > 0.38 ? 'dark' : 'between']]; } },
  film: { text: `Selaput sabun, n = ${M.SOAP.n}, dengan udara di kedua sisi. Ketebalannya berubah pada gambar.`, facts: s => [['t', `${f(M.filmT(s.c), 0)} nm`], ['2nt', `${f(2 * M.FILM.n * M.filmT(s.c), 0)} nm`]] },
  rays: { text: "Cahaya yang dipantulkan di permukaan atas (merah) terbalik: ia dipantulkan dari indeks yang lebih tinggi. Cahaya yang dipantulkan di bawah (biru) tidak terbalik, tetapi menempuh tambahan 2t melalui selaput.", facts: () => [['flips', "1 (hanya atas)"]] },
  sum: { text: `Dua pemantulan cahaya ${M.FILM.lam} nm dan jumlahnya. Serempak, selaput tampak terang; berbeda setengah siklus, gelap.`, facts: s => { const t = M.filmT(s.c); return [['lag', `${(M.filmLag(t) % 1).toFixed(2)} cycle`], ["medan terpantul", `${(100 * M.filmAmp(t)).toFixed(0)}% dari yang terbesar`]]; } },
};
