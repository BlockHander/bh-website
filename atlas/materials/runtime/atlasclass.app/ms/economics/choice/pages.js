// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 0.75
const T = M.TABLE, TR = M.TR, G = M.GIG, B = M.BEST;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sg = v => (v < 0 ? '−' : '') + Math.abs(v);
// the town's table, with the opportunity cost of each step
const ppcTable = tbl(['point', ...T.map(p => p.name)], [["basikal (ratus)", ...T.map(p => p.bikes)], ["roti (ribu bungkus)", ...T.map(p => p.bread)], ["roti dilepaskan", '–', ...M.OC]]);
const shapeTable = tbl(["roti dilepaskan bagi setiap 100 basikal", '1st', '2nd', '3rd', '4th', '5th'], M.SHAPES.map(s => [s.name, ...s.oc]));
const outTable = tbl(["tan, semua sumber pada satu barang", 'corn', 'steel'], [["Alta", TR.Alta.corn, TR.Alta.steel], ["Bora", TR.Bora.corn, TR.Bora.steel]]);
const ocTable = tbl(["kos lepas", "bagi 1 tan jagung", "bagi 1 tan keluli"], [["Alta", `${g(M.OCC.Alta)} steel`, `${g(M.OCS.Alta)} corn`], ["Bora", `${g(M.OCC.Bora)} steel`, `${g(M.OCS.Bora)} corn`]]);
const gainTable = tbl(['', "tanpa perdagangan", "dengan perdagangan", 'gain'], [["Alta", TR.aut.Alta, M.CONS.Alta], ["Bora", TR.aut.Bora, M.CONS.Bora]].map(([k, a, c]) => [k, `${a[0]} jagung, ${a[1]} keluli`, `${c[0]} jagung, ${c[1]} keluli`, `+${c[0] - a[0]} jagung, +${c[1] - a[1]} keluli`]));
const crewTable = tbl(['crews', ...M.TB.map((_, i) => i)], [["jumlah faedah", ...M.TB], ["jumlah kos", ...M.TC], ["faedah bersih", ...M.NB.map(sg)]]);
const margTable = tbl(['crew', ...M.MB.map((_, i) => i + 1)], [["faedah sut", ...M.MB], ["kos sut", ...M.MC]]);
const tacoTable = tbl(['tacos', ...M.TUX.map((_, i) => i)], [["jumlah utiliti", ...M.TUX], ["utiliti sut", '–', ...M.MUX.map(sg)]]);
const muTable = tbl(['unit', 1, 2, 3, 4, 5, 6], [["MU taco", ...M.MUX.slice(0, M.NX)], [`MU bagi setiap $ (÷ ${M.PX})`, ...M.MUPX], ["MU smoothie", ...M.MUY], [`MU bagi setiap $ (÷ ${M.PY})`, ...M.MUPY]]);
const name = b => b.g === 'x' ? `taco ${b.k}` : `smoothie ${b.k}`;
const buyList = M.BUYS.map((b, i) => `${name(b)} (${b.mup}, $${b.spent})`).join(', ');
const NBF = M.NB.map(v => v - M.FIXED);

export const PAGES = [
  {
    kicker: "Bab 1", title: "Konsep asas ekonomi", sub: "kekurangan, pilihan dan sut",
    body: `
      <p class="lede">Tidak pernah ada cukup semua perkara, jadi setiap pilihan melepaskan sesuatu. Ekonomi mikro mengkaji pilihan itu: bagaimana individu, firma dan pasaran memutuskan apa yang hendak dilakukan dengan apa yang mereka ada.</p>
      <p>Rajah ini menunjukkan alat yang menjadi asas seluruh kursus ini. Sebuah bandar hipotesis sedang memutuskan berapa banyak kru pembersih sampah yang hendak diambil. Setiap kru tambahan menambah kurang kepada bandar berbanding kru sebelumnya (biru: ${M.MB.join(', ')} ribu dolar sebulan) dan menelan kos lebih banyak (merah: ${M.MC.join(', ')}). Ambil satu demi satu: ambil selagi faedah tambahan menampung kos tambahan. Itu bermakna ${M.QSTAR} kru. Kru ke-${M.QSTAR + 1} akan menambah $${M.MB[M.QSTAR]} ribu dan menelan kos $${M.MC[M.QSTAR]} ribu.</p>
      <p>Bab ini membina ke arah idea itu. Sumber adalah <b>terhad</b>, jadi memilih satu perkara mempunyai <b>kos lepas</b>, yang dilukis sebagai <b>lengkung kemungkinan pengeluaran</b>. Pengeluar yang berbeza mempunyai kos lepas yang berbeza, jadi mereka beroleh faedah daripada <b>pengkhususan dan perdagangan</b>. Dan keputusan yang rasional menimbang kos berbanding faedah, <b>pada sut</b>: satu kru lagi, satu taco lagi, satu dolar lagi.</p>
      <p>Ini ialah Unit 1 AP Microeconomics, 12–15% daripada bahagian aneka pilihan. Setiap unit kemudian menggunakan peraturan sutnya: firma mengeluarkan di mana hasil sut sama dengan kos sut (Unit 3 dan 4), mengambil pekerja di mana hasil produk sut seorang pekerja sama dengan kos sumber sut (Unit 5), dan masyarakat paling baik keadaannya di mana faedah sosial sut sama dengan kos sosial sut (Unit 6).</p>`,
    cam: { target: [ST.margin + 0.2, 0.2, 0], az: -14, el: 9, dist: 26 }, lit: 'stop', look: {}, scene: 'margin',
    fig: "Satu kru lagi, atau tidak",
  },
  {
    kicker: '1.1', title: "Kekurangan", sub: "sumber terhad, kehendak tidak terhad",
    body: `
      <p class="lede"><b>Kekurangan</b>: kehendak dan keperluan masyarakat lebih besar daripada sumber yang ada untuk memenuhinya. Oleh sebab sumber terhad, menggunakannya dengan satu cara bermakna tidak menggunakannya dengan cara lain. Setiap pilihan ialah satu <b>pertukaran</b>.</p>
      <p>Sumber ialah <b>faktor pengeluaran</b>, masing-masing dibayar dengan jenis pendapatannya sendiri:</p>
      <ul>
        <li><b>Tanah</b>: sumber asli, daripada tanah pertanian hingga air dan mineral. Dibayar <b>sewa</b>.</li>
        <li><b>Buruh</b>: usaha manusia, fizikal dan mental. Dibayar <b>upah</b>. Kemahiran dan latihan pekerja ialah <b>modal insan</b>.</li>
        <li><b>Modal</b>: barang yang dibuat untuk membuat barang lain: ketuhar, mesin, bangunan. Dibayar <b>bunga</b>. Wang bukan modal di sini; ia membeli modal.</li>
        <li><b>Keusahawanan</b>: menggabungkan faktor lain dan menanggung risiko perniagaan. Dibayar <b>keuntungan</b>.</li>
      </ul>
      <p>Rajah ini memberi sebuah bandar hipotesis ${M.RES.n} unit sumber. Setiap unit bekerja di kedai roti atau kilang basikal, tidak pernah kedua-duanya: pindahkan satu ke basikal (merah) dan roti berkurang. Walau bagaimana pun pembahagiannya, output tidak pernah mencapai apa yang dikehendaki orang (kelabu): ${M.WANT.bread} ribu bungkus roti dan ${M.WANT.bikes} ratus basikal, sedangkan paling banyak yang boleh dikeluarkan bandar itu ialah ${M.MAXY} dan ${M.MAXX}.</p>
      <p>Kebanyakan faktor adalah terhad, tetapi bukan setiap sumber. Resipi roti ialah <b>pengetahuan mantap</b>: kedai roti yang menggunakannya meninggalkan kesemuanya untuk kilang basikal dan semua orang lain. Pengetahuan <b>tidak bersaing</b>, jadi ia tidak semestinya terhad. Helaian biru itu berada di kedua-dua kedai serentak.</p>`,
    cam: { target: [ST.scarce - 0.4, -0.7, 0], az: -10, el: 9, dist: 33 }, lit: 'factors', look: {}, scene: 'scarce',
    fig: "Sumber dibahagi dua cara",
  },
  {
    kicker: '1.2', title: "Peruntukan sumber dan sistem ekonomi", sub: "apa, bagaimana dan untuk siapa",
    body: `
      <p class="lede">Sumber yang terhad perlu diperuntukkan. Setiap masyarakat menjawab tiga soalan: <b>apa</b> barang dan perkhidmatan yang hendak dikeluarkan, <b>bagaimana</b> mengeluarkannya, dan <b>siapa</b> yang menggunakannya.</p>
      <p>Jawapannya bergantung pada <b>sistem ekonomi</b>nya. Setiap sistem mempunyai institusinya sendiri, dan caranya sendiri untuk menyelaraskan siapa melakukan apa dengan sumber itu dan siapa yang mendapat output:</p>
      <ul>
        <li><b>Ekonomi terancang</b>: kerajaan memiliki kebanyakan sumber dan memutuskan melalui rancangan pusat. Di Kesatuan Soviet, sebuah agensi perancangan, Gosplan, menetapkan sasaran output untuk kilang. Rancangan itu menyelaraskan.</li>
        <li><b>Ekonomi pasaran</b>: individu dan firma memutuskan, dengan harta persendirian dan pertukaran secara sukarela. Harga menyelaraskan: harga yang naik memberitahu pengeluar supaya mengeluarkan lebih banyak dan pembeli supaya menggunakan kurang. Tiada sesiapa perlu merancangnya.</li>
        <li><b>Ekonomi campuran</b>: pasaran memutuskan kebanyakan perkara, dan kerajaan menyediakan sebahagian barang, menetapkan peraturan dan mengagihkan semula pendapatan. Setiap ekonomi sebenar ialah ekonomi campuran; yang berbeza ialah campurannya.</li>
      </ul>
      <p>Dalam rajah, setiap palang ialah satu daripada tiga soalan itu: kelabu di mana rancangan menjawabnya, biru di mana harga menjawabnya. Penanda merah bergerak dari ekonomi terancang ke ekonomi pasaran. Dalam ekonomi campuran, palang-palangnya berbeza: kerajaan yang mengagihkan semula pendapatan menyimpan lebih banyak ‘untuk siapa’ bagi dirinya berbanding ‘bagaimana’.</p>
      <p>Selebihnya kursus ini mengkaji bagaimana pasaran menjawab tiga soalan itu, dan bila pasaran menjawabnya dengan buruk (Unit 6).</p>`,
    cam: { target: [ST.systems + 0.6, 0, 0], az: -8, el: 8, dist: 26 }, lit: 'pointer', look: {}, scene: 'systems',
    fig: "Rancangan atau harga",
  },
  {
    kicker: '1.3', title: "Lengkung kemungkinan pengeluaran", sub: "kos lepas, dilukis",
    body: `
      <p class="lede"><b>Kos lepas</b> bagi sesuatu pilihan ialah nilai alternatif terbaik seterusnya yang dilepaskan. <b>Lengkung kemungkinan pengeluaran</b> (PPC) menunjukkan pertukaran antara dua barang.</p>
      <p>PPC menunjukkan jumlah paling banyak yang boleh dikeluarkan oleh sebuah ekonomi bagi dua barang apabila semua sumbernya digunakan, dengan sumber dan teknologinya tetap. Bagi bandar itu, dalam ratus basikal dan ribu bungkus roti seminggu:</p>
      ${ppcTable}
      <p>Bergerak dari C ke D memperoleh 1 ratus basikal dan menelan kos ${T[2].bread} − ${T[3].bread} = ${M.OC[2]} ribu bungkus roti. Roti itu ialah kos lepas basikal tersebut. Kembali dari D ke C, setiap ribu bungkus roti menelan kos 1/${M.OC[2]} daripada seratus basikal, iaitu ${g(100 / M.OC[2])} basikal. Setiap kos lepas ialah salingan kos yang satu lagi.</p>
      <p>Rajah melukis setiap langkah: biru, seratus basikal lagi; merah, roti yang dilepaskan. Antara dua titik, kos lepas ialah kecerunan lengkung, tanpa tanda tolaknya: perubahan pada paksi menegak bagi setiap unit pada paksi mengufuk.</p>
      <p>Kos lepas tidak semestinya wang. Memilih lebih banyak satu barang bermakna mempunyai kurang barang yang satu lagi, jadi pilihan percuma pun mempunyai kos. Titik pada lengkung menunjukkan <b>kekurangan</b>: bandar itu tidak boleh mempunyai lebih banyak kedua-duanya.</p>`,
    cam: { target: [ST.ppc + 0.2, 0.1, 0], az: -4, el: 3, dist: 25 }, lit: 'steps', look: {}, scene: 'ppc',
    fig: "Roti yang dilepaskan bagi setiap seratus basikal",
  },
  {
    kicker: '1.3', title: "Cekap dan tidak cekap", sub: "pada, di dalam dan di luar lengkung",
    body: `
      <p class="lede">Kedudukan sesuatu titik berbanding PPC menunjukkan sejauh mana ekonomi itu menggunakan sumbernya dengan baik.</p>
      <ul>
        <li><b>Pada</b> lengkung: <b>cekap dari segi pengeluaran</b>. Setiap sumber digunakan, jadi lebih banyak satu barang bermakna kurang barang yang satu lagi.</li>
        <li><b>Di dalamnya</b>: <b>tidak cekap</b>. Sumber <b>kurang digunakan</b>: menganggur, atau digunakan di tempat yang paling tidak sesuai. Pada (${M.STOPS[0].bikes}, ${M.STOPS[0].bread}) bandar itu boleh membakar ${M.STOPS[1].bread - M.STOPS[0].bread} ribu bungkus roti lagi tanpa melepaskan sebuah basikal pun. Di dalam lengkung, lebih banyak satu barang tidak mempunyai kos lepas.</li>
        <li><b>Di luarnya</b>: <b>tidak boleh dicapai</b> dengan sumber dan teknologi bandar itu, seperti (${M.STOPS[2].bikes}, ${M.STOPS[2].bread}). Dengan ${M.STOPS[2].bikes} ratus basikal ia hanya boleh mengeluarkan ${M.bread(M.STOPS[2].bikes)} ribu bungkus roti. Pertumbuhan (1.3) atau perdagangan (1.4) boleh membawanya ke sana.</li>
      </ul>
      <p>Semua titik pada lengkung cekap dari segi pengeluaran, tetapi tidak sama dikehendaki. Titik yang menghasilkan gabungan yang paling dinilai oleh masyarakat ialah <b>cekap dari segi peruntukan</b>. PPC sahaja tidak dapat menyatakan yang mana satu: itu memerlukan apa yang dikehendaki orang, yang didedahkan oleh pasaran (Unit 2).</p>
      <p>Kenaikan pengangguran menggerakkan ekonomi ke dalam PPC-nya; ia tidak menganjakkan lengkung. Sumber masih ada, cuma menganggur.</p>`,
    cam: { target: [ST.eff + 0.2, 0.3, 0], az: -4, el: 3, dist: 25 }, lit: 'mover', look: {}, scene: 'eff',
    fig: "Boleh dicapai dan tidak",
  },
  {
    kicker: '1.3', title: "Bentuk lengkung", sub: "kos malar, meningkat atau menurun",
    body: `
      <p class="lede">Bentuk PPC menunjukkan bagaimana kos lepasnya berubah: malar, meningkat atau menurun.</p>
      <p>Rajah melukis tiga ekonomi yang masing-masing boleh mengeluarkan ${M.MAXY} ribu bungkus roti atau ${M.MAXX} ratus basikal, dan setiap titik dilalui satu langkah demi satu langkah:</p>
      ${shapeTable}
      <ul>
        <li><b>Kos lepas malar</b>: garis lurus. Setiap seratus basikal sentiasa menelan kos ${M.SHAPES[0].oc[0]} ribu bungkus roti, kecerunan garis itu. Sumber sama baik untuk kedua-dua barang. Soalan kelebihan berbanding (1.4) menggunakan PPC lurus.</li>
        <li><b>Kos lepas meningkat</b>: melengkung ke luar, <i>cekung</i> terhadap asalan, kes yang biasa. Sumber pertama yang dipindahkan ke basikal ialah yang terbaik untuk basikal dan paling teruk untuk membakar; yang terakhir ialah tukang roti mahir yang membuat sedikit basikal dan meninggalkan banyak roti tidak dibakar. Sumber <b>tidak sama sesuai</b> untuk kedua-dua barang.</li>
        <li><b>Kos lepas menurun</b>: melengkung ke dalam, <i>cembung</i> terhadap asalan. Setiap unit tambahan menelan kos lebih rendah daripada yang sebelumnya, seperti apabila mengeluarkan lebih banyak sesuatu barang menjadikan pengeluarnya lebih mahir. Ia jarang berlaku dalam praktik, tetapi peperiksaan boleh melukisnya.</li>
      </ul>
      <p>Untuk membaca bentuk itu, hitung kos lepas setiap langkah daripada jadual. Jika langkah-langkah itu sama, PPC lurus; jika bertambah, ia melengkung ke luar; jika berkurang, ia melengkung ke dalam.</p>`,
    cam: { target: [ST.shapes - 0.6, 0.2, 0], az: -3, el: 3, dist: 34 }, lit: 'increasing', look: {}, scene: 'shapes',
    fig: "Lurus, melengkung ke luar, melengkung ke dalam",
  },
  {
    kicker: '1.3', title: "Pertumbuhan dan pengecutan", sub: "menganjakkan lengkung",
    body: `
      <p class="lede"><b>Pertumbuhan ekonomi</b> ialah anjakan PPC ke luar: ekonomi boleh mengeluarkan lebih banyak kedua-dua barang. Anjakan ke dalam ialah <b>pengecutan</b>.</p>
      <p>PPC dilukis bagi faktor pengeluaran dan teknologi yang diberi, jadi hanya perubahan padanya yang menganjakkannya:</p>
      <ul>
        <li><b>Ke luar</b>: lebih banyak sumber (tenaga buruh yang lebih besar, lebih banyak modal, tanah atau mineral baharu), lebih banyak modal insan, atau produktiviti dan teknologi yang lebih baik bagi kedua-dua barang.</li>
        <li><b>Berputar ke luar</b>: teknologi yang lebih baik bagi satu barang. Pengimpal bingkai yang lebih pantas menggerakkan hujung basikal ke luar; hujung roti kekal, kerana bandar yang hanya membuat roti tidak mengeluarkan lebih banyak roti. Namun, bandar itu kini boleh mempunyai lebih banyak kedua-duanya: basikalnya menggunakan kurang sumber, yang meninggalkan lebih banyak untuk membakar.</li>
        <li><b>Berputar ke dalam</b>: kehilangan yang menjejaskan satu barang, seperti apabila banjir merosakkan tanah pertanian dan hanya hujung roti yang bergerak ke dalam.</li>
        <li><b>Ke dalam</b>: sumber hilang secara menyeluruh, akibat perang, bencana atau penghijrahan keluar.</li>
      </ul>
      <p>Bukan penganjak: pengangguran (satu titik di dalam lengkung), dan perubahan dalam apa yang dikehendaki orang (pergerakan di sepanjang lengkung).</p>
      <p>Pilihan hari ini menggerakkan lengkung esok. Ekonomi yang membuat lebih banyak <b>barang modal</b> (mesin, alat, bangunan) dan kurang <b>barang pengguna</b> sekarang melepaskan sebahagian penggunaan hari ini, tetapi PPC-nya beralih lebih jauh ke luar kemudian.</p>`,
    cam: { target: [ST.grow + 0.2, 0, 0], az: -3, el: 3, dist: 26 }, lit: 'ppc1', look: {}, scene: 'grow',
    fig: "Keluar, berputar, masuk",
  },
  {
    kicker: '1.4', title: "Kelebihan mutlak dan kelebihan berbanding", sub: "siapa patut membuat apa",
    body: `
      <p class="lede">Seorang pengeluar mempunyai <b>kelebihan mutlak</b> dalam sesuatu barang apabila ia boleh mengeluarkan lebih banyak barang itu daripada pengeluar lain dengan sumber yang sama. Ia mempunyai <b>kelebihan berbanding</b> apabila ia boleh mengeluarkan barang itu dengan kos lepas yang lebih rendah.</p>
      <p>Dua negara hipotesis, masing-masing dengan kuantiti sumber yang sama, menumpukan semuanya pada satu barang (jadual <b>output</b>):</p>
      ${outTable}
      <p>Alta mempunyai kelebihan mutlak dalam kedua-duanya: ${TR.Alta.corn} tan jagung berbanding ${TR.Bora.corn} milik Bora, dan ${TR.Alta.steel} keluli berbanding ${TR.Bora.steel}. Itu tidak menentukan siapa yang patut mengeluarkan apa. Kos lepaslah yang menentukannya. Alta melepaskan ${TR.Alta.steel} keluli untuk ${TR.Alta.corn} jagung, jadi 1 tan jagung menelan kosnya ${TR.Alta.steel}/${TR.Alta.corn} = ${g(M.OCC.Alta)} tan keluli. Dengan nombor output, bahagikan barang yang <i>satu lagi</i> dengan barang yang sedang dinilai harganya.</p>
      ${ocTable}
      <p>Jagung lebih murah di Alta (${g(M.OCC.Alta)} keluli berbanding ${g(M.OCC.Bora)}): Alta mempunyai kelebihan berbanding dalam jagung. Keluli lebih murah di Bora (${g(M.OCS.Bora)} jagung berbanding ${g(M.OCS.Alta)}): Bora mempunyainya dalam keluli, walaupun Alta mengeluarkan lebih banyak keluli. Dua kos lepas bagi sesuatu negara ialah salingan, jadi melainkan kos mereka sama, setiap negara mempunyai kelebihan berbanding dalam satu barang.</p>
      <p>Apabila jadual memberi <b>input</b> sebaliknya (jam atau pekerja untuk membuat satu unit), jam yang lebih sedikit ialah kelebihan mutlak, dan kos lepas sesuatu barang ialah jamnya sendiri dibahagi dengan jam barang yang satu lagi.</p>`,
    cam: { target: [ST.trade, 0, 0], az: -3, el: 3, dist: 52 }, lit: 'ppcA', look: {}, scene: 'trade',
    fig: "Mutlak dan berbanding",
  },
  {
    kicker: '1.4', title: "Keuntungan daripada perdagangan", sub: "mengkhusus, berdagang dan menggunakan melebihi lengkung",
    body: `
      <p class="lede">Apabila setiap pengeluar mengkhusus dalam barang kelebihan berbandingnya, dan mereka berdagang dengan terma antara kos lepas mereka, kedua-duanya boleh menggunakan melebihi PPC masing-masing.</p>
      <p>Tanpa perdagangan, setiap negara menggunakan apa yang dikeluarkannya, satu titik pada PPC-nya sendiri: Alta (${TR.aut.Alta.join(', ')}) dan Bora (${TR.aut.Bora.join(', ')}), jagung dahulu. Bersama: ${TR.aut.Alta[0] + TR.aut.Bora[0]} tan jagung dan ${TR.aut.Alta[1] + TR.aut.Bora[1]} keluli.</p>
      <p>Kini Alta hanya mengeluarkan jagung (${TR.Alta.corn}) dan Bora hanya keluli (${TR.Bora.steel}): lebih banyak kedua-duanya secara keseluruhan. Alta menghantar ${TR.sent} tan jagung dan mendapat ${M.GOT} tan keluli sebagai balasan, ${TR.terms} keluli bagi setiap tan jagung.</p>
      ${gainTable}
      <p>Kedua-duanya berakhir melebihi PPC masing-masing. Dengan ${M.CONS.Alta[1]} tan keluli, Alta bersendirian hanya boleh mendapat ${M.onPPC(TR.Alta, M.CONS.Alta[1])} tan jagung, bukan ${M.CONS.Alta[0]}. Dengan ${M.CONS.Bora[1]} keluli, Bora boleh mendapat ${M.onPPC(TR.Bora, M.CONS.Bora[1])} jagung, bukan ${M.CONS.Bora[0]}.</p>
      <p><b>Terma perdagangan</b> mesti terletak antara dua kos lepas itu, di sini antara ${g(M.OCC.Alta)} dan ${g(M.OCC.Bora)} tan keluli bagi setiap tan jagung. Pada ${TR.terms}, Alta mendapat lebih banyak keluli untuk jagungnya berbanding ${g(M.OCC.Alta)} yang akan dilepaskannya untuk membuat keluli itu, dan Bora membayar kurang daripada ${g(M.OCC.Bora)} yang akan dilepaskannya untuk menanam jagung itu. Di luar julat itu, satu pihak lebih suka mengeluarkan barang itu sendiri, dan tiada perjanjian.</p>`,
    cam: { target: [ST.trade, -0.2, 0], az: 4, el: 6, dist: 52 }, lit: 'consume', look: {}, scene: 'trade',
    fig: "Kedua-duanya menggunakan melebihi lengkung masing-masing",
  },
  {
    kicker: '1.5', title: "Kos eksplisit dan kos implisit", sub: "kos lepas penuh bagi sesuatu pilihan",
    body: `
      <p class="lede">Kos ekonomi bagi sesuatu pilihan ialah keseluruhan kos lepasnya: kos <b>eksplisit</b> yang dibayar dengan wang, ditambah kos <b>implisit</b> bagi apa yang dilepaskan, walaupun tiada wang bertukar tangan.</p>
      <p>Sam, seorang pelajar hipotesis, sedang memutuskan sama ada hendak pergi ke konsert. Tiketnya $${G.ticket} dan tambang pergi balik $${G.travel}: $${M.EXPLICIT} kos eksplisit. Untuk pergi, dia juga terpaksa melepaskan syif kerja yang membayar $${G.shift}. Bayaran itu ialah kos implisit: dia tidak pernah menyerahkannya, tetapi dia tetap melepaskannya.</p>
      <p>Konsert itu bernilai $${G.worth} kepadanya: jumlah paling banyak yang sanggup dibayarnya untuk pergi.</p>
      <ul>
        <li>Mengira wang sahaja: $${G.worth} faedah berbanding $${M.EXPLICIT}, jadi pergi.</li>
        <li>Mengira keseluruhan kos lepas: $${G.worth} berbanding $${M.EXPLICIT} + $${G.shift} = $${M.ECON}, jadi kekal bekerja. Itulah pilihan yang rasional.</li>
      </ul>
      <p>Pembuat keputusan yang rasional mengira kedua-dua jenis kos. Kos implisit sebuah firma termasuk gaji yang dilepaskan pemiliknya untuk menjalankannya dan bunga yang boleh diperoleh wang pemiliknya sendiri di tempat lain.</p>
      <p>Dari sisi faedah, jumlah faedah seorang pengguna diukur sebagai <b>utiliti</b>, kepuasan daripada penggunaan (1.6). Jumlah faedah sebuah firma ialah <b>jumlah hasilnya</b>.</p>`,
    cam: { target: [ST.cost, 0, 0], az: -10, el: 8, dist: 24 }, lit: 'implicit', look: {}, scene: 'cost',
    fig: "Kos yang tiada siapa bayar secara tunai",
  },
  {
    kicker: '1.5', title: "Jumlah faedah dan jumlah kos", sub: "pilihan optimum memaksimumkan faedah bersih",
    body: `
      <p class="lede">Pilihan terbaik menjadikan <b>jumlah faedah bersih</b>, jumlah faedah tolak jumlah kos, sebesar yang boleh.</p>
      <p>Kru pembersih sampah bandar itu sekali lagi, dalam ribu dolar sebulan:</p>
      ${crewTable}
      <p>Faedah bersih meningkat kepada $${M.NB[M.QSTAR]} ribu pada ${M.QSTAR} kru dan kemudian jatuh: pada ${M.QSTAR + 1} kru faedah lebih besar (${M.TB[M.QSTAR + 1]}), tetapi kos telah bertambah lebih banyak. ${M.QSTAR} kru ialah pilihan optimum. Ia bukan pilihan dengan jumlah faedah terbesar (itu ${M.NC} kru), dan bukan juga yang berkos paling rendah (tiada kru).</p>
      <p>Dalam rajah, biru ialah jumlah faedah, merah jumlah kos; rod hitam ialah jurang antara keduanya, dan palang di sebelah kanan ialah jurang itu pada setiap bilangan kru.</p>
      <p>Pengambilan boleh dibuat satu kru pada satu masa, jadi jawapan yang sama diperoleh dengan membandingkan satu kru pada satu masa (1.6). Sesetengah keputusan tidak boleh dipecahkan kepada tokokan: jambatan sama ada dibina atau tidak. Maka bandingkan jumlah. Jambatan yang bernilai $${M.BRIDGE.tb} ribu kepada bandar dan berkos $${M.BRIDGE.tc} ribu patut dibina: faedah bersih $${M.BRIDGE.tb - M.BRIDGE.tc} ribu.</p>`,
    cam: { target: [ST.net - 0.6, 0, 0], az: -3, el: 3, dist: 40 }, lit: 'nb', look: {}, scene: 'net',
    fig: "Jurang terbesar",
  },
  {
    kicker: '1.6', title: "Jumlah utiliti dan utiliti sut", sub: "utiliti sut yang menurun",
    body: `
      <p class="lede"><b>Utiliti</b> ialah kepuasan yang diperoleh pengguna daripada penggunaan. <b>Jumlah utiliti</b> (TU) ialah daripada semua unit; <b>utiliti sut</b> (MU) ialah tambahan daripada satu unit lagi: MU = ΔTU ÷ ΔQ.</p>
      <p>Jo, seorang pengguna hipotesis, makan taco. Utiliti dikira dalam unit rekaan, iaitu util:</p>
      ${tacoTable}
      <p>Setiap taco menambah kurang daripada yang sebelumnya: <b>utiliti sut yang menurun</b>. Yang pertama, dimakan ketika lapar, menambah ${M.MUX[0]} util; yang keempat, ${M.MUX[3]}. Itu benar bagi hampir semua yang digunakan orang, dan ia salah satu sebab lengkung permintaan menurun: pembeli membayar kurang untuk lebih banyak.</p>
      <p>Jumlah utiliti terus meningkat selagi MU positif, cuma lebih perlahan setiap kali, seperti ditunjukkan langkah dalam rajah. Ia mencapai puncaknya, ${M.TUMAX}, pada ${M.SATED} taco; yang ke-${M.SATED + 1} menambah ${M.MUX[M.SATED]}, dan yang ke-${M.SATED + 2} menolak ${-M.MUX[M.SATED + 1]} (merah). Jumlah utiliti paling besar di mana utiliti sut jatuh kepada sifar.</p>
      <p>Jadi jika taco percuma, Jo akan berhenti pada ${M.SATED}. Taco tidak percuma: setiap satu menelan wang yang boleh membeli sesuatu yang lain. Dua halaman seterusnya meletakkan harga padanya.</p>`,
    cam: { target: [ST.utility - 0.2, 0.2, 0], az: -3, el: 3, dist: 38 }, lit: 'mu', look: {}, scene: 'utility',
    fig: "Setiap taco menambah kurang",
  },
  {
    kicker: '1.6', title: "Membelanjakan belanjawan", sub: "utiliti sut bagi setiap dolar",
    body: `
      <p class="lede">Pengguna yang berpendapatan terhad memperoleh utiliti paling banyak dengan membelanjakan setiap dolar di mana ia menambah paling banyak: pada barang yang mempunyai <b>utiliti sut bagi setiap dolar</b> tertinggi, MU ÷ P.</p>
      <p>Teori pilihan pengguna mengandaikan pengguna rasional: mereka bertujuan menjadikan jumlah utiliti mereka sebesar yang boleh, dengan kekangan yang tidak dapat mereka ubah, iaitu pendapatan dan harga yang mereka hadapi. Dan utiliti sut mereka menurun.</p>
      <p>Jo mempunyai $${M.INCOME}. Taco berharga $${M.PX}, smoothie $${M.PY}:</p>
      ${muTable}
      <p>Membandingkan utiliti sut sahaja akan menjadi kesilapan: smoothie pertama memberi ${M.MUY[0]} util, tetapi harganya dua kali ganda taco. Bagi setiap dolar, ia memberi ${M.MUPY[0]}.</p>
      <p>Jadi Jo membelanjakan unit demi unit, sentiasa pada MU bagi setiap dolar yang lebih tinggi: ${buyList}. Setiap langkah dilukis dalam rajah; palang merah ialah belanjawan yang telah dibelanjakan. Selepas pembelian ke-${M.BUYS.length}, $${M.INCOME} itu habis, pada ${B.x} taco dan ${B.y} smoothie.</p>
      <p>Taco pertama datang kedua, walaupun ${M.MUX[0]} utilnya kurang daripada ${M.MUY[1]} milik smoothie kedua: bagi setiap dolar, ${M.MUPX[0]} mengalahkan ${M.MUPY[1]}.</p>`,
    cam: { target: [ST.budget - 2.1, 0.2, 0], az: -3, el: 3, dist: 36 }, lit: 'wallet', look: {}, scene: 'budget',
    fig: "Setiap dolar di mana ia menambah paling banyak",
  },
  {
    kicker: '1.6', title: "Peraturan memaksimumkan utiliti", sub: "MU bagi setiap dolar sama merentas barang",
    body: `
      <p class="lede">Jumlah utiliti paling besar apabila semua pendapatan dibelanjakan dan utiliti sut bagi setiap dolar unit terakhir sama bagi setiap barang:</p>
      <p><b>MU<sub>x</sub> / P<sub>x</sub> = MU<sub>y</sub> / P<sub>y</sub></b>, dengan P<sub>x</sub> × Q<sub>x</sub> + P<sub>y</sub> × Q<sub>y</sub> = pendapatan.</p>
      <p>Jo berakhir dengan ${B.x} taco dan ${B.y} smoothie. Taco terakhir: ${M.MUX[B.x - 1]} ÷ ${M.PX} = ${M.MUPX[B.x - 1]}. Smoothie terakhir: ${M.MUY[B.y - 1]} ÷ ${M.PY} = ${M.MUPY[B.y - 1]}. Sama (garis hitam dalam rajah). Perbelanjaan: ${B.x} × $${M.PX} + ${B.y} × $${M.PY} = $${B.x * M.PX + B.y * M.PY}, kesemuanya. Jumlah utiliti: ${M.TUX[B.x]} + ${M.TUY[B.y]} = ${M.TU(B.x, B.y)}.</p>
      <p>Setiap cara lain membelanjakan tepat $${M.INCOME} memberi kurang. ${M.ALT[0][0]} taco dan ${M.ALT[0][1]} smoothie memberi ${M.TU(...M.ALT[0])}; ${M.ALT[1][0]} taco dan ${M.ALT[1][1]} smoothie memberi ${M.TU(...M.ALT[1])}.</p>
      <p>Apabila nisbahnya tidak sama, alihkan perbelanjaan ke arah barang yang mempunyai MU bagi setiap dolar yang lebih tinggi. Pada ${M.ALT[1][0]} taco dan ${M.ALT[1][1]} smoothie, taco terakhir memberi ${M.MUPX[M.ALT[1][0] - 1]} bagi setiap dolar dan smoothie terakhir ${M.MUPY[M.ALT[1][1] - 1]}. Melepaskan smoothie itu kehilangan ${M.MUY[M.ALT[1][1] - 1]} util dan membebaskan $${M.PY}, cukup untuk dua taco lagi yang bernilai ${M.MUX[2]} + ${M.MUX[3]} = ${M.MUX[2] + M.MUX[3]}. Membeli lebih banyak taco menurunkan MU-nya; membeli kurang smoothie menaikkan MU-nya, sehingga kedua-duanya sama.</p>
      <p>Jika MU<sub>x</sub>/P<sub>x</sub> &gt; MU<sub>y</sub>/P<sub>y</sub>: beli lebih banyak x dan kurang y. Peraturan ini juga memberi hukum permintaan: harga taco yang lebih rendah menaikkan MU bagi setiap dolarnya, jadi Jo membeli lebih banyak daripadanya.</p>`,
    cam: { target: [ST.budget - 2.1, 0.2, 0], az: 4, el: 5, dist: 36 }, lit: 'level', look: {}, scene: 'budget',
    fig: "Dolar terakhir, sama",
  },
  {
    kicker: '1.6', title: "Analisis sut", sub: "faedah sut dan kos sut",
    body: `
      <p class="lede"><b>Analisis sut</b> membandingkan faedah tambahan melakukan sesuatu sedikit lebih banyak dengan kos tambahannya. Lakukan lebih banyak selagi <b>faedah sut</b> (MB) lebih besar daripada <b>kos sut</b> (MC); lakukan kurang jika MB kurang daripada MC; berhenti di mana keduanya sama.</p>
      ${margTable}
      <p>Kru 1 menambah $${M.MB[0]} ribu faedah dengan kos $${M.MC[0]} ribu: ambil. Kru 2 dan 3 juga menampung kos mereka. Kru ${M.QSTAR + 1} akan menambah $${M.MB[M.QSTAR]} ribu dengan kos $${M.MC[M.QSTAR]} ribu: ia mengurangkan faedah bersih sebanyak $${M.MC[M.QSTAR] - M.MB[M.QSTAR]} ribu. Jadi berhenti pada ${M.QSTAR}, jawapan yang sama seperti yang diberikan jumlah (1.5), di mana faedah bersih paling besar.</p>
      <p>Dengan lengkung licin, optimum berada tepat di mana MB = MC. Dalam jadual, ambil setiap unit yang MB-nya sekurang-kurangnya sama dengan MC-nya dan berhenti sebelum yang pertama gagal.</p>
      <p>MB setiap langkah ialah perubahan dalam jumlah faedah, dan MC setiap langkah perubahan dalam jumlah kos: ${M.TB[M.QSTAR]} − ${M.TB[M.QSTAR - 1]} = ${M.MB[M.QSTAR - 1]}, ${M.TC[M.QSTAR]} − ${M.TC[M.QSTAR - 1]} = ${M.MC[M.QSTAR - 1]}. Apabila sesuatu tidak berkos pada sut, MC = 0, jadi peraturan itu mengatakan teruskan sehingga MB = 0, di mana jumlah faedah paling besar, seperti taco percuma Jo.</p>
      <p>Beginilah cara individu, firma atau kerajaan yang rasional memutuskan sama ada hendak menambah, mengurangkan atau mengekalkan sesuatu aktiviti di tempatnya.</p>`,
    cam: { target: [ST.margin + 0.2, 0.2, 0], az: -3, el: 3, dist: 24 }, lit: 'mc', look: {}, scene: 'margin',
    fig: "Ambil selagi MB menampung MC",
  },
  {
    kicker: '1.6', title: "Kos tenggelam", sub: "apa yang sudah dibelanjakan tidak mengubah sut",
    body: `
      <p class="lede">Kuantiti optimum tidak bergantung pada <b>kos tenggelam</b>, kos tetap yang telah dibayar dan tidak dapat diubah oleh sebarang pilihan sekarang, atau pada faedah tetap yang telah ditentukan oleh pilihan lalu.</p>
      <p>Andaikan bandar itu telah membeli sebuah trak untuk kru, $${M.FIXED} ribu, dan tidak dapat mendapatkan wang itu kembali. Setiap jumlah kos dalam jadual meningkat sebanyak $${M.FIXED} ribu, dan setiap faedah bersih jatuh sebanyak yang sama:</p>
      ${tbl(['crews', ...M.NB.map((_, i) => i)], [["faedah bersih sebelum", ...M.NB.map(sg)], ["selepas trak", ...NBF.map(sg)]])}
      <p>Bilangan kru yang terbaik masih ${M.QSTAR}. Trak itu tidak menambah apa-apa pada kos satu kru lagi, jadi tiada kos sut yang berubah, dan tiada faedah sut juga. Dalam rajah, garis jumlah kos naik sebanyak $${M.FIXED} ribu, selari dengan dirinya; palang semuanya tenggelam, dan yang tertinggi masih pada ${M.QSTAR}.</p>
      <p><b>Kekeliruan kos tenggelam</b> ialah membiarkan wang yang sudah dibelanjakan mempengaruhi keputusan: terus menonton filem yang buruk kerana tiketnya sudah dibayar, atau firma yang melaburkan lebih banyak dalam projek yang gagal kerana sudah begitu banyak dilaburkan. Tiket itu hilang sama ada begitu atau tidak; hanya apa yang akan datang boleh berubah.</p>`,
    cam: { target: [ST.net - 0.6, 0, 0], az: 4, el: 5, dist: 40 }, lit: 'tc', look: { fixed: 1 }, scene: 'net',
    fig: "Seluruh garis kos naik",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const mq = s => Math.min(M.NC, Math.max(1, Math.round(M.margQ(M.clk(s, 'margin')) + 0.4)));
const rn = s => M.resN(M.clk(s, 'scarce'));
const px = s => M.ppcX(M.clk(s, 'ppc'));
const nq = s => M.netQ(M.clk(s, 'net'));
const lin = (a, x) => { const i = Math.min(Math.floor(x), a.length - 2); return a[i] + (a[i + 1] - a[i]) * (x - i); };
const eat = s => Math.min(M.MUX.length, Math.max(1, Math.round(M.eatN(M.clk(s, 'utility')))));
const bought = s => { const n = Math.floor(M.buyN(M.clk(s, 'budget'))); return n ? M.BUYS[Math.min(n, M.BUYS.length) - 1] : null; };
const cases = M.SHAPES.map(sh => [sh.key, { text: { constant: "Kos lepas malar: setiap seratus basikal menelan kos roti yang sama. Garis lurus.", increasing: "Kos lepas meningkat: setiap seratus basikal menelan lebih banyak roti daripada yang sebelumnya. Melengkung ke luar (cekung terhadap asalan).", decreasing: "Kos lepas menurun: setiap seratus basikal menelan kurang roti daripada yang sebelumnya. Melengkung ke dalam (cembung terhadap asalan)." }[sh.key],
  facts: () => sh.oc.map((h, k) => [`${k + 1}${['st', 'nd', 'rd', 'th', 'th'][k]} hundred`, `${h} ribu bungkus roti`]) }]);
export const PLATES = {
  mb: { text: "Faedah sut bagi setiap kru: apa yang ditambahnya kepada jumlah faedah bandar. Setiap satu menambah kurang daripada yang sebelumnya, kerana jalan yang paling kotor dibersihkan dahulu.", facts: () => M.MB.map((v, i) => [`crew ${i + 1}`, `$${v} ribu`]) },
  mc: { text: "Kos sut bagi setiap kru: apa yang ditambahnya kepada jumlah kos. Setiap satu menelan lebih banyak daripada yang sebelumnya. Palang pudar ialah kru yang tidak berbaloi diambil.", facts: () => M.MC.map((v, i) => [`crew ${i + 1}`, `$${v} ribu`]) },
  stop: { text: "Bilangan kru yang optimum: ambil setiap kru yang faedah sutnya menampung kos sutnya, dan berhenti sebelum yang pertama yang tidak.", facts: s => { const k = mq(s); return [['optimal', `${M.QSTAR} crews`], [`crew ${k}`, `MB ${M.MB[k - 1]}, MC ${M.MC[k - 1]}`], ["faedah bersih pada optimum", `$${M.NB[M.QSTAR]} ribu`]]; } },
  shops: { text: "Dua kegunaan sumber bandar. Setiap unit bekerja dalam salah satu: untuk membuat lebih banyak basikal, ambil sumber dari kedai roti.", facts: s => [["di kilang basikal", `${Math.floor(rn(s))} of ${M.RES.n}`], ["di kedai roti", `${M.RES.n - Math.floor(rn(s))} of ${M.RES.n}`]] },
  factors: { text: "Faktor pengeluaran: tanah (jubin), buruh (silinder), modal (kubus) dan keusahawanan (kon). Yang bergerak berwarna merah.", facts: () => M.FACTORS.map((x, i) => [x, `paid ${M.PAYS[i]}`]) },
  knowhow: { text: "Pengetahuan mantap, seperti resipi atau kaedah. Menggunakannya di satu tempat tidak menghabiskannya di tempat lain: ia tidak bersaing, jadi ia tidak semestinya terhad.", facts: () => [["digunakan oleh", "kedua-dua kedai serentak"], ["habis digunakan", 'never']] },
  outputs: { text: "Apa yang dikeluarkan sumber: roti daripada yang berada di kedai roti, basikal daripada yang berada di kilang basikal. Lebih banyak satu bermakna kurang yang satu lagi.", facts: s => { const x = M.bikesOf(rn(s)); return [['bread', `${x ? (M.bread(x)).toFixed(1) : M.MAXY} ribu bungkus roti`], ['bicycles', `${x.toFixed(1)} hundred`]]; } },
  wants: { text: "Apa yang dikehendaki penduduk bandar. Tiada pembahagian sumber yang mencapainya: kehendak mengatasi sumber. Itulah kekurangan.", facts: () => [["roti yang dikehendaki", `${M.WANT.bread} (paling banyak yang mungkin ${M.MAXY})`], ["basikal yang dikehendaki", `${M.WANT.bikes} (paling banyak yang mungkin ${M.MAXX})`]] },
  plan: { text: "Kelabu: bahagian setiap soalan yang dijawab oleh rancangan kerajaan.", facts: () => [["diselaraskan oleh", "rancangan pusat"], ["sumber dimiliki oleh", "kebanyakannya kerajaan"]] },
  prices: { text: "Biru: bahagian setiap soalan yang dijawab oleh pasaran, melalui harga.", facts: () => [["diselaraskan oleh", 'prices'], ["bersandar pada", "harta persendirian, pertukaran secara sukarela"]] },
  spectrum: { text: "Sistem ekonomi, daripada terancang (semuanya dirancang) hingga pasaran (semuanya diserahkan kepada harga). Ekonomi sebenar semuanya campuran.", facts: () => M.SYS.names.map((n, i) => [['left', 'middle', 'right'][i], n]) },
  pointer: { text: "Ekonomi yang ditunjukkan: terancang, campuran atau pasaran. Dalam ekonomi campuran, setiap soalan dijawab sebahagiannya oleh rancangan dan sebahagiannya oleh harga.", facts: s => [['now', M.SYS.names[M.sysAt(M.clk(s, 'systems')).k]]] },
  frontier: { text: "Lengkung kemungkinan pengeluaran: roti paling banyak yang boleh dibakar bandar itu bagi setiap bilangan basikal, dengan semua sumbernya digunakan dan teknologinya tetap.", facts: () => M.TABLE.map(p => [p.name, `${p.bikes} ratus basikal, ${p.bread} ribu bungkus roti`]) },
  steps: { text: "Antara setiap pasangan titik: seratus basikal lagi (biru) dan roti yang dilepaskan untuknya (merah), iaitu kos lepas.", facts: () => M.OC.map((b, k) => [`${M.TABLE[k].name} → ${M.TABLE[k + 1].name}`, `${b} ribu bungkus roti`]) },
  walker: { text: "Campuran yang dipilih bandar itu, bergerak di sepanjang lengkung. Setiap titik padanya cekap dari segi pengeluaran.", facts: s => [['bicycles', `${px(s).toFixed(1)} hundred`], ['bread', `${M.bread(px(s)).toFixed(1)} ribu bungkus roti`]] },
  effcurve: { text: "PPC, dan gabungan yang boleh dicapai pada atau di dalamnya (berlorek). Di luarnya tidak boleh dicapai dengan sumber dan teknologi hari ini.", facts: () => [["semua roti", `${M.MAXY} ribu bungkus roti`], ["semua basikal", `${M.MAXX} hundred`]] },
  mover: { text: "Satu titik pengeluaran. Di dalam: sumber menganggur atau disalahgunakan. Pada: cekap dari segi pengeluaran. Di luar: tidak boleh dicapai buat masa ini.", facts: s => { const a = M.effAt(M.clk(s, 'eff')); return [['bicycles', a.bikes.toFixed(1)], ['bread', a.bread.toFixed(1)], ['', M.STOPS[a.k].kind]]; } },
  waste: { text: "Dari satu titik di dalam lengkung, roti yang boleh ditambah oleh sumber yang menganggur tanpa melepaskan sebarang basikal.", facts: () => [['at', `(${M.STOPS[0].bikes}, ${M.STOPS[0].bread})`], ["boleh menambah", `${M.bread(M.STOPS[0].bikes) - M.STOPS[0].bread} ribu bungkus roti`]] },
  ...Object.fromEntries(cases),
  ppc0: { text: "LKP dengan sumber dan teknologi hari ini.", facts: () => [["semua roti", `${M.MAXY}`], ["semua basikal", `${M.MAXX}`]] },
  ppc1: { text: "PPC selepas perubahan dalam sumber atau teknologi. Ke luar: pertumbuhan. Putaran: perubahan bagi satu barang. Ke dalam: pengecutan.", facts: s => { const c = M.growAt(M.clk(s, 'grow')); return [['now', M.GROW.cases[c.k].name], ["semua basikal", (M.MAXX * c.kx).toFixed(1)], ["semua roti", (M.MAXY * c.ky).toFixed(1)]]; } },
  ppcA: { text: `PPC lurus Alta: ${TR.Alta.corn} tan jagung atau ${TR.Alta.steel} keluli. Ia mempunyai kelebihan mutlak dalam kedua-duanya, kelebihan berbanding dalam jagung.`, facts: () => [["1 jagung berkos", `${g(M.OCC.Alta)} steel`], ["1 keluli berkos", `${g(M.OCS.Alta)} corn`]] },
  ppcB: { text: `PPC lurus Bora: ${TR.Bora.corn} tan jagung atau ${TR.Bora.steel} keluli. Kelebihan bandingannya ialah keluli.`, facts: () => [["1 jagung berkos", `${g(M.OCC.Bora)} steel`], ["1 keluli berkos", `${g(M.OCS.Bora)} corn`]] },
  consume: { text: "Apa yang digunakan setiap negara. Kelabu: tanpa perdagangan, pada PPC-nya sendiri. Hitam: selepas mengkhusus dan berdagang, melebihinya.", facts: s => { const t = M.tradeAt(M.clk(s, 'trade')); return [['now', t.phase], ["Alta", `${t.Alta[0].toFixed(0)} jagung, ${t.Alta[1].toFixed(0)} keluli`], ["Bora", `${t.Bora[0].toFixed(0)} jagung, ${t.Bora[1].toFixed(0)} keluli`]]; } },
  crates: { text: `Perdagangan: Alta menghantar ${TR.sent} tan jagung; Bora menghantar ${M.GOT} tan keluli sebagai balasan.`, facts: () => [['terms', `${TR.terms} keluli bagi setiap jagung`], ["Alta menghantar", `${TR.sent} corn`], ["Bora menghantar", `${M.GOT} steel`]] },
  terms: { text: "Terma perdagangan yang diterima kedua-dua negara: antara kos lepas jagung mereka. Titik itu ialah harga yang mereka sepakati.", facts: () => [["Kos jagung bagi Alta", `${g(M.OCC.Alta)} steel`], ["Kos jagung bagi Bora", `${g(M.OCC.Bora)} steel`], ['agreed', `${TR.terms} steel`]] },
  explicit: { text: "Kos eksplisit: wang yang sebenarnya dibayar Sam untuk pergi.", facts: () => [['ticket', `$${G.ticket}`], ['travel', `$${G.travel}`], ["jumlah eksplisit", `$${M.EXPLICIT}`]] },
  implicit: { text: "Kos implisit: bayaran daripada syif yang dilepaskan Sam. Tiada wang bertukar tangan, tetapi ia sebahagian daripada kos lepas.", facts: () => [["syif yang dilepaskan", `$${G.shift}`], ["kos ekonomi", `$${M.ECON}`]] },
  benefit: { text: "Nilai konsert itu kepada Sam: jumlah paling banyak yang sanggup dibayarnya untuk pergi.", facts: () => [['benefit', `$${G.worth}`], ["berbanding kos eksplisit", `+$${G.worth - M.EXPLICIT}`], ["berbanding kos ekonomi", `−$${M.ECON - G.worth}`]] },
  tb: { text: "Jumlah faedah kru kepada bandar: ia meningkat, semakin perlahan.", facts: () => M.TB.slice(1).map((v, i) => [`${i + 1} crews`, `$${v} ribu`]) },
  tc: { text: "Jumlah kos kru: ia meningkat semakin pantas. Kos tenggelam menaikkan seluruh garis dengan jumlah yang sama.", facts: () => M.TC.slice(1).map((v, i) => [`${i + 1} crews`, `$${v} ribu`]) },
  tc0: { text: "Jumlah kos sebelum trak yang tenggelam. Setiap titik lebih rendah dengan jumlah yang sama, jadi setiap langkah, setiap kos sut, adalah sama.", facts: () => [["kos tenggelam", `$${M.FIXED} ribu`]] },
  nb: { text: "Faedah bersih, jumlah faedah tolak jumlah kos, pada setiap bilangan kru. Palang tertinggi ialah pilihan yang optimum.", facts: () => M.NB.map((v, i) => [`${i} crews`, `$${sg(v)} ribu`]) },
  cursor: { text: "Satu bilangan kru, dan jurang antara jumlah faedah dengan jumlah kos di situ.", facts: s => { const q = nq(s); return [['crews', q.toFixed(1)], ["jumlah faedah", lin(M.TB, q).toFixed(0)], ["jumlah kos", lin(M.TC, q).toFixed(0)]]; } },
  tu: { text: "Jumlah utiliti Jo, taco demi taco: setiap blok baharu ialah utiliti sut taco itu, disusun di atas semua yang sebelumnya.", facts: s => { const k = eat(s); return [['tacos', `${k}`], ["jumlah utiliti", `${M.TUX[k]}`]]; } },
  mu: { text: "Utiliti sut setiap taco: menurun, utiliti sut yang menurun. Di bawah sifar, satu lagi taco menjadikan Jo lebih teruk.", facts: s => { const k = eat(s); return [['taco', `${k}`], ["utiliti sut", sg(M.MUX[k - 1])]]; } },
  tacos: { text: `Taco pada $${M.PX}: utiliti sut bagi setiap dolar setiap satu. Biru apabila sudah dibeli.`, facts: () => M.MUPX.map((v, i) => [`taco ${i + 1}`, `${M.MUX[i]} ÷ ${M.PX} = ${v}`]) },
  smoothies: { text: `Smoothie pada $${M.PY}: utiliti sut bagi setiap dolar setiap satu. Biru apabila sudah dibeli.`, facts: () => M.MUPY.map((v, i) => [`smoothie ${i + 1}`, `${M.MUY[i]} ÷ ${M.PY} = ${v}`]) },
  wallet: { text: `$${M.INCOME} Jo, terisi merah apabila dibelanjakan.`, facts: s => { const b = bought(s); return [['spent', `$${b ? b.spent : 0}`], ['bought', b ? `${b.x} taco, ${b.y} smoothie` : "belum ada"]]; } },
  level: { text: "Utiliti sut bagi setiap dolar pembelian terkini, dilukis merentas kedua-dua barang. Pada akhirnya ia bertemu taco terakhir dan smoothie terakhir pada ketinggian yang sama.", facts: () => [["taco terakhir", `${M.MUPX[B.x - 1]} bagi setiap $`], ["smoothie terakhir", `${M.MUPY[B.y - 1]} bagi setiap $`], ["jumlah utiliti", `${M.TU(B.x, B.y)}`]] },
};
