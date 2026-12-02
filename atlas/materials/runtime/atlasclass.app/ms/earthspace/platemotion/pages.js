// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const L = Object.fromEntries(M.LAYERS.map(l => [l.key, l]));

export const PAGES = [
  {
    kicker: "Bab 5", title: "Bahagian dalam Bumi dan tektonik plat", sub: "planet panas berlapis yang permukaannya sentiasa bergerak",
    body: `
      <p class="lede">Di bawah kaki anda tanah kelihatan diam, tetapi Bumi ialah enjin haba. Haba daripada bahagian dalamnya menjadikan mantel bergolak perlahan-lahan, dan gerakan itu membawa plat cengkerang luarnya merentasi permukaan, membuka lautan, menaikkan gunung dan mencetuskan gempa bumi dan gunung berapi.</p>
      <p>Rajah membelah Bumi. <b>Kerak</b> berbatu yang nipis terletak di atas <b>mantel</b> yang tebal; di tengah ialah <b>teras</b> besi dan nikel, bahagian luarnya cecair (merah), bahagian dalamnya pepejal. Tiada sesiapa yang menggerudi lebih dalam daripada kira-kira 12 km; hampir semua yang kita tahu tentang bahagian dalam yang dalam datang daripada gelombang gempa bumi yang melaluinya.</p>
      <p>Bab ini bergerak dari struktur itu kepada perolakan yang menggerakkan plat, apa yang berlaku di tempat plat bertemu, dan bagaimana proses di dalam Bumi dan di permukaannya bersama-sama membentuk daratan dalam masa dan jarak yang sangat berbeza.</p>`,
    cam: { target: [ST.layers, 0, 0], az: 18, el: 14, dist: 45 }, lit: 'outer', look: {}, scene: 'layers',
    fig: "Di dalam Bumi",
  },
  {
    kicker: '5.1', title: "Di dalam Bumi", sub: "kerak, mantel, teras luar dan teras dalam",
    body: `
      <p class="lede">Bumi berlapis mengikut ketumpatan: bahan paling berat tenggelam ke tengah semasa planet muda dan panas, dan yang paling ringan naik ke atas.</p>
      <table class="data">
        <tr><th>lapisan</th><th>kedalaman (km)</th><th>keadaan</th><th>ketumpatan (g/cm³)</th></tr>
        ${M.LAYERS.map(l => `<tr><td>${l.name}</td><td>${k(l.top)}–${k(l.bot)}</td><td>${l.state}</td><td>${l.rho}</td></tr>`).join('')}
      </table>
      <p>Kerak nipis: kira-kira ${L.crust.bot} km secara purata di bawah benua (sehingga kira-kira 70 km di bawah gunung tinggi) dan kira-kira ${M.OCEAN_CRUST} km di bawah lautan. Dalam rajah ia dilukis empat kali lebih tebal daripada sebenar, jika tidak ia tidak akan kelihatan. Kerak dan bahagian atas mantel yang keras bersama-sama membentuk <b>litosfera</b>, setebal kira-kira ${M.LITHO} km, yang terpecah menjadi plat.</p>
      <p><b>Bahagian dalam yang tumpat.</b> Jisim Bumi, ${(M.M_E / 1e24).toFixed(3)} × 10<sup>24</sup> kg, dibahagi isi padunya (jejari <i>R</i> = ${k(M.R_E)} km) memberikan ketumpatan puratanya:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{M}{\tfrac{4}{3}\pi R^3} \approx ${F(M.RHO_AVG, 2)}\ \text{g/cm}^3`)}</div>
      <p>Itu kira-kira dua kali ganda ketumpatan batuan kerak (${M.RHO_CRUST} g/cm³), jadi bahagian dalam yang dalam mestilah jauh lebih tumpat: teras besi, seperti meteorit besi yang tinggal daripada kelahiran sistem suria.</p>
      <p><b>Haba.</b> Suhu meningkat dengan kedalaman, kepada kira-kira ${L.inner.T.replace('about ', '')} di tengah, hampir suhu permukaan Matahari. Teras luar berbentuk cecair, dan arus besi leburnya menjana <b>medan magnet</b> Bumi (bintik merah yang bergerak), yang melindungi permukaan daripada angin suria. Teras dalam kekal pepejal kerana tekanan di situ sangat tinggi.</p>`,
    cam: { target: [ST.layers, 0, 0], az: 18, el: 14, dist: 45 }, lit: 'outer', look: {}, scene: 'layers',
    fig: "Lapisan Bumi",
  },
  {
    kicker: '5.2', title: "Gelombang seismik mendedahkan bahagian dalam", sub: "bagaimana gempa bumi membolehkan kita melihat ke dalam planet",
    body: `
      <p class="lede">Gempa bumi menghantar gelombang melalui seluruh Bumi. <b>Gelombang P</b> (primer) menolak dan menarik batuan sepanjang arah perjalanannya, seperti bunyi; ia paling laju dan melalui pepejal, cecair dan gas. <b>Gelombang S</b> (sekunder) menggoncang batuan ke kiri dan kanan; ia lebih perlahan dan hanya merambat melalui pepejal.</p>
      <p><b>Rajah.</b> Gelombang meninggalkan gempa bumi di bahagian atas. Seismometer sehingga ${M.SHADOW.s}° mengelilingi Bumi daripadanya merekod kedua-dua gelombang P dan S. Melepasi ${M.SHADOW.s}° tiada gelombang S tiba langsung: sesuatu di laluannya berupa cecair. Itulah <b>zon bayang gelombang S</b>, dan saiznya memberikan jejari teras luar cecair, kira-kira ${k(M.CMB_R)} km. Gelombang P merentasi teras, tetapi ia memperlahan dan membengkok apabila memasukinya, meninggalkan gelang dari ${M.SHADOW.p0}° hingga ${M.SHADOW.p1}° tempat hampir tiada gelombang P langsung tiba: <b>zon bayang gelombang P</b>. Gelombang P samar dalam zon itu, yang dipantulkan oleh sesuatu yang pepejal, mendedahkan teras dalam pada 1936 (Inge Lehmann).</p>
      <p>Gelombang juga memecut dan membengkok apabila batuan menjadi lebih tumpat dengan kedalaman, itulah sebabnya laluannya melengkung. Menentukan masa beribu gempa bumi di beribu stesen membolehkan ahli seismologi memetakan bahagian dalam dalam 3D.</p>
      <p><b>Menentukan lokasi gempa bumi.</b> Gelombang S tiba selepas gelombang P, dan jurangnya bertambah dengan jarak. Dalam kerak atas, dengan P kira-kira ${M.WAVE.vp} km/s dan S kira-kira ${M.WAVE.vs} km/s,</p>
      <div class="eq">${tex(String.raw`d = \frac{\Delta t}{1/v_S - 1/v_P}`)}</div>
      <p>Jurang S−P ${M.EX_LAG} s meletakkan gempa bumi ${M.EX_LAG} ÷ (1/${M.WAVE.vs} − 1/${M.WAVE.vp}) ≈ ${k(M.EX_KM)} km jauhnya. Jarak tiga stesen, dilukis sebagai bulatan pada peta, bersilang di episentrum.</p>`,
    cam: { target: [ST.seismic, -0.3, 0], az: 0, el: 4, dist: 45 }, lit: 'shadow', look: {}, scene: 'seismic',
    fig: "Sinar seismik dan zon bayang",
  },
  {
    kicker: '5.3', title: "Perolakan mantel", sub: "enjin haba di bawah plat",
    body: `
      <p class="lede">Haba mengalir keluar daripada bahagian dalam Bumi pada kira-kira ${M.HEAT_TW} trilion watt (terawatt). Kira-kira separuh datang daripada reputan uranium, torium dan kalium radioaktif dalam batuan; selebihnya ialah haba sisa pembentukan Bumi dan daripada teras.</p>
      <p>Haba itu bergerak melalui mantel kebanyakannya secara <b>perolakan</b>. Mantel ialah batuan pepejal, tetapi sepanjang berjuta tahun ia mengalir seperti dempul yang sangat pekat. Batuan yang dipanaskan di bahagian bawah mengembang, menjadi kurang tumpat dan perlahan-lahan naik; berhampiran atas ia merebak, menyejuk, menjadi lebih tumpat dan tenggelam semula. <b>Rajah</b> menunjukkan dua gelung sedemikian: batuan panas naik di bawah rabung (merah), batuan sejuk tenggelam di sisi (biru).</p>
      <p><b>Apa yang menggerakkan plat.</b> Plat ialah bahagian atas yang sejuk sistem ini. Apabila plat tua, sejuk dan tumpat, ia tenggelam ke dalam mantel di zon subduksi dan menarik bahagian plat yang lain mengikutnya (<b>tarikan papak</b>, daya terbesar). Di rabung, batuan panas yang naik mengangkat dasar laut, dan plat menggelongsor menjauh menuruni cerun (<b>tolakan rabung</b>). Plat bergerak kira-kira ${M.CONV_RATE[0]} hingga ${M.CONV_RATE[1]} cm setahun, kira-kira sepantas kuku tumbuh.</p>
      <p>Perolakan juga cara teras luar berfungsi: besi cecairnya bergolak apabila haba terlepas, yang mengekalkan medan magnet. Tanpa haba dalamannya, Bumi akan mati dari segi geologi, seperti Bulan.</p>`,
    cam: { target: [ST.convect, -0.4, 0], az: 0, el: 6, dist: 42 }, lit: 'flow', look: {}, scene: 'convect',
    fig: "Perolakan dalam mantel",
  },
  {
    kicker: '5.4', title: "Sempadan plat", sub: "tempat plat berpisah, berlanggar dan bergeser melepasi",
    body: `
      <p class="lede">Kebanyakan gempa bumi, gunung berapi dan banjaran gunung terdapat di sepanjang tepi plat. Apa yang terbentuk di situ bergantung pada cara kedua-dua plat bergerak.</p>
      <table class="data">
        <tr><th>sempadan</th><th>gerakan</th><th>apa yang terbentuk</th><th>contoh</th></tr>
        <tr><td>mencapah</td><td>menjauh</td><td>rabung tengah lautan dan dasar laut baharu; lurah rekahan di darat</td><td>${M.EXAMPLES.divergent.join('; ')}</td></tr>
        <tr><td>menumpu</td><td>bertemu</td><td>parit dan gunung berapi tempat plat tersubduksi; banjaran gunung tempat benua berlanggar</td><td>${M.EXAMPLES.convergent.join('; ')}</td></tr>
        <tr><td>transform</td><td>bergeser melepasi</td><td>sesar dan gempa bumi; kerak tidak dibuat atau dimusnahkan</td><td>${M.EXAMPLES.transform.join('; ')}</td></tr>
      </table>
      <p><b>Rajah.</b> Kiri: dua plat berpisah dan magma mengisi jurang. Tengah: plat lautan yang tumpat menyelam di bawah benua di parit; air yang dibawa ke bawah bersamanya melebur mantel di atas, membekalkan gunung berapi. Kanan: dilihat dari atas, dua plat mengisar melepasi di sepanjang sesar, dan jalan yang dibina melintasinya terkoyak, seperti jalan merentasi Sesar San Andreas.</p>
      <p>Plat tidak bergeser dengan licin. Geseran mengunci plat sehingga terikan yang terkumpul mengatasinya, dan batuan patah: <b>gempa bumi</b>. Gempa bumi terbesar berlaku di zon subduksi, seperti Chile pada 1960 dan Jepun pada 2011.</p>`,
    cam: { target: [ST.bounds, 0.3, 0], az: 0, el: 24, dist: 45 }, lit: 'convergent', look: {}, scene: 'bounds',
    fig: "Tiga jenis sempadan plat",
  },
  {
    kicker: '5.5', title: "Membina dan menghakis daratan", sub: "daya dalaman menaikkannya, daya permukaan meruntuhkannya",
    body: `
      <p class="lede">Bentuk daratan ialah satu pertandingan. Proses yang didorong oleh haba dalaman Bumi (gunung berapi, pengangkatan, pelanggaran plat) membinanya; proses yang didorong oleh Matahari dan graviti (luluhawa, hakisan oleh air, ais dan angin, tanah runtuh) menghausnya. Ia bekerja pada skala yang sangat berbeza, daripada satu tanah runtuh dalam beberapa saat hingga banjaran gunung sepanjang puluhan juta tahun.</p>
      <p><b>Rajah</b> ialah <b>titik panas</b>: bulu mantel panas yang kekal di tempatnya manakala plat bergerak di atasnya. Setiap gunung berapi tumbuh di atas bulu itu, dibawa pergi, menjadi pupus, dan dihaus oleh hujan dan ombak serta tenggelam apabila plat di bawahnya menyejuk. Hawaii terbentuk dengan cara ini; selekuk dalam rantai Hawaii–Emperor merekodkan perubahan arah Plat Pasifik kira-kira ${M.HAWAII_BEND} juta tahun lalu.</p>
      <p><b>Contoh</b> (rantai hipotesis). Lava tertua pada setiap pulau:</p>
      <table class="data">
        <tr><th>jarak dari titik panas (km)</th>${M.CHAIN.map(([d]) => `<td>${d}</td>`).join('')}</tr>
        <tr><th>umur (juta tahun)</th>${M.CHAIN.map(([, a]) => `<td>${a}</td>`).join('')}</tr>
      </table>
      <p>Plat bergerak ${M.CHAIN.at(-1)[0]} km dalam ${F(M.CHAIN.at(-1)[1] - M.CHAIN[0][1])} juta tahun: ${M.CHAIN.at(-1)[0]} × 10<sup>5</sup> cm ÷ ${F(M.CHAIN.at(-1)[1] - M.CHAIN[0][1])} × 10<sup>6</sup> thn ≈ ${F(M.RATE)} cm setahun.</p>
      <p><b>Gunung</b> bekerja dengan cara yang sama. Banjaran yang naik ${M.UPLIFT.up} mm setahun manakala hakisan mengikis ${M.UPLIFT.down} mm setahun (kadar hipotesis) bertambah ${M.UPLIFT.up - M.UPLIFT.down} mm setahun, ${M.NET_KM_PER_MYR} km dalam sejuta tahun. Apabila pengangkatan berhenti, hakisan menang: Appalachia, yang dahulu mungkin setinggi Himalaya, kini ialah sisa yang terhakis.</p>`,
    cam: { target: [ST.hotspot, 0, 0], az: 10, el: 14, dist: 45 }, lit: 'islands', look: {}, scene: 'hotspot',
    fig: "Titik panas di bawah plat yang bergerak",
  },
];

export const PLATES = {
  // 5.1
  ...Object.fromEntries(M.LAYERS.map(l => [l.key, { text: `${l.name}: ${l.state}.`, facts: () => [['depth', `${k(l.top)}–${k(l.bot)} km`], ['density', `${l.rho} g/cm³`], ['temperature', l.T]] }])),
  dynamo: { text: "Besi cecair dalam teras luar, terus bergerak oleh haba yang terlepas dan putaran Bumi. Logam yang bergerak bertindak sebagai dinamo, menghasilkan medan magnet Bumi.", facts: () => [] },
  // 5.2
  globe: { text: "Bumi dalam keratan rentas: mantel batuan dan kerak di sekeliling teras luar cecair.", facts: () => [["jejari teras", `${k(M.CMB_R)} km`]] },
  quake: { text: "Fokus gempa bumi, tempat batuan mula-mula patah. Titik di permukaan di atasnya ialah episentrum.", facts: () => [] },
  swave: { text: "Gelombang S: gegaran ke kiri dan kanan yang hanya boleh dibawa oleh pepejal. Ia berhenti di teras luar.", facts: () => [["laju (kerak atas)", `kira-kira ${M.WAVE.vs} km/s`]] },
  pwave: { text: "Gelombang P: gelombang tolak-tarik, yang pertama tiba. Ia merentasi teras tetapi membengkok apabila memasuki dan meninggalkannya.", facts: () => [["laju (kerak atas)", `kira-kira ${M.WAVE.vp} km/s`]] },
  shadow: { text: "Tempat gelombang tidak tiba. Tiada gelombang S melebihi 104° (teras berupa cecair); tiada gelombang P langsung dari 104° hingga 140° (teras membengkokkannya).", facts: () => [["bayang S", `melebihi ${M.SHADOW.s}°`], ["bayang P", `${M.SHADOW.p0}°–${M.SHADOW.p1}°`]] },
  // 5.3
  mantle2: { text: "Hirisan mantel, hampir 2,900 km dalam, dilukis jauh lebih rata daripada sebenar.", facts: () => [] },
  cells: { text: "Gelung perolakan: batuan yang sama bergerak mengelilingi, naik apabila panas dan tenggelam apabila sejuk, sepanjang puluhan juta tahun.", facts: () => [["aliran haba keluar daripada Bumi", `kira-kira ${M.HEAT_TW} TW`]] },
  flow: { text: "Batuan panas kurang tumpat, jadi ia naik; batuan sejuk lebih tumpat, jadi ia tenggelam.", facts: () => [] },
  plates2: { text: "Plat: dibawa menjauh di tempat batuan naik, dan ditarik ke bawah di tempat plat sejuk tenggelam.", facts: () => [['speed', `${M.CONV_RATE[0]}–${M.CONV_RATE[1]} cm/thn`]] },
  // 5.4
  divergent: { text: "Sempadan mencapah: plat tertarik menjauh dan magma yang naik membentuk kerak baharu.", facts: () => [['examples', M.EXAMPLES.divergent.join(', ')]] },
  convergent: { text: "Sempadan menumpu: di sini plat lautan tersubduksi di bawah benua, membentuk parit dan barisan gunung berapi.", facts: () => [['examples', M.EXAMPLES.convergent.join(', ')]] },
  transform: { text: "Sempadan transform, dilihat dari atas: plat bergeser melepasi, dan apa-apa yang dibina melintasi sesar teranjak.", facts: () => [['example', M.EXAMPLES.transform[0]]] },
  // 5.5
  plate5: { text: "Plat lautan bergerak di atas titik panas yang tetap.", facts: () => [['speed', `kira-kira ${F(M.RATE)} cm/thn`]] },
  sea5: { text: "Aras laut. Pulau lama terhakis dan tenggelam di bawahnya, menjadi gunung laut.", facts: () => [] },
  plume: { text: "Bulu mantel: batuan panas naik dari dalam mantel, melebur apabila menghampiri permukaan.", facts: () => [] },
  islands: { text: "Setiap pulau dibina di atas bulu itu, kemudian dibawa pergi, dihaus oleh hakisan dan tenggelam apabila plat menyejuk.", facts: () => M.CHAIN.map(([d, a]) => [`${d} km`, `${a} juta tahun`]) },
  motion5: { text: "Gerakan plat: pulau menjadi lebih tua mengikut arah ia bergerak.", facts: () => [] },
};
