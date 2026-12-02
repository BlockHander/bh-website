// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const { ch } = M;
const sf = (x, n = 3) => +x.toPrecision(n) === Math.round(+x.toPrecision(n)) && Math.abs(x) >= 10 ** (n - 1) ? x.toFixed(0) : x.toPrecision(n);   // n significant figures
const m = f => M.molar(f).toFixed(2);
const S = M.STO, T = M.TITR, G = M.GAS;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Reaksi kimia", sub: "persamaan reaksi dan stoikiometri",
    body: `
      <p class="lede">Dalam reaksi kimia, ikatan putus dan ikatan baru terbentuk, sehingga atom-atom berakhir dalam zat baru. Tidak ada atom yang tercipta atau musnah: atom yang sama hanya disusun ulang.</p>
      <p>Dalam kotak, molekul nitrogen dan hidrogen menjadi amonia. Persamaan reaksi setara, ${ch("N2 + 3H2 -> 2NH3")}, menyatakan bahwa satu N<sub>2</sub> bereaksi dengan tiga H<sub>2</sub> membentuk dua NH<sub>3</sub>. Kotak dimulai dengan ${M.LIMIT.n2} N<sub>2</sub> dan ${M.LIMIT.h2} H<sub>2</sub>. Hidrogen habis setelah ${M.LIMIT_NH3} NH<sub>3</sub> terbentuk, dan ${M.LIMIT_N2_LEFT} N<sub>2</sub> tersisa tanpa apa pun untuk direaksikan.</p>
      <p>Bab ini membedakan perubahan kimia dari perubahan fisika, menuliskan reaksi sebagai ion-ion yang benar-benar bereaksi, dan membaca diagram partikel. Bab ini memakai koefisien persamaan reaksi untuk menghitung jumlah zat, dalam gram, liter gas, dan titrasi. Bab ini diakhiri dengan tiga jenis reaksi pada ujian AP: pengendapan, asam–basa (proton berpindah), dan redoks (elektron berpindah).</p>`,
    cam: { target: [ST.limit, 0.2, 0], az: 22, el: 12, dist: 27 }, lit: 'excess', look: {}, scene: 'limit',
    fig: "Nitrogen dan hidrogen membentuk amonia",
  },
  {
    kicker: '4.1', title: "Bukti terjadinya reaksi", sub: "zat baru, atau zat yang sama yang berubah",
    body: `
      <p class="lede"><b>Perubahan fisika</b> mengubah wujud suatu zat, seperti keadaan, bentuk, atau ukurannya, tetapi tidak mengubah identitasnya. <b>Perubahan kimia</b> menghasilkan zat baru dengan sifat yang baru.</p>
      <p>Di gelas kimia sebelah kiri, es mencair. Air cair tetap H<sub>2</sub>O, dan jika dibekukan akan kembali menjadi es. Di gelas kimia sebelah kanan, pita magnesium berbuih dalam asam klorida dan perlahan menghilang. Gelembungnya adalah hidrogen, gas yang sebelumnya tidak ada: ${ch('Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)')}.</p>
      <p>Tanda-tanda bahwa reaksi mungkin terjadi adalah munculnya gas, terbentuknya padatan dari dua larutan (<b>endapan</b>), perubahan warna, cahaya, atau perubahan suhu. Setiap tanda juga punya padanan fisika yang mirip, sehingga tidak ada satu pengamatan pun yang membuktikan terjadinya reaksi. Buktinya adalah zat baru.</p>
      <table class="data">
        <tr><th>pengamatan</th><th>perubahan kimia</th><th>padanan fisika yang mirip</th></tr>
        <tr><td>gas terbentuk</td><td>Mg dalam asam menghasilkan H<sub>2</sub></td><td>air mendidih</td></tr>
        <tr><td>padatan terbentuk</td><td>Ag<sup>+</sup> + Cl<sup>−</sup> menghasilkan AgCl</td><td>garam mengkristal saat air menguap</td></tr>
        <tr><td>suhu berubah</td><td>metana terbakar</td><td>uap air mengembun dan menghangatkan sekitarnya</td></tr>
        <tr><td>warna berubah</td><td>Cu<sup>2+</sup> yang biru memudar saat bereaksi dengan seng</td><td>iodin padat abu-abu menyublim menjadi uap ungu</td></tr>
      </table>`,
    cam: { target: [ST.evid, 0.2, 0], az: 14, el: 10, dist: 19 }, lit: 'mg', look: {}, scene: 'evid',
    fig: "Melebur dan berbuih",
  },
  {
    kicker: '4.2', title: "Persamaan ion bersih", sub: "hanya ion yang bereaksi",
    body: `
      <p class="lede">Banyak reaksi terjadi antara ion-ion dalam air. Persamaan ion bersih hanya menunjukkan ion yang berubah.</p>
      <p>Mencampur larutan perak nitrat dan natrium klorida menghasilkan padatan putih. <b>Persamaan molekuler</b> menuliskan setiap senyawa secara utuh:</p>
      <div class="eq">${ch("AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)")}</div>
      <p>Senyawa ionik yang larut, asam kuat, dan basa kuat adalah <b>elektrolit kuat</b>: dalam air, semuanya berada sebagai ion terpisah. <b>Persamaan ion lengkap</b> menuliskannya dengan cara itu:</p>
      <div class="eq">${ch("Ag^+(aq) + NO3^-(aq) + Na^+(aq) + Cl^-(aq) -> AgCl(s) + Na^+(aq) + NO3^-(aq)")}</div>
      <p>Na<sup>+</sup> dan NO<sub>3</sub><sup>−</sup> muncul tanpa berubah di kedua ruas. <b>Ion penonton</b> ini saling menghilangkan, sehingga tersisa <b>persamaan ion bersih</b>:</p>
      <div class="eq">${ch("Ag^+(aq) + Cl^-(aq) -> AgCl(s)")}</div>
      <p>Pada gambar, Ag<sup>+</sup> merah dan Cl<sup>−</sup> hitam berpasangan lalu mengendap sebagai kisi. Na<sup>+</sup> biru dan NO<sub>3</sub><sup>−</sup> putih terus bergerak bebas.</p>
      <p>Tuliskan sebagai rumus utuh semua yang bukan elektrolit kuat dalam larutan: padatan, cairan, gas, serta asam dan basa lemah. Untuk asam asetat dengan natrium hidroksida, persamaan ion bersihnya adalah ${ch("CH3COOH(aq) + OH^-(aq) -> CH3COO^-(aq) + H2O(l)")}. Semua garam dari Na<sup>+</sup>, K<sup>+</sup>, NH<sub>4</sub><sup>+</sup>, dan NO<sub>3</sub><sup>−</sup> larut; ujian akan memberikan kelarutan lain yang kamu perlukan. Persamaan ion bersih harus setara dalam atom maupun muatan.</p>`,
    cam: { target: [ST.ionic, 0.1, 0], az: 12, el: 12, dist: 20 }, lit: 'precip', look: {}, scene: 'ionic',
    fig: "Endapan terbentuk; ion penonton melayang",
  },
  {
    kicker: '4.3', title: "Representasi reaksi", sub: "diagram partikel dan persamaan reaksi setara",
    body: `
      <p class="lede">Persamaan reaksi setara dan diagram partikel menunjukkan hal yang sama: partikel mana yang bereaksi, dalam perbandingan berapa, dan bahwa setiap atom tetap ada sesudahnya.</p>
      <p>Karbon monoksida terbakar: ${ch("2CO(g) + O2(g) -> 2CO2(g)")}. Koefisiennya adalah perbandingan partikel, 2 : 1 : 2, sehingga kotak berisi ${M.MIX.co} CO dan ${M.MIX.o2} O<sub>2</sub> dan menghasilkan ${M.MIX_CO2} CO<sub>2</sub>. Setiap O<sub>2</sub> terpecah, dan kedua atomnya masuk ke dua molekul CO<sub>2</sub> yang berbeda.</p>
      <table class="data">
        <tr><th></th><th>atom C</th><th>atom O</th></tr>
        <tr><td>sebelum: ${M.MIX.co} CO + ${M.MIX.o2} O<sub>2</sub></td><td>${M.MIX.co}</td><td>${M.MIX.co + 2 * M.MIX.o2}</td></tr>
        <tr><td>sesudah: ${M.MIX_CO2} CO<sub>2</sub></td><td>${M.MIX_CO2}</td><td>${2 * M.MIX_CO2}</td></tr>
      </table>
      <p>Karena atom kekal, massa juga kekal. ${M.MIX.co} mol CO dan ${M.MIX.o2} mol O<sub>2</sub> bermassa ${M.MIX.co} × ${m('CO')} + ${M.MIX.o2} × ${m('O2')} = ${M.MIX_MASS.before.toFixed(2)} g. ${M.MIX_CO2} mol CO<sub>2</sub> bermassa ${M.MIX_CO2} × ${m('CO2')} = ${M.MIX_MASS.after.toFixed(2)} g.</p>
      <p>Untuk menyetarakan persamaan, ubah hanya koefisiennya dan gunakan bilangan bulat terkecil. Mengubah subskrip berarti mengubah zatnya: CO<sub>2</sub> bukan CO. Pada diagram partikel, gambar produk dengan atom yang sama, dan sertakan pereaksi yang bersisa.</p>`,
    cam: { target: [ST.mix, 0.2, 0], az: 18, el: 12, dist: 22 }, lit: 'o2', look: {}, scene: 'mix',
    fig: "2CO + O₂ → 2CO₂, atom demi atom",
  },
  {
    kicker: '4.4', title: "Perubahan fisika dan kimia", sub: "tarik-menarik antarpartikel, atau ikatan di dalamnya",
    body: `
      <p class="lede">Pada tingkat partikel, <b>proses kimia</b> memutus dan membentuk ikatan kimia. <b>Proses fisika</b>, seperti perubahan fase, hanya mengubah gaya tarik antarpartikel.</p>
      <p>Di sebelah kiri, air mendidih. Setiap molekul H<sub>2</sub>O meninggalkan cairan dalam keadaan utuh: ikatan hidrogen antarmolekul diatasi, dan setiap ikatan O–H tetap ada. Di sebelah kanan, air terurai, ${ch("2H2O -> 2H2 + O2")}. Ikatan O–H putus, dan ikatan H–H serta O=O terbentuk.</p>
      <p>Energinya menunjukkan perbedaannya. Menguapkan satu mol air memerlukan ${M.PHASE_E.vap} kJ. Memutus kedua ikatan O–H dalam satu mol molekul air memerlukan sekitar 2 × ${M.PHASE_E.OH} = ${2 * M.PHASE_E.OH} kJ, lebih dari dua puluh kali lipat. Ikatan di dalam molekul jauh lebih kuat daripada tarik-menarik antarmolekul.</p>
      <p>Beberapa proses tidak jelas batasnya. Saat NaCl larut, ikatan ionik antara Na<sup>+</sup> dan Cl<sup>−</sup> putus dan terbentuk gaya tarik ion–dipol yang baru dengan air. Kamu bisa berargumen bahwa ini perubahan fisika, karena menguapkan air mengembalikan NaCl, atau perubahan kimia, karena ikatan putus. Jawaban yang baik memberikan argumennya, bukan hanya labelnya.</p>`,
    cam: { target: [ST.phase, 0.2, 0], az: 6, el: 10, dist: 31 }, lit: 'split', look: {}, scene: 'phase',
    fig: "Air mendidih dan terurai",
  },
  {
    kicker: '4.5', title: "Stoikiometri", sub: "jumlah zat dari perbandingan mol",
    body: `
      <p class="lede">Koefisien persamaan reaksi setara adalah perbandingan mol. Untuk mencari satu jumlah dari jumlah lain, lewati mol: massa → mol → perbandingan → mol → massa.</p>
      <p><b>Pereaksi pembatas.</b> ${S.mN2.toFixed(1)} g N<sub>2</sub> dan ${S.mH2.toFixed(2)} g H<sub>2</sub> bereaksi: ${ch("N2 + 3H2 -> 2NH3")}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{N}_2} &= \frac{${S.mN2.toFixed(1)}\ \text{g}}{${m('N2')}\ \text{g/mol}} = ${M.STO_n.N2.toFixed(3)}\ \text{mol} \\ n_{\text{H}_2} &= \frac{${S.mH2.toFixed(2)}\ \text{g}}{${m('H2')}\ \text{g/mol}} = ${M.STO_n.H2.toFixed(3)}\ \text{mol}\end{aligned}`)}</div>
      <p>N<sub>2</sub> memerlukan 3 × ${M.STO_n.N2.toFixed(3)} = ${M.STO_need.toFixed(3)} mol H<sub>2</sub>, padahal hanya ada ${M.STO_n.H2.toFixed(3)} mol. H<sub>2</sub> adalah <b>pereaksi pembatas</b>: habis lebih dulu dan menentukan banyaknya produk. N<sub>2</sub> <b>berlebih</b>, seperti molekul yang tersisa di dalam kotak.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{NH}_3} &= ${M.STO_n.H2.toFixed(3)} \times \tfrac{2}{3} = ${M.STO_nNH3.toFixed(3)}\ \text{mol} \\ m_{\text{NH}_3} &= ${M.STO_nNH3.toFixed(3)} \times ${m('NH3')} = ${M.STO_mNH3.toFixed(1)}\ \text{g}\end{aligned}`)}</div>
      <p>${M.STO_mNH3.toFixed(1)} g adalah <b>hasil teoretis</b>. Jika yang benar-benar diperoleh ${S.actual.toFixed(1)} g, maka <b>persen hasil</b> adalah ${S.actual.toFixed(1)}/${M.STO_mNH3.toFixed(1)} × 100 = ${M.STO_pct.toFixed(1)}%. Sisa: ${M.STO_left.toFixed(1)} g N<sub>2</sub>.</p>
      <p><b>Dengan gas.</b> ${G.mMg} g Mg dari halaman 4.1 adalah ${M.GAS_nH2.toFixed(4)} mol, dan menghasilkan ${M.GAS_nH2.toFixed(4)} mol H<sub>2</sub> (1 : 1). Pada ${G.T} K dan ${G.P.toFixed(2)} atm, ${tex.inline(String.raw`V = nRT/P = ${sf(M.GAS_V)}\ \text{L}`)}. Untuk larutan, mol = molaritas × volume dalam liter.</p>`,
    cam: { target: [ST.limit, 0.2, 0], az: -12, el: 8, dist: 22 }, lit: 'excess', look: {}, scene: 'limit',
    fig: "Hidrogen habis lebih dulu",
  },
  {
    kicker: '4.6', title: "Pengantar titrasi", sub: "menentukan konsentrasi",
    body: `
      <p class="lede"><b>Titrasi</b> menentukan jumlah suatu zat, yaitu <b>analit</b>, dengan menambahkan larutan berkonsentrasi diketahui, yaitu <b>titran</b>, sampai tepat bereaksi.</p>
      <p>Buret berisi NaOH ${T.cB.toFixed(3)} M. Labu berisi ${T.Va.toFixed(2)} mL HCl berkonsentrasi tidak diketahui, dengan beberapa tetes indikator fenolftalein. Setiap tetes basa menetralkan sebagian asam: ${ch("H^+(aq) + OH^-(aq) -> H2O(l)")}.</p>
      <p><b>Titik ekuivalen</b> tercapai ketika mol OH<sup>−</sup> yang ditambahkan sama dengan mol H<sup>+</sup> yang semula ada di labu. Indikator berubah menjadi merah muda pada <b>titik akhir</b>, yang oleh indikator yang baik ditempatkan sangat dekat dengan titik ekuivalen. Di sini titik akhir tercapai pada ${T.Veq.toFixed(2)} mL:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{OH}^-} &= ${T.cB.toFixed(3)}\ \text{M} \times ${(T.Veq / 1000).toFixed(5)}\ \text{L} \\ &= ${(M.TITR_n / 1000).toFixed(5)}\ \text{mol} \\ [\text{HCl}] &= \frac{${(M.TITR_n / 1000).toFixed(5)}\ \text{mol}}{${(T.Va / 1000).toFixed(5)}\ \text{L}} = ${M.TITR_cA.toFixed(4)}\ \text{M}\end{aligned}`)}</div>
      <p>Grafik menunjukkan jumlah mol. Asam yang tersisa (hitam) turun lurus hingga nol pada ${T.Veq.toFixed(2)} mL. Setelah itu, kelebihan OH<sup>−</sup> (biru) menumpuk tanpa ada yang bisa direaksikan.</p>
      <p>Perhatikan perbandingannya. Asam diprotik seperti H<sub>2</sub>SO<sub>4</sub> memerlukan dua OH<sup>−</sup> untuk setiap molekul asam.</p>`,
    cam: { target: [ST.titr - 0.1, 1.4, 0], az: 6, el: 6, dist: 32 }, lit: 'flask', look: {}, scene: 'titr',
    fig: "NaOH ke dalam HCl, sampai titik akhir",
  },
  {
    kicker: '4.7', title: "Jenis-jenis reaksi kimia", sub: "pengendapan, asam–basa, redoks",
    body: `
      <p class="lede">AP Chemistry mengelompokkan reaksi menurut apa yang dipindahkan atau terbentuk: padatan tak larut, proton, atau elektron.</p>
      <table class="data">
        <tr><th>jenis</th><th>yang terjadi</th><th>contoh</th></tr>
        <tr><td>pengendapan</td><td>ion-ion dalam larutan bergabung menjadi padatan tak larut</td><td>${ch("Ag^+ + Cl^- -> AgCl(s)")}</td></tr>
        <tr><td>asam–basa</td><td>proton, H<sup>+</sup>, berpindah dari asam ke basa</td><td>${ch("HCl + NH3 -> NH4^+ + Cl^-")}</td></tr>
        <tr><td>redoks</td><td>elektron berpindah; bilangan oksidasi berubah</td><td>${ch("Zn + Cu^2+ -> Zn^2+ + Cu")}</td></tr>
      </table>
      <p>Gambar menunjukkan pembakaran metana: ${ch("CH4 + 2O2 -> CO2 + 2H2O")}. <b>Pembakaran</b> adalah reaksi redoks. Karbon berubah dari −4 dalam CH<sub>4</sub> menjadi +4 dalam CO<sub>2</sub>, sehingga teroksidasi. Oksigen berubah dari 0 dalam O<sub>2</sub> menjadi −2, sehingga tereduksi.</p>
      <p>Beberapa uji cepat dapat membantu. Jika suatu unsur muncul bebas di satu ruas dan dalam senyawa di ruas lain, reaksinya redoks. Jika padatan terbentuk dari dua larutan dan tidak ada bilangan oksidasi yang berubah, reaksinya pengendapan. Jika H<sup>+</sup> berpindah, seperti saat asam bertemu hidroksida, karbonat, atau amonia, reaksinya asam–basa.</p>`,
    cam: { target: [ST.types, 0.2, 0], az: 20, el: 12, dist: 22 }, lit: 'oxy', look: {}, scene: 'types',
    fig: "Metana terbakar: reaksi redoks",
  },
  {
    kicker: '4.8', title: "Pengantar reaksi asam–basa", sub: "Brønsted–Lowry: proton berpindah",
    body: `
      <p class="lede"><b>Asam Brønsted–Lowry</b> mendonorkan proton (H<sup>+</sup>). <b>Basa Brønsted–Lowry</b> menerima proton, dengan menggunakan pasangan elektron bebas.</p>
      <p>Amonia dalam air:</p>
      <div class="eq">${ch("NH3(aq) + H2O(l) <=> NH4^+(aq) + OH^-(aq)")}</div>
      <p>Air memberikan proton kepada amonia, jadi air adalah asam dan amonia adalah basa. Pasangan elektron bebas nitrogen (cuping biru) menjadi ikatan N–H yang baru. Reaksi baliknya juga merupakan perpindahan proton: NH<sub>4</sub><sup>+</sup> mengembalikannya kepada OH<sup>−</sup>. Panah dua arah menunjukkan bahwa kedua arah terjadi, dan sebenarnya sebagian besar amonia tetap sebagai NH<sub>3</sub>.</p>
      <p>Suatu asam dan basa yang terbentuk setelah asam itu melepas H<sup>+</sup> disebut <b>pasangan asam–basa konjugasi</b>; keduanya berbeda tepat satu H<sup>+</sup>. Di sini pasangannya adalah H<sub>2</sub>O/OH<sup>−</sup> dan NH<sub>4</sub><sup>+</sup>/NH<sub>3</sub>.</p>
      <p>Air juga dapat bertindak sebagai basa. Dengan HCl, air menerima proton: ${ch('HCl(aq) + H2O(l) -> H3O^+(aq) + Cl^-(aq)')}. Spesies yang dapat mendonorkan maupun menerima proton, seperti H<sub>2</sub>O atau HCO<sub>3</sub><sup>−</sup>, bersifat <b>amfoter</b>. Dalam air, “H<sup>+</sup>” berarti H<sub>3</sub>O<sup>+</sup>.</p>`,
    cam: { target: [ST.proton - 0.2, 0.2, 0], az: 10, el: 10, dist: 17 }, lit: 'proton', look: {}, scene: 'proton',
    fig: "Sebuah proton berpindah tangan",
  },
  {
    kicker: '4.9', title: "Reaksi reduksi–oksidasi (redoks)", sub: "elektron berpindah",
    body: `
      <p class="lede"><b>Oksidasi</b> adalah pelepasan elektron. <b>Reduksi</b> adalah penerimaan elektron. Keduanya selalu terjadi bersamaan, dan setiap elektron yang dilepas satu spesies diterima spesies lain.</p>
      <p>Sepotong seng dalam larutan tembaga(II) sulfat yang biru. Setiap atom seng di permukaan memberikan dua elektron kepada ion Cu<sup>2+</sup>. Seng meninggalkan strip sebagai Zn<sup>2+</sup>, dan logam tembaga (tinta pada gambar) tertinggal pada strip:</p>
      <div class="eq">${ch("Zn(s) -> Zn^2+(aq) + 2e^-")}&emsp;oksidasi<br>${ch("Cu^2+(aq) + 2e^- -> Cu(s)")}&emsp;reduksi</div>
      <p>Cu<sup>2+</sup> adalah <b>oksidator</b>: ia mengambil elektron dan tereduksi. Zn adalah <b>reduktor</b>: ia memberikan elektron dan teroksidasi.</p>
      <p><b>Bilangan oksidasi</b> melacak elektron. Bilangan ini hanya pencatatan, bukan muatan sebenarnya. Unsur bebas bernilai 0, dan ion monoatomik sama dengan muatannya. Dalam senyawa, F bernilai −1, H bernilai +1 bersama nonlogam, dan O biasanya −2. Jumlah bilangan oksidasi sama dengan muatan spesies. Dalam MnO<sub>4</sub><sup>−</sup>: Mn + 4(−2) = −1, jadi Mn adalah +7. Oksidasi menaikkan bilangan oksidasi; reduksi menurunkannya.</p>
      <p><b>Menyetarakan dalam suasana asam.</b> Setarakan setiap setengah reaksi untuk atomnya, lalu tambahkan H<sub>2</sub>O untuk menyetarakan O, H<sup>+</sup> untuk menyetarakan H, dan elektron untuk menyetarakan muatan. Lalu kalikan kedua setengah reaksi agar elektronnya saling meniadakan. Mn berubah dari +7 menjadi +2 dan menerima ${M.MNO4.e} e<sup>−</sup>; setiap Fe<sup>2+</sup> melepas satu, jadi diperlukan ${M.MNO4.Fe}:</p>
      <div class="eq">${ch(`MnO4^- + ${M.MNO4.H}H^+ + ${M.MNO4.Fe}Fe^2+ -> Mn^2+ + ${M.MNO4.Fe}Fe^3+ + ${M.MNO4.W}H2O`)}</div>`,
    cam: { target: [ST.redox + 0.6, 0.0, 0], az: 16, el: 10, dist: 23 }, lit: 'electrons', look: {}, scene: 'redox',
    fig: "Seng memberikan elektron kepada tembaga(II)",
  },
];

const P = x => `${Math.round(100 * x)}%`;
export const PLATES = {
  ice: { text: "Es batu yang mencair dalam air. Molekulnya tetap H₂O; hanya susunannya yang berubah dari kisi kaku menjadi cairan. Pembekuan membalikkannya: perubahan fisika.", facts: s => [['melted', P(M.evid(s.c))], ['substance', "H₂O sebelum dan sesudah"]] },
  mg: { text: "Pita magnesium dalam asam klorida. Logamnya menghilang karena atom Mg menjadi ion Mg²⁺ dalam larutan, zat baru: perubahan kimia (dan juga reaksi redoks).", facts: s => [['reacted', P(M.evid(s.c))], ["H₂ yang dilepaskan", `${(1000 * M.GAS_nH2 * M.evid(s.c)).toFixed(1)} mmol ${(1000 * M.GAS_nH2).toFixed(1)}`]] },
  bubbles: { text: "Gas hidrogen, hasil reaksi. Terbentuknya gas merupakan bukti adanya reaksi, tetapi bukan bukti pasti: air mendidih pun bergelembung. Di sini gasnya adalah zat baru, H₂.", facts: () => [['gas', 'H₂'], ['from', `${M.GAS.mMg} g Mg`], ["volume pada 298 K, 1 atm", `${M.GAS_V.toFixed(3)} L`]] },
  precip: { text: "Ag⁺ dan Cl⁻, ion-ion yang bereaksi. Keduanya bertemu dan mengunci menjadi padatan AgCl yang mengendap. Persamaan ion bersihnya adalah Ag⁺(aq) + Cl⁻(aq) → AgCl(s).", facts: s => [["unit AgCl yang terbentuk", `${M.paired(s.c)} of ${M.IONIC.pairs}`]] },
  spect: { text: "Na⁺ dan NO₃⁻ adalah ion penonton. Keduanya ada dalam larutan sebelum dan sesudah reaksi, tidak berubah, sehingga hilang dari persamaan ion bersih.", facts: () => [['Na⁺', `${M.IONIC.pairs}, bebas sepanjang reaksi`], ['NO₃⁻', `${M.IONIC.pairs}, bebas sepanjang reaksi`]] },
  co: { text: "Molekul karbon monoksida. Masing-masing mempertahankan C dan O-nya dan mendapat satu atom O lagi dari O₂.", facts: s => [["CO₂ yang terbentuk", `${M.formed(s.c, M.MIX_CO2)} of ${M.MIX_CO2}`], ["atom C", `${M.MIX.co} sebelum dan sesudah`]] },
  o2: { text: "Molekul oksigen. Setiap O₂ terpisah; kedua atomnya bergabung dengan dua molekul CO yang berbeda. Itulah sebabnya satu O₂ berpasangan dengan dua CO dalam persamaan.", facts: () => [["atom O", `${M.MIX.co + 2 * M.MIX.o2} sebelum, ${2 * M.MIX_CO2} sesudah`], ["perbandingan CO : O₂ : CO₂", '2 : 1 : 2']] },
  boil: { text: "Air mendidih. Seluruh molekul H₂O meninggalkan cairan; ikatan hidrogen di antaranya diatasi dan tidak ada ikatan kovalen yang putus. Perubahan fisika.", facts: s => [["dalam uap", `${M.formed(s.c, M.PHASE.boil)} of ${M.PHASE.boil}`], ["ΔH penguapan", `${M.PHASE_E.vap} kJ/mol`]] },
  split: { text: "Air terurai (seperti pada elektrolisis). Ikatan O–H putus dan ikatan H–H serta O=O terbentuk: zat baru, perubahan kimia.", facts: s => [["produk yang terbentuk", `${M.formed(s.c, 6)} dari 6 (4 H₂, 2 O₂)`], ["entalpi ikatan O–H", `${M.PHASE_E.OH} kJ/mol`]] },
  n2: { text: "Nitrogen yang bereaksi. Setiap N₂ menyediakan N untuk dua NH₃.", facts: s => { const k = M.formed(s.c, M.LIMIT_NH3); return [["NH₃ yang terbentuk", `${k} of ${M.LIMIT_NH3}`], ["N₂ yang terpakai", `${k / 2}`]]; } },
  h2: { text: "Hidrogen, pereaksi pembatas. Tiga H₂ untuk setiap N₂ berarti sembilan H₂ hanya cukup untuk tiga N₂.", facts: s => { const k = M.formed(s.c, M.LIMIT_NH3); return [["H₂ yang terpakai", `${1.5 * k} of ${M.LIMIT.h2}`], ["dibutuhkan untuk keempat N₂", `${3 * M.LIMIT.n2}`]]; } },
  excess: { text: "Pereaksi berlebih: satu N₂ tersisa setelah hidrogen habis. Jumlah produk ditentukan oleh pereaksi pembatas, bukan oleh yang ini.", facts: () => [["sisa", `${M.LIMIT_N2_LEFT} N₂`], ["dalam contoh gram", `${M.STO_left.toFixed(1)} g N₂`]] },
  burette: { text: `Buret mengalirkan titran, NaOH ${M.TITR.cB.toFixed(3)} M, dan dibaca hingga 0.01 mL. Volume yang terpakai adalah pembacaan akhir dikurangi pembacaan awal.`, facts: s => { const v = M.titrV(s.c); return [["NaOH ditambahkan", `${v.toFixed(2)} mL`], ["OH⁻ yang ditambahkan", `${(M.TITR.cB * v).toFixed(3)} mmol`]]; } },
  flask: { text: `Analit: ${M.TITR.Va.toFixed(2)} mL HCl dengan fenolftalein, yang tak berwarna dalam asam dan merah muda dalam basa. Indikator ini berubah warna pada titik akhir.`, facts: s => { const v = M.titrV(s.c); return [["H⁺ yang tersisa", `${M.acidLeft(v).toFixed(3)} mmol`], ['colour', v >= M.TITR.Veq ? 'pink' : 'colourless'], ['[HCl]', `${M.TITR_cA.toFixed(4)} M`]]; } },
  titgraph: { text: "Mol terhadap volume basa. Asam berkurang 0.100 mmol setiap mL yang ditambahkan dan mencapai nol pada titik ekuivalen; setelah itu, OH⁻ menumpuk.", facts: s => { const v = M.titrV(s.c); return [['V', `${v.toFixed(2)} mL`], ["asam yang tersisa", `${M.acidLeft(v).toFixed(3)} mmol`], ["OH⁻ berlebih", `${M.baseXs(v).toFixed(3)} mmol`]]; } },
  ch4: { text: "Metana, bahan bakarnya. Karbonnya dioksidasi, dari −4 menjadi +4; hidrogennya tetap +1 dan berakhir dalam air.", facts: s => [["produk yang terbentuk", `${M.formed(s.c, M.TYPES_N)} of ${M.TYPES_N}`], ['C', '−4 → +4']] },
  oxy: { text: "Oksigen, oksidator. Setiap atom O berubah dari 0 dalam O₂ menjadi −2 dalam CO₂ atau H₂O: ia tereduksi.", facts: () => [['O', '0 → −2'], ["O₂ per CH₄", '2']] },
  water: { text: "Air sebagai asam: ia mendonorkan H⁺ kepada amonia dan menjadi basa konjugasinya, OH⁻.", facts: s => [['now', M.hop(s.c) < 0.5 ? 'H₂O' : 'OH⁻'], ['pair', "H₂O / OH⁻"]] },
  ammonia: { text: "Amonia sebagai basa: pasangan elektron bebas pada N menerima H⁺, membentuk asam konjugasi NH₄⁺.", facts: s => [['now', M.hop(s.c) < 0.5 ? 'NH₃' : 'NH₄⁺'], ['pair', "NH₄⁺ / NH₃"]] },
  proton: { text: "Proton, H⁺: atom hidrogen tanpa elektronnya. Reaksi asam–basa Brønsted–Lowry adalah perpindahannya dari satu spesies ke spesies lain, ke kedua arah.", facts: s => [['on', M.hop(s.c) < 0.5 ? 'H₂O' : 'NH₃']] },
  zinc: { text: "Logam seng, reduktor. Setiap atom di permukaan melepas dua elektron dan meninggalkan logam sebagai Zn²⁺(aq): teroksidasi, 0 → +2.", facts: s => [["Zn²⁺ yang terbentuk", `${M.redoxDone(s.c)}`]] },
  copper: { text: "Ion tembaga(II), oksidator (membuat larutan berwarna biru). Masing-masing menerima dua elektron dan menjadi logam tembaga: tereduksi, +2 → 0.", facts: s => [["Cu yang mengendap", `${M.redoxDone(s.c)}`]] },
  electrons: { text: "Elektron berpindah langsung dari Zn ke Cu²⁺ di tempat keduanya bersentuhan: dua dilepas oleh setiap Zn, dua diterima oleh setiap Cu²⁺, sehingga jumlahnya selalu sama.", facts: s => [["elektron yang berpindah", `${2 * M.redoxDone(s.c)}`]] },
};
