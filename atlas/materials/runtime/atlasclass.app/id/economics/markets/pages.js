// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 1.33
const usd = v => `$${v.toFixed(2)}`, $ = v => `$${g(v)}`;
const pc = v => `${g(Math.abs(v) * 100).toFixed(1)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const E0 = M.E0, MK = M.MK, G = M.GRP;
const cam1 = (key, az = -3, el = 3) => ({ target: [ST[key] + 0.2, 0.2, 0], az, el, dist: 29 });
const cam2 = (key, az = -3, el = 3) => ({ target: [ST[key], 0.2, 0], az, el, dist: 37 });

const sumP = [2, 4, 6, 8];
const sumTable = tbl(['price', ...sumP.map(usd)], [[G[0].name, ...sumP.map(p => M.qg(0, p))], [G[1].name, ...sumP.map(p => M.qg(1, p))], ['market', ...sumP.map(p => M.qd(p))]]);
const supP = [2, 3, 4, 5, 6];
const supTable = tbl(['price', ...supP.map(usd)], [["jumlah yang ditawarkan", ...supP.map(p => M.qs(p))]]);
const trP = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const trTable = tbl(["<i>P</i>", ...trP.map(p => `$${p}`)], [["<i>Q</i><sub>d</sub>", ...trP.map(p => M.qd(p))], ['TR', ...trP.map(p => M.TR(p))]]);
const [[a1, a2], [m1, m2], [b1, b2]] = M.PED.cases;
const UP = M.UP, CE = M.CEIL, FL = M.FLOOR, TX = M.TX, SB = M.SB, QT = M.QT, FR = M.FREE, TF = M.TARIFF, EX = M.EXPORT;
const tariffP = M.TRD.pw + M.TRD.tariff;
const dwlMake = (tariffP - M.TRD.pw) * (M.qs(tariffP) - M.qs(M.TRD.pw)) / 2, dwlBuy = (tariffP - M.TRD.pw) * (M.qd(M.TRD.pw) - M.qd(tariffP)) / 2;
const incTable = tbl(['good', `jumlah yang diminta ketika pendapatan naik ${M.INC.dI}%`, "elastisitas pendapatan", ''], M.INC.goods.map(([n, q], i) => [n, `${q > 0 ? '+' : '−'}${Math.abs(q)}%`, g(M.INC_E[i]).toString().replace('-', '−'), M.INC_E[i] < 0 ? 'inferior' : M.INC_E[i] > 1 ? "normal, mewah" : "normal, kebutuhan pokok"]));
const crossTable = tbl(['good', `jumlah yang diminta ketika ${M.CROSS.of} naik ${M.CROSS.dP}%`, "elastisitas silang", ''], M.CROSS.goods.map(([n, q], i) => [n, q ? `${q > 0 ? '+' : '−'}${Math.abs(q)}%` : '0%', g(M.CROSS_E[i]).toString().replace('-', '−'), M.CROSS_E[i] > 0 ? 'substitute' : M.CROSS_E[i] < 0 ? 'complement' : 'unrelated']));
const surpTable = (rows) => tbl(['', "surplus konsumen", "surplus produsen", 'government', "kerugian bobot mati"], rows.map(r => r.map((c, i) => i ? (typeof c === 'number' ? `$${g(c)}` : c) : c)));

export const PAGES = [
  {
    kicker: "Bab 2", title: "Penawaran dan permintaan", sub: "harga, elastisitas, dan surplus",
    body: `
      <p class="lede">Harga pasar tidak ditetapkan oleh siapa pun, namun ia menjawab siapa yang mendapat barang dan siapa yang membuatnya.</p>
      <p>Gambar ini adalah pasar hipotetis irisan pizza di kota perguruan tinggi: harga dalam dolar per irisan, kuantitas dalam ribuan irisan seminggu. Permintaan pembeli miring ke bawah, penawaran penjual miring ke atas, dan keduanya berpotongan pada ${usd(E0.P)} dan ${E0.Q} ribu irisan.</p>
      <p>Susuri irisan dari yang pertama sampai yang ke-${E0.Q} ribu. Masing-masing bernilai lebih besar bagi sebagian pembeli daripada ${usd(E0.P)} yang dibayar (merah: <b>surplus konsumen</b>), dan berbiaya lebih kecil bagi sebagian penjual untuk dibuat daripada ${usd(E0.P)} yang diterima (biru: <b>surplus produsen</b>). Kedua luas itu adalah nilai pasar bagi orang-orang di dalamnya.</p>
      <p>Bab ini membangun gambaran itu lalu memakainya: seberapa jauh pembeli dan penjual merespons harga (<b>elastisitas</b>), apa yang menggeser ekuilibrium, dan apa yang dilakukan pajak, pengendalian harga, subsidi, kuota, dan tarif terhadap kedua luas itu. Sebagian besar jawabannya bermuara pada satu bentuk: segitiga <b>kerugian bobot mati</b>.</p>
      <p>Ini adalah Unit 2 AP Microeconomics, 20–25% dari bagian pilihan ganda, dan grafik tempat sebagian besar soal uraian digambar.</p>`,
    cam: cam1('surplus', -14, 8), lit: 'cs', look: {}, scene: 'surplus',
    fig: "Nilai pasar",
  },
  {
    kicker: '2.1', title: "Tuntutan", sub: "hukum permintaan, dan permintaan pasar",
    body: `
      <p class="lede"><b>Permintaan</b> adalah jumlah yang bersedia dan mampu dibeli pembeli pada setiap harga, dengan hal lain tetap. <b>Hukum permintaan</b>: perubahan harga barang itu sendiri mengubah jumlah yang diminta ke arah yang berlawanan.</p>
      <p>Pembeli merespons <b>insentif</b>, seperti harga, dalam <b>kendala</b>: pendapatan, waktu, serta hukum dan peraturan mereka. Dan pasar membutuhkan <b>hak milik</b>: tidak ada yang membayar irisan yang tidak berhak dijual penjualnya, atau yang tidak berhak disimpan pembelinya.</p>
      <p>Mengapa kurva permintaan miring ke bawah:</p>
      <ul>
        <li><b>Efek substitusi</b>: irisan yang lebih mahal membuat burger dan sandwich relatif lebih murah, sehingga pembeli beralih.</li>
        <li><b>Efek pendapatan</b>: irisan yang lebih mahal membuat pendapatan yang sama membeli lebih sedikit.</li>
        <li><b>Utilitas marjinal yang menurun</b>: setiap irisan tambahan menambah kepuasan lebih sedikit daripada sebelumnya, sehingga pembeli membayar lebih sedikit untuk jumlah yang lebih banyak. Itulah sebabnya kurva permintaan juga merupakan kurva <b>manfaat marjinal</b>.</li>
      </ul>
      <p>Perubahan harga menggerakkan pembeli <b>sepanjang</b> kurva: perubahan jumlah yang diminta, bukan pergeseran.</p>
      <p><b>Permintaan pasar</b> adalah jumlah permintaan setiap pembeli: pada setiap harga, jumlahkan kuantitasnya secara horizontal. Gambar ini menjumlahkan dua kelompok (merah dan biru) pada setiap harga:</p>
      ${sumTable}`,
    cam: cam1('demand'), lit: 'sum', look: {}, scene: 'demand',
    fig: "Permintaan pasar, dijumlahkan secara horizontal",
  },
  {
    kicker: '2.1', title: "Pergeseran permintaan", sub: "penentu permintaan",
    body: `
      <p class="lede">Perubahan apa pun selain harga barang itu sendiri menggeser seluruh kurva permintaan: <b>kenaikan permintaan</b> (ke kanan) atau <b>penurunan</b> (ke kiri).</p>
      <p><b>Penentu permintaan</b>:</p>
      <ul>
        <li><b>Selera</b> dan preferensi.</li>
        <li><b>Pendapatan</b>: pendapatan yang lebih besar menaikkan permintaan <b>barang normal</b> dan menurunkannya untuk <b>barang inferior</b> (merek toko, naik bus).</li>
        <li><b>Harga barang terkait</b>: <b>barang substitusi</b> yang lebih mahal menaikkan permintaan; <b>barang komplemen</b> yang lebih mahal menurunkannya.</li>
        <li><b>Ekspektasi</b> harga atau pendapatan di masa depan.</li>
        <li><b>Jumlah pembeli</b>.</li>
      </ul>
      <p>Pada gambar harga tetap di ${usd(E0.P)} sementara kurva bergeser ${M.DSH.by} ribu irisan ke salah satu arah: jumlah yang diminta pada ${usd(E0.P)} berubah dari ${E0.Q} menjadi ${M.qd(E0.P, M.DSH.by)} atau ${M.qd(E0.P, -M.DSH.by)}. Gambar ini menyebut penyebabnya setiap kali.</p>
      <p>‘Permintaan’ adalah seluruh kurva; ‘jumlah yang diminta’ adalah satu titik padanya. Bedakan keduanya dalam setiap jawaban: penentu mengubah permintaan; harga mengubah jumlah yang diminta.</p>`,
    cam: cam1('dshift'), lit: 'd1', look: {}, scene: 'dshift',
    fig: "Kurvanya sendiri yang bergerak",
  },
  {
    kicker: '2.2', title: "Penawaran", sub: "hukum penawaran, dan apa yang menggesernya",
    body: `
      <p class="lede"><b>Penawaran</b> adalah jumlah yang bersedia dan mampu dijual penjual pada setiap harga. <b>Hukum penawaran</b>: perubahan harga sendiri mengubah jumlah yang ditawarkan ke arah yang sama, pergerakan sepanjang kurva penawaran.</p>
      ${supTable}
      <p>Harga yang lebih tinggi membuat lebih banyak output layak diproduksi, meskipun setiap irisan tambahan lebih mahal dibuat. <b>Penawaran pasar</b> adalah jumlah penawaran setiap penjual pada setiap harga, dijumlahkan secara horizontal seperti permintaan, dan miring ke atas.</p>
      <p>Penjual merespons insentif dan teknologi. <b>Penentu penawaran</b> menggeser kurva:</p>
      <ul>
        <li><b>Harga input</b>: keju yang lebih mahal atau upah yang lebih tinggi menggeser penawaran ke kiri.</li>
        <li><b>Teknologi</b> dan produktivitas: oven yang lebih cepat menggesernya ke kanan.</li>
        <li><b>Jumlah penjual</b>.</li>
        <li><b>Pajak dan subsidi</b> per unit, dan regulasi (2.8).</li>
        <li><b>Harga barang lain</b> yang dapat dibuat penjual dengan sumber daya yang sama.</li>
        <li><b>Ekspektasi</b> harga di masa depan.</li>
      </ul>
      <p>Pada gambar harga bergerak lebih dulu (sepanjang S), lalu kurva bergeser ${M.SUP.shift} ribu irisan ke kedua arah pada ${usd(E0.P)}. Kenaikan penawaran adalah pergeseran ke kanan, yang pada grafik juga tampak seperti pergeseran ke bawah: setiap kuantitas ditawarkan pada harga lebih rendah.</p>`,
    cam: cam1('supply'), lit: 's1', look: {}, scene: 'supply',
    fig: "Sepanjang kurva, lalu bergeser",
  },
  {
    kicker: '2.3', title: "Elastisitas harga permintaan", sub: "rumus titik tengah",
    body: `
      <p class="lede"><b>Elastisitas harga permintaan</b> mengukur seberapa kuat jumlah yang diminta merespons harga: persentase perubahan jumlah yang diminta dibagi persentase perubahan harga.</p>
      <p>Untuk mendapat jawaban yang sama ke arah mana pun harga bergerak, AP memakai <b>rumus titik tengah</b>: setiap perubahan diambil sebagai persentase dari rata-rata kedua nilai.</p>
      <div class="eq"><i>E</i><sub>d</sub> = %Δ<i>Q</i><sub>d</sub> ÷ %Δ<i>P</i></div>
      <p>Dari $${b1} ke $${b2}, jumlah yang diminta turun dari ${M.qd(b1)} menjadi ${M.qd(b2)}: −${M.qd(b1) - M.qd(b2)} ÷ ${(M.qd(b1) + M.qd(b2)) / 2} = −${pc(M.pct(M.qd(b1), M.qd(b2)))}, dibanding kenaikan harga 1 ÷ ${(b1 + b2) / 2} = ${pc(M.pct(b1, b2))}. |<i>E</i><sub>d</sub>| = ${g(M.PED_E[2])}. Kenaikan $1 yang sama dari $${a1} ke $${a2} menghasilkan ${g(M.PED_E[0])}.</p>
      <p>Elastisitas bernilai negatif untuk permintaan; ia dibaca dari besarnya. Lebih besar dari 1: <b>elastis</b>; kurang dari 1: <b>inelastis</b>; tepat 1: <b>elastis uniter</b>, harga dan kuantitas berubah secara proporsional. 0 adalah <b>inelastis sempurna</b> (kurva vertikal); tak terhingga, <b>elastis sempurna</b> (horizontal).</p>
      <p><b>Kemiringan bukan elastisitas.</b> Garis itu turun $1 untuk setiap ${MK.b} ribu irisan sepanjang garis, namun separuh atas elastis dan separuh bawah inelastis: di bagian atas garis perubahan $1 adalah persentase kecil dari harga dan perubahan ${MK.b} ribu adalah persentase besar dari kuantitas yang kecil. Di titik tengahnya, ${usd(M.PUNIT)}, ia elastis uniter.</p>
      <p>Permintaan lebih elastis ketika ada lebih banyak <b>substitusi dekat</b>, ketika barang itu mengambil bagian anggaran yang lebih besar, ketika ia barang mewah dan bukan kebutuhan pokok, dan dalam waktu penyesuaian yang lebih lama.</p>`,
    cam: cam1('ped'), lit: 'step', look: {}, scene: 'ped',
    fig: "Elastis di atas, inelastis di bawah",
  },
  {
    kicker: '2.3', title: "Uji penerimaan total", sub: "apa yang dilakukan perubahan harga terhadap pengeluaran",
    body: `
      <p class="lede"><b>Penerimaan total</b> adalah harga × kuantitas: apa yang diterima penjual, dan apa yang dibelanjakan pembeli (<b>pengeluaran total</b>). Ke arah mana ia bergerak ketika harga berubah bergantung pada elastisitas permintaan.</p>
      ${trTable}
      <ul>
        <li>Permintaan <b>inelastis</b>: harga dan penerimaan total bergerak ke arah yang <b>sama</b>. Dari $${a1} ke $${a2}, kuantitas turun secara proporsional lebih kecil daripada kenaikan harga, dan TR berubah dari $${M.TRT[0][0]} menjadi $${M.TRT[0][1]} ribu.</li>
        <li>Permintaan <b>elastis</b>: keduanya bergerak ke arah yang <b>berlawanan</b>. Dari $${b1} ke $${b2}, TR berubah dari $${M.TRT[2][0]} menjadi $${M.TRT[2][1]} ribu.</li>
        <li><b>Elastis uniter</b>: perubahan harga kecil tidak mengubah TR, pada maksimumnya: $${M.TRMAX} ribu pada ${usd(M.PUNIT)}.</li>
      </ul>
      <p>Persegi panjang merah pada gambar adalah TR: tingginya harga, lebarnya kuantitas. Menaikkan harga menambah tinggi dan mengurangi lebar; mana yang menang ditentukan oleh elastisitas. Di kanan, TR naik sementara irisan yang terjual meningkat melewati bagian elastis, memuncak di tempat permintaan elastis uniter, dan turun melewati bagian inelastis.</p>
      <p>Jadi penjual yang menghadapi permintaan inelastis memperoleh lebih banyak dengan menaikkan harga; yang menghadapi permintaan elastis, dengan menurunkannya. Itu juga sebabnya panen melimpah dapat membuat petani lebih buruk keadaannya: permintaan akan pangan inelastis.</p>`,
    cam: cam2('tr'), lit: 'trrect', look: {}, scene: 'tr',
    fig: "Harga × kuantitas",
  },
  {
    kicker: '2.4', title: "Elastisitas harga penawaran", sub: "seberapa jauh penjual merespons",
    body: `
      <p class="lede"><b>Elastisitas harga penawaran</b> adalah persentase perubahan jumlah yang ditawarkan dibagi persentase perubahan harga. Nilainya positif, karena penawaran miring ke atas.</p>
      <p>Patokan yang sama yaitu 1: di atasnya penawaran <b>elastis</b>, di bawahnya <b>inelastis</b>, tepat di 1 <b>elastis uniter</b>. Di pasar pizza, kenaikan dari ${usd(M.PES_STEP[0])} ke ${usd(M.PES_STEP[1])} mengangkat jumlah yang ditawarkan dari ${M.qs(M.PES_STEP[0])} menjadi ${M.qs(M.PES_STEP[1])}: dengan rumus titik tengah ${pc(M.pct(M.qs(M.PES_STEP[0]), M.qs(M.PES_STEP[1])))} ÷ ${pc(M.pct(...M.PES_STEP))} = ${g(M.PES_MID)}, elastis.</p>
      <p>Gambar ini memutar garis penawaran melalui (${E0.Q}, ${usd(E0.P)}). Vertikal, kuantitas tidak dapat berubah sama sekali: <b>inelastis sempurna</b> (kursi stadion malam ini). Horizontal, penjual menawarkan jumlah berapa pun pada harga itu dan tidak sama sekali di bawahnya: <b>elastis sempurna</b>. Di antaranya, garis penawaran lurus elastis uniter jika melalui titik asal, elastis jika memotong sumbu harga, inelastis jika memotong sumbu kuantitas.</p>
      <p>Penawaran lebih elastis ketika penjual dapat mengganti input dan output dengan mudah:</p>
      <ul>
        <li>ketika <b>input</b> yang dibutuhkan tersedia, dan dapat ditarik dari penggunaan lain tanpa menaikkan harganya;</li>
        <li>dalam <b>waktu yang lebih lama</b>: dalam seminggu pizzeria dapat menambah shift; dalam setahun, oven dan pizzeria baru sepenuhnya;</li>
        <li>ketika ada kapasitas cadangan, atau barang dapat disimpan.</li>
      </ul>`,
    cam: cam1('pes'), lit: 'pivot', look: {}, scene: 'pes',
    fig: "Dari vertikal ke horizontal",
  },
  {
    kicker: '2.5', title: "Elastisitas lainnya", sub: "pendapatan dan silang",
    body: `
      <p class="lede">Elastisitas dapat diukur untuk penentu permintaan atau penawaran apa pun, bukan hanya harga barang itu sendiri. Dua yang paling penting.</p>
      <p><b>Elastisitas pendapatan permintaan</b> = % perubahan jumlah yang diminta ÷ % perubahan pendapatan. Tandanya membedakan barang normal dari inferior: positif, <b>barang normal</b>; negatif, <b>barang inferior</b>. Di atas 1, permintaan tumbuh lebih cepat daripada pendapatan: barang mewah. Sebuah survei hipotetis, setelah pendapatan naik ${M.INC.dI}%:</p>
      ${incTable}
      <p><b>Elastisitas silang permintaan</b> = % perubahan jumlah yang diminta suatu barang ÷ % perubahan harga barang lain. Positif: <b>barang substitusi</b> (barang yang lebih mahal mengirim pembeli ke barang ini). Negatif: <b>barang komplemen</b> (dipakai bersama, sehingga salah satu yang lebih mahal memotong permintaan keduanya). Nol: <b>tidak terkait</b>. Ketika ${M.CROSS.of} naik ${M.CROSS.dP}%:</p>
      ${crossTable}
      <p>Dengan ini, seperti elastisitas harga, bagilah persentase perubahan <i>kuantitas</i> dengan persentase perubahan <i>penyebab</i>. Di sini hanya tandanya yang dipertahankan: itulah jawabannya.</p>`,
    cam: { target: [ST.other, 0.1, 0], az: -2, el: 2, dist: 32 }, lit: 'income', look: {}, scene: 'other',
    fig: "Tanda memilah barang",
  },
  {
    kicker: '2.6', title: "Surplus konsumen dan produsen", sub: "ekuilibrium, dan nilai perdagangan",
    body: `
      <p class="lede">Pada harga <b>ekuilibrium</b>, jumlah yang diminta sama dengan jumlah yang ditawarkan: pembeli ingin membeli tepat apa yang ingin dijual penjual, dan pasar mencapai keseimbangan.</p>
      <p>Di sini <i>P</i>* = ${usd(E0.P)} dan <i>Q</i>* = ${E0.Q} ribu: ${MK.a} − ${MK.b}(${E0.P}) = ${E0.Q} = ${MK.c < 0 ? '−' : ''}${Math.abs(MK.c)} + ${MK.d}(${E0.P}). Harga membawa informasi: harga yang naik memberi tahu penjual untuk membuat lebih banyak dan pembeli untuk berhemat, mengarahkan sumber daya ke tempat yang paling dihargai.</p>
      <p><b>Surplus konsumen</b> adalah apa yang bersedia dibayar pembeli dikurangi apa yang mereka bayar: luas di bawah permintaan dan di atas harga. Gambar ini menelusuri irisan: setiap garis merah adalah surplus satu pembeli, tinggi permintaan (jumlah maksimum yang mau mereka bayar) di atas ${usd(E0.P)}.</p>
      <div class="eq">CS = ½ × ${E0.Q} × (${g(M.CHOKE)} − ${E0.P}) = $${M.CS0} ribu</div>
      <p><b>Surplus produsen</b> adalah apa yang diterima penjual dikurangi jumlah minimum yang mau mereka terima: luas di atas penawaran dan di bawah harga.</p>
      <div class="eq">PS = ½ × ${E0.Q} × (${E0.P} − ${g(M.FLOOR0)}) = $${M.PS0} ribu</div>
      <p>Kuantitas dalam ribuan irisan seminggu, sehingga luasnya dalam ribuan dolar seminggu. Bacalah tinggi setiap segitiga dari sumbu harga: dari harga sampai titik kurva bertemu sumbu itu.</p>`,
    cam: cam1('surplus'), lit: 'ps', look: {}, scene: 'surplus',
    fig: "Surplus, irisan demi irisan",
  },
  {
    kicker: '2.6', title: "Ekuilibrium itu efisien", sub: "surplus total, dan kerugian bobot mati",
    body: `
      <p class="lede"><b>Surplus total</b>, konsumen ditambah produsen, terbesar pada ekuilibrium kompetitif. Tanpa kegagalan pasar, pasar persaingan sempurna bersifat <b>efisien</b>.</p>
      <p>Bacalah permintaan sebagai <b>manfaat marjinal</b> setiap irisan dan penawaran sebagai <b>biaya marjinal</b>-nya. Setiap irisan hingga <i>Q</i>* bernilai lebih besar bagi pembeli daripada biaya pembuatannya, dan masing-masing menambah selisih antara kedua kurva pada surplus total. Melewati <i>Q</i>*, setiap irisan berbiaya lebih besar daripada nilainya.</p>
      <ul>
        <li>Pada <i>Q</i>* = ${E0.Q}: surplus total $${M.TS0} ribu, yang terbesar mungkin.</li>
        <li>Pada ${M.EFF_LO}, terlalu sedikit: $${g(M.tsAt(M.EFF_LO))} ribu. Irisan dari ${M.EFF_LO} sampai ${E0.Q} yang layak dibuat tidak dibuat.</li>
        <li>Pada ${M.EFF_HI}, terlalu banyak: juga $${g(M.tsAt(M.EFF_HI))} ribu. Irisan tambahan menghancurkan nilai.</li>
      </ul>
      <p>Surplus yang hilang ke kedua arah, $${g(M.TS0 - M.tsAt(M.EFF_LO))} ribu di sini, adalah <b>kerugian bobot mati</b>: segitiga merah di antara kedua kurva. Ia tidak jatuh ke siapa pun. Satu segitiga itulah cara sisa bab ini mengukur biaya suatu kebijakan.</p>
      <p>Efisiensi di sini berarti <b>efisiensi alokatif</b>: kuantitas di titik manfaat marjinal sama dengan biaya marjinal. Ia tidak mengatakan apa pun tentang apakah pembagian antara pembeli dan penjual itu adil.</p>`,
    cam: cam1('eff'), lit: 'dwl', look: {}, scene: 'eff',
    fig: "Terlalu sedikit atau terlalu banyak",
  },
  {
    kicker: '2.7', title: "Disekuilibrium dan perubahan ekuilibrium", sub: "kekurangan, surplus, dan elastisitas",
    body: `
      <p class="lede">Menjauh dari ekuilibrium, pasar berada dalam <b>disekuilibrium</b>, dan kekuatan pasar mendorong harga kembali. Perubahan penentu menggeser ekuilibrium itu sendiri.</p>
      <ul>
        <li><b>Kekurangan</b> (shortage): pada harga di bawah ekuilibrium, jumlah yang diminta melebihi jumlah yang ditawarkan. Pembeli menawar harga naik.</li>
        <li><b>Surplus</b>: pada harga di atasnya, jumlah yang ditawarkan melebihi jumlah yang diminta. Penjual menurunkan harga.</li>
      </ul>
      <p>Pada gambar permintaan naik ${M.CHG.by} ribu irisan pada setiap harga di dua pasar. Pada ${usd(E0.P)} yang lama masing-masing kini mengalami kekurangan ${M.CHG.by}, dan harga naik sampai kekurangan itu hilang. Seberapa jauh ia naik bergantung pada penawaran:</p>
      <ul>
        <li>Penawaran <b>elastis</b> (kiri): penjual mudah menambah output. Harga hanya naik ke ${usd(M.CHG_EQ[0].P)}; kuantitas tumbuh menjadi ${g(M.CHG_EQ[0].Q)}.</li>
        <li>Penawaran <b>inelastis</b> (kanan): harga naik ke ${usd(M.CHG_EQ[1].P)}; kuantitas hanya menjadi ${g(M.CHG_EQ[1].Q)}.</li>
      </ul>
      <p>Pergeseran juga mengubah surplus konsumen dan produsen. Jika permintaan pizza itu sendiri naik sebesar ${M.CHG.by}, ekuilibrium bergeser ke ${usd(UP.P)} dan ${UP.Q} ribu: surplus konsumen berubah dari $${M.CS0} menjadi $${g(M.CS_UP)} ribu (diukur di bawah kurva permintaan baru) dan surplus produsen dari $${M.PS0} menjadi $${g(M.PS_UP)} ribu.</p>
      <p>Pada setiap grafik: geser kurvanya, beri label harga dan kuantitas lama dan baru, dan baca perubahannya dari sumbu. Besarnya perubahan bergantung pada elastisitas permintaan dan penawaran.</p>`,
    cam: cam2('change'), lit: 'shortage', look: {}, scene: 'change',
    fig: "Pergeseran yang sama, dua penawaran",
  },
  {
    kicker: '2.8', title: "Batas atas dan batas bawah harga", sub: "harga legal, dan biayanya",
    body: `
      <p class="lede"><b>Batas atas harga</b> (price ceiling) adalah harga maksimum yang ditetapkan hukum; <b>batas bawah harga</b> (price floor), harga minimum yang ditetapkan hukum. Masing-masing hanya berarti jika <b>mengikat</b>: batas atas di bawah harga ekuilibrium, batas bawah di atasnya.</p>
      <p>Batas atas ${usd(M.CTL.ceil)} (pengendalian sewa adalah salah satunya): jumlah yang diminta ${CE.Qd}, jumlah yang ditawarkan ${CE.Qs}, <b>kekurangan</b> sebesar ${CE.Qd - CE.Qs}. Hanya ${CE.Q} ribu irisan yang terjual, karena penjual tidak dapat dipaksa menjual lebih banyak.</p>
      <p>Batas bawah ${usd(M.CTL.floor)} (upah minimum adalah salah satunya, di pasar tenaga kerja): jumlah yang ditawarkan ${FL.Qs}, jumlah yang diminta ${FL.Qd}, <b>surplus</b> sebesar ${FL.Qs - FL.Qd}. Hanya ${FL.Q} ribu yang dibeli.</p>
      ${surpTable([["tanpa pengendalian", M.CS0, M.PS0, '–', 0], [`ceiling ${usd(M.CTL.ceil)}`, CE.cs, CE.ps, '–', CE.dwl], [`floor ${usd(M.CTL.floor)}`, FL.cs, FL.ps, '–', FL.dwl]])}
      <p>Batas atas membantu pembeli yang masih mendapat irisan (surplus konsumen naik dari $${M.CS0} menjadi $${g(CE.cs)} ribu) dengan mengorbankan penjual, dan irisan di antara ${CE.Q} dan ${E0.Q} ribu hilang: kerugian bobot mati $${g(CE.dwl)} ribu. Batas bawah memindahkan surplus ke arah lain, dan kehilangan $${g(FL.dwl)} ribu. (Tabel mengasumsikan irisan jatuh ke pembeli yang paling menghargainya; antrean dan keberuntungan membuat batas atas lebih mahal.)</p>
      <p>Diterapkan pada pasar yang sudah menghasilkan kuantitas yang efisien, pengendalian harga, pengendalian kuantitas, pajak, atau subsidi hanya dapat <b>mengurangi</b> efisiensi alokatif. Kerugian bobot mati adalah kerugian itu, ditanggung pembeli dan penjual bersama-sama.</p>`,
    cam: cam1('control'), lit: 'ctlgap', look: {}, scene: 'control',
    fig: "Batas atas, lalu batas bawah",
  },
  {
    kicker: '2.8', title: "Pajak", sub: "pajak per unit dan kerugian bobot matinya",
    body: `
      <p class="lede"><b>Pajak</b> <b>per unit</b> (pajak cukai) menimbulkan selisih antara harga yang dibayar pembeli dan harga yang diterima penjual. Pajak mengubah insentif: di sini mereka menggeser penawaran.</p>
      <p>Kenakan pajak ${usd(M.TAX.t)} per irisan pada penjual. Untuk menawarkan kuantitas apa pun mereka kini memerlukan ${usd(M.TAX.t)} lebih banyak, sehingga penawaran bergeser <b>naik</b> sebesar pajak. Ekuilibrium baru berada di tempat kurva yang bergeser bertemu permintaan:</p>
      <ul>
        <li>kuantitas turun dari ${E0.Q} menjadi ${g(TX.Q)} ribu;</li>
        <li>pembeli membayar <i>P</i><sub>b</sub> = ${usd(TX.Pb)}, dibaca dari permintaan;</li>
        <li>penjual menerima <i>P</i><sub>s</sub> = ${usd(TX.Pb)} − ${usd(M.TAX.t)} = ${usd(TX.Ps)}, dibaca dari penawaran semula.</li>
      </ul>
      <p><b>Penerimaan pajak</b> = pajak × kuantitas = ${usd(M.TAX.t)} × ${g(TX.Q)} ribu = $${g(TX.gov)} ribu, persegi panjang di antara kedua harga. Segitiga merah adalah kerugian bobot mati: ½ × ${M.TAX.t} × (${E0.Q} − ${g(TX.Q)}) = $${g(TX.dwl)} ribu.</p>
      ${surpTable([["tanpa pajak", M.CS0, M.PS0, '–', 0], [`tax ${usd(M.TAX.t)}`, TX.cs, TX.ps, `+$${g(TX.gov)}`, TX.dwl]])}
      <p>Periksa: ${g(TX.cs)} + ${g(TX.ps)} + ${g(TX.gov)} + ${g(TX.dwl)} = ${g(TX.cs + TX.ps + TX.gov + TX.dwl)}, surplus total semula. Pembeli dan penjual kehilangan lebih banyak daripada yang dipungut pemerintah.</p>
      <p>Pajak pada pembeli sebagai gantinya menggeser permintaan turun sebesar ${usd(M.TAX.t)} dan menghasilkan kuantitas yang sama, kedua harga yang sama, dan luas yang sama. Siapa yang menyetor pajak tidak menentukan siapa yang membayarnya.</p>`,
    cam: cam1('tax'), lit: 'taxs', look: {}, scene: 'tax',
    fig: "Selisih",
  },
  {
    kicker: '2.8', title: "Insiden pajak", sub: "sisi yang kurang elastis membayar lebih banyak",
    body: `
      <p class="lede"><b>Insiden</b> (incidence) pajak, siapa yang menanggungnya, bergantung pada elastisitas permintaan dan penawaran. Sisi yang kurang merespons harga, yang kurang elastis, menanggung lebih banyak pajak.</p>
      <p>Di pasar pizza, dari pajak ${usd(M.TAX.t)} pembeli membayar ${usd(TX.Pb - E0.P)} lebih banyak (${usd(E0.P)} → ${usd(TX.Pb)}) dan penjual menerima ${usd(E0.P - TX.Ps)} lebih sedikit (${usd(E0.P)} → ${usd(TX.Ps)}). Di sini penawaran adalah kurva yang lebih landai, lebih elastis, sehingga pembeli menanggung bagian yang lebih besar.</p>
      <p>Gambar ini menerapkan pajak ${usd(M.INCID.t)} yang sama pada dua pasar yang mulai dari titik yang sama:</p>
      <ul>
        <li><b>Permintaan inelastis</b> (kiri): pembeli memiliki sedikit substitusi dan terus membeli. Mereka membayar ${usd(M.INC_EQ[0].Pb - E0.P)} darinya; penjual ${usd(E0.P - M.INC_EQ[0].Ps)}.</li>
        <li><b>Permintaan elastis</b> (kanan): pembeli mudah beralih, dan penjual, yang tidak bisa, menyerap ${usd(E0.P - M.INC_EQ[1].Ps)}; pembeli membayar ${usd(M.INC_EQ[1].Pb - E0.P)}.</li>
      </ul>
      <p>Pada kasus ekstrem, permintaan inelastis sempurna menaruh seluruh pajak pada pembeli, dan penawaran inelastis sempurna seluruh pajak pada penjual; pada keduanya, kuantitas tidak turun dan <b>tidak ada kerugian bobot mati</b>. Itulah sebabnya pemerintah memajaki barang seperti bensin dan rokok: permintaan inelastis menghasilkan penerimaan dengan sedikit perdagangan yang hilang.</p>
      <p>Subsidi terbagi dengan cara yang sama: sisi yang kurang elastis mendapat manfaat lebih banyak.</p>`,
    cam: { target: [ST.incid - 0.7, 0.2, 0], az: -3, el: 3, dist: 37 }, lit: 'shares', look: {}, scene: 'incid',
    fig: "Pajak yang sama, terbagi dua cara",
  },
  {
    kicker: '2.8', title: "Subsidi dan kuota", sub: "terlalu banyak, dan terlalu sedikit",
    body: `
      <p class="lede"><b>Subsidi per unit</b> membayar penjual untuk setiap unit, menggeser penawaran turun (ke kanan) sebesar subsidi. <b>Kuota</b> membatasi kuantitas yang boleh dijual.</p>
      <p>Subsidi ${usd(M.SUBQ.s)} per irisan: kuantitas naik menjadi ${g(SB.Q)} ribu, pembeli membayar ${usd(SB.Pb)} dan penjual menerima ${usd(SB.Ps)}. Biaya pemerintah ${usd(M.SUBQ.s)} × ${g(SB.Q)} = $${g(-SB.gov)} ribu, biaya kebijakan sebagaimana penerimaan pajak adalah keuntungan.</p>
      <p>Surplus konsumen naik menjadi $${g(SB.cs)} dan surplus produsen menjadi $${g(SB.ps)} ribu: bersama-sama $${g(SB.cs + SB.ps - M.TS0)} ribu lebih banyak, lebih sedikit daripada $${g(-SB.gov)} ribu yang dikeluarkan. Selisihnya, $${g(SB.dwl)} ribu, adalah kerugian bobot mati: irisan melewati ${E0.Q} berbiaya lebih besar untuk dibuat daripada nilainya bagi pembeli.</p>
      <p>Kuota ${M.SUBQ.quota} ribu irisan: pembeli menawar harga naik ke ${usd(QT.Pb)}, harga di mana mereka hanya menginginkan ${QT.Q}; penjual akan menawarkan sebanyak itu seharga ${usd(QT.Ps)}. Selisih dikali kuantitas, $${g(QT.rent)} ribu, jatuh ke pemegang hak menjual, sebagai <b>rente kuota</b>. Kerugian bobot matinya $${g(QT.dwl)} ribu, sama dengan pajak ${usd(M.TAX.t)}, karena memotong irisan yang sama.</p>
      ${surpTable([['subsidy', SB.cs, SB.ps, `−$${g(-SB.gov)}`, SB.dwl], ['quota', QT.cs, QT.ps, '–', QT.dwl]])}
      <p>AP menanyakan apa yang dilakukan kuota terhadap kuantitas, harga, dan surplus; ia tidak meminta kamu menggambarnya.</p>`,
    cam: cam1('subq'), lit: 'sub', look: {}, scene: 'subq',
    fig: "Subsidi, lalu kuota",
  },
  {
    kicker: '2.9', title: "Perdagangan internasional", sub: "harga dunia, impor, dan ekspor",
    body: `
      <p class="lede">Ketika dibuka untuk perdagangan, negara kecil menerima <b>harga dunia</b> sebagaimana adanya: ia dapat membeli atau menjual jumlah berapa pun pada harga itu. Selisih antara kuantitas yang diminta dan ditawarkan secara domestik diisi oleh perdagangan.</p>
      <p>Tertutup bagi perdagangan, pasar pizza menetap di ${usd(E0.P)}. Sekarang harga dunia ${usd(M.TRD.pw)}, di bawahnya: harga domestik turun menjadi ${usd(M.TRD.pw)}. Pembeli menginginkan ${FR.Qd} ribu, penjual domestik hanya membuat ${FR.Qs}, dan <b>impor</b> sebesar ${FR.imp} ribu.</p>
      <p>Dengan harga dunia ${usd(M.TRD.hi)}, di atas ${usd(E0.P)}, harga naik ke sana: penjual domestik membuat ${EX.Qs}, pembeli mengambil ${EX.Qd}, dan negara <b>mengekspor</b> ${-EX.imp}.</p>
      ${surpTable([['closed', M.CS0, M.PS0, '–', '–'], [`impor pada ${usd(M.TRD.pw)}`, FR.cs, FR.ps, '–', '–'], [`ekspor pada ${usd(M.TRD.hi)}`, EX.cs, EX.ps, '–', '–']])}
      <p>Dengan mengimpor, pembeli memperoleh lebih banyak daripada kerugian penjual domestik: surplus total naik dari $${M.TS0} menjadi $${g(FR.ts)} ribu. Dengan mengekspor, penjual memperoleh lebih banyak daripada kerugian pembeli: $${g(EX.ts)} ribu. Dalam kedua kasus negara secara keseluruhan memperoleh keuntungan, meskipun satu sisi pasar rugi. Itulah sebabnya kebijakan perdagangan diperebutkan.</p>`,
    cam: cam1('trade'), lit: 'imports', look: {}, scene: 'trade',
    fig: "Impor, tarif, ekspor",
  },
  {
    kicker: '2.9', title: "Tarif dan kuota", sub: "melindungi penjual domestik, dengan biaya",
    body: `
      <p class="lede"><b>Tarif</b> adalah pajak atas impor; <b>kuota</b> impor adalah batas kuantitasnya. Keduanya menaikkan harga domestik, membantu penjual domestik, dan membebani pembeli lebih besar daripada bantuannya.</p>
      <p>Tarif ${usd(M.TRD.tariff)} pada harga dunia ${usd(M.TRD.pw)} menaikkan harga domestik menjadi ${usd(tariffP)}. Produksi domestik naik dari ${FR.Qs} menjadi ${TF.Qs}; konsumsi turun dari ${FR.Qd} menjadi ${TF.Qd}; impor turun dari ${FR.imp} menjadi ${TF.imp}.</p>
      ${surpTable([["perdagangan bebas", FR.cs, FR.ps, '–', '–'], [`tariff ${usd(M.TRD.tariff)}`, TF.cs, TF.ps, `+$${g(TF.gov)}`, M.TARIFF_DWL]])}
      <ul>
        <li>Surplus konsumen turun $${g(FR.cs - TF.cs)} ribu.</li>
        <li>Surplus produsen naik $${g(TF.ps - FR.ps)} ribu.</li>
        <li>Pemerintah memungut ${usd(M.TRD.tariff)} × ${TF.imp} impor = $${g(TF.gov)} ribu.</li>
        <li>Kedua segitiga merah hilang: $${g(dwlMake)} ribu dari membuat di dalam negeri irisan yang berbiaya lebih besar daripada harga dunia, dan $${g(dwlBuy)} ribu dari irisan yang tidak lagi dibeli pembeli. Kerugian bobot mati $${g(M.TARIFF_DWL)} ribu.</li>
      </ul>
      <p>Kuota impor ${TF.imp} ribu akan menaikkan harga ke ${usd(tariffP)} yang sama, dengan perubahan kuantitas dan surplus konsumen serta total yang sama. Bedanya: persegi panjang $${g(TF.gov)} ribu jatuh bukan ke pemerintah melainkan ke pemegang lisensi impor.</p>`,
    cam: cam1('trade', 4, 5), lit: 'tariff', look: {}, scene: 'trade',
    fig: "Biaya sebuah tarif",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const demP = s => M.demP(M.clk(s, 'demand'));
const sup = s => M.supAt(M.clk(s, 'supply'));
const ped = s => M.pedAt(M.clk(s, 'ped'));
const trp = s => M.trP(M.clk(s, 'tr'));
const sq = s => M.surpQ(M.clk(s, 'surplus'));
const eq = s => M.effQ(M.clk(s, 'eff'));
const ctl = s => M.control(M.ctlAt(M.clk(s, 'control')).P);
const tw = s => M.wedge(M.TAX.t * M.taxG(M.clk(s, 'tax')));
const trd = s => { const t = M.trdAt(M.clk(s, 'trade')); return M.open(t.P, t.pw); };
const chgFacts = i => s => { const e = M.chgAt(M.clk(s, 'change'), i); return [["elastisitas penawaran pada P*", g(M.CHG_PES[i])], ["harga sekarang", usd(e.P)], ["berakhir di", `${usd(M.CHG_EQ[i].P)}, ${g(M.CHG_EQ[i].Q)} ribu`]]; };
export const PLATES = {
  groups: { text: `Dua kelompok pembeli, masing-masing dengan permintaannya sendiri: ${G[0].name} (Qd = ${G[0].a} − ${G[0].b}P) dan ${G[1].name} (Qd = ${G[1].a} − ${G[1].b}P).`, facts: s => G.map((x, i) => [x.name, `${M.qg(i, demP(s)).toFixed(0)} thousand`]) },
  mdemand: { text: `Permintaan pasar: pada setiap harga, jumlah kuantitas kelompok-kelompok. Qd = ${MK.a} − ${MK.b}P.`, facts: s => [['price', usd(demP(s))], ["jumlah yang diminta", `${M.qd(demP(s)).toFixed(0)} thousand`]] },
  sum: { text: "Penjumlahan horizontal: tahan harga, jumlahkan kuantitas ke samping. Merah adalah kuantitas mahasiswa, biru kuantitas pekerja kantoran.", facts: s => [['price', usd(demP(s))], ['sum', `${M.qg(0, demP(s)).toFixed(0)} + ${M.qg(1, demP(s)).toFixed(0)} = ${M.qd(demP(s)).toFixed(0)}`]] },
  d0: { text: "Permintaan awal akan irisan pizza.", facts: () => [[`at ${usd(E0.P)}`, `${E0.Q} thousand`]] },
  d1: { text: "Permintaan setelah suatu penentu berubah: selera, pendapatan, harga barang terkait, ekspektasi, atau jumlah pembeli.", facts: s => { const e = M.dshAt(M.clk(s, 'dshift')); return [['cause', M.DSH.cases[e.k][1]], ["bergeser sebesar", `${e.sh.toFixed(0)} thousand`]]; } },
  atp: { text: `Jumlah yang diminta pada ${usd(E0.P)}: harga tidak berubah; permintaan yang berubah.`, facts: s => [[`at ${usd(E0.P)}`, `${M.qd(E0.P, M.dshAt(M.clk(s, 'dshift')).sh).toFixed(0)} thousand`]] },
  s0: { text: `Penawaran awal: Qs = ${MK.d}P − ${-MK.c}.`, facts: () => supP.map(p => [usd(p), `${M.qs(p)} thousand`]) },
  s1: { text: "Penawaran setelah suatu penentu berubah: harga input, teknologi, jumlah penjual, pajak dan subsidi, harga barang lain, atau ekspektasi.", facts: s => [["bergeser sebesar", `${sup(s).shift.toFixed(0)} thousand`]] },
  spt: { text: "Harga dan jumlah yang ditawarkan: satu titik pada kurva penawaran.", facts: s => [['price', usd(sup(s).P)], ["jumlah yang ditawarkan", `${M.qs(sup(s).P, sup(s).shift).toFixed(0)} thousand`]] },
  elastic: { text: `Separuh atas garis permintaan lurus: di atas ${usd(M.PUNIT)} permintaan elastis.`, facts: () => [[`$${b1} → $${b2}`, `|E| = ${g(M.PED_E[2])}`]] },
  inelastic: { text: `Separuh bawah: di bawah ${usd(M.PUNIT)} permintaan inelastis, meskipun kemiringannya sama.`, facts: () => [[`$${a1} → $${a2}`, `|E| = ${g(M.PED_E[0])}`]] },
  unit: { text: "Titik tengah garis permintaan lurus, di mana permintaan elastis uniter dan penerimaan total maksimum.", facts: () => [['price', usd(M.PUNIT)], ['quantity', `${M.qd(M.PUNIT)} thousand`], ["penerimaan total", `$${M.TRMAX} ribu`]] },
  step: { text: "Kenaikan harga $1, diukur dengan rumus titik tengah: perubahan kuantitas atas kuantitas rata-rata, dibagi perubahan harga atas harga rata-rata.", facts: s => { const e = ped(s); return [['price', `$${e.P1} → $${e.P2}`], ['quantity', `${M.qd(e.P1)} → ${M.qd(e.P2)}`], ['|E|', `${g(M.PED_E[e.k])}: ${M.ELAS(M.PED_E[e.k])}`]]; } },
  trd: { text: `Permintaan irisan pizza: Qd = ${MK.a} − ${MK.b}P.`, facts: s => [['price', usd(trp(s))], ['quantity', `${M.qd(trp(s)).toFixed(0)} thousand`]] },
  trrect: { text: "Penerimaan total, persegi panjang di bawah harga sampai kuantitas yang terjual: harga × kuantitas.", facts: s => [["P × Q", `${usd(trp(s))} × ${M.qd(trp(s)).toFixed(0)}`], ['TR', `$${M.TR(trp(s)).toFixed(0)} ribu`]] },
  trcurve: { text: "Penerimaan total pada setiap kuantitas: naik melewati bagian elastis, memuncak di tempat permintaan elastis uniter, dan turun melewati bagian inelastis.", facts: s => [["TR sekarang", `$${M.TR(trp(s)).toFixed(0)} ribu`], ['maximum', `$${M.TRMAX} ribu pada ${usd(M.PUNIT)}`]] },
  unitray: { text: "Garis lurus melalui titik asal: sepanjang garis itu, jumlah yang ditawarkan berubah secara proporsional dengan harga. Elastis uniter di mana-mana.", facts: () => [['elasticity', '1']] },
  pivot: { text: "Garis penawaran melalui satu titik, berputar. Lebih curam berarti kurang elastis pada titik itu; vertikal inelastis sempurna, horizontal elastis sempurna.", facts: s => { const e = M.pesAt(M.clk(s, 'pes')).e; return [["Es pada titik itu", e === Infinity ? '∞' : g(e)]]; } },
  pespt: { text: "Titik di mana elastisitas setiap garis penawaran diukur.", facts: () => [['Q', `${E0.Q} thousand`], ['P', usd(E0.P)], ["penawaran pasar pizza itu sendiri di sini", g(M.PES_MKT)]] },
  income: { text: `Elastisitas pendapatan dari survei hipotetis setelah kenaikan pendapatan ${M.INC.dI}%. Positif: barang normal. Negatif: barang inferior. Di atas 1: barang mewah.`, facts: () => M.INC.goods.map(([n], i) => [n, g(M.INC_E[i])]) },
  cross: { text: `Elastisitas silang dengan ${M.CROSS.of}, setelah harganya naik ${M.CROSS.dP}%. Positif: barang substitusi. Negatif: barang komplemen. Nol: tidak terkait.`, facts: () => M.CROSS.goods.map(([n], i) => [n, g(M.CROSS_E[i])]) },
  mkt: { text: `Permintaan (Qd = ${MK.a} − ${MK.b}P) dan penawaran (Qs = ${MK.d}P − ${-MK.c}) untuk irisan pizza.`, facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  cs: { text: "Surplus konsumen: untuk setiap irisan, jumlah maksimum yang mau dibayar pembeli (tinggi kurva permintaan) dikurangi harga. Garis merah adalah milik satu irisan.", facts: s => [['slice', `${sq(s).toFixed(0)} thousand`], ["nilai bagi pembelinya", usd(M.pd(sq(s)))], ["CS sejauh ini", `$${M.csAt(sq(s), E0.P).toFixed(0)} ribu`], ["seluruhnya", `$${M.CS0} ribu`]] },
  ps: { text: "Surplus produsen: untuk setiap irisan, harga dikurangi jumlah minimum yang mau diterima penjual (tinggi kurva penawaran). Garis biru adalah milik satu irisan.", facts: s => [['slice', `${sq(s).toFixed(0)} thousand`], ["biaya bagi penjualnya", usd(M.ps(sq(s)))], ["PS sejauh ini", `$${M.psAt(sq(s), E0.P).toFixed(0)} ribu`], ["seluruhnya", `$${M.PS0} ribu`]] },
  eqpt: { text: "Ekuilibrium: jumlah yang diminta sama dengan jumlah yang ditawarkan, dan pasar mencapai keseimbangan.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  effmkt: { text: "Permintaan dibaca sebagai manfaat marjinal, penawaran sebagai biaya marjinal.", facts: () => [["MB = MC di", `${E0.Q} thousand`]] },
  ts: { text: "Surplus total: surplus konsumen ditambah surplus produsen, selisih antara kedua kurva pada setiap irisan yang diperdagangkan.", facts: s => [['quantity', `${eq(s).toFixed(0)} thousand`], ["surplus total", `$${M.tsAt(eq(s)).toFixed(0)} ribu`], ["paling besar yang mungkin", `$${M.TS0} ribu`]] },
  dwl: { text: "Kerugian bobot mati: surplus yang tidak diperoleh siapa pun, dari memperdagangkan irisan lebih sedikit daripada Q* (di kirinya) atau lebih banyak (di kanannya).", facts: s => [['quantity', `${eq(s).toFixed(0)} thousand`], ["kerugian bobot mati", `$${(M.TS0 - M.tsAt(eq(s))).toFixed(0)} ribu`]] },
  qline: { text: "Kuantitas yang diperdagangkan, digeser menjauh dari ekuilibrium dan kembali.", facts: s => [['Q', `${eq(s).toFixed(0)} thousand`]] },
  shortage: { text: `Setelah permintaan naik ${M.CHG.by} ribu, kekurangan pada harga sebelumnya tertutup: pembeli menawar harga naik.`, facts: s => [0, 1].map(i => { const e = M.chgAt(M.clk(s, 'change'), i); return [i ? "penawaran inelastis" : "penawaran elastis", `kekurangan ${Math.max(0, e.Qd - e.Qs).toFixed(0)} pada ${usd(e.P)}`]; }) },
  chg0: { text: "Pasar dengan penawaran elastis: penjual mudah menambah output, sehingga kenaikan permintaan menaikkan kuantitas banyak dan harga sedikit.", facts: chgFacts(0) },
  chg1: { text: "Pasar dengan penawaran inelastis: output sulit ditambah, sehingga kenaikan permintaan menaikkan harga banyak dan kuantitas sedikit.", facts: chgFacts(1) },
  ctlmkt: { text: "Permintaan dan penawaran irisan pizza.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  ctlsurp: { text: "Surplus konsumen (biru) dan produsen (abu-abu) pada irisan yang masih diperdagangkan pada harga legal.", facts: s => [['CS', `$${g(ctl(s).cs)} ribu`], ['PS', `$${g(ctl(s).ps)} ribu`]] },
  ctldwl: { text: "Kerugian bobot mati: irisan yang dihargai pembeli di atas biayanya yang dihentikan perdagangannya oleh harga legal.", facts: s => [['DWL', `$${g(ctl(s).dwl)} ribu`]] },
  ctl: { text: "Harga legal: batas atas di bawah P* (mengikat), lalu batas bawah di atasnya (mengikat).", facts: s => [['price', usd(ctl(s).P)], ["jumlah yang diminta", g(ctl(s).Qd)], ["jumlah yang ditawarkan", g(ctl(s).Qs)]] },
  ctlgap: { text: "Selisih yang dibiarkan terbuka oleh harga legal: kekurangan di bawah batas atas, surplus di atas batas bawah. Harga tidak dapat bergerak untuk menutupnya.", facts: s => { const c = ctl(s), d = c.Qd - c.Qs; return [[d > 0 ? 'shortage' : d < 0 ? 'surplus' : 'gap', `${g(Math.abs(d))} thousand`]]; } },
  taxmkt: { text: "Permintaan dan penawaran sebelum pajak.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  taxs: { text: `Penawaran ditambah pajak: harga yang dibutuhkan penjual untuk menawarkan setiap kuantitas, ditambah ${usd(M.TAX.t)}.`, facts: s => { const w = tw(s); return [["pajak sekarang", usd(w.t)], ["pembeli membayar", usd(w.Pb)], ["penjual menerima", usd(w.Ps)], ['quantity', `${g(w.Q)} thousand`]]; } },
  taxsurp: { text: "Yang diterima pembeli (biru) dan penjual (abu-abu) setelah pajak.", facts: s => [['CS', `$${g(tw(s).cs)} ribu`], ['PS', `$${g(tw(s).ps)} ribu`]] },
  taxrev: { text: "Penerimaan pajak: pajak dikali kuantitas yang masih terjual, di antara harga yang dibayar pembeli dan harga yang diterima penjual.", facts: s => [['revenue', `$${g(tw(s).gov)} ribu`]] },
  taxdwl: { text: "Kerugian bobot mati: transaksi yang dihentikan oleh pajak, bernilai lebih besar bagi pembeli daripada biayanya bagi penjual.", facts: s => [['DWL', `$${g(tw(s).dwl)} ribu`]] },
  shares: { text: "Pajak terbagi menjadi kenaikan yang dibayar pembeli (merah) dan penurunan yang diterima penjual (biru). Sisi yang kurang elastis menanggung lebih banyak.", facts: () => M.INCID.cases.map((c, i) => [c.name, `pembeli ${usd(M.INC_EQ[i].Pb - E0.P)}, penjual ${usd(E0.P - M.INC_EQ[i].Ps)}`]) },
  inc0: { text: "Permintaan curam: pembeli hampir tidak mengurangi pembelian ketika harga naik.", facts: () => [["pembeli membayar", usd(M.INC_EQ[0].Pb)], ["penjual menerima", usd(M.INC_EQ[0].Ps)]] },
  inc1: { text: "Permintaan landai: pembeli mengurangi pembelian secara tajam, sehingga harga yang mereka bayar hampir tidak naik.", facts: () => [["pembeli membayar", usd(M.INC_EQ[1].Pb)], ["penjual menerima", usd(M.INC_EQ[1].Ps)]] },
  sqmkt: { text: "Permintaan dan penawaran irisan pizza.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  sub: { text: `Subsidi ${usd(M.SUBQ.s)} per irisan: penawaran bergeser turun sebesar itu. Persegi panjang gelap adalah yang dibayar pemerintah.`, facts: () => [['quantity', `${g(SB.Q)} thousand`], ["pembeli membayar", usd(SB.Pb)], ["penjual mendapat", usd(SB.Ps)], ['cost', `$${g(-SB.gov)} ribu`]] },
  quota: { text: `Kuota ${M.SUBQ.quota} ribu irisan. Persegi panjang gelap adalah rente kuota, bagi siapa pun yang boleh menjual.`, facts: () => [["pembeli membayar", usd(QT.Pb)], ["penjual akan menerima", usd(QT.Ps)], ["rente kuota", `$${g(QT.rent)} ribu`]] },
  sqdwl: { text: "Kerugian bobot mati: dengan subsidi, irisan yang berbiaya lebih besar daripada nilainya bagi pembeli; dengan kuota, irisan yang layak dibuat tetapi tidak dibuat.", facts: () => [['subsidy', `$${g(SB.dwl)} ribu`], ['quota', `$${g(QT.dwl)} ribu`]] },
  trdmkt: { text: "Permintaan dan penawaran domestik, seperti sebelum perdagangan.", facts: () => [["P* tertutup", usd(E0.P)], ["Q* tertutup", `${E0.Q} thousand`]] },
  world: { text: "Harga dunia: negara kecil menerimanya sebagaimana adanya. Dengan tarif, harga domestik adalah harga dunia ditambah tarif.", facts: s => { const t = M.trdAt(M.clk(s, 'trade')); return [["harga dunia", usd(t.pw)], ["harga domestik", usd(t.P)]]; } },
  tsurp: { text: "Surplus konsumen (biru) dan produsen (abu-abu) domestik pada harga saat ini.", facts: s => [['CS', `$${g(trd(s).cs)} ribu`], ['PS', `$${g(trd(s).ps)} ribu`]] },
  imports: { text: "Pada harga dunia, selisih antara kuantitas yang diminta dan ditawarkan secara domestik: impor di bawah harga pasar tertutup, ekspor di atasnya.", facts: s => { const o = trd(s); return [["jumlah yang diminta", g(o.Qd)], ["jumlah yang ditawarkan", g(o.Qs)], [o.imp >= 0 ? 'imports' : 'exports', g(Math.abs(o.imp))]]; } },
  tariff: { text: "Persegi panjang penerimaan tarif, dan dua segitiga kerugian bobot mati-nya.", facts: () => [['revenue', `$${g(TF.gov)} ribu`], ["DWL, produksi", `$${g(dwlMake)} ribu`], ["DWL, konsumsi", `$${g(dwlBuy)} ribu`]] },
};
