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
    kicker: "Bab 2", title: "Letupan Besar", sub: "bukti bahawa alam semesta bermula panas, padat dan mengembang",
    body: `
      <p class="lede">Kira-kira ${M.AGE} bilion tahun lalu alam semesta sangat panas dan padat, dan ia terus mengembang dan menyejuk sejak itu. Itulah <b>teori Letupan Besar</b>, dan ia bersandar pada tiga garis bukti utama.</p>
      <p>Pertama, cahaya daripada galaksi yang jauh diregang ke arah merah, dan semakin jauh galaksi, semakin banyak ia diregang: galaksi bergerak menjauhi satu sama lain, dan ruang mengembang. Kedua, seluruh langit berpendar samar dengan gelombang mikro, sisa haba alam semesta awal yang telah menyejuk. Ketiga, bintang dan gas yang paling tua hampir seluruhnya hidrogen dan helium dalam nisbah tepat yang sepatutnya dihasilkan oleh alam semesta awal yang panas.</p>
      <p>Rajah menunjukkan yang pertama: selembar galaksi yang meregang menjauhi satu sama lain. Pilih mana-mana satu sebagai asal (merah), dan setiap galaksi lain bergerak menjauhinya, lebih laju apabila lebih jauh.</p>`,
    cam: { target: [ST.expand, 0, 0], az: 0, el: 52, dist: 30 }, lit: 'home', look: {}, scene: 'expand',
    fig: "Alam semesta yang mengembang",
  },
  {
    kicker: '2.1', title: "Cahaya daripada galaksi yang jauh", sub: "spektrum, dan sejauh mana garisnya beralih",
    body: `
      <p class="lede">Sebarkan cahaya bintang menjadi spektrum dan ia dilalui garis gelap tempat atom menyerap panjang gelombang tertentu. Setiap unsur mempunyai coraknya sendiri, seperti kod bar, jadi garis itu menunjukkan apa yang membentuk sesebuah bintang atau galaksi.</p>
      <p><b>Rajah.</b> Jalur atas ialah hidrogen dalam makmal, garisnya pada panjang gelombang rehatnya: Hα pada ${M.LINES[0][1]} nm, Hβ pada ${M.LINES[1][1]} nm dan seterusnya. Jalur bawah ialah sebuah galaksi. Coraknya sama, jadi ia hidrogen yang sama, tetapi setiap garis berada pada panjang gelombang yang lebih panjang. Cahayanya telah diregang ke hujung merah: <b>anjakan merah</b>.</p>
      <p>Anjakan itu diukur dengan</p>
      <div class="eq">${tex(String.raw`z = \frac{\lambda_{\text{seen}} - \lambda_{\text{rest}}}{\lambda_{\text{rest}}}`)}</div>
      <p>dan setiap garis satu galaksi mempunyai <i>z</i> yang sama. Bagi galaksi yang tidak terlalu jauh, laju galaksi itu bergerak menjauhi kita ialah kira-kira ${tex.inline(String.raw`v \approx cz`)}.</p>
      <p><b>Contoh</b> (galaksi hipotesis). Hα, pada ${M.EX.rest} nm dalam makmal, dilihat pada ${M.EX.seen} nm:</p>
      <div class="eq">${tex(String.raw`z = \frac{${M.EX.seen} - ${M.EX.rest}}{${M.EX.rest}} = ${M.EX_Z.toFixed(4)}`)}</div>
      <div class="eq">${tex(String.raw`v \approx ${M.EX_Z.toFixed(4)} \times ${k(M.C_KMS)}\ \text{km/s} \approx ${k(M.EX_V)}\ \text{km/s}`)}</div>
      <p>Beberapa galaksi berhampiran, seperti Andromeda, beranjak biru: ia bergerak ke arah kita. Tetapi hampir setiap galaksi di luar Kelompok Tempatan kita beranjak merah.</p>`,
    cam: { target: [ST.spectra - 1.6, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'shift', look: {}, scene: 'spectra',
    fig: "Spektrum yang beralih ke merah",
  },
  {
    kicker: '2.2', title: "Hukum Hubble", sub: "semakin jauh galaksi, semakin laju ia menjauh",
    body: `
      <p class="lede">Pada 1929 Edwin Hubble, berdasarkan anjakan merah yang diukur oleh Vesto Slipher dan jarak daripada kaedah Henrietta Leavitt untuk bintang boleh ubah, memplot laju galaksi melawan jaraknya. Ia jatuh sepanjang garis lurus melalui asalan.</p>
      <div class="eq">${tex(String.raw`v = H_0\, d`)}</div>
      <p>Kecerunan <i>H</i><sub>0</sub> ialah <b>pemalar Hubble</b>. Jarak ke galaksi diukur dalam megaparsek (1 Mpc ≈ ${(M.MPC_LY / 1e6).toFixed(2)} juta tahun cahaya), dan pengukuran hari ini memberikan <i>H</i><sub>0</sub> antara kira-kira ${M.H0_LO} dan ${M.H0_HI} km/s per Mpc; bab ini menggunakan ${M.H0}. (Nilai Hubble sendiri hampir ${M.H_1929}: jaraknya terlalu kecil.)</p>
      <p><b>Contoh.</b> Galaksi pada halaman 2.1, yang menjauh pada kira-kira ${k(M.EX_V)} km/s, berjarak kira-kira ${k(M.EX_V)} ÷ ${M.H0} ≈ ${k(M.EX_D)} Mpc, lebih kurang ${k(M.EX_D * M.MPC_LY / 1e6)} juta tahun cahaya.</p>
      <p><b>Memutarnya ke belakang.</b> Jika setiap galaksi bergerak dengan lajunya sepanjang masa, masa sejak ia bersama ialah jarak per laju, <i>d</i>/<i>v</i> = 1/<i>H</i><sub>0</sub>, sama untuk semuanya:</p>
      <div class="eq">${tex(String.raw`\frac{1}{H_0} = \frac{${(M.MPC_KM / 1e19).toFixed(3)} \times 10^{19}\ \text{km}}{${M.H0}\ \text{km/s}} \approx ${F(M.AGE_H)}\ \text{Gyr}`)}</div>
      <p>Pengembangan tidak malar (graviti memperlahankannya, dan tenaga gelap telah mempercepatkannya sejak beberapa bilion tahun lalu), tetapi jawapan yang teliti hampir sama: kira-kira ${M.AGE} bilion tahun.</p>`,
    cam: { target: [ST.hubble, 0, 0], az: 0, el: 4, dist: 33 }, lit: 'fit', look: {}, scene: 'hubble',
    fig: "Hukum Hubble",
  },
  {
    kicker: '2.3', title: "Alam semesta yang mengembang", sub: "tiada pusat, tiada tepi: ruang itu sendiri meregang",
    body: `
      <p class="lede">Hukum Hubble tidak bermakna kita berada di pusat. Ia tepat seperti yang akan anda lihat daripada <i>mana-mana</i> galaksi jika ruang itu sendiri mengembang sekata.</p>
      <p><b>Rajah.</b> Grid galaksi pada lembaran yang meregang sehingga setiap jarak berganda. Galaksi yang pada mulanya satu langkah dari asal berakhir dua langkah jauhnya: ia bergerak satu langkah. Galaksi dua langkah jauhnya berakhir empat langkah: ia bergerak dua langkah dalam masa yang sama, jadi lajunya dua kali ganda. Laju berkadar dengan jarak, itulah hukum Hubble. Jadikan mana-mana galaksi lain sebagai asal dan anak panahnya kelihatan sama.</p>
      <p>Bayangkan kismis dalam doh roti yang mengembang, atau titik pada belon yang ditiup: tiada kismis yang menjadi pusat, dan setiap satu melihat yang lain bergerak menjauh.</p>
      <p>Anjakan merah datang daripada regangan ini. Cahaya yang bergerak melalui ruang yang mengembang turut diregang bersamanya, jadi semakin lama ia bergerak, semakin besar panjang gelombangnya. Galaksi itu sendiri, serta bintang dan planet di dalamnya, disatukan oleh graviti dan tidak mengembang.</p>
      <p><b>Letupan Besar</b> bukan letupan pada satu titik dalam ruang. Ia ialah keadaan panas dan padat seluruh ruang, di mana-mana serentak, kira-kira ${M.AGE} bilion tahun lalu.</p>`,
    cam: { target: [ST.expand, 0, 0], az: 0, el: 52, dist: 30 }, lit: 'gals', look: {}, scene: 'expand',
    fig: "Setiap galaksi menjauhi setiap galaksi lain",
  },
  {
    kicker: '2.4', title: "Latar gelombang mikro kosmos", sub: "cahaya sisa alam semesta awal yang panas",
    body: `
      <p class="lede">Pada 1965 Arno Penzias dan Robert Wilson mendapati desis gelombang mikro yang samar datang sama rata dari setiap arah di langit. Itulah haba sisa Letupan Besar, yang telah diramalkan beberapa tahun sebelumnya: <b>latar gelombang mikro kosmos</b> (CMB).</p>
      <p><b>Dari mana ia datang.</b> Selama kira-kira ${k(M.REC_YR)} tahun pertamanya, alam semesta ialah kabus berpendar zarah bercas yang menyerak cahaya. Apabila ia menyejuk kepada kira-kira ${k(M.T_REC)} K, elektron dan nukleus bercantum menjadi atom, kabus itu hilang dan cahaya menjadi bebas. Sejak itu alam semesta telah mengembang kira-kira ${k(Math.round(M.STRETCH / 100) * 100)} kali, dan cahaya itu telah diregang bersamanya:</p>
      <div class="eq">${tex(String.raw`T_{\text{today}} = \frac{${k(M.T_REC)}\ \text{K}}{${k(Math.round(M.STRETCH / 100) * 100)}} \approx ${M.T_CMB}\ \text{K}`)}</div>
      <p><b>Rajah</b> menunjukkan spektrum jasad berpendar pada setiap suhu (<b>jasad hitam</b>). Apabila alam semesta menyejuk, lengkung itu beralih ke panjang gelombang yang lebih panjang, mengikut hukum Wien ${tex.inline(String.raw`\lambda_{\text{peak}} = b/T`)}, daripada inframerah dekat pada ${k(M.T_REC)} K ke gelombang mikro hari ini, memuncak hampir ${M.peakMM(M.T_CMB).toFixed(2)} mm. Pada 1990 satelit COBE mengukur spektrum CMB dan mendapati ia hampir sempurna sepadan dengan jasad hitam pada ${M.T_CMB} K.</p>
      <p>CMB sama pada setiap arah hingga kira-kira 1 bahagian dalam ${k(M.RIPPLE)}. Riak kecil itu ialah benih galaksi dan kelompok yang kemudian dibina oleh graviti.</p>`,
    cam: { target: [ST.cmb, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'today', look: {}, scene: 'cmb',
    fig: "Sinaran latar yang menyejuk",
  },
  {
    kicker: '2.5', title: "Unsur pertama", sub: "tiga perempat hidrogen, satu perempat helium",
    body: `
      <p class="lede">Dalam beberapa minit pertama alam semesta cukup panas untuk proton dan neutron bercantum, tetapi menyejuk begitu pantas sehingga pelakuran berhenti selepas kira-kira ${M.BBN.end} minit. Hampir tiada apa yang lebih berat daripada helium sempat terbentuk.</p>
      <p>Menjelang kira-kira ${M.BBN.minutes} minit, apabila nukleus boleh bertahan, terdapat kira-kira satu neutron bagi setiap tujuh proton. Hampir setiap neutron kemudian terkunci dalam helium-4 (2 proton dan 2 neutron). <b>Rajah</b> mengambil ${M.NP.n} neutron dan ${M.NP.p} proton: ${M.NP.n} neutron bercantum dengan ${M.NP.n} proton dalam satu nukleus helium, dan ${M.NP.p - M.NP.n} proton tinggal sebagai hidrogen. Mengikut jisim,</p>
      <div class="eq">${tex(String.raw`\text{helium} = \frac{4}{${M.NP.n + M.NP.p}} = ${pct(M.HE_MASS).replace('%', '\\%')}, \qquad \text{hydrogen} = ${pct(1 - M.HE_MASS).replace('%', '\\%')}`)}</div>
      <p>Dikira mengikut atom dan bukan jisim, ia kira-kira 1 helium bagi setiap ${Math.round(1 / M.HE_NUM)} hidrogen, kerana nukleus helium empat kali lebih berat.</p>
      <p><b>Buktinya.</b> Awan gas dan bintang paling tua, yang terbentuk sebelum banyak bintang menambah unsurnya sendiri, ialah kira-kira ${pct(1 - M.OBS_HE)} hidrogen dan ${pct(M.OBS_HE)} helium mengikut jisim, dengan sedikit surih litium, tepat seperti yang diramalkan oleh teori Letupan Besar. Segala yang lebih berat dibuat kemudian, dalam bintang (bab 1).</p>
      <p>Bersama-sama, anjakan merah galaksi, latar gelombang mikro kosmos dan jumlah unsur teringan semuanya menunjuk kepada sejarah yang sama: alam semesta yang bermula panas dan padat kira-kira ${M.AGE} bilion tahun lalu dan terus mengembang serta menyejuk sejak itu.</p>`,
    cam: { target: [ST.abund + 0.2, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'helium', look: {}, scene: 'abund',
    fig: "Minit-minit pertama",
  },
];

export const PLATES = {
  // 2.1
  lab: { text: "Garis nampak hidrogen yang diukur di makmal, tempat gas tidak bergerak: panjang gelombang rehatnya.", facts: () => M.LINES.map(([n, l]) => [n, `${l} nm`]) },
  galaxy: { text: "Garis yang sama dalam cahaya galaksi yang jauh, semuanya beralih ke panjang gelombang yang lebih panjang dan lebih merah.", facts: s => [["Hα dilihat pada", `${F(M.shifted(M.LINES[0][1], M.zAt(s.c)))} nm`]] },
  shift: { text: "Anjakan merah z: perubahan panjang gelombang setiap garis dibahagi dengan panjang gelombang rehatnya. Setiap garis satu galaksi memberikan z yang sama.", facts: s => { const z = M.zAt(s.c); return [['z', z.toFixed(3)], ["laju menjauh ≈ cz", `${k(z * M.C_KMS)} km/s`]]; } },
  far: { text: "Galaksi yang bergerak menjauhi kita: cahayanya sampai kepada kita dalam keadaan diregang kepada panjang gelombang yang lebih panjang.", facts: () => [] },
  // 2.2
  data: { text: "Setiap titik ialah satu galaksi: jaraknya (daripada kecerahan bintang atau supernova yang berkuasa diketahui) dan lajunya (daripada anjakan merahnya). Data hipotesis.", facts: () => [['galaxies', `${M.SURVEY.length}`]] },
  fit: { text: "Garis lurus terbaik melalui asalan. Kecerunannya ialah pemalar Hubble.", facts: () => [['H₀', `${M.H0} km/s per Mpc`], ['1/H₀', `${F(M.AGE_H)} bilion thn`]] },
  probe: { text: "Satu galaksi pada garis itu: lajunya ialah H₀ kali jaraknya.", facts: s => { const d = M.hubD(s.c); return [['distance', `${k(d)} Mpc`], ['speed', `${k(M.H0 * d)} km/s`]]; } },
  // 2.3
  space: { text: "Hirisan dua dimensi ruang, meregang sekata di mana-mana.", facts: s => [["jarak ×", F(M.scale(s.c), 2)]] },
  gals: { text: "Galaksi dibawa menjauh apabila ruang meregang. Setiap anak panah berkadar dengan jarak galaksi dari asal.", facts: () => [] },
  home: { text: "Asal: mana-mana galaksi. Daripada setiap galaksi, semua yang lain menjauh, lebih laju apabila lebih jauh.", facts: () => [] },
  // 2.4
  spectrum: { text: "Spektrum jasad hitam pada suhu alam semesta ketika itu. Lebih panas bermakna puncak pada panjang gelombang yang lebih pendek.", facts: s => { const T = M.tempAt(s.c); return [['temperature', `${T >= 10 ? k(T) : T.toFixed(2)} K`], ['peak', `${M.peakMM(T) < 0.01 ? `${F(M.peakMM(T) * 1000, 2)} μm` : `${F(M.peakMM(T), 2)} mm`}`]]; } },
  today: { text: "Latar gelombang mikro kosmos seperti yang diukur hari ini: jasad hitam yang hampir sempurna.", facts: () => [['temperature', `${M.T_CMB} K`], ['peak', `${M.peakMM(M.T_CMB).toFixed(2)} mm`]] },
  // 2.5
  particles: { text: "Proton dan neutron bebas dalam minit-minit pertama. Neutron bebas mereput dalam kira-kira 15 minit, jadi yang tinggal cepat terkunci dalam helium.", facts: () => [["neutron : proton", `${M.NP.n} : ${M.NP.p}`]] },
  helium: { text: "Nukleus helium-4: dua proton dan dua neutron, terikat cukup kuat untuk bertahan.", facts: () => [["bahagian mengikut jisim", pct(M.HE_MASS)]] },
  share: { text: "Campuran yang terhasil mengikut jisim, sepadan dengan apa yang diperhatikan dalam gas dan bintang paling tua.", facts: () => [['hydrogen', pct(1 - M.HE_MASS)], ['helium', pct(M.HE_MASS)]] },
};
