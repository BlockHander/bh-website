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
    kicker: "Bab 5", title: "Interior Bumi dan tektonik lempeng", sub: "planet berlapis yang panas dengan permukaan yang selalu bergerak",
    body: `
      <p class="lede">Di bawah kakimu tanah tampak diam, tetapi Bumi adalah mesin kalor. Panas dari interiornya membuat mantel terus berputar perlahan, dan gerakan itu membawa lempeng-lempeng kulit luarnya melintasi permukaan, membuka samudra, menaikkan pegunungan, dan memicu gempa bumi serta gunung berapi.</p>
      <p>Gambar membelah Bumi. <b>Kerak</b> berbatu yang tipis berada di atas <b>mantel</b> yang tebal; di pusat ada <b>inti</b> besi dan nikel, bagian luarnya cair (merah), bagian dalamnya padat. Tidak ada yang pernah mengebor lebih dalam dari sekitar 12 km; hampir semua yang kita ketahui tentang interior yang dalam berasal dari gelombang gempa yang melewatinya.</p>
      <p>Bab ini bergerak dari struktur itu ke konveksi yang menggerakkan lempeng, apa yang terjadi di tempat lempeng bertemu, dan bagaimana proses di dalam Bumi dan di permukaannya bersama-sama membentuk daratan dalam waktu dan jarak yang sangat berbeda.</p>`,
    cam: { target: [ST.layers, 0, 0], az: 18, el: 14, dist: 45 }, lit: 'outer', look: {}, scene: 'layers',
    fig: "Di dalam Bumi",
  },
  {
    kicker: '5.1', title: "Di dalam Bumi", sub: "kerak, mantel, inti luar, dan inti dalam",
    body: `
      <p class="lede">Bumi berlapis menurut massa jenis: bahan terberat tenggelam ke pusat ketika planet masih muda dan panas, dan bahan teringan naik ke atas.</p>
      <table class="data">
        <tr><th>lapisan</th><th>kedalaman (km)</th><th>keadaan</th><th>massa jenis (g/cm³)</th></tr>
        ${M.LAYERS.map(l => `<tr><td>${l.name}</td><td>${k(l.top)}–${k(l.bot)}</td><td>${l.state}</td><td>${l.rho}</td></tr>`).join('')}
      </table>
      <p>Kerak itu tipis: sekitar ${L.crust.bot} km rata-rata di bawah benua (hingga sekitar 70 km di bawah pegunungan tinggi) dan sekitar ${M.OCEAN_CRUST} km di bawah samudra. Dalam gambar ia digambar empat kali lebih tebal daripada aslinya, atau tidak akan terlihat. Kerak dan bagian atas mantel yang kaku bersama-sama membentuk <b>litosfer</b>, setebal sekitar ${M.LITHO} km, yang terpecah menjadi lempeng-lempeng.</p>
      <p><b>Interior yang padat.</b> Massa Bumi, ${(M.M_E / 1e24).toFixed(3)} × 10<sup>24</sup> kg, dibagi volumenya (jari-jari <i>R</i> = ${k(M.R_E)} km) memberikan massa jenis rata-ratanya:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{M}{\tfrac{4}{3}\pi R^3} \approx ${F(M.RHO_AVG, 2)}\ \text{g/cm}^3`)}</div>
      <p>Itu sekitar dua kali massa jenis batuan kerak (${M.RHO_CRUST} g/cm³), sehingga interior yang dalam pasti jauh lebih padat: inti besi, seperti meteorit besi sisa kelahiran tata surya.</p>
      <p><b>Panas.</b> Suhu naik seiring kedalaman, hingga sekitar ${L.inner.T.replace('about ', '')} di pusat, mendekati suhu permukaan Matahari. Inti luar berupa cair, dan arus besinya yang lebur menghasilkan <b>medan magnet</b> Bumi (bintik merah yang bergerak), yang melindungi permukaan dari angin Matahari. Inti dalam tetap padat karena tekanan di sana begitu tinggi.</p>`,
    cam: { target: [ST.layers, 0, 0], az: 18, el: 14, dist: 45 }, lit: 'outer', look: {}, scene: 'layers',
    fig: "Lapisan-lapisan Bumi",
  },
  {
    kicker: '5.2', title: "Gelombang seismik mengungkap interior", sub: "bagaimana gempa bumi memungkinkan kita melihat ke dalam planet",
    body: `
      <p class="lede">Gempa bumi mengirim gelombang melalui seluruh Bumi. <b>Gelombang P</b> (primer) mendorong dan menarik batuan sepanjang arah rambatnya, seperti bunyi; gelombang ini tercepat dan melewati padatan, cairan, dan gas. <b>Gelombang S</b> (sekunder) menggoyang batuan ke samping; gelombang ini lebih lambat dan hanya merambat melalui padatan.</p>
      <p><b>Gambar.</b> Gelombang meninggalkan gempa di bagian atas. Seismometer hingga ${M.SHADOW.s}° mengelilingi Bumi darinya merekam gelombang P dan S. Melewati ${M.SHADOW.s}° tidak ada gelombang S yang tiba sama sekali: sesuatu di jalurnya cair. Itulah <b>zona bayangan gelombang S</b>, dan ukurannya memberikan jari-jari inti luar yang cair, sekitar ${k(M.CMB_R)} km. Gelombang P memang melintasi inti, tetapi melambat dan membelok saat memasukinya, meninggalkan cincin dari ${M.SHADOW.p0}° sampai ${M.SHADOW.p1}° tempat hampir tidak ada gelombang P langsung yang tiba: <b>zona bayangan gelombang P</b>. Gelombang P yang lemah di zona itu, yang dipantulkan oleh sesuatu yang padat, mengungkap inti dalam pada 1936 (Inge Lehmann).</p>
      <p>Gelombang juga bertambah cepat dan membelok saat batuan makin padat seiring kedalaman, itulah sebabnya lintasannya melengkung. Mengukur waktu ribuan gempa di ribuan stasiun memungkinkan seismolog memetakan interior dalam 3D.</p>
      <p><b>Menentukan lokasi gempa.</b> Gelombang S tiba setelah gelombang P, dan selisihnya bertambah menurut jarak. Di kerak atas, dengan P sekitar ${M.WAVE.vp} km/s dan S sekitar ${M.WAVE.vs} km/s,</p>
      <div class="eq">${tex(String.raw`d = \frac{\Delta t}{1/v_S - 1/v_P}`)}</div>
      <p>Selisih S−P sebesar ${M.EX_LAG} s menempatkan gempa pada jarak ${M.EX_LAG} ÷ (1/${M.WAVE.vs} − 1/${M.WAVE.vp}) ≈ ${k(M.EX_KM)} km. Jarak dari tiga stasiun, digambar sebagai lingkaran pada peta, berpotongan di episentrum.</p>`,
    cam: { target: [ST.seismic, -0.3, 0], az: 0, el: 4, dist: 45 }, lit: 'shadow', look: {}, scene: 'seismic',
    fig: "Sinar seismik dan zona bayangan",
  },
  {
    kicker: '5.3', title: "Konveksi mantel", sub: "mesin kalor di bawah lempeng",
    body: `
      <p class="lede">Panas mengalir keluar dari interior Bumi sekitar ${M.HEAT_TW} triliun watt (terawatt). Kira-kira separuhnya berasal dari peluruhan uranium, torium, dan kalium radioaktif dalam batuan; sisanya adalah panas sisa pembentukan Bumi dan dari inti.</p>
      <p>Panas itu bergerak melalui mantel terutama secara <b>konveksi</b>. Mantel adalah batuan padat, tetapi selama jutaan tahun ia mengalir seperti dempul yang sangat kental. Batuan yang dipanaskan di dasar memuai, menjadi kurang padat, dan perlahan naik; dekat bagian atas ia menyebar, mendingin, menjadi lebih padat, dan tenggelam lagi. <b>Gambar</b> memperlihatkan dua putaran seperti itu: batuan panas naik di bawah punggungan (merah), batuan dingin tenggelam di sisi-sisinya (biru).</p>
      <p><b>Apa yang menggerakkan lempeng.</b> Lempeng adalah bagian atas yang dingin dari sistem ini. Di tempat lempeng tua, dingin, dan padat, ia tenggelam ke mantel di zona subduksi dan menarik sisa lempeng mengikutinya (<b>tarikan lempeng</b>, gaya terbesar). Di punggungan, batuan panas yang naik mengangkat dasar laut, dan lempeng meluncur menjauh menuruni lereng (<b>dorongan punggungan</b>). Lempeng bergerak sekitar ${M.CONV_RATE[0]} sampai ${M.CONV_RATE[1]} cm per tahun, kira-kira secepat kuku tumbuh.</p>
      <p>Konveksi juga cara kerja inti luar: besi cairnya bergolak saat panas lepas, yang menjaga medan magnet tetap ada. Tanpa panas internalnya, Bumi akan mati secara geologis, seperti Bulan.</p>`,
    cam: { target: [ST.convect, -0.4, 0], az: 0, el: 6, dist: 42 }, lit: 'flow', look: {}, scene: 'convect',
    fig: "Konveksi di mantel",
  },
  {
    kicker: '5.4', title: "Batas lempeng", sub: "tempat lempeng berpisah, bertabrakan, dan bergeser berpapasan",
    body: `
      <p class="lede">Sebagian besar gempa bumi, gunung berapi, dan rangkaian pegunungan ditemukan di sepanjang tepi lempeng. Apa yang terbentuk di sana bergantung pada bagaimana kedua lempeng bergerak.</p>
      <table class="data">
        <tr><th>batas</th><th>gerak</th><th>yang terbentuk</th><th>contoh</th></tr>
        <tr><td>divergen</td><td>menjauh</td><td>punggungan tengah samudra dan dasar laut baru; lembah retakan di darat</td><td>${M.EXAMPLES.divergent.join('; ')}</td></tr>
        <tr><td>konvergen</td><td>mendekat</td><td>palung dan gunung berapi tempat lempeng menyusup; rangkaian pegunungan tempat benua bertabrakan</td><td>${M.EXAMPLES.convergent.join('; ')}</td></tr>
        <tr><td>transform</td><td>bergeser berpapasan</td><td>patahan dan gempa bumi; kerak tidak dibuat maupun dihancurkan</td><td>${M.EXAMPLES.transform.join('; ')}</td></tr>
      </table>
      <p><b>Gambar.</b> Kiri: dua lempeng berpisah dan magma mengisi celahnya. Tengah: lempeng samudra yang padat menyelam di bawah benua di sebuah palung; air yang terbawa turun bersamanya melelehkan mantel di atasnya, memberi makan gunung berapi. Kanan: dilihat dari atas, dua lempeng bergesekan di sepanjang patahan, dan jalan yang dibangun melintasinya terkoyak, seperti jalan yang melintasi Patahan San Andreas.</p>
      <p>Lempeng tidak bergeser mulus. Gesekan mengunci mereka sampai regangan yang menumpuk mengalahkannya, dan batuan patah: sebuah <b>gempa bumi</b>. Gempa bumi terbesar terjadi di zona subduksi, seperti Chili pada 1960 dan Jepang pada 2011.</p>`,
    cam: { target: [ST.bounds, 0.3, 0], az: 0, el: 24, dist: 45 }, lit: 'convergent', look: {}, scene: 'bounds',
    fig: "Tiga jenis batas lempeng",
  },
  {
    kicker: '5.5', title: "Membangun dan mengikis daratan", sub: "gaya dari dalam mengangkatnya, gaya dari permukaan merobohkannya",
    body: `
      <p class="lede">Bentuk daratan adalah sebuah pertarungan. Proses yang digerakkan panas internal Bumi (gunung berapi, pengangkatan, tabrakan lempeng) membangunnya; proses yang digerakkan Matahari dan gravitasi (pelapukan, erosi oleh air, es, dan angin, tanah longsor) mengikisnya. Keduanya bekerja pada skala yang sangat berbeda, dari satu tanah longsor dalam hitungan detik hingga rangkaian pegunungan selama puluhan juta tahun.</p>
      <p><b>Gambar</b> adalah sebuah <b>titik panas</b>: tiang mantel panas yang diam di tempat sementara lempeng bergerak di atasnya. Setiap gunung berapi tumbuh di atas tiang itu, terbawa pergi, padam, dan terkikis oleh hujan dan ombak serta tenggelam saat lempeng di bawahnya mendingin. Hawaii terbentuk dengan cara ini; tikungan pada rantai Hawaii–Emperor mencatat perubahan arah Lempeng Pasifik sekitar ${M.HAWAII_BEND} juta tahun lalu.</p>
      <p><b>Contoh</b> (rantai hipotetis). Lava tertua di setiap pulau:</p>
      <table class="data">
        <tr><th>jarak dari titik panas (km)</th>${M.CHAIN.map(([d]) => `<td>${d}</td>`).join('')}</tr>
        <tr><th>umur (juta tahun)</th>${M.CHAIN.map(([, a]) => `<td>${a}</td>`).join('')}</tr>
      </table>
      <p>Lempeng bergerak ${M.CHAIN.at(-1)[0]} km dalam ${F(M.CHAIN.at(-1)[1] - M.CHAIN[0][1])} juta tahun: ${M.CHAIN.at(-1)[0]} × 10<sup>5</sup> cm ÷ ${F(M.CHAIN.at(-1)[1] - M.CHAIN[0][1])} × 10<sup>6</sup> tahun ≈ ${F(M.RATE)} cm per tahun.</p>
      <p><b>Pegunungan</b> bekerja dengan cara yang sama. Rangkaian yang naik ${M.UPLIFT.up} mm per tahun sementara erosi mengikis ${M.UPLIFT.down} mm per tahun (laju hipotetis) bertambah ${M.UPLIFT.up - M.UPLIFT.down} mm per tahun, ${M.NET_KM_PER_MYR} km dalam sejuta tahun. Ketika pengangkatan berhenti, erosi menang: Pegunungan Appalachia, yang dulu mungkin setinggi Himalaya, kini hanya sisa-sisa yang terkikis.</p>`,
    cam: { target: [ST.hotspot, 0, 0], az: 10, el: 14, dist: 45 }, lit: 'islands', look: {}, scene: 'hotspot',
    fig: "Titik panas di bawah lempeng yang bergerak",
  },
];

export const PLATES = {
  // 5.1
  ...Object.fromEntries(M.LAYERS.map(l => [l.key, { text: `${l.name}: ${l.state}.`, facts: () => [['depth', `${k(l.top)}–${k(l.bot)} km`], ['density', `${l.rho} g/cm³`], ['temperature', l.T]] }])),
  dynamo: { text: "Besi cair di inti luar, terus bergerak oleh panas yang lepas dan oleh rotasi Bumi. Logam yang bergerak itu bekerja sebagai dinamo, membuat medan magnet Bumi.", facts: () => [] },
  // 5.2
  globe: { text: "Bumi dalam penampang melintang: mantel dan kerak batuan di sekeliling inti luar yang cair.", facts: () => [["jari-jari inti", `${k(M.CMB_R)} km`]] },
  quake: { text: "Fokus gempa, tempat batuan pertama kali patah. Titik di permukaan di atasnya adalah episentrum.", facts: () => [] },
  swave: { text: "Gelombang S: guncangan ke samping yang hanya dapat dibawa padatan. Gelombang ini berhenti di inti luar.", facts: () => [["kecepatan (kerak atas)", `sekitar ${M.WAVE.vs} km/s`]] },
  pwave: { text: "Gelombang P: gelombang dorong-tarik, yang pertama tiba. Gelombang ini melintasi inti tetapi membelok saat masuk dan keluar.", facts: () => [["kecepatan (kerak atas)", `sekitar ${M.WAVE.vp} km/s`]] },
  shadow: { text: "Tempat gelombang tidak tiba. Tidak ada gelombang S melewati 104° (inti cair); tidak ada gelombang P langsung dari 104° sampai 140° (inti membelokkannya).", facts: () => [["Bayangan S", `melewati ${M.SHADOW.s}°`], ["Bayangan P", `${M.SHADOW.p0}°–${M.SHADOW.p1}°`]] },
  // 5.3
  mantle2: { text: "Irisan mantel, hampir 2,900 km dalamnya, digambar jauh lebih datar daripada aslinya.", facts: () => [] },
  cells: { text: "Sel konveksi: batuan yang sama berputar, naik saat panas dan tenggelam saat dingin, selama puluhan juta tahun.", facts: () => [["aliran panas keluar dari Bumi", `sekitar ${M.HEAT_TW} TW`]] },
  flow: { text: "Batuan panas kurang padat, jadi naik; batuan dingin lebih padat, jadi tenggelam.", facts: () => [] },
  plates2: { text: "Lempeng: terbawa menjauh di tempat batuan naik, dan tertarik turun di tempat lempeng dingin tenggelam.", facts: () => [['speed', `${M.CONV_RATE[0]}–${M.CONV_RATE[1]} cm/tahun`]] },
  // 5.4
  divergent: { text: "Batas divergen: lempeng saling menjauh dan magma yang naik membuat kerak baru.", facts: () => [['examples', M.EXAMPLES.divergent.join(', ')]] },
  convergent: { text: "Batas konvergen: di sini lempeng samudra menyusup di bawah benua, membentuk palung dan deretan gunung berapi.", facts: () => [['examples', M.EXAMPLES.convergent.join(', ')]] },
  transform: { text: "Batas transform, dilihat dari atas: lempeng saling bergeser, dan apa pun yang dibangun melintasi patahan menjadi bergeser.", facts: () => [['example', M.EXAMPLES.transform[0]]] },
  // 5.5
  plate5: { text: "Lempeng samudra yang bergerak di atas titik panas yang tetap.", facts: () => [['speed', `sekitar ${F(M.RATE)} cm/tahun`]] },
  sea5: { text: "Permukaan laut. Pulau-pulau tua terkikis dan tenggelam di bawahnya, menjadi gunung bawah laut.", facts: () => [] },
  plume: { text: "Tiang mantel: batuan panas yang naik dari kedalaman mantel, melebur saat mendekati permukaan.", facts: () => [] },
  islands: { text: "Setiap pulau dibangun di atas tiang itu, lalu terbawa pergi, terkikis oleh erosi, dan tenggelam saat lempeng mendingin.", facts: () => M.CHAIN.map(([d, a]) => [`${d} km`, `${a} juta tahun`]) },
  motion5: { text: "Gerak lempeng: pulau-pulau makin tua ke arah geraknya.", facts: () => [] },
};
