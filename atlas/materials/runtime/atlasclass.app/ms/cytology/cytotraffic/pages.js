// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Bab 4", title: "Lalu lintas vesikel", sub: "salutan, SNARE, Golgi dan endositosis",
    body: `
      <p class="lede">Protein yang memasuki RE tidak perlu merentasi membran lagi. Ia bergerak dalam gelembung membran kecil, vesikel, yang bertunas daripada satu petak dan bercantum dengan petak seterusnya, membawa kandungan dan juga membrannya.</p>
      <p>Dua laluan melalui sel. Laluan <b>rembesan</b> (biosintesis) menuju ke luar: RE, Golgi, kemudian lisosom, granul rembesan atau permukaan sel. Laluan <b>endositosis</b> menuju ke dalam: dari permukaan ke endosom dan lisosom. Kedua-duanya bergantung pada langkah yang sama: bertunas, berlabuh, bercantum.</p>
      <p>James Rothman, Randy Schekman dan Thomas Südhof berkongsi Hadiah Nobel Fisiologi atau Perubatan 2013 kerana menemui jentera ini.</p>`,
    cam: { target: [ST.bud, 0, 0], az: -12, el: 8, dist: 25 }, lit: 'clathrin', look: {}, scene: 'bud',
    fig: "Vesikel bersalut bertunas",
  },
  {
    kicker: '4.1', title: "Vesikel bersalut", sub: "bertunas daripada membran",
    body: `
      <p class="lede">Membran yang rata tidak bertunas dengan sendirinya. <b>Salutan</b> protein terhimpun pada mukanya yang menghadap sitosol, mengumpul kargo yang betul, dan membengkokkan membran menjadi tunas.</p>
      <table class="data">
        <tr><th>salutan</th><th>laluan</th><th>direkrut oleh</th></tr>
        ${M.COATS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p><b>Klatrin</b> ialah triskelion berkaki tiga yang terdiri daripada tiga rantai berat dan tiga rantai ringan; triskelion saling mengunci menjadi bakul heksagon dan pentagon. Ia tidak menyentuh kargo: <b>protein penyesuai</b> mengikat klatrin dan juga ekor reseptor kargo, jadi salutan memilih apa yang masuk. Apabila tunas semakin dalam, <b>dinamin</b>, sejenis GTPase, membelit lehernya dan mencubitnya putus. Tidak lama kemudian, salutan tertanggal supaya vesikel dapat bercantum.</p>
      <p>Vesikel kecil. Satu vesikel selebar ${M.BUD.d} nm mempunyai luas membran</p>
      <div class="eq">${tex(String.raw`4\pi r^2 = 4\pi \times ${M.BUD.d / 2}^2 \approx ${big(M.AREA80)}\ \text{nm}^2`)}</div>
      <p>dan pada kira-kira ${M.BUD.lipidArea} nm² bagi setiap lipid dalam setiap satu daripada dua lapisan, ia membawa kira-kira ${big(M.LIPIDS80 / 1000)},000 lipid.</p>
      <p>Salutan ditentukan masanya oleh GTPase kecil. Sar1 (untuk COPII) dan Arf1 (untuk COPI dan klatrin pada Golgi) mengikat membran hanya dalam bentuk GTP; apabila ia menghidrolisis GTP, ia melepaskan, dan salutan terurai.</p>`,
    cam: { target: [ST.bud, 0, 0], az: 0, el: 6, dist: 23 }, lit: 'clathrin', look: {}, scene: 'bud',
    fig: "Lekuk bersalut klatrin dicubit putus",
  },
  {
    kicker: '4.2', title: "Berlabuh dan bercantum", sub: "Rab, penambat dan SNARE",
    body: `
      <p class="lede">Vesikel mesti bercantum dengan membran yang betul dan bukan yang lain. Dua keluarga protein membuat padanan itu.</p>
      <p><b>Protein Rab</b>, lebih daripada 60 jenis pada manusia, ialah GTPase yang menandakan petak: Rab5 menandakan endosom awal, Rab7 endosom lewat, Rab1 laluan RE ke Golgi. Rab-GTP pada vesikel ditangkap oleh <b>protein penambat</b> yang panjang pada sasaran yang betul, yang menarik vesikel masuk.</p>
      <p><b>SNARE</b> melakukan pencantuman. <b>v-SNARE</b> pada vesikel (sinaptobrevin pada sinaps) berpasangan dengan <b>t-SNARE</b> pada sasaran (sintaksin dan SNAP-25). ${M.SNARE.helices} heliks mereka, ${M.SNARE.v} daripada vesikel dan ${M.SNARE.t} daripada sasaran, mengancing bersama dari hujungnya ke arah membran, dan tenaga yang dibebaskan memaksa kedua-dua dwilapisan menjadi satu. Kargo tertumpah ke dalam sasaran, dan membran vesikel menjadi sebahagian daripadanya.</p>
      <p>Selepas itu, SNARE berada dalam satu membran sebagai berkas yang ketat. <b>NSF</b>, sejenis ATPase, menariknya berpisah untuk digunakan semula.</p>
      <table class="data">
        <tr><th>toksin</th><th>kesan</th></tr>
        ${M.TOXINS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>
      <p>Kedua-dua toksin ialah protease yang menyasarkan SNARE neuron: ia menghalang vesikel sinaps daripada bercantum, dan pemancar tidak pernah dilepaskan. Toksin botulinum, dalam dos yang sangat kecil, digunakan untuk merehatkan otot dalam perubatan dan kosmetik.</p>`,
    cam: { target: [ST.snare, 0, 0], az: -8, el: 6, dist: 24 }, lit: 'snares', look: {}, scene: 'snare',
    fig: "Vesikel berlabuh dan bercantum",
  },
  {
    kicker: '4.3', title: "Radas Golgi", sub: "pemprosesan dan pengisihan",
    body: `
      <p class="lede">Golgi ialah tindanan sisterna yang rata, biasanya empat hingga enam. Bahan masuk pada muka <b>cis</b>, daripada RE, dan keluar pada muka <b>trans</b>, diisih mengikut destinasinya.</p>
      <p>Cara kargo bergerak melaluinya kebanyakannya ialah <b>pematangan sisterna</b>: sisterna cis baharu terbentuk daripada vesikel yang tiba dari RE, dan setiap sisterna kemudian bergerak ke atas tindanan dan berubah sifat, apabila vesikel COPI membawa enzimnya yang terdahulu kembali ke bawah kepada sisterna yang lebih muda di belakangnya. Kargo menumpang dalam sisterna; enzim kekal di tempatnya kerana dibawa balik. Itulah yang ditunjukkan oleh rajah.</p>
      <p>Dalam perjalanan, oligosakarida terpaut-N yang diterima setiap protein dalam RE diubah suai:</p>
      <table class="data">
        <tr><th>di mana</th><th>apa yang berlaku</th></tr>
        ${M.GLYCAN.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>
      <p>Dua tanda melakukan pengisihan. Protein RE larut membawa <b>KDEL</b> hujung-C; jika ia bocor ke Golgi, reseptor KDEL mengikatnya dan vesikel COPI membawanya kembali. Enzim lisosom mendapat <b>manosa 6-fosfat</b> dalam Golgi cis; dalam rangkaian Golgi trans, reseptor M6P mengikatnya dan menghantarnya dalam vesikel bersalut klatrin ke endosom, dan dari situ ke lisosom. Dalam <b>penyakit sel-I</b> enzim yang menambah fosfat itu tiada: enzim lisosom dirembeskan sebaliknya, dan bahan yang tidak dicerna memenuhi lisosom.</p>`,
    cam: { target: [ST.golgi, 0, 0], az: -18, el: 12, dist: 24 }, lit: 'golgiCargo', look: {}, scene: 'golgi',
    fig: "Tindanan Golgi yang matang",
  },
  {
    kicker: '4.4', title: "Rembesan", sub: "eksositosis konstitutif dan terkawal",
    body: `
      <p class="lede">Protein meninggalkan rangkaian Golgi trans menuju ke permukaan sel melalui dua laluan.</p>
      <p>Dalam <b>rembesan konstitutif</b>, yang dijalankan oleh setiap sel sepanjang masa, vesikel bertunas daripada Golgi trans dan bercantum dengan membran plasma sebaik sahaja tiba. Ia menghantar lipid dan protein membran baharu, dan merembeskan bahan seperti kolagen dan protein lain matriks luar sel. Protein tanpa isyarat pengisihan lain mengambil laluan ini secara lalai.</p>
      <p>Dalam <b>rembesan terkawal</b>, sel khusus (sel endokrin, sel eksokrin, neuron) membungkus protein ke dalam <b>granul rembesan</b>, tempat kargo memekat menjadi teras tumpat. Granul menunggu berhampiran membran sehingga satu isyarat, biasanya kenaikan Ca²⁺ sitosol daripada kira-kira ${M.SEC.ca[0]} µM kepada kira-kira ${M.SEC.ca[1]} µM, menyebabkannya bercantum. Sel β pankreas menyimpan kira-kira ${big(M.SEC.granules)} granul insulin; kenaikan glukosa darah mencetuskan isyarat Ca²⁺ yang melepaskannya.</p>
      <p>Protein boleh dipotong dalam perjalanan. Proinsulin, satu rantai, dibelah dalam granul menjadi dua rantai insulin dan peptida-C, yang dilepaskan bersamanya; itulah sebabnya ujian peptida-C mengukur berapa banyak insulin yang dihasilkan oleh pankreas pesakit sendiri.</p>
      <p>Setiap pencantuman menambah membran vesikel pada permukaan. Sel yang merembes dengan banyak akan membengkak tanpa had, jadi endositosis mengambil kembali membran pada kadar yang sama.</p>`,
    cam: { target: [ST.secrete, 0, 0], az: 0, el: 6, dist: 25 }, lit: 'granules', look: {}, scene: 'secrete',
    fig: "Dua jalan keluar dari sel",
  },
  {
    kicker: '4.5', title: "Endositosis dan lisosom", sub: "reseptor LDL",
    body: `
      <p class="lede">Sel mengambil molekul besar tertentu melalui <b>endositosis berperantarakan reseptor</b>: reseptor berkumpul dalam lekuk bersalut klatrin, lekuk bertunas ke dalam, dan kargo dihantar ke endosom dan, selalunya, lisosom.</p>
      <p>Contoh klasiknya ialah kolesterol. Ia bergerak dalam darah dalam <b>lipoprotein berketumpatan rendah</b> (LDL), zarah selebar kira-kira ${M.LDL.d} nm, setiap satu membawa kira-kira ${big(M.LDL.esters)} molekul ester kolesteril. Dalam rajah:</p>
      <table class="data">
        <tr><th>langkah</th><th></th></tr>
        <tr><td>1</td><td>LDL mengikat reseptor LDL yang berkumpul dalam lekuk bersalut</td></tr>
        <tr><td>2</td><td>lekuk bertunas ke dalam sebagai vesikel bersalut dan kehilangan salutannya</td></tr>
        <tr><td>3</td><td>vesikel bercantum dengan <b>endosom awal</b>, pH kira-kira ${M.PH.earlyEndo}</td></tr>
        <tr><td>4</td><td>asid menyebabkan LDL melepaskan; reseptor bertunas dan kembali ke permukaan</td></tr>
        <tr><td>5</td><td>LDL diteruskan ke lisosom, tempat ester kolesterilnya dipecahkan untuk membebaskan kolesterol</td></tr>
      </table>
      <p>Satu reseptor membuat satu pusingan pergi balik kira-kira setiap ${M.LDL.recycleMin} minit. Michael Brown dan Joseph Goldstein menemui laluan ini dengan mengkaji <b>hiperkolesterolemia keluarga</b>: pesakit yang reseptornya tiada atau tidak dapat berkumpul dalam lekuk bersalut menyimpan LDL dalam darah mereka, dan mengalami aterosklerosis pada usia muda. Mereka memenangi Hadiah Nobel Fisiologi atau Perubatan 1985.</p>
      <p><b>Lisosom</b> mengandungi kira-kira ${M.HYDROLASES} jenis hidrolase asid yang berfungsi paling baik berhampiran pH ${M.PH.lyso}. ATPase jenis-V mengepam H⁺ masuk, mengekalkan [H⁺] kira-kira 10<sup>${f(M.PH.cytosol - M.PH.lyso)}</sup> ≈ ${big(M.H_RATIO)} kali ganda sitosol. Jika lisosom bocor, enzimnya tidak banyak merosakkan pada pH neutral sitosol.</p>
      <p>Endositosis sangat sibuk. Makrofaj mengambil masuk kira-kira ${M.MACRO.perMin}% membran plasmanya setiap minit, seluruh permukaannya dalam kira-kira ${f(M.WHOLE_MIN, 0)} minit, dan mengembalikannya sepantas itu juga.</p>`,
    cam: { target: [ST.ldl, 0, 0], az: -8, el: 6, dist: 26 }, lit: 'ldl', look: {}, scene: 'ldl',
    fig: "LDL masuk ke dalam sel",
  },
];

export const PLATES = {
  pm: { text: "Membran plasma, tempat lekuk bersalut klatrin terbentuk.", facts: () => [['coat', 'clathrin']] },
  budVesicle: { text: "Tunas semakin dalam pada leher yang menyempit dan terputus sebagai vesikel, membawa reseptor kargo (merah).", facts: s => [['step', M.budStep(s.c)], ['diameter', `≈ ${M.BUD.d} nm`]] },
  clathrin: { text: "Triskelion klatrin (biru) terhimpun menjadi sangkar pada muka sitosol, kemudian tertanggal sebaik sahaja vesikel bebas.", facts: () => [['triskelion', "3 rantai berat + 3 rantai ringan"], ['cage', "heksagon dan pentagon"]] },
  dynamin: { text: "Dinamin membelit leher dan menyempitkannya, menggunakan GTP, sehingga membran terbelah.", facts: () => [['energy', 'GTP']] },
  target: { text: "Membran sasaran, dengan t-SNARE yang hanya sepadan dengan vesikel yang betul.", facts: () => [['t-SNAREs', "sintaksin, SNAP-25"]] },
  dockVesicle: { text: "Vesikel pengangkutan yang membawa kargo (merah), berlabuh kemudian bercantum.", facts: s => [['step', M.fuseStep(s.c)]] },
  snares: { text: "Satu heliks v-SNARE (merah) dan tiga heliks t-SNARE (biru) mengancing menjadi berkas yang menarik membran bersama.", facts: () => [['helices', `${M.SNARE.v} + ${M.SNARE.t}`], ["dipisahkan oleh", "NSF, menggunakan ATP"]] },
  rab: { text: "Rab-GTP pada vesikel ditangkap oleh protein penambat pada membran sasaran.", facts: () => [["Rab pada manusia", "lebih daripada 60"]] },
  stack: { text: "Setiap sisterna terbentuk pada muka cis, naik, matang, dan keluar pada muka trans sebagai vesikel dan granul.", facts: () => [['cisternae', "biasanya 4–6"]] },
  golgiCargo: { text: "Protein rembesan (merah) menumpang naik melalui tindanan dalam sisternanya.", facts: () => M.GLYCAN.slice(1).map(([a, b]) => [a, b]) },
  retrieval: { text: "Vesikel COPI membawa enzim Golgi kembali ke sisterna yang lebih muda, dan protein RE yang terlepas (KDEL) kembali ke RE.", facts: () => [['coat', 'COPI'], ["isyarat pengambilan semula RE", 'KDEL']] },
  erExit: { text: "Vesikel COPII meninggalkan tapak keluar RE dan bercantum membentuk setiap sisterna cis baharu.", facts: () => [['coat', 'COPII'], ['GTPase', 'Sar1']] },
  cellEdge: { text: "Membran plasma, membesar dengan setiap pencantuman dan mengecil dengan setiap endositosis.", facts: () => [['balance', "eksositosis = endositosis"]] },
  constitutive: { text: "Vesikel bercantum sebaik tiba, tanpa isyarat.", facts: () => [['in', "setiap sel"]] },
  granules: { text: "Granul teras tumpat menunggu di bawah membran, dan bercantum bersama apabila Ca²⁺ meningkat.", facts: s => [['Ca²⁺', `${M.caAt(s.c)} µM`], ["granul sel β", `≈ ${big(M.SEC.granules)}`]] },
  calcium: { text: "Pencetus: Ca²⁺ yang masuk melalui saluran menaikkan paras sitosol kira-kira sepuluh kali ganda seketika.", facts: s => [["Ca²⁺ sekarang", `${M.caAt(s.c)} µM`]] },
  ldlMembrane: { text: "Membran plasma, tempat reseptor LDL berkelompok dalam lekuk bersalut.", facts: () => [["salutan lekuk", "klatrin + penyesuai AP2"]] },
  ldl: { text: "Zarah LDL (merah): cengkerang fosfolipid, kolesterol dan satu protein apoB mengelilingi teras ester kolesteril.", facts: s => [['step', M.ldlStep(s.c)], ['size', `≈ ${M.LDL.d} nm`], ["ester kolesteril", `≈ ${big(M.LDL.esters)}`]] },
  ldlR: { text: "Reseptor LDL (biru) menumpang masuk, melepaskan dalam asid endosom, dan kembali ke permukaan.", facts: () => [["pusingan pergi balik", `≈ ${M.LDL.recycleMin} min`]] },
  endosome: { text: "Endosom awal, stesen pengisihan: yang melepaskan reseptornya diteruskan ke lisosom; reseptor kembali.", facts: () => [['pH', `${M.PH.earlyEndo}`]] },
  lysosome: { text: "Lisosom, dikekalkan berasid oleh pam proton, tempat makromolekul dicerna.", facts: () => [['pH', `${M.PH.lyso}`], ['hydrolases', `≈ ${M.HYDROLASES} jenis`], ["[H⁺] berbanding sitosol", `${big(M.H_RATIO)} ×`]] },
};
