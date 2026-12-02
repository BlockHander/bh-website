// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const T10 = M.COFFEE.at, TAB = M.TAB;
const vAt = [0, 1, 2, 3, 4];

export const PAGES = [
  {
    kicker: "Bab 4", title: "Terbitan dalam konteks", sub: "kadar yang bermakna",
    body: `
      <p class="lede">Terbitan ialah kadar: seberapa cepat satu kuantiti berubah apabila kuantiti lain berubah. Dalam situasi sebenar, ia mempunyai unit dan tanda, dan ia menjawab soalan.</p>
      <p>Air dituang ke dalam kon ini pada kadar tetap ${f(M.CONE.q, 1)} m³ seminit, namun paras air naik semakin perlahan. Pada kedalaman ${M.CONE.at} m ia naik ${f(M.CONE_DH, 3)} m seminit; terbitan menunjukkan dengan tepat seberapa cepat, dan mengapa ia menjadi perlahan.</p>
      <p>Bab ini membaca terbitan sebagai halaju zarah yang bergerak dan sebagai kadar penyejukan, pertumbuhan dan pengisian. Ia mengaitkan kadar yang berubah bersama (<b>kadar bersandar</b>), menggunakan garis tangen untuk menganggar nilai (<b>pelinearan</b>), dan menggunakan terbitan untuk mencari had berbentuk 0/0 dan ∞/∞ (<b>petua L’Hôpital</b>).</p>`,
    cam: { target: [180, 3.2, 0], az: 24, el: 18, dist: 25 }, lit: 'water', look: {}, scene: 'cone',
    fig: "Mengisi tangki kon",
  },
  {
    kicker: '4.1', title: "Terbitan dalam konteks", sub: "unit dan tanda",
    body: `
      <p class="lede">Jika <i>y</i> = <i>f</i>(<i>x</i>), maka <i>f</i> ′(<i>x</i>) ialah kadar perubahan <i>y</i> terhadap <i>x</i>. Unitnya ialah unit <i>y</i> per unit <i>x</i>; tandanya menunjukkan sama ada <i>y</i> sedang naik atau turun.</p>
      <p>Kopi yang dituang pada ${M.COFFEE.T0} °C menyejuk dalam bilik ${M.COFFEE.room} °C: ${tex.inline(String.raw`T(t) = 20 + 70e^{-0.08t}`)}, <i>t</i> dalam minit. Kecerunan garis tangen merah ialah</p>
      <div class="eq">${tex(String.raw`T'(t) = -5.6e^{-0.08t}`)}</div>
      <div class="eq">${tex(String.raw`T'(${T10}) = ${f(M.DT_AT)}\ {}^\circ\text{C/min}`)}</div>
      <p><b>Maksudnya:</b> pada <i>t</i> = ${T10} minit, suhu kopi sedang <i>menurun</i> pada ${f(-M.DT_AT)} °C seminit. Jawapan lengkap menyebut kuantiti, detik, arah dan unitnya.</p>
      <p>Ia tidak bermaksud kopi kehilangan ${f(-M.DT_AT)} °C dalam ${T10} minit pertama: kadar purata itu ialah (${f(M.T_AT)} − ${M.COFFEE.T0})/${T10} = ${f(M.AVG10)} °C/min. Dan memandangkan ${tex.inline(String.raw`T''(${T10}) = ${f(M.d2temp(T10), 3)}\ {}^\circ\text{C/min}^2 > 0`)}, penyejukan itu sendiri semakin perlahan.</p>
    `,
    cam: { target: [0.4, 3.1, 0], az: -8, el: 6, dist: 27 }, lit: 'tangent', look: {}, scene: 'coffee',
    fig: "Secawan kopi yang menyejuk",
  },
  {
    kicker: '4.2', title: "Sesaran, halaju, pecutan", sub: "gerakan sepanjang garis",
    body: `
      <p class="lede">Bagi zarah yang bergerak di sepanjang garis lurus dengan kedudukan <i>x</i>(<i>t</i>), halaju ialah <i>v</i> = <i>x</i>′ dan pecutan ialah <i>a</i> = <i>v</i>′ = <i>x</i>″.</p>
      <div class="eq">${tex(String.raw`x(t) = t^3 - 6t^2 + 9t`)}</div>
      <p>maka <i>v</i> = 3<i>t</i>² − 12<i>t</i> + 9 = 3(<i>t</i> − 1)(<i>t</i> − 3) dan <i>a</i> = 6<i>t</i> − 12. Zarah itu <b>berehat</b> apabila <i>v</i> = 0: pada <i>t</i> = 1 dan <i>t</i> = 3. Ia <b>menukar arah</b> hanya apabila <i>v</i> bertukar tanda, yang berlaku pada kedua-duanya. Ia bergerak ke kanan (<i>v</i> &gt; 0) pada 0 &lt; <i>t</i> &lt; 1 dan <i>t</i> &gt; 3, dan ke kiri pada 1 &lt; <i>t</i> &lt; 3. Jejak di sebelah garis menunjukkan setiap bahagian dalam lorongnya sendiri.</p>
      <table class="data">
        <tr><th><i>t</i> (s)</th>${vAt.map(t => `<td>${t}</td>`).join('')}</tr>
        <tr><th><i>x</i> (m)</th>${vAt.map(t => `<td>${f(M.px(t), 0)}</td>`).join('')}</tr>
        <tr><th><i>v</i> (m/s)</th>${vAt.map(t => `<td>${f(M.pv(t), 0)}</td>`).join('')}</tr>
        <tr><th><i>a</i> (m/s²)</th>${vAt.map(t => `<td>${f(M.pa(t), 0)}</td>`).join('')}</tr>
      </table>
      <p>Dari 0 hingga 4 s sesarannya ialah ${f(M.px(4), 0)} m, tetapi ia menempuh jarak ${f(M.pdist(4), 0)} m: keluar, kembali, keluar semula.</p>
    `,
    cam: { target: [28.2, 3.5, 0], az: -4, el: 11, dist: 29 }, lit: 'vGraph', look: { rest: 1 }, scene: 'part',
    fig: "Satu zarah dan graf-grafnya",
  },
  {
    kicker: '4.3', title: "Memecut atau memperlahan", sub: "bandingkan tanda v dan a",
    body: `
      <p class="lede">Laju ialah |<i>v</i>|. Zarah <b>semakin laju</b> apabila <i>v</i> dan <i>a</i> bertanda sama, dan <b>semakin perlahan</b> apabila tanda keduanya bertentangan.</p>
      <p>Pecutan negatif sahaja tidak bermakna semakin perlahan: pada 1 &lt; <i>t</i> &lt; 2 kedua-duanya negatif, jadi zarah bergerak ke kiri semakin laju. Jalur berlorek menandakan tempat ia semakin laju.</p>
      <table class="data">
        <tr><th>selang</th><th><i>v</i></th><th><i>a</i></th><th>laju</th></tr>
        <tr><td>0 &lt; <i>t</i> &lt; 1</td><td>+</td><td>−</td><td>semakin perlahan</td></tr>
        <tr><td>1 &lt; <i>t</i> &lt; 2</td><td>−</td><td>−</td><td>semakin laju</td></tr>
        <tr><td>2 &lt; <i>t</i> &lt; 3</td><td>−</td><td>+</td><td>semakin perlahan</td></tr>
        <tr><td>3 &lt; <i>t</i> &lt; 4</td><td>+</td><td>+</td><td>semakin laju</td></tr>
      </table>
      <p>Pada <i>t</i> = 2, <i>a</i> = 0 dan laju ke kiri mencapai puncak pada ${f(-M.pv(2), 0)} m/s. Pada graf halaju, petua ini dapat dilihat sekilas: zarah semakin laju di mana-mana graf bergerak menjauhi paksi-<i>t</i>.</p>
    `,
    cam: { target: [34, 3.5, 0], az: 4, el: 11, dist: 30 }, lit: 'aGraph', look: { speed: 1 }, scene: 'part',
    fig: "Tanda sama, atau bertentangan",
  },
  {
    kicker: '4.4', title: "Kadar dalam konteks lain", sub: "terhadap apa-apa sahaja",
    body: `
      <p class="lede">Kadar perubahan tidak semestinya terhadap masa. Terbitan mana-mana kuantiti terhadap kuantiti lain mempunyai unit kuantiti pertama per unit kuantiti kedua.</p>
      <p>Isi padu belon bergantung pada jejarinya: ${tex.inline(String.raw`V = \tfrac43\pi r^3`)}, dalam cm³ dengan <i>r</i> dalam cm.</p>
      <div class="eq">${tex(String.raw`\frac{dV}{dr} = 4\pi r^2 = 4\pi(${M.BAL.at})^2 = 36\pi \approx ${f(M.DV_AT, 1)}`)}</div>
      <p><b>Maksudnya:</b> apabila jejari ialah ${M.BAL.at} cm, isi padu bertambah kira-kira ${f(M.DV_AT, 1)} cm³ bagi setiap sentimeter jejari.</p>
      <p>4π<i>r</i>² ialah luas permukaan belon, dan petala merah menunjukkan sebabnya: lapisan nipis setebal Δ<i>r</i> mengandungi kira-kira (luas)·Δ<i>r</i>. Bagi Δ<i>r</i> = ${M.BAL.dr} itu ialah ${f(M.bdvol(3) * M.BAL.dr)} cm³; pertambahan sebenar ialah ${f(M.SHELL)} cm³.</p>
      <p>Ekonomi membacanya dengan cara yang sama: jika <i>C</i>(<i>x</i>) ialah kos dalam dolar untuk membuat <i>x</i> item, <i>C</i>′(<i>x</i>) dalam dolar per item ialah kira-kira kos satu item lagi.</p>
    `,
    cam: { target: [61.4, 3.0, 0], az: -6, el: 7, dist: 29 }, lit: 'volTangent', look: {}, scene: 'balloon',
    fig: "Isi padu dan jejari sebiji belon",
  },
  {
    kicker: '4.5', title: "Kadar daripada jadual", sub: "menganggar terbitan daripada data",
    body: `      <p class="lede">Apabila suatu kuantiti diketahui hanya pada beberapa masa, anggarkan terbitannya dengan hasil bahagi beza pada sela terdekat yang mengandungi titik itu.</p>
      <table class="data">
        <tr><th><i>t</i> (jam)</th>${TAB.t.map(t => `<td>${t}</td>`).join('')}</tr>
        <tr><th><i>W</i>(<i>t</i>) (gelen)</th>${TAB.W.map(w => `<td>${w}</td>`).join('')}</tr>
      </table>
      <p>Untuk menganggarkan <i>W</i> ′(${TAB.at}), gunakan <i>t</i> = 5 dan <i>t</i> = 9, yang mengapit titik itu:</p>
      <div class="eq">${tex(String.raw`W'(${TAB.at}) \approx \frac{W(9) - W(5)}{9 - 5} = \frac{31}{4}`)}</div>
      <p>iaitu, ${f(M.TAB_EST)} gelen/j.</p>
      <p><b>Maksudnya:</b> pada <i>t</i> = ${TAB.at} jam, jumlah air bertambah kira-kira ${f(M.TAB_EST)} gelen sejam. Kecerunan sekan ialah kadar <b>purata</b> pada [5, 9], pengganti terbaik kita bagi kadar seketika.</p>
      <p>Sepanjang 12 jam, kadar purata ialah (248 − 120)/12 = ${f(M.TAB_AVG)} gelen/j. Kecerunan menurun sela demi sela (20, 15, 7.75, 4), jadi tangki itu terisi semakin perlahan.</p>`,
    cam: { target: [90.3, 3.1, 0], az: -6, el: 6, dist: 30 }, lit: 'secant', look: {}, scene: 'table',
    fig: "Sekan melalui data",
  },
  {
    kicker: '4.6', title: "Kadar bersandar", sub: "kuantiti yang berubah bersama",
    body: `      <p class="lede">Apabila dua kuantiti dikaitkan oleh satu persamaan dan kedua-duanya berubah mengikut masa, membezakan persamaan itu terhadap <i>t</i> mengaitkan kadar kedua-duanya.</p>
      <p>Seketul batu jatuh ke dalam kolam dan jejari riak membesar pada ${M.POND.drdt} m/s. Luas di dalamnya ialah <i>A</i> = π<i>r</i>². <i>A</i> dan <i>r</i> ialah fungsi <i>t</i>, jadi petua rantai memberikan</p>
      <div class="eq">${tex(String.raw`\frac{dA}{dt} = 2\pi r\,\frac{dr}{dt}`)}</div>
      <p>Apabila <i>r</i> = ${M.POND.at} m, ${tex.inline(String.raw`\frac{dA}{dt} = 2\pi(${M.POND.at})(${M.POND.drdt}) = 4\pi \approx ${f(M.DA_AT)}\ \text{m}^2/\text{s}`)}.</p>
      <p>Jejari membesar dengan stabil, tetapi luas membesar semakin laju: setiap saat ia menokok satu jalur sepanjang lilitan, 2π<i>r</i> (cincin merah tua).</p>
      <p>Gantikan <i>r</i> = ${M.POND.at} hanya <b>selepas</b> membezakan. Jika dimasukkan dahulu, <i>A</i> = 16π ialah pemalar, yang terbitannya 0.</p>`,
    cam: { target: [120.3, 0, 0.4], az: 0, el: 42, dist: 31 }, lit: 'ripple', look: {}, scene: 'pond',
    fig: "Riak yang merebak",
  },
  {
    kicker: '4.7', title: "Tangga yang menggelongsor", sub: "menyelesaikan masalah kadar bersandar",
    body: `      <p class="lede">Kaedahnya: lukis, namakan kuantiti yang berubah, tulis persamaan yang mengaitkannya, bezakan terhadap <i>t</i>, dan barulah gantikan nilai pada saat itu.</p>
      <p>Sebuah tangga ${M.LAD.L} m bersandar pada dinding. Kakinya ditarik keluar pada ${M.LAD.dxdt} m/s. Seberapa laju bahagian atas tergelincir ke bawah apabila kaki berada ${M.LAD.at} m dari dinding?</p>
      <div class="eq">${tex(String.raw`x^2 + y^2 = 25`)}</div>
      <div class="eq">${tex(String.raw`2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0`)}</div>
      <p>jadi d<i>y</i>/d<i>t</i> = −(<i>x</i>/<i>y</i>)(d<i>x</i>/d<i>t</i>). Pada <i>x</i> = ${M.LAD.at}, <i>y</i> = √(25 − 9) = ${f(M.LAD_Y, 0)}:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dt} = -\frac{3}{4}(${M.LAD.dxdt}) = ${f(M.LAD_DY, 1)}\ \text{m/s}`)}</div>
      <p>Bahagian atas tergelincir ke bawah pada ${f(-M.LAD_DY, 1)} m/s; tanda tolak bermaksud “ke bawah”. Kaki bergerak dengan stabil, namun bahagian atas semakin laju ketika jatuh, kerana <i>x</i>/<i>y</i> bertambah: pada <i>x</i> = ${M.LAD.x1} ia sudah ${f(-M.ladDY(M.LAD.x1))} m/s.</p>`,
    cam: { target: [150.2, 2.7, 0], az: 28, el: 12, dist: 25 }, lit: 'topRate', look: {}, scene: 'ladder',
    fig: "Tangga menggelongsor turun dinding",
  },
  {
    kicker: '4.8', title: "Kon yang diisi", sub: "menghapuskan pemboleh ubah tambahan",
    body: `      <p class="lede">Apabila persamaan mempunyai satu pemboleh ubah terlebih, cari hubungan lain (selalunya segi tiga serupa) dan gunakannya untuk menyingkirkan pemboleh ubah yang kadarnya tidak anda ketahui.</p>
      <p>Sebuah kon terbalik berjejari ${M.CONE.R} m dan dalam ${M.CONE.H} m diisi pada ${M.CONE.q} m³/min. Seberapa laju paras naik apabila air sedalam ${M.CONE.at} m?</p>
      <p>Air juga berbentuk kon: ${tex.inline(String.raw`V = \tfrac13\pi r^2h`)}. Melalui segi tiga serupa <i>r</i>/<i>h</i> = 2/4, jadi <i>r</i> = <i>h</i>/2 dan</p>
      <div class="eq">${tex(String.raw`V = \frac{\pi h^3}{12} \;\Rightarrow\; \frac{dV}{dt} = \frac{\pi h^2}{4}\frac{dh}{dt}`)}</div>
      <p>Pada <i>h</i> = ${M.CONE.at}: ${tex.inline(String.raw`${M.CONE.q} = \frac{9\pi}{4}\frac{dh}{dt}`)}, jadi</p>
      <div class="eq">${tex(String.raw`\frac{dh}{dt} = \frac{6}{9\pi} \approx ${f(M.CONE_DH, 3)}\ \text{m/min}`)}</div>
      <p>π<i>h</i>²/4 ialah luas permukaan air, π<i>r</i>². Aliran masuk yang sama merebak pada permukaan yang semakin luas, jadi paras naik semakin perlahan.</p>`,
    cam: { target: [180, 3.0, 0], az: 14, el: 12, dist: 23 }, lit: 'rise', look: {}, scene: 'cone',
    fig: "Kon songsang sedang diisi",
  },
  {
    kicker: '4.9', title: "Bayang yang memanjang", sub: "segi tiga serupa sekali lagi",
    body: `      <p class="lede">Cahaya bergerak dalam garis lurus, jadi lampu, seseorang dan hujung bayangnya membentuk segi tiga serupa.</p>
      <p>Seorang setinggi ${M.SHA.tall} m berjalan menjauhi lampu jalan setinggi ${M.SHA.lamp} m pada ${M.SHA.v} m/s. Biar <i>x</i> jaraknya dari tiang dan <i>s</i> panjang bayangnya. Segi tiga besar (lampu) dan segi tiga kecil (orang) berkongsi sudut pada hujung bayang:</p>
      <div class="eq">${tex(String.raw`\frac{s}{1.8} = \frac{x+s}{6}`)}</div>
      <p>jadi 6<i>s</i> = 1.8<i>x</i> + 1.8<i>s</i>, 4.2<i>s</i> = 1.8<i>x</i> dan <i>s</i> = (3/7)<i>x</i>. Bezakan:</p>
      <div class="eq">${tex(String.raw`\frac{ds}{dt} = \tfrac37\frac{dx}{dt} = \tfrac37(${M.SHA.v}) \approx ${f(M.SHA_DS, 3)}\ \text{m/s}`)}</div>
      <p>Bayang memanjang pada ${f(M.SHA_DS, 3)} m/s, di mana-mana pun pejalan itu berada: kadar tidak bergantung pada <i>x</i>. Hujung bayang bergerak pada ${tex.inline(String.raw`\frac{d(x+s)}{dt} = \tfrac{10}{7}(${M.SHA.v}) \approx ${f(M.SHA_TIP, 3)}`)} m/s, lebih laju daripada pejalan itu. Baca soalan dengan teliti: “panjang bayang” dan “hujung bayang” ialah kadar yang berbeza.</p>`,
    cam: { target: [208.6, 2.8, 0], az: 12, el: 9, dist: 31 }, lit: 'shadowLen', look: {}, scene: 'shadow',
    fig: "Berjalan menjauhi lampu",
  },
  {
    kicker: '4.10', title: "Kelinearan setempat", sub: "garis tangen sebagai anggaran",
    body: `      <p class="lede">Zum cukup dekat pada fungsi terbezakan dan grafnya kelihatan lurus: ia hampir sama dengan garis tangennya.</p>
      <p>Jadi berhampiran <i>x</i> = <i>a</i>, garis tangen, atau <b>pelinearan</b>, menganggarkan fungsi itu:</p>
      <div class="eq">${tex(String.raw`L(x) = f(a) + f'(a)(x - a)`)}</div>
      <p>Bagi ${tex.inline(String.raw`f(x) = \sqrt{x}`)} pada <i>a</i> = 4: <i>f</i>(4) = 2 dan ${tex.inline(String.raw`f'(x) = \frac{1}{2\sqrt x}`)}, jadi <i>f</i> ′(4) = 1/4 dan</p>
      <div class="eq">${tex(String.raw`\sqrt{${M.LIN.x}} \approx L(${M.LIN.x}) = 2 + \tfrac14(0.2) = ${f(M.LIN_EST)}`)}</div>
      <p>Nilai sebenar ialah ${f(M.LIN_TRUE, 5)}: terpesong sebanyak ${f(M.LIN_EST - M.LIN_TRUE, 5)}. Rajah membesarkan tetingkap sekitar (4, 2) seratus kali ganda; lengkung meluruskan diri ke atas garis merah. Jauh dari <i>a</i>, anggaran menjadi lebih buruk, jadi gunakan titik yang anda tahu dan dekat dengan titik yang dikehendaki.</p>`,
    cam: { target: [240, 3.8, 0], az: -5, el: 4, dist: 25 }, lit: 'zoom', look: {}, scene: 'lin',
    fig: "Mengezum pada √x",
  },
  {
    kicker: '4.11', title: "Terlebih atau terkurang?", sub: "kecekungan menentukan",
    body: `      <p class="lede">Sama ada anggaran garis tangen terlalu besar atau terlalu kecil bergantung pada sebelah mana lengkung garis tangen itu berada, dan itulah kecekungan.</p>
      <p>Jika <i>f</i> ″ &lt; 0 berhampiran <i>a</i> (cekung ke bawah), lengkung melentur di bawah tangennya: <i>L</i>(<i>x</i>) ialah <b>anggaran lebih</b>. Jika <i>f</i> ″ &gt; 0 (cekung ke atas), ia melentur di atas: <b>anggaran kurang</b>.</p>
      <p>Bagi √<i>x</i>, ${tex.inline(String.raw`f''(x) = -\tfrac14 x^{-3/2} < 0`)}, jadi ${tex.inline(String.raw`\sqrt{${M.LIN.x}} \approx ${f(M.LIN_EST)}`)} ialah anggaran lebih (sela merah).</p>
      <p>Bagi e<sup><i>x</i></sup> pada 0, garis tangennya ialah <i>L</i>(<i>x</i>) = 1 + <i>x</i>, dan ${tex.inline(String.raw`(e^x)'' = e^x > 0`)}, jadi</p>
      <div class="eq">${tex(String.raw`e^{${M.EX_AT}} \approx 1 + (${M.EX_AT}) = ${f(M.EX_EST, 1)}`)}</div>
      <p>ialah anggaran kurang: nilai sebenar ialah ${f(M.EX_TRUE, 4)} (sela biru). Dalam peperiksaan AP, wajarkan dengan tanda <i>f</i> ″ pada sela antara <i>a</i> dan <i>x</i>.</p>`,
    cam: { target: [272, 3.9, 0], az: -5, el: 4, dist: 25 }, lit: 'gapDown', look: {}, scene: 'over',
    fig: "Tangen di atas, tangen di bawah",
  },
  {
    kicker: '4.12', title: "Petua L’Hôpital", sub: "bentuk 0/0",
    body: `      <p class="lede">Jika <i>f</i>(<i>x</i>) dan <i>g</i>(<i>x</i>) kedua-duanya menghampiri 0 (atau kedua-duanya menghampiri ±∞) apabila <i>x</i> → <i>a</i>, maka had <i>f</i>/<i>g</i> sama dengan had <i>f</i> ′/<i>g</i> ′, jika wujud.</p>
      <div class="eq">${tex(String.raw`\lim_{x\to a}\frac{f(x)}{g(x)} = \lim_{x\to a}\frac{f'(x)}{g'(x)}`)}</div>
      <p>Pada <i>x</i> = 1, ln <i>x</i>/(<i>x</i>² − 1) ialah 0/0. Bezakan pengangka dan penyebut <b>secara berasingan</b> (ini bukan petua hasil bahagi):</p>
      <div class="eq">${tex(String.raw`\lim_{x\to1}\frac{\ln x}{x^2-1} = \lim_{x\to1}\frac{1/x}{2x} = \frac12`)}</div>
      <p>Mengapa ia berkesan: berhampiran <i>a</i> kedua-dua fungsi hampir sama dengan garis tangen masing-masing, <i>f</i> ≈ <i>f</i> ′(<i>a</i>)(<i>x</i> − <i>a</i>) dan <i>g</i> ≈ <i>g</i> ′(<i>a</i>)(<i>x</i> − <i>a</i>), dan (<i>x</i> − <i>a</i>) saling batal. Dalam rajah, kedua-dua ketinggian mengecil kepada 0 manakala nisbahnya menetap pada nisbah kecerunan, 1 kepada 2.</p>
      <p>Semak bentuknya dahulu: jika bukan 0/0 atau ∞/∞, petua ini tidak terpakai.</p>`,
    cam: { target: [303.6, 3.3, 0], az: -6, el: 4, dist: 25 }, lit: 'heights', look: {}, scene: 'lh',
    fig: "Dua fungsi yang lenyap bersama",
  },
  {
    kicker: '4.13', title: "L’Hôpital pada infiniti", sub: "bentuk ∞/∞, digunakan dua kali",
    body: `      <p class="lede">Petua ini berfungsi sama untuk ∞/∞, dan boleh digunakan lagi selagi hasilnya masih tak tentu.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lim_{x\to\infty}\frac{x^2}{e^x} &= \lim_{x\to\infty}\frac{2x}{e^x} \\ &= \lim_{x\to\infty}\frac{2}{e^x} = 0\end{aligned}`)}</div>
      <p>Kedua-dua langkah bermula daripada ∞/∞. Setiap langkah mengubah fungsi tetapi tidak had: ketiga-tiga lengkung berbeza, namun semuanya jatuh ke 0 bersama.</p>
      <table class="data">
        <tr><th><i>x</i></th><th><i>x</i>²/e<sup><i>x</i></sup></th><th>2<i>x</i>/e<sup><i>x</i></sup></th><th>2/e<sup><i>x</i></sup></th></tr>
        ${[5, 10].map(x => `<tr><td>${x}</td><td>${M.r0(x).toPrecision(3)}</td><td>${M.r1(x).toPrecision(3)}</td><td>${M.r2(x).toPrecision(3)}</td></tr>`).join('')}
      </table>
      <p>Berhenti apabila bentuknya tidak lagi tak tentu: 2/e<sup><i>x</i></sup> ialah 2/∞, jelas 0. Apabila diulang, langkah yang sama menunjukkan e<sup><i>x</i></sup> mengatasi setiap kuasa <i>x</i>.</p>`,
    cam: { target: [334, 3.2, 0], az: -6, el: 4, dist: 23 }, lit: 'ratio0', look: {}, scene: 'inf',
    fig: "Tiga nisbah, satu had",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  // 4.1
  tempGraph: { text: "Suhu kopi, T(t) = 20 + 70e^(−0.08t). Ia jatuh cepat pada mulanya, kemudian mendatar menghampiri 20 °C suhu bilik.", facts: s => [['t', `${r(s.coffee.t, 1)} min`], ['T(t)', `${r(M.temp(s.coffee.t))} °C`]] },
  tangent: { text: "Kecerunan garis tangen ialah kadar perubahan seketika, T′(t). Unitnya ialah unit naik graf ke atas unit larian graf: °C seminit.", facts: s => [['T′(t)', `${r(M.dtemp(s.coffee.t))} °C/min`], ['T″(t)', `${r(M.d2temp(s.coffee.t), 3)} °C/min²`], ['meaning', M.dtemp(s.coffee.t) < 0 ? 'cooling' : 'warming']] },
  cup: { text: "Termometer dilukis mengikut skala tinggi graf: turus merahnya sama aras dengan titik yang bergerak.", facts: s => [['temperature', `${r(M.temp(s.coffee.t), 1)} °C`], ['room', `${M.COFFEE.room} °C`]] },
  // 4.2–4.3
  xGraph: { text: "Kedudukan melawan masa. Kecerunannya ialah halaju: apabila tangen mendatar (t = 1 dan t = 3), zarah berhenti seketika.", facts: s => [['x(t)', `${r(M.px(s.part.t))} m`], ["kecerunan = v", `${r(M.pv(s.part.t))} m/s`]] },
  vGraph: { text: "Halaju melawan masa. Tandanya ialah arah; kecerunannya ialah pecutan; jaraknya dari paksi ialah laju.", facts: s => [['v(t)', `${r(M.pv(s.part.t))} m/s`], ['speed', `${r(Math.abs(M.pv(s.part.t)))} m/s`], ["kecerunan = a", `${r(M.pa(s.part.t))} m/s²`]] },
  aGraph: { text: "Pecutan melawan masa: a = 6t − 12, sifar pada t = 2. Bandingkan tandanya dengan tanda halaju untuk membezakan memecut daripada memperlahan.", facts: s => [['a(t)', `${r(M.pa(s.part.t))} m/s²`], ['v·a', M.speedingUp(s.part.t) ? "> 0: memecut" : "< 0: memperlahan"]] },
  line: { text: "Garis nombor tempat zarah bergerak. Jejaknya dibahagi kepada lorong, satu bagi setiap bahagian perjalanan: ke kanan sehingga t = 1, ke kiri sehingga t = 3, kemudian ke kanan semula.", facts: s => [['position', `${r(M.px(s.part.t))} m`], ["jarak setakat ini", `${r(M.pdist(s.part.t))} m`]] },
  particle: { text: "Anak panah hitam ialah halaju, yang merah ialah pecutan. Apabila kedua-duanya menuju arah yang sama, zarah memecut.", facts: s => [['t', `${r(s.part.t)} s`], ['v', `${r(M.pv(s.part.t))} m/s`], ['a', `${r(M.pa(s.part.t))} m/s²`]] },
  // 4.4
  volGraph: { text: "Isi padu melawan jejari, V = (4/3)πr³. Tiada paksi yang mewakili masa: kecerunan ialah kadar isi padu bagi setiap unit jejari.", facts: s => [['r', `${r(M.balR(s.balloon.t))} cm`], ['V', `${r(M.bvol(M.balR(s.balloon.t)), 1)} cm³`]] },
  volTangent: { text: "Kecerunan dV/dr = 4πr², iaitu luas permukaan. Ia membesar dengan r: setiap sentimeter jejari tambahan menambah lebih isi padu daripada yang sebelumnya.", facts: s => [['dV/dr', `${r(M.bdvol(M.balR(s.balloon.t)), 1)} cm³/cm`]] },
  balloon: { text: "Sebuah sfera berjejari r, sedang membesar.", facts: s => [['r', `${r(M.balR(s.balloon.t))} cm`], ['V', `${r(M.bvol(M.balR(s.balloon.t)), 1)} cm³`]] },
  shell: { text: `Satu petala setebal ${M.BAL.dr} cm. Isi padunya lebih kurang luas permukaan darab ketebalan: ΔV ≈ 4πr²·Δr.`, facts: s => { const q = M.balR(s.balloon.t); return [['estimate', `${r(M.bdvol(q) * M.BAL.dr, 1)} cm³`], ['exact', `${r(M.bvol(q + M.BAL.dr) - M.bvol(q), 1)} cm³`]]; } },
  // 4.5
  data: { text: "Lima bacaan W(t). Antara bacaan kita tidak tahu apa-apa dengan pasti; segmen kelabu hanya menyambung titik-titik itu.", facts: () => M.TAB.t.map((t, i) => [`W(${t})`, `${M.TAB.W[i]} gal`]) },
  secant: { text: "Sekan melalui dua bacaan bersebelahan. Kecerunannya, ΔW/Δt, ialah kadar purata pada sela itu dan menganggarkan W′ di dalamnya.", facts: s => { let i = 0; while (i < 3 && s.table.t > M.TAB.t[i + 1]) i++; return [['interval', `[${M.TAB.t[i]}, ${M.TAB.t[i + 1]}] j`], ['slope', `${r(M.tabSlope(i))} gal/h`]]; } },
  waterTank: { text: "Tangki tempat bacaan itu diambil, terisi semakin perlahan apabila masa berlalu.", facts: s => [['t', `${r(s.table.t, 1)} h`], ["W (bersambung)", `${r(M.tabW(s.table.t), 0)} gal`]] },
  // 4.6
  pond: { text: "Air tenang. Batu itu baru sahaja jatuh di tengah.", facts: () => [['dr/dt', `${M.POND.drdt} m/s`]] },
  ripple: { text: "Riak dan luas di dalamnya. Cincin gelap ialah luas yang ditokok dalam suku saat berikutnya: lebih kurang lilitan darab pertambahan jejari.", facts: s => { const q = M.pondR(s.pond.t); return [['r', `${r(q)} m`], ['A', `${r(M.pondA(q))} m²`], ["dA/dt = 2πr·dr/dt", `${r(M.pondDA(q))} m²/s`]]; } },
  radius: { text: "Jejari membesar pada 0.5 m/s yang malar. Kadarnya diberi; kadar luas ialah yang kita cari.", facts: s => [['r', `${r(M.pondR(s.pond.t))} m`], ['dr/dt', `${M.POND.drdt} m/s`]] },
  // 4.7
  wall: { text: "Dinding bertemu lantai pada sudut tegak, jadi x² + y² = 5² pada setiap ketika.", facts: () => [['ladder', `${M.LAD.L} m`]] },
  ladder: { text: "Kedua-dua hujung bergerak; panjang tangga tidak. Panjang tetap itulah yang menghubungkan dx/dt dengan dy/dt.", facts: s => { const x = M.ladX(s.ladder.t); return [['x', `${r(x)} m`], ['y', `${r(M.ladY(x))} m`], ["x² + y²", `${r(x * x + M.ladY(x) ** 2)} m²`]]; } },
  footRate: { text: "Kaki tangga ditarik keluar pada kadar malar.", facts: () => [['dx/dt', `+${r(M.LAD.dxdt)} m/s`]] },
  topRate: { text: "Halaju bahagian atas, dy/dt = −(x/y)·dx/dt. Apabila tangga menjadi mendatar, x/y bertambah dan bahagian atas jatuh lebih laju.", facts: s => { const x = M.ladX(s.ladder.t); return [['x/y', `${r(x / M.ladY(x))}`], ['dy/dt', `${r(M.ladDY(x))} m/s`], ['dθ/dt', `${r(M.ladDTH(x), 3)} rad/s`]]; } },
  // 4.8
  tank: { text: `Sebuah kon songsang, ${M.CONE.R} m merentasi bahagian atas (jejari) dan ${M.CONE.H} m dalam. Setiap kepingan mengufuk ialah bulatan yang jejarinya separuh daripada tingginya di atas hujung kon.`, facts: () => [["isi padu apabila penuh", `${r(M.coneV(M.CONE.H))} m³`]] },
  water: { text: "Air membentuk kon yang serupa dengan tangki: r = h/2, jadi V = πh³/12 bergantung pada h sahaja.", facts: s => { const h = M.coneHt(s.cone.t); return [['h', `${r(h)} m`], ['r', `${r(h / 2)} m`], ['V', `${r(M.coneV(h))} m³`]]; } },
  rise: { text: "Kadar paras air, dh/dt = 1.5 / (πr²): aliran masuk dibahagi dengan luas permukaan.", facts: s => { const h = M.coneHt(s.cone.t); return [["luas permukaan", `${r(Math.PI * (h / 2) ** 2)} m²`], ['dh/dt', `${r(M.coneDH(h), 3)} m/min`]]; } },
  // 4.9
  lamp: { text: "Lampu, setinggi 6 m. Sinar merah daripadanya menyentuh kepala pejalan kaki dan sampai di hujung bayang.", facts: () => [['height', `${M.SHA.lamp} m`]] },
  person: { text: "Pejalan kaki, bergerak menjauhi tiang dengan laju tetap.", facts: s => [['x', `${r(M.shaX(s.shadow.t))} m`], ['dx/dt', `${r(M.SHA.v, 1)} m/s`]] },
  shadowLen: { text: "Bayang, s = (3/7)x. Panjangnya bertambah pada (3/7)(1.2) m/s, iaitu malar; hujungnya bergerak pada (10/7)(1.2) m/s.", facts: s => { const x = M.shaX(s.shadow.t); return [['s', `${r(M.shaS(x))} m`], ['ds/dt', `${r(M.SHA_DS, 3)} m/s`], ["laju hujung", `${r(M.SHA_TIP, 3)} m/s`]]; } },
  // 4.10
  overview: { text: "Seluruh graf √x. Bingkai merah ialah tetingkap yang dibesarkan di sebelah kanan, menghampiri (4, 2).", facts: s => { const k = M.zoomK(s.lin.t); return [['window', `${r(4 - 2 * k)} ≤ x ≤ ${r(4 + 2 * k)}`]]; } },
  zoom: { text: "Tetingkap di sekitar (4, 2), dibesarkan supaya sentiasa memenuhi petak yang sama. Apabila mengecil, lengkung tidak dapat dibezakan daripada garis tangennya.", facts: s => { const k = M.zoomK(s.lin.t); return [['magnification', `×${Math.round(M.ZOOM0 / k)}`], ["√x di tepi tetingkap", `${r(M.sq(4 + 2 * k), 4)}`], ["L(x) di situ", `${r(M.sqL(4 + 2 * k), 4)}`]]; } },
  tangentLine: { text: "Garis tangen pada x = 4, L(x) = 2 + (x − 4)/4.", facts: () => [['L(4.2)', r(M.LIN_EST, 4)], ['√4.2', r(M.LIN_TRUE, 4)]] },
  // 4.11
  concDown: { text: "√x cekung ke bawah: f″(x) = −x^(−3/2)/4 < 0. Ia melengkung menjauhi garis tangen di bawahnya.", facts: s => [['x', r(M.ovrX(s.over.t))], ['f″(x)', r(-0.25 * M.ovrX(s.over.t) ** -1.5, 4)]] },
  concUp: { text: "eˣ cekung ke atas: terbitan keduanya ialah eˣ > 0. Ia melengkung menjauhi garis tangen di atasnya.", facts: s => [['x', r(M.ovrU(s.over.t))], ['f″(x)', r(Math.exp(M.ovrU(s.over.t)), 4)]] },
  gapDown: { text: "Ralat L(x) − √x, positif: anggaran garis tangen terlalu besar.", facts: s => { const x = M.ovrX(s.over.t); return [['L(x)', r(M.sqL(x), 4)], ['√x', r(M.sq(x), 4)], ["L − f", r(M.sqL(x) - M.sq(x), 4)]]; } },
  gapUp: { text: "Ralat L(x) − eˣ, negatif: anggaran garis tangen terlalu kecil.", facts: s => { const u = M.ovrU(s.over.t); return [['L(x)', r(M.exL(u), 4)], ['eˣ', r(Math.exp(u), 4)], ["L − f", r(M.exL(u) - Math.exp(u), 4)]]; } },
  // 4.12
  numer: { text: "Yang atas, ln x. Ia melalui (1, 0) dengan kecerunan 1.", facts: s => [['f(x)', r(M.lhF(M.lhX(s.lh.t)), 4)], ["f′(x) = 1/x", r(M.lhDF(M.lhX(s.lh.t)), 4)]] },
  denom: { text: "Yang bawah, x² − 1. Ia melalui (1, 0) dengan kecerunan 2.", facts: s => [['g(x)', r(M.lhG(M.lhX(s.lh.t)), 4)], ["g′(x) = 2x", r(M.lhDG(M.lhX(s.lh.t)), 4)]] },
  tangents: { text: "Dua garis tangen pada x = 1, y = x − 1 dan y = 2(x − 1). Berhampiran 1 lengkung menghampiri garis itu, jadi f/g ≈ (x − 1)/(2(x − 1)) = 1/2.", facts: () => [['f′(1)/g′(1)', '1/2']] },
  heights: { text: "f(x) dan g(x) pada x yang bergerak, dilukis sebagai ketinggian. Kedua-duanya menuju 0, tetapi satu kekal kira-kira separuh daripada yang lain.", facts: s => { const x = M.lhX(s.lh.t); return [['x', r(x, 4)], ['f/g', r(M.lhF(x) / M.lhG(x), 4)], ['f′/g′', r(M.lhDF(x) / M.lhDG(x), 4)]]; } },
  // 4.13
  ratio0: { text: "x²/eˣ: pengangka dan penyebut bertambah tanpa batas, bentuk ∞/∞.", facts: s => { const x = M.infX(s.inf.t); return [['x', r(x)], ['x²/eˣ', M.r0(x).toPrecision(3)]]; } },
  ratio1: { text: "Selepas satu langkah, 2x/eˣ. Masih ∞/∞, jadi gunakan petua itu sekali lagi.", facts: s => { const x = M.infX(s.inf.t); return [['x', r(x)], ['2x/eˣ', M.r1(x).toPrecision(3)]]; } },
  ratio2: { text: "Selepas dua langkah, 2/eˣ: pengangka malar, penyebut bertambah tanpa batas, jadi hadnya ialah 0.", facts: s => { const x = M.infX(s.inf.t); return [['x', r(x)], ['2/eˣ', M.r2(x).toPrecision(3)]]; } },
};
