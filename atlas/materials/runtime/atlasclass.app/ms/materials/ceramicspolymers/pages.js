// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const r0 = x => f(x, 0);
const C = M.CMP, Bd = M.BEND, I = M.ION;
const neg = x => (x < 0 ? '−' + -x : '' + x);

export const PAGES = [
  {
    kicker: "Bab 6", title: "Seramik, polimer dan komposit", sub: "melangkaui logam",
    body: `
      <p class="lede">Joran pancing diperbuat daripada kaca, tetapi ia boleh melentur dua kali ganda tanpa patah. Rahsianya ialah komposit: gentian kaca (merah) dalam plastik.</p>
      <p>Logam hanyalah satu daripada kelas utama bahan. <b>Seramik</b> (oksida, nitrida, karbida, kaca) ialah sebatian logam dan bukan logam, diikat oleh ikatan ion dan kovalen: keras, kaku, tahan haba, dan rapuh. <b>Polimer</b> (plastik dan getah) ialah rantai panjang atom karbon: ringan, mudah dibentuk, dan lembut berbanding logam. <b>Komposit</b> menggabungkan dua bahan untuk mendapatkan sifat yang tidak dimiliki oleh kedua-duanya secara berasingan.</p>
      <p>Bab ini membincangkan setiap satu secara bergilir: bagaimana ion terpadat dalam hablur seramik dan mengapa seramik patah seperti itu; apakah rantai polimer, bagaimana strukturnya menentukan sama ada ia melebur, dan bagaimana polimer berkelakuan di bawah beban; dan bagaimana kekakuan komposit gentian terhasil daripada bahagian-bahagiannya.</p>`,
    cam: { target: [SC.fibers - 0.7, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'fiber', look: {}, scene: 'fibers',
    fig: "Komposit gentian kaca",
  },
  {
    kicker: '6.1', title: "Struktur hablur seramik", sub: "keseimbangan cas dan nisbah jejari",
    body: `
      <p class="lede">Hablur seramik dibina daripada ion: <b>kation</b> positif (biasanya logam, dan lebih kecil) dan <b>anion</b> negatif. Dua perkara menentukan bagaimana ia terpadat.</p>
      <p>Pertama, hablur mesti neutral dari segi elektrik: NaCl mempunyai satu Na<sup>+</sup> bagi setiap Cl<sup>−</sup>, CaF<sub>2</sub> satu Ca<sup>2+</sup> bagi setiap dua F<sup>−</sup>. Kedua, saiz. Kation stabil apabila ia menyentuh semua anion di sekelilingnya, maka berapa banyak anion yang boleh mengelilinginya, <b>nombor koordinasi</b>nya, bergantung pada nisbah jejari <i>r</i><sub>C</sub>/<i>r</i><sub>A</sub>:</p>
      <table class="data"><tr><th><i>r</i><sub>C</sub>/<i>r</i><sub>A</sub></th><th>koordinasi</th><th>geometri</th></tr>
        ${M.CN_RULES.map(([a, b, n, g]) => `<tr><td>${a === 0 ? '< ' + b.toFixed(3) : a.toFixed(3) + '–' + b.toFixed(3)}</td><td>${n}</td><td>${g}</td></tr>`).join('')}</table>
      <p>Bagi natrium klorida, ${I['Na⁺']}/${I['Cl⁻']} = ${f(M.R_NACL, 3)}: setiap Na<sup>+</sup> berada dalam oktahedron enam Cl<sup>−</sup>, struktur <b>garam batu</b> (kiri dalam rajah; MgO dan FeO berkongsinya). Sesium lebih besar: ${I['Cs⁺']}/${I['Cl⁻']} = ${f(M.R_CSCL, 3)}, koordinasi 8, dan CsCl mengambil susunan padu mudah Cl<sup>−</sup> dengan Cs<sup>+</sup> di tengah (kanan).</p>
      <p>Ketumpatan diperoleh daripada sel. Dalam garam batu, ion bersentuhan di sepanjang tepi kubus, maka <i>a</i> = 2(<i>r</i><sub>Na</sub> + <i>r</i><sub>Cl</sub>) = ${f(M.NACL_A, 3)} nm, dan setiap sel mengandungi empat unit NaCl:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{n'(A_C + A_A)}{V_C N_A} = \frac{4(${M.A_NA} + ${M.A_CL})}{(${f(M.NACL_A, 3)}\times10^{-7}\ \text{cm})^3(6.022\times10^{23})} = ${f(M.NACL_RHO)}\ \text{g/cm}^3`)}</div>
      <p>Nilai yang diukur ialah ${M.NACL_RHO_MEAS} g/cm<sup>3</sup>.</p>`,
    cam: { target: [SC.ionic + 0.4, 0, 0], az: 24, el: 14, dist: 34 }, lit: 'naclcation', look: {}, scene: 'ionic',
    fig: "Garam batu dan sesium klorida",
  },
  {
    kicker: '6.2', title: "Kelakuan mekanik seramik", sub: "kuat, kaku dan rapuh",
    body: `
      <p class="lede">Pada suhu bilik, seramik hampir selalu patah sebelum ia berubah bentuk secara plastik. Dalam hablur ion, hanya sedikit sistem gelinciran yang berfungsi, kerana gelinciran akan menolak ion yang bercas sama bersebelahan.</p>
      <p>Ujian tegangan pada seramik sukar dilakukan (ia patah di pemegang, dan sebarang ketidaksejajaran membengkokkannya), maka kekuatan diukur dalam <b>lenturan</b>. Bar berkeratan rentas segi empat tepat diletakkan di atas dua penyokong dan dibebankan di tengah sehingga patah. Muka bawah diregangkan (merah), dan retakan bermula di situ, pada satu kecacatan. <b>Kekuatan lenturan</b> ialah</p>
      <div class="eq">${tex(String.raw`\sigma_{fs} = \frac{3F_fL}{2bd^2}`)}</div>
      <p><b>Contoh.</b> Satu bar alumina hipotesis, lebar <i>b</i> = ${Bd.b} mm dan dalam <i>d</i> = ${Bd.d} mm, pada penyokong berjarak ${Bd.L} mm, patah pada ${Bd.F} N:</p>
      <div class="eq">${tex(String.raw`\sigma_{fs} = \frac{3(${Bd.F})(${Bd.L})}{2(${Bd.b})(${Bd.d})^2} = ${r0(M.BEND_S)}\ \text{MPa}`)}</div>
      <p>Kekuatan yang diukur bertaburan luas, kerana setiap spesimen patah pada kecacatan terburuknya sendiri. Seramik kira-kira sepuluh kali lebih kuat dalam mampatan berbanding tegangan: mampatan menutup retakan dan bukannya membukanya.</p>
      <p>Liang juga kecacatan, dan ia merendahkan kekakuan. Bagi alumina (<i>E</i><sub>0</sub> = ${M.POR.E0} GPa) dengan pecahan liang <i>P</i> = ${M.POR.P}, <i>E</i> = <i>E</i><sub>0</sub>(1 − 1.9<i>P</i> + 0.9<i>P</i><sup>2</sup>) = ${r0(M.POR_E)} GPa.</p>`,
    cam: { target: [SC.flex, 0.6, 0], az: 14, el: 12, dist: 30 }, lit: 'tensionface', look: {}, scene: 'flex',
    fig: "Ujian lentur tiga titik",
  },
  {
    kicker: '6.3', title: "Molekul polimer", sub: "unit ulangan dan berat molekul",
    body: `
      <p class="lede">Polimer ialah molekul yang terdiri daripada beribu-ribu unit kecil yang serupa dalam satu rantai. Polietilena, plastik yang paling biasa, ialah etilena, C<sub>2</sub>H<sub>4</sub>, bercantum hujung ke hujung.</p>
      <p>Setiap karbon berikat kovalen dengan dua karbon dalam rantai dan dua hidrogen. Bahagian terkecil rantai yang berulang ialah <b>unit ulangan</b> (merah), —CH<sub>2</sub>—CH<sub>2</sub>— bagi polietilena. Gantikan satu hidrogen dengan klorin dan rantai itu ialah poli(vinil klorida), PVC; gantikan keempat-empatnya dengan fluorin dan ia ialah Teflon, PTFE.</p>
      <p>Rantai dalam sampel tidak semuanya sama panjang, maka berat molekul ialah purata. <b>Purata bilangan</b> memberi pemberat kepada setiap julat saiz mengikut bilangan rantai di dalamnya; <b>purata berat</b> mengikut jisim di dalamnya:</p>
      <div class="eq">${tex(String.raw`\bar M_n = \sum x_i M_i,\qquad \bar M_w = \sum w_i M_i`)}</div>
      <p>Bagi taburan satu sampel dalam tujuh julat, ini memberikan ${r0(M.MN)} dan ${r0(M.MWW)} g/mol. <b>Darjah pempolimeran</b> ialah purata bilangan unit ulangan dalam satu rantai:</p>
      <div class="eq">${tex(String.raw`DP = \frac{\bar M_n}{m}`)}</div>
      <p><b>Contoh.</b> Polietilena hipotesis dengan <i>M̄<sub>n</sub></i> = ${M.PE_MN.toLocaleString('en-US')} g/mol. Unit ulangan ialah 2(${M.AW.C}) + 4(${M.AW.H}) = ${f(M.MER.polyethylene)} g/mol, maka <i>DP</i> = ${r0(M.PE_DP)}. Rantai yang lebih panjang lebih kusut, yang meningkatkan takat lebur dan kekuatan.</p>`,
    cam: { target: [SC.chain - 0.4, 0, 0], az: 0, el: 18, dist: 32 }, lit: 'mer', look: {}, scene: 'chain',
    fig: "Rantai polietilena",
  },
  {
    kicker: '6.4', title: "Struktur molekul", sub: "termoplastik dan termoset",
    body: `
      <p class="lede">Apa yang rantai itu bercantum dengan adalah sama penting dengan apa yang membentuknya.</p>
      <ul><li>Rantai <b>linear</b> hanya bercantum hujung ke hujung. Jiran dipegang oleh daya van der Waals yang lemah dan ikatan hidrogen, maka ia boleh menggelongsor (rajah menggoncangkannya).</li>
        <li>Rantai <b>bercabang</b> mempunyai rantai sisi yang memisahkannya, merendahkan ketumpatan: polietilena berketumpatan rendah bercabang, yang berketumpatan tinggi hampir linear.</li>
        <li>Rantai <b>berpaut silang</b> diikat kepada jirannya oleh ikatan kovalen (merah). Getah dipaut silang dengan sulfur apabila ia <b>divulkanisasi</b>.</li>
        <li>Polimer <b>rangkaian</b> mempunyai unit dengan tiga atau lebih ikatan aktif dan membentuk satu jaringan 3D, seperti epoksi dan fenol-formaldehid.</li></ul>
      <p>Ini membahagikan polimer mengikut cara ia bertindak balas terhadap haba. <b>Termoplastik</b> (linear atau bercabang) menjadi lembut apabila dipanaskan dan mengeras apabila disejukkan, berulang kali, maka ia boleh dibentuk dan dikitar semula. <b>Termoset</b> (berpaut silang banyak atau rangkaian) ditetapkan selama-lamanya apabila ia mengeras: pemanasan tidak melembutkannya, dan haba yang terlalu banyak memutuskan ikatan dan menghangusnya. Termoset secara amnya lebih keras, lebih kuat dan lebih stabil pada suhu tinggi.</p>`,
    cam: { target: [SC.structures, 0, 0], az: 0, el: 8, dist: 44 }, lit: 'crosslinked', look: {}, scene: 'structures',
    fig: "Linear, bercabang, berpaut silang dan rangkaian",
  },
  {
    kicker: '6.5', title: "Kehabluran, peleburan dan peralihan kaca", sub: "T_g dan T_m",
    body: `
      <p class="lede">Rantai polimer boleh menyusun diri dan melipat menjadi hablur teratur, tetapi rantai panjang yang berselirat jarang berjaya melakukannya di mana-mana. Kebanyakan polimer ialah <b>separa hablur</b>: kawasan hablur dalam kawasan amorf.</p>
      <p>Rantai linear dengan kumpulan sisi yang kecil dan sekata menghablur paling mudah; rantai bercabang, berpaut silang atau tidak sekata paling sukar. Kehabluran yang lebih tinggi bermakna ketumpatan, kekakuan dan kekuatan yang lebih tinggi.</p>
      <p>Panaskan polimer dan perhatikan <b>isi padu tentu</b>nya (isi padu per gram). Hablur melebur pada <b>suhu lebur</b> <i>T<sub>m</sub></i>, dengan lonjakan. Polimer amorf tiada lonjakan; pada <b>suhu peralihan kaca</b> <i>T<sub>g</sub></i> cerunnya berubah apabila ia bertukar daripada kaca yang tegar menjadi pepejal seperti getah. Polimer separa hablur (merah) menunjukkan kedua-duanya. (Lengkung itu hipotesis.)</p>
      <table class="data"><tr><th>polimer</th><th><i>T<sub>g</sub></i> (°C)</th><th><i>T<sub>m</sub></i> (°C)</th></tr>
        ${M.TGM.map(([n, g, m]) => `<tr><td>${n}</td><td>${neg(g)}</td><td>${m}</td></tr>`).join('')}</table>
      <p>Itulah sebabnya polietilena fleksibel pada suhu bilik (di atas <i>T<sub>g</sub></i>nya) dan polistirena seperti kaca dan rapuh (di bawahnya). Rantai kaku, kumpulan sisi yang besar dan kumpulan berkutub menaikkan kedua-dua suhu.</p>`,
    cam: { target: [SC.polyT, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'semi', look: {}, scene: 'polyT',
    fig: "Isi padu tentu melawan suhu",
  },
  {
    kicker: '6.6', title: "Kelakuan mekanik polimer", sub: "rapuh, plastik dan elastomerik",
    body: `
      <p class="lede">Polimer diuji seperti logam, tetapi lengkungnya mempunyai tiga bentuk, dan kesemuanya berubah dengan kuat mengikut suhu dan kelajuan ia ditarik.</p>
      <ul><li>Polimer <b>rapuh</b> (biru) berkelakuan seperti seramik: hampir linear sehingga patah.</li>
        <li>Polimer <b>plastik</b> (merah) beralah, kemudian membentuk leher. Dalam logam, leher terus menyempit; dalam polimer, rantai di leher menyusun diri dan menguat, maka leher merebak sepanjang spesimen, dan tegasan meningkat semula sebelum patah.</li>
        <li><b>Elastomer</b> (hitam) ialah rantai yang berpaut silang ringan di atas <i>T<sub>g</sub></i>nya. Penarikan melonggarkan lilitan rantai; paut silang menariknya kembali. Ia meregang beberapa kali ganda panjangnya dan pulih.</li></ul>
      <p>Modulus polimer terentang daripada kira-kira 7 MPa hingga 4 GPa (logam: 48 hingga 410 GPa) dan kekuatan tegangan daripada kira-kira 10 hingga 100 MPa. Memanaskan polimer, atau menariknya dengan lebih perlahan, merendahkan modulus dan kekuatannya serta meningkatkan kemuluran. (Ketiga-tiga lengkung itu hipotesis.)</p>`,
    cam: { target: [SC.pss, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'plastic', look: {}, scene: 'pss',
    fig: "Tiga jenis lengkung tegasan–terikan polimer",
  },
  {
    kicker: '6.7', title: "Komposit bertetulang gentian", sub: "petua campuran",
    body: `
      <p class="lede"><b>Komposit</b> ialah dua atau lebih bahan yang digabungkan: <b>matriks</b> berterusan dan <b>fasa tertabur</b> di dalamnya. Konkrit ialah batu kerikil dalam simen; gentian kaca ialah gentian kaca dalam polimer.</p>
      <p>Tarik komposit sepanjang gentian selari berterusan dan gentian serta matriks meregang bersama (<b>isoterikan</b>). Setiap satu menanggung tegasan mengikut kadar modulusnya, dan modulus komposit ialah purata berpemberat isi padu, <b>petua campuran</b>:</p>
      <div class="eq">${tex(String.raw`E_{cl} = E_mV_m + E_fV_f`)}</div>
      <p><b>Contoh.</b> Gentian kaca (<i>E<sub>f</sub></i> = ${C.Ef} GPa) pada ${C.Vf * 100} vol% dalam poliester (<i>E<sub>m</sub></i> = ${C.Em} GPa):</p>
      <div class="eq">${tex(String.raw`E_{cl} = (${C.Em})(${C.Vm.toFixed(1)}) + (${C.Ef})(${C.Vf}) = ${f(M.E_CL, 1)}\ \text{GPa},\qquad \frac{F_f}{F_m} = \frac{E_fV_f}{E_mV_m} = ${f(M.LOAD_RATIO, 1)}`)}</div>
      <p>Gentian menanggung ${f(M.LOAD_RATIO, 1)} kali ganda beban yang ditanggung matriks. Apabila ditarik merentasi gentian, kedua-duanya menanggung tegasan yang sama (<b>isotegasan</b>) dan modulus jauh lebih rendah:</p>
      <div class="eq">${tex(String.raw`E_{ct} = \frac{E_mE_f}{V_mE_f + V_fE_m} = ${f(M.E_CT)}\ \text{GPa}`)}</div>
      <p>Dua garis pada graf membatasi modulus bagi sebarang arah pembebanan. Komposit gentian selari sangat kaku di satu arah dan lemah di arah yang lain, maka komponen dibuat daripada lapisan yang diletakkan pada sudut berbeza.</p>`,
    cam: { target: [SC.fibers - 0.7, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'upper', look: {}, scene: 'fibers',
    fig: "Modulus membujur dan melintang",
  },
  {
    kicker: '6.8', title: "Panjang gentian dan matriks", sub: "mengapa gentian mesti cukup panjang",
    body: `
      <p class="lede">Beban masuk ke dalam gentian melalui matriks, melalui ricih di sepanjang permukaan gentian. Berhampiran setiap hujung gentian, panjangnya tidak cukup untuk membina tegasan penuh.</p>
      <p>Gentian mencapai kekuatan penuh hanya jika ia lebih panjang daripada <b>panjang genting</b>:</p>
      <div class="eq">${tex(String.raw`l_c = \frac{\sigma_f^*d}{2\tau_c}`)}</div>
      <p>σ<sub><i>f</i></sub>* ialah kekuatan gentian, <i>d</i> diameternya dan τ<sub><i>c</i></sub> kekuatan ricih ikatan antara gentian dengan matriks (atau matriks, jika lebih rendah). Bagi gentian kaca hipotesis dengan σ<sub><i>f</i></sub>* = ${M.LC.sf} MPa dan <i>d</i> = ${M.LC.d * 1000} µm dalam matriks dengan τ<sub><i>c</i></sub> = ${M.LC.tau} MPa,</p>
      <div class="eq">${tex(String.raw`l_c = \frac{(${M.LC.sf})(${M.LC.d})}{2(${M.LC.tau})} = ${f(M.LC_L, 3)}\ \text{mm}`)}</div>
      <p>Gentian yang jauh lebih panjang daripada <i>l<sub>c</sub></i> (lebih kurang 15 kali ganda) dikira sebagai <b>berterusan</b> dan menanggung hampir seluruh bahagiannya; yang jauh lebih pendek hampir tidak menetulang langsung. Dalam komposit, matriks juga mengikat gentian, melindungi permukaannya daripada calar yang akan memulakan retakan, dan menghalang retakan dalam satu gentian daripada merebak ke yang seterusnya.</p>
      <p>Memilih antara semua kelas ini ialah satu tukar ganti: logam untuk keliatan, seramik untuk kekerasan dan haba, polimer untuk keringanan dan kemudahan dibentuk, dan komposit untuk mendapatkan lebih daripada satu.</p>`,
    cam: { target: [SC.fibers - 5.2, 0, 0], az: 30, el: 18, dist: 20 }, lit: 'matrix', look: {}, scene: 'fibers',
    fig: "Matriks menyalurkan beban ke dalam gentian",
  },
];

export const PLATES = {
  nacl: { text: "Garam batu: anion Cl⁻ (kertas) pada kekisi padu berpusat muka, Na⁺ dalam ruang oktahedron di antaranya.", facts: () => [['a', `${f(M.NACL_A, 3)} nm`], ["NaCl setiap sel", '4'], ['ρ', `${f(M.NACL_RHO)} g/cm³`]] },
  naclcation: { text: "Ion natrium: setiap satu menyentuh enam ion klorida, pada sudut oktahedron.", facts: () => [['r_Na⁺', `${I['Na⁺']} nm`], ['r_C/r_A', f(M.R_NACL, 3)], ['coordination', '6']] },
  cscl: { text: "Sesium klorida: Cl⁻ pada sudut kubus, Cs⁺ di tengahnya. Ia bukan BCC: kedua-dua tapak mengandungi ion yang berbeza.", facts: () => [['a', `${f(M.CSCL_A, 3)} nm`]] },
  csclcation: { text: "Ion sesium: cukup besar untuk menyentuh lapan ion klorida.", facts: () => [['r_Cs⁺', `${I['Cs⁺']} nm`], ['r_C/r_A', f(M.R_CSCL, 3)], ['coordination', '8']] },
  bar: { text: "Bar seramik segi empat tepat, dibebankan dalam lenturan tiga titik.", facts: () => [['b', `${Bd.b} mm`], ['d', `${Bd.d} mm`]] },
  supports: { text: "Dua penggelek di bawah bar, berjarak rentang L.", facts: () => [['L', `${Bd.L} mm`]] },
  bendload: { text: "Beban, ditekan ke bawah di tengah rentang.", facts: () => [["F semasa patah", `${Bd.F} N`]] },
  tensionface: { text: "Muka bawah, dalam tegangan. Tegasan paling tinggi di sini, di tengah rentang, dan retakan bermula pada kecacatan di muka ini.", facts: () => [['σ_fs', `${r0(M.BEND_S)} MPa`]] },
  carbons: { text: "Tulang belakang karbon, bentuk zigzag: sudut C–C–C kira-kira 109°.", facts: () => [['C', `${M.AW.C} g/mol`]] },
  hydrogens: { text: "Dua atom hidrogen pada setiap karbon.", facts: () => [['H', `${M.AW.H} g/mol`]] },
  mer: { text: "Satu unit ulangan polietilena: dua karbon dan empat hidrogen.", facts: () => [['m', `${f(M.MER.polyethylene)} g/mol`], ["DP pada 100 000 g/mol", r0(M.PE_DP)]] },
  linear: { text: "Rantai linear: hanya daya lemah di antaranya.", facts: () => [['examples', "HDPE, PVC, nilon"]] },
  branched: { text: "Rantai bercabang: cabang sisi menghalangnya daripada terpadat rapat.", facts: () => [['example', 'LDPE']] },
  crosslinked: { text: "Rantai berpaut silang: pautan kovalen (merah) antara jiran menghalangnya daripada menggelongsor.", facts: () => [['example', "getah tervulkan"]] },
  network: { text: "Rangkaian: setiap unit berikat dalam tiga dimensi.", facts: () => [['examples', "epoksi, fenolik"]] },
  amorphous: { text: "Polimer amorf: tiada lonjakan peleburan, hanya perubahan cerun pada peralihan kaca.", facts: () => [['T_g', `${M.SV.tg} °C`]] },
  semi: { text: "Polimer separa hablur: satu kekusutan pada T_g, kemudian lonjakan beransur sekitar T_m apabila hablurnya melebur. Hipotesis.", facts: s => { const t = M.polyTAt(M.U(s, 'polyT')); return [['T', `${r0(t)} °C`], ['v', `${f(M.vSemi(t), 3)} cm³/g`], ['state', t < M.SV.tg ? 'glassy' : t < M.SV.tm - 15 ? "seperti getah, sebahagiannya hablur" : t < M.SV.tm + 15 ? 'melting' : 'liquid']]; } },
  crystalline: { text: "Polimer hablur sepenuhnya yang unggul: lonjakan tajam pada takat lebur.", facts: () => [['T_m', `${M.SV.tm} °C`]] },
  brittle: { text: "Polimer rapuh: kaku, hampir linear, patah pada beberapa peratus terikan. Hipotesis.", facts: () => [['fracture', `${M.PSS.brittle.at(-1)[1]} MPa pada ${M.PSS.brittle.at(-1)[0] * 100}%`]] },
  plastic: { text: "Polimer plastik: beralah, membentuk leher, leher merebak apabila rantai menyusun diri, kemudian ia patah. Hipotesis.", facts: () => [['yield', `${M.PSS.plastic[2][1]} MPa`], ["terikan patah", `${M.PSS.plastic.at(-1)[0] * 100}%`]] },
  elastomer: { text: "Elastomer: lembut dan boleh meregang, pulih apabila dilepaskan. Hipotesis.", facts: () => [["terikan patah", `${M.PSS.elastomer.at(-1)[0] * 100}%`]] },
  matrix: { text: "Matriks: ia memegang gentian pada tempatnya, menyalurkan beban ke dalamnya melalui ricih, dan melindunginya.", facts: () => [['E_m', `${C.Em} GPa`], ['V_m', C.Vm.toFixed(1)]] },
  fiber: { text: "Gentian kaca berterusan dan selari: jauh lebih kaku dan lebih kuat daripada matriks.", facts: () => [['E_f', `${C.Ef} GPa`], ['V_f', `${C.Vf}`], ["l_c (6.8)", `${f(M.LC_L, 3)} mm`]] },
  fload: { text: "Beban, sepanjang gentian dan kemudian merentasinya.", facts: s => [['now', M.fiberAt(M.U(s, 'fibers')).trans > 0.5 ? 'transverse' : 'longitudinal']] },
  upper: { text: "Modulus membujur: petua campuran. Gentian dan matriks berkongsi terikan.", facts: () => [["E_cl pada V_f = 0.4", `${f(M.E_CL, 1)} GPa`], ['F_f/F_m', f(M.LOAD_RATIO, 1)]] },
  lower: { text: "Modulus melintang: gentian dan matriks berkongsi tegasan, dan matriks yang lembut mendominasi.", facts: () => [["E_ct pada V_f = 0.4", `${f(M.E_CT)} GPa`]] },
};
