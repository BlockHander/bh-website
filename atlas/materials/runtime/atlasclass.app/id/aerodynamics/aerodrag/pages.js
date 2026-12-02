// Chapter 3, page by page: drag. Pressure drag and skin friction; the boundary layer; laminar and turbulent friction;
// separation; streamlining; the drag crisis. Every number from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const e = (x, n = 2) => { const p = Math.floor(Math.log10(x)); return `${(x / 10 ** p).toFixed(n)} × 10<sup>${p}</sup>`; };
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const P = M.PLATE;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Gaya hambat", sub: "gaya hambat tekanan dan gesekan kulit",
    body: `
      <p class="lede">Aliran ideal, tanpa viskositas, tidak memberi gaya hambat sama sekali pada suatu benda. Udara nyata sedikit lengket, dan kelengketan itu menimbulkan gaya hambat dengan dua cara.</p>
      <p><b>Gesekan kulit</b>: udara menggosok sepanjang permukaan. <b>Hambatan tekanan</b> (atau hambatan bentuk): aliran terlepas di belakang benda dan meninggalkan jejak dengan tekanan tetap rendah, sehingga dorongan di depan tidak diimbangi oleh dorongan di belakang.</p>
      <p>Pelat persegi 1 m yang sama dalam angin ${P.V} m/s di permukaan laut (<i>q</i> = ${f(P.q, 1)} Pa):</p>
      <table class="data">
        <tr><th></th><th>terutama</th><th>gaya hambat</th></tr>
        <tr><td>tegak lurus</td><td>tekanan, <i>C<sub>D</sub></i> ≈ ${P.CD_NORMAL}</td><td>${f(P.Dn, 1)} N</td></tr>
        <tr><td>sejajar</td><td>gesekan, kedua sisi</td><td>${f(P.Df, 3)} N</td></tr>
      </table>
      <p>Sekitar ${Math.round(P.ratio / 10) * 10} kali lebih kecil saat sejajar. Gaya hambat ditulis seperti gaya angkat, yaitu koefisien kali tekanan dinamik kali luas:</p>
      <div class="eq">${tex(String.raw`D = q_\infty S\, C_D`)}</div>
      <p class="hintline">Panah gaya hambat: 8 cm per newton untuk pelat tegak lurus; untuk pelat sejajar, sepuluh kali lebih panjang agar terlihat sama sekali.</p>`,
    cam: { target: at('kinds', 0.4, 1.5), az: -18, el: 12, dist: 16 }, lit: 'kinds', scene: 'kinds', look: {},
    fig: "Pelat yang sama, tegak lurus dan sejajar angin",
  },
  {
    kicker: '3.1', title: "Lapisan batas", sub: "tempat viskositas bekerja",
    body: `
      <p class="lede">Udara yang menyentuh permukaan melekat padanya: kecepatannya di sana nol (<b>kondisi tanpa selip</b>). Agak jauh dari permukaan, udara bergerak dengan kecepatan aliran bebas penuh. Lapisan tipis di antaranya, tempat kecepatan naik dari nol, adalah <b>lapisan batas</b>, dan hampir semua gesekan terjadi di dalamnya.</p>
      <p>Pada pelat datar, lapisan ini mulai dari nol di tepi depan dan menebal ke arah hilir. Saat laminar, tebalnya (sampai 99% kecepatan aliran bebas) menurut Blasius adalah</p>
      <div class="eq">${tex(String.raw`\delta \approx \frac{5.0\,x}{\sqrt{Re_x}}, \qquad Re_x = \frac{\rho V x}{\mu}`)}</div>
      <p>sehingga tebalnya bertambah sebagai √<i>x</i>. Di sepanjang pelat 1 m pada ${P.V} m/s, tebalnya hanya mencapai ${f(M.deltaLam(1) * 1000, 1)} mm di tepi belakang (<i>Re</i> = ${e(P.Re)}). Gambar menggambarnya 40 kali lebih tebal.</p>
      <p>Di luar lapisan, aliran hampir ideal. Itulah sebabnya teori tak kental pada bab sebelumnya memberi gaya angkat yang benar. Di dalamnya, tegangan geser dinding τ<sub><i>w</i></sub> = μ(∂<i>u</i>/∂<i>y</i>) di dinding adalah gesekan kulit.</p>
      <p class="hintline">Panah biru: kecepatan pada setiap ketinggian. Probe merah bergeser sepanjang pelat dan mengukur δ.</p>`,
    cam: { target: at('layer', 0, 1.0), az: -10, el: 8, dist: 13.5 }, lit: 'layer', scene: 'layer', look: {},
    fig: "Lapisan batas di sepanjang pelat",
  },
  {
    kicker: '3.2', title: "Laminar dan turbulen", sub: "lapisan halus, lalu pusaran",
    body: `
      <p class="lede">Dekat tepi depan, lapisan batas bersifat <b>laminar</b>: lembaran udara yang halus saling meluncur. Lebih jauh ke belakang, gangguan kecil membesar dan lapisan menjadi <b>turbulen</b>, penuh pusaran. Pada pelat mulus, perubahan ini, yaitu <b>transisi</b>, terjadi sekitar <i>Re<sub>x</sub></i> = ${e(M.RE_CRIT, 0)}; kekasaran atau aliran yang terganggu membuatnya terjadi lebih awal.</p>
      <p>Lapisan turbulen lebih tebal, dan pusarannya membawa udara cepat turun ke dinding, sehingga profilnya lebih penuh di sana dan gesekannya lebih besar. Koefisien gesekan pada seluruh pelat sepanjang <i>L</i>:</p>
      <div class="eq">${tex(String.raw`C_f = \frac{1.328}{\sqrt{Re_L}}\ \ \text{laminar}, \qquad C_f \approx \frac{0.074}{Re_L^{1/5}}\ \ \text{turbulent}`)}</div>
      <p>Pada <i>Re<sub>L</sub></i> = 10⁶: ${f(M.cfLam(1e6) * 1000, 2)} × 10⁻³ untuk laminar dan ${f(M.cfTurb(1e6) * 1000, 2)} × 10⁻³ untuk turbulen, yaitu ${f(M.cfTurb(1e6) / M.cfLam(1e6), 1)} kali lipat. Pelat mulus yang nyata laminar sampai titik transisi dan turbulen setelahnya (titik merah).</p>`,
    cam: { target: at('cf', 0.8, 2.0), az: -6, el: 5, dist: 21 }, lit: 'cf', scene: 'cf', look: {},
    fig: "Gesekan terhadap bilangan Reynolds",
  },
  {
    kicker: '3.3', title: "Pemisahan aliran", sub: "saat aliran terlepas",
    body: `
      <p class="lede">Di belakang suatu benda, tekanan naik lagi: <b>gradien tekanan merugikan</b>. Aliran bebas punya momentum untuk menaikinya; udara lambat di dasar lapisan batas tidak. Udara itu berhenti, berbalik arah, dan aliran <b>terpisah</b> dari permukaan, meninggalkan jejak yang lebar dan bergolak.</p>
      <p>Dalam aliran ideal (kiri), tekanan di sekitar silinder adalah <i>C<sub>p</sub></i> = 1 − 4 sin²θ, sama di depan dan di belakang, sehingga dorongannya saling meniadakan: <i>c<sub>d</sub></i> = 0.</p>
      <p>Dalam aliran nyata pada bilangan Reynolds biasa (kanan), lapisan terpisah di dekat θ = ${f(M.CYL.sep / Math.PI * 180, 0)}° dan seluruh bagian belakang berada di dalam jejak pada <i>C<sub>p</sub></i> ≈ ${f(M.CYL.cpBase, 1)}. Bagian depan tetap mendorong dan bagian belakang kini menarik. Dengan mengintegralkan tekanan sederhana ini diperoleh <i>c<sub>d</sub></i> = ${f(M.CD_REAL, 2)}, dekat dengan ≈ ${M.CD_CYL_MEASURED} yang terukur untuk silinder panjang:</p>
      <div class="eq">${tex(String.raw`c_d = \tfrac12 \oint C_p \cos\theta\, d\theta`)}</div>
      <p>Pemisahan aliran juga yang membuat sayap stall: melewati sudut stall, lapisan batas meninggalkan permukaan atas.</p>`,
    cam: { target: at('separation', 0.6, 1.8), az: -4, el: 8, dist: 21 }, lit: 'separation', scene: 'separation', look: {},
    fig: "Aliran ideal dan aliran terpisah di sekitar silinder",
  },
  {
    kicker: '3.4', title: "Bentuk streamline", sub: "biarkan tekanan pulih",
    body: `
      <p class="lede">Obat untuk hambatan tekanan adalah ekor yang panjang dan meruncing perlahan. Tekanan lalu bisa naik cukup lambat sehingga lapisan batas tetap menempel hampir sampai ujung, dan bagian belakang terdorong maju hampir sekuat bagian depan terdorong ke belakang.</p>
      <p>Imbalannya adalah permukaan yang lebih luas, jadi gesekan lebih besar; tetapi gesekan jauh lebih kecil. Penyangga yang sangat streamline akhirnya punya gaya hambat setara kawat bulat yang tebalnya kira-kira sepersepuluh darinya. Itu sebabnya penyangga dan kawat pada pesawat awal diberi selubung aerodinamis, dan itu pula sebabnya airfoil berbentuk seperti itu.</p>
      <p>Untuk penampang sayap, kedua jenis hambatan dijumlahkan sebagai <b>hambatan profil</b>, <i>c<sub>d</sub></i>: gesekan ditambah hambatan tekanan akibat pemisahan aliran. Gaya angkat menimbulkan satu jenis lagi pada sayap nyata yang berhingga (Bab 4).</p>`,
    cam: { target: at('streamline', 0.4, 1.6), az: -6, el: 8, dist: 16 }, lit: 'streamline', scene: 'streamline', look: {},
    fig: "Penyangga dan kawat, dengan gaya hambat yang hampir sama",
  },
  {
    kicker: '3.5', title: "Krisis hambatan", sub: "mengapa bola golf berlekuk",
    body: `
      <p class="lede">Koefisien hambatan bola mulus berada di dekat ${f(M.cdSmooth(1e5), 2)} pada rentang bilangan Reynolds yang lebar, lalu, pada sekitar <i>Re</i> = 3 × 10⁵, turun menjadi kira-kira seperempatnya. Inilah <b>krisis hambatan</b>.</p>
      <p>Di bawahnya, lapisan batas laminar terpisah lebih awal, sebelum bagian terlebar bola, sehingga meninggalkan jejak yang lebar. Di atasnya, lapisan menjadi turbulen lebih dulu. Pusaran lapisan turbulen terus memberi momentum ke dinding, sehingga lapisan menempel di permukaan jauh melewati bagian terlebar; jejak menyempit dan hambatan tekanan turun, meskipun gesekan naik.</p>
      <p>Lekukan memicu lapisan menjadi turbulen lebih awal. Bola golf (${f(M.GOLF.d * 1000, 1)} mm) yang dipukul pada ${M.GOLF.V} m/s memiliki <i>Re</i> = ${e(M.GOLF.Re)}, di bawah krisis bola mulus tetapi di atas krisis bola berlekuk, sehingga lekukannya kira-kira membuat gaya hambatnya separuh dan bola terbang jauh lebih jauh.</p>
      <p class="hintline">Kurva-kurva ini adalah sketsa kecenderungan hasil pengukuran, bukan data. Jejak abu-abu menyempit setelah krisis.</p>`,
    cam: { target: at('crisis', -0.4, 2.0), az: -6, el: 5, dist: 20 }, lit: 'crisis', scene: 'crisis', look: {},
    fig: "Hambatan bola terhadap bilangan Reynolds",
  },
];

export const PLATES = {
  kinds: { text: `Saat tegak lurus, udara menumpuk di depan (tekanan tinggi) dan berputar-putar dalam jejak di belakang (tekanan rendah). Saat sejajar, udara hanya menggosok sepanjang kedua sisi. Pelat sama, angin sama, gaya hambat berbeda ratusan kali.`,
    facts: () => [["q pada 5 m/s", `${f(P.q, 2)} Pa `], ["tegak lurus: C_D q S", `${P.CD_NORMAL} × ${f(P.q, 2)} × 1 = ${f(P.Dn, 1)} N`], ["sejajar: 2 C_f q S", `2 × ${f(M.cfLam(P.Re), 5)} × ${f(P.q, 2)} = ${f(P.Df, 3)} N`], ['Re_L', e(P.Re)]] },
  layer: { text: `Setiap kelompok panah adalah profil kecepatan di satu tempat: nol di dinding, penuh 5 m/s di tepi merah. Lapisan menebal ke arah hilir karena hambatan dinding menyebar keluar ke makin banyak udara.`,
    facts: s => { const x = M.probeX(s.c); return [["probe di x", `${f(x, 2)} m`], ['Re_x', e(M.reOf(M.PLATE.V, x))], ["δ = 5.0x/√Re_x", `${f(M.deltaLam(x) * 1000, 2)} mm`], ["tegangan geser dinding τ_w", `${f(M.tauW(x), 4)} Pa `]]; } },
  cf: { text: `Kurva biru adalah pelat laminar, kurva hitam adalah pelat yang turbulen sejak tepi depan. Pelat mulus yang nyata mulai laminar; setelah transisi, kurvanya berada tepat di bawah kurva turbulen, selisihnya 1700/Re.`,
    facts: s => { const Re = M.cfRe(s.c); return [['Re_L', e(Re)], ["C_f laminar", `${f(M.cfLam(Re) * 1000, 3)} × 10⁻³`], ["C_f turbulen", `${f(M.cfTurb(Re) * 1000, 3)} × 10⁻³`], ["pelat mulus", `${f(M.cfPlate(Re) * 1000, 3)} × 10⁻³`]]; } },
  separation: { text: `Panah menunjukkan C_p di sekitar setiap silinder, merah di tempat terjadi isapan. Di kiri, pola simetris cermin dari depan ke belakang: tidak ada gaya hambat. Di kanan, separuh bagian belakang berada di dalam jejak dengan isapan yang hampir seragam, dan silinder tertarik ke arah hilir.`,
    facts: () => [["c_d ideal", f(Math.abs(M.CD_IDEAL), 3)], ["sudut pemisahan", `${f(M.CYL.sep / Math.PI * 180, 0)}°`], ["tekanan dasar C_p", f(M.CYL.cpBase, 1)], ["c_d sederhana", f(M.CD_REAL, 2)], ["terukur, silinder panjang", `≈ ${M.CD_CYL_MEASURED}`]] },
  streamline: { text: `Udara di penyangga meninggalkan ekornya dengan mulus dan hampir tak terganggu; kawat, walaupun kecil, meninggalkan jejak selebar dirinya sendiri. Panah merah yang sama panjang: gaya hambatnya hampir sama.`,
    facts: () => [['strut', "menempel hampir sampai ekor; terutama gesekan"], ['wire', "terpisah; terutama hambatan tekanan"], ["rasio ketebalan untuk gaya hambat yang sama", `sekitar ${M.STRUT.ratio} : 1`]] },
  crisis: { text: `Panah gaya hambat dan jejak mengikuti kurva bola mulus. Setelah krisis, lapisan turbulen bertahan menempel di belakang bola, jejak mengecil, dan gaya hambat turun sekitar tiga perempat.`,
    facts: s => { const Re = M.crisisRe(s.c); return [["Re ", e(Re)], ["C_D mulus (sketsa)", f(M.cdSmooth(Re), 2)], ["C_D berlekuk (sketsa)", f(M.cdDimpled(Re), 2)], ["Re pukulan golf", e(M.GOLF.Re)]]; } },
};
