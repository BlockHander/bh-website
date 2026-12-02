// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sgn = x => x > 0 ? `+${x}` : x < 0 ? `−${-x}` : '0';
const L = k => M.LATTICE.find(x => x.f === k);
const NaF = L('NaF'), MgO = L('MgO'), RATIO = M.coulomb(MgO) / M.coulomb(NaF);
const sub = s => s.replace(/(\d+)/g, '<sub>$1</sub>');

export const PAGES = [
  {
    kicker: "Bab 2", title: "Struktur dan sifat sebatian", sub: "ikatan dan bentuk yang dihasilkannya",
    body: `
      <p class="lede">Atom berikat kerana elektron yang ditarik oleh dua nukleus serentak mempunyai tenaga lebih rendah daripada elektron yang dipegang oleh satu nukleus. Cara elektron berada menentukan selebihnya: jenis ikatan, bentuk molekul, dan kelakuan bahan.</p>
      <p>Elektron boleh dikongsi sama rata, dikongsi tidak sama rata, diserahkan daripada satu atom kepada atom lain, atau dikumpulkan dalam seketul logam. Itulah ikatan kovalen, kovalen berkutub, ion dan logam.</p>
      <p>Dalam molekul, pasangan elektron di sekeliling setiap atom saling menolak sejauh mungkin. Itulah yang menentukan bentuk. Rajah ini menjalankan satu atom pusat melalui ${M.SHAPES.length} molekul: apabila ikatan dan pasangan elektron tunggal (merah) ditambah atau ditukar, bentuknya berubah.</p>
      <p>Bab ini merangkumi jenis ikatan, lengkung tenaga yang memberikan panjang kepada ikatan, pepejal ion dan logam, rajah Lewis, resonans dan cas formal, serta bentuk, kekutuban dan penghibridan yang terhasil daripadanya.</p>`,
    cam: { target: [ST.vsepr, -0.6, 0], az: 18, el: 14, dist: 15 }, lit: 'lone', look: {}, scene: 'vsepr',
    fig: "Domain elektron dan bentuk molekul",
  },
  {
    kicker: '2.1', title: "Jenis ikatan kimia", sub: "dikongsi, ditarik ke sisi, diserahkan",
    body: `
      <p class="lede">Ikatan ialah dua nukleus yang menarik elektron yang sama. Jenis ikatan yang terbentuk bergantung pada kekuatan tarikan setiap atom terhadap elektron itu.</p>
      <p><b>Keelektronegatifan</b> ialah tarikan sesuatu atom terhadap elektron dalam ikatan. Ia meningkat merentasi kala dan menurun menuruni kumpulan; fluorin paling tinggi. Nilai pada skala Pauling:</p>
      <table class="data">
        <tr>${['H', 'C', 'N', 'O', 'F', "Na", "Cl"].map(e => `<th>${e}</th>`).join('')}</tr>
        <tr>${['H', 'C', 'N', 'O', 'F', "Na", "Cl"].map(e => `<td>${M.EN[e].toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p>Dua atom yang sama berkongsi pasangan itu sama rata: ikatan <b>kovalen tak berkutub</b>. Antara dua bukan logam yang berbeza, pasangan itu lebih dekat dengan atom yang lebih elektronegatif, yang membawa cas negatif separa, δ−; atom satu lagi δ+. Itulah ikatan <b>kovalen berkutub</b>. Antara logam dan bukan logam, elektron pada hakikatnya dipindahkan, meninggalkan kation dan anion yang dipegang oleh tarikan antara keduanya: ikatan <b>ion</b>.</p>
      <table class="data">
        <tr><th>ikatan</th><th>ΔEN</th><th>jenis</th></tr>
        ${M.BONDS.map(B => `<tr><td>${B.a}–${B.b}</td><td>${f(M.dEN(B.a, B.b))}</td><td>${B.kind}</td></tr>`).join('')}
      </table>
      <p>Semakin besar perbezaan, semakin berkutub ikatan itu; tiada garis tegas antara kovalen berkutub dengan ion. Sebagai peraturan kasar, logam dengan bukan logam ialah ion dan bukan logam dengan bukan logam ialah kovalen, tetapi bukti terbaik ialah sifat bahan itu. Atom logam yang berikat sesama sendiri berkongsi elektron valens merentasi seluruh ketulan: ikatan <b>logam</b> (2.4).</p>`,
    cam: { target: [ST.types, -0.2, 0], az: 0, el: 6, dist: 22 }, lit: 'cloud', look: {}, scene: 'types',
    fig: "Kedudukan pasangan elektron ikatan",
  },
  {
    kicker: '2.2', title: "Daya intramolekul dan tenaga keupayaan", sub: "mengapa ikatan mempunyai panjang",
    body: `
      <p class="lede">Apabila dua atom hidrogen menghampiri, setiap elektron tertarik kepada kedua-dua nukleus, dan tenaga menurun. Jika ditolak lebih dekat lagi, kedua-dua nukleus bertolak-tolakan, dan tenaga naik dengan curam.</p>
      <p>Graf memplot tenaga keupayaan melawan jarak <i>r</i> antara nukleus; sifar ialah dua atom yang berjauhan. Dasar telaga ialah tempat tarikan dan tolakan seimbang:</p>
      <ul>
        <li>jaraknya ialah <b>panjang ikatan</b>, ${M.H2.re} pm bagi H<sub>2</sub>;</li>
        <li>kedalamannya ialah <b>tenaga ikatan</b>, ${M.H2.De} kJ/mol: tenaga yang diperlukan untuk menarik atom-atom itu berpisah.</li>
      </ul>
      <p>Anak panah merah pada atom menunjukkan daya bersih: ke dalam melebihi ${M.H2.re} pm, ke luar di sebelah dalamnya.</p>
      <p><b>Bagi setiap ikatan.</b> ${tex.inline(String.raw`\dfrac{${M.H2.De}\,000\ \text{J/mol}}{6.022\times10^{23}\ \text{mol}^{-1}} = ${(M.perBond(M.H2.De) * 1e19).toFixed(2)}\times10^{-19}\ \text{J}`)} bagi satu ikatan H–H.</p>
      <p>Cl<sub>2</sub> (biru) mempunyai atom yang lebih besar: telaganya lebih jauh ke luar, pada ${M.CL2.re} pm, dan lebih cetek, ${M.CL2.De} kJ/mol. Lebih banyak pasangan kongsi antara dua atom yang sama menghasilkan ikatan yang lebih pendek dan lebih kuat:</p>
      <table class="data">
        <tr><th>ikatan</th><th>order</th><th>panjang (pm)</th><th>tenaga (kJ/mol)</th></tr>
        ${M.ORDER.map(b => `<tr><td>${b.name}</td><td>${b.order}</td><td>${b.len}</td><td>${b.E}</td></tr>`).join('')}
      </table>
      <p>Antara ion, tarikan mengikut hukum Coulomb, ${tex.inline(String.raw`F \propto \dfrac{q_1 q_2}{r^2}`)}: cas yang lebih besar dan ion yang lebih kecil menarik dengan lebih kuat.</p>`,
    cam: { target: [ST.pe + 0.3, 0.1, 0], az: 0, el: 3, dist: 37 }, lit: 'h2curve', look: {}, scene: 'pe',
    fig: "Tenaga dua atom H melawan jarak",
  },
  {
    kicker: '2.3', title: "Struktur pepejal ion", sub: "kekisi cas berselang-seli",
    body: `
      <p class="lede">Pepejal ion tidak mempunyai molekul. Kation dan anion bertindan dalam <b>kekisi</b> tiga dimensi yang berulang, tersusun supaya setiap ion dikelilingi ion bercas bertentangan.</p>
      <p>Dalam natrium klorida, setiap Na<sup>+</sup> mempunyai enam jiran Cl<sup>−</sup> dan setiap Cl<sup>−</sup> enam Na<sup>+</sup>, berjarak ${M.NACL_D} pm. Susunan ini mengekalkan tarikan setinggi mungkin dan tolakan serendah mungkin. Cl<sup>−</sup> (${M.ION['Cl−']} pm) jauh lebih besar daripada Na<sup>+</sup> (${M.ION['Na+']} pm): menambah elektron menjadikan anion lebih besar daripada atomnya, menyingkirkan elektron menjadikan kation lebih kecil.</p>
      <p>Kekuatan kekisi mengikut hukum Coulomb dalam cas ion dan jarak antara pusat ion:</p>
      <table class="data">
        <tr><th>pepejal</th><th>cas</th><th><i>d</i> (pm)</th><th>tenaga kekisi (kJ/mol)</th></tr>
        ${M.LATTICE.map(x => `<tr><td>${sub(x.f)}</td><td>±${x.q}</td><td>${M.dIon(x)}</td><td>${x.U}</td></tr>`).join('')}
      </table>
      <p><b>Contoh.</b> MgO berbanding NaF: jaraknya hampir sama (${M.dIon(MgO)} dan ${M.dIon(NaF)} pm), tetapi casnya berganda dua:</p>
      <div class="eq">${tex(String.raw`\frac{F_\text{MgO}}{F_\text{NaF}} = \frac{2\cdot2/${M.dIon(MgO)}^2}{1\cdot1/${M.dIon(NaF)}^2} = ${RATIO.toFixed(1)}`)}</div>
      <p>Maka MgO melebur jauh lebih tinggi (${MgO.mp} °C berbanding ${NaF.mp} °C bagi NaF). Cas lebih penting daripada saiz.</p>
      <p>Gambaran yang sama menerangkan sifat-sifatnya. Pepejal ion keras, dengan takat lebur tinggi. Ia <b>rapuh</b>: jika satu lapisan beralih sebanyak satu ion, cas sama berhadapan cas sama, bertolak-tolakan, dan hablur terbelah. Ia tidak mengalirkan arus sebagai pepejal, kerana ion tetap; apabila dilebur atau dilarutkan, ion bergerak dan membawa arus.</p>`,
    cam: { target: [ST.ionic, 0.3, 0], az: 24, el: 18, dist: 28 }, lit: 'cations', look: {}, scene: 'ionic',
    fig: "Natrium klorida, dirincih",
  },
  {
    kicker: '2.4', title: "Struktur logam dan aloi", sub: "kation dalam lautan elektron",
    body: `      <p class="lede">Dalam logam, elektron valens meninggalkan atomnya dan bergerak melalui seluruh pepejal. Logam ialah kekisi kation yang disatukan oleh <b>lautan elektron ternyahlokal</b> ini.</p>
      <p>Hal ini menerangkan sifat logam. Logam <b>mengalirkan</b> elektrik dan haba kerana elektron bebas bergerak. Logam bersifat <b>boleh tempa</b> dan <b>boleh tarik</b>: satu lapisan kation boleh menggelongsor melepasi lapisan seterusnya tanpa merosakkan apa-apa, kerana elektron turut bergerak bersamanya dan tiada cas sama jenis yang dihadapkan antara satu sama lain. Bandingkan dengan hablur ion dalam 2.3.</p>
      <p><b>Aloi</b> ialah campuran logam dengan unsur lain, dan ia mengekalkan sifat logam.</p>
      <ul>
        <li>Dalam <b>aloi penggantian</b>, atom-atomnya bersaiz serupa, dan satu atom menggantikan yang lain pada tapak kekisi. Loyang: zink (${M.RAD.Zn} pm) dalam kuprum (${M.RAD.Cu} pm), jejari berbeza ${(M.radiusDiff("Cu", "Zn") * 100).toFixed(1)}%. Ketumpatannya terletak antara ketumpatan kedua-dua logam itu.</li>
        <li>Dalam <b>aloi interstisial</b>, atom yang jauh lebih kecil mengisi lubang di antara atom yang lebih besar. Keluli: karbon (${M.RAD.C} pm) dalam besi (${M.RAD.Fe} pm). Atom kecil itu berikatan dengan kekisi dan menyekat lapisan, jadi keluli lebih tegar, dan kurang boleh tempa dan boleh tarik, berbanding besi.</li>
      </ul>
      <p>Dalam rajah, baris atas ditolak sebanyak satu atom ke tepi: kuprum dan loyang menggelongsor; keluli tersekat.</p>`,
    cam: { target: [ST.metal, 0.2, 0], az: 0, el: 8, dist: 41 }, lit: 'sea', look: {}, scene: 'metal',
    fig: "Kuprum, loyang dan keluli",
  },
  {
    kicker: '2.5', title: "Gambar rajah Lewis", sub: "meletakkan elektron valens",
    body: `      <p class="lede"><b>Gambar rajah Lewis</b> menunjukkan setiap elektron valens dalam molekul atau ion, sebagai pasangan ikatan (garis) antara atom dan pasangan elektron tunggal (titik) pada satu atom.</p>
      <p>Melukis CO<sub>2</sub>, langkah demi langkah:</p>
      <ol>
        <li><b>Kira</b> elektron valens: ${tex.inline(String.raw`4 + 2\times6 = ${M.CO2_E}`)}. Tambah satu bagi setiap cas negatif pada ion; tolak satu bagi setiap cas positif.</li>
        <li><b>Sambungkan</b> atom dengan ikatan tunggal. Atom yang paling kurang keelektronegatifan diletakkan di tengah; H tidak pernah di tengah. ${4} elektron digunakan.</li>
        <li><b>Isi</b> atom luar hingga lapan dengan pasangan elektron tunggal. Kesemua ${M.CO2_E} telah digunakan, tetapi karbon hanya ada empat.</li>
        <li>Jika atom pusat kekurangan, <b>alihkan</b> pasangan elektron tunggal daripada atom luar ke dalam ikatan. Dua pengalihan menghasilkan O=C=O, dan setiap atom mempunyai oktet.</li>
      </ol>
      <p>Oktet mengira pasangan ikatan sebagai milik kedua-dua atom. Hidrogen memegang dua elektron, bukan lapan.</p>
      <p><b>Contoh.</b> NH<sub>3</sub> mempunyai ${tex.inline(String.raw`5 + 3\times1 = ${M.NH3_E}`)} elektron valens: tiga ikatan N–H menggunakan enam, dan dua yang terakhir ialah pasangan elektron tunggal pada N.</p>
      <p>Bukan semua molekul mematuhi petua oktet. Boron dalam BF<sub>3</sub> mempunyai enam elektron. NO mempunyai bilangan ganjil, 11, jadi satu atom mesti kekurangan. Atom dalam kala 3 dan seterusnya boleh memegang lebih daripada lapan, seperti S dalam SF<sub>6</sub> (dua belas) dan P dalam PCl<sub>5</sub> (sepuluh).</p>`,
    cam: { target: [ST.lewis, 0.1, 0], az: 0, el: 6, dist: 19 }, lit: 'moved', look: {}, scene: 'lewis',
    fig: "Melukis CO₂",
  },
  {
    kicker: '2.6', title: "Resonans dan cas formal", sub: "memilih dan menggabungkan gambar rajah Lewis",
    body: `      <p class="lede">Sesetengah molekul dan ion mempunyai lebih daripada satu gambar rajah Lewis yang sah. Cas formal memilih yang terbaik; resonans menggabungkan yang setara.</p>
      <p><b>Cas formal</b> ialah cas yang akan dibawa oleh sesuatu atom jika setiap pasangan ikatan dikongsi dengan sama rata:</p>
      <div class="eq">${tex(String.raw`\text{FC} = V - L - \tfrac12 B`)}</div>
      <p>dengan <i>V</i> elektron valens atom itu, <i>L</i> elektron pasangan tunggalnya, <i>B</i> elektron ikatannya. Cas formal berjumlah cas pada spesies itu. Gambar rajah terbaik mempunyai cas formal sehampir mungkin kepada sifar, dan meletakkan sebarang cas formal negatif pada atom yang lebih elektronegatif.</p>
      <table class="data">
        <tr><th>CO<sub>2</sub></th><th>O</th><th>C</th><th>O</th></tr>
        <tr><td>O=C=O</td>${M.CO2_FC.double.map(v => `<td>${sgn(v)}</td>`).join('')}</tr>
        <tr><td>O≡C–O</td>${M.CO2_FC.triple.map(v => `<td>${sgn(v)}</td>`).join('')}</tr>
      </table>
      <p>O=C=O menang: semuanya sifar.</p>
      <p><b>Resonans.</b> Nitrat, NO<sub>3</sub><sup>−</sup>, mempunyai ${M.NO3_E} elektron valens. Tiga gambar rajah sesuai, sama kecuali O yang memegang ikatan ganda dua. Dalam setiap satu, N mempunyai cas formal ${sgn(M.FC_NO3.N)}, O berikatan ganda dua ${sgn(M.FC_NO3.Od)}, O berikatan tunggal ${sgn(M.FC_NO3.Os)}: jumlah −1.</p>
      <p>Ion itu bukan salah satu daripadanya. Ia ialah <b>hibrid resonans</b>, purata: pasangan π <b>ternyahlokal</b> merentasi ketiga-tiga ikatan. Setiap ikatan N–O mempunyai peringkat (2 + 1 + 1)/3 = 4/3, ketiga-tiganya sama panjang, antara ikatan tunggal dan ganda dua, dan setiap O membawa −⅔. Ion itu tidak bertukar-tukar antara struktur tersebut.</p>`,
    cam: { target: [ST.res, -0.1, 0], az: 0, el: 5, dist: 19 }, lit: 'pis', look: {}, scene: 'res',
    fig: "Nitrat: tiga struktur, satu hibrid",
  },
  {
    kicker: '2.7', title: "VSEPR dan bentuk molekul", sub: "domain elektron tersebar menjauhi satu sama lain",
    body: `      <p class="lede">Pasangan elektron di sekeliling atom pusat saling menolak dan merebak sejauh mungkin. Itulah <b>tolakan pasangan elektron petala valens</b>, VSEPR.</p>
      <p>Kira <b>domain elektron</b> pada atom pusat: setiap pasangan elektron tunggal ialah satu, dan setiap ikatan ialah satu, sama ada tunggal, ganda dua atau ganda tiga. Bilangan domain menentukan susunannya; <b>bentuk molekul</b> dinamakan daripada atom sahaja.</p>
      <table class="data">
        <tr><th></th><th>domain</th><th>pasangan tunggal</th><th>bentuk</th><th>sudut</th></tr>
        ${M.SHAPES.map(S => `<tr><td>${S.f}</td><td>${S.n}</td><td>${S.lone.length}</td><td>${S.shape}</td><td>${S.angle}</td></tr>`).join('')}
      </table>
      <p>Pasangan elektron tunggal dipegang oleh satu nukleus sahaja dan merebak lebih luas daripada pasangan ikatan, jadi ia menghimpit ikatan: CH<sub>4</sub>, NH<sub>3</sub> dan H<sub>2</sub>O semuanya mempunyai empat domain, tetapi sudutnya menurun daripada 109.5° kepada 107° kepada 104.5°.</p>
      <p>Dengan lima domain, pasangan elektron tunggal menduduki kedudukan khatulistiwa, tempat ia mempunyai ruang paling banyak. Dengan enam, dua pasangan elektron tunggal berada bertentangan antara satu sama lain.</p>`,
    cam: { target: [ST.vsepr, -0.3, 0], az: 10, el: 12, dist: 20 }, lit: 'bonded', look: {}, scene: 'vsepr',
    fig: "Bentuk VSEPR",
  },
  {
    kicker: '2.7', title: "Kepolaran molekul", sub: "dwikutub ikatan bertambah, atau saling membatalkan",
    body: `      <p class="lede">Molekul bersifat <b>berkutub</b> jika casnya tidak seimbang: satu hujung δ+, hujung satu lagi δ−. Ini memerlukan ikatan berkutub dan bentuk yang menyebabkannya tidak saling membatalkan.</p>
      <p>Setiap ikatan berkutub mempunyai <b>dipol ikatan</b>, dilukis sebagai anak panah ke arah atom yang lebih elektronegatif. <b>Dipol bersih</b> molekul ialah hasil tambah dipol itu sebagai vektor.</p>
      <ul>
        <li>CO<sub>2</sub> ialah linear. Dua dipol C=O adalah sama dan bertentangan, jadi ia <b>tak berkutub</b>, walaupun kedua-dua ikatan berkutub. BF<sub>3</sub> (satah trigon) serta CH<sub>4</sub> dan CCl<sub>4</sub> (tetrahedron) saling membatalkan dengan cara yang sama.</li>
        <li>H<sub>2</sub>O berbentuk bengkok. Dua dipol O–H menuju sebahagiannya ke arah yang sama dan bertambah menjadi dipol bersih ke arah O: ia <b>berkutub</b>. Begitu juga NH<sub>3</sub>, sebuah piramid dengan pasangan elektron tunggal di puncak.</li>
        <li>Sebarang atom yang ditukar dalam bentuk simetri memecahkan keseimbangan: CH<sub>2</sub>Cl<sub>2</sub> berkutub.</li>
      </ul>
      <p>Antara plat bercas, molekul berkutub merasai daya pemutar. Air berputar supaya hujung O-nya menghala ke plat positif dan hujung H-nya ke plat negatif. CO<sub>2</sub> tidak merasai daya pemutar bersih dan terus berpusing bebas.</p>
      <p>Pasangan elektron tunggal pada atom pusat biasanya bermakna molekul berkutub, kecuali jika bentuknya kekal simetri, seperti dalam XeF<sub>2</sub> (linear) dan XeF<sub>4</sub> (satah segi empat sama).</p>`,
    cam: { target: [ST.polar, 0, 0], az: 0, el: 6, dist: 22 }, lit: 'dipole', look: {}, scene: 'polar',
    fig: "Polar dan bukan polar dalam medan",
  },
  {
    kicker: '2.7', title: "Penghibridan, ikatan σ dan π", sub: "apa yang membentuk ikatan ganda dua",
    body: `      <p class="lede">Ikatan pertama antara dua atom ialah <b>ikatan σ (sigma)</b>: orbital bertindih hujung ke hujung, pada garis antara nukleus. Ikatan kedua atau ketiga ialah <b>ikatan π (pi)</b>: orbital p bertindih sisi ke sisi, di atas dan di bawah garis itu.</p>
      <table class="data">
        <tr><th></th><th>C–C</th><th>σ</th><th>π</th><th>setiap C</th><th>sudut</th></tr>
        ${M.SIGMA.map(m => `<tr><td>${m.f}</td><td>${m.cc}</td><td>${m.sigma}</td><td>${m.pi}</td><td>${m.hyb}</td><td>${m.angle}</td></tr>`).join('')}
      </table>
      <p>Ikatan tunggal ialah satu σ; ikatan ganda dua ialah satu σ dan satu π; ikatan ganda tiga ialah satu σ dan dua π. Setiap ikatan C–H ialah σ.</p>
      <p>Ikatan σ simetri di sekeliling paksinya, jadi kedua-dua hujung etana berputar bebas. Ikatan π memerlukan dua orbital p yang selari: memutar satu hujung akan memutuskannya, jadi etena kekal rata, sebab ikatan C=C tidak berputar.</p>
      <p><b>Penghibridan</b> melabelkan atom pusat mengikut bilangan domain elektronnya: dua domain <b>sp</b> (linear, 180°), tiga <b>sp²</b> (satah trigon, 120°), empat <b>sp³</b> (tetrahedron, 109.5°). Dalam nitrat (2.6), N mempunyai tiga domain: sp². Peperiksaan AP hanya menanyakan sp, sp² dan sp³, bukan cara orbital hibrid diterbitkan.</p>`,
    cam: { target: [ST.sigma, 0, 0], az: 20, el: 12, dist: 27 }, lit: 'pi', look: {}, scene: 'sigma',
    fig: "ikatan σ boleh berputar; ikatan π menetapkan kedudukan",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const now21 = s => M.typesNow(M.tOf(s, 'types'));
const nowS = s => M.vseprNow(M.tOf(s, 'vsepr'));
export const PLATES = {
  pair: { text: "Dua atom disambungkan oleh satu pasangan ikatan. Atom di kiri mempunyai keelektronegatifan yang lebih rendah; pasangan itu dilukis tertarik ke arah atom di kanan.", facts: s => { const B = now21(s); return [['bond', `${B.a}–${B.b}`], [`EN bagi ${B.a}`, M.EN[B.a].toFixed(2)], [`EN bagi ${B.b}`, M.EN[B.b].toFixed(2)]]; } },
  cloud: { text: "Dua elektron ikatan dan kawasan tempat ia mungkin ditemui. Tarikan sama rata memastikannya di tengah; tarikan tidak sama menganjakkannya, menghasilkan cas separa; dengan perbezaan besar antara logam dan bukan logam, ia berpindah ke satu atom: ion.", facts: s => { const B = now21(s); return [['ΔEN', f(M.dEN(B.a, B.b))], ['type', B.kind]]; } },
  scale: { text: "Perbezaan keelektronegatifan, daripada 0 (atom serupa) ke atas. Ia berterusan: kovalen berkutub beralih kepada ion tanpa garis pemisah yang jelas.", facts: s => [["ikatan ini", f(M.dEN(now21(s).a, now21(s).b))]] },
  h2curve: { text: "Tenaga keupayaan dua atom hidrogen melawan jarak antara nukleusnya. Jauh terpisah, sifar; lebih dekat, lebih rendah apabila kedua-dua nukleus menarik kedua-dua elektron; terlalu dekat, meningkat dengan curam apabila nukleus saling menolak.", facts: () => [["panjang ikatan", `${M.H2.re} pm`], ["tenaga ikatan", `${M.H2.De} kJ/mol`]] },
  cl2curve: { text: "Lengkung yang sama bagi Cl₂. Atom lebih besar: ikatan lebih panjang dan telaga lebih cetek.", facts: () => [["panjang ikatan", `${M.CL2.re} pm`], ["tenaga ikatan", `${M.CL2.De} kJ/mol`]] },
  well: { text: "Minimum: jaraknya ialah panjang ikatan, kedalamannya di bawah sifar ialah tenaga ikatan, iaitu tenaga yang diperlukan untuk memisahkan atom.", facts: () => [["r pada minimum", `${M.H2.re} pm`], ['depth', `${M.H2.De} kJ/mol`], ["setiap ikatan", `${(M.perBond(M.H2.De) * 1e19).toFixed(2)} × 10⁻¹⁹ J`]] },
  ball: { text: "Tenaga pasangan itu pada jaraknya sekarang.", facts: s => { const r = M.peR(M.tOf(s, 'pe')); return [['r', `${r.toFixed(0)} pm`], ['E', `${f(M.EH2(r), 0)} kJ/mol`]]; } },
  atoms: { text: "Dua atom H, masing-masing sebuah nukleus (satu proton) dan satu elektron. Anak panah merah menunjukkan daya bersih pada setiap nukleus: bersama-sama di luar panjang ikatan, berjauhan di dalamnya.", facts: s => { const r = M.peR(M.tOf(s, 'pe')); return [['r', `${r.toFixed(0)} pm`], ["daya bersih", Math.abs(r - M.H2.re) < 3 ? "tiada: seimbang" : r > M.H2.re ? 'attraction' : 'repulsion']]; } },
  anions: { text: "Ion klorida, Cl⁻. Setiap satu dikelilingi enam Na⁺.", facts: () => [['radius', `${M.ION['Cl−']} pm`], ["jiran terdekat", "6 Na⁺"], ["jarak Na–Cl", `${M.NACL_D} pm`]] },
  cations: { text: "Ion natrium, Na⁺. Lebih kecil daripada atom Na (ia telah kehilangan petala luarnya), masing-masing dikelilingi enam Cl⁻.", facts: () => [['radius', `${M.ION['Na+']} pm`], ["jiran terdekat", "6 Cl⁻"]] },
  slip: { text: "Gelongsorkan lapisan atas sebanyak satu ion dan setiap ion berada di atas ion yang bercas sama. Tolakan itu memecahkan hablur: sebab pepejal ion rapuh.", facts: s => { const h = M.shearAt(M.tOf(s, 'ionic')); return [['slip', `${h.s.toFixed(2)} ion`], ["cas sama jenis berhadapan", h.s > 0.95 ? 'yes' : 'no']]; } },
  sea: { text: "Elektron valens yang dimiliki oleh seluruh logam, bergerak di antara kation. Elektron ini membawa arus dan haba, serta mengikat kation bersama walau apa pun susunannya.", facts: () => [['in', "kuprum, loyang dan keluli sama sahaja"]] },
  cu: { text: "Kuprum tulen: satu saiz kation. Satu baris yang digelongsorkan sejauh satu atom menghasilkan susunan yang serupa, maka logam itu melentur dan tidak patah.", facts: () => [["jejari Cu", `${M.RAD.Cu} pm`]] },
  brass: { text: "Loyang: atom zink menggantikan atom kuprum pada tapak kekisi. Saiznya hampir sama, jadi kekisi hampir tidak berubah.", facts: () => [["jejari Zn", `${M.RAD.Zn} pm`], ["beza daripada Cu", `${(M.radiusDiff("Cu", "Zn") * 100).toFixed(1)}%`]] },
  steel: { text: "Keluli: atom karbon dalam lubang di antara atom besi. Atom ini mengunci lapisan, jadi baris tidak dapat menggelongsor: keluli lebih kuat dan lebih keras daripada besi, serta kurang mulur.", facts: () => [["jejari C", `${M.RAD.C} pm`], ["jejari Fe", `${M.RAD.Fe} pm`]] },
  atomsL: { text: "O, C, O. Karbon paling kurang elektronegatif, jadi ia diletakkan di tengah.", facts: () => [["elektron valens", `4 + 6 + 6 = ${M.CO2_E}`]] },
  bondpairs: { text: "Pasangan elektron ikatan: setiap pasangan dikira dalam oktet kedua-dua atom yang disambungnya. Ia ialah satu garis dalam rajah Lewis.", facts: () => [["dalam CO₂", "4 pasangan: dua ikatan ganda dua"]] },
  lonepairs: { text: "Pasangan ikatan tunggal: elektron pada satu atom sahaja.", facts: () => [["pada setiap O, akhirnya", "2 pasangan"]] },
  moved: { text: "Selepas pasangan elektron tunggal diletakkan, karbon hanya mempunyai empat elektron. Satu pasangan elektron tunggal daripada setiap oksigen menjadi ikatan kedua, dan setiap atom mempunyai lapan elektron.", facts: s => [['step', `${M.lewisAt(M.tOf(s, 'lewis')).i + 1} of ${M.LEWIS.steps}`]] },
  nitrogen: { text: "Nitrogen: satu ikatan ganda dua dan dua ikatan tunggal dalam setiap struktur, lapan elektron ikatan dan tiada pasangan elektron tunggal.", facts: () => [["cas formal", `5 − 0 − 8/2 = ${sgn(M.FC_NO3.N)}`]] },
  oxygens: { text: "Tiga atom oksigen. Cas formal 0 apabila berikatan ganda dua, −1 apabila berikatan tunggal; dalam hibrid, −⅔ bagi setiap satu.", facts: () => [["berikat ganda dua", `6 − 4 − 4/2 = ${sgn(M.FC_NO3.Od)}`], ["berikat tunggal", `6 − 6 − 2/2 = ${sgn(M.FC_NO3.Os)}`]] },
  sigmas: { text: "Tiga ikatan σ N–O, hadir dalam setiap struktur salunan.", facts: () => [["ikatan σ", '3']] },
  pis: { text: "Satu pasangan π. Dalam setiap struktur ia berada pada satu ikatan N–O; dalam ion sebenar ia tersebar pada ketiga-tiganya, satu pertiga pada setiap ikatan.", facts: s => { const c = M.tOf(s, 'res'); return [0, 1, 2].map(k => [`tertib ikatan ${k + 1}`, (1 + M.piWeight(c, k)).toFixed(2)]); } },
  centre: { text: "Atom pusat. Domain elektronnya, iaitu ikatan dan pasangan elektron tunggal, tersebar sejauh mungkin.", facts: s => { const S = nowS(s); return [['molecule', M.plain(S.f)], ['domains', `${S.n}`], ['hybridization', S.hyb || "melebihi sp³: tidak dalam peperiksaan"]]; } },
  bonded: { text: "Atom yang berikatan dengan pusat. Bentuk dinamakan berdasarkan kedudukan atom ini; pasangan elektron tunggal tidak termasuk dalam nama.", facts: s => { const S = nowS(s); return [["atom terikat", `${S.n - S.lone.length}`], ['shape', S.shape], ['angle', S.angle]]; } },
  lone: { text: "Pasangan elektron tunggal pada atom pusat. Setiap pasangan mengambil satu domain dan lebih banyak ruang daripada pasangan ikatan, lalu menolak ikatan lebih dekat.", facts: s => { const S = nowS(s); return [["pasangan elektron tunggal", `${S.lone.length}`], ['molecule', M.plain(S.f)]]; } },
  plates: { text: "Dua plat yang bercas bertentangan: medan elektrik di antaranya, dari + ke −.", facts: () => [] },
  water: { text: "Air: berbentuk bengkok, 104.5°. Dwikutub ikatan O–H menjumlah menjadi dwikutub bersih, jadi medan memutarkannya sehingga O menghadap plat positif.", facts: s => [["condong daripada medan", `${(M.waterTilt(M.tOf(s, 'polar')) * 180 / Math.PI).toFixed(0)}°`]] },
  dipole: { text: "Dwikutub bersih air, menuju oksigen δ−. Molekul berkutub menyelaras dengan cara ini melawan arah medan.", facts: () => [['polar', 'yes']] },
  co2: { text: "Karbon dioksida: linear. Dua ikatan berkutubnya saling membatalkan; tanpa dwikutub bersih, medan tidak dapat memutarkannya.", facts: () => [['polar', 'no']] },
  bonddip: { text: "Dua dwikutub ikatan CO₂, masing-masing menuju O. Sama besar dan berlawanan arah: jumlahnya sifar walau ke mana molekul menghadap.", facts: () => [["dwikutub bersih", '0']] },
  pi: { text: "Ikatan π: dua orbital p bertindih secara sisi dengan sisi, satu cuping di atas dan satu di bawah ikatan σ. Pertindihan ini hanya berlaku selagi orbital kekal selari.", facts: s => { const tw = M.etheneTwist(M.tOf(s, 'sigma')); return [["kilasan etena", `${(tw * 180 / Math.PI).toFixed(0)}°`], ["pertindihan π, cos θ", Math.cos(tw).toFixed(2)]]; } },
  ethane: { text: "Etana: setiap ikatan ialah ikatan σ. Dua hujung CH₃ berputar bebas pada ikatan C–C.", facts: () => [['σ', '7'], ['π', '0'], ["setiap C", 'sp³']] },
  ethene: { text: "Etena: C=C, satu σ dan satu π. Rata, 120° pada setiap C; ikatan π menentang pemutaran.", facts: () => [['σ', '5'], ['π', '1'], ["setiap C", 'sp²']] },
  ethyne: { text: "Etuna: C≡C, satu σ dan dua π pada sudut tegak. Linear.", facts: () => [['σ', '3'], ['π', '2'], ["setiap C", 'sp']] },
};
