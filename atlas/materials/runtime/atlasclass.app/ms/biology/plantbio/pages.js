// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const sg = (x, n = 1) => (x > 1e-9 ? '+' : '') + f(x, n);
const r0 = x => f(x, 0);
const { R, TK } = M;
const TAU = 2 * Math.PI;

export const PAGES = [
  {
    kicker: "Bab 10", title: "Pengangkutan tumbuhan dan keupayaan air", sub: "xilem, floem dan tarikan penyejatan",
    body: `
      <p class="lede">Tumbuhan tiada jantung, namun ia mengangkat air daripada akar ke daun setinggi berpuluh meter dan menghantar gula ke mana-mana yang diperlukan.</p>
      <p>Dua tisu menjalankan pengangkutan. <b>Xilem</b> membawa air dan ion mineral ke atas daripada akar (biru dalam rajah). <b>Floem</b> membawa gula, sebagai sukrosa, daripada tempat ia dibuat atau disimpan ke tempat ia digunakan (merah), ke atas menuju tunas yang tumbuh dan ke bawah menuju akar.</p>
      <p>Tiada satu pun menggunakan pam dalam erti haiwan. Air ditarik ke atas dari atas, oleh penyejatan daripada daun. Hasil dalam floem ditolak dari atas, oleh tekanan yang terbina di tempat gula dimuatkan.</p>
      <p>Bab ini mengikuti air melalui xilem, daun dan tisu batang serta akar; kemudian gula melalui floem; kemudian <b>keupayaan air</b>, kuantiti yang menentukan arah gerakan air dalam setiap kes.</p>`,
    cam: { target: [ST.plant, 0.6, 0], az: 14, el: 8, dist: 31 }, lit: 'water', look: {}, scene: 'plant',
    fig: "Air ke atas, gula ke dua arah",
  },
  {
    kicker: "B3.2 · IB Biologi", title: "Salur xilem", sub: "tiub mati yang dibina untuk air di bawah tegangan",
    body: `
      <p class="lede">Salur xilem ialah lajur sel yang telah mati dan kosong, meninggalkan dindingnya sebagai satu paip panjang.</p>
      <table class="data">
        <tr><th>ciri</th><th>mengapa ia membantu</th></tr>
        <tr><td>dinding hujung terlarut</td><td>satu tiub berterusan daripada akar ke daun, jadi lajur air tidak terputus</td></tr>
        <tr><td>tiada sitoplasma atau nukleus (mati)</td><td>tiada apa menghalang aliran; tiada tenaga digunakan oleh salur itu sendiri</td></tr>
        <tr><td>dinding ditebalkan dengan <b>lignin</b> berbentuk cincin atau lingkaran</td><td>keras: dinding tidak runtuh ke dalam apabila air di bawah tegangan; cincin dan lingkaran masih membolehkan batang muda memanjang</td></tr>
        <tr><td><b>liang</b>: celah dalam lignin</td><td>air melalui ke sisi ke salur sebelah dan keluar ke sel daun</td></tr>
        <tr><td>sempit: kira-kira ${M.XYL_DIAM[0]}–${M.XYL_DIAM[1]} µm lebar</td><td>lekatan pada dinding menyokong lebih banyak lajur dalam tiub yang sempit</td></tr>
      </table>
      <p>Lignin ialah polimer keras dan kalis air yang dimendapkan dalam dinding selulosa. Ia yang menjadikan kayu berkayu.</p>
      <p>Aliran dalam xilem satu arah: ke atas, daripada akar ke daun. Dalam rajah, lajur (biru) naik melalui ${M.XYL.elements} unsur salur, melepasi tepi tempat dinding hujungnya dahulu berada.</p>
      <p>Konifer dan paku-pakis membawa air dalam <b>trakeid</b> sebaliknya: sel mati yang lebih sempit dengan hujung meruncing berliang, jadi air melalui daripada satu ke yang seterusnya melalui liang.</p>`,
    cam: { target: [ST.xylem + 0.3, 0, 0], az: 10, el: 10, dist: 27 }, lit: 'lignin', look: {}, scene: 'xylem',
    fig: "Sebuah salur xilem, dibelah",
  },
  {
    kicker: "B3.2 · IB Biologi", title: "Transpirasi", sub: "daun kehilangan air untuk mendapat karbon dioksida",
    body: `
      <p class="lede"><b>Transpirasi</b> ialah kehilangan wap air daripada daun dan batang tumbuhan. Ia harga fotosintesis: stoma yang membenarkan CO<sub>2</sub> masuk juga membenarkan air keluar.</p>
      <p>Di dalam daun, air <b>tersejat</b> daripada dinding sel mesofil span yang lembap ke ruang udara. Ruang udara tepu, udara luar biasanya tidak, jadi wap <b>meresap</b> keluar melalui stoma yang terbuka. Air yang ditarik daripada xilem dalam urat, melalui dinding sel, menggantikannya.</p>
      <p><b>Kutikel</b> berlilin menghentikan kebanyakan penyejatan daripada permukaan lain. <b>Sel pengawal</b> membuka dan menutup setiap stoma, lebih luas dalam cahaya, tertutup ketika kemarau (stoma dalam rajah terbuka dan menyempit).</p>
      <table class="data">
        <tr><th>faktor</th><th>kadar</th><th>kerana</th></tr>
        ${M.FACTORS.map(([a, d, w]) => `<tr><td>${a} meningkat</td><td>${d === 'up' ? 'rises' : 'falls'}</td><td>${w}</td></tr>`).join('')}
      </table>
      <p><b>Mengukurnya.</b> <b>Potometer</b> mengukur air yang diserap oleh pucuk yang dipotong, yang hampir sama dengan air yang hilang. Gelembung udara dalam tiub kapilari bergerak apabila air ditarik masuk.</p>
      <p><b>Contoh.</b> Gelembung bergerak ${M.POTO.dist} mm dalam ${M.POTO.min} minit di sepanjang kapilari berjejari ${M.POTO.r} mm. Isi padu yang diserap ialah silinder:</p>
      <div class="eq">${tex(String.raw`V = \pi r^2 L = \pi(${M.POTO.r})^2(${M.POTO.dist}) = ${M.POTO_VOL.toFixed(1)}\ \text{mm}^3`)}</div>
      <p>jadi kadarnya ialah ${M.POTO_VOL.toFixed(1)} ÷ ${M.POTO.min} = ${f(M.POTO_RATE)} mm<sup>3</sup> (µL) seminit. Mengulangi dengan kipas, lampu atau beg plastik di atas pucuk menguji setiap faktor.</p>`,
    cam: { target: [ST.leaf + 0.3, -0.6, 0], az: 10, el: 12, dist: 41 }, lit: 'vapor', look: {}, scene: 'leaf',
    fig: "Sehelai daun dalam keratan rentas",
  },
  {
    kicker: "B3.2 · IB Biologi", title: "Kohesi dan tegangan", sub: "air ditarik naik dari atas",
    body: `
      <p class="lede">Penyejatan dalam daun menarik air dalam xilem, dan tarikan itu sampai ke akar, kerana air melekat sesama sendiri.</p>
      <p><b>Tegangan.</b> Apabila air tersejat daripada dinding sel daun, lebih banyak ditarik keluar daripada xilem untuk menggantinya. Air dalam xilem berada di bawah <b>tegangan</b>: tekanan negatif, satu tarikan.</p>
      <p><b>Kohesi.</b> Molekul air berkutub dan membentuk ikatan hidrogen sesama sendiri, jadi lajur kekal bersama dan tarikan disalurkan ke bawah. Rantaian molekul dalam rajah ditarik ke atas satu jarak setiap ${M.COH.run} s.</p>
      <p><b>Lekatan.</b> Air juga berikatan hidrogen dengan selulosa dan lignin hidrofilik pada dinding, yang membantu menahan lajur dan menarik air melalui dinding sel daun.</p>
      <p>Tumbuhan tidak menggunakan ATP untuk ini: tenaganya daripada Matahari, yang menyejat air. Dinding berlignin penting di sini, kerana di bawah tegangan tiub lembut akan tersedut leper.</p>
      <p>Keupayaan air, Ψ (halaman terakhir bab ini), menurun pada setiap langkah dari tanah ke udara, dan air bergerak menuruni cerun itu:</p>
      <table class="data">
        <tr>${M.PATH.map(([n]) => `<th>${n}</th>`).join('')}<th>udara, kelembapan ${Math.round(M.RH * 100)}%</th></tr>
        <tr>${M.PATH.map(([, v]) => `<td>${f(v, 1)} MPa</td>`).join('')}<td>${f(M.PSI_AIR, 0)} MPa</td></tr>
      </table>
      <p>Penurunan terbesar ialah dari daun ke udara, sebab itulah penyejatan menggerakkan aliran. (Nilai tanah ke daun ialah nilai lazim; nilai udara dikira daripada kelembapannya.)</p>
      <p><b>Seberapa kuat tarikan?</b> Menahan lajur air memerlukan ${f(1 / M.MPA_HEIGHT * 100, 3)} MPa bagi setiap 100 m (1 MPa menahan ${r0(M.MPA_HEIGHT)} m). Pokok hidup tertinggi, kira-kira ${M.TREE} m, memerlukan tegangan sekurang-kurangnya ${f(M.TREE_MPA)} MPa di puncaknya hanya untuk melawan graviti.</p>`,
    cam: { target: [ST.coh - 0.1, 0, 0], az: 4, el: 6, dist: 37 }, lit: 'chain', look: {}, scene: 'coh',
    fig: "Satu turus yang dipegang oleh kohesi",
  },
  {
    kicker: "B3.2 · IB Biologi", title: "Batang dalam keratan rentas", sub: "satu cincin berkas vaskular",
    body: `
      <p class="lede">Potong merentas batang muda dikotiledon (tumbuhan berbunga berdaun lebar), dan xilem serta floem terletak bersama dalam <b>berkas vaskular</b>, tersusun dalam bentuk cincin.</p>
      <table class="data">
        <tr><th>tisu</th><th>di mana</th><th>tugas</th></tr>
        <tr><td>epidermis</td><td>lapisan luar, setebal satu sel</td><td>perlindungan; kutikel berlilin mengurangkan kehilangan air</td></tr>
        <tr><td>korteks</td><td>antara epidermis dan berkas</td><td>pengisi, sokongan, simpanan</td></tr>
        <tr><td>floem</td><td>bahagian luar setiap berkas</td><td>membawa hasil: sukrosa, asid amino</td></tr>
        <tr><td>kambium</td><td>antara floem dan xilem</td><td>sel yang membahagi dan membuat xilem dan floem baharu</td></tr>
        <tr><td>xilem</td><td>bahagian dalam setiap berkas</td><td>membawa air dan ion ke atas; ligninnya juga menyokong batang</td></tr>
        <tr><td>empulur</td><td>bahagian tengah</td><td>pengisi dan simpanan</td></tr>
      </table>
      <p>Rajah mempunyai ${M.STEM.bundles} berkas: xilem biru, floem merah. Air naik keluar daripada xilem; hasil dalam floem bergerak ke dua arah.</p>
      <p>Cincin berkas berhampiran bahagian luar menahan lenturan, seperti tiub berongga. Dalam akar, susunannya berbeza: xilem berada di tengah (halaman seterusnya), yang menahan tarikan.</p>
      <p><b>Melukis gambar rajah pelan.</b> Tunjukkan garis luar tisu sahaja, bukan sel individu; kekalkan perkadaran; lukis garis tunggal yang jelas dan labelkan dengan garis berpenggaris.</p>`,
    cam: { target: [ST.stem, -0.8, 0], az: 16, el: 38, dist: 33 }, lit: 'sxylem', look: {}, scene: 'stem',
    fig: "Batang dikotil, keratan rentas",
  },
  {
    kicker: "B3.2 · IB Biologi HL", title: "Akar dan tekanan akar", sub: "mengepam ion untuk menolak air ke atas",
    body: `
      <p class="lede">Akar menyerap air dan ion mineral daripada tanah. Ia juga boleh menolak air ke atas xilem dari bawah: <b>tekanan akar</b>.</p>
      <p><b>Akar dalam keratan.</b> <b>Epidermis</b> menumbuhkan <b>bulu akar</b>, juluran panjang dan nipis yang melipatgandakan permukaan yang menyentuh air tanah. Di dalamnya ada <b>korteks</b> yang lebar. Kemudian cincin <b>endodermis</b>, yang jalur Casparian kalis airnya memaksa air dan ion melalui selnya, yang mengawal apa yang masuk. Di tengah, <b>xilem</b> membentuk bintang, dengan <b>floem</b> di antara lengannya.</p>
      <p><b>Pengambilan.</b> Ion mineral seperti nitrat dan kalium diambil ke dalam sel bulu akar melalui pengangkutan aktif, melawan kecerunan kepekatannya, menggunakan ATP. Itu merendahkan keupayaan air di dalam, jadi air mengikutinya secara osmosis.</p>
      <p><b>Tekanan akar.</b> Sel di sekeliling xilem mengepam ion mineral ke dalamnya secara aktif. Hasil xilem kini mempunyai keupayaan air yang lebih rendah daripada sel di sekelilingnya, jadi air bergerak masuk secara osmosis. Air hanya ada satu arah, ke atas, jadi ia membina tekanan positif.</p>
      <table class="data">
        <tr><th>langkah</th><th></th></tr>
        ${M.ROOT_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Tekanan akar penting apabila transpirasi perlahan: pada waktu malam, dalam udara yang sangat lembap, dan pada musim bunga sebelum daun terbuka. Ia boleh menolak air keluar daripada tepi daun sebagai titisan (<b>gutasi</b>).</p>
      <p>Tekanan akar lazim ${M.ROOT.pressure} MPa hanya boleh menahan lajur setinggi ${r0(M.ROOT_H)} m, mengabaikan geseran. Pokok tinggi bergantung pada kohesi dan tegangan.</p>`,
    cam: { target: [ST.root + 1.3, 0.8, 0], az: 0, el: 6, dist: 36 }, lit: 'ions', look: {}, scene: 'root',
    fig: "Akar dikotil, keratan rentas",
  },
  {
    kicker: "B3.2 · IB Biologi HL", title: "Floem", sub: "tiub tapis dan sel rakan",
    body: `
      <p class="lede">Floem membawa gula dan sebatian organik lain dalam tiub hidup, yang dibuat daripada dua jenis sel yang bekerja berpasangan.</p>
      <p><b>Unsur tiub tapis</b> bercantum hujung ke hujung menjadi tiub tapis. Setiap satu hidup, tetapi apabila matang ia kehilangan nukleus, ribosom dan kebanyakan organelnya, dengan hanya lapisan nipis sitoplasma pada dinding. Itu meninggalkan lumen terbuka untuk hasil mengalir.</p>
      <p>Dinding hujung mereka ialah <b>plat tapis</b>, ditebuk oleh liang besar. Hasil mengalir melalui liang daripada satu unsur ke yang seterusnya. Apabila floem rosak, liang cepat ditutup (dengan polisakarida kalos), jadi hasil tidak hilang.</p>
      <p>Setiap unsur tiub tapis mempunyai <b>sel rakan</b> di sebelahnya. Sel rakan mengekalkan nukleus, ribosom dan banyak mitokondrionya, dan membekalkan protein serta ATP kepada unsur tiub tapis. Mitokondrionya menjana tenaga untuk <b>pemuatan aktif</b> sukrosa.</p>
      <p>Kedua-duanya disambung oleh banyak <b>plasmodesmata</b>, saluran melalui dinding tempat sitoplasma mereka berterusan, jadi sukrosa dan protein berpindah antara mereka.</p>
      <table class="data">
        <tr><th></th><th>salur xilem</th><th>tiub tapis</th></tr>
        <tr><td>sel</td><td>mati</td><td>hidup, tiada nukleus</td></tr>
        <tr><td>dinding hujung</td><td>tiada</td><td>plat tapis</td></tr>
        <tr><td>membawa</td><td>air, ion mineral</td><td>sukrosa, asid amino, hormon</td></tr>
        <tr><td>arah</td><td>ke atas sahaja</td><td>ke atas atau ke bawah, sumber ke sink</td></tr>
        <tr><td>digerakkan oleh</td><td>tegangan (dan tekanan akar)</td><td>tekanan daripada pemuatan aktif</td></tr>
      </table>`,
    cam: { target: [ST.phloem + 0.6, 0, 0], az: 14, el: 10, dist: 28 }, lit: 'companion', look: {}, scene: 'phloem',
    fig: "Tiub tapis dan sel rakan",
  },
  {
    kicker: "B3.2 · IB Biologi HL", title: "Translokasi", sub: "aliran jisim dari sumber ke sink",
    body: `
      <p class="lede"><b>Translokasi</b> ialah pergerakan hasil melalui floem, daripada <b>sumber</b>, tempat gula dibuat atau dilepaskan, ke <b>sink</b>, tempat ia digunakan atau disimpan.</p>
      <p>Sumber: daun yang berfotosintesis, dan organ simpanan (ubi kentang, akar bit) apabila ia melepaskan simpanannya. Sink: akar, pucuk yang tumbuh, bunga, buah, biji benih, dan organ simpanan semasa ia terisi. Ubi ialah sink pada musim panas dan sumber pada musim bunga berikutnya.</p>
      <table class="data">
        <tr><th>langkah</th><th></th></tr>
        ${M.FLOW_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p><b>Di sumber</b> sel rakan mengepam H<sup>+</sup> keluar dengan ATP; H<sup>+</sup> mengalir masuk semula melalui protein kotransport yang membawa sukrosa bersamanya, melawan kecerunannya. Sukrosa melalui plasmodesmata masuk ke dalam tiub tapis. Keupayaan zat terlarutnya sangat rendah, jadi air masuk secara osmosis daripada xilem berdekatan, menaikkan tekanan.</p>
      <p><b>Di sink</b> sukrosa dinyahmuat dan digunakan dalam respirasi atau ditukar menjadi kanji. Keupayaan air di situ meningkat, air keluar ke xilem, dan tekanan lebih rendah.</p>
      <p>Hasil bergerak melalui <b>aliran jisim</b> daripada tekanan tinggi ke rendah, membawa segala yang terlarut di dalamnya. Nilai ilustrasi, dalam MPa:</p>
      <table class="data">
        <tr><th>floem</th><th>Ψ<sub>s</sub></th><th>Ψ<sub>p</sub></th><th>Ψ</th><th>xilem di sebelahnya</th></tr>
        <tr><td>hujung sumber</td><td>${f(M.SRC.psiS, 1)}</td><td>${sg(M.SRC.psiP)}</td><td>${f(M.SRC_PSI, 1)}</td><td>${f(M.SRC.xylem, 1)}</td></tr>
        <tr><td>hujung sink</td><td>${f(M.SNK.psiS, 1)}</td><td>${sg(M.SNK.psiP)}</td><td>${f(M.SNK_PSI, 1)}</td><td>${f(M.SNK.xylem, 1)}</td></tr>
      </table>
      <p>Di sumber, Ψ floem (${f(M.SRC_PSI, 1)}) lebih rendah daripada xilem (${f(M.SRC.xylem, 1)}), jadi air masuk; di sink ia lebih tinggi (${f(M.SNK_PSI, 1)} berbanding ${f(M.SNK.xylem, 1)}), jadi air keluar. Perbezaan tekanan yang menggerakkan aliran ialah ${f(M.SRC.psiP, 1)} − ${f(M.SNK.psiP, 1)} = ${f(M.DRIVE, 1)} MPa.</p>
      <p><b>Kadar.</b> Daun yang diberi <sup>14</sup>CO<sub>2</sub> membuat sukrosa berlabel; label dikesan ${M.TRACER.dist} m ke bawah batang ${M.TRACER.min} minit kemudian: ${M.TRACER.dist} ÷ (${M.TRACER.min}/60) = ${f(M.TRACER_RATE)} m sejam. Afid, yang alat mulutnya menyucuk satu tiub tapis, menunjukkan bahawa hasil berada di bawah tekanan: dipotong daripada afid yang sedang makan, stiletnya terus meleleh hasil.</p>`,
    cam: { target: [ST.flow - 1.3, 0, 0], az: 6, el: 6, dist: 32 }, lit: 'sucrose', look: {}, scene: 'flow',
    fig: "Sumber, floem, sink",
  },
  {
    kicker: "D2.3 · IB Biologi", title: "Osmosis dan tonisiti", sub: "air bergerak ke arah lebih banyak zat terlarut",
    body: `
      <p class="lede">Air ialah pelarut: zat terlarut berkutub dan bercas larut di dalamnya kerana molekul air berkumpul mengelilinginya, dipegang oleh ikatan hidrogen atau tertarik kepada casnya (<b>solvasi</b>).</p>
      <p><b>Osmosis</b> ialah pergerakan bersih air merentasi membran separa telap, daripada kawasan berkepekatan zat terlarut lebih rendah ke kawasan yang lebih tinggi. Zat terlarut yang tidak dapat merentasi membran menentukan arahnya.</p>
      <p>Berbanding sel, sesuatu larutan ialah <b>hipotonik</b> (kepekatan zat terlarut lebih rendah: air memasuki sel), <b>isotonik</b> (sama: tiada pergerakan bersih) atau <b>hipertonik</b> (lebih tinggi: air keluar). Dalam rajah, rendaman berayun daripada ${M.TON.lo} M ke ${M.TON.hi} M di sekitar ${M.TON.C0} M sel.</p>
      <table class="data">
        <tr><th></th><th>hipotonik</th><th>hipertonik</th></tr>
        <tr><td>sel tanpa dinding (sel darah merah)</td><td>membengkak dan boleh pecah</td><td>mengecut dan berkedut</td></tr>
        <tr><td>sel berdinding (sel tumbuhan)</td><td>membengkak sehingga dinding menolak balik: <b>segah</b></td><td>protoplas tertarik daripada dinding: <b>plasmolisis</b></td></tr>
      </table>
      <p>Sel tumbuhan dalam larutan isotonik bersifat <b>lembik</b>: tiada air bertambah, tiada tolakan pada dinding. Sel segah menegakkan daun dan batang lembut; tumbuhan layu apabila ia menjadi lembik.</p>
      <p>Sel haiwan tiada dinding, jadi persekitarannya mesti dikekalkan isotonik: plasma darah dan bendalir tisu dikawal supaya sel tidak membengkak mahupun mengecut. Protista air tawar, yang sentiasa dalam air hipotonik, mengepam keluar lebihan dengan vakuol berkontraksi.</p>
      <p><b>Dalam perubatan</b>, bendalir yang menyentuh tisu ialah isotonik. Salin normal, ${M.SALINE}% NaCl, ialah ${f(M.SALINE_M, 3)} mol/L; setiap NaCl memberi dua ion, ${f(M.SALINE_OSM, 2)} mol/L zarah, lebih kurang sama dengan plasma darah. Ia digunakan untuk titisan intravena, membilas luka dan mata, dan organ untuk pemindahan disimpan dalam larutan isotonik sejuk.</p>`,
    cam: { target: [ST.ton, 0, 0], az: 6, el: 8, dist: 37 }, lit: 'proto', look: {}, scene: 'ton',
    fig: "Dua sel dalam rendaman yang berubah",
  },
  {
    kicker: "D2.3 · IB Biologi", title: "Pergerakan air dalam tisu", sub: "silinder ubi kentang dalam siri sukrosa",
    body: `
      <p class="lede">Satu eksperimen klasik mencari kepekatan zat terlarut yang seimbang dengan sesuatu tisu tumbuhan.</p>
      <p><b>Kaedah.</b> Potong silinder kentang yang sama saiz dengan penebuk gabus, lapkan hingga kering dan timbang. Letakkan setiap satu dalam kepekatan sukrosa yang berbeza selama masa yang sama pada suhu yang sama, kemudian lapkan dan timbang semula. Cari peratusan perubahan jisim:</p>
      <div class="eq">${tex(String.raw`\%\ \text{change} = \frac{\text{final} - \text{initial}}{\text{initial}} \times 100`)}</div>
      <p>Peratusan perubahan, bukan gram, kerana silinder bermula dengan jisim yang sedikit berbeza. Gunakan beberapa silinder pada setiap kepekatan dan ambil min.</p>
      <table class="data">
        <tr><th>sukrosa (M)</th>${M.POT.C.map(c => `<td>${c}</td>`).join('')}</tr>
        <tr><th>min perubahan (%)</th>${M.POT.pct.map(p => `<td>${sg(p)}</td>`).join('')}</tr>
      </table>
      <p>(Data kelas hipotesis.) Dalam larutan cair, tisu mendapat air secara osmosis; dalam larutan pekat, ia kehilangan air. Garis penyuaian terbaik ialah</p>
      <div class="eq">${tex(String.raw`\%\ \text{change} = ${f(M.POT_INT)} ${M.POT_SLOPE < 0 ? '-' : '+'} ${f(Math.abs(M.POT_SLOPE), 1)}\,C`)}</div>
      <p>Ia memotong sifar pada <i>C</i> = ${f(M.POT_INT)} ÷ ${f(Math.abs(M.POT_SLOPE), 1)} = <b>${f(M.POT_X0)} M</b>. Larutan berkepekatan itu isotonik dengan sel kentang: tiada pergerakan bersih air.</p>
      <p><b>Contoh.</b> Silinder ${f(M.POT_MASS)} g dalam ${M.POT.C[6]} M sukrosa kehilangan ${f(-M.POT.pct[6], 1)}% jisimnya: ${f(M.POT_MASS * -M.POT.pct[6] / 100)} g, tinggal ${f(M.POT_MASS * (1 + M.POT.pct[6] / 100))} g.</p>
      <p>Pemboleh ubah yang dikawal: kentang, saiz silinder, masa, suhu dan cara melapik. Melapik terlalu kuat atau terlalu sedikit ialah punca ralat yang paling lazim.</p>`,
    cam: { target: [ST.potato - 0.4, 1.2, 0], az: 0, el: 4, dist: 30 }, lit: 'pcross', look: {}, scene: 'potato',
    fig: "Perubahan jisim melawan kepekatan",
  },
  {
    kicker: "D2.3 · IB Biologi HL", title: "Keupayaan air", sub: "Ψ = Ψs + Ψp",
    body: `
      <p class="lede"><b>Keupayaan air</b>, Ψ (psi), ialah tenaga keupayaan air per unit isi padu, diukur berbanding air tulen pada tekanan atmosfera, yang diberi Ψ = 0. Unitnya kilopascal (kPa) atau megapascal (MPa).</p>
      <p>Air sentiasa bergerak daripada keupayaan air lebih tinggi ke lebih rendah. Dua perkara menentukan Ψ:</p>
      <div class="eq">${tex(String.raw`\Psi = \Psi_s + \Psi_p`)}</div>
      <p><b>Keupayaan zat terlarut</b> Ψ<sub>s</sub>: zat terlarut yang larut mengikat air dan merendahkan keupayaannya, jadi Ψ<sub>s</sub> sifar bagi air tulen dan negatif bagi sebarang larutan; semakin banyak zat terlarut, semakin negatif. <b>Keupayaan tekanan</b> Ψ<sub>p</sub>: tekanan menaikkannya. Ia positif dalam sel segah, tempat dinding menolak balik kandungan; sifar dalam sel lembik atau terplasmolisis; negatif dalam xilem di bawah tegangan.</p>
      <p>Dalam rajah, lengan kanan mengandungi ${M.OSM.C} M sukrosa, dengan Ψ<sub>s</sub> = ${r0(M.OSM_PSIS)} kPa. Tanpa tekanan padanya, Ψnya di bawah air tulen, dan air merentasi membran masuk ke dalamnya. Menekan omboh menaikkan Ψ<sub>p</sub>nya; melepasi ${r0(-M.OSM_PSIS)} kPa, Ψnya di atas sifar dan air dipaksa keluar semula.</p>
      <p><b>Contoh 1.</b> Sel tumbuhan mempunyai Ψ<sub>s</sub> = ${M.EX1.psiS} kPa dan Ψ<sub>p</sub> = +${M.EX1.psiP} kPa, jadi Ψ = ${M.EX1_PSI} kPa. dalam larutan dengan Ψ = ${M.EX1.bath} kPa ia kehilangan air, kerana ${M.EX1_PSI} > ${M.EX1.bath}; ia kehilangan turgor sehingga Ψnya turun sepadan.</p>
      <p><b>Contoh 2.</b> Sel A: Ψ<sub>s</sub> = ${M.EX2.A.psiS}, Ψ<sub>p</sub> = +${M.EX2.A.psiP}, jadi Ψ = ${M.EX2_A} kPa. Sel B: Ψ<sub>s</sub> = ${M.EX2.B.psiS}, Ψ<sub>p</sub> = +${M.EX2.B.psiP}, jadi Ψ = ${M.EX2_B} kPa. Air bergerak daripada A ke B, walaupun A mengandungi lebih banyak zat terlarut: keupayaan tekanannya yang lebih tinggi mengatasi itu.</p>
      <p><b>Daripada kepekatan.</b> Ψ<sub>s</sub> boleh dianggar sebagai ${tex.inline(String.raw`\Psi_s = -iCRT`)} (<i>i</i> = 1 bagi sukrosa, <i>R</i> = ${R} L·kPa/(mol·K), <i>T</i> dalam kelvin). Pada ${TK - 273} °C, ${f(M.POT_X0)} M sukrosa isotonik kentang memberi</p>
      <div class="eq">${tex(String.raw`\Psi_s = -(1)(${t(M.POT_X0)})(${R})(${TK}) = ${t(M.POT_PSI, 0)}\ \text{kPa}`)}</div>
      <p>Dalam larutan itu sel berada tepat pada titik plasmolisis, Ψ<sub>p</sub> = 0, jadi keupayaan air tisu itu kira-kira ${r0(M.POT_PSI)} kPa.</p>`,
    cam: { target: [ST.osm + 0.3, -0.8, 0], az: 4, el: 6, dist: 29 }, lit: 'piston', look: {}, scene: 'osm',
    fig: "Zat terlarut melawan tekanan",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cellFacts = s => [['bath', `${f(M.bathC(s.c))} M`], ["bertentangan dengan keadaan biasa sel", M.tonicity(M.bathC(s.c))]];
export const PLATES = {
  stem: { text: "Batang membawa xilem dan floem bersebelahan dalam berkas vaskular, antara akar dan daun.", facts: () => [['xylem', "air, ion: ke atas"], ['phloem', "sukrosa: dari sumber ke sink"]] },
  leaves: { text: "Daun ialah tempat kebanyakan air hilang (transpirasi) dan tempat gula dibuat melalui fotosintesis: satu sumber.", facts: () => [['loses', "wap air"], ['exports', 'sucrose']] },
  bud: { text: "Tunas yang tumbuh ialah sink: ia menggunakan gula untuk respirasi dan pertumbuhan lebih cepat daripada yang dapat dibuatnya sendiri.", facts: () => [["mendapat gula daripada", "daun, melalui floem"]] },
  roots: { text: "Akar menyerap air dan ion mineral daripada tanah, dan merupakan sink bagi gula, yang digunakan atau disimpannya.", facts: () => [["menyerap", "air, ion"], ['receives', 'sucrose']] },
  water: { text: "Air memasuki akar, naik dalam xilem, dan keluar daripada daun sebagai wap.", facts: () => [["satu gelung", `${M.PLANT.run} s`]] },
  sugar: { text: "Sukrosa yang dibuat dalam daun bergerak dalam floem ke sink: di sini ke bawah menuju akar dan ke atas menuju tunas.", facts: () => [["dialihkan sebanyak", "aliran jisim di bawah tekanan"]] },
  vessel: { text: "Salur xilem: sel yang mati dan kehilangan kandungan serta dinding hujungnya, meninggalkan satu tiub panjang selulosa dan lignin.", facts: () => [['living?', 'no'], ['diameter', `${M.XYL_DIAM[0]}–${M.XYL_DIAM[1]} µm`]] },
  lignin: { text: "Lignin, yang dimendapkan dalam bentuk cincin atau lingkaran, mengeraskan dinding supaya tidak runtuh ke dalam di bawah tegangan.", facts: () => [["cincin bagi setiap unsur (rajah)", `${M.XYL.rings - 1}`]] },
  endwall: { text: "Di tempat satu unsur salur bertemu yang seterusnya, dinding hujung telah runtuh, hanya meninggalkan tepi.", facts: () => [["unsur (rajah)", `${M.XYL.elements}`]] },
  pits: { text: "Liang: petak tanpa lignin, tempat air melalui ke sisi antara salur dan keluar ke sel lain.", facts: () => [] },
  column: { text: "Lajur air: berterusan daripada akar ke daun, dipegang bersama oleh kohesi dan ditarik ke atas dari atas.", facts: () => [["dialihkan sebanyak", "tegangan daripada transpirasi"]] },
  flowup: { text: "Aliran dalam xilem hanya satu arah: ke atas.", facts: () => [] },
  epid: { text: "Epidermis dan kutikel berlilinnya: hampir kalis air, jadi air keluar terutamanya melalui stoma.", facts: () => [] },
  palisade: { text: "Mesofil palisad: sel tinggi yang dipenuhi kloroplas, tapak utama fotosintesis.", facts: () => [] },
  spongy: { text: "Mesofil span: sel yang tersusun longgar dengan dinding lembap mengelilingi ruang udara besar. Air tersejat daripada dinding ini.", facts: () => [] },
  vein: { text: "Urat: xilem dan floem. Xilem membawa air untuk menggantikan yang tersejat.", facts: () => [] },
  stoma: { text: "Stoma: liang antara dua sel pengawal, yang membukanya dalam cahaya (untuk CO₂) dan menutupnya apabila air kurang.", facts: s => [['aperture', `${Math.round((0.75 + 0.25 * Math.cos(TAU * s.c / M.LEAF.run)) * 100)}% daripada paling lebar`]] },
  vapor: { text: "Wap air meresap daripada ruang udara yang tepu keluar melalui stoma ke udara luar yang lebih kering.", facts: s => [["molekul keluar (sejak mula)", `${M.vaporOut(s.c)}`]] },
  ctube: { text: "Salur: lignin menghalangnya tersedut leper oleh tegangan di dalam.", facts: () => [] },
  chain: { text: "Kohesi: setiap molekul air berikatan hidrogen dengan jirannya, jadi lajur kekal bersama dan menyalurkan tarikan.", facts: () => [['bond', "ikatan hidrogen"]] },
  adhesion: { text: "Lekatan: molekul air juga berikatan hidrogen dengan selulosa dan lignin hidrofilik pada dinding.", facts: () => [] },
  pull: { text: "Tegangan, tekanan negatif, yang timbul daripada penyejatan dari sel daun: tarikan transpirasi.", facts: () => [["untuk menampung 100 m", `${f(100 / M.MPA_HEIGHT, 2)} MPa`]] },
  gradient: { text: "Keupayaan air menurun dari tanah ke daun (dan jauh lebih curam ke udara), jadi air bergerak ke arah itu.", facts: () => M.PATH.map(([n, v]) => [n, `${f(v, 1)} MPa`]).concat([['air', `${f(M.PSI_AIR, 0)} MPa`]]) },
  cortex: { text: "Korteks di luar berkas dan empulur di dalamnya: sel parenkima untuk pengisi dan simpanan.", facts: () => [] },
  sepid: { text: "Epidermis: satu lapisan sel dengan kutikel berlilin.", facts: () => [] },
  sxylem: { text: "Xilem: bahagian dalam setiap berkas. Ia membawa air ke atas dan, kerana berlignin, menyokong batang.", facts: () => [["berkas (rajah)", `${M.STEM.bundles}`]] },
  sphloem: { text: "Floem: bahagian luar setiap berkas. Ia membawa hasil ke dua arah.", facts: () => [] },
  cambium: { text: "Kambium: lapisan nipis sel yang membahagi. Ia membuat xilem baharu ke dalam dan floem baharu ke luar, jadi batang menebal.", facts: () => [] },
  srise: { text: "Air naik keluar daripada xilem yang dipotong; sukrosa bergerak ke dua arah dalam floem.", facts: () => [] },
  hair: { text: "Epidermis dan bulu akarnya: juluran nipis dan panjang yang menambah banyak luas yang bersentuhan dengan air tanah.", facts: () => [] },
  rcortex: { text: "Korteks: air dan ion merentasinya melalui dinding sel dan dari sel ke sel.", facts: () => [] },
  endo: { text: "Endodermis: jalur Casparian menyekat dinding sel, jadi air dan ion mesti melalui membrannya.", facts: () => [] },
  stele: { text: "Stel: xilem dalam bentuk bintang di tengah, floem di antara lengannya.", facts: () => [] },
  ions: { text: "Ion mineral: diambil melalui pengangkutan aktif dan dipam ke dalam xilem, merendahkan keupayaan airnya.", facts: s => [['now', M.rootStep(s.c)]] },
  rwater: { text: "Air mengikut ion ke dalam xilem secara osmosis, daripada keupayaan air lebih tinggi ke lebih rendah.", facts: () => [] },
  rpress: { text: "Tekanan akar: air yang memasuki xilem hanya ada satu arah, ke atas, jadi tekanan positif terbina.", facts: () => [['typical', `${M.ROOT.pressure} MPa`], ["boleh mengangkat", `${r0(M.ROOT_H)} m`]] },
  sieve: { text: "Unsur tiub tapis: sel hidup tanpa nukleus, bercantum hujung ke hujung menjadi tiub dengan lumen terbuka.", facts: () => [['nucleus', "tiada pada kematangan"]] },
  plates: { text: "Plat tapis: dinding hujung berliang. Hasil mengalir melalui liang; kerosakan menutupnya.", facts: () => [] },
  companion: { text: "Sel rakan: nukleus, ribosom dan banyak mitokondria. Ia mengekalkan tiub tapis hidup dan memuatkannya dengan sukrosa.", facts: () => [['loading', "aktif: kotranspor H⁺–sukrosa"]] },
  plasmo: { text: "Plasmodesmata: saluran melalui dinding yang menyambung sel rakan dan unsur tiub tapis.", facts: () => [] },
  sap: { text: "Hasil floem: kebanyakannya sukrosa dalam air, dengan asid amino dan hormon, bergerak di bawah tekanan.", facts: () => [] },
  source: { text: "Sumber: di sini sel daun yang membuat sukrosa melalui fotosintesis dan memuatkannya ke dalam floem.", facts: () => [["Ψp floem", `${sg(M.SRC.psiP)} MPa`], ["Ψ floem", `${f(M.SRC_PSI, 1)} MPa`]] },
  sink: { text: "Sink: di sini sel akar, yang menggunakan sukrosa dalam respirasi atau menyimpannya sebagai kanji.", facts: () => [["Ψp floem", `${sg(M.SNK.psiP)} MPa`], ["Ψ floem", `${f(M.SNK_PSI, 1)} MPa`]] },
  phl: { text: "Tiub tapis di antara keduanya: tekanan tinggi di hujung sumber, lebih rendah di hujung sink.", facts: () => [["beza tekanan", `${f(M.DRIVE, 1)} MPa`]] },
  xyl: { text: "Xilem di sebelahnya: air memasuki floem daripadanya di sumber dan kembali kepadanya di sink.", facts: () => [] },
  sucrose: { text: "Sukrosa: dimuatkan di sumber, dibawa oleh aliran jisim, dinyahmuat di sink.", facts: s => [['now', M.flowStep(s.c)]] },
  fwater: { text: "Air: ia mengikut sukrosa masuk ke floem secara osmosis, dan meninggalkannya semula di sink.", facts: () => [] },
  massflow: { text: "Aliran jisim: seluruh hasil bergerak bersama, menuruni kecerunan tekanan.", facts: () => [["kadar (pengesan)", `${f(M.TRACER_RATE)} m/h`]] },
  tbath: { text: "Rendaman: semakin banyak titik dakwat, semakin tinggi kepekatan zat terlarutnya.", facts: cellFacts },
  twall: { text: "Dinding sel: selulosa, cukup kuat untuk menahan tekanan protoplas yang membengkak.", facts: s => [["tekanan padanya", `${r0(M.plantPsiP(s.c))} kPa`]] },
  proto: { text: "Protoplas: membran, sitoplasma dan vakuol (biru). Ia memenuhi dinding apabila segah dan tertarik menjauh apabila terplasmolisis.", facts: s => [['state', M.plantState(s.c)], ['volume', `${f(M.plantVol(s.c))} × penuh`], ["Ψp", `${r0(M.plantPsiP(s.c))} kPa`]] },
  rbc: { text: "Sel darah merah tiada dinding: ia membengkak dalam rendaman hipotonik dan mengecut dalam rendaman hipertonik.", facts: s => [['volume', `${f(M.rbcVol(s.c))} × normal`], ...cellFacts(s)] },
  tflow: { text: "Pergerakan bersih air: secara osmosis, ke arah kepekatan zat terlarut yang lebih tinggi.", facts: s => [['now', M.cellC(s.c) > M.bathC(s.c) + 0.005 ? "masuk ke dalam sel" : M.cellC(s.c) < M.bathC(s.c) - 0.005 ? "keluar daripada sel" : 'none']] },
  pdata: { text: "Setiap titik: min % perubahan jisim silinder pada satu kepekatan (data kelas hipotesis).", facts: () => M.POT.C.map((c, i) => [`${c} M`, `${sg(M.POT.pct[i])}%`]) },
  pfit: { text: "Garis kuasa dua terkecil melalui min.", facts: () => [['intercept', `${sg(M.POT_INT)}%`], ['slope', `${f(M.POT_SLOPE, 1)}% per M`]] },
  pcross: { text: "Tempat garis memotong sifar: tisu tidak mendapat atau kehilangan air. Larutan itu isotonik dengannya.", facts: () => [['concentration', `${f(M.POT_X0)} M`], ["Ψ (HL)", `${r0(M.POT_PSI)} kPa`]] },
  cores: { text: "Silinder, sebelum dan selepas direndam (perubahan panjang dibesar-besarkan): lebih panjang dalam larutan cair, lebih pendek dalam larutan pekat.", facts: () => [] },
  utube: { text: "Osmometer: air tulen dan larutan sukrosa dipisahkan oleh membran.", facts: () => [] },
  membrane: { text: "Membran separa telap: air merentasinya; sukrosa tidak.", facts: () => [] },
  purewater: { text: "Air tulen pada tekanan atmosfera: Ψ = 0 mengikut takrif.", facts: () => [['Ψ', "0 kPa"]] },
  solution: { text: "Larutan sukrosa: zat terlarutnya merendahkan Ψs; tekanan omboh menaikkan Ψp.", facts: s => [["Ψs", `${r0(M.OSM_PSIS)} kPa`], ["Ψp", `${sg(M.osmPsiP(s.c), 0)} kPa`], ['Ψ', `${r0(M.osmPsi(s.c))} kPa`]] },
  piston: { text: "Omboh: tekanan yang dikenakan pada larutan, keupayaan tekanan positif, seperti yang dikenakan dinding sel pada sel segah.", facts: s => [["Ψp", `${sg(M.osmPsiP(s.c), 0)} kPa`]] },
  omove: { text: "Air bergerak daripada Ψ lebih tinggi ke lebih rendah: masuk ke dalam larutan selagi Ψnya di bawah sifar, keluar apabila omboh menolaknya ke atas sifar.", facts: s => [['now', M.osmPsi(s.c) < -5 ? "masuk ke dalam larutan" : M.osmPsi(s.c) > 5 ? "keluar daripada larutan" : "tiada pergerakan bersih"]] },
};
