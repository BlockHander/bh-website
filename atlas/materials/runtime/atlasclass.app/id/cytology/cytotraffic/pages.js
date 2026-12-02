// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Bab 4", title: "Lalu lintas vesikel", sub: "selubung, SNARE, Golgi, dan endositosis",
    body: `
      <p class="lede">Protein yang masuk ke RE tidak perlu lagi menembus membran. Protein itu berpindah dalam gelembung membran kecil, yaitu vesikel, yang bertunas dari satu kompartemen dan melebur dengan kompartemen berikutnya, membawa isi sekaligus membrannya.</p>
      <p>Dua jalur melintasi sel. Jalur <b>sekretori</b> (biosintetik) menuju keluar: RE, Golgi, lalu lisosom, granula sekretori, atau permukaan sel. Jalur <b>endositik</b> menuju ke dalam: dari permukaan ke endosom dan lisosom. Keduanya bergantung pada langkah yang sama: bertunas, bertambat, melebur.</p>
      <p>James Rothman, Randy Schekman, dan Thomas Südhof berbagi Hadiah Nobel Fisiologi atau Kedokteran 2013 karena menguraikan mesin ini.</p>`,
    cam: { target: [ST.bud, 0, 0], az: -12, el: 8, dist: 25 }, lit: 'clathrin', look: {}, scene: 'bud',
    fig: "Vesikel berselubung yang bertunas",
  },
  {
    kicker: '4.1', title: "Vesikel berselubung", sub: "bertunas dari membran",
    body: `
      <p class="lede">Membran yang datar tidak bertunas dengan sendirinya. <b>Selubung</b> protein berhimpun pada sisi sitosolnya, mengumpulkan muatan yang tepat, dan membengkokkan membran menjadi tunas.</p>
      <table class="data">
        <tr><th>selubung</th><th>jalur</th><th>direkrut oleh</th></tr>
        ${M.COATS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p><b>Klatrin</b> adalah triskelion berkaki tiga yang terdiri dari tiga rantai berat dan tiga rantai ringan; triskelion saling mengunci menjadi keranjang berupa segi enam dan segi lima. Klatrin tidak menyentuh muatan: <b>protein adaptor</b> mengikat klatrin sekaligus ekor reseptor muatan, sehingga selubung memilih apa yang boleh masuk. Saat tunas makin dalam, <b>dinamin</b>, sebuah GTPase, melingkari lehernya dan menjepitnya hingga lepas. Tak lama kemudian, selubung terlepas agar vesikel dapat melebur.</p>
      <p>Vesikel itu kecil. Satu vesikel selebar ${M.BUD.d} nm memiliki luas membran</p>
      <div class="eq">${tex(String.raw`4\pi r^2 = 4\pi \times ${M.BUD.d / 2}^2 \approx ${big(M.AREA80)}\ \text{nm}^2`)}</div>
      <p>dan pada sekitar ${M.BUD.lipidArea} nm² per lipid di setiap dari kedua lapisan, vesikel itu membawa kira-kira ${big(M.LIPIDS80 / 1000)},000 lipid.</p>
      <p>Waktu pemasangan selubung diatur oleh GTPase kecil. Sar1 (untuk COPII) dan Arf1 (untuk COPI dan klatrin di Golgi) mengikat membran hanya dalam bentuk GTP; ketika menghidrolisis GTP, keduanya melepas, dan selubung terurai.</p>`,
    cam: { target: [ST.bud, 0, 0], az: 0, el: 6, dist: 23 }, lit: 'clathrin', look: {}, scene: 'bud',
    fig: "Lubang berselubung klatrin yang terjepit lepas",
  },
  {
    kicker: '4.2', title: "Penambatan dan peleburan", sub: "Rab, penambat, dan SNARE",
    body: `
      <p class="lede">Vesikel harus melebur dengan membran yang tepat dan tidak dengan yang lain. Dua keluarga protein menjodohkannya.</p>
      <p><b>Protein Rab</b>, lebih dari 60 jenis pada manusia, adalah GTPase yang menandai kompartemen: Rab5 menandai endosom awal, Rab7 endosom akhir, Rab1 jalur RE ke Golgi. Rab-GTP pada vesikel ditangkap oleh <b>protein penambat</b> yang panjang pada sasaran yang benar, yang menarik vesikel mendekat.</p>
      <p><b>SNARE</b> yang melakukan peleburan. <b>v-SNARE</b> pada vesikel (sinaptobrevin pada sinaps) berpasangan dengan <b>t-SNARE</b> pada sasaran (sintaksin dan SNAP-25). ${M.SNARE.helices} heliksnya, ${M.SNARE.v} dari vesikel dan ${M.SNARE.t} dari sasaran, menutup seperti ritsleting dari ujungnya hingga ke membran, dan energi yang dilepas memaksa kedua lapisan ganda menjadi satu. Muatan tumpah ke dalam sasaran, dan membran vesikel menjadi bagian darinya.</p>
      <p>Sesudahnya, SNARE berada dalam satu membran sebagai seikat yang rapat. <b>NSF</b>, sebuah ATPase, menariknya hingga terpisah agar dapat dipakai lagi.</p>
      <table class="data">
        <tr><th>toksin</th><th>efek</th></tr>
        ${M.TOXINS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>
      <p>Kedua toksin adalah protease yang menyasar SNARE neuron: toksin itu mencegah vesikel sinaps melebur, sehingga neurotransmiter tidak pernah dilepas. Toksin botulinum, dalam dosis sangat kecil, dipakai untuk melemaskan otot dalam kedokteran dan kosmetik.</p>`,
    cam: { target: [ST.snare, 0, 0], az: -8, el: 6, dist: 24 }, lit: 'snares', look: {}, scene: 'snare',
    fig: "Vesikel yang bertambat dan melebur",
  },
  {
    kicker: '4.3', title: "Aparatus Golgi", sub: "pemrosesan dan penyortiran",
    body: `
      <p class="lede">Golgi adalah tumpukan sisterna pipih, biasanya empat sampai enam. Bahan masuk di sisi <b>cis</b>, dari RE, dan keluar di sisi <b>trans</b>, telah disortir menurut tujuannya.</p>
      <p>Cara muatan bergerak melaluinya sebagian besar adalah <b>pematangan sisterna</b>: sisterna cis baru terbentuk dari vesikel yang datang dari RE, lalu setiap sisterna bergerak naik di dalam tumpukan dan berubah sifat, sementara vesikel COPI membawa enzim-enzim sebelumnya kembali turun ke sisterna yang lebih muda di belakangnya. Muatan menumpang di dalam sisterna; enzim tetap di tempat karena dibawa kembali. Itulah yang diperlihatkan gambar.</p>
      <p>Di sepanjang jalan, oligosakarida terikat-N yang diterima setiap protein di RE diubah bentuknya:</p>
      <table class="data">
        <tr><th>di mana</th><th>apa yang terjadi</th></tr>
        ${M.GLYCAN.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>
      <p>Dua label melakukan penyortiran. Protein RE yang larut membawa <b>KDEL</b> ujung-C; jika bocor ke Golgi, reseptor KDEL mengikatnya dan vesikel COPI membawanya kembali. Enzim lisosom mendapat <b>manosa 6-fosfat</b> di Golgi cis; di jaringan trans Golgi, reseptor M6P mengikatnya dan mengirimnya dalam vesikel berselubung klatrin ke endosom, lalu dari sana ke lisosom. Pada <b>penyakit sel-I</b>, enzim yang menambahkan fosfat itu hilang: enzim lisosom malah disekresikan, dan bahan yang tidak tercerna memenuhi lisosom.</p>`,
    cam: { target: [ST.golgi, 0, 0], az: -18, el: 12, dist: 24 }, lit: 'golgiCargo', look: {}, scene: 'golgi',
    fig: "Tumpukan Golgi yang mematang",
  },
  {
    kicker: '4.4', title: "Sekresi", sub: "eksositosis konstitutif dan terregulasi",
    body: `
      <p class="lede">Protein meninggalkan jaringan trans Golgi menuju permukaan sel melalui dua jalur.</p>
      <p>Pada <b>sekresi konstitutif</b>, yang dijalankan setiap sel sepanjang waktu, vesikel bertunas dari trans Golgi dan melebur dengan membran plasma begitu tiba. Vesikel mengantarkan lipid dan protein membran baru, dan mengeluarkan hal-hal seperti kolagen dan protein lain dari matriks ekstraseluler. Protein tanpa sinyal penyortiran lain mengikuti jalur ini secara bawaan.</p>
      <p>Pada <b>sekresi terregulasi</b>, sel khusus (sel endokrin, sel eksokrin, neuron) mengemas protein ke dalam <b>granula sekretori</b>, tempat muatan memadat menjadi inti padat. Granula menunggu dekat membran sampai suatu sinyal, biasanya kenaikan Ca²⁺ sitosol dari sekitar ${M.SEC.ca[0]} µM menjadi sekitar ${M.SEC.ca[1]} µM, membuatnya melebur. Sel β pankreas menyimpan sekitar ${big(M.SEC.granules)} granula insulin; kenaikan glukosa darah memicu sinyal Ca²⁺ yang melepaskannya.</p>
      <p>Protein dapat dipotong di tengah jalan. Proinsulin, satu rantai, dibelah di dalam granula menjadi dua rantai insulin dan peptida-C, yang dilepas bersamanya; itulah sebabnya uji peptida-C mengukur seberapa banyak insulin yang dibuat pankreas pasien sendiri.</p>
      <p>Setiap peleburan menambahkan membran vesikel ke permukaan. Sel yang banyak menyekresi akan membengkak tanpa batas, sehingga endositosis mengambil kembali membran dengan laju yang sama.</p>`,
    cam: { target: [ST.secrete, 0, 0], az: 0, el: 6, dist: 25 }, lit: 'granules', look: {}, scene: 'secrete',
    fig: "Dua jalan keluar dari sel",
  },
  {
    kicker: '4.5', title: "Endositosis dan lisosom", sub: "reseptor LDL",
    body: `
      <p class="lede">Sel mengambil molekul besar tertentu melalui <b>endositosis diperantarai reseptor</b>: reseptor berkumpul di lubang berselubung klatrin, lubang itu menguncup ke dalam, dan muatan dikirim ke endosom dan, sering, ke lisosom.</p>
      <p>Contoh klasiknya adalah kolesterol. Kolesterol beredar dalam darah dalam <b>lipoprotein densitas rendah</b> (LDL), partikel selebar sekitar ${M.LDL.d} nm, masing-masing membawa sekitar ${big(M.LDL.esters)} molekul kolesteril ester. Pada gambar:</p>
      <table class="data">
        <tr><th>langkah</th><th></th></tr>
        <tr><td>1</td><td>LDL mengikat reseptor LDL yang berkumpul di lubang berselubung</td></tr>
        <tr><td>2</td><td>lubang menguncup ke dalam sebagai vesikel berselubung dan kehilangan selubungnya</td></tr>
        <tr><td>3</td><td>vesikel melebur dengan <b>endosom awal</b>, pH sekitar ${M.PH.earlyEndo}</td></tr>
        <tr><td>4</td><td>asam membuat LDL melepas; reseptor bertunas dan kembali ke permukaan</td></tr>
        <tr><td>5</td><td>LDL berlanjut ke lisosom, tempat kolesteril esternya dipecah menjadi kolesterol bebas</td></tr>
      </table>
      <p>Satu reseptor menempuh satu perjalanan pulang-pergi kira-kira setiap ${M.LDL.recycleMin} menit. Michael Brown dan Joseph Goldstein menemukan jalur ini dengan mempelajari <b>hiperkolesterolemia familial</b>: pasien yang reseptornya hilang atau tidak dapat berkumpul di lubang berselubung menyimpan LDL dalam darahnya, dan mengalami aterosklerosis sejak muda. Mereka memenangkan Hadiah Nobel Fisiologi atau Kedokteran 1985.</p>
      <p><b>Lisosom</b> memuat sekitar ${M.HYDROLASES} jenis hidrolase asam yang bekerja paling baik pada pH sekitar ${M.PH.lyso}. ATPase tipe-V memompa H⁺ masuk, menjaga [H⁺] sekitar 10<sup>${f(M.PH.cytosol - M.PH.lyso)}</sup> ≈ ${big(M.H_RATIO)} kali [H⁺] sitosol. Jika lisosom bocor, enzimnya hanya sedikit merusak pada pH netral sitosol.</p>
      <p>Endositosis berlangsung sibuk. Makrofag mengambil sekitar ${M.MACRO.perMin}% membran plasmanya setiap menit, seluruh permukaannya dalam sekitar ${f(M.WHOLE_MIN, 0)} menit, dan mengembalikannya secepat itu pula.</p>`,
    cam: { target: [ST.ldl, 0, 0], az: -8, el: 6, dist: 26 }, lit: 'ldl', look: {}, scene: 'ldl',
    fig: "LDL masuk ke dalam sel",
  },
];

export const PLATES = {
  pm: { text: "Membran plasma, tempat lubang berselubung klatrin terbentuk.", facts: () => [['coat', 'clathrin']] },
  budVesicle: { text: "Tunas makin dalam pada leher yang menyempit dan terjepit lepas sebagai vesikel, membawa reseptor muatan (merah).", facts: s => [['step', M.budStep(s.c)], ['diameter', `≈ ${M.BUD.d} nm`]] },
  clathrin: { text: "Triskelion klatrin (biru) berhimpun menjadi sangkar pada sisi sitosol, lalu terlepas begitu vesikel bebas.", facts: () => [['triskelion', "3 rantai berat + 3 rantai ringan"], ['cage', "segi enam dan segi lima"]] },
  dynamin: { text: "Dinamin melingkari leher dan mengencangkannya dengan GTP, hingga membran terbelah.", facts: () => [['energy', 'GTP']] },
  target: { text: "Membran sasaran, dengan t-SNARE yang hanya cocok dengan vesikel yang benar.", facts: () => [['t-SNAREs', "sintaksin, SNAP-25"]] },
  dockVesicle: { text: "Vesikel transpor yang membawa muatan (merah), bertambat lalu melebur.", facts: s => [['step', M.fuseStep(s.c)]] },
  snares: { text: "Satu heliks v-SNARE (merah) dan tiga heliks t-SNARE (biru) menutup seperti ritsleting menjadi seikat yang menarik kedua membran saling mendekat.", facts: () => [['helices', `${M.SNARE.v} + ${M.SNARE.t}`], ["dipisahkan oleh", "NSF, dengan ATP"]] },
  rab: { text: "Rab-GTP pada vesikel ditangkap oleh protein penambat pada membran sasaran.", facts: () => [["Rab pada manusia", "lebih dari 60"]] },
  stack: { text: "Setiap sisterna terbentuk di sisi cis, naik, mematang, dan keluar di sisi trans sebagai vesikel dan granula.", facts: () => [['cisternae', "biasanya 4–6"]] },
  golgiCargo: { text: "Protein sekretori (merah) naik melalui tumpukan di dalam sisternanya.", facts: () => M.GLYCAN.slice(1).map(([a, b]) => [a, b]) },
  retrieval: { text: "Vesikel COPI membawa enzim Golgi kembali ke sisterna yang lebih muda, dan protein RE yang lolos (KDEL) kembali ke RE.", facts: () => [['coat', 'COPI'], ["sinyal pengambilan kembali ke RE", 'KDEL']] },
  erExit: { text: "Vesikel COPII meninggalkan tempat keluar RE dan melebur membentuk setiap sisterna cis yang baru.", facts: () => [['coat', 'COPII'], ['GTPase', 'Sar1']] },
  cellEdge: { text: "Membran plasma, bertambah luas dengan setiap peleburan dan menyusut dengan setiap endositosis.", facts: () => [['balance', "eksositosis = endositosis"]] },
  constitutive: { text: "Vesikel melebur begitu tiba, tanpa sinyal.", facts: () => [['in', "setiap sel"]] },
  granules: { text: "Granula berinti padat menunggu di bawah membran, dan melebur bersamaan ketika Ca²⁺ naik.", facts: s => [['Ca²⁺', `${M.caAt(s.c)} µM`], ["granula sel β", `≈ ${big(M.SEC.granules)}`]] },
  calcium: { text: "Pemicunya: Ca²⁺ yang masuk melalui kanal menaikkan kadar sitosol sekitar sepuluh kali lipat sesaat.", facts: s => [["Ca²⁺ sekarang", `${M.caAt(s.c)} µM`]] },
  ldlMembrane: { text: "Membran plasma, tempat reseptor LDL berkumpul di lubang berselubung.", facts: () => [["selubung lubang", "klatrin + adaptor AP2"]] },
  ldl: { text: "Partikel LDL (merah): kulit berupa fosfolipid, kolesterol, dan satu protein apoB mengelilingi inti kolesteril ester.", facts: s => [['step', M.ldlStep(s.c)], ['size', `≈ ${M.LDL.d} nm`], ["kolesteril ester", `≈ ${big(M.LDL.esters)}`]] },
  ldlR: { text: "Reseptor LDL (biru) ikut masuk, melepas di dalam asam endosom, dan kembali ke permukaan.", facts: () => [["perjalanan pulang-pergi", `≈ ${M.LDL.recycleMin} menit`]] },
  endosome: { text: "Endosom awal, stasiun penyortiran: yang telah melepas reseptornya berlanjut ke lisosom; reseptor kembali.", facts: () => [['pH', `${M.PH.earlyEndo}`]] },
  lysosome: { text: "Lisosom, dijaga tetap asam oleh pompa proton, tempat makromolekul dicerna.", facts: () => [['pH', `${M.PH.lyso}`], ['hydrolases', `≈ ${M.HYDROLASES} jenis`], ["[H⁺] dibanding sitosol", `${big(M.H_RATIO)} ×`]] },
};
