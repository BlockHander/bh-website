// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export const PAGES = [
  {
    kicker: "Bab 7", title: "Zarah dan kosmos", sub: "benda terkecil, dan yang terbesar",
    body: `
      <p class="lede">Menjelang 1930-an jirim kelihatan ringkas: proton, neutron, elektron, foton. Kemudian sinar kosmik dan pemecut menemui beratus-ratus zarah baharu. Susunan di sebalik semuanya, yang dikaji antara 1960 dan 1975, ialah <b>Model Piawai</b>: dua belas zarah jirim, empat jenis pembawa daya, dan boson Higgs.</p>
      <p>Rajah ini menyusunnya sebagai carta. Kuark (atas) terikat menjadi proton dan neutron; lepton (bawah) termasuk elektron dan neutrino; pembawa daya (kanan) melakukan tolakan dan tarikan. Setiap lajur ialah satu <b>generasi</b>, salinan lebih berat bagi yang pertama. Segala-galanya di sekeliling anda dibuat daripada lajur pertama.</p>
      <p>Bab ini berakhir di sudut yang bertentangan: graviti, yang ditinggalkan oleh Model Piawai dan diperihalkan oleh kerelatifan am Einstein, serta alam semesta yang mengembang yang dikawalnya.</p>`,
    cam: { target: [ST.model - 1.0, -0.6, 0], az: 0, el: 4, dist: 32 }, lit: 'quarks', look: {}, scene: 'model',
    fig: "Model Piawai",
  },
  {
    kicker: '7.1', title: "Model Piawai", sub: "kuark, lepton dan pembawa daya",
    body: `
      <p class="lede">Jirim dibuat daripada dua keluarga zarah. <b>Kuark</b> datang dalam enam perisa, dengan cas +2/3 <i>e</i> (atas, cantik, puncak) atau −1/3 <i>e</i> (bawah, ganjil, dasar). Ia tidak pernah kelihatan bersendirian: ia dipegang bersama dalam tiga-tiga (proton, neutron) atau sebagai kuark dan antikuark (pion). <b>Lepton</b> ialah elektron, muon dan tau yang lebih berat, dan tiga neutrino yang hampir tiada jisim. Setiap zarah mempunyai antizarah.</p>
      <p>Daya bertindak dengan menukar <b>boson</b>: foton untuk keelektromagnetan, gluon untuk daya kuat yang mengikat kuark, dan W serta Z untuk daya lemah di sebalik reputan beta. <b>Boson Higgs</b>, ditemui di CERN pada 2012, ialah tanda medan yang memberikan jisim kepada W, Z, kuark dan lepton bercas.</p>
      <p><b>Contoh.</b> Proton ialah uud: cas 2/3 + 2/3 − 1/3 = +1. Neutron ialah udd: 2/3 − 1/3 − 1/3 = 0. Jisim tiga kuark itu jika dicampur hanya kira-kira ${f(M.P_QUARKS, 0)} MeV, ${f(M.P_FRAC * 100, 0)}% daripada 938 MeV proton. Bakinya ialah tenaga medan gluon dan gerakan kuark: kebanyakan jisim anda ialah <i>E</i>/<i>c</i><sup>2</sup> tenaga yang terikat di dalam proton dan neutron.</p>`,
    cam: { target: [ST.model - 1.0, -0.6, 0], az: 0, el: 4, dist: 32 }, lit: 'proton', look: {}, scene: 'model',
    fig: "Proton ialah uud",
  },
  {
    kicker: '7.2', title: "Hukum keabadian", sub: "apa yang mesti diseimbangkan oleh setiap tindak balas",
    body: `
      <p class="lede">Tindak balas yang berlaku ditentukan sebahagian besarnya oleh apa yang mesti diabadikan. Selain tenaga, momentum dan cas elektrik, ini berlaku dalam setiap tindak balas yang pernah diperhatikan:</p>
      <p><b>Nombor baryon</b>: +1 bagi setiap proton, neutron dan zarah tiga-kuark yang lain, −1 bagi setiap antibaryon. <b>Nombor lepton</b>: +1 bagi setiap lepton, −1 bagi setiap antilepton (dan dalam amalan dikira berasingan bagi jenis elektron, muon dan tau, kecuali apabila neutrino berayun).</p>
      <p><b>Contoh.</b> Neutron bebas hidup kira-kira ${M.N_LIFE} s, kemudian mereput:</p>
      <div class="eq">${tex(String.raw`n \to p + e^- + \bar\nu_e, \qquad Q = (939.565 - 938.272 - 0.511)\ \text{MeV} = ${M.N_Q.toFixed(3)}\ \text{MeV}`)}</div>
      <p>Cas: 0 → +1 − 1 + 0. Nombor baryon: 1 → 1. Nombor lepton: 0 → 0 + 1 − 1, sebab itu neutrino mesti <i>anti</i>neutrino.</p>
      <p>Proton boleh membebaskan tenaga dengan menjadi positron dan pion, mengekalkan cas dan tenaga. Ia akan melanggar nombor baryon, dan ia tidak pernah dilihat: tangki air yang diperhatikan selama bertahun-tahun menunjukkan proton bertahan lebih daripada ${f(M.P_LIFE / 1e34, 1)} × 10<sup>34</sup> tahun.</p>`,
    cam: { target: [ST.conserve + 0.2, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'ledger', look: {}, scene: 'conserve',
    fig: "Neutron mereput, dan setiap bilangan seimbang",
  },
  {
    kicker: '7.3', title: "Daya lemah", sub: "bagaimana kuark menukar perisa",
    body: `
      <p class="lede">Reputan beta ialah daya lemah yang bertindak. Di dalam neutron, satu kuark bawah bertukar menjadi kuark atas dengan memancarkan boson W<sup>−</sup>, yang serta-merta menjadi elektron dan antineutrino:</p>
      <div class="eq">${tex(String.raw`d \to u + W^-, \qquad W^- \to e^- + \bar\nu_e`)}</div>
      <p>Neutron (udd) telah menjadi proton (uud). Hanya daya lemah boleh mengubah perisa kuark.</p>
      <p>Mengapa “lemah”? W berjisim besar, ${f(M.MW / 1000, 1)} GeV/<i>c</i><sup>2</sup>, kira-kira 86 kali jisim proton. Daya yang dibawa oleh zarah berjisim <i>m</i> hanya sampai kira-kira ħ/<i>mc</i>, kerana meminjam tenaga <i>mc</i><sup>2</sup> dibenarkan hanya seketika. Bagi W:</p>
      <div class="eq">${tex(String.raw`r \approx \frac{\hbar c}{mc^2} = \frac{197.3\ \text{MeV}\cdot\text{fm}}{${M.MW}\ \text{MeV}} = ${M.RANGE_W.toFixed(4)}\ \text{fm}`)}</div>
      <p>satu perseribu lebar proton. Kedua-dua zarah mesti hampir bersentuhan, menjadikan proses lemah jarang berlaku dan perlahan: maka 15 minit bagi neutron. Yukawa menggunakan penaakulan yang sama pada 1935 untuk meramalkan pion daripada julat daya nuklear kira-kira 1.4 fm: ħ<i>c</i>/1.4 fm ≈ 140 MeV, jisim pion.</p>`,
    cam: { target: [ST.weak - 0.4, 0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'wboson', look: {}, scene: 'weak',
    fig: "Kuark bawah menjadi kuark atas",
  },
  {
    kicker: '7.4', title: "Graviti dan masa", sub: "kerelatifan am, diukur",
    body: `
      <p class="lede"><b>Prinsip kesetaraan</b> Einstein: dalam bilik tertutup yang kecil anda tidak dapat membezakan sama ada anda pegun dalam graviti atau memecut dalam ruang kosong. Maka apa sahaja yang roket memecut lakukan kepada cahaya, graviti juga mesti melakukannya. Cahaya mesti membengkok berhampiran jisim (1.75 saat lengkok di tepi Matahari, dilihat dalam gerhana 1919), dan jam yang lebih rendah dalam graviti mesti berjalan lebih perlahan.</p>
      <p>Berhampiran permukaan Bumi, jam yang lebih tinggi sebanyak <i>h</i> berjalan lebih laju sebanyak</p>
      <div class="eq">${tex(String.raw`\frac{\Delta f}{f} = \frac{gh}{c^2}`)}</div>
      <p><b>Contoh.</b> Pada 1959 Pound dan Rebka menghantar sinar gama ke atas menara Harvard setinggi ${M.PR.h} m: <i>gh</i>/<i>c</i><sup>2</sup> = (9.81)(${M.PR.h})/(${(M.C / 1e8).toFixed(3)} × 10<sup>8</sup>)<sup>2</sup> = ${f(M.PR_SHIFT * 1e15, 2)} × 10<sup>−15</sup>. Mereka mengukurnya, dalam lingkungan 10%.</p>
      <p>GPS memerlukan kedua-dua kerelatifan setiap hari. Jam satelit, 20,200 km di atas, berjalan lebih laju sebanyak ${f(M.GPS_GR, 1)} μs sehari kerana graviti lebih lemah di sana, dan lebih perlahan sebanyak ${f(-M.GPS_SR, 1)} μs kerana ia bergerak pada ${f(M.GPS_V / 1000, 2)} km/s (bab 1). Bersih: +${f(M.GPS_NET, 1)} μs sehari. Tanpa pembetulan, kedudukan akan tersasar kira-kira ${f(M.GPS_KM, 0)} km lebih setiap hari; jam dibina supaya berdetik perlahan untuk mengimbanginya.</p>`,
    cam: { target: [ST.gravity - 0.4, -0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'clocks', look: {}, scene: 'gravity',
    fig: "Jam yang lebih tinggi berjalan lebih laju",
  },
  {
    kicker: '7.5', title: "Alam semesta yang mengembang", sub: "Hukum Hubble dan latar kosmik",
    body: `
      <p class="lede">Pada 1929 Edwin Hubble mendapati galaksi yang jauh semuanya bergerak menjauh, lebih laju apabila lebih jauh:</p>
      <div class="eq">${tex(String.raw`v = H_0\,d, \qquad H_0 \approx ${M.H0}\ \text{km/s per Mpc}`)}</div>
      <p>(1 megaparsek = 3.26 juta tahun cahaya.) Ruang itu sendiri mengembang: setiap jarak bertambah dengan faktor yang sama, jadi setiap galaksi melihat yang lain menjauh, dan tiada pusat.</p>
      <p><b>Contoh.</b> Galaksi sejauh ${M.EX5.d} Mpc menjauh pada (${M.H0})(${M.EX5.d}) = ${M.EX5_V.toLocaleString('en-US')} km/s, anjakan merah <i>z</i> ≈ <i>v</i>/<i>c</i> = ${f(M.EX5_Z, 3)}. Jika pengembangan diputar balik pada kadar ini, segala-galanya bersama ${f(M.HUBBLE_T, 1)} bilion tahun yang lalu iaitu 1/<i>H</i><sub>0</sub>, hampir dengan umur terukur 13.8 bilion tahun: <b>Letupan Besar</b>.</p>
      <p>Alam semesta awal yang panas meninggalkan cahaya. Kira-kira 380,000 tahun selepas Letupan Besar, pada kira-kira 3000 K, ia menjadi lutsinar, dan cahaya itu telah diregangkan kira-kira ${(Math.round((M.CMB_Z + 1) / 100) * 100).toLocaleString("en-US")} kali sejak itu. Ia tiba hari ini sebagai <b>latar gelombang mikro kosmik</b>, jasad hitam yang hampir sempurna pada ${M.CMB_T} K dengan puncak pada ${f(M.CMB_PEAK, 2)} mm (hukum Wien dalam bab 4), ditemui pada 1965.</p>
      <p>Apa yang didedahkan oleh pengembangan itu merendahkan diri kita: jirim biasa hanya kira-kira 5% daripada tenaga alam semesta; jirim gelap kira-kira 27%; dan kira-kira 68% ialah “tenaga gelap”, yang mempercepat pengembangan. Apakah ia, masih tidak diketahui.</p>`,
    cam: { target: [ST.cosmos - 0.3, -0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'hubble', look: {}, scene: 'cosmos',
    fig: "Dua kali lebih jauh, dua kali lebih laju",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  quarks: { text: "Enam kuark: atas dan bawah (generasi pertama), cantik dan ganjil, puncak dan dasar.", facts: s => { const k = M.smIndex(s.c); return [['now', M.QUARKS[k][1]], ['mass', M.QUARKS[k][2]], ['charge', M.QUARKS[k][3]]]; } },
  leptons: { text: "Enam lepton: elektron, muon, tau dan neutrinonya.", facts: s => { const k = M.smIndex(s.c); return [['now', M.LEPTONS[k][1].replace(/<[^>]+>/g, '')], ['mass', M.LEPTONS[k][2]], ['charge', M.LEPTONS[k][3]]]; } },
  bosons: { text: "Pembawa daya dan boson Higgs.", facts: () => M.BOSONS.map(b => [b[1], b[2]]) },
  proton: { text: "Proton: dua kuark atas dan satu bawah, bertukar gluon (merah). Kuark tidak pernah ditemui bersendirian.", facts: () => [['charge', '+1'], ["jisim kuark", `≈ ${M.P_QUARKS.toFixed(0)} MeV`], ['proton', "938.3 MeV"]] },
  neutron: { text: "Neutron bebas. Dalam nukleus stabil ia boleh hidup selama-lamanya; bersendirian, ia mereput.", facts: () => [["hayat min", `${M.N_LIFE} s`]] },
  products: { text: "Proton, elektron dan antineutrino yang menjadi hasil neutron.", facts: () => [['Q', `${M.N_Q.toFixed(3)} MeV`]] },
  ledger: { text: "Cas, nombor baryon dan nombor lepton, sebelum dan selepas: semuanya seimbang.", facts: () => [] },
  forbidden: { text: "Reputan proton kepada positron dan pion: dibenarkan oleh cas dan tenaga, dilarang oleh nombor baryon, tidak pernah diperhatikan.", facts: () => [["hayat proton", `> ${(M.P_LIFE / 1e34).toFixed(1)} × 10³⁴ tahun`]] },
  hadron: { text: "Tiga kuark neutron. Satu kuark bawah (menyala apabila ia berubah) menjadi kuark atas.", facts: s => [['now', M.wkU(s.c) > M.WK.hit ? "uud: proton" : "udd: neutron"]] },
  diagram: { text: "Gambar rajah Feynman bagi reputan itu. Masa mengalir ke atas; setiap bucu mengekalkan cas.", facts: () => [] },
  wboson: { text: "Boson W⁻, membawa cas −1 dari kuark ke elektron dan antineutrino.", facts: () => [['mass', `${(M.MW / 1000).toFixed(1)} GeV`], ['range', `${M.RANGE_W.toFixed(4)} fm`]] },
  tower: { text: "Sinar gama yang dihantar ke atas menara tiba dengan frekuensi lebih rendah, sebanyak gh/c². Regangan dilukis 10¹⁴ kali lebih besar.", facts: () => [['h', `${M.PR.h} m`], ['Δf/f', `${(M.PR_SHIFT * 1e15).toFixed(2)} × 10⁻¹⁵`]] },
  earth: { text: "Bumi, mengikut skala dengan orbit GPS.", facts: () => [['radius', "6371 km"]] },
  orbit: { text: "Orbit satelit GPS, 26,560 km dari pusat Bumi.", facts: () => [['speed', `${(M.GPS_V / 1000).toFixed(2)} km/s`], ['period', `${M.GPS_T.toFixed(2)} h`]] },
  clocks: { text: "Berapa banyak jam GPS memperoleh berbanding jam di darat setiap hari.", facts: () => [["graviti (RA)", `+${M.GPS_GR.toFixed(1)} μs`], ["laju (RK)", `${M.GPS_SR.toFixed(1)} μs`], ['net', `+${M.GPS_NET.toFixed(1)} μs`]] },
  galaxies: { text: "Galaksi, semuanya merebak berpisah apabila ruang mengembang. Setiap satu melihat corak yang sama.", facts: s => [["faktor skala", M.csA(s.c).toFixed(2)]] },
  arrowsv: { text: "Halaju menjauhi kita, masing-masing berkadar dengan jarak.", facts: () => [] },
  hubble: { text: "Hukum Hubble: halaju mundur melawan jarak, garis lurus berkecerunan H₀.", facts: () => [['H₀', `${M.H0} km/s/Mpc`], ['1/H₀', `${M.HUBBLE_T.toFixed(1)} bilion tahun`], ["pada 100 Mpc", `${M.EX5_V} km/s`]] },
};
