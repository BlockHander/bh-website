// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export const PAGES = [
  {
    kicker: "Bab 7", title: "Partikel dan kosmos", sub: "benda terkecil, dan yang terbesar",
    body: `
      <p class="lede">Pada 1930-an materi tampak sederhana: proton, neutron, elektron, foton. Lalu sinar kosmik dan akselerator menemukan ratusan partikel baru. Keteraturan di balik semuanya, yang dirumuskan antara 1960 dan 1975, adalah <b>Model Standar</b>: dua belas partikel materi, empat jenis pembawa gaya, dan boson Higgs.</p>
      <p>Gambar ini menyajikannya sebagai sebuah bagan. Kuark (atas) berikatan menjadi proton dan neutron; lepton (bawah) mencakup elektron dan neutrino; pembawa gaya (kanan) melakukan tarikan dan dorongan. Setiap kolom adalah satu <b>generasi</b>, salinan yang lebih berat dari kolom pertama. Segala sesuatu di sekitarmu tersusun dari kolom pertama.</p>
      <p>Bab ini berakhir di ujung yang lain: gravitasi, yang tidak dimasukkan dalam Model Standar dan dijelaskan oleh relativitas umum Einstein, serta alam semesta yang mengembang, yang diaturnya.</p>`,
    cam: { target: [ST.model - 1.0, -0.6, 0], az: 0, el: 4, dist: 32 }, lit: 'quarks', look: {}, scene: 'model',
    fig: "Model Standar",
  },
  {
    kicker: '7.1', title: "Model Standar", sub: "kuark, lepton, dan pembawa gaya",
    body: `
      <p class="lede">Materi tersusun dari dua keluarga partikel. <b>Kuark</b> hadir dalam enam rasa, dengan muatan +2/3 <i>e</i> (up, charm, top) atau −1/3 <i>e</i> (down, strange, bottom). Kuark tidak pernah terlihat sendirian: mereka terikat bertiga (proton, neutron) atau sebagai pasangan kuark dan antikuark (pion). <b>Lepton</b> adalah elektron, muon dan tau yang lebih berat, serta tiga neutrino yang hampir tak bermassa. Setiap partikel memiliki antipartikel.</p>
      <p>Gaya bekerja lewat pertukaran <b>boson</b>: foton untuk elektromagnetisme, gluon untuk gaya kuat yang mengikat kuark, serta W dan Z untuk gaya lemah di balik peluruhan beta. <b>Boson Higgs</b>, yang ditemukan di CERN pada 2012, adalah tanda adanya medan yang memberi massa kepada W, Z, kuark, dan lepton bermuatan.</p>
      <p><b>Contoh.</b> Proton adalah uud: muatan 2/3 + 2/3 − 1/3 = +1. Neutron adalah udd: 2/3 − 1/3 − 1/3 = 0. Massa ketiga kuark itu hanya berjumlah sekitar ${f(M.P_QUARKS, 0)} MeV, ${f(M.P_FRAC * 100, 0)}% dari 938 MeV massa proton. Sisanya adalah energi medan gluon dan gerak kuark: sebagian besar massamu adalah <i>E</i>/<i>c</i><sup>2</sup> dari energi yang terikat di dalam proton dan neutron.</p>`,
    cam: { target: [ST.model - 1.0, -0.6, 0], az: 0, el: 4, dist: 32 }, lit: 'proton', look: {}, scene: 'model',
    fig: "Proton adalah uud",
  },
  {
    kicker: '7.2', title: "Hukum kekekalan", sub: "yang harus diseimbangkan oleh setiap reaksi",
    body: `
      <p class="lede">Reaksi mana yang terjadi sebagian besar ditentukan oleh apa yang harus kekal. Selain energi, momentum, dan muatan listrik, hal-hal berikut berlaku dalam setiap reaksi yang pernah diamati:</p>
      <p><b>Bilangan baryon</b>: +1 untuk setiap proton, neutron, dan partikel tiga-kuark lainnya, −1 untuk setiap antibaryon. <b>Bilangan lepton</b>: +1 untuk setiap lepton, −1 untuk setiap antilepton (dan dalam praktik dihitung terpisah untuk jenis elektron, muon, dan tau, kecuali saat neutrino berosilasi).</p>
      <p><b>Contoh.</b> Neutron bebas hidup sekitar ${M.N_LIFE} s, lalu meluruh:</p>
      <div class="eq">${tex(String.raw`n \to p + e^- + \bar\nu_e, \qquad Q = (939.565 - 938.272 - 0.511)\ \text{MeV} = ${M.N_Q.toFixed(3)}\ \text{MeV}`)}</div>
      <p>Muatan: 0 → +1 − 1 + 0. Bilangan baryon: 1 → 1. Bilangan lepton: 0 → 0 + 1 − 1, itulah sebabnya neutrino itu harus berupa <i>anti</i>neutrino.</p>
      <p>Proton dapat melepaskan energi dengan menjadi positron dan pion, dengan muatan dan energi tetap kekal. Namun itu melanggar bilangan baryon, dan tidak pernah teramati: tangki air yang diamati bertahun-tahun menunjukkan bahwa proton bertahan lebih dari ${f(M.P_LIFE / 1e34, 1)} × 10<sup>34</sup> tahun.</p>`,
    cam: { target: [ST.conserve + 0.2, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'ledger', look: {}, scene: 'conserve',
    fig: "Neutron meluruh, dan setiap hitungan seimbang",
  },
  {
    kicker: '7.3', title: "Gaya lemah", sub: "bagaimana kuark berubah rasa",
    body: `
      <p class="lede">Peluruhan beta adalah gaya lemah yang bekerja. Di dalam neutron, satu kuark down berubah menjadi kuark up dengan memancarkan boson W<sup>−</sup>, yang seketika menjadi elektron dan antineutrino:</p>
      <div class="eq">${tex(String.raw`d \to u + W^-, \qquad W^- \to e^- + \bar\nu_e`)}</div>
      <p>Neutron (udd) telah menjadi proton (uud). Hanya gaya lemah yang dapat mengubah rasa sebuah kuark.</p>
      <p>Mengapa "lemah"? W bermassa besar, ${f(M.MW / 1000, 1)} GeV/<i>c</i><sup>2</sup>, sekitar 86 kali massa proton. Gaya yang dibawa oleh partikel bermassa <i>m</i> hanya menjangkau sekitar ħ/<i>mc</i>, karena meminjam energi <i>mc</i><sup>2</sup> hanya diperbolehkan sebentar. Untuk W:</p>
      <div class="eq">${tex(String.raw`r \approx \frac{\hbar c}{mc^2} = \frac{197.3\ \text{MeV}\cdot\text{fm}}{${M.MW}\ \text{MeV}} = ${M.RANGE_W.toFixed(4)}\ \text{fm}`)}</div>
      <p>seperseribu lebar sebuah proton. Kedua partikel harus nyaris bersentuhan, sehingga proses lemah jarang dan lambat: itulah sebabnya neutron bertahan 15 menit. Yukawa memakai penalaran yang sama pada 1935 untuk memprediksi pion dari jangkauan gaya nuklir sekitar 1.4 fm: ħ<i>c</i>/1.4 fm ≈ 140 MeV, massa pion.</p>`,
    cam: { target: [ST.weak - 0.4, 0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'wboson', look: {}, scene: 'weak',
    fig: "Kuark down menjadi kuark up",
  },
  {
    kicker: '7.4', title: "Gravitasi dan waktu", sub: "relativitas umum, yang terukur",
    body: `
      <p class="lede"><b>Prinsip ekuivalensi</b> Einstein: dalam ruangan tertutup yang kecil kamu tidak dapat membedakan apakah kamu diam dalam medan gravitasi atau dipercepat di ruang hampa. Jadi apa pun yang dilakukan roket yang dipercepat terhadap cahaya, gravitasi juga harus melakukannya. Cahaya harus membelok di dekat massa (1.75 detik busur di tepi Matahari, teramati pada gerhana 1919), dan jam yang lebih rendah dalam gravitasi harus berjalan lebih lambat.</p>
      <p>Di dekat permukaan Bumi, jam yang lebih tinggi sejauh <i>h</i> berjalan lebih cepat sebesar</p>
      <div class="eq">${tex(String.raw`\frac{\Delta f}{f} = \frac{gh}{c^2}`)}</div>
      <p><b>Contoh.</b> Pada 1959 Pound dan Rebka mengirim sinar gamma ke atas menara Harvard setinggi ${M.PR.h} m: <i>gh</i>/<i>c</i><sup>2</sup> = (9.81)(${M.PR.h})/(${(M.C / 1e8).toFixed(3)} × 10<sup>8</sup>)<sup>2</sup> = ${f(M.PR_SHIFT * 1e15, 2)} × 10<sup>−15</sup>. Mereka mengukurnya, dengan ketelitian dalam 10%.</p>
      <p>GPS memerlukan kedua relativitas setiap hari. Jam satelit, pada ketinggian 20,200 km, berjalan lebih cepat ${f(M.GPS_GR, 1)} μs sehari karena gravitasi di sana lebih lemah, dan lebih lambat ${f(-M.GPS_SR, 1)} μs karena satelit bergerak pada ${f(M.GPS_V / 1000, 2)} km/s (bab 1). Hasil bersihnya: +${f(M.GPS_NET, 1)} μs sehari. Tanpa koreksi, posisi akan meleset sekitar ${f(M.GPS_KM, 0)} km lebih jauh setiap hari; jam-jam itu dibuat berdetak lebih lambat untuk mengimbanginya.</p>`,
    cam: { target: [ST.gravity - 0.4, -0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'clocks', look: {}, scene: 'gravity',
    fig: "Jam yang lebih tinggi berjalan lebih cepat",
  },
  {
    kicker: '7.5', title: "Alam semesta yang mengembang", sub: "hukum Hubble dan latar kosmik",
    body: `
      <p class="lede">Pada 1929 Edwin Hubble menemukan bahwa galaksi-galaksi yang jauh semuanya bergerak menjauh, makin cepat bila makin jauh:</p>
      <div class="eq">${tex(String.raw`v = H_0\,d, \qquad H_0 \approx ${M.H0}\ \text{km/s per Mpc}`)}</div>
      <p>(1 megaparsek = 3.26 juta tahun cahaya.) Ruang itu sendiri mengembang: setiap jarak bertambah dengan faktor yang sama, sehingga setiap galaksi melihat galaksi lain menjauh, dan tidak ada pusat.</p>
      <p><b>Contoh.</b> Galaksi yang berjarak ${M.EX5.d} Mpc menjauh dengan laju (${M.H0})(${M.EX5.d}) = ${M.EX5_V.toLocaleString('en-US')} km/s, dengan pergeseran merah <i>z</i> ≈ <i>v</i>/<i>c</i> = ${f(M.EX5_Z, 3)}. Jika pengembangan diputar mundur pada laju ini, semuanya berkumpul bersama 1/<i>H</i><sub>0</sub> = ${f(M.HUBBLE_T, 1)} miliar tahun lalu, mendekati umur terukur 13.8 miliar tahun: <b>Dentuman Besar</b>.</p>
      <p>Alam semesta awal yang panas meninggalkan pijaran. Sekitar 380,000 tahun setelah Dentuman Besar, pada sekitar 3000 K, alam semesta menjadi transparan, dan cahaya itu sejak itu teregang sekitar ${(Math.round((M.CMB_Z + 1) / 100) * 100).toLocaleString("en-US")} kali. Cahaya itu tiba hari ini sebagai <b>latar gelombang mikro kosmik</b>, benda hitam yang nyaris sempurna pada ${M.CMB_T} K dengan puncak pada ${f(M.CMB_PEAK, 2)} mm (hukum Wien dari bab 4), yang ditemukan pada 1965.</p>
      <p>Apa yang diungkap oleh pengembangan ini membuat kita rendah hati: materi biasa hanya sekitar 5% dari energi alam semesta; materi gelap sekitar 27%; dan sekitar 68% adalah "energi gelap", yang mempercepat pengembangan. Apa sebenarnya keduanya masih belum diketahui.</p>`,
    cam: { target: [ST.cosmos - 0.3, -0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'hubble', look: {}, scene: 'cosmos',
    fig: "Dua kali lebih jauh, dua kali lebih cepat",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  quarks: { text: "Enam kuark: up dan down (generasi pertama), charm dan strange, top dan bottom.", facts: s => { const k = M.smIndex(s.c); return [['now', M.QUARKS[k][1]], ['mass', M.QUARKS[k][2]], ['charge', M.QUARKS[k][3]]]; } },
  leptons: { text: "Enam lepton: elektron, muon, tau, dan neutrino masing-masing.", facts: s => { const k = M.smIndex(s.c); return [['now', M.LEPTONS[k][1].replace(/<[^>]+>/g, '')], ['mass', M.LEPTONS[k][2]], ['charge', M.LEPTONS[k][3]]]; } },
  bosons: { text: "Pembawa gaya dan boson Higgs.", facts: () => M.BOSONS.map(b => [b[1], b[2]]) },
  proton: { text: "Sebuah proton: dua kuark up dan satu down, saling menukar gluon (merah). Kuark tidak pernah ditemukan sendirian.", facts: () => [['charge', '+1'], ["massa kuark", `≈ ${M.P_QUARKS.toFixed(0)} MeV`], ['proton', "938.3 MeV"]] },
  neutron: { text: "Neutron bebas. Di dalam inti yang stabil ia dapat hidup selamanya; sendirian, ia meluruh.", facts: () => [["umur rata-rata", `${M.N_LIFE} s`]] },
  products: { text: "Proton, elektron, dan antineutrino yang menjadi hasil neutron.", facts: () => [['Q', `${M.N_Q.toFixed(3)} MeV`]] },
  ledger: { text: "Muatan, bilangan baryon, dan bilangan lepton, sebelum dan sesudah: semuanya seimbang.", facts: () => [] },
  forbidden: { text: "Peluruhan proton menjadi positron dan pion: diizinkan oleh muatan dan energi, dilarang oleh bilangan baryon, tidak pernah teramati.", facts: () => [["umur proton", `> ${(M.P_LIFE / 1e34).toFixed(1)} × 10³⁴ tahun`]] },
  hadron: { text: "Tiga kuark penyusun neutron. Satu kuark down (menyala saat berubah) menjadi kuark up.", facts: s => [['now', M.wkU(s.c) > M.WK.hit ? "uud: proton" : "udd: neutron"]] },
  diagram: { text: "Diagram Feynman peluruhan ini. Waktu mengalir ke atas; setiap titik simpul mengekalkan muatan.", facts: () => [] },
  wboson: { text: "Boson W⁻, membawa muatan −1 dari kuark ke elektron dan antineutrino.", facts: () => [['mass', `${(M.MW / 1000).toFixed(1)} GeV`], ['range', `${M.RANGE_W.toFixed(4)} fm`]] },
  tower: { text: "Sinar gamma yang dikirim ke atas menara tiba dengan frekuensi lebih rendah, sebesar gh/c². Peregangannya digambar 10¹⁴ kali lebih besar.", facts: () => [['h', `${M.PR.h} m`], ['Δf/f', `${(M.PR_SHIFT * 1e15).toFixed(2)} × 10⁻¹⁵`]] },
  earth: { text: "Bumi, dengan skala yang sama dengan orbit GPS.", facts: () => [['radius', "6371 km"]] },
  orbit: { text: "Orbit satelit GPS, 26,560 km dari pusat Bumi.", facts: () => [['speed', `${(M.GPS_V / 1000).toFixed(2)} km/s`], ['period', `${M.GPS_T.toFixed(2)} h`]] },
  clocks: { text: "Seberapa banyak jam GPS mendahului jam di darat setiap hari.", facts: () => [["gravitasi (RU)", `+${M.GPS_GR.toFixed(1)} μs`], ["kelajuan (RK)", `${M.GPS_SR.toFixed(1)} μs`], ['net', `+${M.GPS_NET.toFixed(1)} μs`]] },
  galaxies: { text: "Galaksi-galaksi, semuanya menjauh seiring ruang mengembang. Setiap galaksi melihat pola yang sama.", facts: s => [["faktor skala", M.csA(s.c).toFixed(2)]] },
  arrowsv: { text: "Kecepatan menjauhi kita, masing-masing sebanding dengan jarak.", facts: () => [] },
  hubble: { text: "Hukum Hubble: kecepatan resesi terhadap jarak, garis lurus dengan kemiringan H₀.", facts: () => [['H₀', `${M.H0} km/s/Mpc`], ['1/H₀', `${M.HUBBLE_T.toFixed(1)} Gyr`], ["pada 100 Mpc", `${M.EX5_V} km/s`]] },
};
