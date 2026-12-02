// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Bab 5", title: "Sitorangka", sub: "filamen, ketakstabilan dinamik dan motor",
    body: `
      <p class="lede">Sel mempunyai rangka, tetapi bukan yang tetap. Tiga jenis filamen protein dibina dan dibongkar secara berterusan, membolehkan sel mengekalkan bentuknya, mengubahnya, merayap, membahagi, dan mengangkut benda dari satu tempat ke tempat lain.</p>
      <p>Dua daripadanya, filamen aktin dan mikrotubul, berkutub dan dinamik, dan protein motor berjalan di sepanjangnya. Yang ketiga, filamen perantaraan, ialah tali yang menahan regangan. Bab ini membina setiap satu daripada subunitnya, kemudian meletakkan motor padanya.</p>`,
    cam: { target: [ST.fil, 0.2, 0], az: -18, el: 10, dist: 26 }, lit: 'mt', look: {}, scene: 'fil',
    fig: "Tiga filamen, mengikut skala",
  },
  {
    kicker: '5.1', title: "Tiga filamen", sub: "aktin, filamen perantaraan, mikrotubul",
    body: `
      <p class="lede">Setiap filamen ialah polimer satu jenis subunit protein, dipegang oleh banyak ikatan lemah, maka subunit boleh ditambah dan hilang pada hujung tanpa memecahkan filamen di tengah.</p>
      <table class="data">
        <tr><th>filamen</th><th>lebar</th><th>subunit</th><th>berkutub</th><th>motor</th></tr>
        ${M.FILAMENTS.map(x => `<tr><td>${x.name}</td><td>${x.d} nm</td><td>${x.sub}</td><td>${x.polar}</td><td>${x.motor}</td></tr>`).join('')}
      </table>
      <p><b>Filamen aktin</b> ialah dua untai aktin globul yang dipintal mengelilingi satu sama lain, ${M.ACTIN_RISE} nm bagi setiap subunit sepanjang filamen: kira-kira ${big(M.ACTIN_PER_UM)} subunit dalam satu mikrometer. Ia membentuk korteks di bawah membran plasma, mikrovilus, tepi hadapan sel yang merayap, dan gelang kontraktil yang membahagikannya.</p>
      <p><b>Mikrotubul</b> ialah tiub berongga yang terdiri daripada ${M.MT.pf} protofilamen, masing-masing satu baris dimer αβ-tubulin sepanjang ${M.MT.dimer} nm. Satu mikrometer memuatkan ${M.MT.pf} × 1,000/${M.MT.dimer} = ${big(M.MT_PER_UM)} dimer. Setiap dimer menghala ke arah yang sama, β-tubulin ke arah <b>hujung tambah</b>, maka tiub itu berkutub. Ia memancar daripada sentrosom, membentuk gelendong mitosis, dan menjadi landasan pengangkutan jarak jauh.</p>
      <p><b>Filamen perantaraan</b> ialah tali protein gelung berpintal yang panjang, disusun berselang supaya tali itu tiada kekutuban dan tiada motor. Ia paling kuat: keratin dalam kulit dan rambut, neurofilamen dalam akson, dan lamin nukleus di bawah sampul nukleus. Mutasi dalam keratin 5 atau 14 menjadikan kulit pada epidermolisis bulosa simpleks melepuh apabila disentuh; mutasi dalam lamin A menyebabkan progeria.</p>`,
    cam: { target: [ST.fil, 0.2, 0], az: -10, el: 8, dist: 25 }, lit: 'mt', look: {}, scene: 'fil',
    fig: "Aktin, filamen perantaraan, mikrotubul",
  },
  {
    kicker: '5.2', title: "Pemasangan aktin", sub: "kepekatan genting dan treadmilling",
    body: `
      <p class="lede">Hujung filamen mendapat subunit pada kadar berkadar dengan kepekatan monomer bebas <i>c</i>, dan kehilangannya pada kadar tetap. Bezanya ialah kelajuan ia tumbuh:</p>
      <div class="eq">${tex(String.raw`\frac{dn}{dt} = k_{\text{on}}\,c - k_{\text{off}}, \qquad C_c = \frac{k_{\text{off}}}{k_{\text{on}}}`)}</div>
      <p>Di atas <b>kepekatan genting</b> <i>C</i><sub>c</sub> hujung itu tumbuh; di bawahnya, ia mengecut. Bagi ATP-aktin (Pollard, 1986):</p>
      <table class="data">
        <tr><th>hujung</th><th><i>k</i><sub>on</sub> (µM⁻¹ s⁻¹)</th><th><i>k</i><sub>off</sub> (s⁻¹)</th><th><i>C</i><sub>c</sub></th></tr>
        <tr><td>tambah (berduri)</td><td>${M.ENDS.plus.kon}</td><td>${M.ENDS.plus.koff}</td><td>${f(M.CC_PLUS, 2)} µM</td></tr>
        <tr><td>tolak (runcing)</td><td>${M.ENDS.minus.kon}</td><td>${M.ENDS.minus.koff}</td><td>${f(M.CC_MINUS, 2)} µM</td></tr>
      </table>
      <p>Kedua-dua hujung berbeza kerana subunit menghidrolisis ATPnya sejurus selepas ia bercantum. Antara kedua-dua kepekatan genting, hujung tambah tumbuh manakala hujung tolak mengecut. Pada satu kepekatan di antaranya, pertambahan tepat sama dengan kehilangan, dan filamen mengekalkan panjangnya manakala subunitnya mengalir melaluinya: <b>treadmilling</b>.</p>
      <div class="eq">${tex(String.raw`k^+_{\text{on}}c - k^+_{\text{off}} = k^-_{\text{off}} - k^-_{\text{on}}c \;\Rightarrow\; c = \frac{${M.ENDS.plus.koff} + ${M.ENDS.minus.koff}}{${M.ENDS.plus.kon} + ${M.ENDS.minus.kon}} = ${f(M.C_TREAD, 2)}\ \mu\text{M}`)}</div>
      <p>dengan setiap hujung menukar ganti ${f(M.FLUX, 2)} subunit sesaat. Dalam sel, protein mengemudi proses ini: profilin membekalkan monomer kepada hujung tambah, kompleks Arp2/3 memulakan cabang pada 70°, formin membina kabel panjang yang tidak bercabang, kofilin memotong filamen ADP yang lama, dan protein penutup menghentikan hujung tambah. Di hadapan sel yang merayap, rangkaian bercabang yang berpolimer melawan membran menolaknya ke hadapan.</p>`,
    cam: { target: [ST.tread, 0.4, 0], az: 0, el: 3, dist: 26 }, lit: 'treadmill', look: {}, scene: 'tread',
    fig: "Kadar setiap hujung, dan treadmilling",
  },
  {
    kicker: '5.3', title: "Ketakstabilan dinamik", sub: "mikrotubul yang tumbuh dan runtuh",
    body: `
      <p class="lede">Mikrotubul tidak menetap pada panjang yang tetap. Ia tumbuh dengan stabil untuk seketika, kemudian tiba-tiba mengecut dengan pantas, dan mungkin diselamatkan dan tumbuh semula. Tim Mitchison dan Marc Kirschner menamakan ini <b>ketakstabilan dinamik</b> pada tahun 1984.</p>
      <p>Pengubahnya ialah GTP. Dimer tubulin bercantum sambil membawa GTP dan menghidrolisisnya sejurus kemudian. Selagi pertumbuhan mengatasi hidrolisis, hujung itu mengekalkan <b>penutup GTP</b> dan kekal lurus. Jika penutup itu hilang, GDP-tubulin di bawahnya, yang cenderung melengkung, mengelupas ke luar dan mikrotubul itu runtuh: satu <b>bencana</b>. Mendapatkan semula penutup ialah satu <b>penyelamatan</b>.</p>
      <p>Kadar lazim dalam sel interfasa adalah kira-kira ${M.DYN.grow} µm/min semasa tumbuh dan ${M.DYN.shrink} µm/min semasa mengecut (rakaman rajah menggunakannya, direka dalam butirannya). Tumbuh pada ${M.DYN.grow} µm/min menambah</p>
      <div class="eq">${tex(String.raw`\frac{${M.DYN.grow}\,000\ \text{nm/min}}{60\ \text{s/min} \times ${M.MT.dimer}\ \text{nm}} \times ${M.MT.pf} = ${big(M.DIMERS_S)}\ \text{dimers per second}`)}</div>
      <p>Kerawakan itulah intinya: mikrotubul daripada sentrosom menyiasat sel ke setiap arah dan hanya bertahan di tempat ada sesuatu yang menstabilkan hujungnya, seperti kinetokor semasa mitosis. Beberapa ubat kanser berfungsi dengan membekukan atau menyekat ini:</p>
      <table class="data">
        <tr><th>ubat</th><th>tindakan</th><th>kegunaan</th></tr>
        ${M.DRUGS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>Sel yang membahagi paling terjejas, kerana gelendong yang tidak dapat mengubah panjangnya tidak dapat menarik kromosom berpisah.</p>`,
    cam: { target: [ST.dyn, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'lengthRecord', look: {}, scene: 'dyn',
    fig: "Hayat satu mikrotubul",
  },
  {
    kicker: '5.4', title: "Protein motor", sub: "kinesin, dinein dan miosin",
    body: `
      <p class="lede">Protein motor menukar ATP menjadi langkah di sepanjang filamen. Setiap satu mengikat landasannya, berubah bentuk apabila ia menghidrolisis ATP, dan melepaskan diri, berulang kali, sentiasa dalam satu arah.</p>
      <table class="data">
        <tr><th>motor</th><th>landasan</th><th>arah</th><th>tugas</th></tr>
        <tr><td>kinesin (kebanyakan)</td><td>mikrotubul</td><td>ke hujung tambah</td><td>keluar sepanjang akson; gelendong</td></tr>
        <tr><td>dinein</td><td>mikrotubul</td><td>ke hujung tolak</td><td>kembali ke badan sel; silia</td></tr>
        <tr><td>miosin</td><td>aktin</td><td>(kebanyakannya) ke hujung tambah</td><td>pengecutan; membawa vesikel</td></tr>
      </table>
      <p><b>Kinesin-1</b> berjalan tangan demi tangan. Kedua-dua kepalanya bergilir: kepala belakang berayun ke hadapan melepasi kepala yang terikat, sejauh 16 nm, manakala kargo maju ${M.KIN.step} nm, tepat satu dimer tubulin, bagi setiap ATP. Pada kira-kira ${M.KIN.speed} µm/s itu bersamaan</p>
      <div class="eq">${tex(String.raw`\frac{${M.KIN.speed * 1000}\ \text{nm/s}}{${M.KIN.step}\ \text{nm per step}} = ${M.STEPS_S}\ \text{steps (and ATP) per second}`)}</div>
      <p>Motor paling penting dalam sel yang panjang. Akson neuron motor di kaki boleh sepanjang ${M.AXON.length / 1000} m, dan hampir semua proteinnya dihasilkan di badan sel. Pengangkutan akson pantas oleh kinesin membawa vesikel kira-kira ${M.AXON.fast} mm sehari: ${f(M.FAST_DAYS)} hari untuk keseluruhan panjang. Pengangkutan perlahan protein sitorangka, kira-kira ${M.AXON.slow} mm sehari, mengambil masa kira-kira ${f(M.SLOW_YEARS)} tahun.</p>
      <p>Satu kinesin boleh mengambil kira-kira seratus langkah sebelum tertanggal, maka satu motor boleh membawa vesikel sejauh beberapa mikrometer di sepanjang mikrotubul. Dinein, yang lebih besar dan kurang teratur, selalunya bekerja berpasukan.</p>`,
    cam: { target: [ST.kin, 0.6, 0], az: -10, el: 8, dist: 25 }, lit: 'kinesin', look: {}, scene: 'kin',
    fig: "Kinesin berjalan ke hujung tambah",
  },
  {
    kicker: '5.5', title: "Silia", sub: "aksonem 9 + 2",
    body: `
      <p class="lede">Silia dan flagela ialah cemeti mikrotubul. Terasnya, <b>aksonem</b>, sama dalam protista, sperma dan saluran udara: ${M.CIL.doublets} mikrotubul dublet mengelilingi sepasang pusat, susunan “9 + 2”.</p>
      <p>Setiap dublet membawa baris lengan <b>dinein aksonem</b> yang berjalan pada dublet bersebelahan ke arah hujung tolaknya. Jika dublet itu bebas, ia akan menggelongsor melepasi satu sama lain; kerana dipaut oleh neksin dan ditambat pada pangkal, ia tidak boleh, maka gelongsor menjadi lenturan. Lenturan pada sisi yang berselang-seli membentuk denyutan: hayunan kuasa yang tegang dan hayunan pemulihan yang melengkung.</p>
      <p>Sel yang melapik saluran udara mempunyai kira-kira ${M.CILIA_PER_CELL} silia yang berdenyut kira-kira ${M.CIL.beat} kali sesaat, dalam gelombang, menyapu lapisan mukus beserta habuk dan bakteria yang terperangkap ke atas ke arah kerongkong.</p>
      <p>Dalam <b>diskinesia silia primer</b> (sindrom Kartagener) lengan dinein cacat. Pesakit mengalami jangkitan sinus dan paru-paru kronik, lelaki biasanya mandul kerana spermanya tidak dapat berenang, dan kira-kira separuh mempunyai organ pada sisi imej cermin (situs inversus), kerana silia dalam embrio awal menentukan sisi mana kiri.</p>
      <p>Hampir setiap sel manusia juga mempunyai satu <b>silium primer</b> (9 + 0, tiada pasangan pusat, tiada motor) yang tidak berdenyut tetapi menderia: ia mengumpul reseptor untuk isyarat seperti Hedgehog, dan dalam tubul ginjal ia menderia aliran. Kecacatannya menyebabkan penyakit ginjal polisistik.</p>`,
    cam: { target: [ST.cil, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'axoneme', look: {}, scene: 'cil',
    fig: "Aksonem dan satu denyutan",
  },
];

export const PLATES = {
  actin: { text: "Dua untai subunit aktin dipintal mengelilingi satu sama lain, hujung tambah (berduri) di sebelah kanan.", facts: () => [['width', "7 nm"], ["bagi setiap µm", `≈ ${big(M.ACTIN_PER_UM)} subunit`]] },
  ifil: { text: "Lapan tetramer gelung berpintal dililit menjadi tali: tiada kekutuban, tiada motor, kekuatan tegangan yang hebat.", facts: () => [['width', "10 nm"], ['examples', "keratin, vimentin, lamin"]] },
  mt: { text: "Tiga belas protofilamen αβ-tubulin (α kelabu, β putih) mengelilingi teras berongga, hujung tambah di sebelah kanan.", facts: () => [['width', "25 nm"], ['protofilaments', `${M.MT.pf}`], ["dimer bagi setiap µm", big(M.MT_PER_UM)]] },
  plusEnd: { text: "Kadar pertumbuhan hujung berduri melawan ATP-aktin bebas: cepat bercantum dan cepat tertanggal, kepekatan genting yang rendah.", facts: () => [['k_on', `${M.ENDS.plus.kon} µM⁻¹s⁻¹`], ['k_off', `${M.ENDS.plus.koff} s⁻¹`], ["Cc", `${f(M.CC_PLUS, 2)} µM`]] },
  minusEnd: { text: "Hujung runcing: bercantum lebih perlahan, kepekatan genting yang lebih tinggi.", facts: () => [['k_on', `${M.ENDS.minus.kon} µM⁻¹s⁻¹`], ['k_off', `${M.ENDS.minus.koff} s⁻¹`], ["Cc", `${f(M.CC_MINUS, 2)} µM`]] },
  treadmill: { text: "Pada kepekatan treadmilling, satu subunit (merah, ATP-aktin) bercantum pada hujung tambah setiap kali satu meninggalkan hujung tolak: filamen mengekalkan panjangnya dan bergerak.", facts: () => [['concentration', `${f(M.C_TREAD, 2)} µM`], ['flux', `${f(M.FLUX, 2)} subunits/s`]] },
  centrosome: { text: "Sentrosom: sepasang sentriol dalam awan kompleks cincin γ-tubulin yang memulakan mikrotubul dan memegang hujung tolaknya.", facts: () => [['nucleator', "kompleks cincin γ-tubulin"]] },
  dynMT: { text: "Mikrotubul yang tumbuh dengan penutup GTP (merah); tanpa penutupnya, protofilamen melengkung menjauh dan ia mengecut dengan pantas.", facts: s => { const u = M.phase(s.c, M.DYN.run); return [['state', M.growing(u) ? 'growing' : M.lengthAt(u) > 0 ? 'shrinking' : 'gone'], ['length', `${f(M.lengthAt(u), 2)} µm`]]; } },
  lengthRecord: { text: "Panjangnya sepanjang satu larian: pertumbuhan, satu bencana, pengecutan pantas, satu penyelamatan, pertumbuhan, dan keruntuhan akhir.", facts: () => [['growth', `${M.DYN.grow} µm/min`], ['shrinkage', `${M.DYN.shrink} µm/min`]] },
  track: { text: "Landasan mikrotubul, garisan menandakan setiap dimer tubulin 8 nm.", facts: () => [["hujung tambah", 'right']] },
  kinesin: { text: "Kinesin-1: dua kepala yang disambung oleh batang gelung berpintal; setiap ATP menggerakkan kepala belakang 16 nm dan kargo 8 nm.", facts: s => [["langkah diambil", `${M.kinStepAt(s.c) % 8}`], ['speed', `${M.KIN.speed} µm/s`], ["langkah sesaat", `${M.STEPS_S}`]] },
  cargoVes: { text: "Vesikel dibawa ke arah hujung tambah, seperti dalam pengangkutan akson pantas.", facts: () => [["pengangkutan pantas", `${M.AXON.fast} mm/day`], ["menuruni akson 1 m", `${f(M.FAST_DAYS)} days`]] },
  axoneme: { text: "Sembilan dublet (tubul A dan tubul B) mengelilingi dua mikrotubul tengah, di dalam membran silia.", facts: () => [['pattern', '9 + 2'], ["silium primer", '9 + 0']] },
  dyneinArms: { text: "Lengan dinein luar dan dalam pada setiap dublet berjalan pada yang bersebelahan; dublet yang dipaut melentur dan bukan menggelongsor.", facts: () => [['direction', "ke hujung tolak"]] },
  beat: { text: "Silium bermotil: hayunan kuasa yang lurus, kemudian hayunan pemulihan yang melengkung, menggerakkan mukus.", facts: () => [["denyutan sesaat", `≈ ${M.CIL.beat}`], ["silia bagi setiap sel saluran udara", `≈ ${M.CILIA_PER_CELL}`]] },
};
