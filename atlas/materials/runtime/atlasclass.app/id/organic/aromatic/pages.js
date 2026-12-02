// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const D = k => M.DIRECT.find(d => d.key === k);

export const PAGES = [
  {
    kicker: "Bab 8", title: "Senyawa konjugasi dan aromatik", sub: "benzena dan reaksinya",
    body: `
      <p class="lede">Ketika orbital p sejajar sepanjang rantai atau mengelilingi cincin, elektron π-nya menyebar ke semuanya. Penyebaran itu, <b>konjugasi</b>, menurunkan energi. Pada benzena ia berjalan paling jauh: enam orbital p dalam cincin tertutup, enam elektron π dibagi merata.</p>
      <p>Gambar memperlihatkan enam orbital p benzena dan awan π yang mereka bentuk, cincin rapatan elektron di atas dan di bawah segi enam yang datar. Keenam ikatan C–C sama panjang, 140 pm, di antara ikatan tunggal dan ikatan rangkap dua.</p>
      <p>Bab ini membahas diena terkonjugasi dan reaksi Diels–Alder, mengapa benzena luar biasa stabil, aturan yang menentukan cincin mana yang aromatik, dan bagaimana benzena bereaksi: melalui substitusi, mempertahankan cincinnya, bukan adisi.</p>`,
    cam: { target: [ST.benzene, -0.2, 0], az: 0, el: 6, dist: 22 }, lit: 'pi', look: {}, scene: 'benzene',
    fig: "Sistem π benzena",
  },
  {
    kicker: '8.1', title: "Diena terkonjugasi", sub: "dan reaksi Diels–Alder",
    body: `
      <p class="lede">Pada 1,3-butadiena kedua ikatan C=C dipisahkan oleh satu ikatan tunggal, sehingga keempat orbital p saling tumpang tindih. Diena ini lebih stabil daripada dua ikatan rangkap dua yang terisolasi, dan ia bereaksi sebagai satu kesatuan.</p>
      <p><b>Adisi HBr</b> menghasilkan kation alilik, dengan + yang dibagi dua karbon, sehingga bromida dapat berikatan pada salah satunya: <b>adisi 1,2</b> atau <b>adisi 1,4</b>. Pada suhu rendah produk 1,2 terbentuk lebih cepat (kendali kinetik); pada suhu lebih hangat, adisi berbalik dan produk 1,4 yang lebih stabil, dengan C=C yang lebih tersubstitusi, menumpuk (kendali termodinamika).</p>
      <p><b>Reaksi Diels–Alder</b> menggabungkan diena dan alkena (<b>dienofil</b>) menjadi sikloheksena, dalam satu langkah: tiga ikatan π menjadi dua ikatan σ baru dan satu ikatan π baru.</p>
      <ul>
        <li>Diena harus <b>s-cis</b>, kedua ujungnya di sisi yang sama, seperti yang digambar.</li>
        <li>Reaksi paling cepat dengan dienofil yang miskin elektron, yaitu yang membawa C=O atau C≡N.</li>
        <li>Kedua ikatan baru terbentuk pada satu sisi setiap pasangan, sehingga gugus yang cis pada dienofil tetap cis dalam cincin.</li>
      </ul>`,
    cam: { target: [ST.da, 0.4, 0], az: 0, el: 10, dist: 22 }, lit: 'dienes', look: {}, scene: 'da',
    fig: "Reaksi Diels–Alder",
  },
  {
    kicker: '8.2', title: "Kestabilan benzena", sub: "lebih dari tiga ikatan rangkap dua",
    body: `
      <p class="lede">Hidrogenasi sikloheksena menjadi sikloheksana melepaskan ${M.HH.cyclohexene} kJ/mol. Jika benzena adalah 1,3,5-sikloheksatriena, tiga C=C yang terisolasi, ia akan melepaskan tiga kali lipatnya: ${M.expected()} kJ/mol.</p>
      <p>Ia hanya melepaskan ${M.HH.benzene} kJ/mol. Benzena berawal ${M.resonance()} kJ/mol lebih rendah daripada yang diharapkan (selisih berwarna merah): inilah <b>energi resonansi</b>, atau penstabilan aromatik.</p>
      <div class="eq">${tex(String.raw`3 \times ${M.HH.cyclohexene} - ${M.HH.benzene} = ${M.resonance()}\ \text{kJ/mol}`)}</div>
      <p>Kedua struktur Kekulé bukan dua molekul yang bolak-balik berganti: benzena yang sebenarnya adalah satu struktur, dengan elektron π tersebar merata mengelilingi cincin.</p>
      <p>Kestabilan itu tampak dalam kimianya. Bromin langsung beradisi ke alkena, tetapi membiarkan benzena kecuali ada katalis, dan bahkan lalu ia menyubstitusi satu H alih-alih beradisi, karena adisi akan merusak cincin aromatik.</p>`,
    cam: { target: [ST.stab, 0.2, 0], az: 0, el: 6, dist: 42 }, lit: 'gap', look: {}, scene: 'stab',
    fig: "Kalor hidrogenasi",
  },
  {
    kicker: '8.3', title: "Aromatisitas: aturan Hückel", sub: "4n + 2 elektron π",
    body: `
      <p class="lede">Cincin bersifat <b>aromatik</b> jika siklik, datar, terkonjugasi sepanjang cincin (ada orbital p pada setiap atom cincin), dan memiliki</p>
      <div class="eq">${tex(String.raw`4n + 2 \ \pi\ \text{electrons}`)}</div>
      <p>untuk bilangan bulat <i>n</i> = 0, 1, 2…: yaitu 2, 6, 10, 14… Dengan 4<i>n</i> elektron π (4, 8…) cincin datar bersifat <b>antiaromatik</b>, kurang stabil daripada rantai terbuka.</p>
      <p><b>Mengapa.</b> Lingkaran Frost memberikan tingkat energi π: gambar cincin sebagai poligon di dalam lingkaran, dengan satu sudut menghadap ke bawah; setiap sudut adalah satu tingkat energi. Di bawah garis tengah, berikatan; di atasnya, antiikatan. Benzena beranggota enam memiliki satu tingkat rendah dan dua tingkat berpasangan: enam elektron mengisinya persis. Empat elektron siklobutadiena menyisakan dua elektron tak berpasangan pada sepasang tingkat nonikatan.</p>
      <p><b>Ion dan heterosiklik juga dihitung.</b> Anion siklopentadienil memiliki 6 elektron π dan bersifat aromatik, itulah sebabnya siklopentadiena luar biasa asam (pKa sekitar 16). Pada piridina pasangan elektron bebas N mengarah keluar dari cincin dan tidak dihitung; pada pirol pasangan elektron bebas N menjadi bagian dari keenamnya.</p>`,
    cam: { target: [ST.huckel, 0.3, 0], az: 0, el: 6, dist: 36 }, lit: 'electrons', look: {}, scene: 'huckel',
    fig: "Cincin dan lingkaran Frost-nya",
  },
  {
    kicker: '8.4', title: "Substitusi aromatik elektrofilik", sub: "beradisi, lalu mengembalikan H",
    body: `
      <p class="lede">Elektron π benzena menyerang elektrofil kuat, E<sup>+</sup>. Cincin sejenak kehilangan sifat aromatiknya, lalu mendapatkannya kembali dengan melepas H<sup>+</sup>. Hasil akhirnya: E menggantikan H.</p>
      <ol>
        <li><b>Serangan</b> (lambat): sepasang elektron π berikatan dengan E<sup>+</sup>. Karbon itu menjadi sp³, dan + dibagi ke lima karbon lainnya: <b>kompleks σ</b> (ion arenium).</li>
        <li><b>Pelepasan H<sup>+</sup></b> (cepat): basa mengambil H dari karbon sp³, dan cincin aromatik kembali.</li>
      </ol>
      <p>Elektrofil dibuat dari pereaksinya:</p>
      <ul>
        <li><b>Nitrasi</b>: HNO<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub> → NO<sub>2</sub><sup>+</sup>.</li>
        <li><b>Halogenasi</b>: Br<sub>2</sub> dengan FeBr<sub>3</sub>, atau Cl<sub>2</sub> dengan FeCl<sub>3</sub>.</li>
        <li><b>Sulfonasi</b>: SO<sub>3</sub> dalam H<sub>2</sub>SO<sub>4</sub>.</li>
        <li><b>Alkilasi Friedel–Crafts</b> (RCl, AlCl<sub>3</sub>): karbokation dapat menata ulang, dan produk, yang lebih reaktif daripada benzena, dapat bereaksi lagi.</li>
        <li><b>Asilasi Friedel–Crafts</b> (RCOCl, AlCl<sub>3</sub>): ion asilium, yang tidak menata ulang; keton yang terbentuk menonaktifkan cincin, sehingga berhenti pada satu.</li>
      </ul>`,
    cam: { target: [ST.eas, 0.2, 0], az: 0, el: 6, dist: 22 }, lit: 'sigma', look: {}, scene: 'eas',
    fig: "Nitrasi melalui kompleks σ",
  },
  {
    kicker: '8.5', title: "Efek substituen", sub: "lebih cepat atau lebih lambat, dan ke mana",
    body: `
      <p class="lede">Gugus yang sudah ada pada cincin mengubah dua hal: seberapa cepat cincin bereaksi, dan ke mana gugus baru masuk.</p>
      <p><b>Pengaktif, orto/para</b>: gugus yang memberikan elektron ke cincin, melalui pasangan elektron bebas (–OH, –NH<sub>2</sub>, –OR) atau melalui induksi (alkil). Untuk serangan orto atau para, satu bentuk kompleks σ menempatkan + tepat di sebelah gugus itu, tempat ia distabilkan. Nitrasi fenol: ${D('phenol').o}% orto, ${D('phenol').p}% para. Toluena: ${D('toluene').o}% o, ${D('toluene').m}% m, ${D('toluene').p}% p.</p>
      <p><b>Penonaktif, meta</b>: gugus yang menarik elektron keluar (–NO<sub>2</sub>, –CHO, –COR, –CN, –CO<sub>2</sub>H, –SO<sub>3</sub>H). Serangan orto atau para akan menempatkan + di sebelah gugus yang sudah miskin elektron, sehingga meta menang secara otomatis. Nitrobenzena: ${D('nitrobenzene').m}% meta.</p>
      <p><b>Halogen</b> adalah pengecualian: mereka menarik elektron secara induktif, sehingga menonaktifkan, tetapi pasangan elektron bebasnya tetap mengarahkan ke orto/para. Klorobenzena: ${D('chlorobenzene').o}% o, ${D('chlorobenzene').p}% p.</p>
      <p>Dalam merencanakan sintesis, urutan itu penting: untuk membuat m-bromonitrobenzena, lakukan nitrasi dulu, lalu brominasi.</p>`,
    cam: { target: [ST.direct, 0.2, 0], az: 0, el: 6, dist: 36 }, lit: 'split', look: {}, scene: 'direct',
    fig: "Ke mana nitrasi berlangsung",
  },
];

export const PLATES = {
  ring: { text: "Benzena: enam karbon sp², masing-masing dengan satu H, dalam segi enam datar.", facts: () => [['C–C', "140 pm, keenamnya"], ["elektron π", '6']] },
  porb: { text: "Enam orbital p, satu per karbon, semuanya sejajar.", facts: () => [] },
  pi: { text: "Awan π: enam elektron dalam cincin rapatan di atas dan di bawah bidang.", facts: () => [] },
  dienes: { text: "1,3-Butadiena (ujung-ujungnya merah) dan etilena (biru) menutup menjadi sikloheksena.", facts: s => [['now', M.DA.states[Math.round(M.daAt(M.tOf(s, 'da')).u)]], ["ikatan σ baru", '2']] },
  heats: { text: "Kalor yang dilepaskan saat masing-masing beradisi H₂ menjadi sikloheksana, beserta apa yang akan diberikan tiga C=C terisolasi.", facts: () => M.STAB.map(b => [b.name, `${b.dH} kJ/mol`]) },
  benzenebar: { text: `Kalor hidrogenasi benzena: ${M.HH.benzene} kJ/mol.`, facts: () => [['expected', `${M.expected()} kJ/mol`]] },
  gap: { text: "Selisih antara kalor yang diharapkan dan yang terukur: penstabilan aromatik benzena.", facts: () => [["energi resonansi", `${M.resonance()} kJ/mol`]] },
  m0: { text: "Sikloheksena: satu C=C.", facts: () => [['ΔH', `${M.HH.cyclohexene} kJ/mol`]] },
  m1: { text: "1,3-Sikloheksadiena: dua C=C terkonjugasi.", facts: () => [['ΔH', `${M.HH.diene} kJ/mol`]] },
  m3: { text: "Benzena.", facts: () => [['ΔH', `${M.HH.benzene} kJ/mol`]] },
  hring: { text: "Benzena: enam orbital p, enam elektron π. Aromatik.", facts: () => [["4n + 2", "n = 1"]] },
  cyclobutadiene: { text: "Siklobutadiena: empat elektron π. Antiaromatik, dan terlalu tidak stabil untuk disimpan.", facts: () => [["elektron π", '4']] },
  cp: { text: "Anion siklopentadienil: lima orbital p, enam elektron π. Aromatik.", facts: () => [["elektron π", '6']] },
  pyridine: { text: "Piridina: seperti benzena dengan satu CH diganti N. Pasangan elektron bebasnya berada pada bidang cincin, di luar sistem π.", facts: () => [["elektron π", '6']] },
  pyrrole: { text: "Pirol: pasangan elektron bebas N menjadi bagian dari enam elektron π.", facts: () => [["elektron π", '6']] },
  frost: { text: "Lingkaran Frost: cincin digambar dengan sudut menghadap ke bawah di dalam lingkaran; setiap sudut adalah satu tingkat energi π.", facts: () => [] },
  electrons: { text: "Elektron π pada tingkat-tingkat itu, dua per tingkat, dari yang terendah dulu.", facts: s => { const r = M.RINGS[M.hkAt(M.tOf(s, 'huckel')).i]; return [['ring', r.name], ["elektron π", `${r.pi}`], ['verdict', M.huckel(r.pi)]]; } },
  arene: { text: "Benzena dan ion nitronium (N berwarna merah). H yang lepas berwarna biru.", facts: s => [['now', M.EAS.states[Math.round(M.easAt(M.tOf(s, 'eas')).u)]]] },
  sigma: { text: "Kompleks σ: + tersebar ke lima karbon (merah), karbon keenam sp³ dengan H dan NO₂.", facts: () => [['aromatic', "tidak, sejenak"], ['step', 'slow']] },
  ...Object.fromEntries(M.DIRECT.map(d => [d.key === 'nitrobenzene' ? 'nitro' : d.key, { text: `${d.name[0].toUpperCase() + d.name.slice(1)}: ${d.kind}. Karbon cincin tempat NO₂ paling banyak masuk berwarna merah.`, facts: () => [['ortho', `${d.o}%`], ['meta', `${d.m}%`], ['para', `${d.p}%`]] }])),
  split: { text: "Porsi setiap produk nitrasi, dari Tabel 16.1 OpenStax.", facts: s => { const d = M.DIRECT[M.drAt(M.tOf(s, 'direct')).i]; return [['compound', d.name], ["o / m / p", `${d.o} / ${d.m} / ${d.p}`]]; } },
};
