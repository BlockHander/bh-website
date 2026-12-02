// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Bab 5", title: "Sitoskeleton", sub: "filamen, ketidakstabilan dinamis, dan motor",
    body: `
      <p class="lede">Sel punya kerangka, tetapi bukan kerangka yang tetap. Tiga jenis filamen protein dibangun dan dibongkar terus-menerus, sehingga sel dapat mempertahankan bentuknya, mengubahnya, merayap, membelah, dan mengangkut benda dari satu tempat ke tempat lain.</p>
      <p>Dua di antaranya, filamen aktin dan mikrotubulus, bersifat polar dan dinamis, dan protein motor berjalan di sepanjangnya. Yang ketiga, filamen intermediat, adalah tali yang menahan regangan. Bab ini membangun masing-masing dari subunitnya, lalu memasang motor padanya.</p>`,
    cam: { target: [ST.fil, 0.2, 0], az: -18, el: 10, dist: 26 }, lit: 'mt', look: {}, scene: 'fil',
    fig: "Tiga filamen, sesuai skala",
  },
  {
    kicker: '5.1', title: "Tiga filamen", sub: "aktin, filamen intermediat, mikrotubulus",
    body: `
      <p class="lede">Setiap filamen adalah polimer dari satu jenis subunit protein, yang dipegang oleh banyak ikatan lemah, sehingga subunit dapat ditambah dan hilang di ujungnya tanpa memutuskan filamen di tengah.</p>
      <table class="data">
        <tr><th>filamen</th><th>lebar</th><th>subunit</th><th>polar</th><th>motor</th></tr>
        ${M.FILAMENTS.map(x => `<tr><td>${x.name}</td><td>${x.d} nm</td><td>${x.sub}</td><td>${x.polar}</td><td>${x.motor}</td></tr>`).join('')}
      </table>
      <p><b>Filamen aktin</b> adalah dua untai aktin globular yang saling melilit, ${M.ACTIN_RISE} nm per subunit sepanjang filamen: sekitar ${big(M.ACTIN_PER_UM)} subunit dalam satu mikrometer. Filamen ini membentuk korteks di bawah membran plasma, mikrovili, tepi depan sel yang merayap, dan cincin kontraktil yang membelahnya.</p>
      <p><b>Mikrotubulus</b> adalah tabung berongga dari ${M.MT.pf} protofilamen, masing-masing deretan dimer αβ-tubulin sepanjang ${M.MT.dimer} nm. Satu mikrometer memuat ${M.MT.pf} × 1,000/${M.MT.dimer} = ${big(M.MT_PER_UM)} dimer. Setiap dimer menghadap arah yang sama, β-tubulin ke arah <b>ujung plus</b>, sehingga tabung itu polar. Mikrotubulus memancar dari sentrosom, membentuk gelendong mitosis, dan menjadi jalur untuk transpor jarak jauh.</p>
      <p><b>Filamen intermediat</b> adalah tali dari protein kumparan-lilit yang panjang, tersusun berselang sehingga tali itu tidak punya polaritas dan tidak punya motor. Inilah yang terkuat: keratin pada kulit dan rambut, neurofilamen pada akson, dan lamin inti di bawah selubung inti. Mutasi pada keratin 5 atau 14 membuat kulit penderita epidermolisis bulosa simpleks melepuh hanya karena sentuhan; mutasi pada lamin A menyebabkan progeria.</p>`,
    cam: { target: [ST.fil, 0.2, 0], az: -10, el: 8, dist: 25 }, lit: 'mt', look: {}, scene: 'fil',
    fig: "Aktin, filamen intermediat, mikrotubulus",
  },
  {
    kicker: '5.2', title: "Perakitan aktin", sub: "konsentrasi kritis dan treadmilling",
    body: `
      <p class="lede">Ujung filamen memperoleh subunit dengan laju sebanding dengan konsentrasi monomer bebas <i>c</i>, dan kehilangannya dengan laju tetap. Selisihnya adalah seberapa cepat ujung itu tumbuh:</p>
      <div class="eq">${tex(String.raw`\frac{dn}{dt} = k_{\text{on}}\,c - k_{\text{off}}, \qquad C_c = \frac{k_{\text{off}}}{k_{\text{on}}}`)}</div>
      <p>Di atas <b>konsentrasi kritis</b> <i>C</i><sub>c</sub> ujung itu tumbuh; di bawahnya, ia menyusut. Untuk ATP-aktin (Pollard, 1986):</p>
      <table class="data">
        <tr><th>ujung</th><th><i>k</i><sub>on</sub> (µM⁻¹ s⁻¹)</th><th><i>k</i><sub>off</sub> (s⁻¹)</th><th><i>C</i><sub>c</sub></th></tr>
        <tr><td>plus (berduri)</td><td>${M.ENDS.plus.kon}</td><td>${M.ENDS.plus.koff}</td><td>${f(M.CC_PLUS, 2)} µM</td></tr>
        <tr><td>minus (runcing)</td><td>${M.ENDS.minus.kon}</td><td>${M.ENDS.minus.koff}</td><td>${f(M.CC_MINUS, 2)} µM</td></tr>
      </table>
      <p>Kedua ujung berbeda karena subunit menghidrolisis ATP-nya tidak lama setelah bergabung. Di antara kedua konsentrasi kritis, ujung plus tumbuh sementara ujung minus menyusut. Pada satu konsentrasi di antaranya, perolehan tepat sama dengan kehilangan, dan filamen mempertahankan panjangnya sementara subunitnya mengalir melaluinya: <b>treadmilling</b>.</p>
      <div class="eq">${tex(String.raw`k^+_{\text{on}}c - k^+_{\text{off}} = k^-_{\text{off}} - k^-_{\text{on}}c \;\Rightarrow\; c = \frac{${M.ENDS.plus.koff} + ${M.ENDS.minus.koff}}{${M.ENDS.plus.kon} + ${M.ENDS.minus.kon}} = ${f(M.C_TREAD, 2)}\ \mu\text{M}`)}</div>
      <p>dengan setiap ujung memutar ${f(M.FLUX, 2)} subunit per detik. Di dalam sel, protein mengarahkan proses ini: profilin menyuplai monomer ke ujung plus, kompleks Arp2/3 memulai percabangan pada 70°, formin membangun kabel panjang tanpa cabang, kofilin memotong filamen ADP yang tua, dan protein penutup menghentikan ujung plus. Di bagian depan sel yang merayap, jaringan bercabang yang berpolimerisasi menekan membran mendorongnya maju.</p>`,
    cam: { target: [ST.tread, 0.4, 0], az: 0, el: 3, dist: 26 }, lit: 'treadmill', look: {}, scene: 'tread',
    fig: "Laju setiap ujung, dan treadmilling",
  },
  {
    kicker: '5.3', title: "Ketidakstabilan dinamis", sub: "mikrotubulus yang tumbuh dan runtuh",
    body: `
      <p class="lede">Mikrotubulus tidak menetap pada panjang yang tetap. Ia tumbuh dengan stabil beberapa saat, lalu tiba-tiba menyusut dengan cepat, dan dapat diselamatkan lalu tumbuh lagi. Tim Mitchison dan Marc Kirschner menamai hal ini <b>ketidakstabilan dinamis</b> pada 1984.</p>
      <p>Pengalihnya adalah GTP. Dimer tubulin bergabung dengan membawa GTP dan menghidrolisisnya tidak lama kemudian. Selama pertumbuhan melampaui hidrolisis, ujungnya mempertahankan <b>tudung GTP</b> dan tetap lurus. Jika tudung hilang, GDP-tubulin di bawahnya, yang cenderung melengkung, terkelupas ke luar dan mikrotubulus berantakan: sebuah <b>katastrofe</b>. Memperoleh kembali tudung adalah <b>penyelamatan</b>.</p>
      <p>Laju khas pada sel interfase berorde ${M.DYN.grow} µm/menit saat tumbuh dan ${M.DYN.shrink} µm/menit saat menyusut (rekaman pada gambar memakainya, dengan rinciannya dikarang). Tumbuh pada ${M.DYN.grow} µm/menit menambah</p>
      <div class="eq">${tex(String.raw`\frac{${M.DYN.grow}\,000\ \text{nm/min}}{60\ \text{s/min} \times ${M.MT.dimer}\ \text{nm}} \times ${M.MT.pf} = ${big(M.DIMERS_S)}\ \text{dimers per second}`)}</div>
      <p>Keacakan inilah intinya: mikrotubulus dari sentrosom menjajaki sel ke segala arah dan bertahan hanya di tempat ada sesuatu yang menstabilkan ujungnya, seperti kinetokor selama mitosis. Beberapa obat kanker bekerja dengan membekukan atau menghalangi proses ini:</p>
      <table class="data">
        <tr><th>obat</th><th>kerja</th><th>penggunaan</th></tr>
        ${M.DRUGS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>Sel yang membelah paling terpukul, karena gelendong yang tidak dapat mengubah panjangnya tidak dapat menarik kromosom hingga berpisah.</p>`,
    cam: { target: [ST.dyn, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'lengthRecord', look: {}, scene: 'dyn',
    fig: "Kehidupan satu mikrotubulus",
  },
  {
    kicker: '5.4', title: "Protein motor", sub: "kinesin, dinein, dan miosin",
    body: `
      <p class="lede">Protein motor mengubah ATP menjadi langkah di sepanjang filamen. Masing-masing mengikat jalurnya, berubah bentuk ketika menghidrolisis ATP, dan melepaskan diri, berulang kali, selalu ke satu arah.</p>
      <table class="data">
        <tr><th>motor</th><th>jalur</th><th>arah</th><th>tugas</th></tr>
        <tr><td>kinesin (kebanyakan)</td><td>mikrotubulus</td><td>ke ujung plus</td><td>keluar sepanjang akson; gelendong</td></tr>
        <tr><td>dinein</td><td>mikrotubulus</td><td>ke ujung minus</td><td>kembali ke badan sel; silia</td></tr>
        <tr><td>miosin</td><td>aktin</td><td>(kebanyakan) ke ujung plus</td><td>kontraksi; membawa vesikel</td></tr>
      </table>
      <p><b>Kinesin-1</b> berjalan bergantian dengan kedua kepalanya. Kedua kepalanya bergiliran: kepala belakang mengayun ke depan melewati kepala yang terikat, 16 nm, sementara muatan maju ${M.KIN.step} nm, tepat satu dimer tubulin, untuk setiap ATP. Pada sekitar ${M.KIN.speed} µm/s itu berarti</p>
      <div class="eq">${tex(String.raw`\frac{${M.KIN.speed * 1000}\ \text{nm/s}}{${M.KIN.step}\ \text{nm per step}} = ${M.STEPS_S}\ \text{steps (and ATP) per second}`)}</div>
      <p>Motor paling penting pada sel yang panjang. Akson neuron motorik di kaki dapat sepanjang ${M.AXON.length / 1000} m, dan hampir semua proteinnya dibuat di badan sel. Transpor akson cepat oleh kinesin membawa vesikel sekitar ${M.AXON.fast} mm sehari: ${f(M.FAST_DAYS)} hari untuk seluruh panjangnya. Transpor lambat protein sitoskeleton, sekitar ${M.AXON.slow} mm sehari, memakan sekitar ${f(M.SLOW_YEARS)} tahun.</p>
      <p>Satu kinesin dapat melangkah sekitar seratus kali sebelum terlepas, sehingga satu motor dapat membawa vesikel sejauh beberapa mikrometer di sepanjang mikrotubulus. Dinein, yang lebih besar dan kurang teratur, sering bekerja dalam tim.</p>`,
    cam: { target: [ST.kin, 0.6, 0], az: -10, el: 8, dist: 25 }, lit: 'kinesin', look: {}, scene: 'kin',
    fig: "Kinesin berjalan ke ujung plus",
  },
  {
    kicker: '5.5', title: "Silia", sub: "aksonema 9 + 2",
    body: `
      <p class="lede">Silia dan flagela adalah cambuk dari mikrotubulus. Intinya, <b>aksonema</b>, sama pada protista, sperma, dan saluran napas: ${M.CIL.doublets} mikrotubulus ganda di sekeliling sepasang pusat, susunan “9 + 2.”</p>
      <p>Setiap ganda membawa deretan lengan <b>dinein aksonema</b> yang berjalan pada ganda di sebelahnya menuju ujung minusnya. Jika gandanya bebas, mereka akan saling menggeser; karena dihubungkan oleh neksin dan ditambatkan di pangkal, mereka tidak dapat bergeser, sehingga pergeseran menjadi pembengkokan. Tekukan pada sisi yang berselang-seling membuat denyutan: ayunan tenaga yang kaku dan ayunan pemulihan yang melengkung.</p>
      <p>Sel pelapis saluran napas punya sekitar ${M.CILIA_PER_CELL} silia yang berdenyut sekitar ${M.CIL.beat} kali per detik, dalam bentuk gelombang, menyapu lapisan lendir beserta debu dan bakteri yang terperangkap ke arah tenggorokan.</p>
      <p>Pada <b>diskinesia silia primer</b> (sindrom Kartagener) lengan dinein cacat. Pasien mengalami infeksi sinus dan paru kronis, pria biasanya mandul karena spermanya tidak dapat berenang, dan sekitar separuhnya memiliki organ di sisi bayangan cermin (situs inversus), karena silia pada embrio awal menentukan sisi mana yang kiri.</p>
      <p>Hampir setiap sel manusia juga memiliki satu <b>silium primer</b> (9 + 0, tanpa pasangan pusat, tanpa motor) yang tidak berdenyut tetapi mengindra: ia mengumpulkan reseptor untuk sinyal seperti Hedgehog, dan pada tubulus ginjal ia mengindra aliran. Cacat padanya menyebabkan penyakit ginjal polikistik.</p>`,
    cam: { target: [ST.cil, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'axoneme', look: {}, scene: 'cil',
    fig: "Aksonema dan satu denyutan",
  },
];

export const PLATES = {
  actin: { text: "Dua untai subunit aktin yang saling melilit, ujung plus (berduri) di sebelah kanan.", facts: () => [['width', "7 nm"], ["per µm", `≈ ${big(M.ACTIN_PER_UM)} subunit`]] },
  ifil: { text: "Delapan tetramer kumparan-lilit yang dililitkan menjadi tali: tanpa polaritas, tanpa motor, kuat tarik yang besar.", facts: () => [['width', "10 nm"], ['examples', "keratin, vimentin, lamin"]] },
  mt: { text: "Tiga belas protofilamen αβ-tubulin (α abu-abu, β putih) mengelilingi inti berongga, ujung plus di sebelah kanan.", facts: () => [['width', "25 nm"], ['protofilaments', `${M.MT.pf}`], ["dimer per µm", big(M.MT_PER_UM)]] },
  plusEnd: { text: "Laju pertumbuhan ujung berduri terhadap ATP-aktin bebas: cepat menambah dan melepas, konsentrasi kritis rendah.", facts: () => [['k_on', `${M.ENDS.plus.kon} µM⁻¹s⁻¹`], ['k_off', `${M.ENDS.plus.koff} s⁻¹`], ["Cc", `${f(M.CC_PLUS, 2)} µM`]] },
  minusEnd: { text: "Ujung runcing: penambahan lebih lambat, konsentrasi kritis lebih tinggi.", facts: () => [['k_on', `${M.ENDS.minus.kon} µM⁻¹s⁻¹`], ['k_off', `${M.ENDS.minus.koff} s⁻¹`], ["Cc", `${f(M.CC_MINUS, 2)} µM`]] },
  treadmill: { text: "Pada konsentrasi treadmilling, satu subunit (merah, ATP-aktin) bergabung di ujung plus setiap kali satu subunit meninggalkan ujung minus: filamen mempertahankan panjangnya dan bergerak.", facts: () => [['concentration', `${f(M.C_TREAD, 2)} µM`], ['flux', `${f(M.FLUX, 2)} subunits/s`]] },
  centrosome: { text: "Sentrosom: sepasang sentriol dalam awan kompleks cincin γ-tubulin yang memulai mikrotubulus dan memegang ujung minusnya.", facts: () => [['nucleator', "kompleks cincin γ-tubulin"]] },
  dynMT: { text: "Mikrotubulus yang tumbuh dengan tudung GTP (merah); tanpa tudungnya, protofilamen melengkung menjauh dan ia menyusut dengan cepat.", facts: s => { const u = M.phase(s.c, M.DYN.run); return [['state', M.growing(u) ? 'growing' : M.lengthAt(u) > 0 ? 'shrinking' : 'gone'], ['length', `${f(M.lengthAt(u), 2)} µm`]]; } },
  lengthRecord: { text: "Panjangnya sepanjang satu putaran: pertumbuhan, katastrofe, penyusutan cepat, penyelamatan, pertumbuhan, dan keruntuhan terakhir.", facts: () => [['growth', `${M.DYN.grow} µm/min`], ['shrinkage', `${M.DYN.shrink} µm/min`]] },
  track: { text: "Jalur mikrotubulus, garis-garisnya menandai setiap dimer tubulin 8 nm.", facts: () => [["ujung plus", 'right']] },
  kinesin: { text: "Kinesin-1: dua kepala yang dihubungkan tangkai kumparan-lilit; setiap ATP menggerakkan kepala belakang 16 nm dan muatan 8 nm.", facts: s => [["langkah yang diambil", `${M.kinStepAt(s.c) % 8}`], ['speed', `${M.KIN.speed} µm/s`], ["langkah per detik", `${M.STEPS_S}`]] },
  cargoVes: { text: "Vesikel yang dibawa ke arah ujung plus, seperti pada transpor akson cepat.", facts: () => [["transpor cepat", `${M.AXON.fast} mm/day`], ["menyusuri akson 1 m", `${f(M.FAST_DAYS)} days`]] },
  axoneme: { text: "Sembilan ganda (tubulus A dan B) mengelilingi dua mikrotubulus pusat, di dalam membran silia.", facts: () => [['pattern', '9 + 2'], ["silium primer", '9 + 0']] },
  dyneinArms: { text: "Lengan dinein luar dan dalam pada setiap ganda berjalan pada ganda berikutnya; ganda yang terhubung membengkok, bukan bergeser.", facts: () => [['direction', "ke ujung minus"]] },
  beat: { text: "Silium motil: ayunan tenaga yang lurus, lalu ayunan pemulihan yang melengkung, menggerakkan lendir.", facts: () => [["denyut per detik", `≈ ${M.CIL.beat}`], ["silia per sel saluran napas", `≈ ${M.CILIA_PER_CELL}`]] },
};
