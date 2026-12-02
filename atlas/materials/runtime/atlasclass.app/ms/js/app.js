// Shared by the Premium pages: the Supabase client, the caller's status, function calls, and the top bar.
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';
import { FREE_CHAPTERS } from './free.js';

// Object.groupBy is Chrome 117 / Safari 17.4: the practice and exam pages group with it, so older browsers get this copy
Object.groupBy ??= (items, key) => { const out = Object.create(null); let i = 0; for (const x of items) (out[key(x, i++)] ??= []).push(x); return out; };
export const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export const CHAPTERS = { kinematics: "Kinematik", newton: "Hukum Newton", circular: "Gerakan membulat", energy: "Kerja dan tenaga",
  momentum: "Momentum", oscillations: "Ayunan", rotation: "Putaran", fluids: "Bendalir", electrostatics: "Elektrostatik",
  gauss: "Hukum Gauss", potential: "Keupayaan elektrik", capacitors: "Kapasitor", circuits: "Litar",
  magnetism: "Medan magnet", induction: "Aruhan",
  thermo: "Termodinamik", optics: "Optik geometri", waves: "Gelombang, bunyi dan optik fizikal", modern: "Fizik moden",
  limits: "Had dan keselanjaran", derivatives: "Terbitan", composite: "Fungsi gubahan, tersirat dan songsang",
  rates: "Terbitan dalam konteks", extrema: "Menganalisis fungsi", integrals: "Pengamiran dan pengumpulan",
  diffeq: "Persamaan pembezaan", applications: "Aplikasi pengamiran", parametric: "Fungsi parametrik, kutub dan vektor",
  series: "Siri tak terhingga",
  polyrational: "Fungsi polinomial dan nisbah", explog: "Fungsi eksponen dan logaritma",
  trigpolar: "Fungsi trigonometri dan kutub", vectors: "Parameter, vektor dan matriks",
  rigidmotion: "Transformasi dan kongruen", geoproof: "Pembuktian dan pembinaan", similarity: "Keserupaan, segi tiga bersudut tegak dan trigonometri",
  circlegeo: "Bulatan", coordgeo: "Geometri koordinat", solidgeo: "Ukuran, pepejal dan pemodelan",
  biochem: "Kimia hidupan", cells: "Struktur dan fungsi sel", energetics: "Tenaga sel",
  signaling: "Komunikasi sel dan kitar sel", heredity: "Kebakaan", genes: "Ekspresi dan pengawalaturan gen",
  evolution: "Pemilihan semula jadi", ecology: "Ekologi",
  atoms: "Struktur dan sifat atom", bonding: "Struktur dan sifat sebatian", substances: "Sifat bahan dan campuran",
  reactions: "Tindak balas kimia", kinetics: "Kinetik", thermochem: "Termokimia", equilibrium: "Keseimbangan",
  acids: "Asid dan bes", electrochem: "Termodinamik dan elektrokimia",
  onevar: "Meneroka data satu pemboleh ubah", twovar: "Meneroka data dua pemboleh ubah", collecting: "Mengumpul data",
  probability: "Kebarangkalian dan pemboleh ubah rawak", sampling: "Taburan pensampelan", proportions: "Inferens untuk perkadaran",
  means: "Inferens untuk min", chisquare: "Ujian khi kuasa dua", slopes: "Inferens untuk kecerunan",
  contact: "Pertemuan dan penaklukan", colonial: "Amerika zaman koloni", revolution: "Revolusi dan Perlembagaan", republic: "Republik awal",
  civilwar: "Perang Saudara dan Pembinaan Semula", gilded: "Zaman Berlapis Emas", worldwars: "Empayar, perang dan kemelesetan", coldwar: "Perang Dingin dan hak sivil",
  present: "Konservatisme dan zaman global",
  tapestry: "Permaidani global", networks: "Rangkaian pertukaran", landempires: "Empayar darat", transoceanic: "Hubungan merentas lautan",
  revolutions: "Revolusi", imperialism: "Kesan perindustrian", globalconflict: "Konflik global",
  decolonization: "Perang Dingin dan dekolonisasi", globalization: "Globalisasi",
  scarcity: "Konsep asas ekonomi", indicators: "Penunjuk ekonomi dan kitaran perniagaan", adas: "Pendapatan negara dan penentuan harga",
  money: "Sektor kewangan", stabilization: "Akibat jangka panjang dasar penstabilan", trade: "Ekonomi terbuka: perdagangan dan kewangan antarabangsa",
  choice: "Konsep asas ekonomi", markets: "Penawaran dan permintaan", production: "Pengeluaran, kos dan persaingan sempurna",
  imperfect: "Persaingan tidak sempurna", factors: "Pasaran faktor", failure: "Kegagalan pasaran dan peranan kerajaan",
  foundations: "Asas demokrasi Amerika", branches: "Interaksi antara cabang kerajaan", liberties: "Kebebasan sivil dan hak sivil",
  ideologies: "Ideologi dan kepercayaan politik Amerika", participation: "Penyertaan politik",
  objects: "Menggunakan objek dan kaedah", selection: "Pemilihan dan lelaran", classes: "Penciptaan kelas", collections: "Koleksi data",
  creative: "Pembangunan kreatif", data: "Data", algorithms: "Algoritma dan pengaturcaraan", systems: "Sistem dan rangkaian komputer",
  impact: "Impak pengkomputeran",
  cyberintro: "Pengenalan kepada keselamatan", spaces: "Mengamankan ruang", netsec: "Mengamankan rangkaian", devicesec: "Mengamankan peranti",
  appsec: "Mengamankan aplikasi dan data",
  ecosystems: "Dunia hidupan: ekosistem", biodiversity: "Dunia hidupan: kepelbagaian biologi", populations: "Populasi",
  earthsystems: "Sistem Bumi dan sumber", landwater: "Penggunaan tanah dan air", energyres: "Sumber tenaga dan penggunaan",
  airpollution: "Pencemaran atmosfera", pollution: "Pencemaran akuatik dan daratan", globalchange: "Perubahan global",
  biopsych: "Asas biologi tingkah laku", cognition: "Kognisi", development: "Perkembangan dan pembelajaran",
  social: "Psikologi sosial dan personaliti", health: "Kesihatan mental dan fizikal",
  notation: "Asas muzik I", intervals: "Asas muzik II", chords: "Triad dan kord ketujuh",
  voiceleading: "Fungsi kord, kadens dan frasa", progressions: "Kemajuan kord", embellishments: "Perhiasan dan motif",
  tonicization: "Fungsi sekunder", modes: "Mod dan bentuk",
  elements3d: "Unsur reka bentuk 3-D", principles3d: "Prinsip reka bentuk 3-D", materials3d: "Bahan dan proses",
  inquiry3d: "Inkuiri dan penyiasatan", sustained3d: "Sustained Investigation", selected3d: "Selected Works dan persembahan",
  msmatter: "Atom dan molekul", msreactions: "Tindak balas kimia", msforces: "Daya dan gerakan", msfields: "Daya pada jarak jauh",
  msenergy: "Tenaga", mswaves: "Gelombang dan maklumat",
  forces35s: "Daya dan magnet", life35s: "Kitar hidup dan sifat", weather35s: "Cuaca dan iklim", energy35s: "Tenaga",
  waves35s: "Gelombang dan maklumat", senses35s: "Struktur badan dan deria", surface35s: "Permukaan Bumi yang berubah",
  matter35s: "Jirim dan perubahannya", foodweb35s: "Siratan makanan dan kitaran jirim", spheres35s: "Sfera Bumi dan air",
  sky35s: "Matahari, bintang, graviti dan bayang-bayang",
  mult35: "Pendaraban dan pembahagian", place35: "Nilai tempat dan empat operasi", frac35: "Pecahan",
  measure35: "Pengukuran dan data", shapes35: "Geometri",
  maps35h: "Peta dan lima tema", regions35h: "Wilayah Amerika Syarikat", nations35h: "Bangsa asli Amerika Utara",
  colonies35h: "Penerokaan dan tiga belas koloni", revolution35h: "Revolusi Amerika", government35h: "Perlembagaan dan kerajaan kita",
  economics35h: "Ekonomi", growth35h: "Sebuah negara yang berkembang",
  words35e: "Kajian perkataan", stories35e: "Membaca cerita", poetry35e: "Puisi, drama dan bahasa kiasan", info35e: "Membaca teks maklumat",
  opinion35e: "Penulisan pendapat", writing35e: "Penulisan maklumat dan naratif", grammar35e: "Tatabahasa dan konvensyen", research35e: "Penyelidikan dan pembentangan",
  incomepf: "Memperoleh pendapatan", spendingpf: "Perbelanjaan", savingpf: "Menyimpan", investingpf: "Melabur", creditpf: "Mengurus kredit", riskpf: "Mengurus risiko",
  space: "Vektor dan ruang", spacecurves: "Lengkung dalam ruang", partials: "Terbitan separa", gradient: "Kecerunan dan pengoptimuman",
  multiple: "Kamiran berganda", fields: "Medan vektor dan kamiran garis", flux: "Fluks, Stokes dan pencapahan",
  mscells: "Sel", msbody: "Sistem badan", lifeenergy: "Jirim dan tenaga dalam organisma", msecosystems: "Ekosistem",
  msheredity: "Kebakaan dan pembiakan", msevolution: "Evolusi",
  crystals: "Atom dan hablur", imperfections: "Ketakseragaman dan resapan", mechprops: "Sifat mekanik",
  matfailure: "Pengukuhan dan kegagalan", phasediagrams: "Gambar rajah fasa", ceramicspolymers: "Seramik, polimer dan komposit",
  relativity: "Masa dan panjang", spacetime: "Ruang-masa", relenergy: "Tenaga relativistik", lightquanta: "Cahaya sebagai zarah",
  atommodels: "Atom", nuclei: "Nukleus", particles: "Zarah dan kosmos",
  prehistory: "Prasejarah Global", mediterranean: "Mediterranean Purba", earlyeurope: "Eropah Awal dan Amerika Kolonial",
  latereurope: "Eropah Kemudian dan Amerika", indigenous: "Amerika Orang Asal", africa: "Afrika", westasia: "Asia Barat dan Tengah",
  asia: "Asia Selatan, Timur dan Tenggara", pacific: "Pasifik", globalcontemporary: "Kontemporari Global",
  ecvariables: "Pemboleh ubah dan unsur litar", eckirchhoff: "Hukum Kirchhoff", ecanalysis: "Analisis nod dan mesh", ectheorems: "Teorem litar", ecopamps: "Penguat kendalian", ecfirstorder: "Litar tertib pertama", ecsecondorder: "Litar tertib kedua", ecphasors: "Sinusoid dan fasor", ecfilters: "Sambutan frekuensi",
  origins: "Asal-usul Diaspora Afrika", enslavement: "Kebebasan, Perhambaan dan Penentangan", practicefreedom: "Amalan Kebebasan", movements: "Pergerakan dan Perdebatan",
  medievallit: "La época medieval", renaclit: "El siglo XVI", barrocolit: "El siglo XVII", romantlit: "La literatura romántica, realista y naturalista",
  modernlit: "La Generación del 98 y el Modernismo", vanglit: "Teatro y poesía del siglo XX", boomlit: "El Boom latinoamericano", contemplit: "Escritores contemporáneos de Estados Unidos y España",
  familieses: "Keluarga dan komuniti", culturees: "Bahasa dan budaya", artes: "Seni dan kreativiti", sciencees: "Sains dan teknologi", lifees: "Kehidupan kontemporari", globales: "Konteks global",
  familiesfr: "Keluarga dan komuniti", culturefr: "Bahasa dan budaya", artfr: "Seni dan kreativiti", sciencefr: "Sains dan teknologi", lifefr: "Kehidupan kontemporari", globalfr: "Konteks global",
  familiesit: "Keluarga dan komuniti", cultureit: "Bahasa dan budaya", artit: "Seni dan kreativiti", scienceit: "Sains dan teknologi", lifeit: "Kehidupan kontemporari", globalit: "Konteks global",
  familiesde: "Keluarga dan komuniti", culturede: "Bahasa dan budaya", artde: "Seni dan kreativiti", sciencede: "Sains dan teknologi", lifede: "Kehidupan kontemporari", globalde: "Konteks global",
  familiesja: "Keluarga dan komuniti", cultureja: "Bahasa dan budaya", artja: "Seni dan kreativiti", scienceja: "Sains dan teknologi", lifeja: "Kehidupan kontemporari", globalja: "Konteks global",
  familieszh: "Keluarga dan komuniti", culturezh: "Bahasa dan budaya", artzh: "Seni dan kreativiti", sciencezh: "Sains dan teknologi", lifezh: "Kehidupan kontemporari", globalzh: "Konteks global",
  aminoacids: "Asid amino dan protein", binding: "Fungsi protein: mengikat oksigen", enzymekinetics: "Enzim", glycolysis: "Glikolisis dan glukoneogenesis",
  citriccycle: "Kitar asid sitrik", oxphos: "Fosforilasi oksidatif",
  humansmsw: "Manusia awal dan revolusi pertanian", mesomsw: "Mesopotamia", egyptmsw: "Mesir Purba dan Kush", israelmsw: "Israel Purba dan agama Yahudi", indiamsw: "India Purba", chinamsw: "China Purba",
  greecemsw: "Yunani Purba", romemsw: "Rom Purba", empiresmsw: "Islam, Afrika dan benua Amerika", chinamedmsw: "China zaman pertengahan dan Mongol", medievalmsw: "Eropah dan Jepun zaman pertengahan", renaissmsw: "Renaisans, Reformasi dan penerokaan", enlightenmsw: "Revolusi Sains dan Zaman Pencerahan",
  coloniesmsu: "Tiga belas tanah jajahan", roadmsu: "Jalan menuju revolusi", revolutionmsu: "Revolusi Amerika", constitutionmsu: "Perlembagaan", rightsmsu: "Rang Undang-Undang Hak dan kewarganegaraan", republicmsu: "Republik awal", westmsu: "Pengembangan ke barat dan pembaharuan", sectionmsu: "Sektionalisme dan perhambaan", civilwarmsu: "Perang Saudara", reconmsu: "Pembinaan Semula",
  msskies: "Matahari, Bumi dan Bulan", mssolar: "Graviti dan sistem suria", msrocks: "Batuan, fosil dan masa geologi", msplates: "Tektonik plat dan permukaan Bumi",
  msweather: "Air, cuaca dan iklim", mshumans: "Bumi dan aktiviti manusia",
  plot68e: "Plot, konflik dan watak", theme68e: "Tema dan sudut pandangan", poetry68e: "Puisi dan bahasa kiasan",
  info68e: "Membaca teks maklumat", evalarg68e: "Menilai hujah", writearg68e: "Menulis hujah",
  writing68e: "Penulisan maklumat dan naratif", grammar68e: "Tatabahasa dan ayat", vocab68e: "Perbendaharaan kata",
  asymptotics: "Menganalisis algoritma", linkedlists: "Senarai, tindanan dan baris gilir", hashtables: "Jadual cincang", searchtrees: "Pokok dan tumpukan",
  sortalgos: "Isihan", graphalgos: "Algoritma graf", algodesign: "Reka bentuk algoritma",
  panumber: "Nombor nisbah, kuasa dan punca", paratio: "Nisbah, kadar dan peratus", paexpr: "Ungkapan, persamaan dan ketaksamaan",
  paline: "Hubungan linear dan fungsi", pashape: "Geometri", padata: "Statistik dan kebarangkalian",
  countingprob: "Ruang sampel dan pengiraan", conditionalprob: "Kebarangkalian bersyarat", discreteprob: "Pemboleh ubah rawak diskret",
  continuousprob: "Pemboleh ubah rawak selanjar", jointprob: "Taburan tercantum", limitsprob: "Ketaksamaan dan teorem had",
  stellar: "Matahari dan bintang", cosmos: "Letupan Besar", gravorbits: "Orbit dan graviti", deeptime: "Sejarah Bumi",
  platemotion: "Bahagian dalam Bumi dan tektonik plat", earthcycles: "Air, batuan dan maklum balas", climatesystem: "Iklim dan kitaran karbon", earthhumans: "Bumi dan aktiviti manusia",
  defirst: "Persamaan peringkat pertama", denonlinear: "Sistem tak linear", desystems: "Sistem linear", delaplace: "Jelmaan Laplace", deforced: "Ayunan paksa", desecond: "Persamaan linear peringkat kedua", demodels: "Persamaan autonomus dan model",
  fluidprops: "Sifat bendalir", fluidstatics: "Tekanan dan statik bendalir", fluidforces: "Daya pada permukaan dan keapungan",
  fluidflow: "Medan aliran dan Bernoulli", fluidcv: "Isi padu kawalan", fluidpipes: "Analisis dimensi dan aliran paip",
  particlemotion: "Kinematik Zarah", particleforces: "Daya dan Pecutan", workenergy: "Kerja dan Tenaga", impulse: "Impuls dan Momentum",
  rigidkinematics: "Kinematik Satah Jasad Tegar", rigidforces: "Kinetik Satah Jasad Tegar",
  elements2d: "Unsur reka bentuk 2-D", principles2d: "Prinsip reka bentuk 2-D", color2d: "Warna", composition2d: "Komposisi dan ruang", typeimage2d: "Tipografi dan imej", inquiry2d: "Penyiasatan berterusan", presenting2d: "Karya terpilih dan pembentangan",
  marksdraw: 'Mark-making', linedraw: "Garis", surfacedraw: "Permukaan", spacedraw: "Ruang", lightdraw: "Cahaya dan bayang",
  tdsystems: "Sistem dan sifat", tdpure: "Bahan tulen", tdfirstlaw: "Tenaga dan hukum pertama", tdcontrol: "Isi padu kawalan", tdsecondlaw: "Hukum kedua", tdentropy: "Entropi", tdcycles: "Kitaran kuasa dan penyejukan",
  compositiondraw: "Komposisi", inquirydraw: "Sustained investigation", selecteddraw: "Selected works",
  character: "Watak", setting: "Latar", structure: "Plot dan struktur", narration: "Penceritaan", figurative: "Bahasa kiasan", litargument: "Hujah sastera",
  latprose: "Membaca prosa Latin", vesuvius: "Pliny: letusan Gunung Vesuvius", plinyletters: "Pliny: hantu, Trajan dan Calpurnia", aeneidtroy: "The Aeneid: Buku 1 dan 2", aeneidfate: "The Aeneid: Buku 4 hingga 12", latproject: "Puisi Latin dan projek kursus",
  renaissance: "Renaissance dan penjelajahan", reformation: "Zaman Reformasi", absolutism: "Absolutisme dan konstitusionalisme",
  enlightenment: "Perkembangan saintifik, falsafah dan politik", crisis: "Konflik, krisis dan reaksi pada akhir abad ke-18",
  industrialization: "Perindustrian dan kesannya", perspectives: "Perspektif dan perkembangan politik abad ke-19",
  conflicts: "Konflik global abad ke-20", contemporary: "Perang Dingin dan Eropah kontemporari",
  rhetsit: "Situasi retorik", claims: "Dakwaan dan bukti", reasoning: "Penaakulan dan organisasi", style: 'Style',
  synthesis: "Esei sintesis", rhetanalysis: "Esei analisis retorik", argument: "Esei hujahan",
  spatial: "Berfikir secara geografi", migration: "Penduduk dan penghijrahan", culture: "Corak budaya", political: "Corak politik",
  agriculture: "Pertanian dan guna tanah luar bandar", urban: "Bandar dan guna tanah bandar", industry: "Perindustrian dan pembangunan",
  regimes: "Sistem politik, rejim dan kerajaan", institutions: "Institusi politik", politicalculture: "Budaya politik dan penyertaan",
  electoral: "Sistem parti dan pilihan raya serta organisasi warganegara", econchange: "Perubahan politik dan ekonomi serta pembangunan",
  ventures: "Perniagaan, persaingan dan idea baharu", marketing: "Pemasaran", borrowing: "Menyimpan dan meminjam secara peribadi",
  accounting: "Kewangan dan perakaunan perniagaan", strategy: "Pengurusan dan strategi", budgeting: "Matlamat peribadi, belanjawan dan pelaburan",
  oskernel: "Apa yang dilakukan sistem pengendalian", osprocess: "Proses", osschedule: "Penjadualan CPU", osmemory: "Memori maya", osthreads: "Keselarasan", osfiles: "Sistem fail",
  logic: "Logik", proofs: "Pembuktian dan aruhan", relations: "Set, fungsi dan hubungan", combinatorics: "Pembilangan", numbertheory: "Teori nombor", graphtheory: "Graf dan pokok",
  g6ratios: "Nisbah dan kadar", g6numbers: "Sistem nombor", g6expressions: "Ungkapan dan persamaan", g6geometry: "Luas, luas permukaan dan isi padu", g6stats: "Statistik",
  aeroflow: "Udara dalam penerbangan", airfoils: "Aerofoil dan daya angkat", aerodrag: "Seretan dan lapisan sempadan", finitewings: "Sayap terhingga",
  shockwaves: "Lebih laju daripada bunyi", flightperf: "Prestasi kapal terbang",
  forcevectors: "Vektor daya", particleeq: "Keseimbangan suatu zarah", moments: "Momen dan sistem setara", rigideq: "Keseimbangan jasad tegar",
  trusses: "Kekuda, kerangka dan mesin", shearmoment: "Daya dalaman dan rasuk", dryfriction: "Geseran", centroids: "Sentroid dan momen inersia",
  lightrays: "Cahaya dan sinar", mirrors: "Cermin dan pantulan", lenses: "Pembiasan dan kanta", instruments: "Alat optik",
  interference: "Gangguan", diffraction: "Pembelauan", polarization: "Pengutuban",
  bits: "Bit dan nombor", gates: "Logik gabungan", sequential: "Logik jujukan", isa: "Set arahan", datapath: "Pemproses kitaran tunggal", pipelining: "Perpaipan", caches: "Hierarki memori",
  bodyplan: "Pelan badan", skinbone: "Kulit, tulang dan sendi", muscles: "Otot dan pergerakan", nervous: "Sistem saraf dan deria",
  endocrine: "Hormon dan pembiakan", cardio: "Darah, jantung dan salur darah", breathing: "Pernafasan dan pertukaran gas", digestion: "Pencernaan dan metabolisme",
  urinary: "Buah pinggang dan keseimbangan bendalir",
  orgstructure: "Struktur dan ikatan", orgacids: "Asid dan bes", alkanes: "Alkana dan sikloalkana", stereo: "Stereokimia",
  substitution: "Penukargantian dan penyingkiran", additions: "Alkena dan alkuna", spectroscopy: "Spektroskopi", aromatic: "Sebatian terkonjugat dan aromatik",
  carbonyls: "Aldehid dan keton", acyl: "Asid karboksilik dan terbitannya", enolates: "Enol dan enolat",
  device: "Mengurus sambungan saya", soho: "Mengurus sambungan kongsi saya", lan: "Mengurus banyak sambungan", global: "Mengurus sambungan global kita",
  openchannel: "Saluran terbuka", waterwaves: "Gelombang air", shiphydro: "Jasad di dalam air", hydromachines: "Pam, turbin dan lonjakan tekanan",
  pyvalues: "Nilai, nama dan jenis", pyflow: "Keputusan dan gelung", pyfuncs: "Fungsi", pylists: "Senarai, tuple dan rentetan",
  pydicts: "Kamus, set dan fail", pyclasses: "Kelas dan pengecualian", pyalgos: "Pencarian, pengisihan dan kecekapan",
  countk2: "Pembilangan", addk2: "Tambah dan tolak", placek2: "Nilai tempat", lengthk2: "Mengukur panjang", timek2: "Masa dan wang",
  datak2: "Data dan graf", shapesk2: "Bentuk dan bahagian sama rata",
  schoolk2h: "Saya dan sekolah saya", familyk2h: "Keluarga dahulu dan sekarang", mapsk2h: "Peta dan glob", communityk2h: "Komuniti saya",
  goodsk2h: "Keperluan, kehendak, barangan dan perkhidmatan", citizenk2h: "Menjadi warganegara yang baik",
  pushk2s: "Tolakan dan tarikan", sunk2s: "Cahaya matahari, kehangatan dan cuaca", needsk2s: "Apa yang diperlukan benda hidup", lightk2s: "Cahaya dan bunyi",
  partsk2s: "Bahagian tumbuhan dan haiwan", skyk2s: "Corak di langit", matterk2s: "Bahan dan sifatnya",
  habitatk2s: "Habitat, biji benih dan pendebunga", landk2s: "Darat dan air",
  hashing: "Fungsi cincangan", keys: "Kunci dan tandatangan", ledger: "Transaksi dan blok", mining: "Bukti kerja", stake: "Bukti pertaruhan dan BFT", contracts: "Kontrak pintar",
  linsystems: "Persamaan linear", linmatrices: "Matriks dan transformasi", lindet: "Penentu", linspaces: "Ruang vektor",
  lineigen: "Nilai eigen dan vektor eigen", linortho: "Ortogonaliti dan kuasa dua terkecil",
  qorigins: "Idea kuantum", wavefn: "Fungsi gelombang", qwells: "Keadaan terikat", qbarriers: "Serakan dan penerowongan", qformalism: "Formalisme",
  qhydrogen: "Atom hidrogen", qspin: "Spin dan kekusutan",
  cytoscope: "Melihat sel", cytomembrane: "Membran dan potensi", cytosorting: "Pengisihan protein", cytotraffic: "Lalu lintas vesikel", cytoskeleton: "Sitorangka", cytocycle: "Kitar sel, kematian dan kanser",
  mendelian: "Pewarisan Mendel", genemapping: "Pautan dan pemetaan", dnareplication: "DNA dan replikasinya", geneexpression: "Daripada gen kepada protein", generegulation: "Pengawalaturan gen", mutationrepair: "Mutasi dan pembaikan", popgenetics: "Genetik populasi dan kuantitatif", genomics: "Genom dan bioteknologi",
  a1equations: "Persamaan dan ketaksamaan", a1linear: "Fungsi linear", a1systems: "Sistem persamaan dan ketaksamaan",
  a1exponents: "Eksponen dan fungsi eksponen", a1polynomials: "Polinomial dan pemfaktoran", a1quadratics: "Fungsi dan persamaan kuadratik",
  design68a: "Unsur dan prinsip reka bentuk", color68a: "Teori warna", space68a: "Melukis ruang", critique68a: "Seni merentas budaya dan masa",
  reading68a: "Membaca muzik", scales68a: "Skala, selang dan kord", texture68a: "Melodi, harmoni dan tekstur", form68a: "Gaya muzik dan bentuk",
  a2complex: "Kuadratik dan nombor kompleks", a2polynomials: "Fungsi polinomial", a2rational: "Fungsi nisbah dan fungsi radikal",
  a2logs: "Fungsi eksponen dan logaritma", a2trig: "Fungsi trigonometri", a2sequences: "Jujukan dan siri",
  linek5a: "Garisan dan bentuk", colork5a: "Warna", formk5a: "Bentuk, ruang dan tekstur", lookk5a: "Corak, imbangan dan melihat seni",
  beatk5a: "Rentak dan irama", pitchk5a: "Nada dan melodi", instrk5a: "Alat muzik dan bunyinya", songk5a: "Bentuk muzik",
  soundsk2e: "Huruf dan bunyi", phonicsk2e: "Fonik", fluencyk2e: "Perkataan penglihatan dan kelancaran", storiesk2e: "Membaca cerita",
  infok2e: "Membaca untuk belajar", writingk2e: "Menulis", grammark2e: "Tatabahasa dan perkataan",
  // the IB courses' chapters (Nov 28): each IB PR adds its own after its own marker, so the PRs don't touch the same lines
  // IB math and core (math-aa, math-ai, theory-of-knowledge, extended-essay, cas)
  ibnumber: "Nombor, jujukan dan kewangan", ibfunctions: "Fungsi", ibtrig: "Segi tiga dan tiga dimensi", ibcomplex: "Nombor kompleks",
  ibmodels: "Pemodelan dengan fungsi", ibvoronoi: "Gambar rajah Voronoi",
  tokknower: "Pengetahuan dan si pengetahu", tokthemes: "Tema pilihan", tokmethods: "Matematik dan sains", tokhumanities: "Sejarah dan seni",
  tokexhibition: "Pameran TOK", tokessay: "Esei TOK", eequestion: "Memilih satu soalan", eeresearch: "Penyelidikan dan sumber",
  eewriting: "Menulis dan berefleksi", casstrands: "Kreativiti, aktiviti, khidmat", casproject: "Projek CAS dan refleksi",

  // IB sciences
  greenhouse: "Kesan rumah hijau", chemmaterials: "Daripada model kepada bahan", fuels: "Tenaga daripada bahan api", transitionmetals: "Unsur peralihan",
  cellorigins: "Asal usul sel dan virus", plantbio: "Pengangkutan tumbuhan dan keupayaan air", immunity: "Pertahanan terhadap penyakit", reproduction: "Penghasilan semula",
  esssystems: "Sistem dan kemampanan", esslenses: "Undang-undang, ekonomi dan etika", databases: "Pangkalan data", mlbasics: "Pembelajaran mesin", nosql: "Melangkaui pangkalan data hubungan", mlmodels: "Model pembelajaran mesin",
  sehsnutrition: "Pemakanan dan sistem tenaga", sehstraining: "Latihan", sehsfatigue: "Keletihan dan pemulihan", sehsmovement: "Pergerakan dan tuas", sehsforces: "Daya dalam sukan",
  sehsinjury: "Kecederaan", sehsmotor: "Pembelajaran motor", sehspsych: "Psikologi sukan",
  dtusers: "Mereka bentuk untuk manusia", dtprototype: "Proses reka bentuk dan pembuatan prototaip", dtmaterials: "Bahan", dtsustain: "Reka bentuk mampan",
  dtstructures: "Struktur", dtmechanisms: "Mekanisme", dtelectronics: "Sistem elektronik", dtmanufacture: "Pembuatan dan pengeluaran",

  // IB languages and English
  abidentes: "Identiti", abexperes: "Pengalaman", abingenes: "Kecerdasan manusia", absocietyes: "Organisasi sosial", abplanetes: "Berkongsi planet",
  ibbes: "IB Bahasa Sepanyol B: teks, tugasan dan lisan", ibblites: "Kesusasteraan dalam Bahasa B HL",
  abidentfr: "Identiti", abexperfr: "Pengalaman", abingenfr: "Kecerdasan manusia", absocietyfr: "Organisasi sosial", abplanetfr: "Berkongsi planet",
  ibbfr: "IB Bahasa Perancis B: teks, tugasan dan lisan", ibblitfr: "Kesusasteraan dalam Bahasa B HL",
  abidentde: "Identiti", abexperde: "Pengalaman", abingende: "Kecerdasan manusia", absocietyde: "Organisasi sosial", abplanetde: "Berkongsi planet",
  ibbde: "IB Bahasa Jerman B: teks, tugasan dan lisan", ibblitde: "Kesusasteraan dalam Bahasa B HL",
  abidentit: "Identiti", abexperit: "Pengalaman", abingenit: "Kecerdasan manusia", absocietyit: "Organisasi sosial", abplanetit: "Berkongsi planet",
  ibbit: "IB Bahasa Itali B: teks, tugasan dan lisan", ibblitit: "Kesusasteraan dalam Bahasa B HL",
  abidentzh: "Identiti", abexperzh: "Pengalaman", abingenzh: "Kecerdasan manusia", absocietyzh: "Organisasi sosial", abplanetzh: "Berkongsi planet",
  ibbzh: "IB Bahasa Mandarin B: teks, tugasan dan lisan", ibblitzh: "Kesusasteraan dalam Bahasa B HL",
  abidentja: "Identiti", abexperja: "Pengalaman", abingenja: "Kecerdasan manusia", absocietyja: "Organisasi sosial", abplanetja: "Berkongsi planet",
  ibbja: "IB Bahasa Jepun B: teks, tugasan dan lisan", ibblitja: "Kesusasteraan dalam Bahasa B HL",
  ibllreaders: "Pembaca, penulis dan teks", ibllcontext: "Masa dan ruang", ibllintertext: "Interteksualiti: menghubungkan teks", ibllassess: "Penilaian",
  iblitreaders: "Pembaca, penulis dan teks", iblittime: "Masa dan ruang", iblitintertext: "Interteksualiti: menghubungkan teks", iblitassess: "Penilaian",
  iblatunseen: "Terjemahan yang belum dilihat", iblatcore: "Membaca teks teras", iblatcontext: "Masa, ruang dan budaya", iblatcomp: "Gubahan dan dosir penyelidikan",
  grkalpha: "Abjad dan bacaan", grknouns: "Kata nama, artikel dan kata sifat", grkverbs: "Kata kerja", grksyntax: 'Sentences: particles, infinitives and clauses', grkprose: "Membaca prosa Attic", grkhomer: "Homer dan puisi",
  lpreaders: "Pembaca, penulis dan teks", lptime: "Masa dan ruang", lptransform: "Interteksualiti dan transformasi", lpassess: "Penilaian",

  // IB social studies
  beinghuman: 'Being human',
  anthpractice: "Mendalami antropologi",
  anthfield: "Mengamalkan antropologi",
  anthbody: "Pengelasan, penyembuhan dan tubuh",
  anthbelonging: "Rasa kekitaan, komunikasi dan pergerakan",
  anthconflict: "Konflik, pembangunan dan pertukaran",
  philethics: "Etika",
  epistemology: 'Epistemology',
  polphil: 'Political philosophy',
  socialphil: 'Social philosophy',
  philreligion: 'Philosophy of religion',
  philscience: 'Philosophy of science',
  aesthetics: 'Aesthetics',
  philtexts: 'Prescribed texts',
  philissues: 'Philosophy and contemporary issues',
  wrdharmic: 'Hinduism, Buddhism and Sikhism',
  wrabrahamic: 'Judaism, Christianity and Islam',
  wrothers: 'Taoism, Jainism and the Bahá’í Faith',
  wrthemes: 'In-depth study: the five themes',
  dsinquiry: "Inkuiri, konsep dan konteks",
  dsdata: "Data dan algoritma",
  dsnetworks: "Komputer, rangkaian dan internet",
  dsmedia: "Media",
  dsai: "Kecerdasan buatan, robot dan teknologi autonomi",
  dschallenges: "Cabaran dan intervensi",
  gppower: "Memahami kuasa dan politik global",
  gprights: "Hak dan keadilan",
  gpdevelop: "Pembangunan dan kelestarian",
  gppeace: "Keamanan dan konflik",
  gpchallenges: "Cabaran politik global",
  psymethods: 'Research methodology',
  behavioral: "Ekonomi tingkah laku dan peranan kerajaan",
  poverty: "Ketaksamaan dan kemiskinan",
  tradepolicy: "Perdagangan, perlindungan dan integrasi",
  devecon: "Ekonomi pembangunan",
  psyextend: 'Culture, motivation and technology',
  hrm: "Pengurusan sumber manusia",
  bmfinance: "Kewangan: pembiayaan, nisbah dan pelaburan",
  histmethod: "Berfikir secara sejarah: konsep dan sumber",
  operations: "Pengurusan operasi",
  displacement: "Konflik dan perpindahan paksa",
  transitions: "Peralihan politik dan ekonomi",
  climatehistory: "Iklim dan inovasi",
  authoritarian: "Pemerintahan autoritarian",
  climate: "Iklim global: kerentanan dan daya tahan",
  popmovements: "Gerakan popular, protes dan perubahan",
  asiaoceania: "Asia dan Oceania",
  africame: "Afrika dan Timur Tengah",
  resources: "Penggunaan sumber global dan keselamatan",
  freshwater: "Air tawar",
  oceans: "Lautan dan pinggir pantai",
  extreme: "Persekitaran ekstrem",
  hazards: "Bahaya geofizik",
  leisure: "Riadah, pelancongan dan sukan",
  foodhealth: "Makanan dan kesihatan",
  globalpower: 'Global interactions: power, development and diversity',
  globalrisks: "Risiko global dan daya tahan",

  // IB arts
  ibmsocio: 'Music for sociocultural and political expression', ibmlisten: 'Music for listening and performance', ibmdrama: 'Music for dramatic impact, movement and entertainment',
  ibmtech: 'Music technology in the digital age', ibmprocess: 'Exploring, experimenting and presenting', ibmmaker: 'The contemporary music-maker',
  ibvainquiry: "Pembikinan seni sebagai inkuiri", ibvaforms: "Bentuk pembikinan seni", ibvaportfolio: 'The art-making inquiries portfolio', ibvaconnect: "Kajian perkaitan",
  ibvaproject: "Projek artis", ibvaresolved: "Karya seni yang telah diselesaikan",
  theatremaking: 'The language of the stage', stagingplays: 'Staging play texts', worldtheatre: 'World theatre traditions', devising: 'Creating original theatre', theatretheory: 'Performing theatre theory',
  filmimage: "Membaca filem: imej", filmsound: "Membaca filem: suntingan dan bunyi", filmcontext: "Mengontekstualkan filem", filmroles: "Peranan penerbitan filem", filmcollab: "Penerbitan filem secara kolaboratif",
  dancebody: "Tubuh yang menari", choreography: "Komposisi", danceanalysis: "Menganalisis tarian", worlddance: "Kajian tarian dunia", danceinvest: "Penyiasatan tarian",

};
// the subject each chapter is under, as its address names it: /calculus/limits/ (physics: the rest)
export const SUBJECTS = {
  calculus: ['limits', 'derivatives', 'composite', 'rates', 'extrema', 'integrals', 'diffeq', 'applications', 'parametric', 'series'],
  precalculus: ['polyrational', 'explog', 'trigpolar', 'vectors'],
  biology: ['biochem', 'cells', 'energetics', 'signaling', 'heredity', 'genes', 'evolution', 'ecology', 'cellorigins', 'plantbio', 'immunity', 'reproduction'],
  chemistry: ['atoms', 'bonding', 'substances', 'reactions', 'kinetics', 'thermochem', 'equilibrium', 'acids', 'electrochem', 'chemmaterials', 'fuels', 'transitionmetals'],
  statistics: ['onevar', 'twovar', 'collecting', 'probability', 'sampling', 'proportions', 'means', 'chisquare', 'slopes'],
  history: ['contact', 'colonial', 'revolution', 'republic', 'civilwar', 'gilded', 'worldwars', 'coldwar', 'present', 'tapestry', 'networks', 'landempires', 'transoceanic', 'revolutions', 'imperialism', 'globalconflict', 'decolonization', 'globalization',
    'renaissance', 'reformation', 'absolutism', 'enlightenment', 'crisis', 'industrialization', 'perspectives', 'conflicts', 'contemporary', 'histmethod', 'displacement', 'transitions', 'climatehistory', 'authoritarian', 'popmovements', 'asiaoceania', 'africame'],
  economics: ['scarcity', 'indicators', 'adas', 'money', 'stabilization', 'trade', 'choice', 'markets', 'production', 'imperfect', 'factors', 'failure', 'behavioral', 'poverty', 'tradepolicy', 'devecon'],
  government: ['foundations', 'branches', 'liberties', 'ideologies', 'participation', 'regimes', 'institutions', 'politicalculture', 'electoral', 'econchange'],
  'computer-science': ['creative', 'data', 'algorithms', 'systems', 'impact', 'objects', 'selection', 'classes', 'collections', 'databases', 'mlbasics', 'nosql', 'mlmodels'],
  cybersecurity: ['cyberintro', 'spaces', 'netsec', 'devicesec', 'appsec'],
  environmental: ['ecosystems', 'biodiversity', 'populations', 'earthsystems', 'landwater', 'energyres', 'airpollution', 'pollution', 'globalchange', 'esssystems', 'esslenses'],
  psychology: ['biopsych', 'cognition', 'development', 'social', 'health', 'psymethods', 'psyextend'],
  anatomy: ['bodyplan', 'skinbone', 'muscles', 'nervous', 'endocrine', 'cardio', 'breathing', 'digestion', 'urinary', 'sehsnutrition', 'sehstraining', 'sehsfatigue', 'sehsmovement', 'sehsforces', 'sehsinjury', 'sehsmotor', 'sehspsych'],
  literature: ['character', 'setting', 'structure', 'narration', 'figurative', 'litargument', 'iblitreaders', 'iblittime', 'iblitintertext', 'iblitassess'],
  latin: ['latprose', 'vesuvius', 'plinyletters', 'aeneidtroy', 'aeneidfate', 'latproject', 'iblatunseen', 'iblatcore', 'iblatcontext', 'iblatcomp'],
  language: ['rhetsit', 'claims', 'reasoning', 'style', 'synthesis', 'rhetanalysis', 'argument', 'ibllreaders', 'ibllcontext', 'ibllintertext', 'ibllassess'],
  geography: ['spatial', 'migration', 'culture', 'political', 'agriculture', 'urban', 'industry', 'climate', 'resources', 'freshwater', 'oceans', 'extreme', 'hazards', 'leisure', 'foodhealth', 'globalpower', 'globalrisks'],
  business: ['ventures', 'marketing', 'borrowing', 'accounting', 'strategy', 'budgeting', 'hrm', 'bmfinance', 'operations'],
  networking: ['device', 'soho', 'lan', 'global'],
  hydrodynamics: ['openchannel', 'waterwaves', 'shiphydro', 'hydromachines'],
  os: ['oskernel', 'osprocess', 'osschedule', 'osmemory', 'osthreads', 'osfiles'],
  discrete: ['logic', 'proofs', 'relations', 'combinatorics', 'numbertheory', 'graphtheory'],
  biochemistry: ['aminoacids', 'binding', 'enzymekinetics', 'glycolysis', 'citriccycle', 'oxphos'],
  aerodynamics: ['aeroflow', 'airfoils', 'aerodrag', 'finitewings', 'shockwaves', 'flightperf'],
  blockchain: ['hashing', 'keys', 'ledger', 'mining', 'stake', 'contracts'],
  cytology: ['cytoscope', 'cytomembrane', 'cytosorting', 'cytotraffic', 'cytoskeleton', 'cytocycle'],
  genetics: ['mendelian', 'genemapping', 'dnareplication', 'geneexpression', 'generegulation', 'mutationrepair', 'popgenetics', 'genomics'],
  optics: ['lightrays', 'mirrors', 'lenses', 'instruments', 'interference', 'diffraction', 'polarization'],
  'computer-architecture': ['bits', 'gates', 'sequential', 'isa', 'datapath', 'pipelining', 'caches'],
  'art-design': ['elements2d', 'principles2d', 'color2d', 'composition2d', 'typeimage2d', 'inquiry2d', 'presenting2d', 'elements3d', 'principles3d', 'materials3d', 'inquiry3d', 'sustained3d', 'selected3d', 'marksdraw', 'linedraw', 'surfacedraw', 'spacedraw', 'lightdraw', 'compositiondraw', 'inquirydraw', 'selecteddraw', 'ibvainquiry', 'ibvaforms', 'ibvaportfolio', 'ibvaconnect', 'ibvaproject', 'ibvaresolved'],
  multivariable: ['space', 'spacecurves', 'partials', 'gradient', 'multiple', 'fields', 'flux'],
  'life-science': ['mscells', 'msbody', 'lifeenergy', 'msecosystems', 'msheredity', 'msevolution'],
  'electric-circuits': ['ecvariables', 'eckirchhoff', 'ecanalysis', 'ectheorems', 'ecopamps', 'ecfirstorder', 'ecsecondorder', 'ecphasors', 'ecfilters'],
  materials: ['crystals', 'imperfections', 'mechprops', 'matfailure', 'phasediagrams', 'ceramicspolymers'],
  'african-american': ['origins', 'enslavement', 'practicefreedom', 'movements'],
  python: ['pyvalues', 'pyflow', 'pyfuncs', 'pylists', 'pydicts', 'pyclasses', 'pyalgos'],
  'ms-physical-science': ['msmatter', 'msreactions', 'msforces', 'msfields', 'msenergy', 'mswaves'],
  'math-3-5': ['mult35', 'place35', 'frac35', 'measure35', 'shapes35'],
  'science-3-5': ['forces35s', 'life35s', 'weather35s', 'energy35s', 'waves35s', 'senses35s', 'surface35s', 'matter35s', 'foodweb35s', 'spheres35s', 'sky35s'],
  'social-3-5': ['maps35h', 'regions35h', 'nations35h', 'colonies35h', 'revolution35h', 'government35h', 'economics35h', 'growth35h'],
  'ela-3-5': ['words35e', 'stories35e', 'poetry35e', 'info35e', 'opinion35e', 'writing35e', 'grammar35e', 'research35e'],
  'personal-finance': ['incomepf', 'spendingpf', 'savingpf', 'investingpf', 'creditpf', 'riskpf'],
  earthspace: ['stellar', 'cosmos', 'gravorbits', 'deeptime', 'platemotion', 'earthcycles', 'climatesystem', 'earthhumans'],
  thermodynamics: ['tdsystems', 'tdpure', 'tdfirstlaw', 'tdcontrol', 'tdsecondlaw', 'tdentropy', 'tdcycles'],
  'modern-physics': ['relativity', 'spacetime', 'relenergy', 'lightquanta', 'atommodels', 'nuclei', 'particles'],
  fluids: ['fluidprops', 'fluidstatics', 'fluidforces', 'fluidflow', 'fluidcv', 'fluidpipes'],
  'art-history': ['prehistory', 'mediterranean', 'earlyeurope', 'latereurope', 'indigenous', 'africa', 'westasia', 'asia', 'pacific', 'globalcontemporary'],
  spanish: ['familieses', 'culturees', 'artes', 'sciencees', 'lifees', 'globales', 'medievallit', 'renaclit', 'barrocolit', 'romantlit', 'modernlit', 'vanglit', 'boomlit', 'contemplit', 'abidentes', 'abexperes', 'abingenes', 'absocietyes', 'abplanetes', 'ibbes', 'ibblites'],
  french: ['familiesfr', 'culturefr', 'artfr', 'sciencefr', 'lifefr', 'globalfr', 'abidentfr', 'abexperfr', 'abingenfr', 'absocietyfr', 'abplanetfr', 'ibbfr', 'ibblitfr'],
  italian: ['familiesit', 'cultureit', 'artit', 'scienceit', 'lifeit', 'globalit', 'abidentit', 'abexperit', 'abingenit', 'absocietyit', 'abplanetit', 'ibbit', 'ibblitit'],
  german: ['familiesde', 'culturede', 'artde', 'sciencede', 'lifede', 'globalde', 'abidentde', 'abexperde', 'abingende', 'absocietyde', 'abplanetde', 'ibbde', 'ibblitde'],
  japanese: ['familiesja', 'cultureja', 'artja', 'scienceja', 'lifeja', 'globalja', 'abidentja', 'abexperja', 'abingenja', 'absocietyja', 'abplanetja', 'ibbja', 'ibblitja'],
  chinese: ['familieszh', 'culturezh', 'artzh', 'sciencezh', 'lifezh', 'globalzh', 'abidentzh', 'abexperzh', 'abingenzh', 'absocietyzh', 'abplanetzh', 'ibbzh', 'ibblitzh'],
  'ela-k2': ['soundsk2e', 'phonicsk2e', 'fluencyk2e', 'storiesk2e', 'infok2e', 'writingk2e', 'grammark2e'],
  'math-k2': ['countk2', 'addk2', 'placek2', 'lengthk2', 'timek2', 'datak2', 'shapesk2'],
  'social-k2': ['schoolk2h', 'familyk2h', 'mapsk2h', 'communityk2h', 'goodsk2h', 'citizenk2h'],
  'science-k2': ['pushk2s', 'sunk2s', 'needsk2s', 'lightk2s', 'partsk2s', 'skyk2s', 'matterk2s', 'habitatk2s', 'landk2s'],
  grade6: ['g6ratios', 'g6numbers', 'g6expressions', 'g6geometry', 'g6stats'],
  geometry: ['rigidmotion', 'geoproof', 'similarity', 'circlegeo', 'coordgeo', 'solidgeo'],
  'ms-us-history': ['coloniesmsu', 'roadmsu', 'revolutionmsu', 'constitutionmsu', 'rightsmsu', 'republicmsu', 'westmsu', 'sectionmsu', 'civilwarmsu', 'reconmsu'],
  'ms-earth-space': ['msskies', 'mssolar', 'msrocks', 'msplates', 'msweather', 'mshumans'],
  'ela-6-8': ['plot68e', 'theme68e', 'poetry68e', 'info68e', 'evalarg68e', 'writearg68e', 'writing68e', 'grammar68e', 'vocab68e'],
  dsa: ['asymptotics', 'linkedlists', 'hashtables', 'searchtrees', 'sortalgos', 'graphalgos', 'algodesign'],
  prealgebra: ['panumber', 'paratio', 'paexpr', 'paline', 'pashape', 'padata'],
  probability: ['countingprob', 'conditionalprob', 'discreteprob', 'continuousprob', 'jointprob', 'limitsprob'],
  statics: ['forcevectors', 'particleeq', 'moments', 'rigideq', 'trusses', 'shearmoment', 'dryfriction', 'centroids'],
  quantum: ['qorigins', 'wavefn', 'qwells', 'qbarriers', 'qformalism', 'qhydrogen', 'qspin'],
  'differential-equations': ['defirst', 'demodels', 'desecond', 'deforced', 'delaplace', 'desystems', 'denonlinear'],
  dynamics: ['particlemotion', 'particleforces', 'workenergy', 'impulse', 'rigidkinematics', 'rigidforces'],
  organic: ['orgstructure', 'orgacids', 'alkanes', 'stereo', 'substitution', 'additions', 'spectroscopy', 'aromatic', 'carbonyls', 'acyl', 'enolates'],
  algebra1: ['a1equations', 'a1linear', 'a1systems', 'a1exponents', 'a1polynomials', 'a1quadratics'],
  'arts-6-8': ['design68a', 'color68a', 'space68a', 'critique68a', 'reading68a', 'scales68a', 'texture68a', 'form68a'],
  algebra2: ['a2complex', 'a2polynomials', 'a2rational', 'a2logs', 'a2trig', 'a2sequences'],
  'arts-k5': ['linek5a', 'colork5a', 'formk5a', 'lookk5a', 'beatk5a', 'pitchk5a', 'instrk5a', 'songk5a'],
  'ms-world-history': ['humansmsw', 'mesomsw', 'egyptmsw', 'israelmsw', 'indiamsw', 'chinamsw', 'greecemsw', 'romemsw', 'empiresmsw', 'chinamedmsw', 'medievalmsw', 'renaissmsw', 'enlightenmsw'],
  music: ['notation', 'intervals', 'chords', 'voiceleading', 'progressions', 'embellishments', 'tonicization', 'modes', 'ibmsocio', 'ibmlisten', 'ibmdrama', 'ibmtech', 'ibmprocess', 'ibmmaker'],
  'linear-algebra': ['linsystems', 'linmatrices', 'lindet', 'linspaces', 'lineigen', 'linortho'],
  // the IB-only courses (Nov 28): registered empty ahead of their PRs, so each PR fills in only its own line
  'math-aa': ['ibnumber', 'ibfunctions', 'ibtrig', 'ibcomplex'],
  'math-ai': ['ibmodels', 'ibvoronoi'],
  'design-technology': ['dtusers', 'dtprototype', 'dtmaterials', 'dtsustain', 'dtstructures', 'dtmechanisms', 'dtelectronics', 'dtmanufacture'],
  'lit-performance': ['lpreaders', 'lptime', 'lptransform', 'lpassess'],
  'global-politics': ['gppower', 'gprights', 'gpdevelop', 'gppeace', 'gpchallenges'],
  'digital-society': ['dsinquiry', 'dsdata', 'dsnetworks', 'dsmedia', 'dsai', 'dschallenges'],
  'philosophy': ['beinghuman', 'philethics', 'epistemology', 'polphil', 'socialphil', 'philreligion', 'philscience', 'aesthetics', 'philtexts', 'philissues'],
  'anthropology': ['anthpractice', 'anthfield', 'anthbody', 'anthbelonging', 'anthconflict'],
  'world-religions': ['wrdharmic', 'wrabrahamic', 'wrothers', 'wrthemes'],
  'greek': ['grkalpha', 'grknouns', 'grkverbs', 'grksyntax', 'grkprose', 'grkhomer'],
  'theatre': ['theatremaking', 'stagingplays', 'worldtheatre', 'devising', 'theatretheory'],
  'film': ['filmimage', 'filmsound', 'filmcontext', 'filmroles', 'filmcollab'],
  'dance': ['dancebody', 'choreography', 'danceanalysis', 'worlddance', 'danceinvest'],
  'theory-of-knowledge': ['tokknower', 'tokthemes', 'tokmethods', 'tokhumanities', 'tokexhibition', 'tokessay'],
  'extended-essay': ['eequestion', 'eeresearch', 'eewriting'],
  'cas': ['casstrands', 'casproject'],
};
const subjectOf = ch => Object.keys(SUBJECTS).find(s => SUBJECTS[s].includes(ch));
export const chapterPath = ch => `/${subjectOf(ch) ?? 'physics'}/${ch}/`;
// a chapter's number within its subject
export const chapterNo = ch => subjectOf(ch) ? SUBJECTS[subjectOf(ch)].indexOf(ch) + 1 : Object.keys(CHAPTERS).indexOf(ch) + 1;

// a friend's invite (/ms/pricing/?ref=CODE) waits here until a sign-in, which claims it once (status() below)
const ref = new URLSearchParams(location.search).get('ref');
if (ref) try { localStorage.setItem('ref', ref); } catch {}

// the sign-in, as a cookie the server reads to send Premium chapters (middleware.js); kept current as it renews or ends
const keepCookie = s => { document.cookie = s ? `sb_at=${s.access_token}; Path=/; Max-Age=${Math.max(0, s.expires_at - Math.floor(Date.now() / 1000))}; SameSite=Lax; Secure`
  : 'sb_at=; Path=/; Max-Age=0; SameSite=Lax; Secure'; };
sb.auth.onAuthStateChange((e, s) => { keepCookie(s); if (e === 'SIGNED_OUT') { window.posthog?.reset?.(); import('./notes-store.js').then(m => m.forget()); } });   // js/track.js; an account's notes leave the browser   // js/track.js
export const session = async () => { const s = (await sb.auth.getSession()).data.session; keepCookie(s); return s; };
export const FREE_EXAMS = 1;   // AP practice exams a free account can start (public.free_exam_limit())
export { FREE_CHAPTERS } from './free.js';   // practice in these is free; the rest is Premium (public.chapter_free())

// { premium, plan, status, period_end }, or null when signed out
// (including a sign-in left over from a deleted account, which is dropped here)
export async function status() {
  const s = await session();
  if (!s) return null;
  window.posthog?.identify?.(s.user.id);   // this browser's analytics (js/track.js) belong to this account from now on
  // a new account, once: its first status() within 10 minutes of being made
  try { if (Date.now() - new Date(s.user.created_at) < 6e5 && localStorage.signed_up !== s.user.id) {
    window.posthog?.capture?.('signed_up', { provider: s.user.app_metadata?.provider }); localStorage.signed_up = s.user.id; } } catch {}
  let code = null;
  try { code = localStorage.getItem('ref'); } catch {}
  // claim_referral says no to your own code, a second code, or anyone who has bought before
  if (code) { const { error } = await sb.rpc('claim_referral', { p_code: code }); if (!error) window.atlasTrack?.('referral_claimed', {});
    try { localStorage.removeItem('ref'); } catch {} }
  // a new account: where its browser first came from (the nav's first-touch note, tools/build.mjs), sent once
  let ft = null;
  try { ft = !localStorage.ft_sent && JSON.parse(localStorage.ft || 'null'); } catch {}
  if (ft) { const { error } = await sb.rpc('record_signup_source', { p_src: ft.src || null, p_referrer: ft.ref || (ft.app ? `app:${ft.app}` : null), p_landing: ft.path || null });
    if (!error) try { localStorage.ft_sent = '1'; } catch {} }
  const { data, error } = await sb.rpc('my_status');
  if (error) throw error;
  if (data === null) await sb.auth.signOut({ scope: 'local' });
  try { localStorage.premium = data?.premium ? '1' : ''; } catch {}   // pages draw their first paint from it (skeletons)
  return data;
}

// call an edge function; its { error } becomes the thrown message
export async function fn(name, body = {}) {
  const { data, error } = await sb.functions.invoke(name, { body });
  if (!error) return data;
  const detail = await error.context?.json?.().catch(() => null);
  throw Object.assign(new Error(detail?.error || error.message), { status: error.context?.status, detail });
}

// a same-site path to come back to after signing in (never another origin)
export const safeNext = (s, dflt = '/ms/practice/') => (s && s.startsWith('/') && !s.startsWith('//') ? s : dflt);
// where a sign-in lands: a new account's first sign-in goes straight into a free set of the subject (or chapter) it came
// from, the subjects page if none (?start=1: there each subject's card goes straight to its first free set, since a new account
// left on the plain subjects page answered 5 times in 23, one sent into a set 13 in 15: PostHog, Nov 9–15); a returning one, or one already headed to a set, back to a locked chapter's Premium card (?paywall=1), to checkout, to the teachers' pages or to joining a class or to their account, to next
export function landing(user, next) {
  const first = user && Math.abs(new Date(user.last_sign_in_at) - new Date(user.email_confirmed_at ?? user.created_at)) < 60_000;
  if (!first || /[?&](?:set|paywall)=|^\/(?:[a-z-]+\/)?(?:pricing|teachers|join|account)\//.test(next)) return next;
  const seg = next.split(/[?#]/)[0].split('/').filter(Boolean);
  const base = ['id', 'ms', 'vi', 'zh', 'zh-tw', 'ja', 'ko', 'hi', 'es', 'pt'].includes(seg[0]) ? `/${seg.shift()}` : '';
  const here = chapterPath(seg[1] ?? '') === `/${seg[0]}/${seg[1]}/` && CHAPTERS[seg[1]] ? seg[1] : null;
  const ch = here && FREE_CHAPTERS.has(here) ? here : SUBJECTS[seg[0]]?.[0] ?? ((here || seg[0] === 'physics') && 'kinematics');   // a locked chapter: its subject's first (physics: the rest, so /physics/ too)
  if (!ch) return `${base}/subjects/?start=1`;   // no subject yet: the subjects page, each card opening its first free set
  return `${base}${chapterPath(ch)}?set=${ch}-1#0`;
}
// after a sign-in at /login/: the welcome page (site/welcome/) first, for an account that hasn't said who it is
// (student, parent, teacher) — but never between someone and a checkout, a class they're joining, or a paywall
export function onboard(dest) {
  try { if (localStorage.role) return dest; } catch {}
  if (/[?&](?:paywall|paid)=|^\/(?:[a-z-]+\/)?(?:pricing|join|welcome)\//.test(dest)) return dest;
  return `/ms/welcome/?next=${encodeURIComponent(dest)}`;
}
// Google sign-in, back at /login/ then on to next. On atlasclass.app we send people to Google ourselves (returning to
// /login/ with an ID token), so Google's screen names atlasclass.app; Supabase only checks the token. The raw nonce stays
// in this tab, Google gets its SHA-256. A locked chapter's card (tools/locked.mjs) and the login page both start it here.
// ponytail: previews keep Supabase's redirect (it names the Supabase address); they'd need their /login/ added
// as a redirect URI in Google Cloud to use ours.
const GOOGLE_CLIENT_ID = '187658114568-2schp6fbojhjk10q0nd52ot305bskqof.apps.googleusercontent.com';
const sha256 = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))]
  .map(b => b.toString(16).padStart(2, '0')).join('');
export async function googleSignIn(next) {
  if (location.hostname.endsWith('atlasclass.app')) {
    const nonce = crypto.randomUUID(), state = crypto.randomUUID();
    sessionStorage.setItem('google', JSON.stringify({ nonce, state, next }));
    location.assign('https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({ client_id: GOOGLE_CLIENT_ID,
      redirect_uri: `${location.origin}/login/`, response_type: 'id_token',
      scope: "openid email profile", nonce: await sha256(nonce), state, prompt: 'select_account' }));
    return null;
  }
  const { error } = await sb.auth.signInWithOAuth({ provider: 'google',
    options: { redirectTo: `${location.origin}/login/?next=${encodeURIComponent(next)}` } });
  return error;
}
// an app's own browser (Instagram, TikTok, Facebook, Snapchat, LinkedIn…): Google often refuses to sign in there, and an
// emailed link opens in another browser, so only the email's code signs this tab in
export const IN_APP = /Instagram|FBAN|FBAV|FB_IAB|musical_ly|BytedanceWebview|TikTok|Snapchat|LinkedInApp|Pinterest|Line\/|; wv\)/.test(navigator.userAgent);
export const loginUrl = next => `/ms/login/?next=${encodeURIComponent(next ?? location.pathname + location.search)}`;

export const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
