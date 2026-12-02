// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = x => `${Math.round(100 * x)}%`;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Dentuman Besar", sub: "bukti bahwa alam semesta bermula panas, padat, dan mengembang",
    body: `
      <p class="lede">Sekitar ${M.AGE} miliar tahun lalu alam semesta sangat panas dan padat, dan sejak itu terus mengembang dan mendingin. Itulah <b>teori Dentuman Besar</b>, dan teori ini bersandar pada tiga bukti utama.</p>
      <p>Pertama, cahaya dari galaksi jauh terentang ke arah merah, dan makin jauh galaksinya, makin besar rentangannya: galaksi-galaksi bergerak saling menjauh, dan ruang mengembang. Kedua, seluruh langit berpendar redup dengan gelombang mikro, sisa panas alam semesta awal yang telah mendingin. Ketiga, bintang dan gas tertua hampir seluruhnya hidrogen dan helium dengan perbandingan tepat seperti yang seharusnya dibuat alam semesta awal yang panas.</p>
      <p>Gambar memperlihatkan yang pertama: selembar galaksi yang saling menjauh. Pilih salah satunya sebagai asal (merah), dan setiap galaksi lain bergerak menjauh darinya, makin cepat makin jauh jaraknya.</p>`,
    cam: { target: [ST.expand, 0, 0], az: 0, el: 52, dist: 30 }, lit: 'home', look: {}, scene: 'expand',
    fig: "Alam semesta yang mengembang",
  },
  {
    kicker: '2.1', title: "Cahaya dari galaksi jauh", sub: "spektrum, dan seberapa jauh garis-garisnya bergeser",
    body: `
      <p class="lede">Sebarkan cahaya bintang menjadi spektrum dan ia dilintasi garis-garis gelap tempat atom menyerap panjang gelombang tertentu. Setiap unsur punya pola sendiri, seperti kode batang, sehingga garis-garis itu menunjukkan dari apa bintang atau galaksi dibuat.</p>
      <p><b>Gambar.</b> Pita atas adalah hidrogen di laboratorium, garis-garisnya pada panjang gelombang diamnya: Hα pada ${M.LINES[0][1]} nm, Hβ pada ${M.LINES[1][1]} nm, dan seterusnya. Pita bawah adalah sebuah galaksi. Polanya sama, jadi itu hidrogen yang sama, tetapi setiap garis berada pada panjang gelombang yang lebih panjang. Cahayanya terentang ke ujung merah: sebuah <b>pergeseran merah</b>.</p>
      <p>Pergeseran itu diukur dengan</p>
      <div class="eq">${tex(String.raw`z = \frac{\lambda_{\text{seen}} - \lambda_{\text{rest}}}{\lambda_{\text{rest}}}`)}</div>
      <p>dan setiap garis dari satu galaksi memiliki <i>z</i> yang sama. Untuk galaksi yang tidak terlalu jauh, kecepatan galaksi menjauh dari kita sekitar ${tex.inline(String.raw`v \approx cz`)}.</p>
      <p><b>Contoh</b> (galaksi hipotetis). Hα, yang pada ${M.EX.rest} nm di laboratorium, terlihat pada ${M.EX.seen} nm:</p>
      <div class="eq">${tex(String.raw`z = \frac{${M.EX.seen} - ${M.EX.rest}}{${M.EX.rest}} = ${M.EX_Z.toFixed(4)}`)}</div>
      <div class="eq">${tex(String.raw`v \approx ${M.EX_Z.toFixed(4)} \times ${k(M.C_KMS)}\ \text{km/s} \approx ${k(M.EX_V)}\ \text{km/s}`)}</div>
      <p>Beberapa galaksi di dekat kita, seperti Andromeda, mengalami pergeseran biru: mereka bergerak mendekati kita. Tetapi hampir setiap galaksi di luar kelompok lokal kita mengalami pergeseran merah.</p>`,
    cam: { target: [ST.spectra - 1.6, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'shift', look: {}, scene: 'spectra',
    fig: "Spektrum yang bergeser ke merah",
  },
  {
    kicker: '2.2', title: "Hukum Hubble", sub: "makin jauh galaksinya, makin cepat ia menjauh",
    body: `
      <p class="lede">Pada 1929 Edwin Hubble, berbekal pergeseran merah yang diukur Vesto Slipher dan jarak dari metode Henrietta Leavitt untuk bintang variabel, memplot kecepatan galaksi terhadap jaraknya. Titik-titiknya jatuh pada garis lurus yang melalui titik asal.</p>
      <div class="eq">${tex(String.raw`v = H_0\, d`)}</div>
      <p>Kemiringan <i>H</i><sub>0</sub> adalah <b>tetapan Hubble</b>. Jarak ke galaksi diukur dalam megaparsek (1 Mpc ≈ ${(M.MPC_LY / 1e6).toFixed(2)} juta tahun cahaya), dan pengukuran sekarang memberikan <i>H</i><sub>0</sub> antara sekitar ${M.H0_LO} dan ${M.H0_HI} km/s per Mpc; bab ini memakai ${M.H0}. (Nilai Hubble sendiri mendekati ${M.H_1929}: jarak yang ia pakai terlalu kecil.)</p>
      <p><b>Contoh.</b> Galaksi pada halaman 2.1, yang menjauh dengan kecepatan sekitar ${k(M.EX_V)} km/s, berjarak sekitar ${k(M.EX_V)} ÷ ${M.H0} ≈ ${k(M.EX_D)} Mpc, kira-kira ${k(M.EX_D * M.MPC_LY / 1e6)} juta tahun cahaya.</p>
      <p><b>Memutarnya mundur.</b> Jika setiap galaksi bergerak dengan kecepatannya sepanjang waktu, waktu sejak mereka bersama adalah jarak dibagi kecepatan, <i>d</i>/<i>v</i> = 1/<i>H</i><sub>0</sub>, sama untuk semuanya:</p>
      <div class="eq">${tex(String.raw`\frac{1}{H_0} = \frac{${(M.MPC_KM / 1e19).toFixed(3)} \times 10^{19}\ \text{km}}{${M.H0}\ \text{km/s}} \approx ${F(M.AGE_H)}\ \text{Gyr}`)}</div>
      <p>Pengembangan itu tidak tetap (gravitasi memperlambatnya, dan energi gelap mempercepatnya selama beberapa miliar tahun terakhir), tetapi jawaban yang cermat hasilnya dekat: sekitar ${M.AGE} miliar tahun.</p>`,
    cam: { target: [ST.hubble, 0, 0], az: 0, el: 4, dist: 33 }, lit: 'fit', look: {}, scene: 'hubble',
    fig: "Hukum Hubble",
  },
  {
    kicker: '2.3', title: "Alam semesta yang mengembang", sub: "tanpa pusat, tanpa tepi: ruang itu sendiri yang merenggang",
    body: `
      <p class="lede">Hukum Hubble tidak berarti kita berada di pusat. Itu persis yang akan kamu lihat dari <i>galaksi mana pun</i> jika ruang itu sendiri mengembang secara merata.</p>
      <p><b>Gambar.</b> Kisi galaksi pada selembar bidang yang merenggang sampai setiap jarak menjadi dua kali lipat. Galaksi yang tadinya satu langkah dari asal berakhir dua langkah jauhnya: ia bergeser satu langkah. Galaksi yang dua langkah jauhnya berakhir empat langkah: ia bergeser dua langkah dalam waktu yang sama, jadi geraknya dua kali lebih cepat. Kecepatan sebanding dengan jarak, itulah hukum Hubble. Jadikan galaksi lain mana pun sebagai asal dan panahnya tampak sama.</p>
      <p>Bayangkan kismis dalam adonan roti yang mengembang, atau titik-titik pada balon yang ditiup: tidak ada kismis yang menjadi pusat, dan masing-masing melihat semua yang lain menjauh.</p>
      <p>Pergeseran merah berasal dari perenggangan ini. Cahaya yang melewati ruang yang mengembang ikut terentang, sehingga makin lama ia berjalan, makin besar panjang gelombangnya. Galaksi itu sendiri, beserta bintang dan planet di dalamnya, terikat oleh gravitasi dan tidak mengembang.</p>
      <p><b>Dentuman Besar</b> bukan ledakan di satu titik dalam ruang. Itu adalah keadaan panas dan padat dari seluruh ruang, di mana-mana sekaligus, sekitar ${M.AGE} miliar tahun lalu.</p>`,
    cam: { target: [ST.expand, 0, 0], az: 0, el: 52, dist: 30 }, lit: 'gals', look: {}, scene: 'expand',
    fig: "Setiap galaksi menjauh dari setiap galaksi lain",
  },
  {
    kicker: '2.4', title: "Latar belakang gelombang mikro kosmik", sub: "cahaya sisa alam semesta awal yang panas",
    body: `
      <p class="lede">Pada 1965 Arno Penzias dan Robert Wilson menemukan desis gelombang mikro yang redup datang sama rata dari setiap arah langit. Itu adalah sisa panas Dentuman Besar, yang telah diramalkan bertahun-tahun sebelumnya: <b>latar belakang gelombang mikro kosmik</b> (CMB).</p>
      <p><b>Dari mana asalnya.</b> Selama sekitar ${k(M.REC_YR)} tahun pertamanya, alam semesta adalah kabut berpendar dari partikel bermuatan yang menghamburkan cahaya. Ketika mendingin hingga sekitar ${k(M.T_REC)} K, elektron dan inti bergabung menjadi atom, kabut menjadi jernih dan cahaya bebas. Sejak itu alam semesta mengembang sekitar ${k(Math.round(M.STRETCH / 100) * 100)} kali, dan cahaya itu terentang bersamanya:</p>
      <div class="eq">${tex(String.raw`T_{\text{today}} = \frac{${k(M.T_REC)}\ \text{K}}{${k(Math.round(M.STRETCH / 100) * 100)}} \approx ${M.T_CMB}\ \text{K}`)}</div>
      <p><b>Gambar</b> memperlihatkan spektrum benda berpijar pada setiap suhu (<b>benda hitam</b>). Saat alam semesta mendingin, kurva bergeser ke panjang gelombang yang lebih panjang, menurut hukum Wien ${tex.inline(String.raw`\lambda_{\text{peak}} = b/T`)}, dari inframerah dekat pada ${k(M.T_REC)} K hingga gelombang mikro hari ini, dengan puncak dekat ${M.peakMM(M.T_CMB).toFixed(2)} mm. Pada 1990 satelit COBE mengukur spektrum CMB dan mendapati bahwa ia hampir sempurna cocok dengan benda hitam pada ${M.T_CMB} K.</p>
      <p>CMB sama di setiap arah hingga sekitar 1 bagian dalam ${k(M.RIPPLE)}. Riak-riak kecil itu adalah benih galaksi dan gugus galaksi yang dibangun gravitasi kemudian.</p>`,
    cam: { target: [ST.cmb, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'today', look: {}, scene: 'cmb',
    fig: "Radiasi latar belakang yang mendingin",
  },
  {
    kicker: '2.5', title: "Unsur-unsur pertama", sub: "tiga perempat hidrogen, seperempat helium",
    body: `
      <p class="lede">Pada beberapa menit pertama alam semesta cukup panas agar proton dan neutron berfusi, tetapi mendingin begitu cepat sehingga fusi berhenti setelah sekitar ${M.BBN.end} menit. Hampir tidak ada yang lebih berat daripada helium sempat terbentuk.</p>
      <p>Pada sekitar ${M.BBN.minutes} menit, ketika inti dapat bertahan, ada sekitar satu neutron untuk setiap tujuh proton. Hampir setiap neutron lalu terkunci dalam helium-4 (2 proton dan 2 neutron). <b>Gambar</b> mengambil ${M.NP.n} neutron dan ${M.NP.p} proton: ${M.NP.n} neutron bergabung dengan ${M.NP.n} proton dalam satu inti helium, dan ${M.NP.p - M.NP.n} proton tersisa sebagai hidrogen. Menurut massa,</p>
      <div class="eq">${tex(String.raw`\text{helium} = \frac{4}{${M.NP.n + M.NP.p}} = ${pct(M.HE_MASS).replace('%', '\\%')}, \qquad \text{hydrogen} = ${pct(1 - M.HE_MASS).replace('%', '\\%')}`)}</div>
      <p>Jika dihitung menurut jumlah atom, bukan massa, ada sekitar 1 helium untuk setiap ${Math.round(1 / M.HE_NUM)} hidrogen, karena inti helium empat kali lebih berat.</p>
      <p><b>Buktinya.</b> Awan gas dan bintang tertua, yang terbentuk sebelum banyak bintang menambahkan unsur-unsurnya sendiri, sekitar ${pct(1 - M.OBS_HE)} hidrogen dan ${pct(M.OBS_HE)} helium menurut massa, dengan sedikit litium, persis seperti yang diramalkan teori Dentuman Besar. Semua yang lebih berat dibuat kemudian, di dalam bintang (bab 1).</p>
      <p>Bersama-sama, pergeseran merah galaksi, latar belakang gelombang mikro kosmik, dan jumlah unsur-unsur teringan semuanya menunjuk pada sejarah yang sama: alam semesta yang bermula panas dan padat sekitar ${M.AGE} miliar tahun lalu dan terus mengembang serta mendingin sejak itu.</p>`,
    cam: { target: [ST.abund + 0.2, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'helium', look: {}, scene: 'abund',
    fig: "Menit-menit pertama",
  },
];

export const PLATES = {
  // 2.1
  lab: { text: "Garis-garis tampak hidrogen yang diukur di laboratorium, tempat gas tidak bergerak: panjang gelombang diamnya.", facts: () => M.LINES.map(([n, l]) => [n, `${l} nm`]) },
  galaxy: { text: "Garis-garis yang sama dalam cahaya galaksi jauh, semuanya bergeser ke panjang gelombang yang lebih panjang dan lebih merah.", facts: s => [["Hα terlihat pada", `${F(M.shifted(M.LINES[0][1], M.zAt(s.c)))} nm`]] },
  shift: { text: "Pergeseran merah z: perubahan panjang gelombang setiap garis dibagi panjang gelombang diamnya. Setiap garis dari satu galaksi memberikan z yang sama.", facts: s => { const z = M.zAt(s.c); return [['z', z.toFixed(3)], ["kecepatan menjauh ≈ cz", `${k(z * M.C_KMS)} km/s`]]; } },
  far: { text: "Galaksi yang menjauh dari kita: cahayanya tiba pada kita dengan panjang gelombang yang terentang.", facts: () => [] },
  // 2.2
  data: { text: "Setiap titik adalah satu galaksi: jaraknya (dari kecerlangan bintang atau supernova yang dayanya diketahui) dan kecepatannya (dari pergeseran merahnya). Data hipotetis.", facts: () => [['galaxies', `${M.SURVEY.length}`]] },
  fit: { text: "Garis lurus terbaik melalui titik asal. Kemiringannya adalah tetapan Hubble.", facts: () => [['H₀', `${M.H0} km/s per Mpc`], ['1/H₀', `${F(M.AGE_H)} miliar tahun`]] },
  probe: { text: "Satu galaksi pada garis: kecepatannya adalah H₀ kali jaraknya.", facts: s => { const d = M.hubD(s.c); return [['distance', `${k(d)} Mpc`], ['speed', `${k(M.H0 * d)} km/s`]]; } },
  // 2.3
  space: { text: "Irisan dua dimensi dari ruang, yang merenggang merata di mana-mana.", facts: s => [["jarak ×", F(M.scale(s.c), 2)]] },
  gals: { text: "Galaksi yang terbawa saling menjauh saat ruang merenggang. Setiap panah sebanding dengan jarak galaksi dari asal.", facts: () => [] },
  home: { text: "Asal: galaksi mana pun. Dari setiap galaksi, semua yang lain menjauh, makin cepat makin jauh.", facts: () => [] },
  // 2.4
  spectrum: { text: "Spektrum benda hitam pada suhu alam semesta saat itu. Makin panas berarti puncaknya pada panjang gelombang yang lebih pendek.", facts: s => { const T = M.tempAt(s.c); return [['temperature', `${T >= 10 ? k(T) : T.toFixed(2)} K`], ['peak', `${M.peakMM(T) < 0.01 ? `${F(M.peakMM(T) * 1000, 2)} μm` : `${F(M.peakMM(T), 2)} mm`}`]]; } },
  today: { text: "Latar belakang gelombang mikro kosmik seperti yang terukur hari ini: benda hitam yang nyaris sempurna.", facts: () => [['temperature', `${M.T_CMB} K`], ['peak', `${M.peakMM(M.T_CMB).toFixed(2)} mm`]] },
  // 2.5
  particles: { text: "Proton dan neutron bebas pada menit-menit pertama. Neutron bebas meluruh dalam sekitar 15 menit, sehingga yang tersisa dengan cepat terkunci dalam helium.", facts: () => [["neutron : proton", `${M.NP.n} : ${M.NP.p}`]] },
  helium: { text: "Inti helium-4: dua proton dan dua neutron, terikat cukup kuat untuk bertahan.", facts: () => [["bagian menurut massa", pct(M.HE_MASS)]] },
  share: { text: "Campuran yang dihasilkan menurut massa, sesuai dengan yang teramati pada gas dan bintang tertua.", facts: () => [['hydrogen', pct(1 - M.HE_MASS)], ['helium', pct(M.HE_MASS)]] },
};
