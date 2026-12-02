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
    kicker: "Bab 4", title: "Tindak balas kimia", sub: "persamaan dan stoikiometri",
    body: `
      <p class="lede">Dalam tindak balas kimia, ikatan terputus dan ikatan baharu terbentuk, maka atom berakhir dalam bahan baharu. Tiada atom dicipta atau dimusnahkan: atom yang sama hanya disusun semula.</p>
      <p>Dalam kotak, molekul nitrogen dan hidrogen menjadi ammonia. Persamaan seimbang, ${ch("N2 + 3H2 -> 2NH3")}, menyatakan satu N<sub>2</sub> bertindak balas dengan tiga H<sub>2</sub> untuk menghasilkan dua NH<sub>3</sub>. Kotak bermula dengan ${M.LIMIT.n2} N<sub>2</sub> dan ${M.LIMIT.h2} H<sub>2</sub>. Hidrogen habis selepas ${M.LIMIT_NH3} NH<sub>3</sub> terbentuk, dan ${M.LIMIT_N2_LEFT} N<sub>2</sub> tinggal tanpa apa-apa untuk bertindak balas.</p>
      <p>Bab ini membezakan perubahan kimia daripada perubahan fizik, menulis tindak balas sebagai ion yang benar-benar bertindak balas, dan membaca gambar rajah zarah. Ia menggunakan pekali persamaan untuk mengira kuantiti, dalam gram, dalam liter gas dan dalam pentitratan. Ia diakhiri dengan tiga jenis tindak balas dalam peperiksaan AP: pemendakan, asid–bes (proton berpindah) dan redoks (elektron berpindah).</p>`,
    cam: { target: [ST.limit, 0.2, 0], az: 22, el: 12, dist: 27 }, lit: 'excess', look: {}, scene: 'limit',
    fig: "Nitrogen dan hidrogen menghasilkan ammonia",
  },
  {
    kicker: '4.1', title: "Bukti berlakunya tindak balas", sub: "bahan baharu, atau bahan yang sama yang berubah",
    body: `
      <p class="lede"><b>Perubahan fizik</b> mengubah bentuk sesuatu bahan, seperti keadaan, rupa atau saiznya, tetapi bukan identitinya. <b>Perubahan kimia</b> menghasilkan bahan baharu dengan sifat baharu.</p>
      <p>Dalam bikar kiri, ais mencair. Air cecair masih H<sub>2</sub>O, dan membekukannya akan memulangkan ais. Dalam bikar kanan, pita magnesium berbuih dalam asid hidroklorik dan perlahan-lahan hilang. Gelembung itu ialah hidrogen, gas yang tiada sebelum ini: ${ch('Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)')}.</p>
      <p>Tanda-tanda bahawa tindak balas mungkin berlaku ialah gas, pepejal terbentuk daripada dua larutan (<b>mendakan</b>), perubahan warna, cahaya, atau perubahan suhu. Setiap tanda juga ada rupa serupa yang fizik, jadi tiada satu pemerhatian pun yang membuktikan tindak balas. Buktinya ialah bahan baharu.</p>
      <table class="data">
        <tr><th>pemerhatian</th><th>perubahan kimia</th><th>rupa serupa yang fizik</th></tr>
        <tr><td>gas terbentuk</td><td>Mg dalam asid menghasilkan H<sub>2</sub></td><td>air mendidih</td></tr>
        <tr><td>pepejal terbentuk</td><td>Ag<sup>+</sup> + Cl<sup>−</sup> menghasilkan AgCl</td><td>garam menghablur apabila air tersejat</td></tr>
        <tr><td>suhu berubah</td><td>metana terbakar</td><td>stim terpeluwap dan memanaskan persekitarannya</td></tr>
        <tr><td>warna berubah</td><td>Cu<sup>2+</sup> biru pudar apabila zink bertindak balas dengannya</td><td>iodin pepejal kelabu menyublim menjadi wap ungu</td></tr>
      </table>`,
    cam: { target: [ST.evid, 0.2, 0], az: 14, el: 10, dist: 19 }, lit: 'mg', look: {}, scene: 'evid',
    fig: "Melebur dan berbuih",
  },
  {
    kicker: '4.2', title: "Persamaan ion bersih", sub: "hanya ion yang bertindak balas",
    body: `
      <p class="lede">Banyak tindak balas berlaku antara ion dalam air. Persamaan ion bersih hanya menunjukkan ion yang berubah.</p>
      <p>Mencampurkan larutan argentum nitrat dan natrium klorida menghasilkan pepejal putih. <b>Persamaan molekul</b> menulis setiap sebatian secara penuh:</p>
      <div class="eq">${ch("AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)")}</div>
      <p>Sebatian ion larut, asid kuat dan bes kuat ialah <b>elektrolit kuat</b>: dalam air, semuanya wujud sebagai ion berasingan. <b>Persamaan ion lengkap</b> menulisnya dengan cara itu:</p>
      <div class="eq">${ch("Ag^+(aq) + NO3^-(aq) + Na^+(aq) + Cl^-(aq) -> AgCl(s) + Na^+(aq) + NO3^-(aq)")}</div>
      <p>Na<sup>+</sup> dan NO<sub>3</sub><sup>−</sup> muncul tanpa berubah pada kedua-dua belah. <b>Ion pemerhati</b> ini saling membatalkan, lalu tinggal <b>persamaan ion bersih</b>:</p>
      <div class="eq">${ch("Ag^+(aq) + Cl^-(aq) -> AgCl(s)")}</div>
      <p>Dalam rajah, Ag<sup>+</sup> merah dan Cl<sup>−</sup> dakwat berpasangan dan mendap sebagai kekisi. Na<sup>+</sup> biru dan NO<sub>3</sub><sup>−</sup> kertas terus hanyut.</p>
      <p>Tulis sebagai formula penuh apa-apa yang bukan elektrolit kuat dalam larutan: pepejal, cecair, gas, serta asid dan bes lemah. Bagi asid asetik dengan natrium hidroksida, persamaan ion bersihnya ialah ${ch("CH3COOH(aq) + OH^-(aq) -> CH3COO^-(aq) + H2O(l)")}. Semua garam Na<sup>+</sup>, K<sup>+</sup>, NH<sub>4</sub><sup>+</sup> dan NO<sub>3</sub><sup>−</sup> larut; peperiksaan memberikan kelarutan lain yang anda perlukan. Persamaan ion bersih mesti seimbang dari segi atom dan cas.</p>`,
    cam: { target: [ST.ionic, 0.1, 0], az: 12, el: 12, dist: 20 }, lit: 'precip', look: {}, scene: 'ionic',
    fig: "Mendakan terbentuk; ion penonton terapung",
  },
  {
    kicker: '4.3', title: "Perwakilan tindak balas", sub: "gambar rajah zarah dan persamaan seimbang",
    body: `
      <p class="lede">Persamaan seimbang dan gambar rajah zarah menunjukkan perkara yang sama: zarah mana yang bertindak balas, dalam nisbah berapa, dan setiap atom masih ada selepas itu.</p>
      <p>Karbon monoksida terbakar: ${ch("2CO(g) + O2(g) -> 2CO2(g)")}. Pekali ialah nisbah zarah, 2 : 1 : 2, jadi kotak itu mengandungi ${M.MIX.co} CO dan ${M.MIX.o2} O<sub>2</sub> dan menghasilkan ${M.MIX_CO2} CO<sub>2</sub>. Setiap O<sub>2</sub> berpecah, dan dua atomnya pergi ke dua molekul CO<sub>2</sub> yang berbeza.</p>
      <table class="data">
        <tr><th></th><th>atom C</th><th>atom O</th></tr>
        <tr><td>sebelum: ${M.MIX.co} CO + ${M.MIX.o2} O<sub>2</sub></td><td>${M.MIX.co}</td><td>${M.MIX.co + 2 * M.MIX.o2}</td></tr>
        <tr><td>selepas: ${M.MIX_CO2} CO<sub>2</sub></td><td>${M.MIX_CO2}</td><td>${2 * M.MIX_CO2}</td></tr>
      </table>
      <p>Oleh sebab atom terabadi, jisim juga terabadi. ${M.MIX.co} mol CO dan ${M.MIX.o2} mol O<sub>2</sub> berjisim ${M.MIX.co} × ${m('CO')} + ${M.MIX.o2} × ${m('O2')} = ${M.MIX_MASS.before.toFixed(2)} g. ${M.MIX_CO2} mol CO<sub>2</sub> berjisim ${M.MIX_CO2} × ${m('CO2')} = ${M.MIX_MASS.after.toFixed(2)} g.</p>
      <p>Untuk mengimbangkan persamaan, ubah pekali sahaja dan gunakan nombor bulat terkecil. Mengubah subskrip mengubah bahan: CO<sub>2</sub> bukan CO. Dalam gambar rajah zarah, lukis hasil dengan atom yang sama, dan sertakan sebarang bahan tindak balas yang berlebihan.</p>`,
    cam: { target: [ST.mix, 0.2, 0], az: 18, el: 12, dist: 22 }, lit: 'o2', look: {}, scene: 'mix',
    fig: "2CO + O₂ → 2CO₂, atom demi atom",
  },
  {
    kicker: '4.4', title: "Perubahan fizik dan kimia", sub: "tarikan antara zarah, atau ikatan di dalamnya",
    body: `
      <p class="lede">Pada peringkat zarah, <b>proses kimia</b> memutuskan dan membentuk ikatan kimia. <b>Proses fizik</b>, seperti perubahan fasa, hanya mengubah tarikan antara zarah.</p>
      <p>Di sebelah kiri, air mendidih. Setiap molekul H<sub>2</sub>O meninggalkan cecair secara utuh: ikatan hidrogen antara molekul diatasi, dan setiap ikatan O–H kekal. Di sebelah kanan, air terurai, ${ch("2H2O -> 2H2 + O2")}. Ikatan O–H putus, dan ikatan H–H serta O=O terbentuk.</p>
      <p>Tenaga menunjukkan perbezaannya. Pengewapan satu mol air memerlukan ${M.PHASE_E.vap} kJ. Memutuskan kedua-dua ikatan O–H dalam satu mol molekul air memerlukan kira-kira 2 × ${M.PHASE_E.OH} = ${2 * M.PHASE_E.OH} kJ, lebih dua puluh kali ganda. Ikatan dalam molekul jauh lebih kuat daripada tarikan antara molekul.</p>
      <p>Sesetengah proses tidak jelas. Apabila NaCl larut, ikatan ion antara Na<sup>+</sup> dan Cl<sup>−</sup> putus dan tarikan ion–dipol baharu kepada air terbentuk. Anda boleh berhujah bahawa ini perubahan fizik, kerana menyejat air memulangkan NaCl, atau perubahan kimia, kerana ikatan putus. Jawapan yang baik memberikan hujah, bukan sekadar label.</p>`,
    cam: { target: [ST.phase, 0.2, 0], az: 6, el: 10, dist: 31 }, lit: 'split', look: {}, scene: 'phase',
    fig: "Mendidih dan menguraikan air",
  },
  {
    kicker: '4.5', title: "Stoikiometri", sub: "kuantiti daripada nisbah mol",
    body: `
      <p class="lede">Pekali persamaan seimbang ialah nisbah mol. Untuk mencari satu kuantiti daripada yang lain, ikut mol: jisim → mol → nisbah → mol → jisim.</p>
      <p><b>Bahan tindak balas penghad.</b> ${S.mN2.toFixed(1)} g N<sub>2</sub> dan ${S.mH2.toFixed(2)} g H<sub>2</sub> bertindak balas: ${ch("N2 + 3H2 -> 2NH3")}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{N}_2} &= \frac{${S.mN2.toFixed(1)}\ \text{g}}{${m('N2')}\ \text{g/mol}} = ${M.STO_n.N2.toFixed(3)}\ \text{mol} \\ n_{\text{H}_2} &= \frac{${S.mH2.toFixed(2)}\ \text{g}}{${m('H2')}\ \text{g/mol}} = ${M.STO_n.H2.toFixed(3)}\ \text{mol}\end{aligned}`)}</div>
      <p>N<sub>2</sub> itu memerlukan 3 × ${M.STO_n.N2.toFixed(3)} = ${M.STO_need.toFixed(3)} mol H<sub>2</sub>, dan hanya ${M.STO_n.H2.toFixed(3)} mol yang ada. H<sub>2</sub> ialah <b>bahan tindak balas penghad</b>: ia habis dahulu dan menentukan jumlah hasil yang terbentuk. N<sub>2</sub> <b>berlebihan</b>, seperti molekul yang tertinggal dalam kotak.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{NH}_3} &= ${M.STO_n.H2.toFixed(3)} \times \tfrac{2}{3} = ${M.STO_nNH3.toFixed(3)}\ \text{mol} \\ m_{\text{NH}_3} &= ${M.STO_nNH3.toFixed(3)} \times ${m('NH3')} = ${M.STO_mNH3.toFixed(1)}\ \text{g}\end{aligned}`)}</div>
      <p>${M.STO_mNH3.toFixed(1)} g ialah <b>hasil teori</b>. Jika ${S.actual.toFixed(1)} g benar-benar dikumpulkan, <b>peratus hasil</b> ialah ${S.actual.toFixed(1)}/${M.STO_mNH3.toFixed(1)} × 100 = ${M.STO_pct.toFixed(1)}%. Bakinya: ${M.STO_left.toFixed(1)} g N<sub>2</sub>.</p>
      <p><b>Dengan gas.</b> ${G.mMg} g Mg daripada halaman 4.1 ialah ${M.GAS_nH2.toFixed(4)} mol, dan menghasilkan ${M.GAS_nH2.toFixed(4)} mol H<sub>2</sub> (1 : 1). Pada ${G.T} K dan ${G.P.toFixed(2)} atm, ${tex.inline(String.raw`V = nRT/P = ${sf(M.GAS_V)}\ \text{L}`)}. Bagi larutan, mol = kemolaran × isi padu dalam liter.</p>`,
    cam: { target: [ST.limit, 0.2, 0], az: -12, el: 8, dist: 22 }, lit: 'excess', look: {}, scene: 'limit',
    fig: "Hidrogen habis dahulu",
  },
  {
    kicker: '4.6', title: "Pengenalan kepada pentitratan", sub: "menentukan kepekatan",
    body: `
      <p class="lede"><b>Pentitratan</b> mencari kuantiti suatu bahan, iaitu <b>analit</b>, dengan menambah larutan berkepekatan diketahui, iaitu <b>titran</b>, sehingga ia bertindak balas tepat-tepat.</p>
      <p>Buret mengandungi NaOH ${T.cB.toFixed(3)} M. Kelalang mengandungi ${T.Va.toFixed(2)} mL HCl berkepekatan tidak diketahui, dengan beberapa titik penunjuk fenolftalein. Setiap titik bes meneutralkan sedikit asid: ${ch("H^+(aq) + OH^-(aq) -> H2O(l)")}.</p>
      <p><b>Titik kesetaraan</b> dicapai apabila mol OH<sup>−</sup> yang ditambah sama dengan mol H<sup>+</sup> yang ada dalam kelalang. Penunjuk bertukar merah jambu pada <b>takat akhir</b>, yang diletakkan oleh penunjuk yang baik sangat hampir dengan titik kesetaraan. Di sini takat akhir dicapai pada ${T.Veq.toFixed(2)} mL:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{OH}^-} &= ${T.cB.toFixed(3)}\ \text{M} \times ${(T.Veq / 1000).toFixed(5)}\ \text{L} \\ &= ${(M.TITR_n / 1000).toFixed(5)}\ \text{mol} \\ [\text{HCl}] &= \frac{${(M.TITR_n / 1000).toFixed(5)}\ \text{mol}}{${(T.Va / 1000).toFixed(5)}\ \text{L}} = ${M.TITR_cA.toFixed(4)}\ \text{M}\end{aligned}`)}</div>
      <p>Graf menunjukkan mol. Asid yang tinggal (dakwat) menurun secara garis lurus kepada sifar pada ${T.Veq.toFixed(2)} mL. Selepas itu, lebihan OH<sup>−</sup> (biru) terkumpul tanpa apa-apa untuk bertindak balas.</p>
      <p>Perhatikan nisbahnya. Asid diprotik seperti H<sub>2</sub>SO<sub>4</sub> memerlukan dua OH<sup>−</sup> bagi setiap molekul asid.</p>`,
    cam: { target: [ST.titr - 0.1, 1.4, 0], az: 6, el: 6, dist: 32 }, lit: 'flask', look: {}, scene: 'titr',
    fig: "NaOH ke dalam HCl, hingga takat akhir",
  },
  {
    kicker: '4.7', title: "Jenis tindak balas kimia", sub: "pemendakan, asid–bes, redoks",
    body: `
      <p class="lede">AP Chemistry mengelaskan tindak balas mengikut apa yang dipindahkan atau dibentuk: pepejal tak larut, proton, atau elektron.</p>
      <table class="data">
        <tr><th>jenis</th><th>apa yang berlaku</th><th>contoh</th></tr>
        <tr><td>pemendakan</td><td>ion dalam larutan bergabung menjadi pepejal tak larut</td><td>${ch("Ag^+ + Cl^- -> AgCl(s)")}</td></tr>
        <tr><td>asid–bes</td><td>proton, H<sup>+</sup>, berpindah daripada asid kepada bes</td><td>${ch("HCl + NH3 -> NH4^+ + Cl^-")}</td></tr>
        <tr><td>redoks</td><td>elektron berpindah; nombor pengoksidaan berubah</td><td>${ch("Zn + Cu^2+ -> Zn^2+ + Cu")}</td></tr>
      </table>
      <p>Rajah ini membakar metana: ${ch("CH4 + 2O2 -> CO2 + 2H2O")}. <b>Pembakaran</b> ialah tindak balas redoks. Karbon berubah daripada −4 dalam CH<sub>4</sub> kepada +4 dalam CO<sub>2</sub>, jadi ia dioksidakan. Oksigen berubah daripada 0 dalam O<sub>2</sub> kepada −2, jadi ia diturunkan.</p>
      <p>Beberapa ujian pantas membantu. Jika suatu unsur muncul tidak bergabung pada satu belah dan dalam sebatian pada belah lain, tindak balas itu redoks. Jika pepejal terbentuk daripada dua larutan dan tiada nombor pengoksidaan berubah, ia pemendakan. Jika H<sup>+</sup> berpindah, seperti apabila asid bertemu hidroksida, karbonat atau ammonia, ia asid–bes.</p>`,
    cam: { target: [ST.types, 0.2, 0], az: 20, el: 12, dist: 22 }, lit: 'oxy', look: {}, scene: 'types',
    fig: "Metana terbakar: satu tindak balas redoks",
  },
  {
    kicker: '4.8', title: "Pengenalan kepada tindak balas asid–bes", sub: "Brønsted–Lowry: proton berpindah tangan",
    body: `
      <p class="lede"><b>Asid Brønsted–Lowry</b> menderma proton (H<sup>+</sup>). <b>Bes Brønsted–Lowry</b> menerima proton, dengan menggunakan pasangan elektron tunggal.</p>
      <p>Ammonia dalam air:</p>
      <div class="eq">${ch("NH3(aq) + H2O(l) <=> NH4^+(aq) + OH^-(aq)")}</div>
      <p>Air memberikan proton kepada ammonia, jadi air ialah asid dan ammonia ialah bes. Pasangan elektron tunggal nitrogen (cuping biru) menjadi ikatan N–H yang baharu. Tindak balas songsang juga ialah pemindahan proton: NH<sub>4</sub><sup>+</sup> memulangkannya kepada OH<sup>−</sup>. Anak panah dua hala menunjukkan bahawa kedua-dua arah berlaku, dan sebenarnya kebanyakan ammonia kekal sebagai NH<sub>3</sub>.</p>
      <p>Suatu asid dan bes yang terhasil selepas kehilangan H<sup>+</sup> ialah <b>pasangan asid–bes konjugat</b>; kedua-duanya berbeza tepat satu H<sup>+</sup>. Di sini pasangannya ialah H<sub>2</sub>O/OH<sup>−</sup> dan NH<sub>4</sub><sup>+</sup>/NH<sub>3</sub>.</p>
      <p>Air juga boleh bertindak sebagai bes. Dengan HCl, air menerima proton: ${ch('HCl(aq) + H2O(l) -> H3O^+(aq) + Cl^-(aq)')}. Spesies yang boleh menderma atau menerima proton, seperti H<sub>2</sub>O atau HCO<sub>3</sub><sup>−</sup>, bersifat <b>amfoterik</b>. Dalam air, “H<sup>+</sup>” bermaksud H<sub>3</sub>O<sup>+</sup>.</p>`,
    cam: { target: [ST.proton - 0.2, 0.2, 0], az: 10, el: 10, dist: 17 }, lit: 'proton', look: {}, scene: 'proton',
    fig: "Satu proton bertukar tangan",
  },
  {
    kicker: '4.9', title: "Tindak balas pengoksidaan–penurunan (redoks)", sub: "elektron berpindah tangan",
    body: `
      <p class="lede"><b>Pengoksidaan</b> ialah kehilangan elektron. <b>Penurunan</b> ialah penerimaan elektron. Kedua-duanya sentiasa berlaku serentak, dan setiap elektron yang hilang daripada satu spesies diterima oleh spesies lain.</p>
      <p>Sekeping zink dalam larutan kuprum(II) sulfat yang biru. Setiap atom zink pada permukaan memberikan dua elektron kepada satu ion Cu<sup>2+</sup>. Zink meninggalkan kepingan sebagai Zn<sup>2+</sup>, dan logam kuprum (dakwat dalam rajah) tertinggal pada kepingan:</p>
      <div class="eq">${ch("Zn(s) -> Zn^2+(aq) + 2e^-")}&emsp;pengoksidaan<br>${ch("Cu^2+(aq) + 2e^- -> Cu(s)")}&emsp;penurunan</div>
      <p>Cu<sup>2+</sup> ialah <b>agen pengoksidaan</b>: ia mengambil elektron dan diturunkan. Zn ialah <b>agen penurunan</b>: ia memberikan elektron dan dioksidakan.</p>
      <p><b>Nombor pengoksidaan</b> menjejak elektron. Ia hanya untuk pengiraan, bukan cas sebenar. Unsur yang tidak bergabung ialah 0, dan ion monoatom sama dengan casnya. Dalam sebatian, F ialah −1, H ialah +1 dengan bukan logam, dan O biasanya −2. Nombor-nombor itu berjumlah cas spesies tersebut. Dalam MnO<sub>4</sub><sup>−</sup>: Mn + 4(−2) = −1, jadi Mn ialah +7. Pengoksidaan menaikkan nombor pengoksidaan; penurunan merendahkannya.</p>
      <p><b>Mengimbangkan dalam asid.</b> Imbangkan setiap setengah tindak balas untuk atomnya, kemudian tambah H<sub>2</sub>O untuk mengimbangkan O, H<sup>+</sup> untuk mengimbangkan H, dan elektron untuk mengimbangkan cas. Kemudian darabkan kedua-dua setengah supaya elektron saling batal. Mn berubah daripada +7 kepada +2 dan mengambil ${M.MNO4.e} e<sup>−</sup>; setiap Fe<sup>2+</sup> memberikan satu, jadi ${M.MNO4.Fe} diperlukan:</p>
      <div class="eq">${ch(`MnO4^- + ${M.MNO4.H}H^+ + ${M.MNO4.Fe}Fe^2+ -> Mn^2+ + ${M.MNO4.Fe}Fe^3+ + ${M.MNO4.W}H2O`)}</div>`,
    cam: { target: [ST.redox + 0.6, 0.0, 0], az: 16, el: 10, dist: 23 }, lit: 'electrons', look: {}, scene: 'redox',
    fig: "Zink memberi elektron kepada kuprum(II)",
  },
];

const P = x => `${Math.round(100 * x)}%`;
export const PLATES = {
  ice: { text: "Seketul ais mencair dalam air. Molekulnya kekal H₂O; hanya susunannya yang berubah daripada kekisi tegar kepada cecair. Pembekuan membalikkannya: perubahan fizikal.", facts: s => [['melted', P(M.evid(s.c))], ['substance', "H₂O sebelum dan selepas"]] },
  mg: { text: "Pita magnesium dalam asid hidroklorik. Logam itu hilang kerana atom Mg menjadi ion Mg²⁺ dalam larutan, bahan baharu: perubahan kimia (dan tindak balas redoks).", facts: s => [['reacted', P(M.evid(s.c))], ["H₂ dibebaskan", `${(1000 * M.GAS_nH2 * M.evid(s.c)).toFixed(1)} mmol ${(1000 * M.GAS_nH2).toFixed(1)}`]] },
  bubbles: { text: "Gas hidrogen, dihasilkan oleh tindak balas. Pembentukan gas ialah bukti tindak balas, tetapi bukan pengesahan: air mendidih juga berbuih. Di sini gas itu bahan baharu, H₂.", facts: () => [['gas', 'H₂'], ['from', `${M.GAS.mMg} g Mg`], ["isi padu pada 298 K, 1 atm", `${M.GAS_V.toFixed(3)} L`]] },
  precip: { text: "Ag⁺ dan Cl⁻, ion yang bertindak balas. Kedua-duanya bertemu dan terkunci menjadi pepejal AgCl, yang termendap. Persamaan ion bersih ialah Ag⁺(aq) + Cl⁻(aq) → AgCl(s).", facts: s => [["unit AgCl terbentuk", `${M.paired(s.c)} of ${M.IONIC.pairs}`]] },
  spect: { text: "Na⁺ dan NO₃⁻ ialah ion penonton. Ia berada dalam larutan sebelum dan selepas tindak balas, tidak berubah, jadi ia saling batal daripada persamaan ion bersih.", facts: () => [['Na⁺', `${M.IONIC.pairs}, bebas sepanjang masa`], ['NO₃⁻', `${M.IONIC.pairs}, bebas sepanjang masa`]] },
  co: { text: "Molekul karbon monoksida. Setiap satu mengekalkan C dan O-nya dan mendapat satu lagi atom O daripada O₂.", facts: s => [["CO₂ terbentuk", `${M.formed(s.c, M.MIX_CO2)} of ${M.MIX_CO2}`], ["atom C", `${M.MIX.co} sebelum dan selepas`]] },
  o2: { text: "Molekul oksigen. Setiap O₂ berpecah; dua atomnya bergabung dengan dua molekul CO yang berbeza. Itulah sebabnya satu O₂ bersama dua CO dalam persamaan.", facts: () => [["atom O", `${M.MIX.co + 2 * M.MIX.o2} sebelum, ${2 * M.MIX_CO2} selepas`], ["nisbah CO : O₂ : CO₂", '2 : 1 : 2']] },
  boil: { text: "Air mendidih. Molekul H₂O yang utuh meninggalkan cecair; ikatan hidrogen antara molekul diatasi dan tiada ikatan kovalen yang putus. Perubahan fizikal.", facts: s => [["dalam wap", `${M.formed(s.c, M.PHASE.boil)} of ${M.PHASE.boil}`], ["ΔH pengewapan", `${M.PHASE_E.vap} kJ/mol`]] },
  split: { text: "Air terurai (seperti dalam elektrolisis). Ikatan O–H putus dan ikatan H–H serta O=O terbentuk: bahan baharu, perubahan kimia.", facts: s => [["hasil tindak balas terbentuk", `${M.formed(s.c, 6)} daripada 6 (4 H₂, 2 O₂)`], ["entalpi ikatan O–H", `${M.PHASE_E.OH} kJ/mol`]] },
  n2: { text: "Nitrogen yang bertindak balas. Setiap N₂ membekalkan N untuk dua NH₃.", facts: s => { const k = M.formed(s.c, M.LIMIT_NH3); return [["NH₃ terbentuk", `${k} of ${M.LIMIT_NH3}`], ["N₂ digunakan", `${k / 2}`]]; } },
  h2: { text: "Hidrogen, bahan tindak balas pengehad. Tiga H₂ bagi setiap N₂ bermakna sembilan H₂ hanya cukup untuk tiga N₂.", facts: s => { const k = M.formed(s.c, M.LIMIT_NH3); return [["H₂ digunakan", `${1.5 * k} of ${M.LIMIT.h2}`], ["diperlukan untuk kesemua empat N₂", `${3 * M.LIMIT.n2}`]]; } },
  excess: { text: "Bahan tindak balas berlebihan: satu N₂ tersisa selepas hidrogen habis. Jumlah hasil ditentukan oleh bahan tindak balas pengehad, bukan yang ini.", facts: () => [["berlebihan", `${M.LIMIT_N2_LEFT} N₂`], ["dalam contoh gram", `${M.STO_left.toFixed(1)} g N₂`]] },
  burette: { text: `Buret menyalurkan titran, ${M.TITR.cB.toFixed(3)} M NaOH, dan dibaca hingga 0.01 mL. Isi padu yang digunakan ialah bacaan akhir tolak bacaan awal.`, facts: s => { const v = M.titrV(s.c); return [["NaOH ditambah", `${v.toFixed(2)} mL`], ["OH⁻ ditambah", `${(M.TITR.cB * v).toFixed(3)} mmol`]]; } },
  flask: { text: `Analit: ${M.TITR.Va.toFixed(2)} mL HCl dengan fenolftalein, yang tidak berwarna dalam asid dan merah jambu dalam bes. Ia berubah warna pada takat akhir.`, facts: s => { const v = M.titrV(s.c); return [["H⁺ tinggal", `${M.acidLeft(v).toFixed(3)} mmol`], ['colour', v >= M.TITR.Veq ? 'pink' : 'colourless'], ['[HCl]', `${M.TITR_cA.toFixed(4)} M`]]; } },
  titgraph: { text: "Mol melawan isi padu bes. Asid berkurang 0.100 mmol bagi setiap mL yang ditambah dan mencapai sifar pada titik kesetaraan; selepas itu, OH⁻ terkumpul.", facts: s => { const v = M.titrV(s.c); return [['V', `${v.toFixed(2)} mL`], ["asid tinggal", `${M.acidLeft(v).toFixed(3)} mmol`], ["OH⁻ berlebihan", `${M.baseXs(v).toFixed(3)} mmol`]]; } },
  ch4: { text: "Metana, bahan api. Karbonnya dioksidakan, daripada −4 kepada +4; hidrogennya kekal +1 dan berakhir dalam air.", facts: s => [["hasil tindak balas terbentuk", `${M.formed(s.c, M.TYPES_N)} of ${M.TYPES_N}`], ['C', '−4 → +4']] },
  oxy: { text: "Oksigen, agen pengoksidaan. Setiap atom O berubah daripada 0 dalam O₂ kepada −2 dalam CO₂ atau H₂O: ia diturunkan.", facts: () => [['O', '0 → −2'], ["O₂ bagi setiap CH₄", '2']] },
  water: { text: "Air sebagai asid: ia menderma H⁺ kepada ammonia dan menjadi bes konjugatnya, OH⁻.", facts: s => [['now', M.hop(s.c) < 0.5 ? 'H₂O' : 'OH⁻'], ['pair', "H₂O / OH⁻"]] },
  ammonia: { text: "Ammonia sebagai bes: pasangan elektron tunggal pada N menerima H⁺, menghasilkan asid konjugat NH₄⁺.", facts: s => [['now', M.hop(s.c) < 0.5 ? 'NH₃' : 'NH₄⁺'], ['pair', "NH₄⁺ / NH₃"]] },
  proton: { text: "Proton, H⁺: atom hidrogen tanpa elektronnya. Tindak balas asid–bes Brønsted–Lowry ialah pemindahannya daripada satu spesies kepada spesies lain, dalam mana-mana arah.", facts: s => [['on', M.hop(s.c) < 0.5 ? 'H₂O' : 'NH₃']] },
  zinc: { text: "Logam zink, agen penurunan. Setiap atom permukaan kehilangan dua elektron dan meninggalkan permukaan sebagai Zn²⁺(aq): dioksidakan, 0 → +2.", facts: s => [["Zn²⁺ terbentuk", `${M.redoxDone(s.c)}`]] },
  copper: { text: "Ion kuprum(II), agen pengoksidaan (ia menjadikan larutan biru). Setiap satu menerima dua elektron dan menjadi logam kuprum: diturunkan, +2 → 0.", facts: s => [["Cu termendap", `${M.redoxDone(s.c)}`]] },
  electrons: { text: "Elektron berpindah terus daripada Zn ke Cu²⁺ di tempat ia bersentuhan: dua hilang daripada setiap Zn, dua diterima oleh setiap Cu²⁺, jadi jumlahnya sentiasa sepadan.", facts: s => [["elektron dipindahkan", `${2 * M.redoxDone(s.c)}`]] },
};
