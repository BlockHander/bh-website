// Shared by the Premium pages: the Supabase client, the caller's status, function calls, and the top bar.
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';
import { FREE_CHAPTERS } from './free.js';

// Object.groupBy is Chrome 117 / Safari 17.4: the practice and exam pages group with it, so older browsers get this copy
Object.groupBy ??= (items, key) => { const out = Object.create(null); let i = 0; for (const x of items) (out[key(x, i++)] ??= []).push(x); return out; };
export const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export const CHAPTERS = { kinematics: "Kinematika", newton: "Hukum Newton", circular: "Gerak melingkar", energy: "Usaha dan energi",
  momentum: "Momentum", oscillations: "Osilasi", rotation: "Rotasi", fluids: "Fluida", electrostatics: "Elektrostatika",
  gauss: "Hukum Gauss", potential: "Potensial listrik", capacitors: "Kapasitor", circuits: "Rangkaian listrik",
  magnetism: "Medan magnet", induction: "Induksi",
  thermo: "Termodinamika", optics: "Optika geometri", waves: "Gelombang, bunyi, dan optika fisis", modern: "Fisika modern",
  limits: "Limit dan kekontinuan", derivatives: "Turunan", composite: "Fungsi komposisi, implisit, dan invers",
  rates: "Turunan dalam konteks", extrema: "Menganalisis fungsi", integrals: "Integrasi dan akumulasi",
  diffeq: "Persamaan diferensial", applications: "Penerapan integral", parametric: "Fungsi parametrik, polar, dan vektor",
  series: "Deret tak hingga",
  polyrational: "Fungsi polinomial dan rasional", explog: "Fungsi eksponensial dan logaritma",
  trigpolar: "Fungsi trigonometri dan polar", vectors: "Parameter, vektor, dan matriks",
  rigidmotion: "Transformasi dan kekongruenan", geoproof: "Pembuktian dan konstruksi", similarity: "Kesebangunan, segitiga siku-siku, dan trigonometri",
  circlegeo: "Lingkaran", coordgeo: "Geometri koordinat", solidgeo: "Pengukuran, bangun ruang, dan pemodelan",
  biochem: "Kimia kehidupan", cells: "Struktur dan fungsi sel", energetics: "Energetika sel",
  signaling: "Komunikasi sel dan siklus sel", heredity: "Pewarisan sifat", genes: "Ekspresi dan regulasi gen",
  evolution: "Seleksi alam", ecology: "Ekologi",
  atoms: "Struktur dan sifat atom", bonding: "Struktur dan sifat senyawa", substances: "Sifat zat dan campuran",
  reactions: "Reaksi kimia", kinetics: "Kinetika", thermochem: "Termokimia", equilibrium: "Kesetimbangan",
  acids: "Asam dan basa", electrochem: "Termodinamika dan elektrokimia",
  onevar: "Menjelajahi data satu variabel", twovar: "Menjelajahi data dua variabel", collecting: "Mengumpulkan data",
  probability: "Peluang dan variabel acak", sampling: "Distribusi sampling", proportions: "Inferensi untuk proporsi",
  means: "Inferensi untuk rata-rata", chisquare: "Uji khi-kuadrat", slopes: "Inferensi untuk kemiringan",
  contact: "Kontak dan penaklukan", colonial: "Amerika masa kolonial", revolution: "Revolusi dan Konstitusi", republic: "Republik awal",
  civilwar: "Perang Saudara dan Rekonstruksi", gilded: "Zaman Emas", worldwars: "Imperium, perang, dan depresi", coldwar: "Perang Dingin dan hak-hak sipil",
  present: "Konservatisme dan era global",
  tapestry: "Jalinan global", networks: "Jaringan pertukaran", landempires: "Kekaisaran darat", transoceanic: "Keterhubungan lintas samudra",
  revolutions: "Revolusi", imperialism: "Akibat industrialisasi", globalconflict: "Konflik global",
  decolonization: "Perang Dingin dan dekolonisasi", globalization: "Globalisasi",
  scarcity: "Konsep dasar ekonomi", indicators: "Indikator ekonomi dan siklus bisnis", adas: "Pendapatan nasional dan penentuan harga",
  money: "Sektor keuangan", stabilization: "Konsekuensi jangka panjang kebijakan stabilisasi", trade: "Ekonomi terbuka: perdagangan dan keuangan internasional",
  choice: "Konsep dasar ekonomi", markets: "Penawaran dan permintaan", production: "Produksi, biaya, dan persaingan sempurna",
  imperfect: "Persaingan tidak sempurna", factors: "Pasar faktor produksi", failure: "Kegagalan pasar dan peran pemerintah",
  foundations: "Dasar-dasar demokrasi Amerika", branches: "Interaksi antarcabang pemerintahan", liberties: "Kebebasan sipil dan hak sipil",
  ideologies: "Ideologi dan keyakinan politik Amerika", participation: "Partisipasi politik",
  objects: "Menggunakan objek dan metode", selection: "Seleksi dan iterasi", classes: "Pembuatan kelas", collections: "Kumpulan data",
  creative: "Pengembangan kreatif", data: "Data", algorithms: "Algoritma dan pemrograman", systems: "Sistem komputer dan jaringan",
  impact: "Dampak komputasi",
  cyberintro: "Pengantar keamanan", spaces: "Mengamankan ruang", netsec: "Mengamankan jaringan", devicesec: "Mengamankan perangkat",
  appsec: "Mengamankan aplikasi dan data",
  ecosystems: "Dunia makhluk hidup: ekosistem", biodiversity: "Dunia makhluk hidup: keanekaragaman hayati", populations: "Populasi",
  earthsystems: "Sistem Bumi dan sumber daya", landwater: "Penggunaan lahan dan air", energyres: "Sumber daya energi dan konsumsi",
  airpollution: "Pencemaran atmosfer", pollution: "Pencemaran perairan dan daratan", globalchange: "Perubahan global",
  biopsych: "Dasar biologis perilaku", cognition: "Kognisi", development: "Perkembangan dan pembelajaran",
  social: "Psikologi sosial dan kepribadian", health: "Kesehatan mental dan fisik",
  notation: "Dasar-dasar musik I", intervals: "Dasar-dasar musik II", chords: "Triad dan akor septim",
  voiceleading: "Fungsi akor, kadens, dan frasa", progressions: "Progresi akor", embellishments: "Hiasan melodi dan motif",
  tonicization: "Fungsi sekunder", modes: "Mode dan bentuk",
  elements3d: "Unsur seni rupa 3-D", principles3d: "Prinsip seni rupa 3-D", materials3d: "Bahan dan proses",
  inquiry3d: "Penyelidikan dan investigasi", sustained3d: "Sustained Investigation", selected3d: "Selected Works dan presentasi",
  msmatter: "Atom dan molekul", msreactions: "Reaksi kimia", msforces: "Gaya dan gerak", msfields: "Gaya jarak jauh",
  msenergy: "Energi", mswaves: "Gelombang dan informasi",
  forces35s: "Gaya dan magnet", life35s: "Siklus hidup dan sifat", weather35s: "Cuaca dan iklim", energy35s: "Energi",
  waves35s: "Gelombang dan informasi", senses35s: "Struktur tubuh dan indra", surface35s: "Permukaan Bumi yang berubah",
  matter35s: "Materi dan perubahannya", foodweb35s: "Jaring-jaring makanan dan siklus materi", spheres35s: "Lapisan Bumi dan air",
  sky35s: "Matahari, bintang, gravitasi, dan bayangan",
  mult35: "Perkalian dan pembagian", place35: "Nilai tempat dan empat operasi", frac35: "Pecahan",
  measure35: "Pengukuran dan data", shapes35: "Geometri",
  maps35h: "Peta dan lima tema", regions35h: "Wilayah Amerika Serikat", nations35h: "Bangsa-bangsa asli Amerika Utara",
  colonies35h: "Penjelajahan dan tiga belas koloni", revolution35h: "Revolusi Amerika", government35h: "Konstitusi dan pemerintahan kita",
  economics35h: "Ekonomi", growth35h: "Bangsa yang tumbuh",
  words35e: "Mempelajari kata", stories35e: "Membaca cerita", poetry35e: "Puisi, drama, dan bahasa kiasan", info35e: "Membaca teks informasi",
  opinion35e: "Menulis opini", writing35e: "Menulis informasi dan narasi", grammar35e: "Tata bahasa dan kaidah penulisan", research35e: "Riset dan presentasi",
  incomepf: "Menghasilkan pendapatan", spendingpf: "Pengeluaran", savingpf: "Menabung", investingpf: "Berinvestasi", creditpf: "Mengelola kredit", riskpf: "Mengelola risiko",
  space: "Vektor dan ruang", spacecurves: "Kurva di ruang", partials: "Turunan parsial", gradient: "Gradien dan optimasi",
  multiple: "Integral ganda", fields: "Medan vektor dan integral garis", flux: "Fluks, Stokes, dan divergensi",
  mscells: "Sel", msbody: "Sistem tubuh", lifeenergy: "Materi dan energi dalam organisme", msecosystems: "Ekosistem",
  msheredity: "Pewarisan sifat dan reproduksi", msevolution: "Evolusi",
  crystals: "Atom dan kristal", imperfections: "Cacat dan difusi", mechprops: "Sifat mekanik",
  matfailure: "Penguatan dan kegagalan", phasediagrams: "Diagram fase", ceramicspolymers: "Keramik, polimer, dan komposit",
  relativity: "Waktu dan panjang", spacetime: "Ruang-waktu", relenergy: "Energi relativistik", lightquanta: "Cahaya sebagai partikel",
  atommodels: "Atom", nuclei: "Inti atom", particles: "Partikel dan kosmos",
  prehistory: "Prasejarah Global", mediterranean: "Mediterania Kuno", earlyeurope: "Eropa Awal dan Amerika Kolonial",
  latereurope: "Eropa Lanjut dan Amerika", indigenous: "Amerika Pribumi", africa: "Afrika", westasia: "Asia Barat dan Tengah",
  asia: "Asia Selatan, Timur, dan Tenggara", pacific: "Pasifik", globalcontemporary: "Kontemporer Global",
  ecvariables: "Variabel dan elemen rangkaian", eckirchhoff: "Hukum Kirchhoff", ecanalysis: "Analisis simpul dan mesh", ectheorems: "Teorema rangkaian", ecopamps: "Penguat operasional", ecfirstorder: "Rangkaian orde pertama", ecsecondorder: "Rangkaian orde kedua", ecphasors: "Sinusoida dan fasor", ecfilters: "Respons frekuensi",
  origins: "Asal-Usul Diaspora Afrika", enslavement: "Kebebasan, Perbudakan, dan Perlawanan", practicefreedom: "Praktik Kebebasan", movements: "Gerakan dan Perdebatan",
  medievallit: "La época medieval", renaclit: "El siglo XVI", barrocolit: "El siglo XVII", romantlit: "La literatura romántica, realista y naturalista",
  modernlit: "La Generación del 98 y el Modernismo", vanglit: "Teatro y poesía del siglo XX", boomlit: "El Boom latinoamericano", contemplit: "Escritores contemporáneos de Estados Unidos y España",
  familieses: "Keluarga dan komunitas", culturees: "Bahasa dan budaya", artes: "Seni dan kreativitas", sciencees: "Sains dan teknologi", lifees: "Kehidupan masa kini", globales: "Konteks global",
  familiesfr: "Keluarga dan komunitas", culturefr: "Bahasa dan budaya", artfr: "Seni dan kreativitas", sciencefr: "Sains dan teknologi", lifefr: "Kehidupan masa kini", globalfr: "Konteks global",
  familiesit: "Keluarga dan komunitas", cultureit: "Bahasa dan budaya", artit: "Seni dan kreativitas", scienceit: "Sains dan teknologi", lifeit: "Kehidupan masa kini", globalit: "Konteks global",
  familiesde: "Keluarga dan komunitas", culturede: "Bahasa dan budaya", artde: "Seni dan kreativitas", sciencede: "Sains dan teknologi", lifede: "Kehidupan masa kini", globalde: "Konteks global",
  familiesja: "Keluarga dan komunitas", cultureja: "Bahasa dan budaya", artja: "Seni dan kreativitas", scienceja: "Sains dan teknologi", lifeja: "Kehidupan masa kini", globalja: "Konteks global",
  familieszh: "Keluarga dan komunitas", culturezh: "Bahasa dan budaya", artzh: "Seni dan kreativitas", sciencezh: "Sains dan teknologi", lifezh: "Kehidupan masa kini", globalzh: "Konteks global",
  aminoacids: "Asam amino dan protein", binding: "Fungsi protein: mengikat oksigen", enzymekinetics: "Enzim", glycolysis: "Glikolisis dan glukoneogenesis",
  citriccycle: "Siklus asam sitrat", oxphos: "Fosforilasi oksidatif",
  humansmsw: "Manusia purba dan revolusi pertanian", mesomsw: "Mesopotamia", egyptmsw: "Mesir Kuno dan Kush", israelmsw: "Israel Kuno dan Yudaisme", indiamsw: "India Kuno", chinamsw: "Tiongkok Kuno",
  greecemsw: "Yunani Kuno", romemsw: "Romawi Kuno", empiresmsw: "Islam, Afrika, dan Amerika", chinamedmsw: "Tiongkok abad pertengahan dan bangsa Mongol", medievalmsw: "Eropa dan Jepang abad pertengahan", renaissmsw: "Renaisans, Reformasi, dan penjelajahan", enlightenmsw: "Revolusi Ilmiah dan Pencerahan",
  coloniesmsu: "Tiga belas koloni", roadmsu: "Jalan menuju revolusi", revolutionmsu: "Revolusi Amerika", constitutionmsu: "Konstitusi", rightsmsu: "Bill of Rights dan kewarganegaraan", republicmsu: "Republik awal", westmsu: "Ekspansi ke barat dan reformasi", sectionmsu: "Sektionalisme dan perbudakan", civilwarmsu: "Perang Saudara", reconmsu: "Rekonstruksi",
  msskies: "Matahari, Bumi, dan Bulan", mssolar: "Gravitasi dan tata surya", msrocks: "Batuan, fosil, dan waktu geologi", msplates: "Tektonik lempeng dan permukaan Bumi",
  msweather: "Air, cuaca, dan iklim", mshumans: "Bumi dan aktivitas manusia",
  plot68e: "Alur, konflik, dan tokoh", theme68e: "Tema dan sudut pandang", poetry68e: "Puisi dan bahasa kiasan",
  info68e: "Membaca teks informasi", evalarg68e: "Menilai argumen", writearg68e: "Menulis argumen",
  writing68e: "Menulis informasi dan narasi", grammar68e: "Tata bahasa dan kalimat", vocab68e: "Kosakata",
  asymptotics: "Analisis algoritma", linkedlists: "Senarai, tumpukan, dan antrean", hashtables: "Tabel hash", searchtrees: "Pohon dan heap",
  sortalgos: "Pengurutan", graphalgos: "Algoritma graf", algodesign: "Perancangan algoritma",
  panumber: "Bilangan rasional, pangkat, dan akar", paratio: "Rasio, laju, dan persen", paexpr: "Ekspresi, persamaan, dan pertidaksamaan",
  paline: "Hubungan linear dan fungsi", pashape: "Geometri", padata: "Statistika dan peluang",
  countingprob: "Ruang sampel dan pencacahan", conditionalprob: "Peluang bersyarat", discreteprob: "Variabel acak diskret",
  continuousprob: "Variabel acak kontinu", jointprob: "Distribusi gabungan", limitsprob: "Pertidaksamaan dan teorema limit",
  stellar: "Matahari dan bintang", cosmos: "Dentuman Besar", gravorbits: "Orbit dan gravitasi", deeptime: "Sejarah Bumi",
  platemotion: "Interior Bumi dan tektonik lempeng", earthcycles: "Air, batuan, dan umpan balik", climatesystem: "Iklim dan siklus karbon", earthhumans: "Bumi dan aktivitas manusia",
  defirst: "Persamaan orde pertama", denonlinear: "Sistem nonlinear", desystems: "Sistem linear", delaplace: "Transformasi Laplace", deforced: "Osilasi paksa", desecond: "Persamaan linear orde kedua", demodels: "Persamaan otonom dan model",
  fluidprops: "Sifat-sifat fluida ", fluidstatics: "Tekanan dan statika fluida ", fluidforces: "Gaya pada permukaan dan gaya apung ",
  fluidflow: "Medan aliran dan Bernoulli ", fluidcv: "Volume atur ", fluidpipes: "Analisis dimensi dan aliran dalam pipa ",
  particlemotion: "Kinematika Partikel", particleforces: "Gaya dan Percepatan", workenergy: "Usaha dan Energi", impulse: "Impuls dan Momentum",
  rigidkinematics: "Kinematika Bidang Benda Tegar", rigidforces: "Kinetika Bidang Benda Tegar",
  elements2d: "Unsur desain 2D", principles2d: "Prinsip desain 2D", color2d: "Warna", composition2d: "Komposisi dan ruang", typeimage2d: "Tipografi dan citra", inquiry2d: "Sustained Investigation", presenting2d: "Selected Works dan penyajiannya",
  marksdraw: 'Mark-making', linedraw: "Garis", surfacedraw: "Permukaan", spacedraw: "Ruang", lightdraw: "Cahaya dan bayangan",
  tdsystems: "Sistem dan sifat", tdpure: "Zat murni", tdfirstlaw: "Energi dan hukum pertama", tdcontrol: "Volume atur ", tdsecondlaw: "Hukum kedua", tdentropy: "Entropi", tdcycles: "Siklus daya dan pendinginan",
  compositiondraw: "Komposisi", inquirydraw: "Sustained investigation", selecteddraw: "Selected works",
  character: "Karakter", setting: "Latar", structure: "Alur dan struktur", narration: "Narasi", figurative: "Bahasa figuratif", litargument: "Argumen sastra",
  latprose: "Membaca prosa Latin", vesuvius: "Plinius: letusan Gunung Vesuvius", plinyletters: "Plinius: hantu, Trajanus, dan Calpurnia", aeneidtroy: "Aeneid: Buku 1 dan 2", aeneidfate: "Aeneid: Buku 4 sampai 12", latproject: "Puisi Latin dan proyek kursus",
  renaissance: "Renaisans dan penjelajahan", reformation: "Zaman Reformasi", absolutism: "Absolutisme dan konstitusionalisme",
  enlightenment: "Perkembangan ilmiah, filosofis, dan politik", crisis: "Konflik, krisis, dan reaksi pada akhir abad ke-18",
  industrialization: "Industrialisasi dan dampaknya", perspectives: "Perspektif dan perkembangan politik abad ke-19",
  conflicts: "Konflik global abad ke-20", contemporary: "Perang Dingin dan Eropa kontemporer",
  rhetsit: "Situasi retoris", claims: "Klaim dan bukti", reasoning: "Penalaran dan organisasi", style: 'Style',
  synthesis: "Esai sintesis", rhetanalysis: "Esai analisis retoris", argument: "Esai argumentasi",
  spatial: "Berpikir secara geografis", migration: "Penduduk dan migrasi", culture: "Pola budaya", political: "Pola politik",
  agriculture: "Pertanian dan penggunaan lahan perdesaan", urban: "Kota dan penggunaan lahan perkotaan", industry: "Industri dan pembangunan",
  regimes: "Sistem politik, rezim, dan pemerintahan", institutions: "Lembaga politik", politicalculture: "Budaya politik dan partisipasi",
  electoral: "Sistem partai dan pemilu serta organisasi warga", econchange: "Perubahan politik dan ekonomi serta pembangunan",
  ventures: "Bisnis, persaingan, dan ide baru", marketing: "Pemasaran", borrowing: "Menabung dan meminjam secara pribadi",
  accounting: "Keuangan dan akuntansi bisnis", strategy: "Manajemen dan strategi", budgeting: "Tujuan pribadi, penganggaran, dan investasi",
  oskernel: "Apa yang dilakukan sistem operasi", osprocess: "Proses", osschedule: "Penjadwalan CPU", osmemory: "Memori virtual", osthreads: "Konkurensi", osfiles: "Sistem berkas",
  logic: "Logika", proofs: "Bukti dan induksi", relations: "Himpunan, fungsi, dan relasi", combinatorics: "Pencacahan", numbertheory: "Teori bilangan", graphtheory: "Graf dan pohon",
  g6ratios: "Rasio dan laju", g6numbers: "Sistem bilangan", g6expressions: "Ekspresi dan persamaan", g6geometry: "Luas, luas permukaan, dan volume", g6stats: "Statistika",
  aeroflow: "Udara dalam penerbangan", airfoils: "Airfoil dan gaya angkat", aerodrag: "Hambatan dan lapisan batas", finitewings: "Sayap berhingga",
  shockwaves: "Lebih cepat dari bunyi", flightperf: "Kinerja pesawat",
  forcevectors: "Vektor gaya", particleeq: "Kesetimbangan partikel", moments: "Momen dan sistem ekuivalen", rigideq: "Kesetimbangan benda tegar",
  trusses: "Rangka batang, rangka, dan mesin", shearmoment: "Gaya dalam dan balok", dryfriction: "Gaya gesek", centroids: "Sentroid dan momen inersia",
  lightrays: "Cahaya dan sinar", mirrors: "Cermin dan pemantulan", lenses: "Pembiasan dan lensa", instruments: "Alat optik",
  interference: "Interferensi", diffraction: "Difraksi", polarization: "Polarisasi",
  bits: "Bit dan bilangan", gates: "Logika kombinasional", sequential: "Logika sekuensial", isa: "Set instruksi", datapath: "Prosesor siklus tunggal", pipelining: "Pipelining", caches: "Hierarki memori",
  bodyplan: "Rancangan tubuh", skinbone: "Kulit, tulang, dan sendi", muscles: "Otot dan gerak", nervous: "Sistem saraf dan indra",
  endocrine: "Hormon dan reproduksi", cardio: "Darah, jantung, dan pembuluh", breathing: "Pernapasan dan pertukaran gas", digestion: "Pencernaan dan metabolisme",
  urinary: "Ginjal dan keseimbangan cairan",
  orgstructure: "Struktur dan ikatan", orgacids: "Asam dan basa", alkanes: "Alkana dan sikloalkana", stereo: "Stereokimia",
  substitution: "Substitusi dan eliminasi", additions: "Alkena dan alkuna", spectroscopy: "Spektroskopi", aromatic: "Senyawa konjugasi dan aromatik",
  carbonyls: "Aldehida dan keton", acyl: "Asam karboksilat dan turunannya", enolates: "Enol dan enolat",
  device: "Mengelola koneksiku", soho: "Mengelola koneksi bersama", lan: "Mengelola banyak koneksi", global: "Mengelola koneksi global kita",
  openchannel: "Saluran terbuka", waterwaves: "Gelombang air", shiphydro: "Benda di dalam air", hydromachines: "Pompa, turbin, dan lonjakan tekanan",
  pyvalues: "Nilai, nama, dan tipe", pyflow: "Keputusan dan perulangan", pyfuncs: "Fungsi", pylists: "List, tuple, dan string",
  pydicts: "Dictionary, set, dan berkas", pyclasses: "Kelas dan pengecualian", pyalgos: "Pencarian, pengurutan, dan efisiensi",
  countk2: "Pencacahan", addk2: "Penjumlahan dan pengurangan", placek2: "Nilai tempat", lengthk2: "Mengukur panjang", timek2: "Waktu dan uang",
  datak2: "Data dan grafik", shapesk2: "Bangun dan pembagian sama besar",
  schoolk2h: "Aku dan sekolahku", familyk2h: "Keluarga dulu dan sekarang", mapsk2h: "Peta dan globe", communityk2h: "Lingkunganku",
  goodsk2h: "Kebutuhan, keinginan, barang, dan jasa", citizenk2h: "Menjadi warga negara yang baik",
  pushk2s: "Dorongan dan tarikan", sunk2s: "Sinar Matahari, kehangatan, dan cuaca", needsk2s: "Apa yang dibutuhkan makhluk hidup", lightk2s: "Cahaya dan bunyi",
  partsk2s: "Bagian tumbuhan dan hewan", skyk2s: "Pola di langit", matterk2s: "Bahan dan sifat-sifatnya",
  habitatk2s: "Habitat, biji, dan penyerbuk", landk2s: "Daratan dan perairan",
  hashing: "Fungsi hash", keys: "Kunci dan tanda tangan", ledger: "Transaksi dan blok", mining: "Bukti kerja", stake: "Bukti kepemilikan dan BFT", contracts: "Kontrak pintar",
  linsystems: "Persamaan linear", linmatrices: "Matriks dan transformasi", lindet: "Determinan", linspaces: "Ruang vektor",
  lineigen: "Nilai eigen dan vektor eigen", linortho: "Ortogonalitas dan kuadrat terkecil",
  qorigins: "Gagasan kuantum", wavefn: "Fungsi gelombang", qwells: "Keadaan terikat", qbarriers: "Hamburan dan penerowongan", qformalism: "Formalisme",
  qhydrogen: "Atom hidrogen", qspin: "Spin dan keterbelitan",
  cytoscope: "Mengamati sel", cytomembrane: "Membran dan potensial", cytosorting: "Penyortiran protein", cytotraffic: "Lalu lintas vesikel", cytoskeleton: "Sitoskeleton", cytocycle: "Siklus sel, kematian sel, dan kanker",
  mendelian: "Pewarisan Mendel", genemapping: "Pautan dan pemetaan", dnareplication: "DNA dan replikasinya", geneexpression: "Dari gen ke protein", generegulation: "Regulasi gen", mutationrepair: "Mutasi dan perbaikan", popgenetics: "Genetika populasi dan kuantitatif", genomics: "Genom dan bioteknologi",
  a1equations: "Persamaan dan pertidaksamaan", a1linear: "Fungsi linear", a1systems: "Sistem persamaan dan pertidaksamaan",
  a1exponents: "Eksponen dan fungsi eksponensial", a1polynomials: "Polinomial dan pemfaktoran", a1quadratics: "Fungsi dan persamaan kuadrat",
  design68a: "Unsur dan prinsip desain", color68a: "Teori warna", space68a: "Menggambar ruang", critique68a: "Seni lintas budaya dan zaman",
  reading68a: "Membaca notasi musik", scales68a: "Tangga nada, interval, dan akor", texture68a: "Melodi, harmoni, dan tekstur", form68a: "Gaya dan bentuk musik",
  a2complex: "Persamaan kuadrat dan bilangan kompleks", a2polynomials: "Fungsi polinomial", a2rational: "Fungsi rasional dan fungsi akar",
  a2logs: "Fungsi eksponensial dan logaritma", a2trig: "Fungsi trigonometri", a2sequences: "Barisan dan deret",
  linek5a: "Garis dan bangun", colork5a: "Warna", formk5a: "Bentuk, ruang, dan tekstur", lookk5a: "Pola, keseimbangan, dan mengamati karya seni",
  beatk5a: "Ketukan dan ritme", pitchk5a: "Nada dan melodi", instrk5a: "Alat musik dan bunyinya", songk5a: "Bentuk musik",
  soundsk2e: "Huruf dan bunyi", phonicsk2e: "Fonik", fluencyk2e: "Kata yang sering muncul dan kelancaran membaca", storiesk2e: "Membaca cerita",
  infok2e: "Membaca untuk belajar", writingk2e: "Menulis", grammark2e: "Tata bahasa dan kata",
  // the IB courses' chapters (Nov 28): each IB PR adds its own after its own marker, so the PRs don't touch the same lines
  // IB math and core (math-aa, math-ai, theory-of-knowledge, extended-essay, cas)
  ibnumber: "Bilangan, barisan, dan keuangan", ibfunctions: "Fungsi", ibtrig: "Segitiga dan tiga dimensi", ibcomplex: "Bilangan kompleks",
  ibmodels: "Pemodelan dengan fungsi", ibvoronoi: "Diagram Voronoi",
  tokknower: "Pengetahuan dan sang pengenal", tokthemes: "Tema pilihan", tokmethods: "Matematika dan ilmu pengetahuan alam", tokhumanities: "Sejarah dan seni",
  tokexhibition: "Pameran TOK", tokessay: "Esai TOK", eequestion: "Memilih sebuah pertanyaan", eeresearch: "Riset dan sumber",
  eewriting: "Menulis dan merefleksikan", casstrands: "Kreativitas, aktivitas, layanan", casproject: "Proyek CAS dan refleksi",

  // IB sciences
  greenhouse: "Efek rumah kaca", chemmaterials: "Dari model hingga material", fuels: "Energi dari bahan bakar", transitionmetals: "Unsur transisi",
  cellorigins: "Asal-usul sel dan virus", plantbio: "Transpor pada tumbuhan dan potensial air", immunity: "Pertahanan terhadap penyakit", reproduction: "Reproduksi",
  esssystems: "Sistem dan keberlanjutan", esslenses: "Hukum, ekonomi, dan etika", databases: "Basis data", mlbasics: "Pembelajaran mesin", nosql: "Selain basis data relasional", mlmodels: "Model pembelajaran mesin",
  sehsnutrition: "Gizi dan sistem energi", sehstraining: "Latihan", sehsfatigue: "Kelelahan dan pemulihan", sehsmovement: "Gerakan dan tuas", sehsforces: "Gaya dalam olahraga",
  sehsinjury: "Cedera", sehsmotor: "Pembelajaran gerak", sehspsych: "Psikologi olahraga",
  dtusers: "Merancang untuk manusia", dtprototype: "Proses desain dan pembuatan prototipe", dtmaterials: "Bahan", dtsustain: "Desain berkelanjutan",
  dtstructures: "Struktur", dtmechanisms: "Mekanisme", dtelectronics: "Sistem elektronik", dtmanufacture: "Manufaktur dan produksi",

  // IB languages and English
  abidentes: "Identitas", abexperes: "Pengalaman", abingenes: "Kecerdikan manusia", absocietyes: "Organisasi sosial", abplanetes: "Berbagi planet",
  ibbes: "IB Bahasa Spanyol B: teks, tugas, dan ujian lisan", ibblites: "Sastra dalam Language B HL",
  abidentfr: "Identitas", abexperfr: "Pengalaman", abingenfr: "Kecerdikan manusia", absocietyfr: "Organisasi sosial", abplanetfr: "Berbagi planet",
  ibbfr: "IB Bahasa Prancis B: teks, tugas, dan ujian lisan", ibblitfr: "Sastra dalam Language B HL",
  abidentde: "Identitas", abexperde: "Pengalaman", abingende: "Kecerdikan manusia", absocietyde: "Organisasi sosial", abplanetde: "Berbagi planet",
  ibbde: "IB Bahasa Jerman B: teks, tugas, dan ujian lisan", ibblitde: "Sastra dalam Language B HL",
  abidentit: "Identitas", abexperit: "Pengalaman", abingenit: "Kecerdikan manusia", absocietyit: "Organisasi sosial", abplanetit: "Berbagi planet",
  ibbit: "IB Bahasa Italia B: teks, tugas, dan ujian lisan", ibblitit: "Sastra dalam Language B HL",
  abidentzh: "Identitas", abexperzh: "Pengalaman", abingenzh: "Kecerdikan manusia", absocietyzh: "Organisasi sosial", abplanetzh: "Berbagi planet",
  ibbzh: "IB Bahasa Mandarin B: teks, tugas, dan ujian lisan", ibblitzh: "Sastra dalam Language B HL",
  abidentja: "Identitas", abexperja: "Pengalaman", abingenja: "Kecerdikan manusia", absocietyja: "Organisasi sosial", abplanetja: "Berbagi planet",
  ibbja: "IB Bahasa Jepang B: teks, tugas, dan ujian lisan", ibblitja: "Sastra dalam Language B HL",
  ibllreaders: "Pembaca, penulis, dan teks", ibllcontext: "Waktu dan ruang", ibllintertext: "Intertekstualitas: menghubungkan teks", ibllassess: "Penilaian",
  iblitreaders: "Pembaca, penulis, dan teks", iblittime: "Waktu dan ruang", iblitintertext: "Intertekstualitas: menghubungkan teks", iblitassess: "Penilaian",
  iblatunseen: "Terjemahan teks yang belum pernah dilihat", iblatcore: "Membaca teks inti", iblatcontext: "Waktu, ruang, dan budaya", iblatcomp: "Komposisi dan dosir riset",
  grkalpha: "Alfabet dan membaca", grknouns: "Kata benda, artikel, dan kata sifat", grkverbs: "Kata kerja", grksyntax: 'Sentences: particles, infinitives and clauses', grkprose: "Membaca prosa Attik", grkhomer: "Homeros dan puisi",
  lpreaders: "Pembaca, penulis, dan teks", lptime: "Waktu dan ruang", lptransform: "Intertekstualitas dan transformasi", lpassess: "Penilaian",

  // IB social studies
  beinghuman: 'Being human',
  anthpractice: "Mengenal antropologi",
  anthfield: "Melakukan antropologi",
  anthbody: "Mengklasifikasi, menyembuhkan, dan tubuh",
  anthbelonging: "Keanggotaan, komunikasi, dan perpindahan",
  anthconflict: "Konflik, pembangunan, dan pertukaran",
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
  dsinquiry: "Inkuiri, konsep, dan konteks",
  dsdata: "Data dan algoritma",
  dsnetworks: "Komputer, jaringan, dan internet",
  dsmedia: "Media",
  dsai: "Kecerdasan buatan, robot, dan teknologi otonom",
  dschallenges: "Tantangan dan intervensi",
  gppower: "Memahami kekuasaan dan politik global",
  gprights: "Hak dan keadilan",
  gpdevelop: "Pembangunan dan keberlanjutan",
  gppeace: "Perdamaian dan konflik",
  gpchallenges: "Tantangan politik global",
  psymethods: 'Research methodology',
  behavioral: "Ekonomi perilaku dan peran pemerintah",
  poverty: "Ketimpangan dan kemiskinan",
  tradepolicy: "Perdagangan, proteksi, dan integrasi",
  devecon: "Ekonomi pembangunan",
  psyextend: 'Culture, motivation and technology',
  hrm: "Manajemen sumber daya manusia",
  bmfinance: "Keuangan: pendanaan, rasio, dan investasi",
  histmethod: "Berpikir secara historis: konsep dan sumber",
  operations: "Manajemen operasi",
  displacement: "Konflik dan pengungsian",
  transitions: "Transisi politik dan ekonomi",
  climatehistory: "Iklim dan inovasi",
  authoritarian: "Pemerintahan otoriter",
  climate: "Iklim global: kerentanan dan ketahanan",
  popmovements: "Gerakan rakyat, protes, dan perubahan",
  asiaoceania: "Asia dan Oseania",
  africame: "Afrika dan Timur Tengah",
  resources: "Konsumsi dan keamanan sumber daya global",
  freshwater: "Air tawar",
  oceans: "Samudra dan tepi pesisir",
  extreme: "Lingkungan ekstrem",
  hazards: "Bahaya geofisika",
  leisure: "Rekreasi, pariwisata, dan olahraga",
  foodhealth: "Pangan dan kesehatan",
  globalpower: 'Global interactions: power, development and diversity',
  globalrisks: "Risiko global dan ketahanan",

  // IB arts
  ibmsocio: 'Music for sociocultural and political expression', ibmlisten: 'Music for listening and performance', ibmdrama: 'Music for dramatic impact, movement and entertainment',
  ibmtech: 'Music technology in the digital age', ibmprocess: 'Exploring, experimenting and presenting', ibmmaker: 'The contemporary music-maker',
  ibvainquiry: "Berkarya seni sebagai inkuiri", ibvaforms: "Bentuk berkarya seni", ibvaportfolio: 'The art-making inquiries portfolio', ibvaconnect: "Studi keterkaitan",
  ibvaproject: "Proyek seniman", ibvaresolved: "Karya seni yang tuntas",
  theatremaking: 'The language of the stage', stagingplays: 'Staging play texts', worldtheatre: 'World theatre traditions', devising: 'Creating original theatre', theatretheory: 'Performing theatre theory',
  filmimage: "Membaca film: citra", filmsound: "Membaca film: penyuntingan dan suara", filmcontext: "Mengontekstualisasikan film", filmroles: "Peran dalam produksi film", filmcollab: "Memproduksi film secara kolaboratif",
  dancebody: "Tubuh penari", choreography: "Komposisi", danceanalysis: "Menganalisis tari", worlddance: "Kajian tari dunia", danceinvest: "Investigasi tari",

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

// a friend's invite (/id/pricing/?ref=CODE) waits here until a sign-in, which claims it once (status() below)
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
export const safeNext = (s, dflt = '/id/practice/') => (s && s.startsWith('/') && !s.startsWith('//') ? s : dflt);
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
  return `/id/welcome/?next=${encodeURIComponent(dest)}`;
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
export const loginUrl = next => `/id/login/?next=${encodeURIComponent(next ?? location.pathname + location.search)}`;

export const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
