// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Public-domain poems (Lorca's 1928 romance, Storni's 1919 poem) are
// quoted whole from the first editions named in model.js. The copyrighted works of the unit (La casa de Bernarda Alba,
// Dragún, Neruda, Guillén, Morejón, Julia de Burgos) are described in Atlas's own words, with at most one line quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/id/js/speech.js';

const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
// a model sentence for an answer, in Spanish as the exam asks
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));

export const PAGES = [
  {
    kicker: "Bab 6", title: "Teatro y poesía del siglo XX", sub: "panggung, balada, dan diri yang terbelah",
    body: `
      <p class="lede">Unit 6 kursus ini menghimpun delapan karya yang ditulis antara ${W.storni.year} dan ${W.morejon.year}, dari Madrid dan Granada hingga Havana, San Juan, dan Buenos Aires: dua drama dan enam puisi. Karya-karya itu lahir dari satu abad avant-garde, perang saudara, kediktatoran, dan revolusi.</p>
      <p>Gambar menjalankan abad itu sepanjang sebuah garis dan menancapkan pin pada setiap karya di tempat ia ditulis. Di Spanyol, para penyair 1920-an (kemudian disebut <i>Generación del 27</i>) memadukan bentuk-bentuk lama Spanyol seperti balada dengan citra mengejutkan avant-garde (<i>las vanguardias</i>). Federico García Lorca adalah salah satunya. Perang Saudara Spanyol (${M.WAR[0]}–${M.WAR[1]}) mengakhiri dunia itu: Lorca ditembak dekat Granada pada ${M.LORCA_DIED}, beberapa pekan setelah menyelesaikan <i>La casa de Bernarda Alba</i>. Di Karibia, Nicolás Guillén dan, kemudian, Nancy Morejón menuliskan separuh sejarah Kuba yang berasal dari Afrika ke dalam puisinya; pada ${M.REVOLUTION} Revolusi Kuba berkuasa. Para penyair perempuan (Alfonsina Storni di Argentina, Julia de Burgos di Puerto Riko) mempertanyakan peran yang dituliskan masyarakat mereka bagi mereka.</p>
      <p>Karya-karya dalam daftar wajib: <i>La casa de Bernarda Alba</i> dan “Prendimiento de Antoñito el Camborio en el camino de Sevilla” karya Lorca; <i>El hombre que se convirtió en perro</i> karya Osvaldo Dragún; “Walking around” karya Pablo Neruda; “Balada de los dos abuelos” karya Guillén; “Mujer negra” karya Morejón; “A Julia de Burgos” karya Burgos; “Peso ancestral” karya Storni.</p>
      <p>Tema-tema yang mengalir di dalamnya adalah tema CED: <i>la construcción del género</i> (konstruksi gender) dan <i>el sistema patriarcal</i>; <i>las sociedades en contacto</i> (masyarakat yang bersentuhan); <i>las relaciones de poder</i> (kekuasaan); <i>la dualidad del ser</i> (diri yang terbelah). Drama membawa istilahnya sendiri: <i>acotaciones</i> (petunjuk panggung), <i>público</i> (penonton), <i>acto</i>, <i>tragedia</i>, <i>las tres unidades</i> (tiga kesatuan).</p>`,
    cam: { target: [ST.map - 1, 0, 4], az: 0, el: 58, dist: 92 }, lit: 'works', look: {}, scene: 'map',
    fig: "Delapan karya pada peta dan abad",
  },
  {
    kicker: "2.E", title: "La casa de Bernarda Alba", sub: "rumah para perempuan, aturan seorang ibu, dan harga sebuah kehormatan",
    body: `
      <p class="lede">Lorca menyelesaikan <i>La casa de Bernarda Alba</i>, tragedi dalam ${M.ACTS} babak bersubjudul “drama de mujeres en los pueblos de España”, pada Juni ${M.LORCA_DIED}, dua bulan sebelum ia dibunuh. Drama ini pertama kali dipentaskan di Buenos Aires pada ${M.PREMIERE}. (Drama ini masih berhak cipta, jadi diuraikan di sini, tidak dikutip.)</p>
      <p>Alurnya sederhana. Setelah pemakaman suami keduanya, Bernarda, ${M.BERNARDA_AGE}, mengurung dirinya dan kelima putrinya yang belum menikah di dalam rumah selama ${M.MOURNING_YEARS} tahun masa berkabung (<i>luto</i>). Yang tertua, Angustias (${M.DAUGHTERS[0][1]}), mewarisi uang dari ayahnya, sehingga Pepe el Romano, seorang pemuda desa, akan menikahinya. Namun ia merayu yang bungsu, Adela (${M.DAUGHTERS[4][1]}), di jendelanya pada malam hari. Martirio, yang juga mencintainya, mengawasi. Ketika Adela menentang ibunya dan mematahkan tongkatnya, Bernarda menembak Pepe; Martirio berkata ia sudah mati; Adela menggantung diri. Bernarda memerintahkan putrinya didandani sebagai perawan, dan menutup drama dengan menuntut keheningan.</p>
      <p>Bacalah sebagai teater. <b>Latarnya</b> tak pernah berubah: satu rumah, dinding putihnya, jendela berterali. Lorca mendekati <i>las tres unidades</i> (satu tempat, rentang waktu singkat, satu aksi), sehingga penonton terkurung bersama para perempuan itu. Para pria tak pernah muncul: Pepe el Romano hanya dibicarakan, sebuah kehadiran di seberang dinding. Petunjuk panggung (<i>acotaciones</i>) dan benda-benda menjadi <b>simbol</b>: tongkat Bernarda (<i>el bastón</i>) untuk wibawanya, gaun hijau Adela untuk hasrat dan pembangkangan, kuda jantan yang menendang dinding pada Babak III untuk gairah yang tak sanggup ditampung rumah itu.</p>
      <p>Temanya adalah <i>sistema patriarcal</i> dan <i>construcción del género</i> menurut CED: seorang perempuan menegakkan aturan kode kehormatan laki-laki atas putri-putrinya sendiri, dan mengutamakan apa yang akan dikatakan tetangga (<i>la imagen pública y la imagen privada</i>). <i>Falla trágica</i>-nya (kelemahan tragis) adalah kesombongan Bernarda; kata terakhirnya adalah perintahnya: “¡Silencio!”</p>
      ${essay("En <i>La casa de Bernarda Alba</i>, Lorca convierte la casa cerrada en el símbolo de una sociedad que sacrifica el deseo de las mujeres a la apariencia del honor.")}`,
    cam: { target: [ST.house, 1.8, 0], az: -6, el: 22, dist: 40 }, lit: 'bernarda', look: {}, scene: 'house',
    fig: "Rumah putih dan sang putri di pintu",
  },
  {
    kicker: "1.E", title: "El hombre que se convirtió en perro", sub: "Kisah Dragún untuk para aktor: kemiskinan yang mengubah seorang pria menjadi anjing",
    body: `
      <p class="lede">Dramawan Argentina Osvaldo Dragún menulis <i>El hombre que se convirtió en perro</i> sebagai salah satu <i>Historias para ser contadas</i> (${W.dragun.year}), drama pendek yang “untuk dituturkan”. (Berhak cipta: diuraikan di sini.)</p>
      <p>Bentuknya adalah hal pertama yang perlu dilihat. Ada ${M.ACTORS} pemain, tiga aktor dan seorang aktris; mereka naik ke panggung kosong dan memberi tahu penonton bahwa mereka akan menuturkan sebuah kisah. Mereka memerankan semua peran di antara mereka, bertukar peran di depan kita: sang pria, istrinya, para atasan, penjaga malam, para narator. Tak ada yang berpura-pura nyata. Istilah CED di sini adalah <i>personaje</i>, <i>ambiente</i>, <i>acotaciones</i>, <i>público</i>, <i>diálogo</i>, <i>ironía</i>, <i>sátira</i>, dan <i>hipérbole</i>.</p>
      <p>Ceritanya: seorang pria mencari kerja dan tak menemukannya, hingga sebuah pabrik menawarinya pekerjaan sebagai anjing penjaga, yang telah mati. Ia menerimanya, karena keluarganya butuh uang, dan itu pun masih terlalu sedikit untuk hidup. Ia tidur di kandang, terbiasa dengan tulang, belajar berjalan merangkak dan menggonggong, dan sedikit demi sedikit tak bisa lagi menjadi apa pun selain itu. Pada akhirnya ia tak sanggup menghadapi istrinya yang hamil dan lari sambil menggonggong.</p>
      <p>Drama ini tergolong <b>teater absurd</b> (<i>teatro del absurdo</i>): peristiwa mustahil yang dituturkan dengan logika datar sehari-hari. Pelebihan (<i>hipérbole</i>) itulah intinya. Benar-benar menjadi anjing adalah cara Dragún menunjukkan apa yang dilakukan pekerjaan yang merendahkan dan ketakutan akan kemiskinan terhadap seseorang. Kesopanan para atasan adalah <i>ironía</i>; keseluruhannya adalah <i>sátira</i> terhadap masyarakat yang menghargai kerja di atas pekerjanya. CED memasangkannya dengan tema <i>las divisiones socioeconómicas</i> dan <i>las relaciones de poder</i>, dan membandingkannya dengan <i>Lazarillo de Tormes</i>, kisah lain tentang kelaparan dan majikan.</p>
      ${essay("Dragún usa la hipérbole del teatro del absurdo para mostrar que un trabajo degradante puede quitarle a un hombre su humanidad.")}`,
    cam: { target: [ST.dog, 1.6, 0], az: -8, el: 20, dist: 36 }, lit: 'man', look: {}, scene: 'dog',
    fig: "Seorang pria, sebuah kandang, dan para aktor yang menuturkannya",
  },
  {
    kicker: "1.B", title: "Prendimiento de Antoñito el Camborio", sub: "Balada gipsi Lorca: seorang pria angkuh ditangkap di jalan",
    body: `
      <p class="lede"><i>Romancero gitano</i> (${W.lorca1.year}) menceritakan ulang bangsa Roma Andalusia (<i>gitanos</i>) dalam bentuk balada lama <i>romance</i>, dengan citra yang tak akan dibuat penyanyi abad pertengahan mana pun. Puisi ini, yang dipersembahkan kepada aktris Margarita Xirgu, menuturkan satu penangkapan.</p>
      ${poem(M.ROMANCE, "Federico García Lorca, “Prendimiento de Antoñito el Camborio en el camino de Sevilla”, <i>Romancero gitano</i> (1928)")}
      <p>Ceritanya cerita sebuah <i>romance</i>: dimulai di tengah (<i>in medias res</i>), di jalan, dengan sebuah nama, sebuah keluarga (“hijo y nieto de Camborios”) dan sebatang tongkat anyaman. Antonio anggun, malas, dan angkuh: ia melempar lemon ke sungai hingga air berubah keemasan. Lalu, “bajo las ramas de un olmo”, Polisi Sipil pedesaan membawanya “codo con codo”, lengan terikat. Ketika ia kembali masuk ke dalam puisi, ia “sin vara de mimbre / entre los cinco tricornios”.</p>
      <p>Siapa yang berbicara pada bagian ketiga dibiarkan terbuka: sang Polisi yang mengejeknya, suara rakyatnya, atau sang penyair. Bagaimanapun, ia menuduh Antonio bukan Camborio sejati, yang akan melawan (“una fuente / de sangre con cinco chorros”). “¡Se acabaron los gitanos / que iban por el monte solos!” meratapi dunia yang lebih bebas dan lebih tua; pisau-pisau yang “tiritando bajo el polvo” adalah keberanian yang hilang.</p>
      <p>Temanya adalah <i>las relaciones de poder</i> dan <i>las sociedades en contacto</i> menurut CED: negara, dengan topi tricorn-nya, melawan sebuah bangsa yang terpinggirkan. Akhirnya mengatakannya dengan ironi: para polisi “beben limonada todos”, sementara langit “reluce / como la grupa de un potro”, sebebas yang tak dimiliki Antonio.</p>
      ${essay("Lorca enfrenta la libertad orgullosa del gitano con el orden de la Guardia Civil, y la detención de Antonio se vuelve la derrota de todo un pueblo.")}`,
    cam: { target: [ST.road, 1.2, 0], az: -6, el: 26, dist: 50 }, lit: 'antonio', look: {}, scene: 'road',
    fig: "Jalan menuju Sevilla, pohon elm, dan lima polisi",
  },
  {
    kicker: "1.C", title: "Romance dan bunyinya", sub: "delapan suku kata, dan satu bunyi vokal pada setiap larik genap",
    body: `
      <p class="lede"><i>Romance</i> adalah puisi dengan panjang berapa pun dalam oktosilabik (<i>versos octosílabos</i>), dengan <i>rima asonante</i> (asonansi: vokal yang sama sejak vokal bertekanan terakhir) pada larik genap dan larik ganjil dibiarkan bebas (<i>verso blanco</i>). Ini adalah bentuk populer tertua Spanyol, bentuk “Romance de la pérdida de Alhama” abad pertengahan (Unit 1).</p>
      <p><b>Hitung suku katanya</b> seperti yang dilakukan gambar. “${M.OCTO.syl.join('-')}”: ${M.OCTO.syl.length}. Tekanan terakhir jatuh pada suku kata ke-${M.OCTO.stress}, “-re-”, sehingga larik itu <i>llano</i> dan dihitung sebagaimana tertulis. “${M.OCTO2.syl.join('-')}” juga ${M.OCTO2.syl.length}, karena “-jo y” bergabung dalam satu suku kata: sebuah <i>sinalefa</i> (dua vokal di batas kata terdengar sebagai satu).</p>
      <p><b>Dengarkan asonansinya.</b> Larik genap berakhir pada Camborios, toros, garboso, ojos, redondos, oro, olmo, codo: semuanya ó bertekanan lalu o (${M.ASSONANCE}). Puisi mempertahankan bunyi itu hingga kata terakhir, “potro”. Larik ganjil (Heredia, mimbre, luna, bucles) sama sekali tidak berima.</p>
      <p>Mengapa ini penting untuk analisis: ketukan delapan suku kata yang tetap dan ó-o yang kembali memberi puisi ini bunyi balada lama yang dinyanyikan lantang (<i>la tradición oral</i>), sementara citranya baru: seorang pria “moreno de verde luna”, sebuah senja “colgada a un hombro”. Perpaduan bentuk populer dan metafora avant-garde itu adalah ciri khas Lorca, dan petunjuk pada soal apa pun yang meminta Anda menyebut zamannya.</p>
      <p>Istilah CED lain untuk puisi ini: <i>voz poética</i> (pembicara), <i>símbolo</i>, <i>imagen</i>, <i>alusión</i>, <i>ambigüedad</i> (siapa yang mengejek Antonio?), <i>verosimilitud</i>.</p>`,
    cam: { target: [ST.meter - 1.5, 3.2, 0], az: 0, el: 6, dist: 40 }, lit: 'count', look: {}, scene: 'meter',
    fig: "Menghitung octosílabo; mengikat asonansi",
  },
  {
    kicker: "1.F", title: "Walking around", sub: "Neruda: seorang pria yang lelah menjadi manusia",
    body: `
      <p class="lede">Pablo Neruda, dari Chili, menulis “Walking around” (dalam <i>Residencia en la tierra</i>, Madrid, ${W.neruda.year}) pada tahun-tahunnya sebagai konsul di luar negeri. Puisi ini berhak cipta; larik pertamanya yang terkenal adalah “Sucede que me canso de ser hombre.”</p>
      <p>Si pembicara berjalan melintasi sebuah kota: ke toko penjahit dan bioskop, melewati tukang cukur, rumah sakit, toko ortopedi, ambang pintu, dan jendela. Tak satu pun yang ia lihat indah dan tak satu pun miliknya: kota tampil sebagai daftar barang dagangan dan tubuh serta pakaian tanpa manusia di dalamnya. Ia mendambakan kekerasan dan pelarian, dan citranya makin mengganggu seiring ia berjalan.</p>
      <p>Perangkat-perangkat itu membuat keterasingan terasa. <b>Puisi bebas</b> (<i>verso libre</i>): larik panjang tanpa rima yang bergerak seperti langkah lelah. <b>Anafora</b> (<i>anáfora</i>): larik demi larik dibuka dengan “Sucede que…” yang sama, sehingga puisi terus mulai lagi dan tak sampai ke mana pun. <b>Enumerasi</b> (<i>enumeración</i>) tanpa kata penghubung (<i>asíndeton</i>) atau dengan terlalu banyak (<i>polisíndeton</i>), menumpuk benda-benda. <b>Citra surealis</b> (<i>imágenes</i>) tentang tubuh yang terpotong-potong, yang menunjukkan diri yang berantakan di kota modern.</p>
      <p>Tema CED-nya adalah <i>la dualidad del ser</i> dan <i>la construcción de la realidad</i>: diri sebagai orang asing di tubuh dan kotanya sendiri. Judul bahasa Inggrisnya sendiri adalah petunjuk: si pembicara adalah orang asing, berkeliaran tanpa tujuan.</p>
      ${essay("En “Walking around”, la anáfora y la enumeración convierten el paseo por la ciudad en una experiencia de alienación.")}`,
    cam: { target: [ST.city - 2, 1.6, 0], az: -10, el: 26, dist: 48 }, lit: 'walker', look: {}, scene: 'city',
    fig: "Seorang pria berjalan di jalan penuh toko",
  },
  {
    kicker: "2.A", title: "Guillén dan Morejón: sang Afrika di Kuba", sub: "dua kakek, dan seorang perempuan yang melintasi berabad-abad",
    body: `
      <p class="lede">Dua puisi Kuba menaruh akar Afrika Karibia di pusat sejarahnya. Keduanya berhak cipta, jadi diuraikan di sini.</p>
      <p><b>Nicolás Guillén, “Balada de los dos abuelos” (${W.guillen.year}).</b> Puisi dibuka dengan “Sombras que sólo yo veo”: si pembicara ditemani dua kakek, satu orang Afrika dan satu orang Spanyol. Masing-masing digambarkan dengan citranya sendiri (drum, hutan, dan rantai kapal budak untuk yang satu; baju zirah, emas, dan perdagangan untuk yang lain) dan kepedihannya sendiri. Puisi bergerak dari sejarah penaklukan dan perbudakan mereka ke saat si pembicara mempertemukan keduanya, dan mereka berpelukan dan bernyanyi. <i>Mestizaje</i> Kuba (warisan campuran Afrika dan Spanyolnya) menjadi satu pribadi yang hidup. Perangkat: <i>estribillo</i> (refren), <i>aliteración</i> dan <i>elementos auditivos</i> (bunyi drum), <i>gradación</i>.</p>
      <p><b>Nancy Morejón, “Mujer negra” (${W.morejon.year}).</b> Larik pertamanya, “Todavía huelo la espuma del mar que me hicieron atravesar”, memulai sejarah yang dituturkan oleh satu “yo” yang berbicara untuk berbagai generasi perempuan kulit hitam: dibawa melintasi Atlantik, diperbudak, melarikan diri (<i>cimarrona</i>) ke permukiman bebas di perbukitan, bertempur dalam perang kemerdekaan, dan akhirnya turun dari Sierra bersama Revolusi. Suara yang dahulu dimiliki orang lain itu berakhir sebagai pemilik tanah dan sejarahnya sendiri. Perangkat: <i>verso libre</i>, <i>gradación</i>, suara sebagai satu perempuan dan banyak perempuan.</p>
      <p>CED mengelompokkannya di bawah <i>las sociedades en contacto</i> dan <i>el tiempo y el espacio</i>. Dalam perbandingan, perhatikan suara (seorang cucu yang menyatukan dua leluhur; seorang perempuan yang <i>adalah</i> leluhurnya) dan waktu (pertemuan di luar sejarah; pawai melintasinya).</p>`,
    cam: { target: [ST.abuelos - 0.5, 1.8, 0], az: -4, el: 20, dist: 58 }, lit: 'woman', look: {}, scene: 'abuelos',
    fig: "Dua kakek bertemu; seorang perempuan menaiki sejarahnya",
  },
  {
    kicker: "1.D", title: "A Julia de Burgos", sub: "sang penyair berbicara kepada dirinya yang lain",
    body: `
      <p class="lede">Julia de Burgos dari Puerto Riko menerbitkan “A Julia de Burgos” dalam <i>Poema en veinte surcos</i> (${W.burgos.year}). Puisi ini berhak cipta; larik pertamanya adalah “Ya las gentes murmuran que yo soy tu enemiga”.</p>
      <p>Puisi ini adalah pembelahan dalam satu pribadi, yang oleh CED disebut <i>desdoblamiento</i> (penggandaan). Judulnya menyebut sang penyair, dan si pembicara menyapa “tú”: Julia de Burgos yang dilihat dan disetujui masyarakat, seorang nyonya terhormat, seorang istri yang milik suaminya, berdandan dan bersolek untuk orang lain, diatur oleh apa yang akan dikatakan orang. Si pembicara, “yo”, adalah dirinya yang sejati, sang penyair: bebas, tak dimiliki siapa pun, terbuat dari perasaan dan pikiran.</p>
      <p>Strukturnya adalah <b>antitesis</b> panjang (<i>yuxtaposición</i> hal-hal yang berlawanan): hampir setiap larik menyandingkan “tú eres…” dengan “yo…”. Citranya menyandingkan boneka sosial yang dingin, keriting dan bersolek, dengan diri yang telanjang dan membara. Pada akhirnya keduanya tak bisa lagi hidup bersama, dan si pembicara membayangkan khalayak bangkit dan dirinya berbaris bersama mereka sementara “tú” tertinggal.</p>
      <p>Tema: <i>la dualidad del ser</i>, <i>la construcción del género</i>, dan <i>el sistema patriarcal</i>. Nadanya (<i>tono</i>) menantang dan memandang rendah kepada “tú”. CED membandingkan puisi ini dengan “Hombres necios” karya Sor Juana (Unit 3), “Peso ancestral” karya Storni, dan “Borges y yo” karya Borges (Unit 7), diri lain yang terbelah dua.</p>
      ${essay("Mediante el desdoblamiento del yo y el tú, Julia de Burgos separa la mujer que la sociedad exige de la poeta que ella elige ser.")}`,
    cam: { target: [ST.mirror, 1.6, 0], az: 0, el: 16, dist: 32 }, lit: 'self', look: {}, scene: 'mirror',
    fig: "“Yo” dan “tú”, di seberang cermin",
  },
  {
    kicker: "1.E", title: "Peso ancestral", sub: "Storni: air mata seorang pria yang tak boleh menangis",
    body: `
      <p class="lede">Alfonsina Storni, lahir di Swiss dan dibesarkan di Argentina, menerbitkan “Peso ancestral” dalam <i>Irremediablemente…</i> (${W.storni.year}). Puisi ini hanya tiga bait pendek.</p>
      ${poem(M.PESO, "Alfonsina Storni, “Peso ancestral”, <i>Irremediablemente…</i> (Buenos Aires, 1919)")}
      ${listen(M.PESO.filter(l => l).map(l => ['A', l]), { lang: 'es-AR', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p>Puisi ini adalah sebuah <i>apóstrofe</i>: si pembicara, seorang perempuan, berbicara kepada “tú”, seorang pria. Pria itu mengatakan bahwa para lelaki di keluarganya tak pernah menangis (“Eran de acero”) dan, saat mengatakannya, ia menangis. Setetes air matanya jatuh ke mulut perempuan itu, dan itu racun terburuk yang pernah ia teguk, dari cangkir sekecil itu. Pada bait terakhir ia memahami apa yang telah ia telan: “Dolor de siglos”, kepedihan semua generasi lelaki yang dilarang merasa, dan para perempuan yang menanggungnya bersama mereka. Jiwanya tak sanggup memikul “Todo su peso”.</p>
      <p>Bentuk membawa maknanya. Tiga larik sebelas suku kata (<i>endecasílabo</i>: “${M.ENDECA.syl.join('-')}”) lalu satu larik pendek lima suku kata (“${M.QUEBRADO.syl.join('-')}”), sebuah <i>pie quebrado</i> (kaki patah) yang menutup setiap bait dengan sebuah pukulan: “Eran de acero.” “Así pequeño.” “Todo su peso.” Larik genap berbagi asonansi é-o (abuelo, acero; veneno, pequeño; beberlo, peso). “Tú me dijiste” yang berulang adalah anafora; air mata itu adalah <b>simbol</b> puisi untuk kode maskulinitas yang diwariskan.</p>
      <p>Tema: <i>la construcción del género</i> dan <i>el sistema patriarcal</i>, di sini terlihat melukai kedua jenis kelamin; <i>perspectiva</i>: kebanggaan sang pria dilihat melalui perempuan yang membayarnya. Judulnya mengatakan beban itu diwariskan: diturunkan, bukan dipilih.</p>
      ${essay("En “Peso ancestral”, Storni convierte una sola lágrima en el símbolo de un dolor heredado por los hombres y soportado por las mujeres.")}`,
    cam: { target: [ST.tear - 3.4, 2.2, 0], az: -4, el: 12, dist: 48 }, lit: 'tear', look: {}, scene: 'tear',
    fig: "Pria dari baja, satu air mata, beban berabad-abad",
  },
  {
    kicker: "2.C", title: "Pada ujian: penjelasan teks", sub: "sebutkan pengarang dan zamannya; jelaskan temanya",
    body: `
      <p class="lede">Soal esai 1 (sekitar ${M.EXAM.q1Min} menit, ${M.EXAM.q1Pct}% dari skor, ${M.EXAM.q1Pts} poin) memberi Anda kutipan dari sebuah karya wajib, tanpa judul atau pengarangnya. Dalam satu paragraf, berbahasa Spanyol, Anda menyebut pengarang dan zamannya, dan menjelaskan bagaimana sebuah tema yang disebutkan berkembang dalam kutipan itu dan dalam karya secara keseluruhan.</p>
      <p>Ambil bagian ketiga “Prendimiento” seperti yang dilakukan gambar. <b>Petunjuk bentuk</b>: oktosilabik dan asonansi ó-o pada larik genap, jadi sebuah <i>romance</i>. <b>Petunjuk dunia</b>: gitanos, Guardia Civil, Sevilla. <b>Petunjuk gaya</b>: pisau yang menggigil, langit seperti punggung anak kuda: citra avant-garde dalam bentuk populer. Bersama-sama semuanya menunjuk ke Lorca dan <i>Romancero gitano</i>, ${W.lorca1.year}: avant-garde, <i>Generación del 27</i>. (Pedoman 2025 menerima penyebutan zaman yang akurat apa pun, seperti “siglo XX” atau aliran.)</p>
      <p>Lalu <b>tema</b>, misalnya <i>las relaciones de poder</i>: tunjukkan dalam kutipan (Antonio “sin vara de mimbre / entre los cinco tricornios”; ejekan bahwa ia bukan Camborio sejati), lalu hubungkan dengan seluruh puisi (penangkapan di awal, penjara dan limun para polisi di akhir).</p>
      <p>Penilaian (2025): isi 1–3 dan bahasa 1–3. Nilai 3 pada isi menjelaskan perkembangan tema dengan bukti relevan dan menyebut zaman dengan benar; nilai 2 menyebut salah satu dari pengarang atau zaman dan membahas tema dengan sedikit bukti; nilai 1 hanya menyebut tema. Bahasa dinilai dari kosakata, tata bahasa, dan aksen.</p>
      ${essay("El fragmento pertenece al “Prendimiento de Antoñito el Camborio” de Federico García Lorca, del <i>Romancero gitano</i> (1928), época de las vanguardias. El tema de las relaciones de poder se desarrolla cuando Antonio, que antes iba libre “con una vara de mimbre”, aparece “entre los cinco tricornios”: la Guardia Civil le quita su libertad y su orgullo. La voz que lo acusa de no ser “legítimo Camborio” muestra que la derrota es de todo un pueblo, y al final de la obra los guardias “beben limonada” mientras él queda en el calabozo.")}`,
    cam: { target: [ST.explain - 1, 1.8, 0], az: -4, el: 12, dist: 44 }, lit: 'period', look: {}, scene: 'explain',
    fig: "Petunjuk, lalu zaman dan pengarang, lalu tema",
  },
];

const now = (s, key, f) => f(M.U(s, key));
export const PLATES = {
  land: { text: "Spanyol dan Amerika, dari Granada hingga Buenos Aires: tempat karya-karya unit ini ditulis.", facts: () => [['works', `${M.WORKS.length}`], ['span', `${M.WORKS[0].year}–${M.WORKS.at(-1).year}`]] },
  war: { text: `Perang Saudara Spanyol (${M.WAR[0]}–${M.WAR[1]}): Lorca ditembak dekat Granada pada pekan-pekan pertamanya, pada ${M.LORCA_DIED}.`, facts: () => [['began', `${M.WAR[0]}`], ['ended', `${M.WAR[1]}`]] },
  revolution: { text: `Revolusi Kuba berkuasa pada ${M.REVOLUTION}; “Mujer negra” karya Morejón berakhir dengannya.`, facts: () => [['from', `${M.REVOLUTION}`]] },
  works: { text: "Setiap pin adalah satu karya, naik pada tahun terbit atau selesainya.", facts: s => { const y = M.mapYear(M.U(s, 'map')); const w = [...M.WORKS].reverse().find(x => x.year <= y); return [['year', `${Math.round(y)}`], ['latest', w ? `${w.who}, ${w.what}` : '—']]; } },
  century: { text: `Abad itu, ${M.ERA.from}–${M.ERA.to}: perang Spanyol (merah) dan Kuba setelah Revolusi (biru).`, facts: () => [['war', `${M.WAR[0]}–${M.WAR[1]}`], ['revolution', `${M.REVOLUTION}`]] },
  house: { text: "Satu dekor untuk seluruh drama: sebuah ruangan di rumah Bernarda, dinding putih, pintu, dan jendela berterali yang tertutup bagi jalan.", facts: () => [['acts', `${M.ACTS}`], ['unities', "satu tempat, waktu singkat, satu aksi"]] },
  pepe: { text: "Pepe el Romano, bertunangan dengan Angustias demi uangnya, merayu Adela pada malam hari: ia tak pernah tampil di panggung.", facts: () => [['seen', 'never']] },
  bernarda: { text: `Bernarda, ${M.BERNARDA_AGE}: ia memerintah dengan tongkatnya dan paling takut pada apa yang akan dikatakan desa.`, facts: s => [['mourning', `${M.MOURNING_YEARS} years`], ['now', now(s, 'house', u => M.houseU(u).turn > 0.5 ? "berbalik pada Adela" : 'watching')]] },
  daughters: { text: "Angustias, Magdalena, Amelia, dan Martirio, dikurung di dalam rumah dalam masa berkabung.", facts: () => M.DAUGHTERS.slice(0, 4).map(([n, a]) => [n, `${a}`]) },
  adela: { text: `Adela, ${M.DAUGHTERS[4][1]}: gaun hijau, jendela, tongkat yang patah; ia tak mau dikurung.`, facts: s => [['now', now(s, 'house', u => M.houseU(u).go > 0.5 ? "di pintu" : "bersama saudari-saudarinya")]] },
  stage: { text: "Panggung kosong: tak ada yang berpura-pura nyata. Para aktor memberi tahu penonton bahwa mereka akan menuturkan sebuah kisah.", facts: () => [['performers', `${M.ACTORS}`]] },
  actors: { text: "Para pemain lain memerankan semua orang lainnya: para atasan, sang istri, seorang penjaga, para narator.", facts: () => [["peran masing-masing", 'several']] },
  man: { text: "Sang pria (Aktor 1): menganggur, ia menerima pekerjaan sebagai anjing penjaga yang telah mati, dan menjadi anjing itu.", facts: s => [['now', now(s, 'dog', u => M.dogU(u).fall > 0.8 ? "merangkak" : M.dogU(u).fall > 0.3 ? 'stooping' : "seorang pria")]] },
  kennel: { text: "Kandang (la casilla) tempat ia harus tidur: rumah pekerjaan itu menjadi rumahnya.", facts: () => [['device', "hipérbole, ironía"]] },
  road: { text: "Jalan menuju Sevilla melewati kebun zaitun, sungai yang menjadi emas, pohon elm tempat ia ditangkap.", facts: () => [['destination', "“a ver los toros”"]] },
  antonio: { text: "Antonio Torres Heredia, “hijo y nieto de Camborios”: angkuh, anggun, dan ditangkap tanpa perlawanan.", facts: s => [['now', now(s, 'road', u => M.roadU(u).guards > 0.5 ? "“sin vara de mimbre”" : 'free')]] },
  guards: { text: `Guardia Civil: ${M.GUARDS} topi tricorn, kekuasaan negara di jalan-jalan pedesaan.`, facts: () => [['count', `${M.GUARDS}`]] },
  romance: { text: "16 larik pertama romance sebagai batang; biru: larik genap, yang membawa asonansi.", facts: () => [['lines', `${M.ROMANCE.filter(l => l).length}`], ['meter', 'octosílabo']] },
  ties: { text: `Rima asonante dalam ${M.ASSONANCE}: setiap larik genap, sampai kata terakhir puisi.`, facts: () => M.EVEN.slice(0, 4).map(i => [`line ${i + 1}`, M.ROMANCE[i].replace(/[,.]$/, '').split(' ').at(-1)]) },
  count: { text: "Dua larik dihitung, suku kata demi suku kata; merah: tekanan terakhir, pada suku kata ke-7.", facts: () => [["larik 1", M.OCTO.syl.join('-')], ["larik 2", M.OCTO2.syl.join('-') + ' (sinalefa)']] },
  street: { text: "Kota sebagai katalog toko dan jasa: dunia benda-benda, tak satu pun miliknya.", facts: () => [["toko-toko digambar", `${M.SHOPS * 2}`]] },
  walker: { text: "Si pembicara berjalan-jalan, lelah “de ser hombre”, makin kecil dengan setiap langkah.", facts: s => [['walked', `${Math.round(100 * M.cityU(M.U(s, 'city')).walk)}%`]] },
  anaphora: { text: "Anafora: pembukaan yang sama, berulang-ulang, sehingga puisi terus mulai lagi.", facts: () => [['device', 'anáfora']] },
  grandfathers: { text: "Dua kakek Guillén, Afrika dan Spanyol, bertemu pada cucu mereka.", facts: () => [['theme', "las sociedades en contacto"]] },
  poet: { text: "Si pembicara, yang seorang diri melihat kedua bayangan itu, dan mempertemukan mereka.", facts: () => [['voice', "sang cucu"]] },
  woman: { text: "“Yo” milik Morejón: satu perempuan yang banyak, memanjat sejarah Kuba.", facts: s => { const k = Math.min(Math.floor(M.abuelosU(M.U(s, 'abuelos')).climb), M.STEPS.length - 1); return [['now', M.STEPS[k]]]; } },
  glass: { text: "Cermin: desdoblamiento, satu perempuan terbelah menjadi dua.", facts: () => [['device', 'desdoblamiento']] },
  public: { text: "“Tú”: Julia de Burgos yang dilihat orang lain, terikat pada suami, keluarga, dan masyarakat.", facts: () => [["nada terhadapnya", 'scorn']] },
  self: { text: "“Yo”: sang penyair, diri yang sejati, yang menuturkan puisi.", facts: () => [["milik", "tidak ada"]] },
  peso: { text: "Puisi sebagai batang; biru: larik keempat yang pendek (pie quebrado) yang menutup setiap bait.", facts: () => [['stanzas', `${M.STANZAS}`], ['lines', '11, 11, 11, 5']] },
  ancestors: { text: "Sang ayah, sang kakek, para lelaki segaris keturunan: “Eran de acero.”", facts: () => [['cried', 'never']] },
  tu: { text: "“Tú”: pria yang membanggakan bahwa para lelakinya tak pernah menangis, dan menangis saat mengatakannya.", facts: () => [["disapa sebagai", 'apóstrofe']] },
  speaker: { text: "Si pembicara: ia meminum air mata itu dan memahami “Dolor de siglos”.", facts: s => [['now', now(s, 'tear', u => M.tearU(u).weigh > 0.5 ? "menanggung bebannya" : "menerima air mata itu")]] },
  tear: { text: "Air mata: setetes, simbol puisi untuk kepedihan yang diwariskan.", facts: () => [['size', "“Así pequeño”"], ['weight', "“Todo su peso”"]] },
  excerpt: { text: "Kutipan seperti yang diberikan soal 1: penangkapan itu, tanpa judul atau pengarang.", facts: () => [['lines', '14']] },
  clues: { text: "Tiga petunjuk: bentuk romance, dunia gitano dan polisi, citra avant-garde.", facts: () => [['count', `${M.CLUES}`]] },
  period: { text: `Zaman dan pengarang: Lorca, Romancero gitano (${W.lorca1.year}), avant-garde.`, facts: () => [['scored', "isi 1–3"]] },
  theme: { text: "Tema, dijelaskan dalam kutipan dan dalam seluruh karya.", facts: () => [['e.g.', "las relaciones de poder"]] },
};
