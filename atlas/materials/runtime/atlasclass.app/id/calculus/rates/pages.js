// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const T10 = M.COFFEE.at, TAB = M.TAB;
const vAt = [0, 1, 2, 3, 4];

export const PAGES = [
  {
    kicker: "Bab 4", title: "Turunan dalam konteks", sub: "laju yang bermakna",
    body: `
      <p class="lede">Turunan adalah laju: seberapa cepat satu besaran berubah saat besaran lain berubah. Dalam situasi nyata, turunan punya satuan dan tanda, dan dapat menjawab pertanyaan.</p>
      <p>Air mengalir ke kerucut ini dengan laju tetap ${f(M.CONE.q, 1)} m³ per menit, tetapi permukaannya naik makin lambat. Pada kedalaman ${M.CONE.at} m, permukaan naik ${f(M.CONE_DH, 3)} m per menit; turunan menunjukkan dengan tepat seberapa cepat, dan mengapa makin lambat.</p>
      <p>Bab ini membaca turunan sebagai kecepatan partikel yang bergerak dan sebagai laju pendinginan, pertumbuhan, dan pengisian. Bab ini menghubungkan laju-laju yang berubah bersama (<b>laju yang berkaitan</b>), memakai garis singgung untuk memperkirakan nilai (<b>linearisasi</b>), dan memakai turunan untuk mencari limit berbentuk 0/0 dan ∞/∞ (<b>aturan L’Hôpital</b>).</p>`,
    cam: { target: [180, 3.2, 0], az: 24, el: 18, dist: 25 }, lit: 'water', look: {}, scene: 'cone',
    fig: "Mengisi tangki kerucut",
  },
  {
    kicker: '4.1', title: "Turunan dalam konteks", sub: "satuan dan tanda",
    body: `
      <p class="lede">Jika <i>y</i> = <i>f</i>(<i>x</i>), maka <i>f</i> ′(<i>x</i>) adalah laju perubahan <i>y</i> terhadap <i>x</i>. Satuannya adalah satuan <i>y</i> per satuan <i>x</i>; tandanya menunjukkan apakah <i>y</i> naik atau turun.</p>
      <p>Kopi yang dituang pada ${M.COFFEE.T0} °C mendingin di ruangan ${M.COFFEE.room} °C: ${tex.inline(String.raw`T(t) = 20 + 70e^{-0.08t}`)}, dengan <i>t</i> dalam menit. Kemiringan garis singgung merah adalah</p>
      <div class="eq">${tex(String.raw`T'(t) = -5.6e^{-0.08t}`)}</div>
      <div class="eq">${tex(String.raw`T'(${T10}) = ${f(M.DT_AT)}\ {}^\circ\text{C/min}`)}</div>
      <p><b>Makna:</b> pada <i>t</i> = ${T10} menit, suhu kopi sedang <i>menurun</i> sebesar ${f(-M.DT_AT)} °C per menit. Jawaban lengkap menyebutkan besaran, waktu, arah, dan satuannya.</p>
      <p>Ini tidak berarti kopi kehilangan ${f(-M.DT_AT)} °C selama ${T10} menit pertama: laju rata-rata itu adalah (${f(M.T_AT)} − ${M.COFFEE.T0})/${T10} = ${f(M.AVG10)} °C/mnt. Dan karena ${tex.inline(String.raw`T''(${T10}) = ${f(M.d2temp(T10), 3)}\ {}^\circ\text{C/min}^2 > 0`)}, pendinginan itu sendiri makin melambat.</p>`,
    cam: { target: [0.4, 3.1, 0], az: -8, el: 6, dist: 27 }, lit: 'tangent', look: {}, scene: 'coffee',
    fig: "Secangkir kopi yang mendingin",
  },
  {
    kicker: '4.2', title: "Posisi, kecepatan, percepatan", sub: "gerak sepanjang garis lurus",
    body: `
      <p class="lede">Untuk partikel yang bergerak sepanjang garis dengan posisi <i>x</i>(<i>t</i>), kecepatannya adalah <i>v</i> = <i>x</i>′ dan percepatannya adalah <i>a</i> = <i>v</i>′ = <i>x</i>″.</p>
      <div class="eq">${tex(String.raw`x(t) = t^3 - 6t^2 + 9t`)}</div>
      <p>jadi <i>v</i> = 3<i>t</i>² − 12<i>t</i> + 9 = 3(<i>t</i> − 1)(<i>t</i> − 3) dan <i>a</i> = 6<i>t</i> − 12. Partikel <b>diam</b> saat <i>v</i> = 0: pada <i>t</i> = 1 dan <i>t</i> = 3. Partikel <b>berbalik arah</b> hanya di titik <i>v</i> berganti tanda, yang terjadi di keduanya. Partikel bergerak ke kanan (<i>v</i> &gt; 0) pada 0 &lt; <i>t</i> &lt; 1 dan <i>t</i> &gt; 3, dan ke kiri pada 1 &lt; <i>t</i> &lt; 3. Jejak di samping garis menunjukkan setiap lintasan di jalurnya sendiri.</p>
      <table class="data">
        <tr><th><i>t</i> (s)</th>${vAt.map(t => `<td>${t}</td>`).join('')}</tr>
        <tr><th><i>x</i> (m)</th>${vAt.map(t => `<td>${f(M.px(t), 0)}</td>`).join('')}</tr>
        <tr><th><i>v</i> (m/s)</th>${vAt.map(t => `<td>${f(M.pv(t), 0)}</td>`).join('')}</tr>
        <tr><th><i>a</i> (m/s²)</th>${vAt.map(t => `<td>${f(M.pa(t), 0)}</td>`).join('')}</tr>
      </table>
      <p>Dari 0 sampai 4 s, perpindahannya ${f(M.px(4), 0)} m, tetapi jarak yang ditempuh ${f(M.pdist(4), 0)} m: pergi, kembali, pergi lagi.</p>`,
    cam: { target: [28.2, 3.5, 0], az: -4, el: 11, dist: 29 }, lit: 'vGraph', look: { rest: 1 }, scene: 'part',
    fig: "Sebuah partikel dan grafiknya",
  },
  {
    kicker: '4.3', title: "Bertambah cepat atau melambat", sub: "bandingkan tanda v dan a",
    body: `
      <p class="lede">Laju adalah |<i>v</i>|. Partikel <b>makin cepat</b> saat <i>v</i> dan <i>a</i> bertanda sama, dan <b>makin lambat</b> saat tandanya berlawanan.</p>
      <p>Percepatan negatif saja tidak berarti melambat: pada 1 &lt; <i>t</i> &lt; 2 keduanya negatif, sehingga partikel bergerak ke kiri makin cepat. Pita yang diarsir menandai saat partikel makin cepat.</p>
      <table class="data">
        <tr><th>selang</th><th><i>v</i></th><th><i>a</i></th><th>laju</th></tr>
        <tr><td>0 &lt; <i>t</i> &lt; 1</td><td>+</td><td>−</td><td>makin lambat</td></tr>
        <tr><td>1 &lt; <i>t</i> &lt; 2</td><td>−</td><td>−</td><td>makin cepat</td></tr>
        <tr><td>2 &lt; <i>t</i> &lt; 3</td><td>−</td><td>+</td><td>makin lambat</td></tr>
        <tr><td>3 &lt; <i>t</i> &lt; 4</td><td>+</td><td>+</td><td>makin cepat</td></tr>
      </table>
      <p>Pada <i>t</i> = 2, <i>a</i> = 0 dan laju ke kiri mencapai puncak ${f(-M.pv(2), 0)} m/s. Pada grafik kecepatan, aturannya terlihat sekilas: partikel makin cepat di mana pun grafik menjauhi sumbu-<i>t</i>.</p>`,
    cam: { target: [34, 3.5, 0], az: 4, el: 11, dist: 30 }, lit: 'aGraph', look: { speed: 1 }, scene: 'part',
    fig: "Tanda sama, atau berlawanan",
  },
  {
    kicker: '4.4', title: "Laju dalam konteks lain", sub: "terhadap apa pun",
    body: `
      <p class="lede">Laju perubahan tidak harus terhadap waktu. Turunan suatu besaran terhadap besaran lain memiliki satuan besaran pertama per satuan besaran kedua.</p>
      <p>Volume balon bergantung pada jari-jarinya: ${tex.inline(String.raw`V = \tfrac43\pi r^3`)}, dalam cm³ dengan <i>r</i> dalam cm.</p>
      <div class="eq">${tex(String.raw`\frac{dV}{dr} = 4\pi r^2 = 4\pi(${M.BAL.at})^2 = 36\pi \approx ${f(M.DV_AT, 1)}`)}</div>
      <p><b>Makna:</b> saat jari-jarinya ${M.BAL.at} cm, volume bertambah sekitar ${f(M.DV_AT, 1)} cm³ per sentimeter jari-jari.</p>
      <p>4π<i>r</i>² adalah luas permukaan balon, dan kulit merah menunjukkan alasannya: lapisan tipis setebal Δ<i>r</i> berisi sekitar (luas)·Δ<i>r</i>. Untuk Δ<i>r</i> = ${M.BAL.dr}, itu ${f(M.bdvol(3) * M.BAL.dr)} cm³; pertambahan sebenarnya ${f(M.SHELL)} cm³.</p>
      <p>Ekonomi membacanya dengan cara yang sama: jika <i>C</i>(<i>x</i>) adalah biaya dalam dolar untuk membuat <i>x</i> barang, maka <i>C</i>′(<i>x</i>) dalam dolar per barang kira-kira sama dengan biaya satu barang tambahan.</p>`,
    cam: { target: [61.4, 3.0, 0], az: -6, el: 7, dist: 29 }, lit: 'volTangent', look: {}, scene: 'balloon',
    fig: "Volume dan jari-jari sebuah balon",
  },
  {
    kicker: '4.5', title: "Laju dari tabel", sub: "memperkirakan turunan dari data",
    body: `
      <p class="lede">Ketika suatu besaran hanya diketahui pada beberapa waktu, taksirlah turunannya dengan hasil bagi selisih pada interval terdekat yang memuat titik tersebut.</p>
      <table class="data">
        <tr><th><i>t</i> (jam)</th>${TAB.t.map(t => `<td>${t}</td>`).join('')}</tr>
        <tr><th><i>W</i>(<i>t</i>) (galon)</th>${TAB.W.map(w => `<td>${w}</td>`).join('')}</tr>
      </table>
      <p>Untuk menaksir <i>W</i> ′(${TAB.at}), gunakan <i>t</i> = 5 dan <i>t</i> = 9, yang mengapit titik itu:</p>
      <div class="eq">${tex(String.raw`W'(${TAB.at}) \approx \frac{W(9) - W(5)}{9 - 5} = \frac{31}{4}`)}</div>
      <p>yaitu ${f(M.TAB_EST)} gal/jam.</p>
      <p><b>Makna:</b> pada <i>t</i> = ${TAB.at} jam, jumlah air bertambah sekitar ${f(M.TAB_EST)} galon per jam. Gradien garis sekan adalah laju rata-rata <b>pada</b> [5, 9], pengganti terbaik kita untuk laju sesaat.</p>
      <p>Selama 12 jam penuh, laju rata-ratanya adalah (248 − 120)/12 = ${f(M.TAB_AVG)} gal/jam. Gradien menurun dari interval ke interval (20, 15, 7.75, 4), sehingga tangki terisi makin lambat.</p>
    `,
    cam: { target: [90.3, 3.1, 0], az: -6, el: 6, dist: 30 }, lit: 'secant', look: {}, scene: 'table',
    fig: "Garis sekan melalui data",
  },
  {
    kicker: '4.6', title: "Laju terkait", sub: "besaran yang berubah bersama",
    body: `
      <p class="lede">Ketika dua besaran dihubungkan oleh sebuah persamaan dan keduanya berubah terhadap waktu, menurunkan persamaan itu terhadap <i>t</i> menghubungkan laju keduanya.</p>
      <p>Sebuah batu jatuh ke kolam dan jari-jari riak bertambah dengan laju ${M.POND.drdt} m/s. Luas di dalamnya adalah <i>A</i> = π<i>r</i>². <i>A</i> dan <i>r</i> keduanya fungsi dari <i>t</i>, sehingga aturan rantai memberikan</p>
      <div class="eq">${tex(String.raw`\frac{dA}{dt} = 2\pi r\,\frac{dr}{dt}`)}</div>
      <p>Ketika <i>r</i> = ${M.POND.at} m, ${tex.inline(String.raw`\frac{dA}{dt} = 2\pi(${M.POND.at})(${M.POND.drdt}) = 4\pi \approx ${f(M.DA_AT)}\ \text{m}^2/\text{s}`)}.</p>
      <p>Jari-jari bertambah tetap, tetapi luasnya bertambah makin cepat: setiap saat luas itu mendapat jalur sepanjang keliling, 2π<i>r</i> (cincin merah tua).</p>
      <p>Substitusikan <i>r</i> = ${M.POND.at} hanya <b>setelah</b> menurunkan. Jika dimasukkan lebih dulu, <i>A</i> = 16π adalah konstanta, yang turunannya 0.</p>
    `,
    cam: { target: [120.3, 0, 0.4], az: 0, el: 42, dist: 31 }, lit: 'ripple', look: {}, scene: 'pond',
    fig: "Riak yang menyebar",
  },
  {
    kicker: '4.7', title: "Tangga yang meluncur", sub: "menyelesaikan soal laju terkait",
    body: `
      <p class="lede">Metodenya: gambar, namai besaran yang berubah, tulis persamaan yang menghubungkannya, turunkan terhadap <i>t</i>, dan baru setelah itu substitusikan nilai pada saat tersebut.</p>
      <p>Sebuah tangga ${M.LAD.L} m bersandar pada dinding. Kakinya ditarik menjauh dengan laju ${M.LAD.dxdt} m/s. Seberapa cepat ujung atasnya meluncur turun ketika kaki tangga berjarak ${M.LAD.at} m dari dinding?</p>
      <div class="eq">${tex(String.raw`x^2 + y^2 = 25`)}</div>
      <div class="eq">${tex(String.raw`2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0`)}</div>
      <p>sehingga d<i>y</i>/d<i>t</i> = −(<i>x</i>/<i>y</i>)(d<i>x</i>/d<i>t</i>). Pada <i>x</i> = ${M.LAD.at}, <i>y</i> = √(25 − 9) = ${f(M.LAD_Y, 0)}:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dt} = -\frac{3}{4}(${M.LAD.dxdt}) = ${f(M.LAD_DY, 1)}\ \text{m/s}`)}</div>
      <p>Ujung atas meluncur turun dengan laju ${f(-M.LAD_DY, 1)} m/s; tanda minus berarti “turun”. Kaki tangga bergerak tetap, tetapi ujung atasnya makin cepat saat turun, karena <i>x</i>/<i>y</i> membesar: pada <i>x</i> = ${M.LAD.x1} lajunya sudah ${f(-M.ladDY(M.LAD.x1))} m/s.</p>
    `,
    cam: { target: [150.2, 2.7, 0], az: 28, el: 12, dist: 25 }, lit: 'topRate', look: {}, scene: 'ladder',
    fig: "Tangga meluncur turun di dinding",
  },
  {
    kicker: '4.8', title: "Kerucut yang terisi", sub: "hilangkan variabel tambahan",
    body: `
      <p class="lede">Ketika persamaan memuat satu variabel terlalu banyak, cari hubungan lain (sering kali segitiga sebangun) dan gunakan untuk menghilangkan variabel yang lajunya tidak kamu ketahui.</p>
      <p>Sebuah kerucut terbalik berjari-jari ${M.CONE.R} m dan dalam ${M.CONE.H} m diisi dengan laju ${M.CONE.q} m³/menit. Seberapa cepat permukaan air naik ketika kedalaman air ${M.CONE.at} m?</p>
      <p>Air juga berbentuk kerucut: ${tex.inline(String.raw`V = \tfrac13\pi r^2h`)}. Dengan segitiga sebangun <i>r</i>/<i>h</i> = 2/4, sehingga <i>r</i> = <i>h</i>/2 dan</p>
      <div class="eq">${tex(String.raw`V = \frac{\pi h^3}{12} \;\Rightarrow\; \frac{dV}{dt} = \frac{\pi h^2}{4}\frac{dh}{dt}`)}</div>
      <p>Pada <i>h</i> = ${M.CONE.at}: ${tex.inline(String.raw`${M.CONE.q} = \frac{9\pi}{4}\frac{dh}{dt}`)}, sehingga</p>
      <div class="eq">${tex(String.raw`\frac{dh}{dt} = \frac{6}{9\pi} \approx ${f(M.CONE_DH, 3)}\ \text{m/min}`)}</div>
      <p>π<i>h</i>²/4 adalah luas permukaan air, π<i>r</i>². Aliran masuk yang sama menyebar pada permukaan yang makin lebar, sehingga permukaan air naik makin lambat.</p>
    `,
    cam: { target: [180, 3.0, 0], az: 14, el: 12, dist: 23 }, lit: 'rise', look: {}, scene: 'cone',
    fig: "Kerucut terbalik yang terisi",
  },
  {
    kicker: '4.9', title: "Bayangan yang memanjang", sub: "segitiga sebangun lagi",
    body: `
      <p class="lede">Cahaya merambat lurus, sehingga lampu, seseorang, dan ujung bayangannya membentuk segitiga sebangun.</p>
      <p>Seseorang setinggi ${M.SHA.tall} m berjalan menjauhi lampu jalan setinggi ${M.SHA.lamp} m dengan laju ${M.SHA.v} m/s. Misalkan <i>x</i> jaraknya dari tiang dan <i>s</i> panjang bayangannya. Segitiga besar (lampu) dan segitiga kecil (orang) memiliki sudut yang sama di ujung bayangan:</p>
      <div class="eq">${tex(String.raw`\frac{s}{1.8} = \frac{x+s}{6}`)}</div>
      <p>sehingga 6<i>s</i> = 1.8<i>x</i> + 1.8<i>s</i>, 4.2<i>s</i> = 1.8<i>x</i> dan <i>s</i> = (3/7)<i>x</i>. Turunkan:</p>
      <div class="eq">${tex(String.raw`\frac{ds}{dt} = \tfrac37\frac{dx}{dt} = \tfrac37(${M.SHA.v}) \approx ${f(M.SHA_DS, 3)}\ \text{m/s}`)}</div>
      <p>Bayangan memanjang dengan laju ${f(M.SHA_DS, 3)} m/s, di mana pun pejalan itu berada: lajunya tidak bergantung pada <i>x</i>. Ujung bayangan bergerak dengan laju ${tex.inline(String.raw`\frac{d(x+s)}{dt} = \tfrac{10}{7}(${M.SHA.v}) \approx ${f(M.SHA_TIP, 3)}`)} m/s, lebih cepat daripada pejalan itu. Baca soal dengan teliti: “panjang bayangan” dan “ujung bayangan” adalah laju yang berbeda.</p>
    `,
    cam: { target: [208.6, 2.8, 0], az: 12, el: 9, dist: 31 }, lit: 'shadowLen', look: {}, scene: 'shadow',
    fig: "Berjalan menjauhi lampu",
  },
  {
    kicker: '4.10', title: "Kelinearan lokal", sub: "garis singgung sebagai perkiraan",
    body: `
      <p class="lede">Perbesar cukup dekat pada fungsi yang terdiferensialkan dan grafiknya tampak lurus: grafik itu hampir sama dengan garis singgungnya sendiri.</p>
      <p>Jadi di dekat <i>x</i> = <i>a</i>, garis singgung, atau <b>linearisasi</b>, mendekati fungsi:</p>
      <div class="eq">${tex(String.raw`L(x) = f(a) + f'(a)(x - a)`)}</div>
      <p>Untuk ${tex.inline(String.raw`f(x) = \sqrt{x}`)} di <i>a</i> = 4: <i>f</i>(4) = 2 dan ${tex.inline(String.raw`f'(x) = \frac{1}{2\sqrt x}`)}, sehingga <i>f</i> ′(4) = 1/4 dan</p>
      <div class="eq">${tex(String.raw`\sqrt{${M.LIN.x}} \approx L(${M.LIN.x}) = 2 + \tfrac14(0.2) = ${f(M.LIN_EST)}`)}</div>
      <p>Nilai sebenarnya adalah ${f(M.LIN_TRUE, 5)}: selisihnya ${f(M.LIN_EST - M.LIN_TRUE, 5)}. Gambar memperbesar jendela di sekitar (4, 2) seratus kali; kurva meluruskan diri ke garis merah. Jauh dari <i>a</i>, taksiran makin buruk, jadi gunakan titik yang kamu ketahui yang dekat dengan titik yang kamu inginkan.</p>
    `,
    cam: { target: [240, 3.8, 0], az: -5, el: 4, dist: 25 }, lit: 'zoom', look: {}, scene: 'lin',
    fig: "Memperbesar tampilan √x",
  },
  {
    kicker: '4.11', title: "Terlalu besar atau terlalu kecil?", sub: "kecekungan menentukan",
    body: `
      <p class="lede">Apakah taksiran garis singgung terlalu besar atau terlalu kecil bergantung pada sisi kurva tempat garis singgung berada, dan itu adalah kecekungan.</p>
      <p>Jika <i>f</i> ″ &lt; 0 di dekat <i>a</i> (cekung ke bawah), kurva melengkung di bawah garis singgungnya: <i>L</i>(<i>x</i>) adalah <b>taksiran berlebih</b>. Jika <i>f</i> ″ &gt; 0 (cekung ke atas), kurva melengkung di atasnya: <b>taksiran kurang</b>.</p>
      <p>Untuk √<i>x</i>, ${tex.inline(String.raw`f''(x) = -\tfrac14 x^{-3/2} < 0`)}, sehingga ${tex.inline(String.raw`\sqrt{${M.LIN.x}} \approx ${f(M.LIN_EST)}`)} adalah taksiran berlebih (celah merah).</p>
      <p>Untuk e<sup><i>x</i></sup> di 0, garis singgungnya adalah <i>L</i>(<i>x</i>) = 1 + <i>x</i>, dan ${tex.inline(String.raw`(e^x)'' = e^x > 0`)}, sehingga</p>
      <div class="eq">${tex(String.raw`e^{${M.EX_AT}} \approx 1 + (${M.EX_AT}) = ${f(M.EX_EST, 1)}`)}</div>
      <p>adalah taksiran kurang: nilai sebenarnya adalah ${f(M.EX_TRUE, 4)} (celah biru). Pada ujian AP, berikan justifikasi dengan tanda <i>f</i> ″ pada interval antara <i>a</i> dan <i>x</i>.</p>
    `,
    cam: { target: [272, 3.9, 0], az: -5, el: 4, dist: 25 }, lit: 'gapDown', look: {}, scene: 'over',
    fig: "Garis singgung di atas, garis singgung di bawah",
  },
  {
    kicker: '4.12', title: "Kaidah L’Hôpital", sub: "bentuk 0/0",
    body: `
      <p class="lede">Jika <i>f</i>(<i>x</i>) dan <i>g</i>(<i>x</i>) keduanya mendekati 0 (atau keduanya mendekati ±∞) saat <i>x</i> → <i>a</i>, maka limit <i>f</i>/<i>g</i> sama dengan limit <i>f</i> ′/<i>g</i> ′, jika limit itu ada.</p>
      <div class="eq">${tex(String.raw`\lim_{x\to a}\frac{f(x)}{g(x)} = \lim_{x\to a}\frac{f'(x)}{g'(x)}`)}</div>
      <p>Pada <i>x</i> = 1, ln <i>x</i>/(<i>x</i>² − 1) berbentuk 0/0. Turunkan pembilang dan penyebut <b>secara terpisah</b> (ini bukan aturan hasil bagi):</p>
      <div class="eq">${tex(String.raw`\lim_{x\to1}\frac{\ln x}{x^2-1} = \lim_{x\to1}\frac{1/x}{2x} = \frac12`)}</div>
      <p>Mengapa berhasil: di dekat <i>a</i> kedua fungsi hampir sama dengan garis singgungnya, <i>f</i> ≈ <i>f</i> ′(<i>a</i>)(<i>x</i> − <i>a</i>) dan <i>g</i> ≈ <i>g</i> ′(<i>a</i>)(<i>x</i> − <i>a</i>), dan (<i>x</i> − <i>a</i>) saling meniadakan. Pada gambar, kedua tinggi menyusut ke 0 sementara rasionya menetap pada rasio gradien, 1 banding 2.</p>
      <p>Periksa bentuknya dahulu: jika bukan 0/0 atau ∞/∞, aturan ini tidak berlaku.</p>
    `,
    cam: { target: [303.6, 3.3, 0], az: -6, el: 4, dist: 25 }, lit: 'heights', look: {}, scene: 'lh',
    fig: "Dua fungsi yang menghilang bersama",
  },
  {
    kicker: '4.13', title: "L’Hôpital di tak hingga", sub: "bentuk ∞/∞, dipakai dua kali",
    body: `
      <p class="lede">Aturan ini bekerja sama untuk ∞/∞, dan boleh dipakai lagi selama hasilnya masih tak tentu.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lim_{x\to\infty}\frac{x^2}{e^x} &= \lim_{x\to\infty}\frac{2x}{e^x} \\ &= \lim_{x\to\infty}\frac{2}{e^x} = 0\end{aligned}`)}</div>
      <p>Kedua langkah dimulai dari ∞/∞. Setiap langkah mengubah fungsi tetapi tidak mengubah limit: ketiga kurva berbeda, namun semuanya turun ke 0 bersama-sama.</p>
      <table class="data">
        <tr><th><i>x</i></th><th><i>x</i>²/e<sup><i>x</i></sup></th><th>2<i>x</i>/e<sup><i>x</i></sup></th><th>2/e<sup><i>x</i></sup></th></tr>
        ${[5, 10].map(x => `<tr><td>${x}</td><td>${M.r0(x).toPrecision(3)}</td><td>${M.r1(x).toPrecision(3)}</td><td>${M.r2(x).toPrecision(3)}</td></tr>`).join('')}
      </table>
      <p>Berhenti begitu bentuknya tidak lagi tak tentu: 2/e<sup><i>x</i></sup> adalah 2/∞, jelas 0. Jika diulang, langkah yang sama menunjukkan bahwa e<sup><i>x</i></sup> tumbuh lebih cepat daripada setiap pangkat <i>x</i>.</p>
    `,
    cam: { target: [334, 3.2, 0], az: -6, el: 4, dist: 23 }, lit: 'ratio0', look: {}, scene: 'inf',
    fig: "Tiga rasio, satu limit",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  // 4.1
  tempGraph: { text: "Suhu kopi, T(t) = 20 + 70e^(−0.08t). Suhu turun cepat pada awalnya, lalu melandai menuju suhu ruangan 20 °C.", facts: s => [['t', `${r(s.coffee.t, 1)} min`], ['T(t)', `${r(M.temp(s.coffee.t))} °C`]] },
  tangent: { text: "Gradien garis singgung adalah laju perubahan sesaat, T′(t). Satuannya adalah satuan tinggi grafik per satuan lebar grafik: °C per menit.", facts: s => [['T′(t)', `${r(M.dtemp(s.coffee.t))} °C/min`], ['T″(t)', `${r(M.d2temp(s.coffee.t), 3)} °C/min²`], ['meaning', M.dtemp(s.coffee.t) < 0 ? 'cooling' : 'warming']] },
  cup: { text: "Termometer digambar sesuai skala tinggi grafik: kolom merahnya sejajar dengan titik yang bergerak.", facts: s => [['temperature', `${r(M.temp(s.coffee.t), 1)} °C`], ['room', `${M.COFFEE.room} °C`]] },
  // 4.2–4.3
  xGraph: { text: "Posisi terhadap waktu. Gradiennya adalah kecepatan: di titik yang garis singgungnya datar (t = 1 dan t = 3), partikel sesaat berhenti.", facts: s => [['x(t)', `${r(M.px(s.part.t))} m`], ["gradien = v", `${r(M.pv(s.part.t))} m/s`]] },
  vGraph: { text: "Kecepatan terhadap waktu. Tandanya menunjukkan arah; gradiennya adalah percepatan; jaraknya dari sumbu adalah laju.", facts: s => [['v(t)', `${r(M.pv(s.part.t))} m/s`], ['speed', `${r(Math.abs(M.pv(s.part.t)))} m/s`], ["gradien = a", `${r(M.pa(s.part.t))} m/s²`]] },
  aGraph: { text: "Percepatan terhadap waktu: a = 6t − 12, nol pada t = 2. Bandingkan tandanya dengan tanda kecepatan untuk membedakan bergerak makin cepat dari makin lambat.", facts: s => [['a(t)', `${r(M.pa(s.part.t))} m/s²`], ['v·a', M.speedingUp(s.part.t) ? "> 0: bertambah cepat" : "< 0: makin lambat"]] },
  line: { text: "Garis bilangan tempat partikel bergerak. Jejaknya dibagi menjadi lajur-lajur, satu per tahap gerak: ke kanan sampai t = 1, ke kiri sampai t = 3, lalu ke kanan lagi.", facts: s => [['position', `${r(M.px(s.part.t))} m`], ["jarak sejauh ini", `${r(M.pdist(s.part.t))} m`]] },
  particle: { text: "Panah hitam adalah kecepatan, panah merah adalah percepatan. Ketika keduanya searah, partikel bergerak makin cepat.", facts: s => [['t', `${r(s.part.t)} s`], ['v', `${r(M.pv(s.part.t))} m/s`], ['a', `${r(M.pa(s.part.t))} m/s²`]] },
  // 4.4
  volGraph: { text: "Volume terhadap jari-jari, V = (4/3)πr³. Tidak ada sumbu yang berupa waktu: gradiennya adalah laju volume per satuan jari-jari.", facts: s => [['r', `${r(M.balR(s.balloon.t))} cm`], ['V', `${r(M.bvol(M.balR(s.balloon.t)), 1)} cm³`]] },
  volTangent: { text: "Gradien dV/dr = 4πr², yaitu luas permukaan. Nilainya membesar bersama r: setiap tambahan satu sentimeter jari-jari menambah volume lebih banyak daripada sebelumnya.", facts: s => [['dV/dr', `${r(M.bdvol(M.balR(s.balloon.t)), 1)} cm³/cm`]] },
  balloon: { text: "Sebuah bola berjari-jari r, yang membesar.", facts: s => [['r', `${r(M.balR(s.balloon.t))} cm`], ['V', `${r(M.bvol(M.balR(s.balloon.t)), 1)} cm³`]] },
  shell: { text: `Sebuah kulit setebal ${M.BAL.dr} cm. Volumenya kira-kira luas permukaan kali tebalnya: ΔV ≈ 4πr²·Δr.`, facts: s => { const q = M.balR(s.balloon.t); return [['estimate', `${r(M.bdvol(q) * M.BAL.dr, 1)} cm³`], ['exact', `${r(M.bvol(q + M.BAL.dr) - M.bvol(q), 1)} cm³`]]; } },
  // 4.5
  data: { text: "Lima pembacaan W(t). Di antara pembacaan, kita tidak tahu pasti; ruas abu-abu hanya menghubungkan titik-titiknya.", facts: () => M.TAB.t.map((t, i) => [`W(${t})`, `${M.TAB.W[i]} gal`]) },
  secant: { text: "Garis sekan melalui dua pembacaan yang bertetangga. Gradiennya, ΔW/Δt, adalah laju rata-rata pada interval itu dan menaksir W′ di dalamnya.", facts: s => { let i = 0; while (i < 3 && s.table.t > M.TAB.t[i + 1]) i++; return [['interval', `[${M.TAB.t[i]}, ${M.TAB.t[i + 1]}] jam`], ['slope', `${r(M.tabSlope(i))} gal/h`]]; } },
  waterTank: { text: "Tangki asal pembacaan tersebut, terisi makin lambat seiring waktu.", facts: s => [['t', `${r(s.table.t, 1)} h`], ["W (tersambung)", `${r(M.tabW(s.table.t), 0)} gal`]] },
  // 4.6
  pond: { text: "Air tenang. Batu baru saja jatuh di tengah.", facts: () => [['dr/dt', `${M.POND.drdt} m/s`]] },
  ripple: { text: "Riak dan luas di dalamnya. Cincin gelap adalah luas yang bertambah dalam seperempat detik berikutnya: kira-kira keliling kali pertambahan jari-jari.", facts: s => { const q = M.pondR(s.pond.t); return [['r', `${r(q)} m`], ['A', `${r(M.pondA(q))} m²`], ["dA/dt = 2πr·dr/dt", `${r(M.pondDA(q))} m²/s`]]; } },
  radius: { text: "Jari-jari bertambah dengan laju tetap 0.5 m/s. Lajunya diketahui; laju luas adalah yang kita cari.", facts: s => [['r', `${r(M.pondR(s.pond.t))} m`], ['dr/dt', `${M.POND.drdt} m/s`]] },
  // 4.7
  wall: { text: "Dinding bertemu lantai membentuk sudut siku-siku, sehingga x² + y² = 5² pada setiap saat.", facts: () => [['ladder', `${M.LAD.L} m`]] },
  ladder: { text: "Kedua ujung bergerak; panjangnya tidak. Panjang tetap itu yang menghubungkan dx/dt dengan dy/dt.", facts: s => { const x = M.ladX(s.ladder.t); return [['x', `${r(x)} m`], ['y', `${r(M.ladY(x))} m`], ["x² + y²", `${r(x * x + M.ladY(x) ** 2)} m²`]]; } },
  footRate: { text: "Kaki tangga ditarik keluar dengan laju konstan.", facts: () => [['dx/dt', `+${r(M.LAD.dxdt)} m/s`]] },
  topRate: { text: "Kecepatan ujung atas, dy/dt = −(x/y)·dx/dt. Saat tangga makin mendatar, x/y membesar dan ujung atas jatuh makin cepat.", facts: s => { const x = M.ladX(s.ladder.t); return [['x/y', `${r(x / M.ladY(x))}`], ['dy/dt', `${r(M.ladDY(x))} m/s`], ['dθ/dt', `${r(M.ladDTH(x), 3)} rad/s`]]; } },
  // 4.8
  tank: { text: `Sebuah kerucut terbalik, ${M.CONE.R} m di bagian atas (jari-jari) dan dalamnya ${M.CONE.H} m. Setiap irisan horizontal berbentuk lingkaran dengan jari-jari setengah dari tingginya di atas ujung kerucut.`, facts: () => [["volume saat penuh", `${r(M.coneV(M.CONE.H))} m³`]] },
  water: { text: "Air membentuk kerucut yang sebangun dengan tangki: r = h/2, sehingga V = πh³/12 hanya bergantung pada h.", facts: s => { const h = M.coneHt(s.cone.t); return [['h', `${r(h)} m`], ['r', `${r(h / 2)} m`], ['V', `${r(M.coneV(h))} m³`]]; } },
  rise: { text: "Laju permukaan air, dh/dt = 1.5 / (πr²): debit masuk dibagi luas permukaan.", facts: s => { const h = M.coneHt(s.cone.t); return [["luas permukaan", `${r(Math.PI * (h / 2) ** 2)} m²`], ['dh/dt', `${r(M.coneDH(h), 3)} m/min`]]; } },
  // 4.9
  lamp: { text: "Lampu, setinggi 6 m. Sinar merah darinya menyentuh kepala pejalan kaki dan jatuh di ujung bayangan.", facts: () => [['height', `${M.SHA.lamp} m`]] },
  person: { text: "Pejalan kaki, menjauhi tiang dengan laju tetap.", facts: s => [['x', `${r(M.shaX(s.shadow.t))} m`], ['dx/dt', `${r(M.SHA.v, 1)} m/s`]] },
  shadowLen: { text: "Bayangan, s = (3/7)x. Panjangnya bertambah dengan laju (3/7)(1.2) m/s, yaitu konstan; ujungnya bergerak dengan laju (10/7)(1.2) m/s.", facts: s => { const x = M.shaX(s.shadow.t); return [['s', `${r(M.shaS(x))} m`], ['ds/dt', `${r(M.SHA_DS, 3)} m/s`], ["kecepatan ujung", `${r(M.SHA_TIP, 3)} m/s`]]; } },
  // 4.10
  overview: { text: "Seluruh grafik √x. Bingkai merah adalah jendela yang diperbesar di kanan, mendekati (4, 2).", facts: s => { const k = M.zoomK(s.lin.t); return [['window', `${r(4 - 2 * k)} ≤ x ≤ ${r(4 + 2 * k)}`]]; } },
  zoom: { text: "Jendela di sekitar (4, 2), diperbesar sehingga selalu memenuhi persegi yang sama. Saat mengecil, kurva tak bisa dibedakan dari garis singgungnya.", facts: s => { const k = M.zoomK(s.lin.t); return [['magnification', `×${Math.round(M.ZOOM0 / k)}`], ["√x di tepi jendela", `${r(M.sq(4 + 2 * k), 4)}`], ["L(x) di sana", `${r(M.sqL(4 + 2 * k), 4)}`]]; } },
  tangentLine: { text: "Garis singgung di x = 4, L(x) = 2 + (x − 4)/4.", facts: () => [['L(4.2)', r(M.LIN_EST, 4)], ['√4.2', r(M.LIN_TRUE, 4)]] },
  // 4.11
  concDown: { text: "√x cekung ke bawah: f″(x) = −x^(−3/2)/4 < 0. Kurva melengkung menjauh di bawah garis singgungnya.", facts: s => [['x', r(M.ovrX(s.over.t))], ['f″(x)', r(-0.25 * M.ovrX(s.over.t) ** -1.5, 4)]] },
  concUp: { text: "eˣ cekung ke atas: turunan keduanya eˣ > 0. Kurva melengkung menjauh di atas garis singgungnya.", facts: s => [['x', r(M.ovrU(s.over.t))], ['f″(x)', r(Math.exp(M.ovrU(s.over.t)), 4)]] },
  gapDown: { text: "Galat L(x) − √x, positif: taksiran garis singgung terlalu besar.", facts: s => { const x = M.ovrX(s.over.t); return [['L(x)', r(M.sqL(x), 4)], ['√x', r(M.sq(x), 4)], ["L − f", r(M.sqL(x) - M.sq(x), 4)]]; } },
  gapUp: { text: "Galat L(x) − eˣ, negatif: taksiran garis singgung terlalu kecil.", facts: s => { const u = M.ovrU(s.over.t); return [['L(x)', r(M.exL(u), 4)], ['eˣ', r(Math.exp(u), 4)], ["L − f", r(M.exL(u) - Math.exp(u), 4)]]; } },
  // 4.12
  numer: { text: "Pembilang, ln x. Kurva melalui (1, 0) dengan kemiringan 1.", facts: s => [['f(x)', r(M.lhF(M.lhX(s.lh.t)), 4)], ["f′(x) = 1/x", r(M.lhDF(M.lhX(s.lh.t)), 4)]] },
  denom: { text: "Penyebut, x² − 1. Kurva melalui (1, 0) dengan kemiringan 2.", facts: s => [['g(x)', r(M.lhG(M.lhX(s.lh.t)), 4)], ["g′(x) = 2x", r(M.lhDG(M.lhX(s.lh.t)), 4)]] },
  tangents: { text: "Dua garis singgung di x = 1, y = x − 1 dan y = 2(x − 1). Di dekat 1 kurva menempel pada keduanya, sehingga f/g ≈ (x − 1)/(2(x − 1)) = 1/2.", facts: () => [['f′(1)/g′(1)', '1/2']] },
  heights: { text: "f(x) dan g(x) pada x yang bergerak, digambar sebagai tinggi. Keduanya menuju 0, tetapi yang satu tetap sekitar setengah yang lain.", facts: s => { const x = M.lhX(s.lh.t); return [['x', r(x, 4)], ['f/g', r(M.lhF(x) / M.lhG(x), 4)], ['f′/g′', r(M.lhDF(x) / M.lhDG(x), 4)]]; } },
  // 4.13
  ratio0: { text: "x²/eˣ: pembilang dan penyebut sama-sama membesar tanpa batas, bentuk ∞/∞.", facts: s => { const x = M.infX(s.inf.t); return [['x', r(x)], ['x²/eˣ', M.r0(x).toPrecision(3)]]; } },
  ratio1: { text: "Setelah satu langkah, 2x/eˣ. Masih ∞/∞, jadi terapkan aturan itu lagi.", facts: s => { const x = M.infX(s.inf.t); return [['x', r(x)], ['2x/eˣ', M.r1(x).toPrecision(3)]]; } },
  ratio2: { text: "Setelah dua langkah, 2/eˣ: pembilang konstan, penyebut membesar tanpa batas, sehingga limitnya 0.", facts: s => { const x = M.infX(s.inf.t); return [['x', r(x)], ['2/eˣ', M.r2(x).toPrecision(3)]]; } },
};
