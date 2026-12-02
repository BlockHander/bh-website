// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
// 4.26 × 10⁹ as HTML, and as TeX
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const pct = (x, n = 2) => `${(100 * x).toFixed(n)}%`;
const S = M.SUN;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Matahari dan bintang", sub: "bagaimana bintang bersinar, berapa lama ia bertahan, dan apa yang dibuatnya",
    body: `
      <p class="lede">Hampir semua tenaga yang menggerakkan cuaca, lautan dan hidupan Bumi datang daripada satu bintang. Matahari bersinar kerana, jauh dalam terasnya, nukleus hidrogen bercantum menjadi helium dan sedikit jisimnya menjadi tenaga.</p>
      <p>Rajah membelah Matahari. <b>Teras</b>nya (merah) ialah tempat pelakuran berlaku, pada kira-kira ${S.core} juta kelvin. Tenaga yang dihasilkan di situ mengambil laluan keluar yang panjang dan perlahan: melalui <b>zon sinaran</b>, tempat cahaya diserap dan dipancarkan semula berulang kali (laluan foton biru yang mengembara), kemudian naik melalui <b>zon perolakan</b>, tempat gas panas naik, menyejuk di permukaan dan tenggelam semula.</p>
      <p>Bab ini mengikuti tenaga itu dari teras ke Bumi, kemudian meluas: berapa lama Matahari boleh terus bersinar, bagaimana bintang lain berbanding dengannya, dan bagaimana bintang membina unsur kimia yang membentuk planet dan manusia.</p>`,
    cam: { target: [ST.core + 4.6, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'core', look: {}, scene: 'core',
    fig: "Di dalam Matahari",
  },
  {
    kicker: '1.1', title: "Pelakuran dalam teras Matahari", sub: "empat nukleus hidrogen masuk, satu nukleus helium dan tenaga keluar",
    body: `
      <p class="lede">Dalam teras, suhu dan tekanan begitu tinggi sehingga nukleus hidrogen (proton) berlanggar cukup kuat untuk bercantum. Melalui rangkaian langkah yang dipanggil <b>rantai proton–proton</b>, empat daripadanya menjadi satu nukleus helium-4, melepaskan tenaga, dua positron dan dua neutrino.</p>
      <p>Nukleus helium mempunyai jisim yang sedikit kurang daripada empat proton yang membentuknya. Menggunakan jisim atom,</p>
      <div class="eq">${tex(String.raw`4(${M.MASS.H}) - ${M.MASS.He} = ${M.DM.toFixed(6)}\ \text{u}`)}</div>
      <p>iaitu ${pct(M.DM_FRAC)} daripada jisim permulaan. ${tex.inline(String.raw`E = mc^2`)} Einstein menyatakan bahawa jisim yang hilang itu menjadi tenaga: ${M.DM.toFixed(6)} u × ${M.U_MEV} MeV/u = ${F(M.E_MEV)} MeV bagi setiap nukleus helium yang dibuat.</p>
      <p><b>Berapa banyak jisim yang hilang daripada Matahari?</b> Matahari memancarkan <i>L</i> = ${sci(S.L)} watt (joule setiap saat). Dibahagi dengan ${tex.inline(String.raw`c^2`)}, dengan <i>c</i> = ${sci(M.C, 3)} m/s,</p>
      <div class="eq">${tex(String.raw`\frac{\Delta m}{\Delta t} = \frac{L}{c^2} \approx ${sciT(M.LOSS)}\ \text{kg/s}`)}</div>
      <p>Jadi Matahari menukar kira-kira ${k(M.LOSS / 1e9)} bilion kilogram jisim menjadi tenaga setiap saat. Memandangkan hanya ${pct(M.DM_FRAC)} jisim hidrogen yang hilang, ia mesti mencantumkan kira-kira ${sci(M.FUSED, 1)} kg hidrogen sesaat. Walaupun begitu, Matahari sangat besar (${sci(S.M)} kg) sehingga ini hampir tidak menjejaskannya.</p>
      <p><b>Keluar.</b> Tenaga meninggalkan teras sebagai cahaya bertenaga tinggi. Dalam zon sinaran gas begitu tumpat sehingga cahaya bergerak hanya jarak yang sangat kecil sebelum diserap dan dipancarkan semula ke arah rawak, jadi tenaga mengambil beberapa ribu tahun untuk melaluinya. Dalam ${pct(1 - S.radR, 0)} luar jejari, perolakan membawa tenaga naik ke <b>fotosfera</b>, permukaan yang kelihatan pada kira-kira ${k(S.surface)} K.</p>`,
    cam: { target: [ST.core + 8.2, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'fuse', look: {}, scene: 'core',
    fig: "Hidrogen bercantum menjadi helium",
  },
  {
    kicker: '1.2', title: "Cahaya matahari yang sampai ke Bumi", sub: "tenaga yang sama tersebar ke atas sfera yang semakin besar",
    body: `
      <p class="lede">Matahari menghantar tenaganya keluar sama rata ke setiap arah. Pada jarak <i>d</i>, tenaga itu tersebar ke atas sfera berkeluasan ${tex.inline(String.raw`4\pi d^2`)}, jadi tenaga yang sampai ke setiap meter persegi berkurang sebagai ${tex.inline(String.raw`1/d^2`)}: <b>hukum songsang kuasa dua</b>.</p>
      <p><b>Rajah.</b> Cahaya yang melalui satu petak pada jarak <i>d</i> meliputi 4 petak pada 2<i>d</i> dan 9 petak pada 3<i>d</i>. Dua kali lebih jauh, suku tenaga per meter persegi; tiga kali lebih jauh, satu persembilan.</p>
      <p>Pada jarak Bumi, 1 unit astronomi (AU) atau ${sci(M.AU, 3)} m, tenaga per meter persegi yang menghadap Matahari, dengan <i>L</i> = ${sci(S.L)} W, ialah</p>
      <div class="eq">${tex(String.raw`S = \frac{L}{4\pi d^2} \approx ${k(M.SOLAR)}\ \text{W/m}^2`)}</div>
      <p>Ini ialah <b>pemalar suria</b>, diukur di atas atmosfera. Hukum yang sama memberikan planet lain pemalarnya:</p>
      <table class="data">
        <tr><th>planet</th><th>jarak (AU)</th><th>cahaya matahari (W/m²)</th></tr>
        ${M.PLANETS.map(([n, d]) => `<tr><td>${n}</td><td>${d}</td><td>${k(M.flux(d))}</td></tr>`).join('')}
      </table>
      <p>Cahaya merentasi 1 AU dalam ${k(M.LIGHT_S)} saat, kira-kira ${F(M.LIGHT_S / 60)} minit: kita melihat Matahari seperti ${F(M.LIGHT_S / 60)} minit yang lalu.</p>
      <p><b>Adakah ia malar?</b> Hampir. Keluaran Matahari naik dan turun hanya kira-kira ${M.CYCLE.swing}% sepanjang <b>kitaran bintik matahari</b> lebih kurang ${M.CYCLE.years} tahun, apabila permukaannya lebih dan kurang aktif. Suar suria dan zarah <b>angin suria</b> masih boleh mengganggu satelit, radio dan grid kuasa, dan membuat aurora.</p>`,
    cam: { target: [ST.flux - 2, 0, 0], az: 30, el: 16, dist: 34 }, lit: 'light', look: {}, scene: 'flux',
    fig: "Hukum songsang kuasa dua",
  },
  {
    kicker: '1.3', title: "Jangka hayat Matahari", sub: "kira-kira 10 bilion tahun hidrogen, kemudian gergasi, kemudian kerdil",
    body: `
      <p class="lede">Hayat bintang ialah pertandingan antara graviti yang menariknya ke dalam dan tekanan gas panas yang menolak ke luar. Pelakuran memastikan teras cukup panas untuk menahan graviti, selagi teras mempunyai hidrogen untuk dicantumkan.</p>
      <p><b>Rajah</b> menjalankan hayat Matahari di sepanjang garis masa:</p>
      <table class="data">
        <tr><th>peringkat</th><th>bilion tahun</th></tr>
        ${M.STAGES.map(s => `<tr><td>${s.name}</td><td>${s.t0}–${s.t1}</td></tr>`).join('')}
      </table>
      <p>Matahari terbentuk kira-kira ${S.age} bilion tahun lalu daripada awan gas dan debu yang runtuh, jadi ia sedikit kurang separuh jalan melalui hayatnya kira-kira ${S.life} bilion tahun pada <b>jujukan utama</b>. Apabila helium terkumpul dalam teras, teras perlahan-lahan mengecut dan memanas, dan Matahari bertambah cerah: Matahari muda hanya memancarkan kira-kira ${Math.round(M.YOUNG * 100)}% tenaga yang dipancarkannya hari ini.</p>
      <p>Dalam kira-kira ${S.life - S.age > 5 ? 'five' : F(S.life - S.age)} bilion tahun hidrogen teras akan habis. Teras akan mengecut dan lapisan luar akan mengembang menjadi <b>gergasi merah</b> kira-kira ${M.GIANT_R} kali jejari hari ini, hampir orbit Bumi. Teras kemudian akan mencantumkan helium menjadi karbon dan oksigen seketika. Akhirnya lapisan luar hanyut sebagai cengkerang berpendar (nebula planet), meninggalkan <b>kerdil putih</b>: teras kira-kira ${M.DWARF.mass} jisim suria, ${M.DWARF.size}, yang perlahan-lahan menyejuk.</p>
      <p><b>Buktinya.</b> Kita tidak dapat menonton satu bintang hidup berbilion tahun. Sebaliknya ahli astronomi memerhati beribu bintang yang ditangkap pada peringkat berbeza, dan memadankannya dengan model yang dibina daripada fizik gas, graviti dan pelakuran, disemak dengan jisim, saiz, kecerahan Matahari sendiri, dan neutrino daripada terasnya.</p>`,
    cam: { target: [ST.life, -0.4, 0], az: 0, el: 8, dist: 36 }, lit: 'star', look: {}, scene: 'life',
    fig: "Hayat Matahari, skema",
  },
  {
    kicker: '1.4', title: "Bintang pelbagai jisim", sub: "gambar rajah Hertzsprung–Russell",
    body: `
      <p class="lede">Plotkan bintang mengikut suhu permukaan dan luminositi (kuasa keseluruhan, dalam Matahari) dan ia tidak bertabur secara rawak. Kebanyakannya jatuh pada satu jalur, <b>jujukan utama</b>: bintang yang mencantumkan hidrogen dalam terasnya. Plot ini ialah <b>gambar rajah Hertzsprung–Russell (H-R)</b>.</p>
      <p>Suhu berjalan ke belakang, panas di sebelah kiri, dan luminositi berada pada skala yang setiap garis ialah sepuluh kali garis di bawahnya. Di atas jujukan utama ialah gergasi dan <b>maha gergasi</b>, besar dan terang tetapi sejuk (Betelgeuse); di bawah ialah <b>kerdil putih</b>, panas tetapi kecil dan malap (Sirius B).</p>
      <p><b>Jisim menentukan.</b> Di sepanjang jujukan utama, bintang yang lebih besar jisimnya lebih panas dan jauh lebih berluminositi. Petua kasar ialah ${tex.inline(String.raw`L \approx M^{${M.MS.exp}}`)} (dalam Matahari). Hayat bintang ialah bahan apinya (∝ <i>M</i>) dibahagi seberapa pantas ia membakarnya (∝ <i>L</i>):</p>
      <div class="eq">${tex(String.raw`t \approx ${M.MS.lifeSun}\ \text{Gyr} \times \frac{M}{L} = ${M.MS.lifeSun}\ \text{Gyr} \times M^{-2.5}`)}</div>
      <p>(Gyr: satu bilion tahun.)</p>
      <table class="data">
        <tr><th>jisim (Matahari)</th><th>luminositi (Matahari)</th><th>hayat</th></tr>
        ${M.LIFE_EX.map(r => `<tr><td>${r.m}</td><td>${r.L < 10 ? F(r.L, 2) : k(r.L)}</td><td>${r.t >= 1 ? `${F(r.t)} bilion thn` : `${k(r.t * 1000)} juta thn`}</td></tr>`).join('')}
      </table>
      <p>Bintang berjisim 10 kali jisim Matahari menyala kira-kira ${k(M.lum(10))} kali lebih terang dan bertahan hanya kira-kira ${k(M.msLife(10) * 1000)} juta tahun. Kerdil merah terkecil akan bersinar jauh lebih lama daripada usia alam semesta setakat ini.</p>
      <p><b>Cara ia berakhir</b> juga bergantung pada jisim. Bintang seperti Matahari menjadi kerdil putih. Bintang melebihi kira-kira ${M.SN_MIN} jisim suria berakhir dalam <b>supernova</b>, meninggalkan bintang neutron atau lubang hitam.</p>`,
    cam: { target: [ST.hr, 0.2, 0], az: 0, el: 4, dist: 34 }, lit: 'probe', look: {}, scene: 'hr',
    fig: "Gambar rajah H-R",
  },
  {
    kicker: '1.5', title: "Dari mana unsur datang", sub: "dibuat dalam Letupan Besar, dalam bintang, dan dalam letupannya",
    body: `
      <p class="lede">Letupan Besar menghasilkan hampir hanya hidrogen dan helium, dengan sedikit litium. Hampir setiap unsur lain, karbon dalam diri anda, oksigen yang anda sedut, besi dalam darah anda, dibuat kemudian di dalam bintang: <b>nukleosintesis bintang</b>.</p>
      <p><b>Helium kepada karbon.</b> Apabila teras bintang kehabisan hidrogen ia mengecut dan memanas sehingga helium boleh bercantum. Tiga nukleus helium-4 (zarah alfa) bercantum menjadi karbon-12, <b>proses tiga-alfa</b> dalam rajah:</p>
      <div class="eq">${tex(String.raw`3(${M.MASS.He}) - ${M.C12} = ${M.DM3.toFixed(6)}\ \text{u}`)}</div>
      <p>Jisim itu menjadi ${M.E3_MEV.toFixed(2)} MeV tenaga. Menambah satu lagi nukleus helium pada karbon menghasilkan oksigen.</p>
      <p><b>Lapisan.</b> Bintang yang lebih daripada kira-kira ${M.SN_MIN} kali jisim Matahari pergi lebih jauh. Setiap kali bahan api habis, teras mengecut, memanas dan mula mencantumkan abu peringkat terakhir, sementara bahan api terdahulu terus terbakar dalam lapisan di sekelilingnya, seperti lapisan bawang: hidrogen, helium, karbon, oksigen dan neon, silikon, dan di tengah besi.</p>
      <p><b>Mengapa besi ialah penghujungnya.</b> Nukleus besi dan nikel ialah yang paling erat terikat (kira-kira ${M.BIND.Fe56} MeV per nukleon bagi besi-56). Mencantumkan nukleus yang lebih ringan ke arahnya melepaskan tenaga; mencantumkan besi menjadi apa-apa yang lebih berat memerlukan tenaga. Tanpa tenaga untuk menyokongnya, teras besi kira-kira ${M.CHANDRA} jisim suria runtuh dalam kurang daripada satu saat dan bintang meletup sebagai <b>supernova</b>.</p>
      <p><b>Lebih berat daripada besi.</b> Unsur di luar besi terbentuk apabila nukleus menangkap neutron: perlahan dalam bintang gergasi (proses-s), dan pantas dalam supernova dan dalam perlanggaran bintang neutron (proses-r), sumber banyak emas, platinum dan uranium di Bumi. Letupan dan angin bintang menyerakkan semuanya ke angkasa, tempat ia dikumpulkan menjadi bintang dan planet baharu.</p>
      <p><b>Buktinya</b> ada dalam cahaya bintang: setiap unsur menyerap dan memancarkan set panjang gelombangnya sendiri, jadi <b>spektrum</b> bintang menunjukkan apa yang membentuknya. Bintang tua mempunyai lebih sedikit unsur berat daripada yang muda seperti Matahari, yang terbentuk daripada gas yang telah diperkaya oleh generasi terdahulu.</p>`,
    cam: { target: [ST.nucleo + 4.8, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'alpha', look: {}, scene: 'nucleo',
    fig: "Lapisan bintang besar",
  },
];

export const PLATES = {
  // 1.1
  core: { text: "Teras Matahari, sehingga kira-kira suku jejarinya. Hanya di sini ia cukup panas dan tumpat untuk hidrogen bercantum.", facts: () => [['temperature', `${S.core} juta K`], ["jisim kepada tenaga", `${sci(M.LOSS)} kg/s`]] },
  radiate: { text: "Zon sinaran. Tenaga bergerak ke luar sebagai cahaya, diserap dan dipancarkan semula ke arah rawak, jadi ia mengambil beberapa ribu tahun untuk melaluinya.", facts: () => [['extent', `${S.coreR}–${S.radR} daripada jejari`]] },
  convect: { text: "Zon perolakan. Gas yang dipanaskan dari bawah naik, melepaskan habanya di permukaan dan tenggelam semula, dalam sel yang kelihatan di permukaan sebagai granul.", facts: () => [['surface', `${k(S.surface)} K`]] },
  photon: { text: "Laluan satu foton, dilukis jauh lebih pendek daripada sebenar: jalan rawak keluar dari teras, kemudian menumpang perolakan naik, kemudian 8 minit ke Bumi.", facts: () => [["Matahari ke Bumi", `${F(M.LIGHT_S / 60)} minutes`]] },
  fuse: { text: "Tindak balas bersih rantai proton–proton: empat proton menjadi satu nukleus helium-4 (dua proton, dua neutron), dan jisim yang hilang dilepaskan sebagai tenaga.", facts: () => [["jisim hilang", pct(M.DM_FRAC)], ["tenaga per He", `${F(M.E_MEV)} MeV`]] },
  // 1.2
  sunball: { text: "Matahari memancar sama rata ke semua arah, jadi jumlah kuasanya tersebar ke atas sfera di sekelilingnya.", facts: () => [['luminosity', `${sci(S.L)} W`]] },
  squares: { text: "Cahaya yang sama merentasi 1 petak pada d, 4 pada 2d dan 9 pada 3d: tenaga per petak berkurang sebagai 1/d².", facts: () => [["pada 2d", '1/4'], ["pada 3d", '1/9']] },
  light: { text: "Cahaya mengekalkan tenaganya semasa bergerak; ia hanya menyebar ke atas kawasan yang lebih besar.", facts: () => [["di Bumi", `${k(M.SOLAR)} W/m²`]] },
  // 1.3
  timeline: { text: "Hayat Matahari dalam bilion tahun, daripada awan yang runtuh hingga kerdil putih yang menyejuk.", facts: () => [["umur hari ini", `${S.age} bilion thn`]] },
  proto: { text: "Protobintang: awan gas dan debu yang runtuh di bawah graviti, memanas apabila mengecut, sehingga terasnya mencapai berjuta kelvin dan pelakuran bermula.", facts: () => [] },
  main: { text: "Jujukan utama: hidrogen bercantum dengan mantap dalam teras. Ini ialah sebahagian besar hayat bintang.", facts: () => [['length', `kira-kira ${S.life} bilion thn`]] },
  giant: { text: "Gergasi merah: dengan hidrogen teras habis, teras mengecut dan lapisan luar mengembang dan menyejuk.", facts: () => [['radius', `kira-kira ${M.GIANT_R} × hari ini`]] },
  dwarf: { text: "Kerdil putih: teras yang tertinggal, tidak lagi bercantum, berpendar hanya daripada haba yang tersimpan.", facts: () => [['mass', `kira-kira ${M.DWARF.mass} Matahari`]] },
  today: { text: "Tempat Matahari berada sekarang.", facts: () => [['age', `${S.age} bilion thn`]] },
  star: { text: "Saiz Matahari sepanjang hayatnya, skema: gergasi merah dilukis jauh lebih kecil daripada sebenar.", facts: () => [] },
  // 1.4
  mainseq: { text: "Bintang yang mencantumkan hidrogen dalam teras terletak di sepanjang jalur ini, daripada kerdil merah malap yang sejuk (kanan bawah) hingga bintang biru panas yang terang (kiri atas).", facts: () => [["petua kasar", "L ≈ M^3.5"]] },
  stars: { text: "Enam bintang sebenar, dengan nilai katalog yang dibundarkan.", facts: () => M.STARS.map(s => [s.name, `${k(s.T)} K, ${s.L < 1 ? s.L : k(s.L)} L☉`]) },
  probe: { text: "Bintang jujukan utama berjisim yang ditunjukkan: bintang lebih berat lebih panas, jauh lebih terang, dan jauh lebih singkat hayatnya.", facts: s => { const m = M.hrM(s.c); return [['mass', `${F(m, 2)} Matahari`], ['luminosity', `${m < 2 ? F(M.lum(m), 2) : k(M.lum(m))} Matahari`], ['lifetime', `${F(M.msLife(m), M.msLife(m) < 1 ? 3 : 1)} bilion thn`]]; } },
  // 1.5
  ...Object.fromEntries(M.SHELLS.map(s => [s.key, { text: `Lapisan ${s.name}, ${s.key === 'sFe' ? "teras" : 'fusing'}: ${s.fuses}.`, facts: () => [['element', s.el]] }])),
  alpha: { text: "Tiga nukleus helium-4 membentuk satu nukleus karbon-12; jisim yang hilang dilepaskan sebagai tenaga.", facts: () => [["jisim hilang", `${M.DM3.toFixed(6)} u`], ['energy', `${M.E3_MEV.toFixed(2)} MeV`]] },
};
