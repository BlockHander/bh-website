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
    kicker: "Bab 2", title: "Kulit, tulang dan sendi", sub: "sistem integumen dan sistem rangka",
    body: `
      <p class="lede">Kulit menutup badan dan rangka menyokongnya. Kedua-duanya organ hidup: kulit menggantikan permukaannya kira-kira setiap ${M.SKIN_WEEKS} minggu, dan tulang dilarutkan dan dibina semula sepanjang hayat.</p>
      <p>Rajah ialah <b>tulang panjang</b>, lebih panjang daripada lebarnya, seperti femur atau humerus, dilukis dengan batangnya lut sinar:</p>
      ${tbl(['part', "apa itu"], M.BONE.map(b => [b.name, b.does]))}
      <p>Tulang melakukan lebih daripada menyokong badan. Ia melindungi organ (tengkorak, rusuk), bertindak sebagai tuas untuk otot, menyimpan kalsium dan fosfat, menyimpan lemak dalam sumsum kuning, dan menghasilkan sel darah dalam sumsum merah (hematopoiesis), yang terdapat dalam tulang span pada tulang pinggul, sternum, vertebra dan hujung tulang panjang.</p>
      <p>Bab ini bermula dengan kulit dan lapisannya, kemudian tisu tulang, bagaimana tulang membesar dan diubah suai, rangka secara keseluruhan, dan sendi tempat tulang bertemu.</p>`,
    cam: { target: [ST.longbone, 3.6, 0], az: -10, el: 14, dist: 42 }, lit: 'plate', look: {}, scene: 'longbone',
    fig: "Tulang panjang",
  },
  {
    kicker: '2.1', title: "Lapisan kulit", sub: "epidermis, dermis dan hipodermis",
    body: `
      <p class="lede">Kulit, dengan rambut, kuku dan kelenjarnya, ialah sistem integumen, organ terbesar badan. Ia mempunyai dua lapisan di atas lapisan ketiga yang menambatnya.</p>
      <ul>
        <li><b>Epidermis</b> ialah epitelium skuamus berlapis berkeratin, tanpa salur darah. Selnya, <b>keratinosit</b>, dilahirkan melalui pembahagian dalam lapisan paling dalam dan ditolak ke arah permukaan, dipenuhi protein keras keratin dan mati semasa bergerak. Rajah menunjukkannya naik dan menjadi leper.</li>
        <li><b>Dermis</b> ialah tisu penghubung, kaya dengan gentian kolagen dan elastik, yang mengandungi salur darah, saraf dan reseptor sentuhan, folikel rambut serta kelenjar peluh dan kelenjar minyak.</li>
        <li><b>Hipodermis</b> (lapisan subkutaneus), di bawah kulit sebenar, kebanyakannya lemak: ia menebat, menyimpan tenaga dan menambat kulit pada otot di bawahnya.</li>
      </ul>
      ${tbl(["stratum (atas ke bawah)", "apa yang ada di situ"], M.STRATA.map(x => [x.name, x.is]))}
      <p>Kulit nipis, pada kebanyakan bahagian badan, mempunyai empat stratum; kulit tebal pada tapak tangan dan tapak kaki mempunyai lima, dengan tambahan stratum lusidum. Stratum korneum tertanggal dan diganti kira-kira setiap ${M.SKIN_WEEKS} minggu.</p>`,
    cam: { target: [ST.skin, 3.6, 0], az: -24, el: 16, dist: 30 }, lit: 'epidermis', look: {}, scene: 'skin',
    fig: "Kulit dalam keratan",
  },
  {
    kicker: '2.1', title: "Apa yang dilakukan kulit, dan terbakar", sub: "perlindungan, suhu, vitamin D; petua sembilan",
    body: `
      <p class="lede">Kulit ialah sawar terhadap kehilangan air, mikrob dan cahaya ultraungu, organ deria, dan salah satu cara utama badan mengawal suhu.</p>
      <ul>
        <li><b>Suhu</b>: apabila badan panas, <b>kelenjar peluh ekrin</b> merembeskan peluh yang menyejukkan apabila tersejat, dan salur darah dermis melebar untuk membuang haba. Apabila sejuk, salur itu menyempit.</li>
        <li><b>Melanin</b>, dihasilkan oleh melanosit dalam stratum basale, menyerap cahaya ultraungu dan melindungi DNA sel yang membahagi. Warna kulit bergantung pada banyak mana melanin yang dihasilkan, bukan pada bilangan melanosit.</li>
        <li><b>Vitamin D</b>: cahaya ultraungu B menukarkan molekul berasaskan kolesterol dalam kulit menjadi vitamin D, yang diperlukan badan untuk menyerap kalsium daripada makanan.</li>
      </ul>
      ${tbl(['burn', 'reaches'], M.DEGREES.map(d => [d.name, d.reaches]))}
      <p>Betapa seriusnya sesuatu luka terbakar bergantung pada kedalamannya dan berapa banyak permukaan badan yang diliputinya, yang menentukan berapa banyak bendalir yang akan hilang daripada pesakit. <b>Petua sembilan</b> menganggarkan luas pada orang dewasa: kepala dan leher 9%, setiap lengan 9%, depan dan belakang batang badan masing-masing 18%, setiap kaki 18%, perineum 1%, yang berjumlah ${M.NINES_TOTAL}%.</p>
      <p>Rajah membakar pesakit andaian kawasan demi kawasan: ${M.CASE.map(k => `${nine(k).name.toLowerCase()} (${nine(k).pc}%)`).join(', ')}, iaitu ${M.casePc(M.CASE.length)}% daripada badan.</p>`,
    cam: { target: [ST.burns, 4.6, 0], az: -16, el: 8, dist: 30 }, lit: 'burned', look: {}, scene: 'burns',
    fig: "Petua sembilan",
  },
  {
    kicker: '2.2', title: "Tisu tulang", sub: "tulang padat dan tulang span; osteon; sel tulang",
    body: `
      <p class="lede">Tulang ialah tisu penghubung yang matriksnya telah mengeras: gentian kolagen memberinya kelenturan, dan hablur kalsium fosfat (hidroksiapatit) memberinya kekerasan.</p>
      <ul>
        <li><b>Tulang padat</b> ialah tulang yang tumpat dan membentuk cangkerang luar setiap tulang. Unitnya ialah <b>osteon</b> (sistem Havers): gelang matriks yang dipanggil <b>lamela</b> mengelilingi <b>saluran pusat</b> yang membawa salur darah dan saraf. Rajah membelahnya.</li>
        <li><b>Tulang span</b> memenuhi hujung tulang panjang dan bahagian dalam tulang pipih: kekisi tupang nipis (trabekula) sepanjang garisan tegasan, lebih ringan daripada tulang padat, dengan sumsum merah di antaranya.</li>
      </ul>
      ${tbl(['cell', 'does'], M.CELLS.map(c => [c.name, c.does]))}
      <p>Osteosit terletak dalam ruang kecil (lakuna) antara lamela dan mencapai satu sama lain, serta saluran pusat, melalui saluran halus yang dipanggil kanalikuli, jadi nutrien berpindah dari sel ke sel melalui tulang yang keras.</p>`,
    cam: { target: [ST.osteon, 3.0, 0], az: -14, el: 24, dist: 36 }, lit: 'osteon', look: {}, scene: 'osteon',
    fig: "Osteon, dibelah",
  },
  {
    kicker: '2.2', title: "Pertumbuhan dan pengubahsuaian tulang", sub: "plat epifisis; osteoklas dan osteoblas; kalsium",
    body: `
      <p class="lede">Tulang tidak pernah siap. Osteoklas melarutkan tulang lama dan osteoblas membina tulang baharu, sepanjang hayat, jadi rangka membaiki dirinya dan menyesuaikan diri dengan beban yang dikenakan.</p>
      <p>Rajah menjalankan satu kitaran <b>pengubahsuaian</b>: osteoklas (merah) melarutkan lekuk pada permukaan, membebaskan kalsium ke dalam darah; kemudian osteoblas (biru) mengisinya dengan matriks baharu, yang mengeras. Senaman menanggung berat mencondongkan keseimbangan ke arah pembinaan, sebab itulah tulang menebal apabila digunakan dan menipis apabila terlantar atau di angkasa.</p>
      <p><b>Pertumbuhan memanjang</b> berlaku pada <b>plat epifisis</b>, cakera rawan antara batang dan hujung tulang. Rawan membesar di sebelah epifisis dan digantikan oleh tulang di sebelah batang. Selepas akil baligh rawan berhenti membesar, plat digantikan oleh tulang (garis epifisis) dan tulang tidak boleh membesar lagi. Tulang bertambah lebar oleh osteoblas di bawah periosteum.</p>
      <p>Tulang juga simpanan kalsium badan, menyimpan kira-kira ${M.CA_PC}% daripadanya, dan dua hormon mengambil daripadanya untuk mengekalkan kalsium darah yang stabil melalui suap balik negatif:</p>
      <ul>
        <li>Apabila kalsium darah jatuh, kelenjar paratiroid membebaskan <b>hormon paratiroid (PTH)</b>: osteoklas menjadi lebih aktif dan kalsium berpindah dari tulang ke dalam darah.</li>
        <li>Apabila kalsium darah naik, tiroid membebaskan <b>kalsitonin</b>, yang memperlahankan osteoklas, jadi kalsium kekal dalam tulang.</li>
      </ul>`,
    cam: { target: [ST.remodel, 2.8, 0], az: -10, el: 14, dist: 36 }, lit: 'osteoclast', look: {}, scene: 'remodel',
    fig: "Tulang diresorpsi dan dibina semula",
  },
  {
    kicker: '2.3', title: "Rangka", sub: "aksial dan apendikular",
    body: `
      <p class="lede">Rangka orang dewasa mempunyai ${M.BONES.total} tulang, dalam dua bahagian.</p>
      <ul>
        <li><b>Rangka aksial</b> (merah), ${M.BONES.axial} tulang, ialah paksi tengah badan: ia menyokong kepala dan batang badan serta melindungi otak, saraf tunjang dan organ dada.</li>
        <li><b>Rangka apendikular</b> (biru), ${M.BONES.appendicular} tulang, ialah anggota dan <b>gelang</b> yang melekatkannya: gelang pektoral (klavikel dan skapula) untuk lengan, gelang pelvis (dua tulang pinggul) untuk kaki.</li>
      </ul>
      ${tbl(['axial', 'bones'], M.AXIAL)}
      ${tbl(['appendicular', 'bones'], M.APPEND)}
      <p>Tulang juga dikelaskan mengikut bentuk: <b>panjang</b> (femur, falanks), <b>pendek</b> (karpal pergelangan tangan), <b>pipih</b> (sternum, bumbung tengkorak, rusuk), <b>tak sekata</b> (vertebra) dan <b>sesamoid</b>, tulang yang terbentuk dalam tendon (patela).</p>
      <p>Bayi baru lahir mempunyai lebih banyak tulang berasingan daripada orang dewasa; beberapa tulang, seperti tulang tengkorak dan sakrum, bercantum semasa pertumbuhan.</p>`,
    cam: { target: [ST.skeleton, 5.2, 0], az: -18, el: 8, dist: 26 }, lit: 'axial', look: {}, scene: 'skeleton',
    fig: "Aksial dan apendikular",
  },
  {
    kicker: '2.4', title: "Sendi", sub: "berserabut, bertulang rawan dan sinovia; jenis sendi sinovia",
    body: `
      <p class="lede">Sendi (artikulasi) ialah tempat dua tulang bertemu. Sendi dikelaskan mengikut apa yang mengikat tulang bersama, yang sebahagian besarnya menentukan sejauh mana ia boleh bergerak.</p>
      ${tbl(["kelas struktur", "tulang disambung oleh", 'movement', 'example'], M.JOINTS.map(j => [j.name, j.bound, j.moves, j.ex]))}
      <p>Kebanyakan sendi anggota ialah <b>sinovia</b>, dan rajah melenturkan satu, engsel seperti lutut. Hujung tulang ditutup dengan <b>rawan artikular</b> yang licin; <b>kapsul sendi</b> membungkusnya, dilapisi selaput sinovia yang merembeskan <b>bendalir sinovia</b> (biru), yang melincirkan sendi dan menyuap rawan; <b>ligamen</b> menyambung tulang dengan tulang dan mengekalkan kestabilan sendi.</p>
      ${tbl(["sendi sinovia", "bergerak dalam", 'example'], M.SYNOVIAL)}
      <p>Gerakan datang secara berpasangan yang berlawanan: <b>fleksi</b> mengurangkan sudut pada sendi dan <b>ekstensi</b> menambahnya; <b>abduksi</b> menggerakkan anggota menjauhi garis tengah dan <b>adduksi</b> menghampirinya; <b>putaran</b> memusingkan tulang pada paksinya sendiri.</p>`,
    cam: { target: [ST.joints, 4.4, 0], az: -64, el: 10, dist: 26 }, lit: 'fluid', look: {}, scene: 'joints',
    fig: "Sendi engsel melentur",
  },
];

const bonePart = k => ({ text: `${M.BONE.find(b => b.key === k).name}: ${M.BONE.find(b => b.key === k).does}.`, facts: s => [["diterangi sekarang", part(s).name]] });
const lay = k => ({ text: `${M.LAYERS.find(l => l.key === k).name}: ${M.LAYERS.find(l => l.key === k).is}.`, facts: s => [["diterangi sekarang", layer(s).name]] });
const cell = k => ({ text: `${M.CELLS.find(c => c.key === k).name}: ${M.CELLS.find(c => c.key === k).does}.`, facts: s => [['now', M.remStep(M.U(s, 'remodel'))]] });
export const PLATES = {
  diaphysis: bonePart('diaphysis'), epiphysis: bonePart('epiphysis'), plate: bonePart('plate'), cavity: bonePart('cavity'), cartilage: bonePart('cartilage'), periosteum: bonePart('periosteum'),
  epidermis: lay('epidermis'), dermis: lay('dermis'), hypodermis: lay('hypodermis'),
  appendages: { text: "Dermis mengandungi folikel rambut, otot erektor pili yang menegakkan rambut, salur darah dan reseptor sentuhan.", facts: () => [["kelenjar minyak", "sebum, terbuka ke dalam folikel"]] },
  sweat: { text: "Kelenjar peluh ekrin: gegelung dalam dermis dan duktus ke permukaan. Peluh yang tersejat menyejukkan kulit.", facts: () => [["dikawal oleh", "hipotalamus, melalui saraf simpatetik"]] },
  body9: { text: "Orang dewasa, dibahagikan mengikut petua sembilan.", facts: () => M.NINES.map(r => [r.name.toLowerCase(), `${r.pc}%`]) },
  burned: { text: "Kawasan terbakar pada pesakit andaian, dijumlahkan.", facts: () => [...M.CASE.map(k => [nine(k).name.toLowerCase(), `${nine(k).pc}%`]), ['total', `${M.casePc(M.CASE.length)}%`]] },
  osteon: { text: "Osteon: lamela sepusat mengelilingi saluran pusat, dibelah untuk menunjukkan gelang.", facts: () => [["lamela dilukis", M.LAMELLAE], ["terdapat dalam", "tulang padat"]] },
  canal: { text: "Saluran pusat: salur darah dan saraf yang memanjang sepanjang osteon.", facts: () => [["disambung oleh", "saluran menembusi, melintang"]] },
  osteocyte: cell('osteocyte'), osteoclast: cell('osteoclast'), osteoblast: cell('osteoblast'),
  flow: { text: "Darah bergerak melalui saluran pusat.", facts: () => [["sampai ke osteosit", "melalui kanalikuli"]] },
  surface: { text: "Permukaan tulang sedang diubah suai: tulang lama dilarutkan, tulang baharu (biru) dibina.", facts: s => [['now', M.remStep(M.U(s, 'remodel'))]] },
  calcium: { text: "Ion kalsium yang dibebaskan oleh resorpsi masuk ke dalam darah. PTH mempercepatkannya apabila kalsium darah rendah.", facts: () => [["tulang menyimpan", `kira-kira ${M.CA_PC}% kalsium badan`]] },
  axial: { text: `Rangka aksial: ${M.BONES.axial} tulang.`, facts: () => M.AXIAL.map(([a, b]) => [a, b]) },
  appendicular: { text: `Rangka apendikular: ${M.BONES.appendicular} tulang.`, facts: () => M.APPEND.map(([a, b]) => [a, b]) },
  femurJ: { text: "Tulang atas sendi.", facts: () => [["berakhir dengan", "kondil bertutup rawan"]] },
  tibiaJ: { text: "Tulang bawah, berayun pada engsel.", facts: s => [['flexion', `${Math.round(M.flexAt(M.U(s, 'joints')))}°`]] },
  cartilageJ: { text: "Rawan artikular: rawan hialin yang licin tanpa salur darah, disuap oleh bendalir sinovia.", facts: () => [["haus dalam", 'osteoarthritis']] },
  capsule: { text: "Kapsul sendi: lapisan luar berserabut dan selaput sinovia di dalam.", facts: () => [['encloses', "rongga sendi"]] },
  fluid: { text: "Bendalir sinovia: lapisan nipis yang licin yang membolehkan permukaan rawan menggelongsor.", facts: () => [["dihasilkan oleh", "selaput sinovia"]] },
  ligament: { text: "Ligamen menyambung tulang dengan tulang dan menghalang sendi bergerak ke arah yang salah.", facts: () => [["tendon, sebaliknya", "menyambung otot dengan tulang"]] },
};
