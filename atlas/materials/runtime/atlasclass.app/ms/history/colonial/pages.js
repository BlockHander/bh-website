// Colonial America, page by page: text on the left; for the figure on the right the camera, the one lit thing and what
// is shown. Every number the figure draws comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const fmt = n => Math.round(n).toLocaleString('en-US');
const pct = (x, n = 0) => `${(x * 100).toFixed(n)}%`;
const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const head = cells => `<tr>${cells.map(c => `<th>${c}</th>`).join('')}</tr>`;
const pop = y => fmt(M.POP.find(p => p[0] === y)[1]);
const col = st => M.COLONIES.find(c => c[0] === st);
const ev = name => M.EVENTS.find(e => e[0] === name);
const R = Object.fromEntries(M.REGIONS.map(r => [r.key, r]));

export const PAGES = [
  {
    kicker: "Tempoh 2", title: "Amerika zaman koloni", sub: '1607–1754',
    body: `
      <p class="lede">Pada ${col('VA')[2]} kira-kira seratus lelaki dan budak lelaki Inggeris membina sebuah kubu di Sungai James di Virginia. Menjelang 1750 kira-kira ${pop(1750)} orang tinggal di koloni tanah besar Britain, dan empat empayar Eropah berebut Amerika Utara dengan bangsa-bangsa Aslinya.</p>
      <p><b>Konteksnya.</b> Sepanyol telah menakluki empayar Aztec dan Inca pada abad ke-1500-an dan menjadi kaya dengan perak Amerika; Pertukaran Columbus telah membawa tanaman, haiwan dan wabak penyakit merentasi Atlantik (Tempoh 1). England tiba lewat. Persaingan dengan Sepanyol yang Katolik selepas Reformasi Protestan, penduduk yang bertambah dengan tanah yang terlalu sedikit, dan <b>syarikat saham bersama</b> baharu yang menghimpunkan wang pelabur mendorongnya mencuba lagi selepas kegagalan Roanoke pada 1580-an. Perancis dan Belanda mengikuti jejak yang sama pada tahun-tahun itu.</p>
      <p>Rajah ini menjalankan tempoh itu pada peta. Sepanyol (gelap) menguasai Mexico dan Caribbean serta menolak misi ke utara ke Florida dan New Mexico; Perancis (biru) membina rangkaian nipis pos perdagangan bulu di sepanjang St. Lawrence, sekeliling Tasik-Tasik Besar dan ke hilir Mississippi; Belanda (dakwat) menguasai Hudson sehingga ${M.NN.lost}; dan penempatan Inggeris (merah) merebak ke pedalaman dari pantai, ladang demi ladang. Perhatikan New Mexico kosong pada ${M.PUEBLO.revolt}, dan koloni Belanda bertukar menjadi Inggeris.</p>
      <p>Dua idea besar tempoh ini, menurut kata College Board, ialah bahawa <b>orang Eropah membangunkan pelbagai corak penjajahan dan penghijrahan</b>, dibentuk oleh matlamat empayar, budaya dan persekitaran Amerika Utara, dan bersaing sesama sendiri serta dengan orang Asli Amerika untuk sumber; dan bahawa <b>koloni British terikat dengan Britain</b> melalui pertukaran barangan, kepercayaan dan idea politik yang melahirkan kesetiaan dan juga penentangan.</p>
      <table class="data">
        ${head(['topic', "soalan"])}
        ${row(['2.2', "Bagaimanakah Sepanyol, Perancis, Belanda dan Inggeris menjajah secara berbeza?"])}
        ${row(['2.3', "Mengapakah koloni British berkembang menjadi wilayah yang berbeza?"])}
        ${row(['2.4', "Bagaimanakah perdagangan Atlantik dan merkantilisme mengikat empayar?"])}
        ${row(['2.5', "Bagaimanakah hubungan dengan orang Asli Amerika beralih antara pakatan dan perang?"])}
        ${row(['2.6', "Mengapa dan bagaimanakah perhambaan berakar, dan bagaimanakah orang yang diperhamba menentang?"])}
        ${row(['2.7', "Bagaimanakah idea, agama dan percetakan membentuk budaya kolonial?"])}
      </table>
      <p>Tempoh ini berakhir pada ${M.PERIOD.to}, apabila pertempuran di lembah Ohio memulakan Perang Perancis dan India (Tempoh 3).</p>`,
    cam: { target: at('cover', -84.5, 35.5), az: 0, el: 58, dist: 62 }, lit: 'brit', look: {}, scene: 'cover',
    fig: "Amerika Utara, 1600–1754",
  },
  {
    kicker: '2.2', title: "Penjajahan Eropah", sub: "empat empayar, empat corak",
    body: `
      <p class="lede">Sepanyol, Perancis, Belanda dan England mahukan perkara yang berbeza daripada Amerika Utara, dan matlamat mereka tentang tanah dan buruh membentuk koloni mereka serta hubungan mereka dengan bangsa Asli.</p>
      <p><b>Sepanyol</b> mencari kekayaan dan penganut baharu. Ia membina institusi berasaskan penundukan orang Asli: <b>encomienda</b> (pemberian ufti dan buruh orang Asli) dan <b>repartimiento</b> kemudiannya (giliran buruh paksa), <b>misi</b> tempat paderi Franciscan menukar agama dan mengerahkan orang Asli bekerja, dan <b>presidio</b> (kubu) untuk mengawal mereka. Di sempadan utaranya ia mengasaskan St. Augustine (1565), Santa Fe (1610) dan, selepas 1690, misi di Texas. Orang Asli serta orang Afrika yang diperhamba dan yang bebas dimasukkan ke dalam masyarakat <b>casta</b> berperingkat yang terdiri daripada orang Sepanyol, mestizo, mulatto dan lain-lain; di New Mexico, <b>genízaro</b> ialah orang Asli, sering tawanan, yang diserap ke dalam masyarakat Sepanyol.</p>
      <p><b>Perancis</b> menghantar sedikit penjajah: kira-kira ${fmt(M.RIVALS.newFrance)} tinggal di New France dan Louisiana menjelang ${M.RIVALS.newFranceYear}. Samuel de Champlain mengasaskan Quebec pada 1608. Kekayaannya ialah <b>bulu</b>, yang hanya boleh dibekalkan oleh pemburu Asli, maka pedagang (<b>coureurs de bois</b>) hidup di kalangan orang Asli, berkahwin dengan keluarga mereka dan menyertai pakatan mereka, dan mubaligh Jesuit mempelajari bahasa mereka. La Salle menuntut lembangan Mississippi sebagai Louisiana pada 1682.</p>
      <p><b>Belanda</b> juga datang untuk berdagang. Henry Hudson belayar menyusuri sungainya pada 1609; <b>Syarikat Hindia Barat Belanda</b>, yang diberi piagam pada ${M.NN.company}, mentadbir New Netherland dari New Amsterdam dan membeli bulu daripada orang Mohawk dan Mahican di Fort Orange. Untuk menarik petani ia memberi <b>patroon</b> estet besar untuk diteroka bersama penyewa. Dengan kira-kira ${fmt(M.RIVALS.newNetherland)} orang ia jatuh ke tangan Inggeris pada ${M.RIVALS.newNetherlandYear} dan menjadi New York.</p>
      <p><b>England</b> menghantar manusia. Bilangan lelaki dan wanita yang agak besar, serta orang Eropah lain, datang mencari tanah, mobiliti sosial, kebebasan beragama dan kehidupan yang lebih baik. Mereka bertani, di tanah yang dirampas daripada orang Asli, dan hidup berasingan daripada mereka. Menjelang 1750 tanah besar British mempunyai ${pop(1750)} orang.</p>
      <table class="data">
        ${head(['', 'goal', "Orang Eropah", "hubungan dengan orang Asli"])}
        ${row(["Sepanyol", "perak, tanah, penukaran agama", "sedikit; askar, paderi", "penaklukan, buruh paksa, penukaran agama"])}
        ${row(["Perancis", "bulu, penukaran agama", "sangat sedikit", "perdagangan, pakatan, perkahwinan campur"])}
        ${row(['Netherlands', "bulu, perdagangan", 'few', "perdagangan; perang berhampiran New Amsterdam"])}
        ${row(["England", "tanah, ladang, tempat perlindungan", "ramai, bersama keluarga", "penyingkiran; pengasingan; peperangan"])}
      </table>`,
    cam: { target: [ST.settle, 0.4, 0.4], az: 0, el: 42, dist: 33 }, lit: 'engtown', look: {}, scene: 'settle',
    fig: "Cara setiap empayar menetap",
  },
  {
    kicker: '2.3', title: "Wilayah Koloni British", sub: "persekitaran, ekonomi, penduduk",
    body: `
      <p class="lede">Koloni England di sepanjang Atlantik berkembang menjadi wilayah yang berbeza, dibentuk oleh iklim dan tanah, oleh apa yang boleh dijual, dan oleh siapa yang datang.</p>
      <p><b>Chesapeake</b> (Virginia, Maryland) dan North Carolina. Jamestown milik Syarikat Virginia hampir musnah dalam “musim kelaparan” 1609–1610; tembakau John Rolfe, yang mula dihantar pada 1614, menyelamatkannya. Tembakau memerlukan banyak buruh, maka pemilik ladang mengimport pekerja: pada mulanya <b>hamba kontrak</b> kulit putih, kebanyakannya lelaki, yang bekerja empat hingga tujuh tahun sebagai bayaran tambang; <b>headright</b> memberi ${M.HEADRIGHT} ekar bagi setiap orang yang dibawa masuk. Kemudian, orang Afrika yang diperhamba melakukan kerja itu. <b>House of Burgesses</b> Virginia (${M.BURGESSES}) ialah dewan terpilih pertama di Amerika Inggeris; Virginia menjadi koloni diraja pada 1624. Maryland (${col('MD')[2]}) ialah tempat perlindungan Lord Baltimore untuk penganut Katolik; Akta Tolerasinya (${M.TOLERATION}) melindungi semua penganut Kristian Trinitarian.</p>
      <p><b>New England.</b> <b>Pilgrim</b> Separatis menandatangani <b>Mayflower Compact</b> (${M.MAYFLOWER}) dan menetap di Plymouth; <b>Puritan</b> di bawah John Winthrop mengasaskan Massachusetts Bay pada 1630, sebuah “kota di atas bukit” yang terikat perjanjian. Kira-kira 20,000 orang datang dalam Penghijrahan Besar 1630-an, bersama keluarga. Mereka membina bandar padat di sekeliling dewan pertemuan, ditadbir oleh <b>mesyuarat bandar</b>, dengan ekonomi campuran ladang keluarga, perikanan, kayu balak, pembinaan kapal dan perdagangan. Penentang membentuk koloni baharu: Roger Williams, yang dibuang negeri kerana menggesa pemisahan gereja dan negara, mengasaskan Rhode Island (${col('RI')[2]}); Anne Hutchinson menyusul; Connecticut menulis Fundamental Orders (${M.FUNDAMENTAL}).</p>
      <p><b>Koloni tengah</b> (New York, New Jersey, Pennsylvania, Delaware) menanam gandum dan bijirin lain untuk dieksport melalui New York dan Philadelphia. Mereka menarik penghijrah paling pelbagai (Belanda, Inggeris, Jerman, Scots-Irish, Sweden, Huguenot, Yahudi) dan paling bertoleransi. William Penn, seorang Quaker, mengasaskan Pennsylvania (${col('PA')[2]}) sebagai “eksperimen suci” dengan kebebasan hati nurani.</p>
      <p><b>Pantai Atlantik selatan dan Hindia Barat British</b> menggunakan musim tanaman yang panjang untuk tanaman ladang: gula di Barbados dan Jamaica; padi (ditanam dengan kemahiran Afrika Barat) dan kemudian indigo di tanah rendah Carolina, yang diteroka dari Barbados. Orang Afrika yang diperhamba sering menjadi majoriti (South Carolina menjelang kira-kira ${M.SC_BLACK_MAJORITY}) dan membina budaya mereka sendiri. Georgia (${col('GA')[2]}) ialah penampan terhadap Florida Sepanyol.</p>
      <p><b>Pemerintahan sendiri.</b> Jarak dan perhatian Britain yang longgar membolehkan koloni membina institusi yang luar biasa demokratik: mesyuarat bandar New England memilih badan perundangan mereka; di Selatan, pemilik ladang elit mentadbir daerah dan menguasai dewan.</p>
      <table class="data">
        ${head(['region', 'economy', 'labor'])}
        ${M.REGIONS.map(r => row([r.name, r.crops, r.labor])).join('')}
      </table>`,
    cam: { target: at('regions', -75.5, 37.6), az: 0, el: 60, dist: 62 }, lit: 'colonies', look: {}, scene: 'regions',
    fig: "Koloni dan wilayahnya",
  },
  {
    kicker: '2.4', title: "Perdagangan Merentas Atlantik", sub: "merkantilisme dan ekonomi Atlantik",
    body: `
      <p class="lede">Ekonomi Atlantik mengikat Eropah, Afrika dan Amerika: hasil utama koloni ke timur, barangan buatan kilang ke barat, dan orang Afrika serta Orang Asli Amerika diniagakan sebagai barangan.</p>
      <p><b>Merkantilisme</b> berpendapat bahawa sesebuah negara menjadi kaya dengan mengeksport lebih daripada mengimport. Koloni wujud untuk membekalkan bahan mentah yang tiada pada negara induk dan membeli barangan buatannya, dan perdagangan mereka mesti kekal dalam empayar. England menulis ini ke dalam undang-undang dalam <b>Akta Navigasi</b>, yang mula-mula ditujukan kepada Belanda, yang kapalnya membawa sebahagian besar perdagangan koloni.</p>
      <table class="data">
        ${head(['year', 'law', "apa yang dilakukannya"])}
        ${M.ACTS.map(([y, n, t]) => row([y, n, t])).join('')}
      </table>
      <p>Laluan perdagangan ini sering dilukis sebagai <b>segi tiga</b>: barangan buatan dari Britain ke Afrika Barat, orang Afrika yang diperhamba merentasi <b>Middle Passage</b> ke Hindia Barat, gula dan molases kembali ke Britain atau ke New England, tempat molases menjadi rum untuk Afrika. Pelayaran sebenar lebih pelbagai, tetapi coraknya kekal: koloni ladang menghantar tembakau, padi, indigo dan gula ke Britain, dan pedagang New England membina kapal serta membawa makanan dan kayu ke pulau gula. Penjajah juga <b>menyeludup</b>, terutamanya molases Perancis.</p>
      <p><b>Orang Asli Amerika</b> ditarik ke dalam perdagangan yang sama. Bulu dan kulit rusa membeli senjata api, alat logam, kain dan alkohol, mengubah cara komuniti Asli memburu, berperang dan hidup; kuda tersebar merentasi Dataran, terutamanya selepas Pemberontakan Pueblo; dan wabak mengikuti para pedagang, menyebabkan kehilangan penduduk yang teruk. Pedagang Carolina membeli tawanan Asli daripada bangsa lawan dan menghantar ramai ke Hindia Barat sebagai hamba; anggaran bagi 1670–1715 berjulat kira-kira 24,000 hingga lebih 50,000.</p>
      <p><b>Kawalan lebih ketat, dikuatkuasakan secara tidak sekata.</b> England cuba mengikat koloni menjadi empayar berhierarki. James II menggabungkan koloni utara menjadi <b>Dominion of New England</b> (${M.DOMINION.from}–${M.DOMINION.to}) di bawah ${M.DOMINION.governor}, memansuhkan dewan mereka. Apabila <b>Revolusi Gemilang</b> (${M.GLORIOUS}) menggulingkan James, penduduk Boston memenjarakan Andros; New York (Pemberontakan Leisler) dan Maryland turut bangkit. Selepas itu Parlimen mewujudkan Lembaga Perdagangan (1696), tetapi dalam dekad-dekad <b>pengabaian yang bermanfaat</b> di bawah Perdana Menteri Robert Walpole (dari 1721) ia menguatkuasakan undang-undang perdagangan secara longgar, dan dewan koloni terbiasa menguruskan urusan mereka sendiri.</p>`,
    cam: { target: at('trade', -38, 25), az: 0, el: 62, dist: 72 }, lit: 'mp', look: {}, scene: 'trade',
    fig: "Perdagangan Atlantik",
  },
  {
    kicker: '2.5', title: "Interaksi Antara Orang Asli Amerika dan Orang Eropah", sub: "penyesuaian dan konflik",
    body: `
      <p class="lede">Bangsa Asli bukan penonton. Mereka bersekutu dengan orang Eropah, berdagang dengan mereka, memerangi mereka dan mengadu domba mereka, dan orang Eropah mempersenjatai sekutu Asli mereka menentang bangsa lawan.</p>
      <p><b>Pakatan.</b> Perancis bersekutu dengan orang Huron (Wendat) dan bangsa Algonquian di utara; Belanda, kemudian Inggeris, berdagang dengan <b>Haudenosaunee</b> (Konfederasi Iroquois), yang <b>Beaver Wars</b> mereka menentang pesaing dalam perdagangan bulu menggegar Tasik-Tasik Besar sehingga 1701. New York dan Haudenosaunee mengikat diri dalam <b>Covenant Chain</b> (1677); pada 1701 Haudenosaunee membuat <b>Keamanan Besar Montreal</b> dengan New France dan berdozen bangsa, dan mengekalkan berkecuali yang membolehkan mereka mengadu domba empayar.</p>
      <p><b>Inggeris dan tanah.</b> Ladang Inggeris memerlukan tanah, bukan rakan kongsi, maka konflik timbul awal. Konfederasi Powhatan mula-mula menjual makanan kepada Jamestown; John Smith ditawan oleh Opechancanough pada 1607; keamanan menyusul perkahwinan Pocahontas dengan John Rolfe pada 1614. Pada 1622 pejuang Opechancanough membunuh kira-kira ${M.POWHATAN_1622} penjajah; Mahkota mengambil alih Virginia, dan perang terakhir pada 1644–1646 memusnahkan konfederasi itu. Di New England <b>Perang Pequot</b> (1636–1638) berakhir dengan pembunuhan beramai-ramai di Mystic. Mubaligh Puritan seperti John Eliot mengumpulkan penganut baharu di “bandar berdoa”. <b>Perang Metacom</b> (Perang Raja Philip, 1675–1676), dipimpin oleh sachem Wampanoag Metacom menentang perluasan Inggeris, memusnahkan kira-kira sedozen bandar dan, berbanding bilangan penduduknya, antara perang paling maut dalam sejarah Amerika; bangsa Asli di selatan New England kehilangan kemerdekaan, dan ramai tawanan dijual sebagai hamba.</p>
      <p><b>Pemberontakan Bacon</b> (1676) di Virginia bermula sebagai perang peneroka sempadan terhadap orang Asli, menentang dasar Gabenor William Berkeley; orang Nathaniel Bacon membakar Jamestown. Perang kemudian, <b>Tuscarora</b> (1711–1715) dan <b>Yamasee</b> (1715–1717), melanda Carolina. Di Pennsylvania, <b>Walking Purchase</b> (${M.WALK.walk}) menggunakan surat ikatan lama dan pelari berganti-ganti untuk mengambil kira-kira ${fmt(M.WALK.acres)} ekar daripada orang Lenape.</p>
      <p><b>Barat Daya Sepanyol.</b> Pada ${M.PUEBLO.revolt} bangsa Pueblo, dipimpin oleh ${M.PUEBLO.leader}, bangkit menentang buruh paksa dan penindasan agama mereka, membunuh kira-kira ${M.PUEBLO.killed} orang Sepanyol (${M.PUEBLO.friars} daripadanya paderi) dan menghalau selebihnya keluar dari New Mexico. ${M.PUEBLO.reconquest} menawannya semula pada ${M.PUEBLO.back}, tetapi Sepanyol kini <b>menyesuaikan diri</b> dengan budaya Pueblo: ia membenarkan lebih banyak agama mereka, memberi tanah kepada setiap pueblo dan melantik seorang pembela untuk kes mereka.</p>
      <table class="data">
        ${head(['event', 'years', ''])}
        ${M.EVENTS.map(e => row([e[0], e[1], e[7]])).join('')}
      </table>`,
    cam: { target: at('meet', -87.6, 37.0), az: 0, el: 54, dist: 68 }, lit: 'wars', look: {}, scene: 'meet',
    fig: "Perang dan pakatan, 1607–1754",
  },
  {
    kicker: '2.6', title: "Perhambaan di Koloni British", sub: "undang-undang, buruh dan penentangan",
    body: `
      <p class="lede">Setiap koloni British mengambil bahagian dalam perdagangan hamba Atlantik, tetapi perhambaan mengambil bentuk mengikut ekonomi, bilangan dan tanah setiap wilayah.</p>
      <p><b>Mengapa perhambaan berkembang.</b> Tanah banyak dan buruh kurang, dan Eropah mahukan lebih tembakau, padi dan gula. Di Chesapeake, hamba kontrak melakukan kebanyakan kerja sehingga 1670-an; kemudian lebih sedikit yang datang, apabila ekonomi England bertambah baik, sementara bekas hamba kontrak mendesak untuk tanah, seperti dalam Pemberontakan Bacon. Orang yang diperhamba, terikat seumur hidup dan begitu juga anak-anak mereka, menjadi jawapan pemilik ladang; Royal African Company (diberi piagam ${M.ROYAL_AFRICAN.chartered}) dan, selepas ${M.ROYAL_AFRICAN.monopolyEnds}, pedagang bebas membekalkan mereka.</p>
      <p><b>Ke mana mereka dibawa.</b> Daripada kira-kira ${fmt(M.TRADE_TOTAL.embarked)} orang Afrika yang dibawa merentasi Atlantik dari 1501 hingga 1866, kira-kira ${fmt(M.TRADE_TOTAL.landed)} terselamat daripada <b>Middle Passage</b>, dimuatkan padat di bawah geladak berminggu-minggu; kurang daripada ${Math.ceil(M.NA_SHARE * 100)} dalam 100 (kira-kira ${fmt(M.TRADE_TOTAL.northAmerica)}) didaratkan di tanah besar Amerika Utara. Dalam empayar British, majoriti besar dibawa ke Hindia Barat. Ladang kecil New England menggunakan sedikit pekerja yang diperhamba; setiap bandar pelabuhan mempunyai golongan minoriti yang ketara; Chesapeake dan pantai selatan mempunyai ramai. Menjelang 1750 koloni tanah besar mempunyai kira-kira ${fmt(M.BLACK_1750)} orang kulit hitam, kira-kira satu perlima daripada semua penduduk, kebanyakannya diperhamba; tidak seperti pulau gula, bilangan mereka bertambah melalui pertumbuhan semula jadi.</p>
      <p><b>Undang-undang menjadikan perhambaan berasaskan kaum dan diwarisi.</b> Apabila <b>perhambaan chattel</b> (orang dimiliki sebagai harta) menjadi sistem buruh utama di Selatan, undang-undang menarik garis kaum yang ketat, mengharamkan perkahwinan antara kaum dan menjadikan anak kepada ibu yang diperhamba sebagai hamba seumur hidup.</p>
      <table class="data">
        ${head(['year', 'where', ''])}
        ${M.LAWS.filter(l => l[3] !== 'revolt').map(l => row([l[0], l[1], l[2]])).join('')}
      </table>
      <p><b>Penentangan.</b> Orang yang diperhamba menentang secara terbuka dan secara senyap: mereka melambatkan kerja, memecahkan alat, melarikan diri (Florida Sepanyol menjanjikan kebebasan, dan pada ${M.LAWS.find(l => l[1] === 'Florida')[0]} mengasaskan Fort Mose untuk mereka yang datang), dan bangkit memberontak. Dalam <b>Pemberontakan Stono</b> (${M.STONO.date}) kira-kira ${M.STONO.start} lelaki yang diperhamba, dipimpin oleh ${M.STONO.leader}, berarak ke selatan dari ${M.STONO.river}, bertambah menjadi kira-kira ${M.STONO.peak}, dan membunuh ${M.STONO.whites} penjajah sebelum militia menangkap mereka; ${M.STONO.rebels} pemberontak mati. South Carolina membalas dengan Negro Act 1740. Mereka juga mengekalkan keluarga, bahasa, muzik, nama dan iman mereka, seperti dalam budaya <b>Gullah</b> di tanah rendah dan <b>sistem tugas</b> di sawah padi, yang memberi mereka sedikit masa sendiri.</p>
      <p>Carta menunjukkan bahagian penduduk kulit hitam di setiap wilayah, daripada anggaran Banci; petak-petak itu mewakili setiap 100 tawanan yang didaratkan hidup-hidup di Amerika.</p>`,
    cam: { target: [ST.slave + 1.0, 0.2, 0], az: 0, el: 6, dist: 44 }, lit: 'chart', look: {}, scene: 'slave',
    fig: "Bahagian penduduk kulit hitam di koloni",
  },
  {
    kicker: '2.7', title: "Masyarakat dan Budaya Kolonial", sub: "kebangkitan rohani, pencerahan, penginggerisan",
    body: `
      <p class="lede">Orang dan idea yang merentasi Atlantik menjadikan masyarakat kolonial lebih pelbagai, lebih Inggeris dan lebih berfikiran bebas, serentak.</p>
      <p><b>Pluralisme.</b> Orang Jerman (ramai sebagai <b>redemptioner</b>, yang membayar tambang dengan berkhidmat selepas tiba), Presbyterian Scots-Irish dari Ulster, Huguenot Perancis, Belanda, Sweden dan Yahudi menyertai orang Inggeris dan Afrika. Toleransi beragama berkembang: Akta Toleransi Maryland (${M.TOLERATION}), kebebasan hati nurani Rhode Island, dan <b>Charter of Privileges</b> Pennsylvania (${M.CHARTER_PRIV}).</p>
      <p><b>Kebangkitan Besar Pertama</b> (1730-an–1740-an) ialah gelombang kebangkitan rohani Protestan yang menekankan pengalaman pertukaran agama yang peribadi dan beremosi. Jonathan Edwards memimpin kebangkitan di Northampton, Massachusetts, pada 1734–1735 dan berkhutbah “Sinners in the Hands of an Angry God” pada 1741. George Whitefield, seorang pendakwah Inggeris, melawat koloni pada 1739–1740 dan berkhutbah di luar kepada khalayak besar: Benjamin Franklin menganggarkan lebih ${fmt(M.AWAKE.heard)} orang boleh mendengarnya serentak di Philadelphia. Gereja berpecah antara <b>New Lights</b> yang menyokong kebangkitan dan <b>Old Lights</b> yang tradisional; denominasi dan kolej baharu (Princeton, 1746) berkembang; rakyat biasa, wanita dan orang Afrika yang diperhamba menuntut suara dalam agama, dan kuasa paderi mapan melemah.</p>
      <p><b>Pencerahan</b> mengajar bahawa akal dan pemerhatian boleh menjelaskan alam dan memperbaiki masyarakat. <i>Principia</i> Isaac Newton (1687) menghuraikan alam semesta yang berhukum hukum alam; <i>Two Treatises of Government</i> John Locke (1689) berhujah bahawa manusia mempunyai <b>hak semula jadi</b> kepada kehidupan, kebebasan dan harta serta bahawa kerajaan bersandar pada persetujuan mereka. Franklin, pencetak dan saintis, menjelmakannya; sesetengah penjajah berpendidikan menjadi <b>Deist</b>, percaya kepada pencipta yang tidak campur tangan.</p>
      <p><b>Penginggerisan.</b> Koloni menjadi semakin serupa dengan England dari semasa ke semasa: dewan berpandukan Parlimen, gereja Anglikan, barangan Inggeris dalam <b>revolusi pengguna</b>, dan <b>budaya cetak merentas Atlantik</b> berupa akhbar (Boston News-Letter, 1704), almanak dan risalah. Perdagangan antara koloni dan pendakwah mengembara semasa Kebangkitan mengikat koloni antara satu sama lain.</p>
      <p><b>Ketidakpercayaan yang bertambah.</b> Pemimpin British dan matlamat penjajah berbeza tentang perdagangan, pertahanan sempadan, tanah dan pemerintahan sendiri. Dewan bertelagah dengan gabenor diraja tentang kuasa perbelanjaan. Dalam <b>perbicaraan Zenger</b> (${M.ZENGER.year}) juri New York membebaskan seorang pencetak daripada tuduhan fitnah selepas peguamnya, ${M.ZENGER.lawyer}, berhujah bahawa mencetak kebenaran bukan jenayah; pada ${M.KNOWLES} Boston bergolak menentang <b>impressment</b> pelaut oleh tentera laut. Penjajah bersandar pada pemerintahan sendiri mereka, idea Pencerahan, kebebasan agama dan ideologi pembangkang British yang melihat menteri empayar sebagai korup.</p>`,
    cam: { target: [ST.culture, 0.6, 0.4], az: 0, el: 28, dist: 36 }, lit: 'pulpit', look: {}, scene: 'culture',
    fig: "Kebangkitan rohani, percetakan dan Atlantik",
  },
  {
    kicker: '2.8', title: "Perbandingan dalam Tempoh 2", sub: "tempoh itu pada satu halaman",
    body: `
      <p class="lede">Peperiksaan AP meminta anda membandingkan: bagaimana masyarakat kolonial berkembang di wilayah dan empayar yang berbeza, dan mengapa. Buktinya ialah bukti tempoh ini, pada satu jalur.</p>
      <table class="data">
        ${head(['', "New England", "Tengah", "Chesapeake", "Selatan Bawah dan Hindia Barat"])}
        ${row(['economy', "campuran: ladang, ikan, kapal, perdagangan", "gandum, tepung, perdagangan", 'tobacco', "padi, indigo; gula"])}
        ${row(['labor', 'families', "keluarga, penyewa, hamba kontrak", "hamba kontrak, kemudian yang diperhamba", "majoriti diperhamba"])}
        ${row(['religion', "Puritan (Congregational)", "ramai: Quaker, Dutch Reformed, Lutheran …", "Anglikan", "Anglikan"])}
        ${row(['government', "mesyuarat bandar", "pemilik dan dewan", "pemilik ladang dalam dewan", "pemilik ladang dalam dewan"])}
      </table>
      <p><b>Bandingkan empayar.</b> Sepanyol menundukkan dan menukar agama; Perancis dan Belanda berdagang dan bersekutu, dengan sedikit peneroka; England menempatkan ramai dan menyingkirkan penduduk Asli. Semua bersaing untuk perdagangan, tanah dan sekutu Asli, dan semua bergantung pada tahap tertentu kepada buruh tidak bebas.</p>
      <p><b>Perubahan dan kesinambungan.</b> Tanah besar British berkembang daripada ${fmt(M.POP[0][1])} orang pada ${M.POP[0][0]} kepada ${pop(1750)} pada 1750, melalui penghijrahan dan kadar kelahiran antara yang tertinggi di dunia Barat. Buruh berubah daripada perkhidmatan kontrak kepada perhambaan; pemerintahan kolonial kekal berkerajaan sendiri dalam amalan, di bawah undang-undang yang mengikat perdagangan kepada Britain. Perang antara empayar (Raja William, Ratu Anne dan Raja George) sampai ke Amerika, dan Perjanjian Utrecht (${M.ACADIA_TO_BRITAIN}) memberi Britain Nova Scotia.</p>
      <table class="data">
        ${head(["perang empayar", 'years', "di Eropah, dan hasilnya"])}
        ${M.WARS.map(([n, a, b, t]) => row([n, `${a}–${b}`, t])).join('')}
      </table>
      <p><b>Menuju Tempoh 3.</b> Pada ${M.ALBANY} perwakilan koloni bertemu di Albany; Albany Plan of Union Franklin, untuk pertahanan bersama dan urusan Orang Asli, ditolak oleh setiap dewan koloni. Musim bunga itu tentera Perancis dan orang Virginia di bawah George Washington bertempur di lembah Ohio, dan Perang Perancis dan India bermula.</p>`,
    cam: { target: [ST.line - 1.6, 0.6, 0], az: 0, el: 6, dist: 64 }, lit: 'timeline', look: {}, scene: 'line',
    fig: "Tempoh itu pada satu jalur",
  },
];

const yr = y => `${Math.round(y)}`;
export const PLATES = {
  na: { text: "Amerika Utara sebagai relief kertas. Setiap jubin selebar kira-kira setengah darjah; jubin naik dan mengambil warna sesebuah empayar apabila empayar itu menetap atau menguasainya.", facts: s => [['year', yr(M.coverYear(s.c))]] },
  brit: { text: "Penempatan Inggeris, merebak ke pedalaman dari penempatan pertama di pantai menuju Appalachia. Dari 1707, apabila England dan Scotland bersatu, ini ialah koloni British.", facts: s => { const y = M.coverYear(s.c); return [['year', yr(y)], ["penduduk (anggaran Banci)", fmt(M.popAt(y))], ["koloni ditubuhkan", `${M.foundedBy(y)} of ${M.COLONIES.length}`]]; } },
  france: { text: "New France dan Louisiana: kubu, pos perdagangan dan misi di sepanjang sungai, sedikit ladang di luar lembah St. Lawrence. Acadia menjadi Nova Scotia British pada 1713; bahagian barat Hispaniola menjadi Saint-Domingue Perancis pada 1697.", facts: s => [['year', yr(M.coverYear(s.c))], ["Orang Eropah, k. " + M.RIVALS.newFranceYear, `about ${fmt(M.RIVALS.newFrance)}`], ["pos ditunjukkan", `${M.FRANCE.filter(p => p[1] <= M.coverYear(s.c)).length}`]] },
  spain: { text: "New Spain menguasai Mexico, Amerika Tengah dan pulau besar Caribbean, dan menolak misi serta presidio ke utara ke Florida, New Mexico dan Texas. New Mexico hilang dalam Pemberontakan Pueblo dan ditawan semula pada 1692; Jamaica hilang kepada England pada 1655.", facts: s => [['year', yr(M.coverYear(s.c))], ["Pemberontakan Pueblo", `${M.PUEBLO.revolt}–${M.PUEBLO.back}`]] },
  dutch: { text: "New Netherland: Fort Orange dan New Amsterdam di Hudson, dan, dari 1655, bekas New Sweden di Delaware. Inggeris mengambilnya pada 1664 dan menamakannya New York.", facts: () => [["pos pertama", `${M.NN.first}`], ["Syarikat Hindia Barat", `${M.NN.company}`], ["diambil oleh England", `${M.NN.lost}`], ["penduduk, 1664", `about ${fmt(M.RIVALS.newNetherland)}`]] },
  mission: { text: "Sebuah misi Sepanyol: gereja dan paderinya, penganut Asli yang dikerahkan bertani dan membina, serta askar presidio untuk mengawalnya. Misi menyebarkan agama Kristian dan pemerintahan Sepanyol bersama-sama.", facts: () => [['labor', "encomienda, kemudian giliran repartimiento"], ['examples', "St. Augustine 1565, Santa Fe 1610, San Antonio 1718"]] },
  furpost: { text: "Sebuah pos perdagangan bulu Perancis. Pemburu Asli membawa kulit memerang dengan kanu dan membawa pergi cerek, kain dan senjata api. Pedagang Perancis berkahwin dengan keluarga Asli; paderi Jesuit tinggal di kalangan orang Huron dan lain-lain.", facts: s => [["kanu", M.frac(s.c / M.SETTLE.run) < 0.5 ? "membawa bulu" : "pergi dengan barangan dagangan"], ["Orang Eropah di New France, k. 1754", `about ${fmt(M.RIVALS.newFrance)}`]] },
  dutchpost: { text: "Fort Orange (Albany) dan perdagangan Syarikat Hindia Barat. Patroon diberi estet untuk diteroka bersama penyewa; sedikit yang datang.", facts: () => [["syarikat diberi piagam", `${M.NN.company}`], ['surrendered', `${M.NN.lost}`]] },
  engtown: { text: "Sebuah pekan pertanian Inggeris: keluarga, dewan pertemuan, ladang berpagar. Penjajah Inggeris datang dalam jumlah besar untuk bertani, maka mereka mahukan tanah Asli, bukan buruh atau perkongsian Asli.", facts: () => [["Tanah besar British, 1750", fmt(M.POP_1750)]] },
  native: { text: "Sebuah kampung Asli di luar pagar Inggeris. Penjajah Inggeris kebanyakannya hidup berasingan daripada orang Asli, tidak seperti Perancis.", facts: () => [] },
  regionmap: { text: "Pesisir Atlantik dari Maine ke Florida. Jubin yang naik ialah tanah yang diteroka menjelang kira-kira 1754, di timur sempadan Appalachia.", facts: s => [['year', yr(M.regionYear(s.c))]] },
  colonies: { text: "Tiga belas koloni, masing-masing naik pada tahun ia ditubuhkan. Kebanyakannya milik pemilik atau perbadanan pada mulanya dan koloni diraja menjelang 1754.", facts: s => { const y = M.regionYear(s.c), last = M.COLONIES.filter(c => c[2] <= y).pop(); return [['year', yr(y)], ['founded', `${M.foundedBy(y)} of ${M.COLONIES.length}`], ['latest', last ? `${last[1]} (${last[2]}): ${last[3]}` : '—']]; } },
  nf: { text: "New France, di sepanjang St. Lawrence: Quebec dan Montreal. Nova Scotia (Acadia) menjadi British pada 1713.", facts: () => [["Quebec", '1608']] },
  sf: { text: "Florida Sepanyol. Georgia ditubuhkan pada 1732 sebahagiannya sebagai penampan antara South Carolina dan Sepanyol; Sepanyol menawarkan kebebasan kepada mereka yang melarikan diri daripada perhambaan di sana.", facts: () => [["St. Augustine", '1565']] },
  ne: { text: R.ne.name + ': ' + R.ne.crops + '. Cod was salted and dried for export; New England ships carried the empire’s trade.', facts: () => [['labor', R.ne.labor], ['also', R.ne.ex]] },
  mid: { text: R.mid.name + ': ' + R.mid.crops + '. Gristmills ground the grain; flour went to the West Indies and Europe.', facts: () => [['labor', R.mid.labor], ['people', R.mid.ex]] },
  ches: { text: R.ches.name + ': ' + R.ches.crops + ", dibungkus dalam tong untuk England. Tembakau menyusutkan kesuburan tanah, maka pemilik ladang terus mengambil tanah baharu.", facts: () => [['labor', R.ches.labor], ['assembly', R.ches.ex]] },
  south: { text: R.south.name + ': ' + R.south.crops + '. Rice grew in flooded fields, with skills enslaved West Africans brought; indigo was steeped and beaten in vats for dye.', facts: () => [['labor', R.south.labor], ['culture', R.south.ex]] },
  bwi: { text: R.bwi.name + ': ' + R.bwi.crops + ", dihancurkan di antara penggelek dan direbus. Koloni paling kaya dan paling maut; kebanyakan orang Afrika yang diperhamba dalam empayar British dibawa ke sana.", facts: () => [['labor', R.bwi.labor], ['colonies', R.bwi.ex]] },
  atl: { text: "Dunia Atlantik: Eropah, Afrika Barat dan Amerika, dihubungkan oleh laut.", facts: () => [] },
  empire: { text: "Empayar British di Atlantik: Britain, koloni tanah besar dan pulau gula. Di bawah merkantilisme perdagangan mereka mesti kekal di dalamnya.", facts: () => [] },
  africa: { text: "Pantai Afrika Barat dan Afrika Tengah-Barat, dari Senegambia ke Angola, tempat pedagang Eropah membeli tawanan daripada negara dan pedagang Afrika.", facts: () => [["dinaikkan ke kapal, 1501–1866", `about ${fmt(M.TRADE_TOTAL.embarked)}`]] },
  rival: { text: "Republik Belanda, pengangkut utama perdagangan Eropah pada abad itu. Akta Navigasi menyekat kapalnya daripada perdagangan koloni England, dan tiga perang Anglo-Belanda menyusul.", facts: () => [] },
  routes: { text: "Laluan perdagangan, masing-masing dengan kargonya. “Segi tiga” itu satu penyederhanaan: banyak kapal menjalani laluan dua hala.", facts: s => M.LEGS.filter(L => L.key !== 'mp').map(L => [`${L.from} → ${L.to}`, L.cargo]) },
  mp: { text: "Middle Passage: tawanan dirantai di bawah geladak berminggu-minggu atau berbulan-bulan. Ramai mati akibat penyakit, penderaan dan keputusasaan.", facts: s => [["kapal ini", `${Math.round(M.tradeU(s.c, 1) * 100)}% daripada perjalanan`], ["dibawa, 1501–1866", `about ${fmt(M.TRADE_TOTAL.embarked)}`], ["didaratkan hidup-hidup", `about ${fmt(M.TRADE_TOTAL.landed)}`]] },
  acts: { text: "Akta Navigasi menutup perdagangan langsung koloni dengan Belanda dan lain-lain: barangan tersenarai hanya pergi ke England, dengan kapal Inggeris atau koloni.", facts: () => M.ACTS.slice(0, 5).map(([y, n]) => [y, n]) },
  meetmap: { text: "Timur Amerika Utara dan Barat Daya, dengan beberapa bangsa Asli pada tempoh itu.", facts: s => [['year', yr(M.meetYear(s.c))]] },
  settled: { text: "Tanah yang diteroka oleh Inggeris, Belanda dan Perancis (timbul), bertambah sepanjang tempoh itu.", facts: s => [['year', yr(M.meetYear(s.c))]] },
  pueblo: { text: "New Mexico Sepanyol, dikosongkan oleh Pemberontakan Pueblo 1680 dan ditakluk semula dari 1692.", facts: () => [['leader', M.PUEBLO.leader], ["Orang Sepanyol dibunuh", `about ${M.PUEBLO.killed}`], ["yang terselamat melarikan diri", `about ${fmt(M.PUEBLO.fled)}`]] },
  moves: { text: "Dua pergerakan yang dicetuskan oleh perang. Selepas Pemberontakan Pueblo, orang Sepanyol yang terselamat berundur menyusuri Rio Grande ke El Paso, dan Diego de Vargas memimpin kembalinya ke utara pada 1692–1693. Selepas Perang Tuscarora, ramai Tuscarora berjalan ke utara kepada Haudenosaunee, yang menerima mereka sebagai bangsa keenam.", facts: () => [["berundur ke El Paso", `${M.RETREAT.go[0]}`], ['reconquest', `${M.RETREAT.back[0]}–${M.RETREAT.back[1]}`], ["Tuscarora ke utara", `${M.TUSCARORA.go[0]}–${M.TUSCARORA.go[1]}`]] },
  wars: { text: "Perang antara penjajah dan bangsa Asli, menyala silih berganti: tentang tanah, perdagangan, tawanan dan kedaulatan.", facts: s => { const a = M.activeEvent(M.meetYear(s.c)); return [['year', yr(M.meetYear(s.c))], ['now', a ? `${a[0]} (${a[1]})` : '—'], ['', a ? a[7] : '']]; } },
  pacts: { text: "Pakatan dan perjanjian: Covenant Chain, Keamanan Besar Montreal, dan Walking Purchase, perjanjian yang digunakan untuk merampas tanah.", facts: () => M.EVENTS.filter(e => e[6] === 'pact').map(e => [e[0], e[1]]) },
  chart: { text: "Bahagian penduduk kulit hitam, peratus, di setiap wilayah tanah besar British, daripada Historical Statistics Banci (Siri Z). Bahagian Selatan meningkat paling pantas selepas 1680.", facts: s => { const y = M.slaveYear(s.c); return [['year', yr(y)], ["Selatan", `${M.share('south', y).toFixed(1)}%`], ["Tengah", `${M.share('mid', y).toFixed(1)}%`], ["New England", `${M.share('ne', y).toFixed(1)}%`]]; } },
  laws: { text: "Undang-undang (dakwat) dan tindakan penentangan (merah), diletakkan mengikut tahun di bawah carta.", facts: s => M.LAWS.filter(l => l[0] <= M.slaveYear(s.c) + 0.5).slice(-4).map(l => [`${l[0]} ${l[1]}`, l[2]]) },
  hundred: { text: "Setiap petak mewakili satu daripada setiap seratus orang Afrika yang didaratkan hidup-hidup di Amerika, 1501–1866. Yang merah mendarat di tanah besar Amerika Utara; hampir semua yang lain di Caribbean dan Brazil.", facts: () => [["tanah besar Amerika Utara", `${(M.NA_SHARE * 100).toFixed(1)}%`], ["mendarat di sana", `about ${fmt(M.TRADE_TOTAL.northAmerica)}`]] },
  pulpit: { text: "George Whitefield berkhutbah di luar dari mimbar mudah alih, kepada orang ramai yang tidak muat di gereja mana pun, atau apabila gereja menutup pintu kepadanya.", facts: s => [["pendengar sekarang", fmt(M.crowdAt(s.c) / M.AWAKE.crowd * M.AWAKE.heard)], ["setiap figura", `kira-kira ${fmt(M.AWAKE.heard / M.AWAKE.crowd)} orang`]] },
  listeners: { text: "Orang ramai kebangkitan rohani terdiri daripada petani, tukang, hamba kontrak, orang yang diperhamba, wanita dan lelaki, dan Kebangkitan mengajak semua menilai paderi mereka.", facts: s => [['figures', `${M.crowdAt(s.c)} of ${M.AWAKE.crowd}`]] },
  church: { text: "Sebuah dewan pertemuan paroki. Paderi Old Light tidak mempercayai emosi kebangkitan dan pendakwah mengembara; New Lights menggelar mereka belum bertukar agama.", facts: () => [] },
  press: { text: "Mesin cetak tangan: palang memutar skru, platen menekan kertas ke atas huruf yang berdakwat. Pencetak kolonial menghasilkan akhbar, almanak, khutbah dan undang-undang.", facts: () => [["akhbar pertama yang bertahan lama", "Boston News-Letter, 1704"], ["Perbicaraan Zenger", `${M.ZENGER.year}`]] },
  ideas: { text: "Kapal membawa buku, akhbar dan fesyen London: Locke dan Newton, Spectator, khutbah dan barangan terkini. Koloni menjadi lebih Inggeris apabila menjadi lebih kaya.", facts: () => [] },
  timeline: { text: "Tempoh itu pada satu jalur, dalam lima baris: penempatan, perang dengan bangsa Asli, perang antara empayar, empayar dan perdagangan, dan budaya. Garis merah ialah tahun.", facts: s => { const y = M.lineYear(s.c); return [['year', yr(y)], ...M.SPANS.filter(([a, b]) => y >= a && y <= b + 3).map(([a, b, n]) => [n, a === b ? `${a}` : `${a}–${b}`])]; } },
  popchart: { text: "Penduduk koloni tanah besar British, daripada anggaran Banci bagi setiap dekad. Ia berganda kira-kira setiap 20 hingga 25 tahun.", facts: s => { const y = M.lineYear(s.c); return [['year', yr(y)], ['people', y >= 1610 ? fmt(M.popAt(y)) : '—']]; } },
};
