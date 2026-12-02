// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const nm = m => f(m * 1e9, 0);

export const PAGES = [
  {
    kicker: "Bab 1", title: "Mengamati sel", sub: "mikroskop, resolusi, dan fraksinasi",
    body: `
      <p class="lede">Hampir semua yang dilakukan sel terjadi pada skala yang terlalu kecil untuk dilihat. Biologi sel, pertama-tama, adalah sejarah alat-alat yang memungkinkan manusia melihat.</p>
      <p>Robert Hooke menamai “sel-sel” gabus pada 1665. Antonie van Leeuwenhoek melihat bakteri hidup beberapa tahun kemudian dengan satu lensa. Pada 1839 Matthias Schleiden dan Theodor Schwann menyimpulkan bahwa semua tumbuhan dan hewan tersusun dari sel, dan pada 1855 Rudolf Virchow menambahkan bahwa setiap sel berasal dari sel lain.</p>
      <p>Bab ini tentang cara sel dilihat dan dibongkar: seberapa besar benda-benda di dalam sel, mengapa mikroskop cahaya tidak dapat menampilkan sesuatu yang jauh lebih kecil dari seperlima mikrometer, bagaimana penanda berpendar menerangi satu jenis protein, bagaimana elektron mengalahkan batas itu, dan bagaimana sentrifus memilah bagian sel yang pecah menurut ukurannya.</p>`,
    cam: { target: [ST.scale, 0.3, 0], az: -8, el: 8, dist: 31 }, lit: 'things', look: {}, scene: 'scale',
    fig: "Dari membran hingga sel telur",
  },
  {
    kicker: '1.1', title: "Skala sel", sub: "nanometer hingga mikrometer",
    body: `
      <p class="lede">Sel dan isinya mencakup lima pangkat sepuluh. Penggaris yang memberi setiap pangkat sepuluh lebar yang sama, yaitu <b>skala logaritmik</b>, adalah satu-satunya cara untuk menempatkan semuanya berdampingan.</p>
      <table class="data">
        <tr><th>benda</th><th>ukuran khas</th><th></th></tr>
        ${M.THINGS.map(t => `<tr><td>${t.name}</td><td>${M.fmtSize(t.size)}</td><td>${t.note}</td></tr>`).join('')}
      </table>
      <p>Satuannya: 1 milimeter (mm) = 1,000 mikrometer (µm), dan 1 µm = 1,000 nanometer (nm). Sekitar ${big(M.RBC_PER_MM)} sel darah merah yang dijejerkan ujung ke ujung membentang satu milimeter.</p>
      <p>Setiap alat punya detail terkecil yang dapat dipisahkannya, yaitu <b>resolusinya</b>. Batang di bawah penggaris menunjukkannya: mata telanjang sekitar ${M.fmtSize(M.LIMITS[0][1])}, mikroskop cahaya sekitar ${M.fmtSize(M.LIMITS[1][1])}, mikroskop elektron sekitar ${M.fmtSize(M.LIMITS[2][1])} pada irisan biologis. Jadi mikroskop cahaya menampilkan sel, inti, dan organel yang lebih besar, sedangkan ribosom, membran, dan virus membutuhkan elektron.</p>
      <p>Kebanyakan sel kecil karena suatu alasan: semua yang diambil atau dibuang sel melintasi permukaannya, dan volumenya tumbuh lebih cepat daripada permukaannya. Bakteri panjangnya beberapa mikrometer; kebanyakan sel hewan lebarnya 10 sampai 30 µm.</p>`,
    cam: { target: [ST.scale, 0.3, 0], az: 0, el: 3, dist: 29 }, lit: 'things', look: {}, scene: 'scale',
    fig: "Penggaris logaritmik untuk sel",
  },
  {
    kicker: '1.2', title: "Batas mikroskop cahaya", sub: "difraksi dan resolusi",
    body: `
      <p class="lede">Lensa tidak dapat memfokuskan cahaya menjadi satu titik. Cahaya yang melewati bukaan bundar lensa menyebar karena difraksi, sehingga setiap titik pada spesimen terbentuk bayangannya sebagai cakram terang kecil dengan cincin samar di sekelilingnya, yaitu <b>pola Airy</b>.</p>
      <p>Dua titik hanya dapat dibedakan selama cakramnya tidak terlalu tumpang tindih. Aturan yang lazim, yaitu <b>kriteria Rayleigh</b>, menetapkan batasnya ketika pusat satu cakram jatuh pada cincin gelap pertama cakram yang lain:</p>
      <div class="eq">${tex(String.raw`d = \frac{0.61\,\lambda}{\mathrm{NA}}, \qquad \mathrm{NA} = n \sin\theta`)}</div>
      <p>dengan λ panjang gelombang dan NA <b>apertur numerik</b> lensa: indeks bias <i>n</i> antara lensa dan spesimen dikalikan sinus setengah sudut θ dari kerucut cahaya yang dikumpulkan lensa. Objektif imersi minyak yang bagus (minyak, <i>n</i> = ${M.RES.oil}) mencapai NA = ${M.RES.NA}. Untuk cahaya hijau ${nm(M.RES.lambda)} nm:</p>
      <div class="eq">${tex(String.raw`d = \frac{0.61 \times ${nm(M.RES.lambda)}\ \text{nm}}{${M.RES.NA}} \approx ${nm(M.D_LIMIT)}\ \text{nm}`)}</div>
      <p>Lensa kering (udara, NA ${0.95}) memberi ${nm(M.D_DRY)} nm. Pada gambar, kedua titik bergeser saling mendekat: pada jarak Rayleigh, bayangan jumlahnya (merah) masih melandai ${f(M.DIP_RAYLEIGH * 100, 0)}% di antara kedua puncaknya; lebih dekat lagi, lembah itu hilang dan kedua titik terbaca sebagai satu.</p>
      <p>Perbesaran tidak dapat memperbaikinya. Bayangan buram yang diperbesar hanya menjadi buram yang lebih besar: “perbesaran kosong.” Hanya panjang gelombang yang lebih pendek atau apertur yang lebih besar yang memperkecil <i>d</i>. Metode resolusi super (STED, PALM, STORM, yang dianugerahi Hadiah Nobel Kimia 2014) mengakali batas itu dengan menyalakan dan mematikan molekul berpendar sehingga tetangga tidak pernah bersinar bersamaan.</p>`,
    cam: { target: [ST.res, 0, 0], az: 0, el: 3, dist: 27 }, lit: 'airySum', look: {}, scene: 'res',
    fig: "Dua titik, terpisah dan tidak",
  },
  {
    kicker: '1.3', title: "Fluoresensi", sub: "menerangi satu jenis molekul",
    body: `
      <p class="lede">Molekul berpendar menyerap cahaya satu warna dan, beberapa nanodetik kemudian, memancarkan cahaya dengan panjang gelombang lebih panjang. Hanya melihat warna yang dipancarkan menunjukkan letak molekul itu, di atas latar yang gelap.</p>
      <p>Protein berpendar hijau (GFP), dari ubur-ubur <i>Aequorea victoria</i>, menjadikan hal ini rutin. Gennya dapat digabungkan dengan gen protein apa pun, sehingga sel hidup membuat salinan bertandanya sendiri. Bentuk yang umum, EGFP, menyerap paling baik pada ${M.FLUOR.ex} nm (biru) dan memancarkan paling baik pada ${M.FLUOR.em} nm (hijau). Osamu Shimomura, Martin Chalfie, dan Roger Tsien bersama-sama menerima Hadiah Nobel Kimia 2008 untuk penemuan ini.</p>
      <p>Foton yang dipancarkan berenergi lebih kecil daripada yang diserap, karena sebagian hilang ketika molekul berelaksasi di antaranya. Dengan <i>E</i> = <i>hc</i>/λ dan <i>hc</i> = ${M.HC} eV·nm:</p>
      <div class="eq">${tex(String.raw`E_{${M.FLUOR.ex}} = \frac{${M.HC}}{${M.FLUOR.ex}} = ${f(M.eV(M.FLUOR.ex))}\ \text{eV}, \qquad E_{${M.FLUOR.em}} = ${f(M.eV(M.FLUOR.em))}\ \text{eV}`)}</div>
      <p>Selisih ${M.STOKES} nm antara kedua puncak adalah <b>pergeseran Stokes</b>. Inilah yang memungkinkan mikroskop memisahkan keduanya: kubus filter meneruskan ${M.FILTER.ex.join('–')} nm ke spesimen dan hanya ${M.FILTER.em.join('–')} nm kembali ke mata atau kamera, melalui cermin yang memantulkan di bawah ${M.FILTER.mirror} nm dan meneruskan di atasnya.</p>
      <p>Mikroskop <b>konfokal</b> menambahkan lubang jarum yang menghalangi cahaya dari atas dan bawah bidang fokus, sehingga dapat membuat irisan optik menembus sel yang tebal dan menumpuknya dalam 3-D. Antibodi yang membawa zat warna berpendar (imunofluoresensi) melabeli protein pada sel yang difiksasi dengan cara yang sama.</p>`,
    cam: { target: [ST.fluor, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'emit', look: {}, scene: 'fluor',
    fig: "Spektrum GFP dan kubus filter",
  },
  {
    kicker: '1.4', title: "Mikroskop elektron", sub: "panjang gelombang yang lebih pendek",
    body: `
      <p class="lede">Elektron berperilaku sebagai gelombang, dengan panjang gelombang de Broglie λ = <i>h</i>/<i>p</i>. Ketika dipercepat melalui tegangan besar, panjang gelombangnya ribuan kali lebih pendek daripada cahaya.</p>
      <p>Elektron yang dipercepat melalui tegangan <i>V</i> memiliki momentum dari energi kinetiknya <i>eV</i>; pada 100 kV lajunya sekitar setengah kecepatan cahaya, sehingga suku relativistik kecil disertakan:</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{\sqrt{2 m_e e V\left(1 + \frac{eV}{2 m_e c^2}\right)}} = ${f(M.L100 * 1e12)}\ \text{pm at } ${M.EM.kV}\ \text{kV}`)}</div>
      <p>(Tanpa koreksi, ${f(M.L100C * 1e12)} pm.) Itu sekitar ${big(M.RATIO / 1000)},000 kali lebih pendek daripada cahaya ${nm(M.RES.lambda)} nm. Lensa elektron adalah kumparan yang medan magnetnya membelokkan berkas, dan lensa ini jauh kurang sempurna daripada kaca, sehingga aperturnya kecil sekali. Mikroskop elektron transmisi yang nyata beresolusi sekitar ${f(M.EM_RES * 1e9, 1)} nm pada irisan biologis: seribu kali lebih baik daripada cahaya, bukan seratus ribu kali.</p>
      <table class="data">
        <tr><th>metode</th><th>yang ditunjukkan</th></tr>
        <tr><td>EM transmisi (TEM)</td><td>elektron menembus irisan tipis setebal 50–100 nm yang diwarnai logam berat (osmium, uranium, timbal)</td></tr>
        <tr><td>EM pindai (SEM)</td><td>elektron yang terhambur dari permukaan berlapis logam: permukaan yang tampak 3-D</td></tr>
        <tr><td>kriomikroskop elektron (cryo-EM)</td><td>molekul tanpa pewarna yang dibekukan dalam es tipis; ribuan gambar dirata-ratakan menjadi peta 3-D (Hadiah Nobel 2017)</td></tr>
      </table>
      <p>Kolomnya dijaga dalam keadaan hampa, karena udara akan menghamburkan berkas, sehingga spesimen harus difiksasi atau dibekukan: mikroskop elektron tidak dapat melihat sel hidup. Peta cryo-EM terbaik kini mencapai sekitar ${f(M.CRYO_RES * 1e10, 1)} Å, cukup untuk menempatkan atom tunggal.</p>`,
    cam: { target: [ST.em, 0, 0], az: -14, el: 6, dist: 24 }, lit: 'beam', look: {}, scene: 'em',
    fig: "Mikroskop elektron transmisi",
  },
  {
    kicker: '1.5', title: "Membongkar sel", sub: "sentrifugasi diferensial",
    body: `
      <p class="lede">Untuk mengetahui apa yang dilakukan sebuah organel, murnikan organel itu. Sel dipecahkan (dihomogenkan) dalam larutan gula berpenyangga, dan sentrifus memilah potongannya menurut seberapa cepat tenggelam.</p>
      <p>Rotor yang berputar mendorong isi tabung ke luar seolah-olah gravitasi ribuan kali lebih kuat. <b>Gaya sentrifugal relatif</b> adalah ω²<i>r</i>/<i>g</i>. Dengan <i>r</i> dalam sentimeter dan kecepatan dalam putaran per menit:</p>
      <div class="eq">${tex(String.raw`\text{RCF} = 1.118 \times 10^{-5}\; r\,(\text{rpm})^2 = 1.118\times10^{-5} \times ${M.SPIN.r} \times ${big(M.SPIN.rpm)}^2 = ${big(M.RCF)} \times g`)}</div>
      <p>Partikel besar yang padat mencapai dasar lebih dulu. <b>Sentrifugasi diferensial</b> memutar homogenat, menuang cairan di atas endapan (supernatan), dan memutarnya lagi lebih keras dan lebih lama:</p>
      <table class="data">
        <tr><th>putaran</th><th>waktu</th><th>endapan</th></tr>
        ${M.STEPS.map(s => `<tr><td>${big(s.g)} × <i>g</i></td><td>${s.time}</td><td>${s.pellet}</td></tr>`).join('')}
      </table>
      <p>Setiap endapan diperkaya, bukan murni. Langkah lanjutan, <b>sentrifugasi gradien rapatan</b>, melapiskan sampel pada gradien sukrosa dan memutarnya sampai setiap partikel mengendap di tempat larutan sama rapatnya dengan dirinya. Albert Claude, Christian de Duve, dan George Palade bersama-sama menerima Hadiah Nobel 1974 karena memfraksinasi sel dengan cara ini dan dengan mikroskop elektron; de Duve menemukan lisosom dan peroksisom, Palade jalur protein yang disekresikan.</p>
      <p>Laju partikel tenggelam, dibagi percepatan, adalah <b>koefisien sedimentasi</b>nya dalam svedberg (S, 10<sup>−13</sup> s): ribosom eukariota adalah 80S, subunitnya 60S dan 40S. Nilai S tidak dapat dijumlahkan, karena tenggelamnya bergantung pada bentuk dan juga massa.</p>`,
    cam: { target: [ST.spin, 0, 0], az: 0, el: 3, dist: 29 }, lit: 'tubes', look: {}, scene: 'spin',
    fig: "Empat putaran, empat endapan",
  },
];

export const PLATES = {
  ruler: { text: "Skala logaritmik: setiap langkah berlabel adalah sepuluh kali langkah sebelumnya, sehingga satu nanometer dan satu milimeter muat pada satu penggaris.", facts: () => [["ujung kiri", "1 nm"], ["ujung kanan", "1 mm "], ['span', "sejuta kali"]] },
  things: { text: "Setiap benda berada pada ukuran khasnya; panah mengunjunginya berurutan, dari yang terkecil.", facts: s => { const t = M.THINGS[M.thingAt(s.c)]; return [["terlihat", t.name.replace(/<[^>]+>/g, '')], ['size', M.fmtSize(t.size)], ['note', t.note]]; } },
  limits: { text: "Setiap batang membentang dari detail terkecil yang dipisahkan sebuah alat hingga satu milimeter: apa yang dapat ditampilkannya.", facts: () => M.LIMITS.map(([n, m]) => [n, M.fmtSize(m)]) },
  airyA: { text: "Setiap titik terbentuk bayangannya sebagai pola Airy: cakram pusat dan cincin samar. Cincin gelap pertamanya berjarak satu jarak Rayleigh.", facts: s => [['separation', `${f(M.sepAt(s.c))} jarak Rayleigh`], ["Jarak Rayleigh", `${nm(M.D_LIMIT)} nm (λ ${nm(M.RES.lambda)} nm, NA ${M.RES.NA})`]] },
  airySum: { text: "Kedua bayangan dijumlahkan. Selama ada lembah di antara dua puncak, titik-titiknya terpisah; lebih dekat daripada jarak Rayleigh, lembah itu terisi.", facts: s => [['dip', `${f(M.dip(M.sepAt(s.c)) * 100, 0)}%`], ["lembah pada batas", `${f(M.DIP_RAYLEIGH * 100, 0)}%`]] },
  excite: { text: "Seberapa kuat EGFP menyerap setiap panjang gelombang, memuncak pada biru.", facts: () => [['peak', `${M.FLUOR.ex} nm`], ["energi foton", `${f(M.eV(M.FLUOR.ex))} eV`]] },
  emit: { text: "Cahaya yang dikembalikan EGFP, pada panjang gelombang lebih panjang dan energi lebih rendah.", facts: () => [['peak', `${M.FLUOR.em} nm`], ["energi foton", `${f(M.eV(M.FLUOR.em))} eV`], ["Pergeseran Stokes", `${M.STOKES} nm`]] },
  filters: { text: "Filter eksitasi membiarkan pita biru mencapai sel; filter emisi hanya membiarkan pita hijau mencapai kamera.", facts: () => [['in', `${M.FILTER.ex.join('–')} nm`], ['out', `${M.FILTER.em.join('–')} nm`]] },
  gfp: { text: "GFP: kaleng dari sebelas untai β dengan kromofor pemancar cahaya di dalamnya, yang terbentuk dari tiga asam aminonya sendiri.", facts: () => [['from', "Aequorea victoria"], ['size', "238 asam amino"]] },
  gun: { text: "Katode yang dipanaskan atau berpancar-medan melepaskan elektron; anode mempercepatnya melalui 100 kV.", facts: () => [['wavelength', `${f(M.L100 * 1e12)} pm`], ["dibanding cahaya hijau", `${big(M.RATIO)} × lebih pendek`]] },
  lenses: { text: "Kumparan yang medan magnetnya memfokuskan berkas: kondensor ke spesimen, objektif dan proyektor menjadi bayangan yang diperbesar.", facts: () => [['resolution', `≈ ${f(M.EM_RES * 1e9, 1)} nm pada irisan`]] },
  specimen: { text: "Irisan yang difiksasi dan ditanam, cukup tipis untuk dilewati elektron, diwarnai logam berat yang menghamburkannya.", facts: () => [['thickness', "50–100 nm"], ['stains', "osmium, uranium, timbal"]] },
  screen: { text: "Di tempat elektron terhambur menghilang, gambar gelap: negatif dari pewarna.", facts: () => [['detector', "layar berpendar atau kamera"]] },
  beam: { text: "Elektron yang melaju, difokuskan oleh setiap lensa; kolom berada dalam keadaan hampa agar udara tidak menghamburkannya.", facts: () => [['voltage', `${M.EM.kV} kV`], ['speed', "sekitar setengah kecepatan cahaya"]] },
  rotor: { text: "Rotor mengayunkan tabung ke luar; isinya merasakan ω²r/g kali gravitasi, dan endapan memadat di ujung luar.", facts: () => [['radius', `${M.SPIN.r} cm`], ['speed', `${big(M.SPIN.rpm)} rpm`], ['RCF', `${big(M.RCF)} × g`]] },
  tubes: { text: "Supernatan setiap putaran dilanjutkan ke putaran yang lebih keras dan lebih lama; setiap endapan berisi partikel yang lebih kecil daripada sebelumnya.", facts: s => { const st = M.STEPS[M.stepAt(s.c)]; return [['spin', `${big(st.g)} × g, ${st.time}`], ['pellet', st.pellet]]; } },
};
