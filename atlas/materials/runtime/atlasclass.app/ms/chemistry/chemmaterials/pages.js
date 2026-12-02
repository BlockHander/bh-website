// The chapter, page by page (IB Chemistry Structure 2.4, from models to materials): text on the left, and for the
// figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const S = k => M.SUBS.find(s => s.a + s.b === k);
const NaCl = S('NaCl'), AlCl = S('AlCl'), CuZn = S('CuZn');
const sol = k => M.SOLIDS.find(s => s.key === k);
const yes = b => b ? 'yes' : 'no';

export const PAGES = [
  {
    kicker: "Bab 10", title: "Daripada model kepada bahan", sub: "ikatan pada segi tiga, dan apa yang dibinanya",
    body: `
      <p class="lede">Ikatan ion, kovalen dan logam ialah model, had yang diidealkan. Bahan sebenar terletak di antaranya, dan kedudukan sesuatu bahan menjelaskan kelakuannya sebagai bahan.</p>
      <p>Rajah ialah peta bagi kedudukan di antara itu: <b>segi tiga ikatan</b>. Tempat setiap bahan ditentukan daripada dua nombor, purata keelektronegatifan unsurnya dan perbezaan antaranya. Penanda merah bergerak daripada garam ke loyang.</p>
      <p>Bab ini, untuk IB Chemistry, membaca segi tiga itu, mengaitkan ikatan dengan sifat, kemudian beralih kepada dua jenis bahan yang dibina dengan sengaja: aloi, yang mencampurkan logam, dan polimer, rantai panjang yang dibina daripada molekul kecil, melalui penambahan dan (HL) melalui kondensasi.</p>`,
    cam: { target: [ST.tri + 0.2, 1.0, 0], az: 0, el: 6, dist: 29 }, lit: 'marker', look: {}, scene: 'tri',
    fig: "Segi tiga ikatan",
  },
  {
    kicker: "Struktur 2.4 · IB Kimia", title: "Segi tiga ikatan", sub: "satu keselanjaran, bukan tiga kotak",
    body: `
      <p class="lede">Ikatan paling baik diperihalkan sebagai suatu kontinum. Ikatan ion, kovalen dan logam ialah tiga hadnya, dan kebanyakan bahan terletak di antaranya.</p>
      <ul><li><b>Ion:</b> elektron dipindahkan; kekisi ion. Unsur dengan keelektronegatifan yang sangat berbeza: logam dan bukan logam.</li>
      <li><b>Kovalen:</b> elektron dikongsi berpasangan antara atom. Bukan logam, dengan keelektronegatifan tinggi dan serupa.</li>
      <li><b>Logam:</b> elektron ternyahsetempat merentasi kekisi kation. Logam, dengan keelektronegatifan rendah dan serupa.</li></ul>
      <p><b>Segi tiga ikatan</b> (segi tiga van Arkel–Ketelaar) meletakkan bahan perduaan mengikut dua koordinat, kedua-duanya daripada keelektronegatifan χ dua unsurnya:</p>
      <div class="eq">${tex(String.raw`\text{across: } \frac{\chi_a + \chi_b}{2} \qquad \text{up: } \Delta\chi = |\chi_a - \chi_b|`)}</div>
      <p>Sudutnya ialah ekstrem. Kiri bawah: sesium, unsur paling kurang elektronegatif (${f(M.TRI.lo, 1)}), ikatan logam tulen. Kanan bawah: fluorin, yang paling elektronegatif (${f(M.TRI.hi, 1)}), ikatan kovalen tulen dalam F<sub>2</sub>. Di atas, sesium fluorida, perbezaan terbesar yang mungkin (${f(M.TOP[1], 1)}), paling berion.</p>
      <p>Bergerak ke atas, ikatan menjadi lebih ion; di sepanjang bawah, ia daripada logam ke kovalen. Kawasan-kawasan itu bersebati antara satu sama lain: ikatan kovalen berkutub memenuhi jalur tengah. Garis dalam rajah (ion di atas Δχ ≈ ${f(M.ZONE.ionic, 1)}) hanya sebagai panduan membaca.</p>`,
    cam: { target: [ST.tri + 0.2, 1.0, 0], az: 0, el: 6, dist: 29 }, lit: 'triangle', look: {}, scene: 'tri',
    fig: "Tiga had, satu peta",
  },
  {
    kicker: "Struktur 2.4 · IB Kimia", title: "Meletakkan sesuatu bahan", sub: "dua keelektronegatifan, satu titik",
    body: `
      <p class="lede">Untuk meletakkan sebatian perduaan, cari keelektronegatifan setiap unsur (buku data memberinya hingga satu tempat perpuluhan), kemudian cari purata dan perbezaannya.</p>
      <p><b>Contoh.</b> Natrium klorida: χ(Na) = ${f(M.EN.Na, 1)}, χ(Cl) = ${f(M.EN.Cl, 1)}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{average} &= \frac{${f(M.EN.Na, 1)} + ${f(M.EN.Cl, 1)}}{2} = ${f(NaCl.avg, 2)} \\ \Delta\chi &= ${f(M.EN.Cl, 1)} - ${f(M.EN.Na, 1)} = ${f(NaCl.d, 1)}\end{aligned}`)}</div>
      <p>Tinggi dalam segi tiga: ion.</p>
      <p><b>Contoh.</b> Aluminium klorida: purata (${f(M.EN.Al, 1)} + ${f(M.EN.Cl, 1)})/2 = ${f(AlCl.avg, 2)}, Δχ = ${f(AlCl.d, 1)}. Logam dan bukan logam, namun ia terletak dalam jalur kovalen berkutub, dan memang AlCl<sub>3</sub> menyublim pada suhu rendah dan membentuk molekul Al<sub>2</sub>Cl<sub>6</sub>: ia berkelakuan sebagai bahan kovalen, bukan ion.</p>
      <table class="data">
        <tr><th>bahan</th><th>χ purata</th><th>Δχ</th><th>kawasan</th></tr>
        ${M.SUBS.map(s => `<tr><td>${s.f}</td><td>${f(s.avg, 2)}</td><td>${f(s.d, 1)}</td><td>${s.zone}</td></tr>`).join('')}
      </table>
      <p>Bagi unsur, perbezaannya ialah 0 dan ia terletak pada pinggir bawah. Aloi seperti loyang (${CuZn.f}) terletak rendah di kiri: purata ${f(CuZn.avg, 2)}, Δχ ${f(CuZn.d, 1)}, logam.</p>`,
    cam: { target: [ST.tri + 0.6, 1.0, 0], az: 0, el: 4, dist: 27 }, lit: 'marker', look: {}, scene: 'tri',
    fig: "Purata melintang, beza menegak",
  },
  {
    kicker: "Struktur 2.4 · IB Kimia", title: "Sifat daripada ikatan", sub: "mengapa garam melebur dan kuprum mengalirkan elektrik",
    body: `
      <p class="lede">Sifat sesuatu bahan mengikut ikatan dan strukturnya: apa yang memegang zarahnya bersama, dan sama ada ada sesuatu di dalamnya yang bebas membawa cas.</p>
      <table class="data">
        <tr><th>bahan</th><th>ikatan dan struktur</th><th>t.l. (°C)</th><th>mengalirkan arus sebagai pepejal</th><th>sebagai cecair</th></tr>
        ${M.SOLIDS.map(s => `<tr><td>${s.f}</td><td>${s.type}</td><td>${s.mp}</td><td>${yes(s.solid)}</td><td>${yes(s.liquid)}</td></tr>`).join('')}
      </table>
      <ul><li><b>Kovalen molekul</b> (I<sub>2</sub>): ikatan kuat dalam setiap molekul, daya antara molekul yang lemah di antaranya. Takat lebur rendah, meruap; tiada ion atau elektron bebas, jadi tiada kekonduksian.</li>
      <li><b>Ion</b> (NaCl): tarikan elektrostatik kuat merentasi seluruh kekisi. Takat lebur tinggi; rapuh. Ion tidak dapat bergerak dalam pepejal, jadi ia mengalirkan arus hanya apabila lebur atau terlarut.</li>
      <li><b>Logam</b> (Cu): kation dalam lautan elektron ternyahsetempat. Mengalirkan arus sebagai pepejal dan sebagai cecair; boleh ditempa dan boleh diregang.</li>
      <li><b>Rangkaian kovalen</b> (SiO<sub>2</sub>): setiap atom dipegang oleh ikatan kovalen kuat dalam satu struktur gergasi. Takat lebur sangat tinggi, keras, tidak larut, tidak mengalirkan arus.</li></ul>
      <p>Dalam rajah, keempat-empatnya dipanaskan bersama. Iodin melebur dahulu pada ${sol('iodine').mp} °C, natrium klorida pada ${sol('salt').mp} °C (dan mentolnya menyala: ion kini bebas bergerak), kuprum pada ${sol('copper').mp} °C (mentolnya sentiasa menyala), dan silikon dioksida hanya pada ${sol('silica').mp} °C.</p>
      <p>Bahan sering dipilih dengan cara ini: kedudukan dalam segi tiga meramalkan sifat yang diperlukan oleh sesuatu penggunaan.</p>`,
    cam: { target: [ST.props, 0.4, 0], az: 4, el: 10, dist: 38 }, lit: 'salt', look: {}, scene: 'props',
    fig: "Empat pepejal dipanaskan bersama",
  },
  {
    kicker: "Struktur 2.4 · IB Kimia", title: "Aloi", sub: "mencampurkan logam untuk mengubah sifatnya",
    body: `
      <p class="lede"><b>Aloi</b> ialah campuran logam dengan logam lain atau dengan bukan logam. Ikatan logam memegangnya bersama, lengkap dengan elektron ternyahsetempat, jadi ia masih mengalirkan arus; tetapi sifatnya berbeza daripada logam tulen.</p>
      <p>Dalam logam tulen, semua kation sama saiz, tersusun dalam lapisan yang teratur. Daya boleh menyebabkan satu lapisan menggelongsor di atas lapisan lain tanpa memutuskan ikatan logam: logam boleh ditempa dan boleh diregang, tetapi lembut.</p>
      <p>Atom dengan saiz berbeza, dalam aloi, mengherotkan lapisan. Satu lapisan tidak lagi dapat menggelongsor lancar melepasi lapisan seterusnya: tolakan yang sama hanya menggerakkannya sedikit. Jadi aloi biasanya <b>lebih keras dan lebih kuat</b> daripada logam utamanya. Sesetengahnya juga lebih tahan kakisan, dan banyak yang melebur dalam julat suhu, selalunya lebih rendah daripada logam tulen.</p>
      <table class="data">
        <tr><th>aloi</th><th>dibuat daripada</th><th>digunakan untuk</th></tr>
        ${M.ALLOYS.map(a => `<tr><td>${a.name}</td><td>${a.of}</td><td>${a.use}</td></tr>`).join('')}
      </table>
      <p>Atom yang ditambah boleh menggantikan sebahagian atom logam itu sendiri (zink, jejari ${M.RAD.Zn} pm, bagi kuprum, ${M.RAD.Cu} pm, dalam loyang) atau, jika jauh lebih kecil, muat dalam ruang antaranya (karbon, ${M.RAD.C} pm, di antara atom besi, ${M.RAD.Fe} pm, dalam keluli). Dalam kedua-dua kes, lapisan kehilangan keteraturannya.</p>`,
    cam: { target: [ST.alloy, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'alloy', look: {}, scene: 'alloy',
    fig: "Lapisan menggelongsor, lapisan tersekat",
  },
  {
    kicker: "Struktur 2.4 · IB Kimia", title: "Polimer", sub: "rantai panjang unit berulang",
    body: `
      <p class="lede"><b>Polimer</b> ialah molekul yang sangat besar, makromolekul, dibina daripada banyak molekul kecil yang dipanggil <b>monomer</b> yang dicantum oleh ikatan kovalen. Bahagian rantai yang berulang ialah <b>unit berulang</b>.</p>
      <p>Polimer semula jadi termasuk protein (daripada asid amino), kanji dan selulosa (daripada glukosa) dan DNA. Polimer sintetik, iaitu plastik, termasuk poli(etena), PVC, nilon dan poliester.</p>
      <p>Sampel polimer ialah campuran rantai dengan panjang berbeza, jadi jisim molekul relatifnya ialah purata.</p>
      <p><b>Contoh.</b> Poli(etena) dibuat daripada etena, C<sub>2</sub>H<sub>4</sub>, <i>M</i><sub>r</sub> = ${f(M.M_ETHENE, 2)}. Rantai dengan <i>M</i><sub>r</sub> = ${M.PE_MR.toLocaleString('en-US')} mengandungi kira-kira</p>
      <div class="eq">${tex(String.raw`n = \frac{${M.PE_MR}}{${f(M.M_ETHENE, 2)}} \approx ${(Math.round(M.PE_N / 100) * 100).toLocaleString('en-US').replace(',', '{,}')}\ \text{monomers}`)}</div>
      <p>Rantai panjang yang berselirat, dipegang antara satu sama lain oleh daya antara molekul, memberi plastik sifatnya yang berguna: ketumpatan rendah, kekuatan, kelenturan, rintangan terhadap bahan kimia dan kakisan, dan penebat elektrik.</p>
      <p>Kestabilan yang sama menjadi masalah: kebanyakan polimer sintetik tidak terbiodegradasi. Ia kekal berabad-abad di tapak pelupusan dan lautan, dan membakarnya boleh melepaskan gas toksik. Mengurangkan penggunaan, menggunakan semula dan mengitar semula (diasingkan mengikut kod pengenalan resin) semuanya membantu.</p>`,
    cam: { target: [ST.chain, 0, 0], az: 0, el: 8, dist: 26 }, lit: 'chainP', look: {}, scene: 'chain',
    fig: "Monomer bercantum menjadi rantai",
  },
  {
    kicker: "Struktur 2.4 · IB Kimia", title: "Polimer penambahan", sub: "alkena membuka ikatan duanya",
    body: `
      <p class="lede">Monomer dengan ikatan ganda dua karbon–karbon boleh bercantum tanpa kehilangan sebarang atom. Ikatan π setiap C=C terbuka, dan elektronnya membentuk ikatan σ baharu dengan monomer jiran: <b>pempolimeran penambahan</b>.</p>
      <div class="eq">${tex(String.raw`n\,\text{CH}_2{=}\text{CH}_2 \longrightarrow \text{–}[\text{CH}_2\text{–CH}_2]_n\text{–}`)}</div>
      <p>Polimer tidak mengandungi ikatan ganda dua C=C: rantai dipegang oleh ikatan tunggal C–C, dan setiap atom monomer masih ada. Jadi unit berulang mempunyai atom yang sama, dan <i>M</i><sub>r</sub> yang sama, seperti monomer.</p>
      <table class="data">
        <tr><th>monomer</th><th>penukarganti X pada CH<sub>2</sub>=CHX</th><th>polimer</th><th>kegunaan</th></tr>
        ${M.MONOMERS.map(m => `<tr><td>${m.name}</td><td>${m.X}</td><td>${m.poly}</td><td>${m.use}</td></tr>`).join('')}
      </table>
      <p>Dalam rajah, tiga molekul etena (atas) dan tiga molekul kloroetena (bawah) berpolimer: setiap ikatan π (merah) terbuka, ikatan C–C memanjang daripada ${f(1.34, 2)} Å kepada ${f(1.54, 2)} Å, dan ikatan baharu menyambung monomer.</p>`,
    cam: { target: [ST.add, 2.4, 0], az: 0, el: 6, dist: 19 }, lit: 'piBonds', look: {}, scene: 'add',
    fig: "Etena berpolimer",
  },
  {
    kicker: "Struktur 2.4 · IB Kimia", title: "Unit berulang dan monomer", sub: "membaca polimer dari belakang",
    body: `
      <p class="lede">Unit berulang polimer penambahan sepanjang dua atom karbon, dua yang berikatan ganda dua dalam monomer, dengan semua penukargantinya. Ia dilukis dalam kurungan dengan ikatan ke seluruh rantai melintasi kurungan, dan subskrip <i>n</i>.</p>
      <p><b>Daripada monomer kepada polimer.</b> Lukis monomer dengan C=C mengufuk dan penukarganti di atas dan bawah. Ubah ikatan ganda dua menjadi ikatan tunggal, tambah satu ikatan keluar daripada setiap hujung, dan kurungkannya.</p>
      <div class="eq">${tex(String.raw`n\,\text{CH}_2{=}\text{CHCl} \longrightarrow \text{–}[\text{CH}_2\text{–CHCl}]_n\text{–}`)}</div>
      <p><b>Daripada polimer kepada monomer.</b> Cari bahagian dua karbon pada rantai utama yang berulang, keluarkannya dengan penukargantinya, dan letakkan semula ikatan ganda dua antara kedua-dua karbon. Rantai –CH<sub>2</sub>–CH(CH<sub>3</sub>)–CH<sub>2</sub>–CH(CH<sub>3</sub>)– datang daripada propena, CH<sub>2</sub>=CHCH<sub>3</sub>.</p>
      <p><b>Contoh.</b> Sampel PVC mempunyai <i>M</i><sub>r</sub> purata ${M.PVC_MR.toLocaleString('en-US')}. Kloroetena, C<sub>2</sub>H<sub>3</sub>Cl, mempunyai <i>M</i><sub>r</sub> = ${f(M.M_VC, 2)}, jadi setiap rantai mengandungi purata ${M.PVC_MR.toLocaleString('en-US')}/${f(M.M_VC, 2)} = ${f(M.PVC_N, 0)} unit berulang.</p>
      <p>Penukarganti berbeza memberi sifat berbeza: ikatan C–Cl berkutub dalam PVC menarik rantai jiran lebih kuat daripada rantai poli(etena) menarik sesama sendiri, jadi PVC lebih keras dan lebih tegar.</p>`,
    cam: { target: [ST.add, -2.6, 0], az: 0, el: 6, dist: 19 }, lit: 'repeat', look: {}, scene: 'add',
    fig: "Kloroetena berpolimer",
  },
  {
    kicker: "Struktur 2.4 · IB Kimia HL", title: "Polimer pemeluwapan: poliester", sub: "setiap pautan membebaskan molekul kecil",
    body: `
      <p class="lede">Dalam <b>pempolimeran kondensasi</b>, monomer dengan dua kumpulan berfungsi bercantum hujung ke hujung, dan setiap pautan baharu melepaskan molekul kecil, biasanya air (atau HCl, daripada asil klorida).</p>
      <p>Setiap monomer mesti mempunyai kumpulan berfungsi pada <i>kedua-dua</i> hujung, supaya rantai boleh terus bertambah ke dua arah.</p>
      <p><b>Poliester</b> terbentuk daripada <b>asid dikarboksilik</b> dan <b>diol</b>. –COOH asid dan –OH alkohol bertindak balas: asid kehilangan OHnya, alkohol kehilangan Hnya, dan keduanya keluar bersama sebagai air, manakala <b>pautan ester</b> –COO– menyambung monomer.</p>
      <div class="eq">${tex(String.raw`\text{HOOC–R–COOH} + \text{HO–R'–OH} \longrightarrow \text{–}[\text{OC–R–COO–R'–O}]_n\text{–} + 2n\,\text{H}_2\text{O}`)}</div>
      <p><b>Contoh.</b> PET, digunakan untuk botol minuman dan gentian poliester, dibuat daripada asid benzena-1,4-dikarboksilik (<i>M</i><sub>r</sub> ${f(M.TPA, 2)}) dan etana-1,2-diol (<i>M</i><sub>r</sub> ${f(M.DIOL, 2)}). Setiap unit berulang terbentuk dengan kehilangan dua molekul air:</p>
      <div class="eq">${tex(String.raw`M_r(\text{unit}) = ${f(M.TPA, 2)} + ${f(M.DIOL, 2)} - 2(${f(M.M_WATER, 2)}) = ${f(M.PET_UNIT, 2)}`)}</div>
      <p>Tidak seperti polimer penambahan, unit berulang mempunyai atom yang lebih sedikit daripada monomer yang membuatnya.</p>`,
    cam: { target: [ST.cond, 1.6, 0], az: 0, el: 6, dist: 22 }, lit: 'water', look: {}, scene: 'cond',
    fig: "Satu pautan ester, dan air",
  },
  {
    kicker: "Struktur 2.4 · IB Kimia HL", title: "Poliamida dan hidrolisis", sub: "pautan amida, dibentuk dan dipecahkan",
    body: `
      <p class="lede"><b>Poliamida</b> terbentuk daripada asid dikarboksilik dan <b>diamina</b>. –COOH dan –NH<sub>2</sub> bertindak balas, kehilangan air, membentuk <b>pautan amida</b> –CONH–.</p>
      <div class="eq">${tex(String.raw`\text{HOOC–R–COOH} + \text{H}_2\text{N–R'–NH}_2 \longrightarrow \text{–}[\text{OC–R–CONH–R'–NH}]_n\text{–} + 2n\,\text{H}_2\text{O}`)}</div>
      <p><b>Contoh.</b> Nilon-6,6 dibuat daripada asid heksanadioik (<i>M</i><sub>r</sub> ${f(M.ADIPIC, 2)}) dan heksana-1,6-diamina (<i>M</i><sub>r</sub> ${f(M.DIAMINE, 2)}); setiap satu mempunyai enam atom karbon, maka namanya. Unit berulangnya mempunyai <i>M</i><sub>r</sub> = ${f(M.ADIPIC, 2)} + ${f(M.DIAMINE, 2)} − 2(${f(M.M_WATER, 2)}) = ${f(M.NYLON_UNIT, 2)}, jadi rantai <i>M</i><sub>r</sub> ${M.NYLON_MR.toLocaleString('en-US')} mengandungi kira-kira ${f(M.NYLON_N, 0)} unit itu.</p>
      <p>Ikatan hidrogen antara N–H satu rantai dan C=O rantai seterusnya menjadikan poliamida kuat: nilon untuk tali dan fabrik, Kevlar (dengan gelang benzena dalam rantainya) untuk jaket pelindung.</p>
      <p>Protein ialah poliamida semula jadi: asid amino yang dicantum oleh pautan amida (peptida). Kanji dan selulosa ialah polimer kondensasi glukosa.</p>
      <p>Kondensasi boleh diterbalikkan. <b>Hidrolisis</b>, menambah air pada setiap pautan, biasanya dengan asid atau alkali atau enzim, memecahkan poliester atau poliamida kembali kepada monomernya. Rajah menjalankannya pada akhir setiap gelung. Beginilah protein dicerna, dan sebab polimer kondensasi boleh dipecahkan lebih mudah daripada polimer penambahan.</p>`,
    cam: { target: [ST.cond, -3.2, 0], az: 0, el: 6, dist: 22 }, lit: 'links', look: {}, scene: 'cond',
    fig: "Satu pautan amida, dibentuk dan dihidrolisis",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const now = s => M.triNow(M.tOf(s, 'tri'));
export const PLATES = {
  triangle: { text: "Segi tiga ikatan van Arkel–Ketelaar. Melintang: purata keelektronegatifan dua unsur. Menegak: perbezaannya.", facts: () => [["bawah kiri", `Cs (χ ${f(M.TRI.lo, 1)}): logam`], ["bawah kanan", `F (χ ${f(M.TRI.hi, 1)}): kovalen`], ['top', `CsF (Δχ ${f(M.TOP[1], 1)}): ion`]] },
  ionicZone: { text: "Perbezaan keelektronegatifan yang besar: elektron dipindahkan, menghasilkan ion dalam kekisi.", facts: () => [['roughly', `Δχ melebihi ${f(M.ZONE.ionic, 1)}`]] },
  metalZone: { text: "Purata rendah dan perbezaan kecil: dua logam, atau satu. Elektron ternyahsetempat merentasi kekisi kation.", facts: () => [['roughly', `purata di bawah ${f(M.ZONE.split, 1)}, Δχ di bawah ${f(M.ZONE.cov, 1)}`]] },
  covZone: { text: "Purata tinggi dan perbezaan kecil: bukan logam yang berkongsi pasangan elektron.", facts: () => [['roughly', `purata melebihi ${f(M.ZONE.split, 1)}, Δχ di bawah ${f(M.ZONE.cov, 1)}`]] },
  subs: { text: "Tujuh bahan, masing-masing diletakkan mengikut dua unsurnya.", facts: () => M.SUBS.map(s => [M.plain(s.f), `(${f(s.avg, 2)}, ${f(s.d, 1)}) ${s.zone}`]) },
  marker: { text: "Bahan yang sedang ditanda oleh penanda sekarang.", facts: s => { const S = now(s); return [['substance', `${S.name}, ${M.plain(S.f)}`], ["χ purata", f(S.avg, 2)], ["Δχ", f(S.d, 1)], ['region', S.zone]]; } },
  ionModel: { text: "Had ion: kation dan anion dalam kekisi, dipegang oleh tarikan elektrostatik ke semua arah.", facts: () => [['example', "CsF, NaCl"]] },
  metalModel: { text: "Had logam: kation dalam lautan elektron ternyahsetempat yang tidak milik mana-mana satu atom.", facts: () => [['example', "Cs, Na"]] },
  covModel: { text: "Had kovalen: sepasang elektron dikongsi sama rata antara dua atom yang serupa.", facts: () => [['example', "F₂, Cl₂"]] },
  plate: { text: "Plat pemanas di bawah keempat-empat sampel, suhunya naik dan turun.", facts: s => [['temperature', `${M.heatT(M.tOf(s, 'props')).toFixed(0)} °C`]] },
  ...Object.fromEntries(M.SOLIDS.map(S => [S.key, { text: `${S.name[0].toUpperCase()}${S.name.slice(1)}: ${S.type}. Mentol menyala apabila ia mengalirkan arus.`, facts: s => { const T = M.heatT(M.tOf(s, 'props')); return [["takat lebur", `${S.mp} °C`], ['now', M.molten(S, T) > 0.5 ? 'liquid' : 'solid'], ["mengalirkan elektrik sekarang", yes(M.conducts(S, T))]]; } }])),
  force: { text: "Daya yang sama pada lapisan atas kedua-dua sampel.", facts: () => [] },
  pure: { text: "Logam tulen: kation serupa dalam lapisan teratur. Apabila ditolak, lapisan menggelongsor melepasi satu sama lain dan ikatan logam terbentuk semula: boleh ditempa dan boleh diregang.", facts: s => [['slide', `${M.slideAt(M.tOf(s, 'alloy')).toFixed(2)} atom`]] },
  alloy: { text: "Aloi: atom yang berlainan saiz (biru) mengherotkan lapisan, jadi ia tidak mudah menggelongsor melepasi satu sama lain. Lebih keras dan lebih kuat.", facts: s => [['slide', `${M.slideAt(M.tOf(s, 'alloy'), M.ALLOY.jam).toFixed(2)} atom`]] },
  chainP: { text: "Polimer: monomer dicantum menjadi satu rantai panjang oleh ikatan kovalen.", facts: s => { const n = M.chainN(M.tOf(s, 'chain')); return [["monomer bercantum", `${n}`], ["Mr (sebagai poli(etena))", `${(n * M.M_ETHENE).toFixed(0)}`]]; } },
  pool: { text: "Monomer: molekul kecil (di sini etena, CH₂=CH₂) yang menunggu untuk menyertai rantai.", facts: () => [["Mr etena", f(M.M_ETHENE, 2)]] },
  piBonds: { text: "Ikatan π bagi setiap ikatan ganda dua C=C. Dalam pempolimeran penambahan ia putus, dan elektronnya membentuk ikatan baharu antara monomer.", facts: s => [["ikatan π tinggal", `${(100 * M.piLeft(M.tOf(s, 'add'))).toFixed(0)}%`]] },
  newBonds: { text: "Ikatan σ C–C baharu yang menyambung setiap monomer dengan yang seterusnya.", facts: () => [["panjang C–C", "1.54 Å"], ["panjang C=C", "1.34 Å"]] },
  repeat: { text: "Unit berulang: dua karbon satu monomer dengan penukargantinya, dalam kurungan, dengan ikatan ke rantai melintasi kurungan.", facts: () => [['poly(ethene)', '–[CH₂–CH₂]ₙ–'], ['PVC', '–[CH₂–CHCl]ₙ–']] },
  pe: { text: "Etena berpolimer menjadi poli(etena).", facts: () => [["Mr monomer", f(M.M_ETHENE, 2)], ["Mr unit berulang", f(M.M_ETHENE, 2)]] },
  pvc: { text: "Kloroetena (vinil klorida) berpolimer menjadi PVC.", facts: () => [["Mr monomer", f(M.M_VC, 2)], ["Mr unit berulang", f(M.M_VC, 2)]] },
  water: { text: "OH asid dan satu H daripada alkohol atau amina keluar bersama sebagai molekul air: satu kondensasi.", facts: s => [["air dibebaskan", M.waterOut(M.tOf(s, 'cond')) > 0.3 ? 'yes' : "belum"], ["Mr air", f(M.M_WATER, 2)]] },
  links: { text: "Pautan yang dibuat oleh kondensasi: pautan ester –COO– dalam poliester, pautan amida –CONH– dalam poliamida. Hidrolisis memecahkannya semula.", facts: s => [['link', M.condU(M.tOf(s, 'cond')) > 0.95 ? 'formed' : "tidak terbentuk"]] },
  ester: { text: "Asid dikarboksilik (kelabu) dan diol (putih) membentuk pautan ester.", facts: () => [["Mr unit berulang PET", f(M.PET_UNIT, 2)]] },
  amide: { text: "Asid dikarboksilik (kelabu) dan diamina (putih) membentuk pautan amida.", facts: () => [["Mr unit berulang nilon-6,6", f(M.NYLON_UNIT, 2)]] },
};
