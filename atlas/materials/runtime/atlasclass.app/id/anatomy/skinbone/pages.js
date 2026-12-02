// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const part = s => M.BONE[M.cycle(s, 'longbone', M.BONE.length).k];
const layer = s => M.LAYERS[M.cycle(s, 'skin', 3).k];
const nine = k => M.NINES.find(r => r.key === k);

export const PAGES = [
  {
    kicker: "Bab 2", title: "Kulit, tulang, dan sendi", sub: "sistem integumen dan sistem rangka",
    body: `
      <p class="lede">Kulit menutupi tubuh dan rangka menopangnya. Keduanya adalah organ yang hidup: kulit mengganti permukaannya kira-kira setiap ${M.SKIN_WEEKS} minggu, dan tulang dilarutkan serta dibangun kembali sepanjang hidup.</p>
      <p>Gambar menunjukkan sebuah <b>tulang panjang</b>, yang lebih panjang daripada lebarnya, seperti femur atau humerus, digambar dengan batangnya transparan:</p>
      ${tbl(['part', "apa itu"], M.BONE.map(b => [b.name, b.does]))}
      <p>Tulang tidak hanya menopang tubuh. Tulang melindungi organ (tengkorak, tulang rusuk), bekerja sebagai tuas bagi otot, menyimpan kalsium dan fosfat, menyimpan lemak dalam sumsum kuning, dan membuat sel darah di sumsum merah (hematopoiesis), yang terdapat di tulang spons pada tulang panggul, sternum, ruas tulang belakang, dan ujung tulang panjang.</p>
      <p>Bab ini dimulai dengan kulit dan lapisan-lapisannya, lalu jaringan tulang, cara tulang tumbuh dan dibentuk ulang, rangka sebagai satu kesatuan, dan sendi tempat tulang bertemu.</p>`,
    cam: { target: [ST.longbone, 3.6, 0], az: -10, el: 14, dist: 42 }, lit: 'plate', look: {}, scene: 'longbone',
    fig: "Tulang panjang",
  },
  {
    kicker: '2.1', title: "Lapisan kulit", sub: "epidermis, dermis, dan hipodermis",
    body: `
      <p class="lede">Kulit, dengan rambut, kuku, dan kelenjarnya, adalah sistem integumen, organ terbesar tubuh. Kulit punya dua lapisan di atas lapisan ketiga yang menambatkannya.</p>
      <ul>
        <li><b>Epidermis</b> adalah epitel pipih berlapis berkeratin, tanpa pembuluh darah. Selnya, <b>keratinosit</b>, lahir lewat pembelahan di lapisan terdalam dan terdorong naik ke permukaan, terisi protein keras keratin dan mati dalam perjalanannya. Gambar menunjukkan sel-sel itu naik dan memipih.</li>
        <li><b>Dermis</b> adalah jaringan ikat yang kaya serabut kolagen dan elastin, tempat pembuluh darah, saraf, reseptor sentuhan, folikel rambut, serta kelenjar keringat dan kelenjar minyak.</li>
        <li><b>Hipodermis</b> (lapisan subkutan), di bawah kulit sebenarnya, sebagian besar berupa lemak: ia menyekat panas, menyimpan energi, dan menambatkan kulit pada otot di bawahnya.</li>
      </ul>
      ${tbl(["stratum (dari atas ke bawah)", "isinya"], M.STRATA.map(x => [x.name, x.is]))}
      <p>Kulit tipis, yang menutupi sebagian besar tubuh, punya empat strata; kulit tebal pada telapak tangan dan telapak kaki punya lima, dengan tambahan stratum lusidum. Stratum korneum terkelupas dan diganti kira-kira setiap ${M.SKIN_WEEKS} minggu.</p>`,
    cam: { target: [ST.skin, 3.6, 0], az: -24, el: 16, dist: 30 }, lit: 'epidermis', look: {}, scene: 'skin',
    fig: "Kulit pada penampang",
  },
  {
    kicker: '2.1', title: "Fungsi kulit, dan luka bakar", sub: "perlindungan, suhu, vitamin D; aturan sembilan",
    body: `
      <p class="lede">Kulit adalah pelindung dari hilangnya air, mikroba, dan sinar ultraviolet, organ indra, dan salah satu cara utama tubuh mengendalikan suhu.</p>
      <ul>
        <li><b>Suhu</b>: saat tubuh panas, <b>kelenjar keringat ekrin</b> mengeluarkan keringat yang mendinginkan saat menguap, dan pembuluh darah dermis melebar untuk melepas panas. Saat dingin, pembuluh itu menyempit.</li>
        <li><b>Melanin</b>, dibuat oleh melanosit di stratum basale, menyerap sinar ultraviolet dan melindungi DNA sel yang membelah. Warna kulit bergantung pada banyaknya melanin yang dibuat, bukan pada banyaknya melanosit.</li>
        <li><b>Vitamin D</b>: sinar ultraviolet B mengubah molekul berbahan dasar kolesterol di kulit menjadi vitamin D, yang dibutuhkan tubuh untuk menyerap kalsium dari makanan.</li>
      </ul>
      ${tbl(['burn', 'reaches'], M.DEGREES.map(d => [d.name, d.reaches]))}
      <p>Seberapa serius luka bakar bergantung pada kedalamannya dan pada seberapa luas permukaan tubuh yang tercakup, yang menentukan banyaknya cairan yang hilang dari pasien. <b>Aturan sembilan</b> memperkirakan luasnya pada orang dewasa: kepala dan leher 9%, setiap lengan 9%, bagian depan dan belakang badan masing-masing 18%, setiap tungkai 18%, perineum 1%, yang berjumlah ${M.NINES_TOTAL}%.</p>
      <p>Gambar membakar seorang pasien hipotetis daerah demi daerah: ${M.CASE.map(k => `${nine(k).name.toLowerCase()} (${nine(k).pc}%)`).join(', ')}, sebesar ${M.casePc(M.CASE.length)}% dari tubuh.</p>`,
    cam: { target: [ST.burns, 4.6, 0], az: -16, el: 8, dist: 30 }, lit: 'burned', look: {}, scene: 'burns',
    fig: "Aturan sembilan",
  },
  {
    kicker: '2.2', title: "Jaringan tulang", sub: "tulang kompak dan tulang spons; osteon; sel tulang",
    body: `
      <p class="lede">Tulang adalah jaringan ikat yang matriksnya telah mengeras: serabut kolagen memberinya kelenturan, dan kristal kalsium fosfat (hidroksiapatit) memberinya kekerasan.</p>
      <ul>
        <li><b>Tulang kompak</b> padat dan membentuk cangkang luar setiap tulang. Satuan penyusunnya adalah <b>osteon</b> (sistem Havers): cincin matriks yang disebut <b>lamela</b> mengelilingi <b>kanal sentral</b> yang membawa pembuluh darah dan saraf. Gambar memotong satu osteon hingga terbuka.</li>
        <li><b>Tulang spons</b> mengisi ujung tulang panjang dan bagian dalam tulang pipih: kisi penopang tipis (trabekula) sepanjang garis tekanan, lebih ringan daripada tulang kompak, dengan sumsum merah di antaranya.</li>
      </ul>
      ${tbl(['cell', 'does'], M.CELLS.map(c => [c.name, c.does]))}
      <p>Osteosit berada di ruang-ruang kecil (lakuna) di antara lamela dan saling terhubung, juga dengan kanal sentral, melalui saluran kecil yang disebut kanalikuli, sehingga zat gizi berpindah dari sel ke sel melewati tulang yang keras.</p>`,
    cam: { target: [ST.osteon, 3.0, 0], az: -14, el: 24, dist: 36 }, lit: 'osteon', look: {}, scene: 'osteon',
    fig: "Osteon, dipotong terbuka",
  },
  {
    kicker: '2.2', title: "Pertumbuhan dan pembentukan ulang tulang", sub: "lempeng epifisis; osteoklas dan osteoblas; kalsium",
    body: `
      <p class="lede">Tulang tidak pernah selesai. Osteoklas melarutkan tulang lama dan osteoblas membentuk tulang baru, sepanjang hidup, sehingga rangka memperbaiki diri dan menyesuaikan diri dengan beban yang diterimanya.</p>
      <p>Gambar menjalankan satu siklus <b>pembentukan ulang</b>: osteoklas (merah) melarutkan sebuah lubang di permukaan dan melepaskan kalsium ke darah; lalu osteoblas (biru) mengisinya dengan matriks baru yang kemudian mengeras. Olahraga yang membebani tubuh menggeser keseimbangan ke arah pembentukan, itulah sebabnya tulang menebal bila dipakai dan menipis bila berbaring lama atau di ruang angkasa.</p>
      <p><b>Pertumbuhan memanjang</b> terjadi pada <b>lempeng epifisis</b>, cakram tulang rawan di antara batang dan ujung tulang. Tulang rawan tumbuh di sisi epifisis dan digantikan oleh tulang di sisi batang. Setelah pubertas, tulang rawan berhenti tumbuh, lempeng digantikan oleh tulang (garis epifisis), dan tulang tidak dapat bertumbuh lagi. Tulang membesar ke samping oleh osteoblas di bawah periosteum.</p>
      <p>Tulang juga merupakan gudang kalsium tubuh, menyimpan sekitar ${M.CA_PC}% kalsium, dan dua hormon memakainya untuk menjaga kalsium darah tetap stabil melalui umpan balik negatif:</p>
      <ul>
        <li>Saat kalsium darah turun, kelenjar paratiroid melepaskan <b>hormon paratiroid (PTH)</b>: osteoklas menjadi lebih aktif dan kalsium berpindah dari tulang ke darah.</li>
        <li>Saat kalsium darah naik, tiroid melepaskan <b>kalsitonin</b>, yang memperlambat osteoklas, sehingga kalsium tetap berada di tulang.</li>
      </ul>`,
    cam: { target: [ST.remodel, 2.8, 0], az: -10, el: 14, dist: 36 }, lit: 'osteoclast', look: {}, scene: 'remodel',
    fig: "Tulang diresorpsi dan dibangun kembali",
  },
  {
    kicker: '2.3', title: "Rangka", sub: "aksial dan apendikular",
    body: `
      <p class="lede">Rangka orang dewasa terdiri atas ${M.BONES.total} tulang, dalam dua divisi.</p>
      <ul>
        <li><b>Rangka aksial</b> (merah), ${M.BONES.axial} tulang, adalah sumbu pusat tubuh: ia menopang kepala dan badan serta melindungi otak, sumsum tulang belakang, dan organ-organ dada.</li>
        <li><b>Rangka apendikular</b> (biru), ${M.BONES.appendicular} tulang, adalah anggota gerak dan <b>gelang</b> yang menghubungkannya: gelang bahu (klavikula dan skapula) untuk lengan, gelang panggul (kedua tulang panggul) untuk tungkai.</li>
      </ul>
      ${tbl(['axial', 'bones'], M.AXIAL)}
      ${tbl(['appendicular', 'bones'], M.APPEND)}
      <p>Tulang juga dikelompokkan menurut bentuknya: <b>panjang</b> (femur, falang), <b>pendek</b> (tulang karpal pergelangan tangan), <b>pipih</b> (sternum, atap tengkorak, tulang rusuk), <b>tak beraturan</b> (ruas tulang belakang), dan <b>sesamoid</b>, tulang yang terbentuk di dalam tendon (patela).</p>
      <p>Bayi baru lahir punya lebih banyak tulang yang terpisah daripada orang dewasa; beberapa di antaranya, seperti tulang tengkorak dan sakrum, menyatu selama pertumbuhan.</p>`,
    cam: { target: [ST.skeleton, 5.2, 0], az: -18, el: 8, dist: 26 }, lit: 'axial', look: {}, scene: 'skeleton',
    fig: "Aksial dan apendikular",
  },
  {
    kicker: '2.4', title: "Sendi", sub: "fibrosa, tulang rawan, dan sinovial; jenis-jenis sendi sinovial",
    body: `
      <p class="lede">Sendi (artikulasi) adalah tempat dua tulang bertemu. Sendi digolongkan menurut apa yang menyatukan tulang, yang sebagian besar menentukan seberapa jauh sendi dapat bergerak.</p>
      ${tbl(["golongan struktural", "tulang disatukan oleh", 'movement', 'example'], M.JOINTS.map(j => [j.name, j.bound, j.moves, j.ex]))}
      <p>Sebagian besar sendi anggota gerak adalah <b>sinovial</b>, dan gambar menekuk salah satunya, sendi engsel seperti lutut. Ujung tulang ditutupi <b>tulang rawan sendi</b> yang halus; <b>kapsul sendi</b> membungkusnya, dilapisi membran sinovial yang mengeluarkan <b>cairan sinovial</b> (biru), yang melumasi sendi dan memberi makan tulang rawan; <b>ligamen</b> menghubungkan tulang dengan tulang dan menjaga sendi tetap stabil.</p>
      ${tbl(["sendi sinovial", "bergerak pada", 'example'], M.SYNOVIAL)}
      <p>Gerakan datang berpasangan yang berlawanan: <b>fleksi</b> memperkecil sudut pada sendi dan <b>ekstensi</b> memperbesarnya; <b>abduksi</b> menggerakkan anggota gerak menjauhi garis tengah tubuh dan <b>adduksi</b> mendekatinya; <b>rotasi</b> memutar tulang pada porosnya sendiri.</p>`,
    cam: { target: [ST.joints, 4.4, 0], az: -64, el: 10, dist: 26 }, lit: 'fluid', look: {}, scene: 'joints',
    fig: "Sendi engsel menekuk",
  },
];

const bonePart = k => ({ text: `${M.BONE.find(b => b.key === k).name}: ${M.BONE.find(b => b.key === k).does}.`, facts: s => [["menyala sekarang", part(s).name]] });
const lay = k => ({ text: `${M.LAYERS.find(l => l.key === k).name}: ${M.LAYERS.find(l => l.key === k).is}.`, facts: s => [["menyala sekarang", layer(s).name]] });
const cell = k => ({ text: `${M.CELLS.find(c => c.key === k).name}: ${M.CELLS.find(c => c.key === k).does}.`, facts: s => [['now', M.remStep(M.U(s, 'remodel'))]] });
export const PLATES = {
  diaphysis: bonePart('diaphysis'), epiphysis: bonePart('epiphysis'), plate: bonePart('plate'), cavity: bonePart('cavity'), cartilage: bonePart('cartilage'), periosteum: bonePart('periosteum'),
  epidermis: lay('epidermis'), dermis: lay('dermis'), hypodermis: lay('hypodermis'),
  appendages: { text: "Dermis berisi folikel rambut, otot penegak rambut (arrector pili) yang menegakkan rambut, pembuluh darah, dan reseptor sentuhan.", facts: () => [["kelenjar minyak", "sebasea, bermuara ke dalam folikel"]] },
  sweat: { text: "Kelenjar keringat ekrin: gulungan di dermis dan saluran ke permukaan. Keringat yang menguap mendinginkan kulit.", facts: () => [["dikendalikan oleh", "hipotalamus, melalui saraf simpatis"]] },
  body9: { text: "Orang dewasa, dibagi menurut aturan sembilan.", facts: () => M.NINES.map(r => [r.name.toLowerCase(), `${r.pc}%`]) },
  burned: { text: "Daerah luka bakar seorang pasien hipotetis, dijumlahkan.", facts: () => [...M.CASE.map(k => [nine(k).name.toLowerCase(), `${nine(k).pc}%`]), ['total', `${M.casePc(M.CASE.length)}%`]] },
  osteon: { text: "Osteon: lamela konsentris di sekitar kanal sentral, dipotong terbuka untuk menunjukkan cincin-cincinnya.", facts: () => [["lamela digambar", M.LAMELLAE], ["ditemukan pada", "tulang kompak"]] },
  canal: { text: "Kanal sentral: pembuluh darah dan saraf yang memanjang sepanjang osteon.", facts: () => [["disambung oleh", "kanal perforans, melintang"]] },
  osteocyte: cell('osteocyte'), osteoclast: cell('osteoclast'), osteoblast: cell('osteoblast'),
  flow: { text: "Darah mengalir melalui kanal sentral.", facts: () => [["mencapai osteosit", "melalui kanalikuli"]] },
  surface: { text: "Permukaan tulang yang sedang dibentuk ulang: tulang lama dilarutkan, tulang baru (biru) disusun.", facts: s => [['now', M.remStep(M.U(s, 'remodel'))]] },
  calcium: { text: "Ion kalsium yang dibebaskan oleh resorpsi masuk ke darah. PTH mempercepat ini saat kalsium darah rendah.", facts: () => [["tulang menyimpan", `sekitar ${M.CA_PC}% kalsium tubuh`]] },
  axial: { text: `Rangka aksial: ${M.BONES.axial} tulang.`, facts: () => M.AXIAL.map(([a, b]) => [a, b]) },
  appendicular: { text: `Rangka apendikular: ${M.BONES.appendicular} tulang.`, facts: () => M.APPEND.map(([a, b]) => [a, b]) },
  femurJ: { text: "Tulang bagian atas sendi.", facts: () => [["berujung pada", "kondilus yang ditutupi tulang rawan"]] },
  tibiaJ: { text: "Tulang bagian bawah, berayun pada engsel.", facts: s => [['flexion', `${Math.round(M.flexAt(M.U(s, 'joints')))}°`]] },
  cartilageJ: { text: "Tulang rawan sendi: tulang rawan hialin yang halus tanpa pembuluh darah, diberi makan oleh cairan sinovial.", facts: () => [["aus pada", 'osteoarthritis']] },
  capsule: { text: "Kapsul sendi: lapisan luar berserat dan membran sinovial di dalamnya.", facts: () => [['encloses', "rongga sendi"]] },
  fluid: { text: "Cairan sinovial: lapisan tipis yang licin sehingga permukaan tulang rawan dapat meluncur.", facts: () => [["dibuat oleh", "membran sinovial"]] },
  ligament: { text: "Ligamen menghubungkan tulang dengan tulang dan mencegah sendi bergerak ke arah yang salah.", facts: () => [["tendon, sebaliknya", "menghubungkan otot dengan tulang"]] },
};
