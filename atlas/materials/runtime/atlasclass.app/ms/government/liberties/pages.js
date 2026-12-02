// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Dates, cases and numbers come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`, y = v => Math.floor(v);
const R = M.RELIG, B = M.BROWN, S = M.SEATS;
const incTable = `<table class="data"><tr><th>hak</th><th>kes</th><th>tahun</th></tr>${M.INC.filter(r => ['speech', 'press', "kebebasan beragama", 'establishment', "peraturan pengecualian", 'counsel', 'self-incrimination', "memiliki dan membawa senjata", "denda yang keterlaluan"].includes(r.right)).map(r => `<tr><td>${r.right} (${r.am})</td><td><i>${r.kase}</i></td><td>${r.year}</td></tr>`).join('')}</table>`;
const caseList = list => `<table class="data"><tr><th>kes</th><th>tindakan kerajaan</th><th>keputusan</th></tr>${list.map(r => `<tr><td><i>${r.name}</i>, ${r.year}</td><td>${r.act}</td><td>${r.out}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Kebebasan sivil dan hak sivil", sub: "Kanun Hak dan perlindungan sama rata",
    body: `
      <p class="lede">Kebebasan ialah had ke atas apa yang boleh dilakukan kerajaan kepada anda. Hak ialah jaminan bahawa kerajaan akan melayan anda sebagaimana ia melayan semua orang lain.</p>
      <p>Dalam rajah, kerajaan negara menolak ke arah rakyat, satu tindakan demi satu tindakan. Setiap tolakan dihalang oleh salah satu daripada sepuluh tablet: sepuluh pindaan pertama, iaitu <b>Bill of Rights</b>, yang disahkan ${M.RATIFIED}.</p>
      <p><b>Kebebasan sivil</b> ialah perlindungan individu terhadap kerajaan: untuk bersuara, beribadat, menerbitkan, menyimpan senjata, dan dilayan dengan adil apabila dituduh melakukan jenayah. <b>Hak sivil</b> ialah perlindungan terhadap diskriminasi: jaminan, terutamanya dalam <b>Klausa Perlindungan Sama Rata</b> Pindaan Keempat Belas, bahawa undang-undang melayan orang secara sama rata tanpa mengira bangsa, jantina atau kumpulan lain.</p>
      <p>Tiada satu pun yang mutlak. Mahkamah Agung mengimbangi setiap kebebasan dengan ketenteraman dan keselamatan awam, kes demi kes, dan garis itu berubah dari semasa ke semasa. Bab ini membincangkan Pindaan Pertama dan Kedua, bagaimana Bill of Rights mengikat negeri-negeri, hak orang yang dituduh dan privasi, kemudian gerakan yang memenangi hak sivil, undang-undang yang mereka menangi, dan kes tentang perlindungan sama rata serta tindakan afirmatif.</p>`,
    cam: { target: [ST.bill, -1.2, 0.3], az: -10, el: 34, dist: 42 }, lit: 'a1', look: {}, scene: 'bill',
    fig: "Sepuluh had ke atas kerajaan",
  },
  {
    kicker: '3.1', title: "Kanun Hak", sub: "kebebasan yang dimiliki terhadap kerajaan",
    body: `
      <p class="lede">Bill of Rights menyenaraikan perkara yang tidak boleh dilakukan oleh kerajaan negara terhadap individu.</p>
      <p>Golongan Anti-Federalis enggan menerima Perlembagaan tanpanya, dan golongan Federalis menjanjikannya. Kongres Pertama mencadangkan pindaan itu; negeri-negeri mengesahkan sepuluh daripadanya menjelang ${M.RATIFIED}. Klik sebuah tablet untuk membaca apa yang dilindunginya.</p>
      <ul>
        <li><b>I–IV</b>: ekspresi dan agama, senjata, rumah, dan diri seseorang (tiada pemeriksaan dan rampasan yang tidak munasabah).</li>
        <li><b>V–VIII</b>: hak orang yang dituduh: proses wajar, tiada bahaya berganda atau paksaan mengaku sendiri, perbicaraan juri awam yang segera dengan peguam, tiada hukuman kejam dan luar biasa.</li>
        <li><b>IX</b>: menyenaraikan sesetengah hak tidak menafikan hak lain yang dimiliki rakyat. <b>X</b>: kuasa yang tidak diserahkan kepada negara dikhaskan untuk negeri atau rakyat.</li>
      </ul>
      <p>Seperti yang tertulis, Bill of Rights hanya menyekat kerajaan negara: “<i>Kongres</i> tidak boleh membuat undang-undang …”. Mahkamah Agung memutuskan demikian dalam <i>Barron v. Baltimore</i> (1833). Hanya selepas Pindaan Keempat Belas (1868) barulah Mahkamah mula, hak demi hak, mengikat negeri-negeri padanya (3.7).</p>
      <p>Mahkamah melindungi kebebasan ini melalui <b>semakan kehakiman</b>: undang-undang yang melanggarnya dibatalkan. Peperiksaan meminta anda menamakan pindaan yang disentuh oleh sesuatu senario dan menerangkan bagaimana sesuatu kes menerapkannya.</p>`,
    cam: { target: [ST.bill, -1.0, 0.5], az: 12, el: 30, dist: 38 }, lit: 'people', look: {}, scene: 'bill',
    fig: "Sepuluh pindaan pertama",
  },
  {
    kicker: '3.2', title: "Kebebasan beragama", sub: "penubuhan dan pengamalan bebas",
    body: `
      <p class="lede">“Kongres tidak boleh membuat undang-undang yang menetapkan sesuatu agama, atau yang menghalang pengamalan agama dengan bebas.”</p>
      <p>Dua klausa, menarik ke arah bertentangan. <b>Klausa Penubuhan</b> menghalang kerajaan daripada menaja atau mengutamakan agama (“tembok pemisah” Jefferson). <b>Klausa Pengamalan Bebas</b> menghalang kerajaan daripada menghukum amalan agama. Kerajaan mesti kekal dalam lorong di antara keduanya: rajah membawa setiap kes ke tempat Mahkamah meletakkannya.</p>
      ${caseList(R)}
      <p><b><i>Engel v. Vitale</i></b> (wajib): malah doa sukarela yang tidak mengikut mazhab, yang ditulis oleh negeri dan dipimpin di sekolah awam, melanggar Klausa Penubuhan. <b><i>Wisconsin v. Yoder</i></b> (wajib): Wisconsin tidak boleh memaksa ibu bapa Amish mengekalkan anak mereka di sekolah selepas gred lapan; cara hidup Amish mengatasi kepentingan negeri terhadap satu atau dua tahun persekolahan lagi.</p>
      <p>Mahkamah sekian lama menguji penubuhan dengan tiga prong <i>Lemon</i> (tujuan sekular, kesan utama yang tidak memajukan atau menghalang agama, tiada keterlibatan berlebihan). Dalam <i>Kennedy v. Bremerton School District</i> (2022) Mahkamah berkata ia telah “lama meninggalkan <i>Lemon</i>”: klausa itu kini ditafsirkan dengan “merujuk kepada amalan dan pemahaman sejarah.” Buku persediaan mungkin masih mengajar <i>Lemon</i>; kenalinya, dan ketahuilah ia bukan lagi ujian itu.</p>`,
    cam: { target: [ST.relig, -0.9, 0], az: -6, el: 30, dist: 38 }, lit: 'estab', look: {}, scene: 'relig',
    fig: "Antara dua dinding",
  },
  {
    kicker: '3.3', title: "Kebebasan bersuara", sub: "ucapan simbolik, dan ucapan di sekolah",
    body: `
      <p class="lede">Pindaan Pertama melindungi ekspresi, bukan sekadar perkataan: memakai, membakar atau mempamerkan sesuatu untuk menyampaikan pendirian ialah <b>ucapan simbolik</b>.</p>
      <p>Pada Disember 1965 tiga pelajar di Des Moines, Iowa memakai lilitan lengan hitam ke sekolah untuk membantah Perang Vietnam lalu digantung sekolah. Dalam <b><i>Tinker v. Des Moines Independent Community School District</i></b> (${M.TINKER.year}, ${M.TINKER.vote}, wajib) Mahkamah memutuskan penggantungan itu tidak berperlembagaan: “Sukar untuk dikatakan bahawa pelajar atau guru menanggalkan hak perlembagaan mereka terhadap kebebasan bersuara atau berekspresi di pintu pagar sekolah.”</p>
      <p>Pelajar dalam rajah membawa lilitan lengan mereka melalui pintu pagar tanpa berubah. Sekolah hanya boleh menyekat ucapan pelajar jika ia menyebabkan <b>gangguan besar</b> kepada sekolah atau menceroboh hak orang lain; lilitan lengan yang senyap tidak melakukan kedua-duanya.</p>
      <p>Kes-kes kemudian menetapkan had. Sekolah boleh menghukum ucapan lucah di perhimpunan (<i>Bethel v. Fraser</i>, 1986), mengawal akhbar yang ditaja sekolah (<i>Hazelwood v. Kuhlmeier</i>, 1988), dan menghukum ucapan di acara sekolah yang menggalakkan penggunaan dadah haram (<i>Morse v. Frederick</i>, 2007). Di luar kampus, kuasa sekolah lebih lemah (<i>Mahanoy Area School District v. B.L.</i>, 2021).</p>
      <p>Di luar sekolah, membakar bendera sebagai bantahan dilindungi (<i>Texas v. Johnson</i>, 1989, 5–4), begitu juga piket yang penuh kebencian mengenai perkara awam (<i>Snyder v. Phelps</i>, 2011).</p>`,
    cam: { target: [ST.gate, -0.4, 0], az: -22, el: 16, dist: 36 }, lit: 'students', look: {}, scene: 'gate',
    fig: "Melalui pintu pagar sekolah",
  },
  {
    kicker: '3.3', title: "Bila ucapan boleh dihukum", sub: "daripada bahaya jelas dan nyata kepada tindakan tanpa undang-undang yang akan berlaku",
    body: `
      <p class="lede">Ucapan tidak dilindungi secara mutlak. Soalannya ialah di mana garis sempadannya terletak, dan Mahkamah telah mengubahnya.</p>
      <p>Pada 1917, Charles Schenck mengepos risalah yang menggesa lelaki menentang kerahan tenaga tentera dan disabitkan di bawah Espionage Act of 1917. Dalam <b><i>Schenck v. United States</i></b> (1919, wajib) Mahkamah sebulat suara mengekalkan sabitan itu: “The question in every case is whether the words used are used in such circumstances and are of such a nature as to create a <b>clear and present danger</b> that they will bring about the substantive evils that Congress has a right to prevent.” Dan: “The most stringent protection of free speech would not protect a man in falsely shouting fire in a theatre and causing a panic.”</p>
      <p>Ujian itu membolehkan kerajaan menghukum satu zon ucapan yang luas, berwarna merah dalam rajah. Lima puluh tahun kemudian, <b><i>Brandenburg v. Ohio</i></b> (1969) mengecilkannya: menganjurkan keganasan atau pelanggaran undang-undang dilindungi “except where such advocacy is directed to inciting or producing <b>imminent lawless action</b> and is likely to incite or produce such action.” Brandenburg ialah ujian semasa; ujian <i>Schenck</i> ialah sejarah yang peperiksaan minta anda terangkan.</p>
      <p>Ucapan lain tidak pernah dilindungi, atau kurang dilindungi: ancaman sebenar, kecabulan, fitnah, secara bertulis (libel) atau lisan (slander) (bagi pegawai awam, hanya kenyataan palsu yang dibuat dengan “actual malice”, <i>New York Times v. Sullivan</i>, 1964), dan fighting words. Kerajaan juga boleh menetapkan peraturan <b>masa, tempat dan cara</b> yang neutral kandungan, seperti permit untuk perarakan.</p>`,
    cam: { target: [ST.tests, -1.3, 0], az: -8, el: 38, dist: 31 }, lit: 'zone', look: {}, scene: 'tests',
    fig: "Zon itu mengecil",
  },
  {
    kicker: '3.4', title: "Kebebasan akhbar", sub: "tiada sekatan awal",
    body: `
      <p class="lede">Kerajaan boleh menghukum sesetengah perkara selepas ia diterbitkan. Menghalang penerbitan terlebih dahulu, iaitu <b>sekatan terdahulu</b>, hampir tidak pernah dibenarkan.</p>
      <p>Pada ${M.PRESS.dates[0]}, <i>New York Times</i> mula menerbitkan <b>Pentagon Papers</b>, sejarah Perang Vietnam yang dirahsiakan oleh Jabatan Pertahanan. Pada ${M.PRESS.dates[1]}, pentadbiran Nixon memperoleh perintah mahkamah persekutuan untuk menghentikan siri itu, dengan alasan ia membahayakan keselamatan negara. <i>Washington Post</i> turut dibawa ke mahkamah.</p>
      <p>Dalam <b><i>New York Times Co. v. United States</i></b> (${M.PRESS.dates[2]}, ${M.PRESS.vote}, wajib), Mahkamah memutuskan memihak kepada akhbar-akhbar itu dalam pendapat ringkas tanpa tandatangan: “Any system of prior restraints of expression comes to this Court bearing a heavy presumption against its constitutional validity,” dan kerajaan tidak memenuhi beban pembuktiannya yang berat. Dalam rajah, perintah merah turun di antara akhbar dan pembaca, lalu ditarik balik.</p>
      <p>Kes ini berasaskan <i>Near v. Minnesota</i> (1931), yang pertama kali memutuskan bahawa sekatan terdahulu terhadap akhbar tidak berperlembagaan apabila dikenakan oleh negeri. Akhbar yang bebas memberi maklumat kepada pengundi dan menyemak kerajaan (<b>pemerhati</b>), maka Mahkamah meletakkan syarat untuk menghalangnya sangat tinggi; libel dan kemudaratan lain boleh ditangani selepas itu.</p>`,
    cam: { target: [ST.press, -0.8, 0], az: -12, el: 18, dist: 42 }, lit: 'restraint', look: {}, scene: 'press',
    fig: "Satu sekatan, ditarik balik",
  },
  {
    kicker: '3.5', title: "Hak untuk memiliki senjata api", sub: "Heller, McDonald, Bruen, Rahimi",
    body: `
      <p class="lede">“A well regulated Militia, being necessary to the security of a free State, the right of the people to keep and bear Arms, shall not be infringed.”</p>
      <p>Untuk sebahagian besar sejarah AS, Mahkamah jarang membincangkan Pindaan Kedua. Kini empat kes mentakrifkannya; rajah menyalakan setiap petak grid apabila kesnya tiba.</p>
      <ul>
        <li><i>District of Columbia v. Heller</i> (2008, 5–4): hak <b>individu</b> untuk menyimpan pistol di rumah bagi mempertahankan diri, bukan hanya untuk perkhidmatan militia. D.C. ialah wilayah persekutuan, jadi ini mengikat kerajaan nasional.</li>
        <li><b><i>McDonald v. Chicago</i></b> (2010, 5–4, wajib): hak itu diinkorporasikan melalui Pindaan Keempat Belas dan mengikat negeri serta bandar. Larangan pistol Chicago terbatal.</li>
        <li><i>New York State Rifle &amp; Pistol Association v. Bruen</i> (2022, 6–3): hak itu meliputi membawa pistol di tempat awam; New York tidak boleh mensyaratkan “proper cause” untuk lesen. Undang-undang senjata api mesti selaras dengan tradisi sejarah negara dalam mengawal selia senjata api.</li>
        <li><i>United States v. Rahimi</i> (2024, 8–1): mengekalkan undang-undang persekutuan yang melucutkan senjata seseorang di bawah perintah sekatan keganasan rumah tangga. Hak itu tidak tanpa had; had yang mempunyai analogi sejarah kekal (biru dalam rajah).</li>
      </ul>
      <p>Perdebatan ini ialah tema bab dalam bentuk kecil: kebebasan individu berbanding keselamatan awam, dengan Mahkamah menentukan di mana sejarah menarik garisnya.</p>`,
    cam: { target: [ST.guns, -1.4, 0], az: -8, el: 36, dist: 32 }, lit: 'gunright', look: {}, scene: 'guns',
    fig: "Sejauh mana hak itu terpakai",
  },
  {
    kicker: '3.6', title: "Kebebasan dan ketenteraman", sub: "mengimbangi kebebasan dengan keselamatan awam",
    body: `
      <p class="lede">Setiap kes tentang kebebasan sivil menimbang kebebasan individu terhadap kepentingan kerajaan dalam ketenteraman dan keselamatan.</p>
      <p>Rajah ini menjatuhkan kes ke atas penimbang, satu demi satu, pada sebelah yang menang:</p>
      <table class="data"><tr><th>kes</th><th>dipertaruhkan</th><th>menang</th></tr>${M.BAL.map(k => `<tr><td><i>${k.name}</i>, ${k.year}</td><td>${k.t}</td><td>${k.w}</td></tr>`).join('')}</table>
      <p>Berapa banyak wajaran yang diperlukan kerajaan bergantung pada hak tersebut. Undang-undang yang menyekat ucapan berdasarkan kandungannya, atau hak asasi, dikenakan <b>penelitian ketat</b>: ia mesti memenuhi kepentingan yang mendesak melalui cara yang paling sempit. Peraturan neutral kandungan tentang masa, tempat dan cara dikenakan penelitian yang kurang. Bagi Pindaan Kedua, <i>Bruen</i> menggantikan penimbangan sedemikian dengan ujian sejarah dan tradisi.</p>
      <p>Dua perdebatan yang disebut dalam peperiksaan: <b>Pindaan Kelapan</b> dan hukuman mati (dibatalkan seperti yang dilaksanakan ketika itu dalam <i>Furman v. Georgia</i>, 1972; dibenarkan semula di bawah statut baharu dalam <i>Gregg v. Georgia</i>, 1976), dan sama ada peraturan senjata api serta pengumpulan <b>metadata digital</b> oleh kerajaan (Pindaan Kedua dan Keempat) menggalakkan keselamatan awam atau melanggar hak individu.</p>
      <p>Zaman perang dan kecemasan telah mencondongkan keseimbangan ke arah ketenteraman (<i>Schenck</i>; penahanan orang Amerika berketurunan Jepun yang disahkan dalam <i>Korematsu v. United States</i>, 1944). Pada waktu yang lebih tenang, Mahkamah sering bergerak kembali ke arah kebebasan. Peperiksaan meminta anda menerangkan, bagi sesuatu senario, kepentingan mana yang dipihaki oleh sesuatu keputusan dan mengapa.</p>`,
    cam: { target: [ST.balance, 0.4, 0], az: -4, el: 8, dist: 34 }, lit: 'balcase', look: {}, scene: 'balance',
    fig: "Imbangan itu condong",
  },
  {
    kicker: '3.7', title: "Pemerbadanan terpilih", sub: "Hak Asasi (Bill of Rights), dikenakan kepada negeri",
    body: `
      <p class="lede">Pindaan Keempat Belas (1868) menyatakan bahawa tiada negeri boleh “deprive any person of life, liberty, or property, without due process of law.” Melalui fasal itu, Mahkamah telah menggunakan kebanyakan Bill of Rights kepada negeri-negeri, satu hak pada satu masa.</p>
      <p>Proses itu ialah <b>penyatuan terpilih</b>: terpilih kerana Mahkamah mengambil setiap hak secara bergilir, apabila sesuatu kes membangkitkannya, dan menilai sama ada ia asas kepada sistem keadilan Amerika. Rajah ini menjalankan satu tahun merentasi papan; setiap hak menyala apabila kesnya tiba.</p>
      ${incTable}
      <p><i>Gitlow v. New York</i> (1925) memulakannya dengan kebebasan bersuara. Kebanyakan hak prosedur jenayah menyusul pada tahun 1960-an di bawah Mahkamah Warren. <b><i>McDonald v. Chicago</i></b> (2010) menambah hak untuk memegang senjata; <i>Timbs v. Indiana</i> (2019, 9–0) larangan denda berlebihan; <i>Ramos v. Louisiana</i> (2020) juri sebulat suara bagi jenayah berat.</p>
      <p>Beberapa hak tidak pernah disatukan: Pindaan Ketiga (tiada kes yang timbul), pendakwaan juri besar dalam Pindaan Kelima (<i>Hurtado v. California</i>, 1884) dan juri sivil dalam Pindaan Ketujuh. Negeri boleh mendakwa tanpa juri besar dan membicarakan guaman sivil tanpa juri.</p>
      <p>Penyatuan ialah peralihan dalam federalisme: ia membolehkan mahkamah persekutuan membatalkan undang-undang negeri yang melanggar sesuatu kebebasan.</p>`,
    cam: { target: [ST.incorp + 0.4, -0.2, 0], az: 0, el: 2, dist: 44 }, lit: 'incorporated', look: {}, scene: 'incorp',
    fig: "Hak demi hak, terhadap negeri",
  },
  {
    kicker: '3.8', title: "Hak orang yang dituduh", sub: "proses wajar dari penggeledahan hingga hukuman",
    body: `
      <p class="lede">Proses wajar bermaksud kerajaan mesti mengikut prosedur yang adil sebelum mengambil nyawa, kebebasan atau harta sesiapa. Bagi seseorang yang dituduh melakukan jenayah, empat pindaan menyatakan prosedur itu dengan jelas.</p>
      <ul>
        <li><b>Keempat</b>: tiada pemeriksaan dan rampasan yang tidak munasabah. Di bawah <b>peraturan pengecualian</b>, keterangan yang diperoleh secara menyalahi undang-undang tidak boleh digunakan dalam perbicaraan; <i>Mapp v. Ohio</i> (1961) menggunakannya kepada negeri-negeri. Dalam rajah, keterangan itu gugur.</li>
        <li><b>Kelima</b>: tiada sesiapa “shall be compelled in any criminal case to be a witness against himself.” <i>Miranda v. Arizona</i> (1966, 5–4): sebelum soal siasat dalam tahanan, polis mesti memberi amaran kepada suspek tentang hak untuk berdiam diri dan hak mendapat peguam (kad biru).</li>
        <li><b>Keenam</b>: “the Assistance of Counsel.” <b><i>Gideon v. Wainwright</i></b> (1963, 9–0, wajib): Clarence Gideon, yang terlalu miskin untuk mengupah peguam, dibicarakan di Florida atas kesalahan berat tanpa peguam. Mahkamah memutuskan bahawa negeri mesti menyediakan peguam kepada defendan kesalahan berat yang tidak mampu, membatalkan <i>Betts v. Brady</i> (1942). Seorang peguam menyertai tertuduh di perbicaraan.</li>
        <li><b>Kelapan</b>: tiada jaminan atau denda yang berlebihan, dan tiada hukuman yang kejam dan luar biasa.</li>
      </ul>
      <p>Pengecualian juga penting dalam peperiksaan: Mahkamah telah membenarkan pengecualian “niat baik” kepada peraturan pengecualian (<i>United States v. Leon</i>, 1984) dan pengecualian keselamatan awam kepada <i>Miranda</i> (<i>New York v. Quarles</i>, 1984). Masing-masing mengimbangi hak tertuduh dengan keselamatan awam.</p>
      <p>Pindaan Keempat kini merangkumi kehidupan digital: polis lazimnya memerlukan waran untuk memeriksa telefon bimbit yang dirampas semasa tangkapan (<i>Riley v. California</i>, 2014), dan selepas Patriot Act (2001) membenarkan National Security Agency mengumpul metadata telefon secara pukal, USA Freedom Act (2015) menamatkan pengumpulan pukal itu.</p>`,
    cam: { target: [ST.accused, -0.6, 0], az: -10, el: 18, dist: 36 }, lit: 'accused', look: {}, scene: 'accused',
    fig: "Penggeledahan, soal siasat, perbicaraan, hukuman",
  },
  {
    kicker: '3.9', title: "Hak privasi", sub: "Griswold, Roe, Casey dan Dobbs",
    body: `
      <p class="lede">Perkataan “privasi” tidak terdapat dalam Perlembagaan. Sama ada hak privasi terkandung dalam Fasal Proses Wajar ialah salah satu soalan yang paling dipertikaikan oleh Mahkamah.</p>
      <p>Dalam <i>Griswold v. Connecticut</i> (1965), Mahkamah membatalkan larangan terhadap alat perancang kehamilan bagi pasangan suami isteri, kerana mendapati hak privasi dalam “penumbra” beberapa pindaan (I, III, IV, V, IX).</p>
      <p>Hak seperti ini ialah hak <b>tidak tersenarai</b>. Sesetengah hakim berpendapat hak ini tersirat daripada pindaan yang mengandaikannya; yang lain merujuk kepada <b>Pindaan Kesembilan</b>, yang menyatakan bahawa penyenaraian beberapa hak tidak menafikan hak lain yang dimiliki rakyat. Menggunakan Fasal Proses Wajar untuk melindungi hak sedemikian daripada undang-undang yang sewenang-wenangnya ialah <b>proses wajar substantif</b>.</p>
      <p><b><i>Roe v. Wade</i></b> (1973, 7–2) memutuskan bahawa hak privasi, sebahagian daripada “kebebasan” yang dilindungi oleh Fasal Proses Wajar dalam Pindaan Keempat Belas, meliputi keputusan seorang wanita untuk menggugurkan kandungan, dan menetapkan rangka trimester bagi masa negeri boleh mengawalselia. <i>Planned Parenthood v. Casey</i> (1992) mengekalkan teras Roe tetapi menggantikan trimester dengan piawaian <b>beban tidak wajar</b>.</p>
      <p><b>Undang-undang semasa</b>: <i>Dobbs v. Jackson Women’s Health Organization</i> (24 Jun 2022) membatalkan kedua-dua <i>Roe</i> dan <i>Casey</i>, 5–4 bagi persoalan itu (6–3 untuk mengekalkan undang-undang Mississippi). Perlembagaan tidak memberi hak untuk menggugurkan kandungan; persoalan itu dikembalikan kepada rakyat dan wakil mereka yang dipilih. Dalam rajah, perlindungan berwarna merah berakhir pada 2022 dan lima puluh negeri mengambil alih persoalan itu.</p>
      <p>Mulai Musim Gugur 2026, <i>Roe</i> tidak lagi tersenarai dalam kes wajib, tetapi kursus ini masih menyebut <i>Griswold</i>, <i>Roe</i> dan <i>Dobbs</i>: ketahui apa yang diputuskan oleh setiap satu, hujahnya (proses wajar substantif dan privasi), dan bahawa <i>Dobbs</i> membatalkan <i>Roe</i>.</p>`,
    cam: { target: [ST.privacy, -1.0, 0], az: 0, el: 4, dist: 35 }, lit: 'ribbon', look: {}, scene: 'privacy',
    fig: "Satu hak diiktiraf, kemudian dibatalkan",
  },
  {
    kicker: '3.10', title: "Perlindungan sama rata", sub: "Brown v. Board of Education",
    body: `
      <p class="lede">Pindaan Keempat Belas melarang mana-mana negeri “menafikan perlindungan sama rata di sisi undang-undang kepada mana-mana orang dalam bidang kuasanya.” Selama beberapa dekad, Mahkamah mentafsirkan janji itu secara sempit.</p>
      <p>Dalam <i>Plessy v. Ferguson</i> (${B.plessy}, 7–1), Mahkamah mengekalkan undang-undang Louisiana yang mengasingkan gerabak kereta api: kemudahan yang berasingan adalah berperlembagaan jika sama rata. “Berasingan tetapi sama rata” menjadi asas undang-undang bagi pengasingan kaum, berwarna merah dalam rajah.</p>
      <p>NAACP mencabarnya di mahkamah selama beberapa dekad, diketuai oleh Thurgood Marshall. Dalam <b><i>Brown v. Board of Education</i></b> (${B.year}, ${B.vote}, wajib), Ketua Hakim Warren menulis bagi pihak Mahkamah yang sebulat suara: “Kemudahan pendidikan yang berasingan secara semula jadinya tidak sama rata.” Sekolah awam yang diasingkan melanggar Fasal Perlindungan Sama Rata; <i>Plessy</i> dibatalkan bagi pendidikan awam.</p>
      <p>Tembok itu runtuh, tetapi meja-meja bergerak perlahan. Setahun kemudian (<i>Brown II</i>, ${B.ii}), Mahkamah memerintahkan penyahpengasingan “dengan segera yang wajar,” dan banyak negeri Selatan menentangnya bertahun-tahun. Penguatkuasaan memerlukan Presiden (tentera di Little Rock pada 1957), Kongres (Akta Hak Sivil 1964 memotong dana persekutuan kepada sekolah yang diasingkan) dan lebih banyak tuntutan mahkamah.</p>
      <p>Perlindungan sama rata kini melangkaui kaum: pengelasan mengikut kaum dikenakan penelitian ketat, mengikut jantina penelitian pertengahan, dan kebanyakan yang lain hanya memerlukan asas yang munasabah.</p>`,
    cam: { target: [ST.brown, -1.0, 0], az: -10, el: 34, dist: 35 }, lit: 'wall', look: {}, scene: 'brown',
    fig: "Berasingan, kemudian satu bilik",
  },
  {
    kicker: '3.10', title: "Letter from a Birmingham Jail", sub: "hujah sesebuah gerakan untuk tindakan langsung",
    body: `
      <p class="lede">Gerakan sosial menggunakan kebebasan Pindaan Pertama (bersuara, berhimpun, mengemukakan petisyen) untuk menuntut perlindungan sama rata.</p>
      <p>Pada April 1963, Martin Luther King Jr. dipenjarakan kerana mengetuai perarakan di Birmingham, Alabama yang bercanggah dengan perintah mahkamah. Paderi kulit putih telah menerbitkan surat yang menggelar demonstrasi itu “tidak bijak dan tidak kena masa.” King membalas dalam <b>Letter from a Birmingham Jail</b>, bertarikh 16 April 1963 (dokumen wajib):</p>
      <ul>
        <li>“Ketidakadilan di mana-mana ialah ancaman kepada keadilan di mana-mana.”</li>
        <li>“Tindakan langsung tanpa keganasan bertujuan mencipta krisis dan menimbulkan ketegangan sehingga masyarakat yang sentiasa enggan berunding terpaksa menghadapi isu itu.”</li>
        <li>“Kita tahu melalui pengalaman yang perit bahawa kebebasan tidak pernah diberikan dengan rela oleh penindas; ia mesti dituntut oleh yang ditindas.”</li>
        <li>“Seseorang bukan sahaja mempunyai tanggungjawab undang-undang tetapi juga tanggungjawab moral untuk mematuhi undang-undang yang adil. Sebaliknya, seseorang mempunyai tanggungjawab moral untuk tidak mematuhi undang-undang yang tidak adil.”</li>
      </ul>
      <p>Hujahnya: undang-undang pengasingan kaum adalah tidak adil, menunggu telah gagal, jadi <b>pembangkangan sivil</b> secara aman, dengan menerima hukuman secara terbuka, adalah wajar. Dalam peperiksaan, kaitkan Surat itu dengan janji Pindaan Keempat Belas, dengan perlindungan Pindaan Pertama terhadap bantahan, dan dengan undang-undang yang menyusul (3.11).</p>
      <p>Rajah mengikuti rantaiannya: tuntutan gerakan itu (merah) sampai ke Kongres, menjadi undang-undang (biru) dan diuji di Mahkamah. Gerakan lain menggunakan laluan yang sama: gerakan wanita (National Organization for Women, ditubuhkan 1966), gerakan pro-kehidupan dan pro-pilihan, gerakan hak orang kurang upaya, gerakan hak LGBTQ.</p>`,
    cam: { target: [ST.chain - 2.5, -0.4, 0], az: -14, el: 14, dist: 33 }, lit: 'movement', look: {}, scene: 'chain',
    fig: "Gerakan, undang-undang, mahkamah",
  },
  {
    kicker: '3.11', title: "Kerajaan bertindak balas", sub: "undang-undang hak sivil, dan mahkamah",
    body: `
      <p class="lede">Ketiga-tiga cabang kerajaan menjawab gerakan hak sivil: Kongres dengan undang-undang, Presiden dengan penguatkuasaan, mahkamah dengan mengekalkannya.</p>
      <ul>
        <li><b>Akta Hak Sivil 1964</b> (ditandatangani 2 Julai 1964): melarang diskriminasi di tempat awam (Tajuk II), dalam program yang menerima wang persekutuan, dan dalam pekerjaan berdasarkan kaum, warna kulit, agama, jantina atau asal negara (Tajuk VII). Kongres menggunakan <b>kuasa perdagangan</b>nya; Mahkamah mengekalkan Tajuk II dalam <i>Heart of Atlanta Motel v. United States</i> (1964).</li>
        <li><b>Akta Hak Mengundi 1965</b> (6 Ogos 1965), selepas perarakan Selma: menggantung ujian literasi di negeri yang dilindunginya (larangan seluruh negara menyusul pada 1970, dijadikan kekal pada 1975) dan menghantar pemeriksa persekutuan untuk mendaftarkan pengundi. Seksyen 5 menghendaki negeri yang mempunyai sejarah diskriminasi mendapat <b>pra-kelulusan</b> persekutuan sebelum mengubah peraturan mengundi; Seksyen 4(b) menetapkan formula bagi negeri yang terlibat. Dikekalkan dalam <i>South Carolina v. Katzenbach</i> (1966).</li>
        <li><b>Pindaan Kedua Puluh Empat</b> (1964): tiada cukai undi dalam pilihan raya persekutuan.</li>
        <li><b>Title IX</b> Education Amendments 1972: “Tiada seorang pun di Amerika Syarikat boleh, atas dasar jantina, dikecualikan daripada penyertaan, dinafikan manfaat, atau dikenakan diskriminasi di bawah mana-mana program atau aktiviti pendidikan yang menerima bantuan kewangan Persekutuan.”</li>
      </ul>
      <p><b>Undang-undang semasa</b>: dalam <i>Shelby County v. Holder</i> (2013, 5–4), Mahkamah membatalkan formula liputan Seksyen 4(b) kerana sudah lapuk. Seksyen 5 kekal tetapi tidak meliputi mana-mana negeri sehingga Kongres menulis formula baharu, jadi pra-kelulusan telah terhenti.</p>
      <p>Presiden juga bertindak: Eisenhower menghantar tentera untuk mengintegrasikan Little Rock Central High (1957), dan perintah eksekutif telah melarang diskriminasi oleh kontraktor persekutuan.</p>`,
    cam: { target: [ST.chain + 2, -0.4, 0], az: 10, el: 14, dist: 36 }, lit: 'congress', look: {}, scene: 'chain',
    fig: "Tuntutan menjadi undang-undang",
  },
  {
    kicker: '3.12', title: "Hak majoriti dan minoriti", sub: "Proklamasi Pembebasan, dan selepasnya",
    body: `
      <p class="lede">Majoriti memerintah, tetapi Perlembagaan dan mahkamah melindungi minoriti daripada majoriti. Ujian yang paling panjang bagi hal itu ialah kaum.</p>
      <p>Pada 1 Januari 1863, semasa Perang Saudara, Presiden Lincoln mengeluarkan <b>Proklamasi Pembebasan</b> (dokumen wajib). Menggunakan kuasa perangnya sebagai panglima tertinggi, beliau mengisytiharkan bahawa semua orang yang dijadikan hamba di negeri yang ketika itu memberontak “adalah, dan mulai sekarang akan bebas.” Ia hanya terpakai di kawasan yang masih memberontak, bukan di negeri hamba yang setia kepada Kesatuan atau Tennessee yang dikuasai Kesatuan, dan ia hanya boleh dikuatkuasakan apabila tentera Kesatuan mara.</p>
      <p>Untuk menjadikan kebebasan kekal di mana-mana, diperlukan <b>Pindaan Ketiga Belas</b> (1865): “Perhambaan dan kerja paksa tidak boleh wujud di Amerika Syarikat, kecuali sebagai hukuman bagi jenayah yang pihak berkenaan telah disabitkan dengan sewajarnya.” Pindaan Keempat Belas (1868) menjanjikan kewarganegaraan, proses wajar dan perlindungan sama rata; Pindaan Kelima Belas (1870) hak mengundi tanpa mengira kaum.</p>
      <p>Rajah menunjukkan garis masa. Janji-janji itu diikuti oleh <i>Plessy</i> (1896) dan hampir satu abad pengasingan kaum sebelum <i>Brown</i> (1954) dan undang-undang 1964 dan 1965. Hak yang ditulis memerlukan gerakan, Kongres dan Mahkamah untuk menguatkuasakannya.</p>
      <p>Ketegangan antara pemerintahan majoriti dan hak minoriti menjadi benang merah unit ini: <i>Brown</i> membatalkan undang-undang pengasingan yang diluluskan majoriti; <i>Yoder</i> melindungi minoriti agama; <i>Tinker</i> melindungi beberapa pelajar terhadap lembaga sekolah.</p>`,
    cam: { target: [ST.long, -1.2, 0], az: 0, el: 4, dist: 35 }, lit: 'emancipation', look: {}, scene: 'long',
    fig: "Daripada pembebasan kepada undang-undang hak sivil",
  },
  {
    kicker: '3.12', title: "Kaum dan daerah", sub: "Shaw v. Reno",
    body: `
      <p class="lede">Melukis daerah pilihan raya untuk membantu kumpulan minoriti memilih calon mereka melindungi hak minoriti, tetapi mengasingkan pengundi mengikut kaum juga menimbulkan masalah perlindungan sama rata.</p>
      <p>Selepas banci 1990, North Carolina melukis daerah kedua yang majoritinya kulit hitam, iaitu daerah ke-12: panjangnya kira-kira 160 batu dan di beberapa tempat tidak lebih lebar daripada lebuh raya yang diikutinya. Pengundi kulit putih mendakwa. Dalam <b><i>Shaw v. Reno</i></b> (${M.SHAW.year}, ${M.SHAW.vote}, wajib), Mahkamah memutuskan bahawa daerah yang bentuknya sangat ganjil sehingga hanya dapat dijelaskan oleh kaum ialah <b>gerimander kaum</b>, tertakluk kepada penelitian ketat di bawah Fasal Perlindungan Sama Rata.</p>
      <p>Rajah ini ialah sebuah negeri hipotesis dengan ${M.GRID.w * M.GRID.h} precinct, ${pc(M.SH_ALL)} daripadanya kebanyakannya didiami kumpulan minoriti (biru). Daerah yang padat ialah ${pc(M.SH_COMPACT)} biru; daerah yang dilukis mengikut jalur tempat kumpulan itu tinggal ialah ${pc(M.SH_SNAKE)}. Bentuk dan kaum bersama-sama menjadi perkara yang ditanya oleh <i>Shaw</i>.</p>
      <p>Ketegangannya: Voting Rights Act melarang pencairan undi minoriti, yang boleh memerlukan daerah sedemikian, manakala Fasal Perlindungan Sama Rata mengehadkan penggunaan kaum untuk melukisnya. <b>Undang-undang semasa</b>: dalam <i>Louisiana v. Callais</i> (29 April ${M.SHAW.callais}, 6–3) Mahkamah memutuskan daerah kedua Louisiana yang majoritinya kulit hitam ialah gerimander kaum yang tidak berperlembagaan, kerana Seksyen 2 VRA tidak memerlukannya, dan menetapkan syarat yang lebih ketat bagi masa Seksyen 2 memerlukan daerah sedemikian.</p>`,
    cam: { target: [ST.districts, -1.6, 0.6], az: -6, el: 50, dist: 31 }, lit: 'district', look: {}, scene: 'districts',
    fig: "Daerah yang dilukis mengikut kaum",
  },
  {
    kicker: '3.13', title: "Tindakan afirmatif", sub: "daripada Bakke hingga Students for Fair Admissions",
    body: `
      <p class="lede"><b>Tindakan afirmatif</b> ialah dasar yang mengambil kira kaum, asal usul etnik, jantina atau ciri lain untuk membetulkan diskriminasi atau jurang pada masa lalu, atau untuk mempelbagaikan sekolah atau tenaga kerja. Di bawah perlindungan sama rata, Mahkamah telah mengecilkannya dan, bagi kemasukan kolej, menamatkannya.</p>
      <ul>
        <li><i>Regents of the University of California v. Bakke</i> (${S.bakke}): sekolah perubatan University of California, Davis, mengetepikan ${S.reserved} daripada ${S.n} tempatnya untuk program kemasukan khas. <b>Kuota</b> kaum yang tegar melanggar perlindungan sama rata; tetapi kaum boleh menjadi satu faktor antara banyak faktor (kepingan merah pada setiap tempat duduk).</li>
        <li><i>Grutter v. Bollinger</i> (${S.grutter}, 5–4): mengekalkan semakan individu oleh University of Michigan Law School, yang menggunakan kaum sebagai "tambahan" untuk kepelbagaian. Pada hari yang sama, <i>Gratz v. Bollinger</i> membatalkan mata automatik untuk kaum di sekolah sarjana mudanya.</li>
        <li><b>Undang-undang semasa</b>: <i>Students for Fair Admissions v. Harvard</i> dan <i>v. University of North Carolina</i> (29 Jun ${S.sffa}; 6–2 dan 6–3) memutuskan bahawa program kemasukan yang mengambil kira kaum melanggar Fasal Perlindungan Sama Rata (dan Title VI). Universiti masih boleh mempertimbangkan kisah pemohon sendiri tentang bagaimana kaum mempengaruhi hidupnya.</li>
      </ul>
      <p>Dalam rajah, tempat yang diketepikan tenggelam dalam ${S.bakke}, kepingan pada setiap tempat duduk hilang dalam ${S.sffa}. Perdebatan ini mempertemukan kesamaan peluang, pemulihan diskriminasi masa lalu dan kepelbagaian dengan prinsip bahawa kerajaan tidak patut mengelaskan orang mengikut kaum.</p>`,
    cam: { target: [ST.seats, -1.4, 0.4], az: -10, el: 44, dist: 29 }, lit: 'quota', look: {}, scene: 'seats',
    fig: "Satu kelas seramai 100 orang",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const relNow = s => R[M.relAt(M.clk(s, 'relig')).k];
const gunNow = s => M.gunYear(M.clk(s, 'guns'));
const balNow = s => M.BAL[M.balAt(M.clk(s, 'balance')).k];
export const PLATES = {
  ...Object.fromEntries(M.AMEND.map(([n, short, text], i) => [`a${i + 1}`, { text, facts: () => [['amendment', n], ['protects', short.toLowerCase()], ['ratified', M.RATIFIED]] }])),
  gov: { text: "Kerajaan negara. Setiap tolakan biru ialah salah satu tindakannya; setiap satu dihentikan oleh pindaan yang akan dilanggarnya. Kebebasan ialah had ke atas kerajaan.", facts: s => [["sedang bersidang", `Pindaan ${M.AMEND[M.billAt(M.clk(s, 'bill')).k][0]}`]] },
  people: { text: "Individu yang dilindungi oleh Bill of Rights. Melalui Pindaan Keempat Belas, kebanyakan perlindungannya kini juga terpakai terhadap negeri.", facts: () => [['amendments', `${M.AMEND.length}`], ['ratified', M.RATIFIED]] },
  estab: { text: "Kerajaan tidak boleh menaja, membiayai atau memihak kepada agama. Tindakan kerajaan yang melintasi tembok ini dibatalkan.", facts: () => [["kes ditolak di sini", R.filter(r => r.x === -1).map(r => r.name.split(' v. ')[0]).join(', ')], ["ujian semasa", "sejarah dan tradisi (Kennedy, 2022)"]] },
  freeex: { text: "Kerajaan tidak boleh melarang pengamalan agama. Undang-undang neutral yang terpakai kepada semua orang biasanya dibenarkan (Smith); undang-undang yang menyasarkan sesuatu kepercayaan, atau membebankannya tanpa sebab yang cukup kukuh, tidak dibenarkan.", facts: () => [["kes ditolak di sini", R.filter(r => r.x === 1).map(r => r.name.split(' v. ')[0]).join(', ')]] },
  relcases: { text: "Setiap kes di tempat yang diletakkan oleh Mahkamah: pada tembok jika dibatalkan, dalam lorong jika tindakan itu dibenarkan.", facts: s => { const r = relNow(s); return [['case', `${r.name}, ${r.year}`], ['action', r.act], ['ruling', r.out]]; } },
  gate: { text: "Pintu pagar sekolah: pelajar tidak \"menanggalkan hak perlembagaan mereka\" apabila melaluinya, tetapi di dalam, sekolah boleh mengehadkan ucapan yang akan mengganggu sekolah dengan ketara.", facts: () => [['case', `Tinker v. Des Moines, ${M.TINKER.year}`], ['vote', M.TINKER.vote]] },
  students: { text: "Pelajar, ada yang memakai lilitan lengan hitam membantah Perang Vietnam. Lilitan lengan ialah ucapan simbolik, senyap dan pasif: dilindungi.", facts: () => [['armbands', `${M.TINKER.bands.length} of ${M.TINKER.n}`], ['test', "gangguan yang ketara"]] },
  allspeech: { text: "Semua ucapan, dilindungi secara lalai. Di luar zon merah, kerajaan tidak boleh menghukum ucapan kerana mesejnya, betapa menyinggung sekalipun.", facts: () => [["juga tidak dilindungi", "ancaman sebenar, kecabulan, fitnah, kata-kata yang mencetuskan pergaduhan"]] },
  zone: { text: "Ucapan yang boleh dihukum oleh kerajaan kerana bahaya yang ditimbulkannya. Di bawah ujian bahaya jelas dan nyata Schenck, zon itu luas; di bawah Brandenburg, ia hanya meliputi ucapan yang ditujukan kepada dan mungkin menghasilkan tindakan tanpa undang-undang yang akan berlaku serta-merta.", facts: s => { const v = M.testYear(M.clk(s, 'tests')); return [['year', `${y(v)}`], ['test', M.testName(v)]]; } },
  pegs: { text: "Empat jenis ucapan, diletakkan mengikut seberapa dekat ia dengan tindakan tanpa undang-undang sekarang. Apabila zon mengecil, tiga menjadi dilindungi; hanya menghasut orang ramai menyerang kini kekal di dalam.", facts: s => { const r = M.testR(M.testYear(M.clk(s, 'tests'))); return M.PEGS.map(p => [p.t, p.r < r ? 'punishable' : 'protected']); } },
  track: { text: "Penerbitan: dari akhbar kepada pembaca.", facts: s => [['date', M.PRESS.dates[M.pressPhase(M.clk(s, 'press'))]]] },
  restraint: { text: "Sekatan terdahulu: perintah yang melarang penerbitan terlebih dahulu. Ia membawa anggapan kuat terhadap kesahihan perlembagaannya, dan kerajaan mesti memenuhi beban berat untuk mewajarkannya.", facts: () => [['ordered', M.PRESS.dates[1]], ['lifted', M.PRESS.dates[2]]] },
  scotus: { text: "New York Times Co. v. United States: pendapat per curiam ringkas Mahkamah memutuskan kerajaan tidak memenuhi bebannya; penerbitan disambung semula.", facts: () => [['decided', M.PRESS.dates[2]], ['vote', M.PRESS.vote]] },
  gungrid: { text: "Siapa yang diikat oleh hak itu (baris) dan di mana (lajur).", facts: () => [['rows', "persekutuan; negeri dan tempatan"], ['columns', "di rumah; di khalayak ramai"]] },
  gunright: { text: "Tempat Mahkamah memutuskan Pindaan Kedua terpakai, setiap blok naik pada tahun kesnya.", facts: s => { const v = gunNow(s), k = M.gunCase(v); return [['year', `${y(v)}`], ['latest', k ? `${k.name}, ${k.year}` : "belum ada"]]; } },
  gunlimits: { text: "Rahimi (2024) mengekalkan undang-undang persekutuan yang melucutkan senjata orang yang dikenakan perintah sekatan keganasan rumah tangga: peraturan yang mempunyai analogi sejarah dikekalkan.", facts: () => [['case', "United States v. Rahimi, 2024"], ['vote', '8–1']] },
  guntime: { text: "Empat kes yang mentakrifkan Pindaan Kedua moden.", facts: () => M.GUNCASES.map(k => [`${k.name}, ${k.year}`, k.vote]) },
  fulcrum: { text: "Mahkamah menimbang kebebasan dengan ketenteraman dan keselamatan awam. Ke arah mana ia condong bergantung pada hak itu, fakta dan zaman.", facts: s => { const k = balNow(s); return [['case', `${k.name}, ${k.year}`], ['prevailed', k.w]]; } },
  libpan: { text: "Kebebasan individu.", facts: () => [["kes dimenangi di sini", M.BAL.filter(k => k.side === 1).map(k => k.name.split(' v. ')[0]).join(', ')]] },
  ordpan: { text: "Ketenteraman dan keselamatan awam.", facts: () => [["kes dimenangi di sini", M.BAL.filter(k => k.side === -1).map(k => k.name.split(' v. ')[0]).join(', ')]] },
  balcase: { text: "Kes yang kini berada pada neraca, dijatuhkan di sebelah yang menang.", facts: s => { const k = balNow(s); return [['case', `${k.name}, ${k.year}`], ["dipertaruhkan", k.t], ['prevailed', k.w]]; } },
  fourteenth: { text: "Pindaan Keempat Belas, disahkan 1868: \"nor shall any State deprive any person of life, liberty, or property, without due process of law.\" Fasal yang melaluinya Bill of Rights dikenakan kepada negeri.", facts: () => [['ratified', `${M.FOURTEENTH}`]] },
  incorporated: { text: "Setiap hak bermula pada tahun kesnya memutuskan ia mengikat negeri. Terpilih: satu hak pada satu masa, apabila kes timbul.", facts: s => { const v = M.incYear(M.clk(s, 'incorp')), l = M.incLast(v); return [['year', `${y(v)}`], ["dimasukkan (ditunjukkan)", `${M.incCount(v)} of ${M.INC.length}`], ['latest', l ? `${l.right}: ${l.kase}, ${l.year}` : '—']]; } },
  notinc: { text: "Hak yang tidak pernah diperbadankan: ia hanya mengikat kerajaan negara.", facts: () => M.NOT_INC.map(r => [`${r.am}: ${r.right}`, r.why]) },
  path: { text: "Satu kes jenayah, dari pemeriksaan hingga hukuman. Pada setiap peringkat, satu pindaan menjamin proses wajar.", facts: () => M.STAGES.map(st => [st.at, `Pindaan ${st.am}`]) },
  ...Object.fromEntries(M.STAGES.map((st, k) => [`st${k}`, { text: `${st.at[0].toUpperCase() + st.at.slice(1)}: ${st.what}.`, facts: () => [['amendment', st.am], ['case', st.kase]] }])),
  accused: { text: "Orang yang dituduh, dengan bukti yang dirampas secara menyalahi undang-undang (dijatuhkan: peraturan pengecualian), amaran Miranda (kad biru) dan, semasa perbicaraan, peguam yang disediakan oleh negeri.", facts: s => { const st = M.STAGES[M.accStage(M.accAt(M.clk(s, 'accused')).s)]; return [['stage', st.at], ['amendment', st.am], ['case', st.kase]]; } },
  ribbon: { text: "Hak perlembagaan untuk pengguguran, dari Roe (1973) hingga Dobbs (2022): lebih tinggi di bawah rangka trimester Roe, lebih rendah di bawah piawaian beban tidak wajar Casey, yang membenarkan lebih banyak peraturan.", facts: () => [['recognised', "Roe v. Wade, 1973, 7–2"], ['overruled', "Dobbs, 24 Jun 2022"]] },
  griswold: { text: "Griswold v. Connecticut (1965): hak privasi, melindungi penggunaan kontraseptif oleh pasangan suami isteri. Dobbs tidak membatalkannya.", facts: () => [['year', '1965']] },
  privcases: { text: "Empat kes, mengikut urutan.", facts: () => M.PRIV.map(p => [`${p.name}, ${p.year}`, p.t]) },
  states: { text: "Sejak Dobbs, setiap negeri memutuskan melalui undang-undang dan perlembagaannya sendiri.", facts: () => [['states', '50']] },
  wall: { text: "\"Berasingan tetapi sama\": pengasingan oleh undang-undang, dikekalkan dalam Plessy v. Ferguson (1896) dan dibatalkan untuk sekolah awam oleh Brown (1954).", facts: s => { const b = M.brownAt(M.clk(s, 'brown')); return [['now', b.wall < 0.5 ? `Plessy, ${B.plessy}` : `Brown, ${B.year}`], ["Undi Brown", B.vote]]; } },
  rooms: { text: "Dua sekolah untuk dua kumpulan murid; selepas Brown, satu. Penghapusan pengasingan datang perlahan-lahan: \"with all deliberate speed\" (Brown II, 1955).", facts: () => [['pupils', '24'], ["Brown II", `${B.ii}`]] },
  movement: { text: "Gerakan sosial: perarakan, boikot, duduk bantah dan surat, menggunakan Pindaan Pertama untuk menuntut perlindungan sama rata.", facts: s => [['now', M.CHAIN[M.chainAt(M.clk(s, 'chain')).k].move]] },
  congress: { text: "Kongres menjadikan tuntutan itu undang-undang: Civil Rights Act (1964), Voting Rights Act (1965), Title IX (1972).", facts: s => [['law', M.CHAIN[M.chainAt(M.clk(s, 'chain')).k].law]] },
  court: { text: "Mahkamah Agung memutuskan sama ada undang-undang itu berperlembagaan, dan sejauh mana ia terpakai.", facts: s => [['ruling', M.CHAIN[M.chainAt(M.clk(s, 'chain')).k].court]] },
  demand: { text: "Tuntutan (merah) bergerak ke Kongres dan keluar sebagai undang-undang (biru), untuk diuji di mahkamah.", facts: s => { const e = M.CHAIN[M.chainAt(M.clk(s, 'chain')).k]; return [['movement', e.move], ['law', e.law]]; } },
  events: { text: "Pencapaian penting dari Bill of Rights hingga undang-undang hak sivil. Plessy, berwarna kelabu, satu langkah ke belakang.", facts: () => M.LONG.map(e => [`${e.year}`, e.t]) },
  emancipation: { text: "Emancipation Proclamation (1 Januari 1863) membebaskan mereka yang diperhambakan di negeri yang memberontak; Pindaan Ketiga Belas (disahkan 6 Disember 1865) memansuhkan perhambaan di seluruh Amerika Syarikat.", facts: () => [['proclamation', "1 Januari 1863"], ["Pindaan Ketiga Belas", "6 Disember 1865"]] },
  voters: { text: `Sebuah negeri hipotesis dengan ${M.GRID.w * M.GRID.h} precinct; precinct biru kebanyakannya didiami kumpulan minoriti, yang tinggal di sepanjang jalur berliku.`, facts: () => [["kawasan mengundi biru", `${M.MINOR.size} of ${M.GRID.w * M.GRID.h}`], ['share', pc(M.SH_ALL)]] },
  district: { text: "Satu daerah dengan 24 precinct: mula-mula padat, kemudian dilukis mengikut jalur. Bentuk yang hanya dapat dijelaskan oleh kaum ialah gerimander kaum di bawah Shaw v. Reno.", facts: () => [['compact', `${pc(M.SH_COMPACT)} blue`], ["dilukis mengikut kaum", `${pc(M.SH_SNAKE)} blue`]] },
  seats: { text: "100 tempat dalam kelas kemasukan sebuah sekolah perubatan.", facts: s => [['year', `${M.seatsAt(M.clk(s, 'seats')).year}`]] },
  quota: { text: `UC Davis mengetepikan ${S.reserved} daripada ${S.n} tempat untuk program kemasukan khas. Bakke (1978) membatalkan kuota itu.`, facts: () => [['reserved', `${S.reserved} of ${S.n}`], ["dibatalkan", `${S.bakke}`]] },
  plus: { text: "Kaum sebagai satu faktor antara banyak faktor dalam semakan setiap pemohon, dibenarkan oleh Bakke dan Grutter, ditamatkan untuk kemasukan kolej oleh SFFA v. Harvard (2023).", facts: () => [['allowed', `${S.bakke}–${S.sffa}`], ['ended', `29 Jun ${S.sffa}`]] },
};
