// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 20,000
const pct = x => `${Math.round(x * 100)}%`;
const E = M.levelEnergy, L = M.LOGI, X = M.EXPO, B = M.BOTTLE, Q = M.QUADS;
// the sum of squared shares, grouped: 4(5/20)^2, (17/20)^2 + 3(1/20)^2
const share = ns => { const N = ns.reduce((a, b) => a + b, 0), c = new Map(); ns.forEach(n => c.set(n, (c.get(n) || 0) + 1)); const t = [...c].map(([n, m]) => `${m > 1 ? m : ''}(${n}/${N})^2`); return t.length > 1 ? `\\left[${t.join(' + ')}\\right]` : t[0]; };

export const PAGES = [
  {
    kicker: "Bab 8", title: "Ekologi", sub: "energi dan populasi dalam komunitas",
    body: `
      <p class="lede">Ekologi mempelajari bagaimana organisme berinteraksi satu sama lain dan dengan lingkungannya, serta bagaimana energi dan materi berpindah di antara mereka.</p>
      <p>Piramida pada gambar adalah model ekosistem. Produsen menangkap ${k(E(0))} kkal energi per meter persegi setiap tahun. Hanya sekitar sepersepuluhnya yang sampai ke herbivora yang memakannya, sepersepuluh dari itu sampai ke karnivora, dan seterusnya. Sisanya meninggalkan setiap tingkat sebagai kalor (merah).</p>
      <p>Bab ini menaiki tingkat-tingkat organisasi. <b>Individu</b> menanggapi lingkungannya dan menyeimbangkan anggaran energi. <b>Populasi</b>, yaitu individu-individu satu spesies di satu area, tumbuh sampai sumber daya menipis. <b>Komunitas</b>, yaitu semua populasi di suatu area, dibentuk oleh cara spesies saling memakan, bersaing, dan saling membantu. <b>Ekosistem</b> menambahkan bagian tak hidup: air, tanah, udara, cahaya.</p>
      <p>Halaman-halaman terakhir menanyakan apa yang menjaga ekosistem tetap stabil, dan apa yang terjadi saat ekosistem terganggu.</p>`,
    cam: { target: [ST.pyr + 1.6, 0.2, 0], az: 26, el: 16, dist: 36 }, lit: 'heat', look: {}, scene: 'pyr',
    fig: "Energi melalui ekosistem",
  },
  {
    kicker: '8.1', title: "Respons terhadap lingkungan", sub: "perilaku dan fisiologi yang menjawab suatu sinyal",
    body: `
      <p class="lede">Organisme mendeteksi perubahan di lingkungannya dan menanggapinya, melalui perilaku atau fisiologi, dengan cara yang cenderung menjaga mereka tetap hidup dan bereproduksi.</p>
      <p>Tumbuhan juga menanggapi. Pada <b>fototropisme</b>, tunas tumbuh menuju cahaya; pada <b>fotoperiodisme</b>, tumbuhan berbunga ketika malam mencapai panjang tertentu. Pada hewan, <b>taksis</b> adalah gerak yang terarah menuju atau menjauhi suatu rangsangan, seperti ngengat yang terbang ke lampu. <b>Kinesis</b> hanya mengubah kecepatan atau laju berbelok dari gerak yang tidak terarah. Aktif pada malam hari (<b>nokturnal</b>) atau siang hari (<b>diurnal</b>) dan respons lawan-atau-lari juga merupakan tanggapan.</p>
      <p><b>Gambar.</b> Kutu buku (pill bug) dalam ruang pilihan berjalan cepat dan cukup lurus di kertas kering, dan lambat serta sering berbelok di kertas lembap. Tidak satu pun yang menuju kelembapan. Masing-masing hanya berlama-lama di sana, sekitar ${pct(M.MOIST_FRACTION)} dari waktunya dalam model ini, sehingga sisi lembap menjadi penuh. Itu adalah kinesis.</p>
      <p><b>Menguji hasil.</b> Setelah 10 menit, satu kelas menghitung ${M.COUNT.moist} dari ${M.COUNT.moist + M.COUNT.dry} kutu di sisi lembap. Hipotesis nol, tidak ada preferensi, memprediksi ${M.EXPECTED} dan ${M.EXPECTED}:</p>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(o-e)^2}{e} = \frac{(${M.COUNT.moist}-${M.EXPECTED})^2}{${M.EXPECTED}} + \frac{(${M.COUNT.dry}-${M.EXPECTED})^2}{${M.EXPECTED}} = ${F(M.CHI2, 1)}`)}</div>
      <p>Dengan dua kategori, derajat kebebasannya 1, dan nilai kritis pada <i>p</i> = 0.05 adalah ${M.CRIT.df1}. Karena ${F(M.CHI2, 1)} > ${M.CRIT.df1}, tolak hipotesis nol: kutu-kutu itu tidak tersebar secara acak.</p>
      <p><b>Komunikasi.</b> Hewan bertukar informasi melalui sinyal visual, suara, sentuhan, listrik, dan kimia (<b>feromon</b> adalah sinyal kimia). Tarian goyang lebah madu memberi tahu teman sarang di mana makanan berada; seruan alarm memperingatkan adanya pemangsa. Sinyal mengubah perilaku penerimanya.</p>
      <p><b>Perilaku dan kebugaran.</b> Seleksi alam menguntungkan perilaku bawaan dan hasil belajar yang meningkatkan kelangsungan hidup dan keberhasilan reproduksi. Perilaku kooperatif, seperti meerkat yang bergiliran berjaga, membantu populasi bertahan.</p>
    `,
    cam: { target: [ST.bugs, 0, 0.2], az: 8, el: 46, dist: 17 }, lit: 'bugs', look: {}, scene: 'bugs',
    fig: "Kutu kayu dalam ruang pilihan",
  },
  {
    kicker: '8.2', title: "Anggaran energi", sub: "endoterm, ektoterm, dan ukuran tubuh",
    body: `
      <p class="lede">Setiap organisme membutuhkan energi untuk menjaga selnya tetap teratur, untuk tumbuh, dan untuk berkembang biak. Dalam jangka waktu tertentu, energi yang diperolehnya harus menutupi energi yang dikeluarkannya.</p>
      <p><b>Endoterm</b> (burung dan mamalia) menjaga suhu tubuh tetap dengan kalor dari metabolismenya sendiri. <b>Ektoterm</b> (kebanyakan ikan, amfibi, reptil, dan invertebrata) tidak memiliki pemanasan internal yang efisien dan mengambil kalor dari lingkungannya, seperti kadal yang berjemur di atas batu. Pada massa tubuh yang sama, ektoterm membutuhkan jauh lebih sedikit makanan, tetapi ia lamban saat dingin.</p>
      <p><b>Ukuran tubuh.</b> Laju metabolisme per satuan massa tubuh menurun seiring bertambahnya massa: hewan kecil memiliki permukaan yang lebih luas untuk setiap gram tubuhnya, kehilangan kalor lebih cepat, dan harus membakar bahan bakar lebih cepat untuk menggantinya. Kurva ini adalah kecocokan empiris untuk mamalia, ${M.KLEIBER.a}<i>M</i><sup>${M.KLEIBER.b}</sup> watt untuk seluruh tubuh, sehingga ${M.KLEIBER.a}<i>M</i><sup>−0.25</sup> watt per kilogram:</p>
      <table class="data">
        <tr><th>hewan</th><th>massa</th><th>seluruh tubuh</th><th>per kg</th></tr>
        ${M.ANIMALS.map(([n, m]) => `<tr><td>${n}</td><td>${k(m)} kg</td><td>${+M.bmr(m).toPrecision(2)} W</td><td>${F(M.perKg(m), 2)} W/kg</td></tr>`).join('')}
      </table>
      <p>Seekor gajah memakai energi total yang jauh lebih besar daripada seekor tikus, tetapi setiap kilogram tikus memakai ${Math.round(M.perKg(0.02) / M.perKg(4000))} kali lebih banyak daripada satu kilogram gajah. Panah merah pada gambar menunjukkan kalor dari setiap kilogram.</p>
      <p><b>Keuntungan atau kerugian bersih.</b> Organisme yang memperoleh energi lebih banyak daripada yang dipakainya menyimpan kelebihannya, sebagai lemak atau pati, lalu tumbuh. Yang memperoleh lebih sedikit membakar simpanannya dan kehilangan massa; jika terus berlanjut, ia mati. Reproduksi itu mahal, jadi banyak organisme hanya berkembang biak saat energi melimpah, pada musim tertentu.</p>`,
    cam: { target: [ST.meta + 0.2, 0, 0], az: -10, el: 6, dist: 36 }, lit: 'mheat', look: {}, scene: 'meta',
    fig: "Laju metabolisme per kilogram",
  },
  {
    kicker: '8.2', title: "Energi mengalir melalui tingkat trofik", sub: "sekitar sepersepuluh diteruskan, sisanya hilang sebagai kalor",
    body: `
      <p class="lede">Energi masuk ke sebagian besar ekosistem sebagai sinar matahari, berpindah dari organisme ke organisme sebagai makanan, dan keluar sebagai kalor. Energi mengalir satu arah; tidak berdaur.</p>
      <p><b>Autotrof</b> (produsen) menangkap energi dari dunia fisik: organisme fotosintetik dari cahaya, dan bakteri serta arkea <b>kemosintetik</b>, misalnya di ventilasi laut dalam, dari bahan kimia anorganik. <b>Heterotrof</b> (konsumen) memperoleh energi dengan memakan organisme lain. <b>Pengurai</b> seperti jamur dan bakteri menguraikan materi mati dan limbah.</p>
      <p>Setiap langkah makan adalah satu <b>tingkat trofik</b>. <b>Rantai makanan</b> mengikuti satu jalur makan; <b>jaring-jaring makanan</b> menunjukkan semuanya.</p>
      <table class="data">
        <tr><th>tingkat</th><th>energi tersimpan (kkal/m²/tahun)</th></tr>
        ${M.LEVELS.map((v, i) => `<tr><td>${v.name}</td><td>${k(E(i))}</td></tr>`).join('')}
      </table>
      <p>Hanya sekitar ${pct(M.EFF)} energi pada satu tingkat menjadi biomassa pada tingkat berikutnya. Sisanya dipakai dalam respirasi seluler dan hilang sebagai kalor, atau tidak dimakan, atau tidak dicerna dan diteruskan ke pengurai. Volume kubus pada gambar sesuai skala: masing-masing sepersepuluh dari kubus di bawahnya. Tingkat teratas mendapat ${E(3) / E(0) * 100}% dari yang disimpan produsen, itulah sebabnya rantai makanan jarang memiliki lebih dari empat atau lima tingkat.</p>
      <p><b>Produktivitas primer</b> adalah laju produsen menyimpan energi. Produktivitas primer <b>kotor</b> adalah semua yang ditangkap fotosintesis; produktivitas primer <b>bersih</b> adalah yang tersisa setelah respirasi produsen itu sendiri, NPP = GPP − R, dan itulah yang dapat dimakan konsumen.</p>
      <p><b>Contoh.</b> Dua botol air kolam mulai dengan ${F(B.initial, 1)} mg/L O<sub>2</sub> terlarut. Setelah sehari, botol yang disimpan di tempat terang menunjukkan ${F(B.light, 1)} mg/L dan yang disimpan di tempat gelap menunjukkan ${F(B.dark, 1)} mg/L. Di tempat gelap hanya ada respirasi: R = ${F(B.initial, 1)} − ${F(B.dark, 1)} = ${F(M.RESP, 1)}. Di tempat terang, produktivitas bersih adalah ${F(B.light, 1)} − ${F(B.initial, 1)} = ${F(M.NET_P, 1)}. Jadi GPP = ${F(M.NET_P, 1)} + ${F(M.RESP, 1)} = ${F(M.GROSS_P, 1)} mg O<sub>2</sub>/L per hari.</p>`,
    cam: { target: [ST.pyr + 1.4, 0.0, 0], az: 16, el: 12, dist: 33 }, lit: 'passed', look: {}, scene: 'pyr',
    fig: "Piramida energi",
  },
  {
    kicker: '8.2', title: "Siklus materi", sub: "karbon, nitrogen, fosfor, dan air",
    body: `
      <p class="lede">Energi mengalir melalui ekosistem dan hilang, tetapi atom-atomnya tetap tinggal. Karbon, nitrogen, fosfor, dan air berpindah berulang kali antara makhluk hidup dan cadangan tak hidup: <b>siklus biogeokimia</b>.</p>
      <p><b>Karbon</b> ada dalam setiap karbohidrat, lipid, protein, dan asam nukleat. Fotosintesis mengambil CO<sub>2</sub> dari udara menjadi gula (hitam, pada gambar); konsumen memperolehnya dengan makan. Respirasi seluler, oleh produsen, konsumen, dan pengurai, mengembalikannya sebagai CO<sub>2</sub>. Laut melarutkan CO<sub>2</sub> dan melepaskannya (biru). Pembakaran bahan bakar fosil mengembalikan, dalam hitungan dekade, karbon yang terkubur selama jutaan tahun (merah), sehingga CO<sub>2</sub> atmosfer meningkat.</p>
      <p><b>Nitrogen</b> ada dalam protein dan asam nukleat. Udara mengandung 78% N<sub>2</sub>, yang tidak dapat dipakai oleh kebanyakan organisme. <b>Fiksasi nitrogen</b> oleh bakteri, sebagian hidup di bintil akar polong-polongan, mengubah N<sub>2</sub> menjadi amonia (NH<sub>3</sub>, sebagai NH<sub>4</sub><sup>+</sup> dalam tanah). <b>Nitrifikasi</b> oleh bakteri lain mengubah amonium menjadi nitrat (NO<sub>3</sub><sup>−</sup>). Tumbuhan menyerap amonium dan nitrat; pengurai mengembalikan amonium dari materi mati (<b>amonifikasi</b>); <b>denitrifikasi</b> oleh bakteri mengembalikan N<sub>2</sub> ke udara.</p>
      <p><b>Fosfor</b> ada dalam asam nukleat, ATP, dan fosfolipid. Fosfor tidak memiliki fase gas yang penting: ia masuk ke ekosistem sebagai fosfat hasil pelapukan batuan, melewati jaring-jaring makanan, dan mengendap menjadi sedimen yang kembali menjadi batuan. Prosesnya lambat, sehingga sering membatasi pertumbuhan.</p>
      <p><b>Air</b> menguap dari laut dan danau serta bertranspirasi dari daun, mengembun dan jatuh sebagai presipitasi, lalu kembali sebagai limpasan dan air tanah.</p>
      <table class="data">
        <tr><th>siklus</th><th>cadangan utama</th><th>masuk ke makhluk hidup</th></tr>
        <tr><td>karbon</td><td>CO<sub>2</sub> atmosfer, laut, batuan</td><td>fotosintesis</td></tr>
        <tr><td>nitrogen</td><td>N<sub>2</sub> atmosfer</td><td>fiksasi, lalu penyerapan</td></tr>
        <tr><td>fosfor</td><td>batuan dan sedimen</td><td>penyerapan fosfat</td></tr>
        <tr><td>air</td><td>laut</td><td>penyerapan oleh akar</td></tr>
      </table>`,
    cam: { target: [ST.carbon + 0.3, -0.5, 0], az: 6, el: 14, dist: 32 }, lit: 'burn', look: {}, scene: 'carbon',
    fig: "Siklus karbon",
  },
  {
    kicker: '8.3', title: "Pertumbuhan populasi", sub: "sumber daya tak terbatas, pertumbuhan eksponensial",
    body: `
      <p class="lede">Populasi adalah individu-individu dari satu spesies yang hidup di satu area. Populasi bertambah karena kelahiran dan berkurang karena kematian (serta karena migrasi, yang diabaikan di sini).</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = B - D`)}</div>
      <p>dengan <i>N</i> adalah ukuran populasi, dan <i>B</i> serta <i>D</i> adalah kelahiran dan kematian per satuan waktu. Dengan makanan dan ruang tak terbatas serta tanpa penyakit, setiap individu menyumbang pada laju tertingginya bagi spesies itu, yaitu <b>laju pertumbuhan per kapita maksimum</b> <i>r</i><sub>max</sub>:</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = r_{\max} N`)}</div>
      <p>Laju pertumbuhan sebanding dengan ukuran populasi, sehingga makin banyak individu, makin cepat mereka bertambah: <b>pertumbuhan eksponensial</b>, kurva berbentuk J. Pada gambar, garis merah adalah kemiringan kurva, <i>dN</i>/<i>dt</i>. Kemiringannya makin curam seiring naiknya <i>N</i>.</p>
      <p><b>Gambar.</b> ${X.N0} individu dengan <i>r</i><sub>max</sub> = ${X.r} per tahun. Setelah ${X.tMax} tahun ada ${k(Math.round(M.expN(X.tMax)))}. Setiap titik di kanan mewakili sepuluh individu.</p>
      <p><b>Contoh.</b> Saat populasi ini mencapai ${M.EXPO_EX.N}:</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = ${M.EXPO_EX.r} \times ${M.EXPO_EX.N} = ${M.EXPO_EX.r * M.EXPO_EX.N}\ \text{individuals per year}`)}</div>
      <p>Pertumbuhan eksponensial terjadi saat sumber daya melimpah: bakteri dalam kaldu segar, spesies yang baru tiba di habitat kosong, populasi yang pulih setelah anjlok. Pertumbuhan ini tidak pernah bertahan lama.</p>
    `,
    cam: { target: [ST.expo + 0.3, -0.2, 0], az: -6, el: 4, dist: 37 }, lit: 'etan', look: {}, scene: 'expo',
    fig: "Pertumbuhan eksponensial",
  },
  {
    kicker: '8.4', title: "Kepadatan membatasi pertumbuhan", sub: "model logistik dan daya dukung",
    body: `
      <p class="lede">Saat populasi tumbuh, setiap individu mendapat makanan, ruang, dan tempat berlindung yang makin sedikit. Pertumbuhan melambat dan berhenti pada <b>daya dukung</b> <i>K</i>, populasi terbesar yang dapat ditopang habitat.</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = r_{\max} N \, \frac{K - N}{K}`)}</div>
      <p>Faktor (<i>K</i> − <i>N</i>)/<i>K</i> adalah bagian kapasitas yang belum terpakai. Di dekat <i>N</i> = 0 nilainya mendekati 1 dan pertumbuhan hampir eksponensial; pada <i>N</i> = <i>K</i> nilainya 0; di atas <i>K</i> nilainya negatif dan populasi menyusut. Kurvanya berbentuk S: <b>pertumbuhan logistik</b>.</p>
      <p><b>Gambar.</b> Awal yang sama seperti 8.3, ${L.N0} individu dengan <i>r</i><sub>max</sub> = ${L.r}, kini dengan <i>K</i> = ${L.K}. Kurva abu-abu adalah pertumbuhan eksponensial dengan <i>r</i><sub>max</sub> yang sama.</p>
      <table class="data">
        <tr><th><i>N</i></th>${M.LOGI_EX.map(([N]) => `<td>${N}</td>`).join('')}</tr>
        <tr><th><i>dN</i>/<i>dt</i> per tahun</th>${M.LOGI_EX.map(([, r]) => `<td>${+r.toFixed(1)}</td>`).join('')}</tr>
      </table>
      <p>Pertumbuhan tercepat terjadi pada <i>N</i> = <i>K</i>/2 = ${L.K / 2}: ${L.r} × ${L.K / 2} × ½ = ${M.MAX_RATE} per tahun.</p>
      <p><b>Faktor yang bergantung kepadatan</b> makin kuat saat populasi makin padat: persaingan memperebutkan makanan dan tempat bersarang, pemangsaan, penyakit dan parasit yang menyebar dari inang ke inang, serta penumpukan limbah. Faktor-faktor inilah yang menahan populasi di dekat <i>K</i>. <b>Faktor yang tidak bergantung kepadatan</b> menyerang tanpa memandang kepadatan: cuaca beku, kekeringan, kebakaran, banjir.</p>
    `,
    cam: { target: [ST.logi + 0.6, -0.2, 0], az: -6, el: 4, dist: 37 }, lit: 'lcurve', look: {}, scene: 'logi',
    fig: "Pertumbuhan logistik",
  },
  {
    kicker: '8.5', title: "Ekologi komunitas", sub: "bagaimana spesies saling memengaruhi",
    body: `
      <p class="lede">Komunitas adalah semua populasi yang hidup di satu area. Strukturnya terdiri dari spesies yang ada, jumlah masing-masing, dan cara mereka berinteraksi.</p>
      <table class="data">
        <tr><th>interaksi</th><th>spesies 1</th><th>spesies 2</th><th>contoh</th></tr>
        ${M.INTERACTIONS.map(([n, a, b, e]) => `<tr><td>${n}</td><td>${a}</td><td>${b}</td><td>${e}</td></tr>`).join('')}
      </table>
      <p>(+ diuntungkan, − dirugikan, 0 tidak terpengaruh.) Pada <b>mutualisme</b> keduanya untung; pada <b>komensalisme</b> satu untung dan yang lain tidak terpengaruh. Pemangsaan, herbivori, dan parasitisme semuanya menyuplai makanan bagi satu spesies dengan merugikan spesies lain.</p>
      <p><b>Kompetisi.</b> Dua spesies yang membutuhkan sumber daya terbatas yang persis sama tidak dapat hidup berdampingan lama: satu menyingkirkan yang lain (<b>eksklusi kompetitif</b>). Spesies yang tumpang tindih sering membagi sumber daya, misalnya mencari makan pada ketinggian atau waktu yang berbeda, sehingga dapat hidup berdampingan (<b>pembagian sumber daya</b>).</p>
      <p><b>Pemangsa dan mangsa.</b> Saat mangsa melimpah, pemangsa makan dengan baik dan jumlahnya naik. Pemangsa yang lebih banyak memakan lebih banyak mangsa, dan mangsa pun berkurang. Dengan makanan yang sedikit, pemangsa berkurang, dan mangsa pulih. Pada gambar, mangsa (hitam) memuncak pada tahun ${M.PP.period / 4}; pemangsa (merah) memuncak ${M.PP.period / 4} tahun kemudian, seperempat dari siklus ${M.PP.period} tahun, tertinggal di belakang.</p>
      <p>Interaksi membentuk komunitas lebih daripada satu spesies mana pun: pemangsa dapat menjaga pesaing unggul tetap terkendali sehingga lebih banyak spesies bertahan.</p>
    `,
    cam: { target: [ST.pp + 0.2, -0.2, 0], az: -6, el: 4, dist: 30 }, lit: 'pred', look: {}, scene: 'pp',
    fig: "Siklus pemangsa dan mangsa",
  },
  {
    kicker: '8.6', title: "Keanekaragaman hayati", sub: "mengapa banyak spesies membuat ekosistem lebih tangguh",
    body: `
      <p class="lede">Ekosistem dengan keanekaragaman hayati lebih tinggi umumnya lebih tahan banting: mereka lebih mampu bertahan dan pulih dari penyakit, kekeringan, atau perubahan lain dibandingkan ekosistem sederhana.</p>
      <p><b>Mengukur keanekaragaman.</b> Keanekaragaman bergantung pada jumlah spesies dan seberapa merata individu tersebar di antara spesies itu. <b>Indeks keanekaragaman Simpson</b> menggabungkan keduanya:</p>
      <div class="eq">${tex(String.raw`\text{SDI} = 1 - \sum \left(\frac{n}{N}\right)^2`)}</div>
      <p>dengan <i>n</i> adalah jumlah individu satu spesies dan <i>N</i> total semua spesies. Nilainya berkisar dari 0 (satu spesies) menuju 1 (banyak spesies dengan jumlah merata).</p>
      <p><b>Gambar.</b> Dua petak, masing-masing dengan 20 tanaman dari 4 spesies yang sama.</p>
      <div class="eq">${tex(String.raw`\text{A: } 1 - ${share(Q.even)} = ${F(M.SDI_EVEN)}`)}</div>
      <div class="eq">${tex(String.raw`\text{B: } 1 - ${share(Q.uneven)} = ${F(M.SDI_UNEVEN)}`)}</div>
      <p>Hama penyakit membunuh spesies merah. Petak A tetap memiliki ${pct(M.standing(Q.even, 1))} tanamannya; petak B, yang didominasi spesies itu, tetap memiliki ${pct(M.standing(Q.uneven, 1))}. Keanekaragaman genetik dalam satu populasi bekerja dengan cara yang sama: ladang tanaman yang identik secara genetik dapat musnah oleh satu penyakit.</p>
      <p><b>Spesies kunci.</b> Beberapa spesies berpengaruh jauh lebih besar daripada jumlahnya. Berang-berang laut memakan bulu babi, yang merumput pada rumput laut kelp; di tempat berang-berang diburu habis, bulu babi berkembang biak dan menggunduli hutan kelp, dan banyak spesies yang hidup di kelp ikut hilang. Ketika <b>spesies kunci</b> disingkirkan, ekosistem sering runtuh.</p>
      <p>Produsen, di dasar setiap jaring makanan, dan faktor abiotik seperti air, nutrien, dan suhu juga menentukan seberapa besar keanekaragaman yang dapat ditampung ekosistem.</p>
    `,
    cam: { target: [ST.div, 0.1, 0], az: 0, el: 34, dist: 26 }, lit: 'blight', look: {}, scene: 'div',
    fig: "Keanekaragaman dan penyakit hawar",
  },
  {
    kicker: '8.7', title: "Gangguan pada ekosistem", sub: "spesies invasif, perubahan akibat manusia, dan peristiwa alam",
    body: `
      <p class="lede">Ekosistem yang terbentuk selama waktu yang panjang dapat berubah cepat ketika sesuatu yang baru datang atau kondisi bergeser.</p>
      <p><b>Spesies invasif.</b> Spesies yang terbawa ke tempat baru mungkin menemukan sumber daya dan tidak ada pemangsa, parasit, atau pesaing yang mengendalikannya seperti di tempat asal. Spesies ini tumbuh secara eksponensial dan menguasai suatu relung. Kerang zebra, asli dari wilayah Laut Hitam dan Laut Kaspia, tiba di Danau-Danau Besar lewat air balas kapal pada tahun 1980-an. Mereka menyaring fitoplankton dari air, sehingga zooplankton dan kerang asli kekurangan makanan, dan mereka menempel pada cangkang kerang asli lalu mencekiknya.</p>
      <p><b>Gambar</b> menunjukkan model jaring danau: saat penyerbu merah bertambah, fitoplankton menyusut, kerang asli nyaris lenyap, dan kehilangan itu naik sepanjang jaring hingga ke ikan.</p>
      <p><b>Aktivitas manusia</b> mengubah lingkungan lebih cepat daripada kemampuan banyak populasi beradaptasi: habitat dihancurkan atau terpecah-pecah, penangkapan berlebih, polusi, dan perubahan iklim.</p>
      <p><b>Eutrofikasi.</b> Pupuk dan limbah menambahkan nitrogen dan fosfor ke danau dan pesisir. Alga bermekaran, lalu mati; dekomposer yang menguraikannya menghabiskan oksigen terlarut; ikan dan hewan lain mati lemas. Hasilnya adalah “zona mati” yang hipoksik.</p>
      <p><b>Biomagnifikasi.</b> Racun yang persisten seperti DDT atau metilmerkuri disimpan dalam lemak dan tidak dikeluarkan. Setiap konsumen memakan banyak mangsa dan menyimpan racun mereka, sehingga konsentrasinya naik pada setiap tingkat trofik dan paling tinggi pada pemangsa puncak. DDT menipiskan cangkang telur elang dan pelikan.</p>
      <p><b>Peristiwa alam</b> juga mengganggu: letusan gunung berapi, El Niño, banjir dan kebakaran, dan, dalam waktu geologis, benua yang bergerak serta tumbukan asteroid yang menyebabkan kepunahan massal. Setelah masing-masing peristiwa, garis keturunan yang bertahan berdiversifikasi mengisi relung yang kosong.</p>
    `,
    cam: { target: [ST.web + 0.5, -0.6, 0], az: -8, el: 6, dist: 27 }, lit: 'zebra', look: {}, scene: 'web',
    fig: "Spesies invasif dalam jaring makanan",
  },
];

const n0 = s => M.invasion(s.c);
const node = key => M.NODES.find(n => n.key === key);
const rel = (key, s) => pct(M.size(node(key), n0(s)));
export const PLATES = {
  chamber: { text: "Ruang pilihan: nampan dengan kertas saring lembap di satu sisi dan kering di sisi lain. Serangga dapat berpindah dengan bebas.", facts: () => [['bugs', `${M.CHAMBER.n}`]] },
  moist: { text: "Sisi lembap. Kutu kayu (isopoda) bernapas dengan insang yang harus tetap basah, sehingga tempat lembap membantu mereka bertahan hidup.", facts: s => [["bug di sini sekarang", `${M.onMoist(s.c)}`]] },
  bugs: { text: "Setiap serangga berjalan secara acak. Pada kertas lembap ia melambat dan lebih sering berbelok; pada kertas kering ia mempercepat langkah. Karena berlama-lama di tempat lembap, ia menghabiskan sebagian besar waktunya di sana: kinesis, bukan taksis.", facts: s => [["sisi lembap", `${M.onMoist(s.c)}`], ["sisi kering", `${M.CHAMBER.n - M.onMoist(s.c)}`], ["waktu di sisi lembap, tiap kutu", pct(M.MOIST_FRACTION)]] },
  mcurve: { text: "Laju metabolisme basal per kilogram pada mamalia, terhadap massa tubuh pada skala log. Mamalia kecil membakar bahan bakar jauh lebih cepat per kilogram.", facts: s => { const m = 10 ** M.metaLog(s.c); return [['mass', `${+m.toPrecision(2)} kg`], ["per kg", `${F(M.perKg(m))} W/kg`]]; } },
  body: { text: "Tubuh bertambah seiring massanya, dan total kalor yang dihasilkannya juga bertambah, tetapi lebih lambat daripada massanya.", facts: s => { const m = 10 ** M.metaLog(s.c); return [['mass', `${+m.toPrecision(2)} kg`], ["seluruh tubuh", `${+M.bmr(m).toPrecision(2)} W`]]; } },
  mheat: { text: "Kalor yang hilang dari setiap kilogram. Tubuh kecil memiliki permukaan lebih luas per kilogram, sehingga kehilangan kalor lebih cepat dan harus menghasilkannya lebih cepat.", facts: s => [["per kg", `${F(M.perKg(10 ** M.metaLog(s.c)))} W/kg`]] },
  ...Object.fromEntries(M.LEVELS.map((v, i) => [v.key, { text: `${v.name} (${v.eg}). ${i ? `Mereka menerima sekitar ${pct(M.EFF)} dari energi yang tersimpan pada tingkat di bawahnya.` : "Mereka menangkap energi cahaya dan menyimpannya dalam molekul organik."}`, facts: () => [["energi tersimpan", `${k(E(i))} kcal/m²/yr`], ["bagian dari produsen", `${+(E(i) / E(0) * 100).toPrecision(2)}%`]] }])),
  sun: { text: "Sinar matahari. Produsen hanya menangkap sebagian kecil cahaya yang mencapai mereka; bagian yang tertangkap itu adalah dasar piramida.", facts: () => [] },
  heat: { text: "Sekitar 90% energi setiap tingkat tidak sampai ke tingkat berikutnya: energi itu dipakai dalam respirasi dan hilang sebagai kalor, atau berakhir pada materi yang tidak termakan atau tidak tercerna untuk dekomposer.", facts: () => [["hilang per tahap", pct(1 - M.EFF)]] },
  passed: { text: "Sekitar 10% energi setiap tingkat menjadi biomassa pada tingkat di atasnya.", facts: () => [["diteruskan per tahap", pct(M.EFF)]] },
  atm: { text: "Karbon dioksida di udara. Fotosintesis mengambilnya; respirasi dan pembakaran mengembalikannya.", facts: () => [] },
  soil: { text: "Daun mati, kayu, bangkai, dan limbah. Dekomposer melepaskan karbonnya kembali ke udara sebagai CO₂ lewat respirasi.", facts: () => [] },
  ocean: { text: "Laut melarutkan CO₂ dari udara dan melepaskannya kembali; laut menyimpan karbon jauh lebih banyak daripada atmosfer.", facts: () => [] },
  fossil: { text: "Batu bara, minyak, dan gas: sisa organisme yang terkubur selama jutaan tahun. Membakarnya menambah CO₂ di udara lebih cepat daripada yang dapat dikeluarkan oleh siklus.", facts: () => [] },
  plants: { text: "Produsen mengikat CO₂ menjadi gula melalui fotosintesis dan melepaskan sebagian lagi lewat respirasi seluler mereka sendiri.", facts: () => [] },
  animals: { text: "Konsumen mengambil karbon dari makanannya, melepaskan sebagian sebagai CO₂ lewat respirasi, dan meninggalkan sisanya dalam kotoran dan, akhirnya, tubuh mereka.", facts: () => [] },
  photo: { text: "Karbon masuk ke makhluk hidup: fotosintesis dari udara, dan makan dari produsen ke konsumen.", facts: () => [] },
  resp: { text: "Respirasi seluler oleh produsen, konsumen, dan pengurai mengembalikan karbon ke udara sebagai CO₂. Materi mati membawa karbon ke tanah.", facts: () => [] },
  exchange: { text: "CO₂ larut ke dalam air laut di tempat udara memiliki lebih banyak CO₂, dan keluar di tempat air memiliki lebih banyak.", facts: () => [] },
  burn: { text: "Pembakaran bahan bakar fosil: karbon yang tersimpan selama jutaan tahun kembali ke udara dalam beberapa dekade.", facts: () => [] },
  ecurve: { text: `Pertumbuhan eksponensial dari ${X.N0} individu dengan r_max = ${X.r} per tahun: N = ${X.N0}e^(${X.r}t).`, facts: s => { const t = M.expT(s.c); return [['t', `${F(t, 1)} yr`], ['N', `${Math.round(M.expN(t))}`]]; } },
  etan: { text: "Kemiringan kurva, dN/dt = r_max N. Pertumbuhannya sebanding dengan N.", facts: s => { const N = M.expN(M.expT(s.c)); return [['N', `${Math.round(N)}`], ['dN/dt', `${Math.round(X.r * N)} per tahun`]]; } },
  epop: { text: "Populasinya sendiri. Setiap titik mewakili sepuluh individu.", facts: s => [['N', `${Math.round(M.expN(M.expT(s.c)))}`]] },
  lexp: { text: "Pertumbuhan eksponensial dengan r_max yang sama, sebagai pembanding. Keduanya hanya sama selama N jauh di bawah K.", facts: () => [] },
  lK: { text: `Daya dukung, K = ${L.K}: populasi terbesar yang dapat ditopang habitat.`, facts: () => [['K', `${L.K}`], ['K/2', `${L.K / 2}`]] },
  lcurve: { text: "Pertumbuhan logistik: hampir eksponensial pada awalnya, paling cepat di K/2, lalu melandai di K.", facts: s => { const t = M.logT(s.c); return [['t', `${F(t, 1)} yr`], ['N', `${Math.round(M.logN(t))}`]]; } },
  ltan: { text: "Laju pertumbuhan dN/dt = r_max N (K − N)/K: kecil pada awalnya, terbesar di K/2, nol di K.", facts: s => { const N = M.logN(M.logT(s.c)); return [['N', `${Math.round(N)}`], ["(K − N)/K", F((L.K - N) / L.K)], ['dN/dt', `${F(M.logRate(N), 1)} per tahun`]]; } },
  lpop: { text: "Populasinya. Setiap titik mewakili sepuluh individu.", facts: s => [['N', `${Math.round(M.logN(M.logT(s.c)))}`]] },
  prey: { text: "Mangsa. Jumlahnya naik saat pemangsa sedikit dan anjlok saat pemangsa banyak.", facts: s => { const t = M.ppT(s.c); return [['year', F(t, 1)], ['prey', `${Math.round(M.prey(t))}`]]; } },
  pred: { text: "Pemangsa. Jumlahnya mengikuti jumlah mangsa, seperempat siklus kemudian.", facts: s => { const t = M.ppT(s.c); return [['year', F(t, 1)], ['predators', `${Math.round(M.pred(t))}`]]; } },
  quadA: { text: `Petak A: ${Q.even.join(', ')} tumbuhan dari empat spesies. Jumlah yang merata menghasilkan indeks Simpson yang tinggi.`, facts: s => [["indeks Simpson", F(M.SDI_EVEN)], ["tumbuhan yang masih berdiri", pct(M.standing(Q.even, M.blight(s.c)))]] },
  quadB: { text: `Petak B: ${Q.uneven.join(', ')}. Empat spesies yang sama, tetapi satu mendominasi, sehingga indeksnya rendah.`, facts: s => [["indeks Simpson", F(M.SDI_UNEVEN)], ["tumbuhan yang masih berdiri", pct(M.standing(Q.uneven, M.blight(s.c)))]] },
  blight: { text: `Spesies merah, terserang penyakit yang hanya membunuhnya. Jika ia salah satu dari empat spesies yang merata, kerugiannya kecil; jika ia mendominasi, sebagian besar petak hilang.`, facts: s => [['wilted', pct(M.blight(s.c))]] },
  ...Object.fromEntries(M.NODES.map(n => [n.key, { text: {
    phyto: "Fitoplankton: produsen di danau. Kerang zebra menyaringnya dari air.",
    zoo: "Zooplankton memakan fitoplankton; dengan makanan yang lebih sedikit, jumlah mereka berkurang.",
    native: "Kerang asli juga menyaring fitoplankton. Mereka kehilangan makanannya karena si penyerbu, dan tertimbun saat kerang zebra menempel pada cangkangnya.",
    zebra: "Kerang zebra: didatangkan dari luar, tanpa pemangsa, parasit, atau pesaing yang menahannya, sehingga tumbuh secara eksponensial.",
    smallfish: "Ikan kecil memakan zooplankton, sehingga kehilangan itu sampai kepada mereka satu tingkat di atasnya.",
    bigfish: "Walleye, pemangsa puncak, memakan ikan kecil: kehilangan itu sampai kepada mereka paling akhir dan paling kecil.",
  }[n.key], facts: s => n.key === 'zebra' ? [["kelimpahan (dari puncaknya)", pct(n0(s))]] : [["ukuran dibandingkan sebelum invasi", rel(n.key, s)]] }])),
  links: { text: "Setiap hubungan menunjuk dari yang dimakan ke yang memakan, searah aliran energi.", facts: () => [] },
};
