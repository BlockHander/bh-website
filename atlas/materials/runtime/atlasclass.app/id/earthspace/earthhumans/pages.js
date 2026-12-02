// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const L = Object.fromEntries(M.LIFE.map(l => [l.key, l]));

export const PAGES = [
  {
    kicker: "Bab 8", title: "Bumi dan aktivitas manusia", sub: "sumber daya, bencana, dan hidup berkelanjutan",
    body: `
      <p class="lede">Manusia bergantung pada Bumi untuk air, tanah, bahan bakar, dan logam, hidup bersama gempa bumi, banjir, dan badainya, dan mengubahnya sebagai balasan. Pada ${M.POP[2][0]} penduduk dunia melampaui ${M.POP[2][1]} miliar.</p>
      <p>Gambar membelah sebuah lanskap untuk menunjukkan apa yang menarik orang ke suatu tempat: sungai untuk air dan transportasi, tanah subur di dataran banjirnya, air tanah di bawah, batu bara dan bijih logam di dalam batuan.</p>
      <p>Bab ini membahas bagaimana sumber daya dan bencana membentuk tempat orang tinggal, bagaimana menimbang sumber energi yang berbeda, bagaimana memodelkan apakah pemakaian suatu sumber daya dapat bertahan, dan bagaimana manusia telah mengurangi dampaknya pada sistem Bumi.</p>`,
    cam: { target: [ST.land - 0.6, 0.4, 0], az: 0, el: 10, dist: 40 }, lit: 'town', look: {}, scene: 'land',
    fig: "Tempat yang menjadi permukiman",
  },
  {
    kicker: '8.1', title: "Sumber daya membentuk tempat kita tinggal", sub: "air, tanah, energi, dan mineral",
    body: `
      <p class="lede"><b>Sumber daya alam</b> adalah bahan yang diambil manusia dari Bumi. Sebagian <b>terbarukan</b> dalam skala waktu manusia (air tawar, tanah, kayu, ikan, sinar Matahari, angin); yang lain <b>tak terbarukan</b>, terbentuk selama jutaan tahun (batu bara, minyak, gas alam, bijih logam).</p>
      <p><b>Air dan tanah lebih dulu.</b> Kota-kota paling awal tumbuh di sepanjang sungai: Nil, Tigris dan Efrat, Indus, Sungai Kuning. Sungai memberi air tawar dan transportasi, dan banjirnya mengendapkan tanah subur (lapisan gelap dalam gambar). Tanah vulkanik juga subur, itulah sebabnya pertanian berjejal di lereng gunung berapi aktif.</p>
      <p><b>Sumber daya tidak merata</b> karena geologi yang membentuknya tidak merata. Batu bara terbentuk dari tumbuhan rawa yang terkubur di tempat dan zaman tertentu; minyak dan gas dari plankton laut yang terkubur di cekungan sedimen. Banyak bijih logam, seperti tembaga dan emas, dikonsentrasikan oleh fluida panas di sekitar magma pada batas lempeng, sehingga kota tambang mengelompok di sabuk pegunungan. Air tanah terkumpul dalam lapisan batuan berpori yang disebut <b>akuifer</b>.</p>
      <p><b>Memakainya mengubah daratan.</b> Memompa akuifer lebih cepat daripada diisi ulang hujan menurunkan muka air tanah dan dapat membuat tanah ambles. Penambangan meninggalkan lubang dan batuan limbah; membendung sungai menjebak sedimen yang dulu memperbarui dataran banjirnya.</p>
      <p><b>Hidup bersama bencana.</b> Tempat-tempat yang sama yang menarik orang bisa berbahaya: dataran banjir yang subur kebanjiran, pesisir menghadapi badai dan naiknya laut, lereng vulkanik meletus. Tempat orang bermukim adalah tawar-menawar antara sumber daya dan risiko (halaman 8.2).</p>`,
    cam: { target: [ST.land - 0.6, 0.4, 0], az: 0, el: 10, dist: 40 }, lit: 'ore', look: {}, scene: 'land',
    fig: "Tempat yang menjadi permukiman",
  },
  {
    kicker: '8.2', title: "Bencana alam", sub: "gempa bumi, letusan, banjir, dan badai",
    body: `
      <p class="lede"><b>Bencana alam</b> menjadi malapetaka ketika menghantam tempat orang tinggal. Bahaya tidak bisa dihentikan, tetapi risikonya dapat dikurangi lewat tempat dan cara orang membangun.</p>
      <p><b>Mengukur gempa bumi.</b> <b>Magnitudo</b> gempa adalah skala logaritmik. Setiap kenaikan satu bilangan bulat berarti sekitar ${M.AMP_STEP}× gerakan tanah pada seismogram, dan sekitar ${k(M.ENERGY_STEP)}× energi yang dilepaskan (kubus-kubus, masing-masing sekitar ${k(M.ENERGY_STEP)} kali volume sebelumnya):</p>
      <div class="eq">${tex(String.raw`10^{1.5} \approx ${F(M.ENERGY_STEP)}, \qquad \text{M}8 \text{ vs M}6: \; 10^{1.5 \times 2} = ${k(M.energyRatio(6, 8))}`)}</div>
      <p>Seismogram dalam gambar menunjukkannya: magnitudo 6 nyaris tidak bergoyang pada skala tempat magnitudo 8 berayun keluar dari grafik. Di seluruh dunia ada sekitar ${M.PER_YEAR.m7} gempa magnitudo 7 atau lebih per tahun, dan sekitar ${M.PER_YEAR.m8} magnitudo 8 atau lebih. Yang terbesar yang pernah tercatat adalah ${M.QUAKES[0].name} (magnitudo ${M.QUAKES[0].m}); gempa ${M.QUAKES[1].name} (magnitudo ${M.QUAKES[1].m}) memicu tsunami yang menewaskan sekitar 18,000 orang.</p>
      <p><b>Tempat bencana menghantam</b> mengikuti sistem planet. Sebagian besar gempa dan gunung berapi berada di batas lempeng (bab 5). Badai tropis terbentuk di atas lautan tropis yang hangat. Banjir mengikuti hujan deras dan lelehan salju di lembah sungai.</p>
      <p><b>Mengurangi risiko.</b> Peraturan bangunan dan isolator dasar menjaga bangunan tetap berdiri saat gempa. Peta bahaya menjauhkan rumah dari dataran banjir dan garis patahan. Sistem peringatan (seismometer, pelampung tsunami, pelacakan badai lewat satelit) memberi waktu untuk mengungsi.</p>`,
    cam: { target: [ST.hazards - 1.4, -0.2, 0], az: 0, el: 6, dist: 40 }, lit: 'm8', look: {}, scene: 'hazards',
    fig: "Gempa bumi magnitudo 6, 7, dan 8",
  },
  {
    kicker: '8.3', title: "Menimbang pilihan energi", sub: "biaya, manfaat, dan risiko",
    body: `
      <p class="lede">Setiap cara membuat listrik punya biaya, manfaat, dan risiko. Membandingkannya secara adil berarti menghitung seluruh daur hidup tiap sumber: menambang atau menanam bahan bakar, membangun pembangkit, menjalankannya, dan membersihkannya sesudahnya.</p>
      <p><b>Gas rumah kaca sepanjang daur hidup</b> (IPCC AR5, median gram setara CO₂ per kWh listrik; gambar):</p>
      <table class="data">
        <tr><th>sumber</th><th>g CO₂e per kWh</th></tr>
        ${M.LIFE.map(l => `<tr><td>${l.name}</td><td>${l.g}</td></tr>`).join('')}
      </table>
      <p>Untuk rumah yang memakai ${k(M.HOME_KWH)} kWh per tahun (hipotetis), listrik batu bara akan melepaskan sekitar ${F(M.homeTonnes(L.coal.g))} ton setara CO₂ ke udara, angin sekitar ${F(M.homeTonnes(L.wind.g), 2)} ton:</p>
      <div class="eq">${tex(String.raw`${k(M.HOME_KWH)}\ \text{kWh} \times ${L.coal.g}\ \tfrac{\text{g}}{\text{kWh}} = ${k(M.HOME_KWH * L.coal.g)}\ \text{g} \approx ${F(M.homeTonnes(L.coal.g))}\ \text{t}`)}</div>
      <p><b>Hal lain yang perlu ditimbang.</b> Membakar batu bara juga melepaskan belerang, jelaga, dan merkuri yang merusak kesehatan. Gas alam terbakar lebih bersih tetapi bocor metana. Surya dan angin bersih tetapi berubah menurut cuaca, sehingga memerlukan penyimpanan atau cadangan. Tenaga air menggenangi lembah dan menghalangi ikan. Tenaga nuklir berjalan stabil dengan sedikit karbon tetapi meninggalkan limbah radioaktif yang harus disimpan selama ribuan tahun. Penambangan logam dan bahan bakar mengganggu lahan untuk setiap sumber.</p>
      <p><b>Solusi rancangan yang baik</b> menyatakan kriterianya (biaya, keandalan, keselamatan, dampak lingkungan) dan batasannya, serta membandingkan pilihan terhadap semuanya, bukan hanya satu.</p>`,
    cam: { target: [ST.energy, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'coal', look: {}, scene: 'energy',
    fig: "Emisi daur hidup listrik",
  },
  {
    kicker: '8.4', title: "Memodelkan keberlanjutan", sub: "dapatkah pemakaian sumber daya ini bertahan?",
    body: `
      <p class="lede">Pemakaian sumber daya <b>berkelanjutan</b> jika dapat berlangsung tanpa batas tanpa menghabiskan sumber daya itu. Model komputer dapat mengujinya sebelum sumber daya habis.</p>
      <p><b>Gambar ini adalah simulasi</b> perikanan, dengan angka rekaan. Laut dapat menampung paling banyak ${M.FISH.K} ribu ton ikan. Setiap tahun stok bertambah sebesar</p>
      <div class="eq">${tex(String.raw`\text{growth} = ${M.FISH.r}\,N\left(1 - \frac{N}{${M.FISH.K}}\right)`)}</div>
      <p>yang kecil bila hanya ada sedikit ikan untuk berkembang biak, dan kecil lagi bila laut hampir penuh. Nilainya terbesar saat setengah penuh, tempat ikan menggantikan</p>
      <div class="eq">${tex(String.raw`${M.FISH.r} \times 50 \times \left(1 - \tfrac{50}{${M.FISH.K}}\right) = ${M.MSY}\ \text{thousand tonnes a year}`)}</div>
      <p>Itulah yang paling banyak dapat ditangkap tahun demi tahun. Model mengurangi tangkapan tiap tahun dan melangkah maju satu tahun pada satu waktu:</p>
      <ul>
        <li><b>Tangkapan ${M.FISH.low} per tahun</b> (biru): stok turun sampai pertumbuhannya sama dengan tangkapan, lalu stabil mendekati ${k(M.settle(M.FISH.low))} ribu ton. Berkelanjutan.</li>
        <li><b>Tangkapan ${M.FISH.high} per tahun</b> (merah): tangkapan selalu lebih banyak daripada yang dapat digantikan ikan, sehingga stok menyusut makin cepat dan habis pada tahun ${M.collapseYear}.</li>
      </ul>
      <p>Ini benar-benar terjadi: perikanan kod Grand Banks di lepas pantai Newfoundland runtuh dan ditutup pada 1992. Penalaran yang sama berlaku untuk air tanah, tanah, dan hutan. Pertumbuhan penduduk menaikkan permintaan: ada ${M.POP[0][1]} miliar orang sekitar ${M.POP[0][0]}, ${M.POP[1][1]} miliar pada ${M.POP[1][0]}, dan ${M.POP[2][1]} miliar pada ${M.POP[2][0]} (PBB).</p>`,
    cam: { target: [ST.sustain, 0, 0], az: 0, el: 4, dist: 33 }, lit: 'hard', look: {}, scene: 'sustain',
    fig: "Perikanan, disimulasikan",
  },
  {
    kicker: '8.5', title: "Mengurangi dampak kita", sub: "bagaimana lapisan ozon pulih",
    body: `
      <p class="lede">Aktivitas manusia mengubah sistem Bumi, dan manusia dapat mengubah arah. Lapisan ozon adalah keberhasilan yang paling jelas.</p>
      <p><b>Masalahnya.</b> Ozon di stratosfer tinggi menyerap sebagian besar sinar ultraviolet Matahari yang berbahaya. Bahan kimia yang disebut <b>CFC</b>, yang dipakai dalam kulkas dan kaleng semprot, melayang ke sana, tempat sinar Matahari memecahnya dan membebaskan klorin. Setiap atom klorin dapat menghancurkan ribuan molekul ozon. Pada 1985 para ilmuwan melaporkan “lubang” ozon musiman yang dalam di atas Antarktika.</p>
      <p><b>Solusinya.</b> Pada ${M.MONTREAL} <b>Protokol Montreal</b> mulai menghentikan CFC secara bertahap, dan setiap negara di dunia telah menandatanganinya. Klorin di stratosfer memuncak pada akhir 1990-an dan perlahan turun, karena CFC bertahan puluhan tahun di udara (gambar; skematis). Lapisan ozon diperkirakan kembali ke keadaan 1980 sekitar ${M.RECOVER.rest} untuk sebagian besar dunia, ${M.RECOVER.arctic} di atas Arktik dan ${M.RECOVER.antarctic} di atas Antarktika (WMO/UNEP, 2022).</p>
      <p><b>Keberhasilan lain.</b> Penyaring gas pada pembangkit listrik dan batas emisi belerang mengurangi hujan asam di Amerika Utara dan Eropa. Menghilangkan timbal dari bensin menurunkan timbal dalam darah anak-anak. Reboisasi, mesin yang lebih bersih, dan daur ulang juga mengurangi dampak.</p>
      <p><b>Sistem saling terhubung</b>. Perubahan pada satu sistem merambat ke sistem lain: CFC (buatan manusia) menipiskan ozon di atmosfer, membiarkan lebih banyak ultraviolet mencapai makhluk hidup di biosfer. Karbon dioksida dari pembakaran bahan bakar fosil menghangatkan atmosfer, mengasamkan hidrosfer, dan menggeser tempat tumbuhan dan hewan dapat hidup. Model dan pengukuran keterkaitan ini menunjukkan solusi mana yang akan berhasil.</p>`,
    cam: { target: [ST.ozone - 0.6, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'hole', look: {}, scene: 'ozone',
    fig: "Lubang ozon membuka dan menutup",
  },
];

export const PLATES = {
  // 8.1
  ground: { text: "Lanskap yang dibelah: pegunungan, lembah sungai, dan pantai.", facts: () => [] },
  soil: { text: "Tanah dataran banjir, diperbarui oleh setiap banjir: lahan subur untuk pertanian.", facts: () => [] },
  aquifer: { text: "Akuifer: batuan berpori yang pori-porinya menampung air tanah.", facts: () => [] },
  seam: { text: "Batu bara: sisa tumbuhan rawa, terkubur dan tertekan selama jutaan tahun. Tak terbarukan.", facts: () => [] },
  ore: { text: "Bijih logam, terkonsentrasi oleh fluida panas di sekitar magma lama. Tak terbarukan.", facts: () => [] },
  ocean: { text: "Pantai: perikanan, pelabuhan, dan perdagangan, serta badai dan naiknya laut.", facts: () => [] },
  town: { text: "Sebuah kota tempat sumber daya bertemu: air tawar, tanah subur, jalur ke laut.", facts: () => [] },
  river: { text: "Sungai: air, transportasi, tenaga, dan banjir yang menyuburkan, serta bahaya banjir.", facts: () => [] },
  well: { text: "Sumur yang menarik air tanah. Memompa lebih cepat daripada diisi ulang hujan menurunkan muka air tanah.", facts: () => [] },
  // 8.2
  seismo: { text: "Seismometer yang sama merekam gempa magnitudo 6, 7, dan 8: setiap langkah berayun 10 kali lebih lebar.", facts: s => [['magnitude', `${M.magAt(s.c)}`]] },
  ...Object.fromEntries([6, 7, 8].map(m => [`m${m}`, { text: `Energi yang dilepaskan gempa magnitudo ${m}, digambar sebagai volume.`, facts: () => [["dibanding magnitudo 6", `${k(M.energyRatio(6, m))}×`]] }])),
  // 8.3
  ...Object.fromEntries(M.LIFE.map(l => [l.key, { text: `${l.name}: emisi gas rumah kaca daur hidup, dari membangun pembangkit dan mendapatkan bahan bakar hingga menjalankan dan membongkarnya.`, facts: () => [["g CO₂e per kWh", `${l.g}`], ["rumah hipotetis", `${F(M.homeTonnes(l.g), 2)} t/yr`]] }])),
  axis3: { text: "Median emisi daur hidup (IPCC AR5 WG3, Annex III).", facts: () => [] },
  // 8.4
  capacity: { text: "Ikan terbanyak yang dapat didukung laut (angka rekaan).", facts: () => [['capacity', `${M.FISH.K} ribu ton`]] },
  gentle: { text: "Menangkap kurang dari yang dapat digantikan stok: stok stabil.", facts: s => [['catch', `${M.FISH.low} per tahun`], ['stock', `${k(M.at(M.LOW, M.fishY(s.c)))}`]] },
  hard: { text: "Menangkap lebih dari yang dapat digantikan stok: stok runtuh.", facts: s => [['catch', `${M.FISH.high} per tahun`], ['stock', `${k(M.at(M.HIGH, M.fishY(s.c)))}`], ["habis pada tahun", `${M.collapseYear}`]] },
  // 8.5
  chlorine: { text: "Klorin dari CFC di stratosfer (bentuk skematis): naik hingga akhir 1990-an dan perlahan turun.", facts: () => [['peak', "akhir 1990-an"]] },
  protocol: { text: "Protokol Montreal, ditandatangani pada 1987, menghentikan CFC di seluruh dunia secara bertahap.", facts: () => [['signed', `${M.MONTREAL}`]] },
  ozone: { text: "Ozon di stratosfer di atas Antarktika, yang menyerap sinar ultraviolet berbahaya.", facts: () => [] },
  hole: { text: "Lubang ozon yang terbuka setiap musim semi Antarktika (ukuran skematis).", facts: () => [["kembali ke kadar 1980", `about ${M.RECOVER.antarctic}`]] },
};
