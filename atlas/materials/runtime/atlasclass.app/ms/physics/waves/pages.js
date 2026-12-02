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
    kicker: "Bab 18", title: "Gelombang, bunyi dan optik fizikal", sub: "gelombang, interferens dan cahaya",
    body: `
      <p class="lede">Gelombang membawa tenaga dari satu tempat ke tempat lain sementara bahan yang dilaluinya kekal di tempatnya. Tali yang dipetik, udara dalam paip, dan cahaya itu sendiri semuanya berbuat demikian.</p>
      <p>Dalam rajah, tali yang diikat pada kedua-dua hujungnya bergetar dalam tiga gelung. Dua gelombang merambat di sepanjangnya dalam arah bertentangan dan bertambah supaya sesetengah titik tidak bergerak langsung. Di bawahnya, udara dalam paip terbuka dan paip tertutup melakukan perkara yang sama di sepanjang paip.</p>
      <p>Bab ini bermula dengan apa itu gelombang dan selaju mana ia bergerak, kemudian mengikuti gelombang ke sempadan, melalui pengutub dan melepasi sumber yang bergerak. Kemudian ia menambah gelombang: dedenyut, gelombang pegun, dan pinggir cerah dan gelap yang dibentuk cahaya melalui celah dan dalam filem nipis, bukti bahawa cahaya ialah gelombang.</p>`,
    cam: { target: [ST.stand, -0.3, 0], az: 0, el: 6, dist: 34 }, lit: 'standing', look: {}, scene: 'stand',
    fig: "Tali dan dua paip dalam gelombang pegun",
  },
  {
    kicker: '18.1', title: "Sifat denyut gelombang dan gelombang", sub: "tenaga bergerak, medium kekal",
    body: `
      <p class="lede"><b>Gelombang</b> membawa tenaga dan momentum dari satu tempat ke tempat lain tanpa membawa jirim bersamanya. Setiap bahagian medium bergerak sedikit dan kembali; gangguan itulah yang merambat.</p>
      <p><b>Gelombang mekanikal</b>, seperti gelombang pada tali atau bunyi, memerlukan medium untuk merambat. <b>Gelombang elektromagnet</b> tidak memerlukannya: cahaya merentasi ruang kosong pada <i>c</i> = ${sci(M.C_LIGHT)} m/s.</p>
      <p>Dalam gelombang <b>melintang</b>, medium bergerak berserenjang dengan arah gelombang merambat, seperti tali dalam rajah. Dalam gelombang <b>membujur</b>, ia bergerak ke depan dan ke belakang di sepanjang arah itu, menghasilkan <b>mampatan</b>, tempat medium berhimpit, dan <b>regangan</b>, tempat ia merenggang. Bunyi dalam udara ialah gelombang membujur.</p>
      <p>Laju gelombang ditentukan oleh medium, bukan oleh seberapa kuat atau kerap ia digetarkan. Pada tali di bawah tegangan <i>F</i><sub>T</sub> dengan jisim per panjang <i>m</i>/ℓ:</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{F_T}{m/\ell}}`)}</div>
      <p><b>Contoh.</b> Tali dengan <i>m</i>/ℓ = ${S.mu.toFixed(4)} kg/m dipegang pada ${f(S.FT)} N:</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{${f(S.FT)}\ \text{N}}{${S.mu.toFixed(4)}\ \text{kg/m}}} = ${f(M.V_STRING)}\ \text{m/s}`)}</div>
      <p>Empat kali ganda tegangan menggandakan laju, kepada ${f(M.V_STRING4, 0)} m/s. Bunyi merambat kira-kira ${M.V_SOUND} m/s dalam udara pada 20 °C, dan lebih laju dalam udara yang lebih panas.</p>
      <p><b>Amplitud</b> ialah sesaran terbesar daripada keadaan rehat. Amplitud yang lebih besar membawa lebih banyak tenaga. Bagi bunyi, amplitud ialah sejauh mana tekanan berayun di atas dan di bawah paras biasa, dan ia menentukan kenyaringan.</p>`,
    cam: { target: [ST.pulse, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'bit', look: {}, scene: 'pulse',
    fig: "Denyut melintang dan gelombang membujur",
  },
  {
    kicker: '18.2', title: "Gelombang berkala", sub: "λ = v/f",
    body: `
      <p class="lede">Sumber yang mengulangi gerakannya menghantar <b>gelombang berkala</b>. Setiap titik medium melalui kitaran yang sama, berulang-ulang.</p>
      <p><b>Tempoh</b> <i>T</i> ialah masa untuk satu kitaran, dan <b>frekuensi</b> <i>f</i> ialah bilangan kitaran sesaat:</p>
      <div class="eq">${tex(String.raw`T = \frac{1}{f}`)}</div>
      <p><b>Panjang gelombang</b> λ ialah panjang satu kitaran di sepanjang gelombang, puncak ke puncak. Dalam satu tempoh gelombang bergerak sejauh satu panjang gelombang, jadi</p>
      <div class="eq">${tex(String.raw`v = \frac{\lambda}{T} = \lambda f \qquad \lambda = \frac{v}{f}`)}</div>
      <p><b>Contoh.</b> Tali pada 14.1 (<i>v</i> = ${f(M.V_STRING)} m/s) digetarkan pada ${f(M.PER.f)} Hz:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{${f(M.V_STRING)}}{${f(M.PER.f)}} = ${M.PER_LAM.toFixed(2)}\ \text{m} \\ T &= \frac{1}{${f(M.PER.f)}} = ${M.PER_T.toFixed(4)}\ \text{s}\end{aligned}`)}</div>
      <p>Kedua-dua graf kelihatan serupa tetapi menyatakan perkara berbeza. Sesaran melawan kedudukan, gambar sekejap seluruh tali, menunjukkan λ: ${tex.inline(String.raw`y(x) = A\cos(2\pi x/\lambda)`)}. Sesaran melawan masa, bagi satu titik, menunjukkan <i>T</i>: ${tex.inline(String.raw`y(t) = A\cos(2\pi f t)`)}.</p>
      <p>Sumber menentukan frekuensi; medium menentukan laju. Jadi bagi bunyi, <b>kelangsingan</b> yang lebih tinggi bermakna frekuensi yang lebih tinggi dan panjang gelombang yang lebih pendek: garpu bunyi ${M.SOUND.f} Hz menghasilkan gelombang sepanjang ${M.SOUND_LAM.toFixed(3)} m dalam udara. Amplitud tidak bergantung pada frekuensi, tetapi pada amplitud yang sama, gelombang berfrekuensi lebih tinggi membawa lebih banyak tenaga.</p>`,
    cam: { target: [ST.per, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'point', look: {}, scene: 'per',
    fig: "Gambar sekejap dan sejarah gelombang 40.0 Hz",
  },
  {
    kicker: '18.3', title: "Kelakuan gelombang pada sempadan", sub: "dipantulkan, dihantar, kadangkala disongsangkan",
    body: `
      <p class="lede">Apabila gelombang sampai ke sempadan antara dua medium, sebahagiannya <b>dipantulkan</b> balik dan sebahagiannya <b>dihantar</b> ke dalam medium baharu.</p>
      <p>Apabila memasuki medium yang gelombangnya merambat <b>lebih perlahan</b> (tali yang lebih berat, misalnya), denyut yang dipantulkan kembali <b>songsang</b>. Apabila memasuki yang merambat <b>lebih laju</b>, ia kembali tegak. Denyut yang dihantar sentiasa tegak.</p>
      <p>Tali yang diikat pada dinding ialah kes melampau medium perlahan: hujungnya tidak boleh bergerak, dan seluruh denyut dipantulkan songsang. Tali yang hujungnya bebas menggelongsor memantulkannya tegak.</p>
      <p><b>Frekuensi</b> tidak berubah pada sempadan: medium baharu digetarkan oleh yang lama, kitaran demi kitaran. Lajunya berubah, jadi panjang gelombang berubah bersamanya.</p>
      <p><b>Contoh.</b> Gelombang ${f(M.PER.f)} Hz pada 14.2 melalui ke tali yang ${M.BND_MU} kali ganda lebih berat per meter, di bawah tegangan yang sama:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v_2 &= \sqrt{\frac{${f(S.FT)}}{${M.BND_MU}(${S.mu.toFixed(4)})}} = ${f(M.V_HEAVY)}\ \text{m/s} \\ \lambda_2 &= \frac{${f(M.V_HEAVY)}}{${f(M.PER.f)}} = ${(M.V_HEAVY / M.PER.f).toFixed(2)}\ \text{m}\end{aligned}`)}</div>
      <p>Separuh laju, separuh panjang gelombang, ${f(M.PER.f)} Hz yang sama. Dalam rajah, denyut yang dihantar lebih sempit pada tali yang perlahan dan lebih lebar pada yang laju, atas sebab yang sama.</p>`,
    cam: { target: [ST.bnd, 0, 0], az: 0, el: 5, dist: 28 }, lit: 'lightHeavy', look: {}, scene: 'bnd',
    fig: "Denyut menemui tali yang lebih berat, dan yang lebih ringan",
  },
  {
    kicker: '18.4', title: "Pengutuban", sub: "hanya gelombang melintang boleh dikutubkan",
    body: `
      <p class="lede">Dalam gelombang melintang, medium, atau medan, bergerak melintangi arah perambatan, dan melintang boleh bermakna atas dan bawah, sisi ke sisi, atau apa-apa di antaranya. Gelombang yang bergerak dalam satu arah sahaja <b>terkutub</b>.</p>
      <p>Cahaya daripada Matahari atau mentol <b>tidak terkutub</b>: medan elektriknya menghala ke semua arah melintangi alur, berubah sepanjang masa. <b>Pengutub</b> hanya meluluskan bahagian medan di sepanjang paksinya, jadi yang keluar terkutub di sepanjang paksi itu dan mempunyai keamatan (kuasa per luas) yang lebih rendah.</p>
      <p>Pengutub kedua, <b>penganalisis</b>, yang diputar ke paksi yang sama meluluskan cahaya itu. Apabila diputar menjauhi, ia meluluskan kurang, dan apabila bersilang pada 90° ia tidak meluluskan apa-apa.</p>
      <p>Hanya gelombang melintang boleh dikutubkan. Cahaya boleh, yang menjadi bukti bahawa cahaya ialah gelombang melintang. Bunyi tidak boleh: udaranya hanya bergerak di sepanjang arah perambatan, jadi tiada arah melintang untuk dipilih.</p>
      <p>Cahaya yang dipantulkan daripada air atau jalan raya terkutub sebahagiannya, kebanyakannya sisi ke sisi. Cermin mata hitam berpengutub mempunyai paksi menegak, jadi ia menghalang banyak silau itu sambil meluluskan baki pemandangan.</p>`,
    cam: { target: [ST.pol + 0.4, 0, 0], az: 30, el: 18, dist: 30 }, lit: 'analyzer', look: {}, scene: 'pol',
    fig: "Pengutub dan penganalisis yang berputar",
  },
  {
    kicker: '18.5', title: "Gelombang elektromagnet", sub: "medan yang membawa dirinya sendiri",
    body: `
      <p class="lede"><b>Gelombang elektromagnet</b> ialah medan elektrik dan medan magnet yang berayun bersama. Setiap medan yang berubah menghasilkan yang lain, jadi gelombang itu tidak memerlukan medium.</p>
      <p>Kedua-dua medan berserenjang antara satu sama lain dan dengan arah perambatan: gelombang EM ialah gelombang melintang. Ia naik dan turun serentak. Dalam vakum setiap gelombang EM merambat pada <i>c</i> = ${sci(M.C_LIGHT)} m/s, jadi λ = <i>c</i>/<i>f</i>.</p>
      <p><b>Contoh.</b> Stesen radio FM yang menyiar pada ${f(M.FM.f / 1e6, 0)} MHz, dan cahaya hijau berpanjang gelombang ${nm(M.GREEN.lam)} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{${sciT(M.C_LIGHT)}}{${sciT(M.FM.f)}} = ${M.FM_LAM.toFixed(2)}\ \text{m} \\ f &= \frac{${sciT(M.C_LIGHT)}}{${sciT(M.GREEN.lam)}} = ${sciT(M.GREEN_F)}\ \text{Hz}\end{aligned}`)}</div>
      <p><b>Spektrum elektromagnet</b> ialah keseluruhan julat, mengikut urutan panjang gelombang yang menurun (dan frekuensi yang meningkat):</p>
      <p class="eq">${M.SPECTRUM.join(' → ')}</p>
      <p>Cahaya nampak ialah jalur sempit di tengah, daripada merah (panjang gelombang terpanjang) melalui jingga, kuning, hijau dan biru hingga ungu (terpendek). Yang penting ialah urutannya, bukan sempadan tepat setiap jalur.</p>`,
    cam: { target: [ST.em, -0.5, 0], az: 16, el: 12, dist: 30 }, lit: 'efield', look: {}, scene: 'em',
    fig: "Gelombang elektromagnet dan spektrum",
  },
  {
    kicker: '18.6', title: "Kesan Doppler", sub: "lebih tinggi di hadapan, lebih rendah di belakang",
    body: `
      <p class="lede">Siren ambulans kedengaran lebih tinggi apabila ia menghampiri anda dan kelangsingannya menurun apabila ia lalu dan menjauh. Perubahan itu ialah <b>kesan Doppler</b>.</p>
      <p>Sumber menghantar satu puncak setiap tempoh, masing-masing merebak pada laju gelombang dari tempat sumber berada semasa ia dihantar. Sumber yang bergerak ke arah pendengar meletakkan setiap puncak baharu lebih dekat di belakang yang sebelumnya, jadi puncak tiba berhimpit: panjang gelombang yang lebih pendek dan frekuensi yang dicerap <b>lebih tinggi</b>. Di belakang sumber ia lebih terpisah: panjang gelombang yang lebih panjang dan frekuensi yang <b>lebih rendah</b>.</p>
      <p>Perkara yang sama berlaku jika pendengar yang bergerak: ke arah sumber, lebih banyak puncak sampai kepada pendengar setiap saat. Yang penting ialah gerakan relatif. Mendekati: lebih tinggi; menjauhi: lebih rendah. Semakin besar laju relatif, semakin besar anjakannya.</p>
      <p>Sumber itu sendiri tidak mengubah frekuensinya. Pendengar yang bergerak bersamanya mendengar kelangsingan sebenar.</p>
      <p>Cahaya juga menunjukkan kesan ini. Bintang atau galaksi yang bergerak menjauhi kita mempunyai cahayanya beralih ke panjang gelombang yang lebih panjang (anjakan merah); yang menghampiri beralih ke yang lebih pendek.</p>
      <p>Dalam rajah, sumber berayun ke depan dan belakang pada sehingga ${f(M.DOP_RATIO, 2)} kali ganda laju gelombang.</p>`,
    cam: { target: [ST.dop, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'crests', look: {}, scene: 'dop',
    fig: "Puncak daripada sumber bergerak",
  },
  {
    kicker: '18.7', title: "Interferens gelombang dan dedenyut", sub: "gelombang bertambah di tempat ia bertemu",
    body: `
      <p class="lede">Apabila dua gelombang bertemu dalam medium yang sama, sesaran pada setiap titik ialah hasil tambah sesaran yang akan disebabkan oleh setiap gelombang sendirian. Itulah <b>prinsip superposisi</b>.</p>
      <p>Dua denyut berlanggar antara satu sama lain, bertambah semasa bertindih, dan terus tanpa berubah, seolah-olah yang lain tidak pernah ada. Apabila dua puncak atau dua lembah bertemu, sesaran bertambah: <b>interferens membina</b>. Apabila puncak bertemu lembah, ia saling membatalkan: <b>interferens memusnah</b>.</p>
      <p>Dua bunyi yang frekuensinya sedikit berbeza menyimpang masuk dan keluar daripada fasa. Sefasa, ia bertambah dan bunyi kuat; tidak sefasa, ia saling membatalkan dan bunyi perlahan. Kenyaringan naik dan turun pada <b>frekuensi dedenyut</b>:</p>
      <div class="eq">${tex(String.raw`|f_\text{beat}| = |f_1 - f_2|`)}</div>
      <p><b>Contoh.</b> Garpu bunyi ${M.FORKS.f1} Hz dan ${M.FORKS.f2} Hz yang dibunyikan bersama berdedenyut ${M.FORKS_BEAT} kali sesaat. Dalam rajah, ${M.BEAT.f1} Hz dan ${M.BEAT.f2} Hz berdedenyut ${M.BEAT_F} kali dalam saat yang ditunjukkan.</p>
      <p>Pemuzik menala dengan cara ini: bunyikan nota berbanding rujukan dan laraskan sehingga dedenyut memperlahan dan berhenti. Dedenyut memberitahu anda beza antara frekuensi, bukan yang mana lebih tinggi; untuk mengetahuinya, ubah satu sedikit dan lihat sama ada dedenyut menjadi lebih laju atau lebih perlahan.</p>`,
    cam: { target: [ST.sup, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'beats', look: {}, scene: 'sup',
    fig: "Denyut menembusi satu sama lain, dan dedenyut",
  },
  {
    kicker: '18.8', title: "Gelombang pegun", sub: "nod, antinod dan harmonik",
    body: `
      <p class="lede">Dua gelombang serupa yang merambat dalam arah bertentangan, seperti gelombang pada tali dan pantulannya daripada hujung, bertambah menjadi <b>gelombang pegun</b>: corak yang berayun di tempatnya tanpa merambat.</p>
      <p>Pada <b>nod</b> kedua-dua gelombang sentiasa saling membatalkan dan medium tidak pernah bergerak. Di pertengahan, pada <b>antinod</b>, ia bergerak paling banyak. Nod berjiran terpisah setengah panjang gelombang.</p>
      <p>Hanya panjang gelombang tertentu yang muat. Tali yang diikat pada kedua-dua hujungnya mempunyai nod pada setiap hujung, jadi ia memuatkan bilangan bulat setengah panjang gelombang, dan <b>harmoniknya</b> ialah</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\lambda_n = \frac{2L}{n} \qquad f_n = \frac{nv}{2L} \\ n = 1, 2, 3, \dots\end{gathered}`)}</div>
      <p><b>Contoh.</b> Tali ${f(M.V_STRING)} m/s itu panjangnya ${M.STAND.L.toFixed(2)} m. Frekuensi asasnya ${f(M.STAND_F1)} Hz, dan harmonik ketiga dalam rajah ialah ${f(M.standF(3), 0)} Hz, dengan λ = ${M.STAND_LAM.toFixed(3)} m.</p>
      <p>Dalam paip, udara bergerak ke depan dan belakang di sepanjang paip. Hujung <b>terbuka</b> ialah antinod sesaran; hujung <b>tertutup</b> ialah nod. Paip terbuka pada kedua-dua hujung berkelakuan seperti tali (dan seperti tali yang bebas pada kedua-dua hujung): setiap harmonik, ${tex.inline(String.raw`f_n = nv/2L`)}. Paip tertutup pada satu hujung mempunyai nod pada satu hujung dan antinod pada hujung lain, jadi ia memuatkan bilangan ganjil suku panjang gelombang: ${tex.inline(String.raw`f_n = nv/4L`)}, dengan <i>n</i> ganjil sahaja. Begitu juga tali yang diikat pada satu hujung dan bebas pada hujung lain.</p>
      <table class="data">
        <tr><th>paip ${M.PIPE.L.toFixed(3)} m, <i>v</i> = ${M.V_SOUND} m/s</th><td><i>n</i> = 1</td><td>2</td><td>3</td></tr>
        <tr><th>terbuka pada kedua-dua hujung (Hz)</th><td>${f(M.OPEN_F(1), 0)}</td><td>${f(M.OPEN_F(2), 0)}</td><td>${f(M.OPEN_F(3), 0)}</td></tr>
        <tr><th>tertutup pada satu hujung (Hz)</th><td>${f(M.CLOSED_F(1))}</td><td>tiada</td><td>${f(M.CLOSED_F(3))}</td></tr>
      </table>`,
    cam: { target: [ST.stand, -0.3, 0], az: 0, el: 6, dist: 32 }, lit: 'nodes', look: {}, scene: 'stand',
    fig: "Gelombang pegun pada tali dan dalam paip",
  },
  {
    kicker: '18.9', title: "Pembelauan", sub: "gelombang merebak melalui celah dan di sekeliling tepi",
    body: `
      <p class="lede">Gelombang yang melalui bukaan, atau melepasi tepi, merebak ke kawasan di belakangnya. Itulah <b>pembelauan</b>. Ia paling kuat apabila bukaan sebesar panjang gelombang.</p>
      <p>Bunyi, dengan panjang gelombang sekitar satu meter, membelok di sekeliling pintu, jadi anda mendengar di sebalik sudut. Cahaya, dengan panjang gelombang hampir ${nm(M.SS.lam)} nm, memerlukan celah yang jauh lebih sempit sebelum penyebaran itu mudah dilihat.</p>
      <p>Cahaya melalui celah tunggal berlebar <i>a</i> menghasilkan pusat cerah yang lebar dengan jalur yang lebih malap di sebelahnya. Cahaya daripada dua separuh celah saling membatalkan pada sudut tempat beza lintasan merentasi celah, ${tex.inline(String.raw`\Delta D = a\sin\theta`)}, ialah bilangan bulat panjang gelombang:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}a\sin\theta = m\lambda \qquad a\frac{y_\text{min}}{L} \approx m\lambda \\ m = 1, 2, 3, \dots\end{gathered}`)}</div>
      <p>Bentuk kedua menggunakan penghampiran sudut kecil bagi skrin berjarak <i>L</i>.</p>
      <p><b>Contoh.</b> Cahaya ${nm(M.SS.lam)} nm melalui celah selebar ${mm(M.SS.a, 4)} mm ke skrin berjarak ${f(M.SS.L, 2)} m. Pinggir gelap pertama berada pada</p>
      <div class="eq">${tex(String.raw`\begin{aligned}y_1 &= \frac{\lambda L}{a} = \frac{(${sciT(M.SS.lam)})(${f(M.SS.L, 2)})}{${sciT(M.SS.a)}} \\ &= ${(M.SS_Y1 * 100).toFixed(2)}\ \text{cm}\end{aligned}`)}</div>
      <p>Jalur cerah tengah terbentang daripada satu minimum pertama ke yang lain, ${(2 * M.SS_Y1 * 100).toFixed(2)} cm, dua kali ganda lebih lebar daripada yang lain. Celah yang lebih sempit menyebarkan corak lebih lebar. Corak juga bergantung pada bentuk bukaan: lubang bulat menghasilkan cakera cerah dengan gelang di sekelilingnya.</p>`,
    cam: { target: [ST.slit + 2.2, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'slitScreen', look: {}, scene: 'slit',
    fig: "Celah tunggal dan pinggirnya",
  },
  {
    kicker: '18.10', title: "Interferens celah dua dan parut pembelauan", sub: "d sin θ = mλ",
    body: `
      <p class="lede">Cahaya melalui dua celah sempit berjarak <i>d</i> merebak daripada setiap satu dan bertindih. Kedua-dua celah disinari oleh gelombang yang sama, jadi ia bertindak sebagai dua sumber sefasa, dan pada skrin ia membentuk <b>pinggir</b> cerah dan gelap yang jaraknya sekata.</p>
      <p>Untuk sampai ke titik pada sudut θ, cahaya daripada satu celah bergerak lebih jauh daripada cahaya daripada yang lain sebanyak ${tex.inline(String.raw`\Delta D = d\sin\theta`)}. Apabila itu ialah bilangan bulat panjang gelombang, gelombang tiba sefasa dan pinggir cerah:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}d\sin\theta = m\lambda \qquad d\frac{y_\text{max}}{L} \approx m\lambda \\ m = 0, 1, 2, \dots\end{gathered}`)}</div>
      <p>Di pertengahan, apabila Δ<i>D</i> ialah bilangan bulat tambah setengah panjang gelombang, ia saling membatalkan. Pinggir cerah berjarak sekata, Δ<i>y</i> = λ<i>L</i>/<i>d</i>, dan menjadi malap ke sisi mengikut corak celah tunggal bagi setiap celah.</p>
      <p><b>Contoh.</b> Celah berjarak ${mm(M.DS.d, 3)} mm, cahaya ${nm(M.DS.lam)} nm, skrin berjarak ${f(M.DS.L, 2)} m:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta y &= \frac{(${sciT(M.DS.lam)})(${f(M.DS.L, 2)})}{${sciT(M.DS.d)}} \\ &= ${mm(M.DS_DY)}\ \text{mm}\end{aligned}`)}</div>
      <p>Eksperimen celah dua Young menunjukkan ini pada tahun 1801. Zarah akan menghasilkan dua jalur cerah; hanya gelombang yang boleh saling membatalkan untuk membentuk pinggir gelap, jadi ia bukti bahawa cahaya ialah gelombang.</p>
      <p><b>Parut pembelauan</b> mempunyai banyak celah berjarak sekata. Maksimum cerahnya terletak pada sudut yang sama, d sin θ = mλ, tetapi jauh lebih tajam dan lebih cerah. Dengan cahaya putih, pusat (<i>m</i> = 0) kekal putih, dan setiap peringkat yang lebih tinggi menyebar menjadi spektrum dengan ungu paling hampir pusat dan merah paling jauh. Bagi ${M.GRATING.lines} garisan per mm, merah peringkat pertama (${nm(M.RED)} nm) berada pada ${f(M.gratingDeg(M.RED))}° dan ungu (${nm(M.VIOLET)} nm) pada ${f(M.gratingDeg(M.VIOLET))}°.</p>`,
    cam: { target: [ST.dbl + 2.8, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'paths', look: {}, scene: 'dbl',
    fig: "Dua celah dan pinggirnya",
  },
  {
    kicker: '18.11', title: "Interferens filem nipis", sub: "warna daripada dua pantulan",
    body: `
      <p class="lede">Warna gelembung sabun atau tompokan minyak datang daripada cahaya yang dipantulkan daripada permukaan atas filem berinterferens dengan cahaya yang dipantulkan daripada permukaan bawahnya.</p>
      <p>Pantulan daripada medium berindeks biasan <b>lebih tinggi</b> membalikkan gelombang: perubahan fasa 180°, setengah kitaran. Pantulan daripada indeks yang <b>lebih rendah</b> tidak membalikkannya, dan cahaya yang masuk ke medium baharu tidak pernah dibalikkan.</p>
      <p>Pada tuju normal, pantulan kedua menempuh tambahan 2<i>t</i> melalui filem berketebalan <i>t</i>, tempat panjang gelombang ialah λ/<i>n</i>. Hitung pembalikan, kemudian bandingkan: jika tepat satu pantulan terbalik, kedua-duanya tiba sefasa apabila 2<i>t</i> ialah bilangan bulat tambah setengah daripada λ/<i>n</i>; jika kedua-duanya atau tiada satu pun terbalik, apabila 2<i>t</i> ialah bilangan bulat λ/<i>n</i> (Δ<i>D</i> = <i>m</i>λ).</p>
      <p><b>Contoh.</b> Filem sabun (<i>n</i> = ${M.SOAP.n}) mempunyai udara di kedua-dua sisi, jadi hanya pantulan atas yang terbalik. Filem paling nipis yang memantulkan cahaya ${nm(M.SOAP.lam)} nm dengan cerah mempunyai 2<i>t</i> = ½(λ/<i>n</i>):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{\lambda}{4n} = \frac{${nm(M.SOAP.lam)}\ \text{nm}}{4(${M.SOAP.n})} \\ &= ${(M.SOAP_T * 1e9).toFixed(1)}\ \text{nm}\end{aligned}`)}</div>
      <p>Setiap ketebalan menguatkan panjang gelombang yang berbeza, jadi filem yang ketebalannya berbeza menunjukkan jalur warna. Filem yang jauh lebih nipis daripada panjang gelombang memantulkan hampir tiada: pantulan atas yang terbalik membatalkan pantulan bawah, dan gelembung menjadi gelap sebelum ia pecah.</p>
      <p><b>Salutan antipantulan</b> pada kanta berfungsi sebaliknya. Magnesium fluorida (<i>n</i> = ${M.AR.n}) pada kaca (<i>n</i> = ${M.AR.glass}): kedua-dua pantulan daripada indeks yang lebih tinggi, kedua-duanya terbalik, dan ia saling membatalkan apabila salutan setebal suku panjang gelombang dalam salutan, ${tex.inline(String.raw`t = \lambda/4n`)} = ${(M.AR_T * 1e9).toFixed(1)} nm bagi cahaya ${nm(M.AR.lam)} nm.</p>`,
    cam: { target: [ST.film - 0.3, 0, 0], az: 0, el: 5, dist: 30 }, lit: 'sum', look: {}, scene: 'film',
    fig: "Dua pantulan daripada filem sabun",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
export const PLATES = {
  string: { text: "Tali panjang dengan satu denyut yang merambat di sepanjangnya. Setiap bahagian tali bergerak naik kemudian turun apabila denyut melaluinya; denyut itu sendiri bergerak di sepanjang tali.", facts: s => [["denyut pada", `${f(M.pulseX(s.c))} (unit lukisan)`], ["laju pada tali sebenar", `${f(M.V_STRING)} m/s`]] },
  bit: { text: "Sepotong tali. Ia bergerak terus naik dan turun semula apabila denyut melaluinya dan berakhir di tempat ia bermula: gelombang membawa tenaga, bukan jirim.", facts: s => [['height', `${f(M.pulseY(1.0, s.c), 2)} (unit lukisan)`]] },
  speed: { text: `Halaju gelombang. Pada tali ia hanya bergantung pada tegangan dan jisim per panjang: ${f(S.FT)} N dan ${S.mu.toFixed(4)} kg/m memberi ${f(M.V_STRING)} m/s.`, facts: () => [["v = √(F_T/(m/ℓ))", `${f(M.V_STRING)} m/s`]] },
  coils: { text: "Sebaris gegelung, seperti spring yang diregangkan. Setiap satu bergerak ke depan dan belakang di sepanjang baris; tempat yang berhimpit (mampatan) dan tempat yang merenggang (regangan) merambat di sepanjangnya. Bunyi dalam udara ialah gelombang jenis ini.", facts: () => [['wavelength', "mampatan ke mampatan"]] },
  coil: { text: "Satu gegelung. Ia berayun di tempatnya sendiri dan tidak pernah merambat bersama gelombang.", facts: s => [['displacement', `${f(M.longXi(1.0, s.c), 2)} (unit lukisan)`]] },
  snapshot: { text: `Seluruh tali pada satu detik: sesaran melawan kedudukan. Puncak ke puncak ialah satu panjang gelombang, ${M.PER_LAM.toFixed(2)} m.`, facts: () => [["λ = v/f", `${M.PER_LAM.toFixed(2)} m`], ['amplitude', cm(M.PER.A)]] },
  point: { text: `Satu titik pada tali, ${M.PER_X0} m di sepanjangnya. Ia bergerak naik dan turun; ia tidak bergerak di sepanjang tali.`, facts: s => [['displacement', cm(M.perY(M.PER_X0, s.c))]] },
  lambda: { text: "Panjang gelombang: panjang satu kitaran penuh gelombang, di sini daripada satu puncak ke puncak berikutnya.", facts: () => [['λ', `${M.PER_LAM.toFixed(2)} m`]] },
  perV: { text: "Gelombang bergerak sejauh satu panjang gelombang dalam setiap tempoh, jadi v = λ/T = λf.", facts: () => [['v', `${f(M.V_STRING)} m/s`]] },
  history: { text: "Sesaran titik yang ditandakan melawan masa. Satu kitaran mengambil satu tempoh.", facts: s => [['t', `${(M.perTime(s.c) * 1000).toFixed(1)} ms`], ['displacement', cm(M.perY(M.PER_X0, s.c))]] },
  period: { text: "Tempoh: masa untuk satu kitaran, T = 1/f.", facts: () => [['T', `${(M.PER_T * 1000).toFixed(1)} ms`], ['f', `${f(M.PER.f)} Hz`]] },
  amp: { text: "Amplitud: sesaran terbesar daripada keadaan rehat. Ia ditentukan oleh seberapa kuat tali digetarkan, bukan oleh frekuensi.", facts: () => [['A', cm(M.PER.A)]] },
  lightHeavy: { text: "Tali ringan diikat pada tali berat. Denyut memperlahan pada tali berat, dan pantulan kembali songsang.", facts: () => [['reflected', `${f(M.reflF(2, 1), 2)} daripada ketinggian (songsang)`], ['transmitted', `${f(M.transF(2, 1), 2)} daripada ketinggian`]] },
  heavyLight: { text: "Tali berat diikat pada tali ringan. Denyut bertambah laju pada tali ringan, dan pantulan kembali tegak.", facts: () => [['reflected', `${f(M.reflF(1, 2), 2)} daripada ketinggian (tegak)`], ['transmitted', `${f(M.transF(1, 2), 2)} daripada ketinggian`]] },
  polarizer: { text: "Pengutub dengan paksi menegak. Ia meluluskan bahagian medan elektrik di sepanjang paksinya dan menyerap yang lain, jadi cahaya yang keluar terkutub secara menegak dan keamatannya lebih rendah.", facts: () => [['axis', 'vertical']] },
  analyzer: { text: "Pengutub kedua, diputar melalui θ daripada yang pertama. Semakin ia diputar, semakin sedikit cahaya melalui; pada 90° tiada.", facts: s => [['θ', `${f(M.polAngle(s.c), 0)}°`], ["medan diluluskan", `${(100 * M.polPass(s.c)).toFixed(0)}%`]] },
  field: { text: "Medan elektrik cahaya, dilukis sebagai anak panah di sepanjang alur. Sebelum pengutub ia menghala ke semua arah melintangi alur; selepasnya, hanya di sepanjang paksi.", facts: () => [['direction', "sentiasa berserenjang dengan alur"]] },
  efield: { text: "Medan elektrik: atas dan bawah, melintangi arah perambatan.", facts: () => [["serentak dengan", "medan magnet"]] },
  bfield: { text: "Medan magnet: berserenjang dengan medan elektrik dan dengan arah perambatan, naik dan turun bersamanya.", facts: () => [] },
  cdir: { text: "Setiap gelombang elektromagnet merambat pada laju yang sama dalam vakum.", facts: () => [['c', `${sci(M.C_LIGHT)} m/s`]] },
  spectrum: { text: "Spektrum elektromagnet, daripada panjang gelombang terpanjang kepada terpendek. Cahaya nampak ialah jalur sempit daripada merah ke ungu.", facts: () => [['order', M.SPECTRUM.join(', ')]] },
  source: { text: "Sumber bunyi yang berayun ke depan dan belakang. Frekuensinya sendiri tidak pernah berubah.", facts: s => [['velocity', `${f(M.dopV(s.c) / M.DOP.v, 2)} daripada laju gelombang`]] },
  crests: { text: "Setiap puncak merebak membulat dari tempat sumber berada semasa ia dihantar. Di hadapan sumber yang bergerak ia berhimpit; di belakangnya ia merenggang.", facts: () => [["satu puncak setiap", `${M.DOP.Te} s (dilukis)`]] },
  earR: { text: "Pendengar di sebelah kanan. Semasa sumber bergerak ke arahnya, puncak tiba lebih rapat: kelangsingan lebih tinggi.", facts: s => [['hears', M.dopV(s.c) > 0.15 ? "lebih tinggi daripada sumber" : M.dopV(s.c) < -0.15 ? "lebih rendah daripada sumber" : "kelangsingan sumber itu sendiri"]] },
  earL: { text: "Pendengar di sebelah kiri. Semasa sumber bergerak menjauhinya, puncak tiba lebih berjauhan: kelangsingan lebih rendah.", facts: s => [['hears', M.dopV(s.c) < -0.15 ? "lebih tinggi daripada sumber" : M.dopV(s.c) > 0.15 ? "lebih rendah daripada sumber" : "kelangsingan sumber itu sendiri"]] },
  constructive: { text: "Dua denyut tegak bertemu. Semasa bertindih, sesaran tali ialah hasil tambah keduanya, dua kali ganda tinggi; kemudian setiap satu terus tanpa berubah.", facts: () => [["pada pertindihan penuh", "2 × ketinggian"]] },
  destructive: { text: "Satu denyut tegak dan satu denyut songsang. Pada pertindihan penuh ia saling membatalkan dan tali rata seketika; kemudian setiap satu terus tanpa berubah.", facts: () => [["pada pertindihan penuh", '0']] },
  twoWaves: { text: `Dua gelombang ${M.BEAT.f1} Hz dan ${M.BEAT.f2} Hz selama satu saat. Ia bermula sefasa, menyimpang, dan kembali sefasa.`, facts: () => [['f₁', `${M.BEAT.f1} Hz`], ['f₂', `${M.BEAT.f2} Hz`]] },
  beats: { text: "Hasil tambahnya. Ia kuat apabila kedua-duanya sefasa dan senyap apabila saling membatalkan: dedenyut.", facts: s => [["f_dedenyut = |f₁ − f₂|", `${M.BEAT_F} Hz`], ['t', `${M.beatT(s.c).toFixed(2)} s`]] },
  standing: { text: `Tali sepanjang ${M.STAND.L.toFixed(2)} m, diikat pada kedua-dua hujung, dalam harmonik ketiganya: tiga setengah panjang gelombang termuat.`, facts: () => [['f₃', `${f(M.standF(3), 0)} Hz`], ["λ₃ = 2L/3", `${M.STAND_LAM.toFixed(3)} m`]] },
  nodes: { text: "Nod, yang tidak pernah bergerak, berjarak setengah panjang gelombang. Antinod, di pertengahan, berayun paling banyak.", facts: () => [['nodes', `${M.STAND.n + 1}`], ['antinodes', `${M.STAND.n}`]] },
  openPipe: { text: "Paip terbuka pada kedua-dua hujung, dalam frekuensi asasnya. Udara bergerak paling banyak pada hujung terbuka (antinod) dan langsung tidak di tengah (nod): setengah panjang gelombang termuat.", facts: () => [["f₁ = v/2L", `${f(M.OPEN_F(1), 0)} Hz`]] },
  closedPipe: { text: "Paip tertutup pada satu hujung, dalam frekuensi asasnya. Udara tidak boleh bergerak pada hujung tertutup (nod) dan bergerak paling banyak pada hujung terbuka: suku panjang gelombang termuat.", facts: () => [["f₁ = v/4L", `${f(M.CLOSED_F(1))} Hz`], ["harmonik seterusnya", `${f(M.CLOSED_F(3))} Hz (n = 3)`]] },
  slit: { text: "Celah. Lebarnya berubah dalam rajah: semakin sempit ia berbanding panjang gelombang, semakin lebar gelombang merebak.", facts: s => [['a', `${(M.slitA(s.c) / M.SLIT.lamD).toFixed(1)} λ`]] },
  slitWaves: { text: "Puncak lurus tiba di celah; selepasnya ia merebak menjadi lengkung, kebanyakannya dalam jalur cerah tengah.", facts: () => [] },
  slitScreen: { text: "Skrin dan keamatan padanya: pusat cerah yang lebar dan pinggir gelap tempat a sin θ = mλ.", facts: s => [["pinggir gelap pertama", `θ = ${f(Math.asin(M.SLIT.lamD / M.slitA(s.c)) * 180 / Math.PI)}°`]] },
  slits: { text: "Dua celah sempit disinari oleh gelombang yang sama, jadi ia menghantar gelombang sefasa.", facts: () => [['d', `${(M.DBL.d / M.DBL.lamD).toFixed(0)} λ (dilukis)`]] },
  dblWaves: { text: "Puncak daripada kedua-dua celah. Di tempat puncak merah dan biru bersilang, gelombang bertambah; di antaranya, puncak bertemu lembah dan saling membatalkan.", facts: () => [] },
  dblScreen: { text: "Pinggir cerah berjarak sekata, malap ke arah tepi tempat ia mengikut corak celah tunggal setiap celah.", facts: () => [] },
  paths: { text: "Lintasan daripada setiap celah ke satu titik pada skrin. Cerah apabila berbeza dengan bilangan bulat panjang gelombang, gelap apabila berbeza dengan setengah lagi.", facts: s => { const d = M.dblPath(M.dblProbe(s.c)) / M.DBL.lamD; return [['ΔD', `${d.toFixed(2)} λ`], ['here', Math.abs(d - Math.round(d)) < 0.12 ? 'bright' : Math.abs(d - Math.round(d)) > 0.38 ? 'dark' : 'between']]; } },
  film: { text: `Filem sabun, n = ${M.SOAP.n}, dengan udara di kedua-dua sisi. Ketebalannya berubah dalam rajah.`, facts: s => [['t', `${f(M.filmT(s.c), 0)} nm`], ['2nt', `${f(2 * M.FILM.n * M.filmT(s.c), 0)} nm`]] },
  rays: { text: "Cahaya yang dipantulkan di permukaan atas (merah) terbalik: ia memantul daripada indeks yang lebih tinggi. Cahaya yang dipantulkan di bawah (biru) tidak terbalik, tetapi menempuh tambahan 2t melalui filem.", facts: () => [['flips', "1 (atas sahaja)"]] },
  sum: { text: `Dua pantulan cahaya ${M.FILM.lam} nm dan hasil tambahnya. Sefasa, filem kelihatan cerah; berbeza setengah kitaran, gelap.`, facts: s => { const t = M.filmT(s.c); return [['lag', `${(M.filmLag(t) % 1).toFixed(2)} cycle`], ["medan terpantul", `${(100 * M.filmAmp(t)).toFixed(0)}% daripada yang paling banyak`]]; } },
};
