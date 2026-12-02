// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a × 10ⁿ in HTML, three significant figures
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const G = M.GAS, E4 = M.EX4, D = M.DALTON, E7 = M.EX7, CHR = M.CHROM, BE = M.BEER;
const [pA, pB] = CHR.spots.map(s => s.rf * CHR.front);
const zmin = (() => { let z = 9, p = 0; for (let P = 5; P <= 800; P += 5) { const v = M.zAtP(M.REAL.gases.CO2, P); if (v < z) { z = v; p = P; } } return [z, p]; })();
const lam = M.EX11.nm * 1e-9;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Sifat bahan dan campuran", sub: "daya antara zarah",
    body: `
      <p class="lede">Air mendidih pada 100 °C; hidrogen sulfida, molekul yang lebih berat dengan bentuk yang sama, mendidih pada ${f(M.BP[4].bp, 0)} °C. Perbezaannya bukan pada ikatan di dalam molekul, tetapi pada tarikan antara molekul.</p>
      <p>Rajah ini ialah air cecair. Setiap molekul berjungkir-balik; pautan merah ialah <b>ikatan hidrogen</b>, yang terbentuk dan terputus apabila hidrogen pada satu molekul berayun ke arah oksigen molekul seterusnya. Tarikan itu mengikat cecair bersama.</p>
      <p>Bab ini menamakan daya antara zarah dan menyusunnya mengikut kekuatan, kemudian mengikutinya melalui sifat yang ditentukannya: sama ada pepejal cair pada 114 °C atau 3550 °C, bagaimana gas menekan bekasnya dan bila ia tidak lagi mematuhi <i>PV</i> = <i>nRT</i>, apa yang larut dalam apa, dan bagaimana campuran dipisahkan. Ia berakhir dengan cahaya: bagaimana molekul menyerapnya, dan bagaimana keserapan mengukur kepekatan.</p>`,
    cam: { target: [ST.ifm, 0, 0], az: 24, el: 16, dist: 17 }, lit: 'hbond', look: {}, scene: 'ifm',
    fig: "Air cecair",
  },
  {
    kicker: '3.1', title: "Daya antara molekul", sub: "tarikan antara molekul",
    body: `
      <p class="lede">Suatu <b>daya antara molekul</b> ialah tarikan antara zarah yang berasingan. Setiap satunya bersifat Coulomb: cas separa atau cas penuh pada satu zarah menarik cas bertentangan pada zarah lain. Daya ini jauh lebih lemah daripada ikatan kovalen di dalam molekul, sebab itulah mendidihkan air menghasilkan stim, bukan hidrogen dan oksigen.</p>
      <p><b>Daya serakan London</b> bertindak antara semua molekul. Elektron beralih seketika, lalu menghasilkan dipol sementara yang mengaruh dipol pada jirannya. Daya ini bertambah dengan bilangan elektron (awan elektron yang lebih besar dan lebih <b>mudah terkutub</b>) dan dengan luas sentuhan antara molekul.</p>
      <p><b>Daya dipol–dipol</b> menambah daya ini antara molekul berkutub: hujung δ+ satu molekul menarik hujung δ− molekul seterusnya. <b>Ikatan hidrogen</b> ialah kes yang paling kuat: H yang terikat pada N, O atau F, ditarik oleh pasangan elektron tunggal pada N, O atau F molekul lain. Suatu ion menarik hujung molekul berkutub yang bercas bertentangan: daya <b>ion–dipol</b>.</p>
      <table class="data">
        <tr><th></th><th>elektron</th><th>daya terkuat</th><th>t.d. (°C)</th></tr>
        ${M.BP.map(r => `<tr><td>${r.f}</td><td>${r.e}</td><td>${r.force}</td><td>${f(r.bp, 1)}</td></tr>`).join('')}
      </table>
      <p>Menuruni kumpulan halogen, hanya serakan yang bertindak, dan ia bertambah dengan bilangan elektron. Air mempunyai elektron paling sedikit dalam jadual, namun mendidih ${f(M.BP[5].bp - M.BP[4].bp, 0)} °C lebih tinggi daripada H<sub>2</sub>S: ikatan hidrogen. Isomer ${M.ISOMERS[0].f} (t.d. ${f(M.ISOMERS[0].bp, 0)} °C) dan ${M.ISOMERS[1].f} (${f(M.ISOMERS[1].bp, 1)} °C) mempunyai bilangan elektron yang sama; hanya etanol mempunyai O–H untuk membentuk ikatan hidrogen.</p>`,
    cam: { target: [ST.ifm, 0, 0], az: -12, el: 8, dist: 14 }, lit: 'dipole', look: {}, scene: 'ifm',
    fig: "Dwikutub dan ikatan hidrogen",
  },
  {
    kicker: '3.2', title: "Sifat pepejal", sub: "apa yang memegang zarah menentukan sifat pepejal",
    body: `
      <p class="lede">Sifat pepejal bergantung pada jenis zarahnya dan apa yang memegangnya pada tempatnya.</p>
      <table class="data">
        <tr><th>pepejal</th><th>zarah</th><th>dipegang oleh</th><th>contoh, t.l.</th></tr>
        ${M.SOLIDS.map(s => `<tr><td>${s.name}</td><td>${s.particles}</td><td>${s.force}</td><td>${s.ex}, ${s.key === 'network' ? '≈' : ''}${s.mp} °C</td></tr>`).join('')}
      </table>
      <p><b>Pepejal ion</b> keras dan rapuh: menganjakkan satu lapisan membawa cas sejenis bersebelahan, lalu saling menolak. Ia hanya mengalirkan arus apabila dicairkan atau dilarutkan, ketika ion boleh bergerak.</p>
      <p><b>Pepejal rangkaian kovalen</b> (berlian, SiO<sub>2</sub>) ialah satu molekul gergasi. Peleburan bermaksud memutuskan ikatan kovalen, jadi takat leburnya sangat tinggi. Grafit ialah pengecualian yang mengalirkan arus: elektronnya ternyahtempat dalam setiap lapisan.</p>
      <p><b>Pepejal molekul</b> melebur pada suhu rendah, kerana peleburan hanya mengatasi daya antara molekul. <b>Pepejal logam</b> mengalirkan arus sebagai pepejal dan boleh ditempa: elektron valensnya ternyahtempat, bebas bergerak, dan kation boleh menggelongsor tanpa memutuskan ikatan.</p>
      <p>Kebanyakannya <b>berhablur</b>, dengan zarah dalam kekisi berulang. Pepejal <b>amorfus</b>, seperti kaca, tidak mempunyai susunan jarak jauh.</p>`,
    cam: { target: [ST.solid, 0.2, 0], az: 0, el: 12, dist: 40 }, lit: 'electrons', look: {}, scene: 'solid',
    fig: "Empat jenis pepejal",
  },
  {
    kicker: '3.3', title: "Pepejal, cecair dan gas", sub: "zarah yang sama, dipegang lebih kuat atau lebih lemah",
    body: `
      <p class="lede">Tiga fasa berbeza dari segi betapa dekatnya zarah dan betapa bebasnya ia bergerak. Rajah menunjukkan zarah yang sama dalam ketiga-tiga keadaan.</p>
      <p>Dalam <b>pepejal</b>, zarah bersentuhan dan kekal pada kedudukan tetap, bergetar di sekitarnya. Dalam <b>cecair</b>, zarah masih bersentuhan, jadi cecair hampir sepadat pepejalnya, tetapi zarah menggelongsor melepasi satu sama lain: cecair mengalir dan mengambil bentuk bekasnya. Dalam <b>gas</b>, zarah berjauhan dan bergerak lurus di antara perlanggaran, jadi gas memenuhi bekasnya dan mudah dimampatkan.</p>
      <p>Fasa sesuatu bahan pada suhu tertentu bergantung pada bagaimana daya antara molekulnya dibandingkan dengan tenaga kinetik zarah. Peleburan dan pendidihan menambah tenaga untuk mengatasi tarikan; suhu kekal malar semasa perubahan fasa berlaku.</p>
      <p>Semakin lemah daya itu, semakin mudah molekul terlepas daripada cecair: <b>tekanan wap</b> lebih tinggi dan takat didih lebih rendah. Itulah jadual pada halaman terakhir yang dibaca dengan cara lain.</p>
      `,
    cam: { target: [ST.phase, 0.1, 0], az: 0, el: 14, dist: 34 }, lit: 'gasbox', look: {}, scene: 'phase',
    fig: "Pepejal, cecair, gas",
  },
  {
    kicker: '3.4', title: "Hukum gas unggul", sub: "tekanan, isi padu, suhu dan amaun",
    body: `
      <p class="lede">Tekanan gas ialah daya zarahnya yang menghentam dinding, bagi setiap unit luas. Bagi gas unggul, tekanan bergantung pada amaun, suhu dan isi padu dalam satu persamaan:</p>
      <div class="eq">${tex(String.raw`PV = nRT,\qquad R = ${M.R}\ \tfrac{\text{L}\cdot\text{atm}}{\text{mol}\cdot\text{K}}`)}</div>
      <p><i>T</i> mesti dalam kelvin. Dalam rajah, ${G.n.toFixed(4)} mol gas berada di bawah omboh. Separuhkan isi padu pada suhu malar dan zarah menghentam dinding dua kali lebih kerap: tekanan menjadi dua kali ganda. Panaskan gas pada isi padu malar dan zarah menghentam lebih kuat dan lebih kerap: <i>P</i> meningkat berkadar dengan <i>T</i>.</p>
      <p><b>Contoh.</b> ${E4.n.toFixed(3)} mol gas pada ${E4.t} °C dalam ${E4.V.toFixed(2)} L:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{nRT}{V} \\ &= \frac{(${E4.n.toFixed(3)})(${M.R})(${(E4.t + 273.15).toFixed(2)})}{${E4.V.toFixed(2)}} \\ &= ${M.EX4P.toFixed(3)}\ \text{atm}\end{aligned}`)}</div>
      <p>Dalam campuran, setiap gas berkelakuan seolah-olah berseorangan. <b>Hukum Dalton</b>: tekanan jumlah ialah hasil tambah <b>tekanan separa</b>, dan setiap satunya ialah pecahan molnya daripada jumlah, <i>P</i><sub>A</sub> = <i>X</i><sub>A</sub><i>P</i><sub>jumlah</sub>. Dengan ${D.gases.map(([g, n]) => `${n.toFixed(3)} mol ${g}`).join(', ')} pada ${D.P.toFixed(2)} atm jumlah, <i>X</i><sub>N<sub>2</sub></sub> = ${(D.gases[0][1] / M.daltonN).toFixed(3)} dan <i>P</i><sub>N<sub>2</sub></sub> = ${(D.gases[0][1] / M.daltonN * D.P).toFixed(2)} atm.</p>`,
    cam: { target: [ST.piston, 0.3, 0], az: 18, el: 14, dist: 22 }, lit: 'gas', look: {}, scene: 'piston',
    fig: "Gas di bawah omboh",
  },
  {
    kicker: '3.5', title: "Teori kinetik molekul", sub: "suhu ialah tenaga kinetik purata",
    body: `
      <p class="lede"><b>Teori kinetik molekul</b> menerangkan hukum gas dengan satu gambaran: zarah bersaiz boleh diabaikan, dalam gerakan rawak berterusan, berlanggar secara kenyal, tanpa tarikan antara zarah.</p>
      <p>Zarah gas tidak berkongsi satu laju. <b>Taburan Maxwell–Boltzmann</b> menunjukkan pecahan zarah bagi setiap laju. Fakta utamanya: tenaga kinetik purata zarah berkadar dengan suhu kelvin.</p>
      <div class="eq">${tex(String.raw`KE = \tfrac12 mv^2, \qquad \overline{KE} \propto T`)}</div>
      <p>Panaskan gas dan lengkung merebak ke kanan serta menjadi lebih rata: lebih banyak molekul laju, laju paling mungkin lebih tinggi (merah: N<sub>2</sub> dari 300 K hingga ${M.MB.T[1]} K, puncak bergerak dari ${M.vPeak(M.MB.M, 300).toFixed(0)} ke ${M.vPeak(M.MB.M, M.MB.T[1]).toFixed(0)} m/s). Luas di bawah setiap lengkung kekal sama: ia ialah semua molekul.</p>
      <p>Pada satu suhu, semua gas mempunyai tenaga kinetik purata yang sama. Zarah yang lebih ringan mesti bergerak lebih laju: He pada 300 K (biru) memuncak pada ${M.vPeak(M.MB.He, 300).toFixed(0)} m/s, N<sub>2</sub> pada ${M.vPeak(M.MB.M, 300).toFixed(0)} m/s, dengan serakan lebih lebar.</p>`,
    cam: { target: [ST.mb, 0.2, 0], az: -4, el: 4, dist: 28 }, lit: 'hot', look: {}, scene: 'mb',
    fig: "Laju dalam gas",
  },
  {
    kicker: '3.6', title: "Sisihan daripada kelakuan unggul", sub: "apabila saiz zarah dan tarikan mula ketara",
    body: `
      <p class="lede">Zarah sebenar mengambil ruang dan saling menarik. Hukum gas unggul mengabaikan kedua-duanya, dan berfungsi baik apabila kedua-duanya tidak penting: pada tekanan rendah dan suhu tinggi.</p>
      <p>Rajah memplot <i>PV</i>/<i>nRT</i>, yang tepat bernilai 1 bagi gas unggul. Dua kesan menjauhkannya daripada nilai itu:</p>
      <p><b>Tarikan</b>, pada tekanan sederhana dan suhu rendah, apabila zarah cukup dekat dan cukup perlahan untuk saling menarik. Tarikan melembutkan perlanggaran dengan dinding, jadi tekanan sebenar <i>kurang</i> daripada unggul dan <i>PV</i>/<i>nRT</i> jatuh di bawah 1. CO<sub>2</sub> pada ${M.REAL.T} K mencapai ${f(zmin[0])} berhampiran ${zmin[1]} atm.</p>
      <p><b>Isi padu zarah</b>, pada tekanan tinggi, apabila zarah memenuhi bahagian sebenar bekas. Ruang untuk bergerak kurang daripada <i>V</i>, jadi isi padu sebenar <i>lebih</i> daripada unggul dan <i>PV</i>/<i>nRT</i> naik di atas 1.</p>
      <p>Gas dengan daya antara molekul yang lebih kuat (molekul lebih besar, lebih mudah terkutub, atau berkutub) menyimpang lebih banyak. He, yang hampir tiada tarikan, hanya menunjukkan kesan isi padu.</p>
      <p>Lengkung ini datang daripada persamaan van der Waals; peperiksaan AP meminta penaakulan, bukan pengiraan itu.</p>`,
    cam: { target: [ST.real, 0.1, 0], az: -4, el: 4, dist: 28 }, lit: 'co2', look: {}, scene: 'real',
    fig: "Gas nyata: PV/nRT melawan P",
  },
  {
    kicker: '3.7–3.8', title: "Larutan dan zarahnya", sub: "kemolaran, dan rupa larutan dari dekat",
    body: `
      <p class="lede"><b>Larutan</b> ialah campuran homogen: komposisi sama di seluruhnya, zarahnya terlalu kecil untuk mendak atau ditapis. Bahan yang amaunnya lebih banyak ialah <b>pelarut</b>; yang terlarut di dalamnya ialah <b>zat terlarut</b>.</p>
      <p><b>Kemolaran</b> ialah mol zat terlarut per liter larutan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}M &= \frac{\text{mol solute}}{\text{L solution}} \\ &= \frac{${E7.g.toFixed(3)}\ \text{g} \div ${M.NACL.toFixed(2)}\ \text{g/mol}}{${(E7.mL / 1000).toFixed(4)}\ \text{L}} \\ &= ${M.EX7M.toFixed(3)}\ M\end{aligned}`)}</div>
      <p>NaCl terpisah menjadi ion apabila larut, jadi larutan ini ialah ${M.EX7M.toFixed(3)} <i>M</i> dalam Na<sup>+</sup> dan ${M.EX7M.toFixed(3)} <i>M</i> dalam Cl<sup>−</sup>. Mencairkan ${M.DIL.V1.toFixed(1)} mL daripadanya kepada ${M.DIL.V2.toFixed(1)} mL mengekalkan mol zat terlarut: <i>M</i><sub>1</sub><i>V</i><sub>1</sub> = <i>M</i><sub>2</sub><i>V</i><sub>2</sub> memberikan ${M.DILM.toFixed(3)} <i>M</i>.</p>
      <p>Lukisan zarah bagi larutan mesti betul dalam dua perkara. <b>Nisbah</b>: CaCl<sub>2</sub>(<i>aq</i>) mempunyai dua Cl<sup>−</sup> bagi setiap Ca<sup>2+</sup>, dan tiada unit CaCl<sub>2</sub>. <b>Orientasi</b>: air memalingkan oksigennya yang separa negatif ke arah kation dan hidrogennya yang separa positif ke arah anion. Tarikan ion–dipol itulah yang memegang setiap ion dalam petala airnya, seperti dalam rajah.</p>`,
    cam: { target: [ST.soln, 0, 0], az: 10, el: 10, dist: 25 }, lit: 'cation', look: {}, scene: 'soln',
    fig: "NaCl dalam air",
  },
  {
    kicker: '3.9', title: "Pengasingan campuran", sub: "kromatografi dan penyulingan",
    body: `
      <p class="lede">Bahagian-bahagian suatu campuran boleh diasingkan melalui perbezaan daya antara molekulnya.</p>
      <p>Dalam <b>kromatografi kertas</b>, pelarut, iaitu <b>fasa bergerak</b>, memanjat kertas, iaitu <b>fasa pegun</b>, sambil membawa campuran yang ditompokkan pada garis dasar. Setiap komponen menghabiskan masa melekat pada kertas dan masa bergerak bersama pelarut; komponen yang lebih kuat ditarik oleh kertas bergerak kurang jauh. Setiap satu diukur melalui <b>faktor pengekalan</b>nya:</p>
      <div class="eq">${tex(String.raw`R_f = \frac{\text{spot's distance}}{\text{solvent front's distance}}`)}</div>
      <p>Di sini, hadapan pelarut telah bergerak ${CHR.front.toFixed(1)} cm, tompok A ${pA.toFixed(1)} cm dan tompok B ${pB.toFixed(1)} cm: <i>R</i><sub>f</sub> = ${(pA / CHR.front).toFixed(2)} dan ${(pB / CHR.front).toFixed(2)}. B dipegang lebih kuat oleh kertas. A tulen, yang dijalankan bersebelahan, naik ke ketinggian yang sama dengan A dalam campuran, dan ini mengenal pastinya. Kromatografi turus berfungsi dengan cara yang sama, dengan turus berpek menggantikan kertas.</p>
      <p><b>Penyulingan</b> mengasingkan cecair mengikut takat didih. Apabila dipanaskan, campuran ${M.DISTIL[0][0]} (t.d. ${M.DISTIL[0][1]} °C) dan ${M.DISTIL[1][0]} (t.d. ${M.DISTIL[1][1].toFixed(0)} °C) menghasilkan wap yang lebih kaya dengan etanol, komponen yang daya antara molekulnya lebih lemah; apabila dikondensasikan, ia dikumpul secara berasingan.</p>
      <p>Penurasan tidak dapat mengasingkan larutan: zarah zatnya melalui sebarang turas.</p>
      `,
    cam: { target: [ST.chrom, 0.2, 0], az: 14, el: 6, dist: 36 }, lit: 'spotB', look: {}, scene: 'chrom',
    fig: "Kromatogram sedang terbentuk",
  },
  {
    kicker: '3.10', title: "Keterlarutan", sub: "serupa melarutkan serupa",
    body: `
      <p class="lede">Suatu bahan larut dengan baik dalam pelarut apabila tarikan yang boleh dibentuknya dengan pelarut setanding dengan tarikan yang diputuskannya.</p>
      <p>Pelarutan memutuskan tarikan zat terlarut–zat terlarut dan tarikan pelarut–pelarut, dan membentuk tarikan zat terlarut–pelarut. Jika tarikan yang baharu jauh lebih lemah, zat terlarut tidak larut.</p>
      <p>Dalam rajah, air dan heksana digoncang bersama iodin dan garam, kemudian dibiarkan memisah. Air dan heksana tidak bercampur: molekul air berpegang antara satu sama lain melalui ikatan hidrogen, dan heksana tidak dapat menggantikannya. Heksana, yang kurang tumpat, terapung.</p>
      <p>I<sub>2</sub>, tak berkutub, berakhir dalam heksana, di mana daya serakan dengan heksana menggantikan daya yang dimilikinya dengan I<sub>2</sub> yang lain. Na<sup>+</sup> dan Cl<sup>−</sup> kekal dalam air, di mana daya ion–dipol dapat menampung tenaga untuk memecahkan kekisi; heksana tiada dipol untuk diberikan kepadanya.</p>
      <p>Peraturannya: <b>serupa melarutkan serupa</b>. Zat terlarut berkutub dan ion larut dalam pelarut berkutub, yang tak berkutub larut dalam pelarut tak berkutub. Etanol bercampur dengan air dalam semua nisbah kerana ia boleh membentuk ikatan hidrogen dengan air.</p>`,
    cam: { target: [ST.solub, -0.2, 0], az: 16, el: 12, dist: 20 }, lit: 'iodine', look: {}, scene: 'solub',
    fig: "Digoncang, kemudian mendap",
  },
  {
    kicker: '3.11–3.12', title: "Cahaya, spektrum dan foton", sub: "apa yang dilakukan oleh setiap jenis cahaya kepada molekul",
    body: `
      <p class="lede">Cahaya terdiri daripada <b>foton</b>, setiap satu membawa tenaga yang ditentukan oleh frekuensinya. Molekul menyerap foton hanya jika tenaga itu sepadan dengan perubahan yang boleh dilakukannya.</p>
      <table class="data">
        <tr><th>kawasan</th><th>panjang gelombang</th><th>menguja</th></tr>
        <tr><td>gelombang mikro</td><td>1 mm–1 m</td><td>putaran molekul</td></tr>
        <tr><td>inframerah</td><td>700 nm–1 mm</td><td>getaran molekul</td></tr>
        <tr><td>nampak, ultraungu</td><td>10–700 nm</td><td>peralihan elektronik</td></tr>
      </table>
      <p>Panjang gelombang dan frekuensi dikaitkan oleh laju cahaya, dan tenaga mengikut frekuensi:</p>
      <div class="eq">${tex(String.raw`c = \lambda\nu,\qquad E = h\nu = \frac{hc}{\lambda}`)}</div>
      <p><b>Contoh.</b> Cahaya hijau, λ = ${M.EX11.nm} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\nu &= \frac{c}{\lambda} = \frac{${sciT(M.C, 4)}}{${sciT(lam)}} \\ &= ${sciT(M.nu(lam))}\ \text{s}^{-1}\\ E &= h\nu = (${sciT(M.H, 4)})(${sciT(M.nu(lam))}) \\ &= ${sciT(M.EX11E)}\ \text{J}\end{aligned}`)}</div>
      <p>Bagi setiap mol foton, ${sci(M.EX11E)} J × ${sci(M.NA, 4)} mol<sup>−1</sup> = ${M.EX11kJ.toFixed(0)} kJ/mol, iaitu sebesar tenaga ikatan: sebab cahaya UV boleh memutuskan ikatan.</p>
      <p>Panjang gelombang yang lebih pendek bermaksud frekuensi yang lebih tinggi dan lebih banyak tenaga bagi setiap foton. Bahawa cahaya menyampaikan tenaga dalam bentuk paket, satu foton kepada satu elektron, ditunjukkan oleh <b>kesan fotoelektrik</b>: di bawah frekuensi ambang, tiada elektron meninggalkan logam, walau seterang mana pun cahaya itu.</p>`,
    cam: { target: [ST.spec + 0.6, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'wave', look: {}, scene: 'spec',
    fig: "Spektrum, dan apa yang diujakannya",
  },
  {
    kicker: '3.13', title: "Hukum Beer–Lambert", sub: "keserapan mengukur kepekatan",
    body: `
      <p class="lede">Pancarkan cahaya satu panjang gelombang melalui larutan dan sebahagiannya diserap. <b>Keserapan</b> <i>A</i> berkadar dengan kepekatan spesies yang menyerap:</p>
      <div class="eq">${tex(String.raw`A = \varepsilon b c`)}</div>
      <p><i>b</i> ialah panjang lintasan melalui kuvet (cm), <i>c</i> kepekatan molar, dan ε <b>keserapan molar</b> (M<sup>−1</sup> cm<sup>−1</sup>), sifat bahan itu pada panjang gelombang tersebut. Panjang gelombang yang dipilih biasanya yang memberi keserapan maksimum, λ<sub>max</sub>, di mana perubahan <i>c</i> mengubah <i>A</i> paling banyak.</p>
      <p>Untuk mencari kepekatan yang tidak diketahui, ukur piawai yang kepekatannya diketahui dan plot <i>A</i> melawan <i>c</i>: garis lurus melalui asalan, kecerunan ε<i>b</i>. Di sini ε = ${sci(BE.eps)} M<sup>−1</sup> cm<sup>−1</sup> dan <i>b</i> = ${BE.b.toFixed(2)} cm.</p>
      <table class="data">
        <tr><th><i>c</i> (10<sup>−5</sup> M)</th>${BE.stds.map(c => `<td>${(c * 1e5).toFixed(1)}</td>`).join('')}</tr>
        <tr><th><i>A</i></th>${BE.stds.map(c => `<td>${M.absorb(c).toFixed(3)}</td>`).join('')}</tr>
      </table>
      <p>Satu sampel tidak diketahui menunjukkan <i>A</i> = ${BE.unk.toFixed(3)}, maka <i>c</i> = ${BE.unk.toFixed(3)} ÷ (${sci(BE.eps)} × ${BE.b.toFixed(2)}) = ${sci(M.UNKC)} M.</p>
      <p>Apa-apa lagi yang menyerap atau menyerakkan cahaya, seperti cap jari pada kuvet, menaikkan <i>A</i> dan juga kepekatan yang dikira daripadanya.</p>`,
    cam: { target: [ST.beer - 0.6, -0.2, 0], az: 4, el: 8, dist: 38 }, lit: 'calib', look: {}, scene: 'beer',
    fig: "Keserapan melawan kepekatan",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const n0 = x => x.toFixed(0);
export const PLATES = {
  water: { text: "Molekul air: berbentuk bengkok, dengan oksigen δ− dan dua hidrogen δ+. Dalam cecair, molekul ini berguling dan menggelongsor tetapi kekal bersentuhan.", facts: () => [["Ikatan O–H", `${M.WATER.oh} Å`], ["Sudut H–O–H", `${M.WATER.angle}°`], ['b.p.', "100.0 °C"]] },
  dipole: { text: "Satu molekul air. Oksigen lebih elektronegatif, jadi ketumpatan elektron beralih ke arahnya: δ− pada O, δ+ pada setiap H. Bentuk bengkok menghalang dipol daripada saling membatalkan: molekul ini berkutub.", facts: () => [['δ−', "O, dengan dua pasangan elektron tunggal"], ['δ+', "setiap H"]] },
  hbond: { text: "Ikatan hidrogen: H yang terikat pada O, ditarik oleh pasangan elektron tunggal pada O molekul lain. Setiap satu hanya bertahan seketika dalam cecair; sentiasa ada banyak.", facts: s => [["ikatan hidrogen sekarang", `${M.hbonds(s.c).length / 3}`], ["dilukis apabila H···O <", `${M.WATER.cut} Å`]] },
  ionic: { text: "Natrium klorida: Na⁺ (biru) dan Cl⁻ (putih) berselang-seli dalam kekisi kubus, setiap ion dikelilingi enam ion yang lain. Tarikan Coulomb yang kuat: takat lebur tinggi, rapuh.", facts: () => [['m.p.', "801 °C"], ['conducts', "hanya dilebur atau dilarutkan"]] },
  network: { text: "Berlian: setiap karbon terikat secara kovalen kepada empat karbon lain, merentasi seluruh hablur. Peleburan akan memutuskan ikatan kovalen.", facts: () => [['m.p.', "≈ 3550 °C"], ['conducts', 'no']] },
  molecular: { text: "Iodin pepejal: molekul I₂ dipegang pada tempatnya hanya oleh daya serakan. Ikatan I–I tidak terjejas apabila ia melebur.", facts: () => [['m.p.', "114 °C"], ['conducts', 'no']] },
  metallic: { text: "Kuprum: kekisi kation. Lapisan boleh menggelongsor tanpa memutuskan ikatan, maka logam boleh ditempa dan boleh diregang.", facts: () => [['m.p.', "1085 °C"], ['conducts', "ya, sebagai pepejal"]] },
  electrons: { text: "Elektron valens tidak dimiliki oleh mana-mana satu atom. Ternyahtempat dan bergerak bebas, ia membawa arus dan memegang kation bersama.", facts: () => [['carriers', 'electrons'], ['bonding', 'metallic']] },
  solidbox: { text: "Pepejal: zarah bersentuhan dan kekal pada kedudukannya, bergetar di sekitarnya. Bentuk tetap, isi padu tetap.", facts: () => [['spacing', 'touching'], ['motion', 'vibration']] },
  liquidbox: { text: "Cecair: zarah masih bersentuhan, hampir sama rapat seperti dalam pepejal, tetapi bergerak melepasi satu sama lain. Isi padu tetap, bentuk tidak tetap.", facts: () => [['spacing', 'touching'], ['motion', "menggelongsor, bergolek"]] },
  gasbox: { text: "Gas: zarah berjauhan, bergerak dalam garis lurus sehingga berlanggar sesama sendiri atau dengan dinding. Ia memenuhi kotak dan mudah dimampatkan.", facts: () => [['spacing', "berjauhan"], ['motion', "gerakan bebas"]] },
  cylinder: { text: `Silinder mengandungi ${G.n.toFixed(4)} mol gas: n tetap, jadi P bergantung pada T dan V sahaja.`, facts: () => [['n', `${G.n.toFixed(4)} mol`]] },
  piston: { text: "Omboh menentukan isi padu. Menolaknya masuk pada T malar menyesakkan zarah: lebih banyak perlanggaran sesaat pada setiap sentimeter persegi.", facts: s => [['V', `${M.gasV(s.c).toFixed(3)} L`]] },
  gas: { text: "Gas. Setiap perlanggaran pada dinding ialah tolakan kecil; tekanan ialah jumlah daya itu bagi setiap luas. Zarah bergerak lebih laju apabila T meningkat.", facts: s => { const V_ = M.gasV(s.c), T = M.gasT(s.c); return [['V', `${V_.toFixed(3)} L`], ['T', `${n0(T)} K`], ["P = nRT/V", `${M.gasP(G.n, T, V_).toFixed(3)} atm`]]; } },
  cold: { text: "Nitrogen pada 300 K. Puncak ialah laju yang paling mungkin; ekor panjang di sebelah kanan ialah segelintir molekul yang sangat laju.", facts: () => [["laju paling mungkin", `${n0(M.vPeak(M.MB.M, 300))} m/s`], ["KE purata", `${sci(M.keAvg(300))} J`]] },
  hot: { text: "Nitrogen yang sama, dipanaskan. Lengkung menjadi lebih landai dan beralih ke kanan: lebih banyak molekul pada laju tinggi, tenaga kinetik purata berkadar dengan T.", facts: s => { const T = M.mbT(s.c); return [['T', `${n0(T)} K`], ["laju paling mungkin", `${n0(M.vPeak(M.MB.M, T))} m/s`], ["KE purata", `${sci(M.keAvg(T))} J`]]; } },
  light: { text: "Helium pada 300 K: tenaga kinetik purata yang sama dengan nitrogen, dibawa oleh zarah yang tujuh kali lebih ringan, maka lebih laju.", facts: () => [["jisim molar", `${M.MB.He} g/mol`], ["laju paling mungkin", `${n0(M.vPeak(M.MB.He, 300))} m/s`]] },
  ideal: { text: "Gas unggul: PV/nRT = 1 pada setiap tekanan.", facts: () => [['PV/nRT', '1']] },
  co2: { text: "CO₂: mudah terkutub, dengan daya serakan yang kuat. Tarikan menang dahulu dan Z menurun; pada tekanan tinggi isi padu molekul itu sendiri menang dan Z meningkat.", facts: s => { const p = M.realP(s.c); return [['P', `${n0(p)} atm`], ['PV/nRT', f(M.zAtP(M.REAL.gases.CO2, p), 3)]]; } },
  he: { text: "Helium: dua elektron, hampir tiada tarikan. Hanya isi padu atomnya yang kelihatan, dan Z meningkat secara berterusan melebihi 1.", facts: s => { const p = M.realP(s.c); return [['P', `${n0(p)} atm`], ['PV/nRT', f(M.zAtP(M.REAL.gases.He, p), 3)]]; } },
  cation: { text: "Ion natrium dalam air, dengan atom oksigen menghala kepadanya: hujung δ− setiap molekul air menghala ke ion positif. Tarikan ion–dipol.", facts: () => [['ion', 'Na⁺'], ["air menghadapnya dengan", "O (δ−)"]] },
  anion: { text: "Ion klorida dalam air, setiap jiran menghalakan satu hidrogen kepadanya: hujung δ+ ke ion negatif.", facts: () => [['ion', 'Cl⁻'], ["air menghadapnya dengan", "H (δ+)"]] },
  solvent: { text: `Pelarut. Dalam ${E7.mL.toFixed(1)} mL larutan yang mengandungi ${M.EX7mol.toFixed(4)} mol NaCl, kepekatannya ialah ${M.EX7M.toFixed(3)} M.`, facts: () => [['[Na⁺]', `${M.EX7M.toFixed(3)} M`], ['[Cl⁻]', `${M.EX7M.toFixed(3)} M`]] },
  beaker: { text: "Fasa bergerak, naik melalui tindakan rerambut. Hadapan pelarut menandakan sejauh mana ia telah bergerak.", facts: s => [['front', `${M.chromFront(s.c).toFixed(2)} cm`]] },
  strip: { text: "Fasa pegun: kertas kromatografi, selulosa berkutub. Garis dasar pensel menandakan tempat campuran dititik.", facts: () => [['baseline', "di atas aras pelarut"]] },
  spotA: { text: "Komponen A: kurang kuat dipegang oleh kertas, ia mengekori pelarut dengan rapat.", facts: s => { const fr = M.chromFront(s.c); return [['moved', `${(M.CHROM.spots[0].rf * fr).toFixed(2)} cm`], ['R_f', '0.75']]; } },
  spotB: { text: "Komponen B: lebih kuat ditarik oleh kertas, ia ketinggalan.", facts: s => { const fr = M.chromFront(s.c); return [['moved', `${(M.CHROM.spots[1].rf * fr).toFixed(2)} cm`], ['R_f', '0.30']]; } },
  stdA: { text: "A tulen pada lorongnya sendiri: R_f yang sama dengan tompok A dalam campuran, jadi A terdapat dalam campuran.", facts: () => [['R_f', '0.75']] },
  waterlayer: { text: "Air: berkutub, berikatan hidrogen, ketumpatan 1.00 g/mL. Ia kekal terpisah daripada heksana.", facts: () => [['IMFs', "ikatan H, dwikutub, serakan"]] },
  hexane: { text: "Heksana, C₆H₁₄: tak berkutub, ketumpatan 0.66 g/mL, jadi ia terapung di atas air.", facts: () => [['IMFs', "serakan sahaja"]] },
  iodine: { text: "I₂: tak berkutub. Tarikan serakan dengan heksana serupa dengan tarikan yang dimilikinya dalam pepejal; dengan air, ia tidak dapat menggantikan ikatan hidrogen air.", facts: s => [['settled', `${(100 * M.solubU(s.c)).toFixed(0)} %`]] },
  ions: { text: "Na⁺ dan Cl⁻: dipegang dalam air oleh daya ion–dipol. Heksana, tanpa dipol, tidak dapat menampung tenaga untuk menarik keluar ion daripada kekisi.", facts: () => [['solvent', 'water']] },
  spectrum: { text: "Spektrum elektromagnet pada skala log panjang gelombang. Setiap langkah ke kiri ialah sepuluh kali ganda frekuensi dan sepuluh kali ganda tenaga bagi setiap foton.", facts: s => { const l = 10 ** M.specLog(s.c); return [['λ', `${sci(l)} m`], ['region', M.region(M.specLog(s.c)).name]]; } },
  wave: { text: "Cahaya, dengan panjang gelombangnya menyapu merentasi spektrum (dilukis pada skala termampat). E = hc/λ.", facts: s => { const l = 10 ** M.specLog(s.c); return [['λ', `${sci(l)} m`], ['ν', `${sci(M.nu(l))} s⁻¹`], ["E bagi setiap foton", `${sci(M.Ephoton(l))} J`]]; } },
  molecule: { text: "HCl bertindak balas terhadap cahaya: gelombang mikro membuatnya berputar, inframerah membuat ikatan bergetar, cahaya nampak dan UV menaikkan elektron ke aras lebih tinggi.", facts: s => [['now', M.region(M.specLog(s.c)).does]] },
  cuvette: { text: `Larutan dalam kuvet, panjang lintasan ${BE.b.toFixed(2)} cm. Lebih gelap bermaksud lebih pekat, lebih banyak cahaya diserap.`, facts: s => { const c = M.beerC(s.c); return [['c', `${sci(c)} M`], ['A', M.absorb(c).toFixed(3)]]; } },
  beam: { text: "Cahaya lampu masuk, cahaya yang dipancarkan keluar. Pecahan yang dipancarkan ialah 10^(−A).", facts: s => { const A = M.absorb(M.beerC(s.c)); return [['A', A.toFixed(3)], ["% dipancarkan", `${(100 * M.transmit(A)).toFixed(1)} %`]]; } },
  calib: { text: "Lima piawai dan garis yang melaluinya: A = εbc, garis lurus melalui asalan dengan kecerunan εb.", facts: () => [["kecerunan εb", `${sci(BE.eps * BE.b)} M⁻¹`], ['standards', `${BE.stds.length}`]] },
  unknown: { text: "Nilai yang tidak diketahui: baca absorbans merentas ke garis dan turun ke kepekatan, atau bahagikan dengan εb.", facts: () => [['A', BE.unk.toFixed(3)], ['c', `${sci(M.UNKC)} M`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/substances.mjs
