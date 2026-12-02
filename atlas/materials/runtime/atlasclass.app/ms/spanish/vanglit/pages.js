// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Public-domain poems (Lorca's 1928 romance, Storni's 1919 poem) are
// quoted whole from the first editions named in model.js. The copyrighted works of the unit (La casa de Bernarda Alba,
// Dragún, Neruda, Guillén, Morejón, Julia de Burgos) are described in Atlas's own words, with at most one line quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ms/js/speech.js';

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
    kicker: "Bab 6", title: "Teatro y poesía del siglo XX", sub: "pentas, balada dan diri yang terbelah",
    body: `
      <p class="lede">Unit 6 kursus ini mengumpulkan lapan karya yang ditulis antara ${W.storni.year} dan ${W.morejon.year}, dari Madrid dan Granada ke Havana, San Juan dan Buenos Aires: dua drama dan enam puisi. Ia datang daripada satu abad avant-garde, perang saudara, kediktatoran dan revolusi.</p>
      <p>Rajah menjalankan abad itu di sepanjang satu garisan dan menyematkan setiap karya di tempat ia ditulis. Di Sepanyol, para penyair 1920-an (kemudian dipanggil <i>Generación del 27</i>) menggabungkan bentuk Sepanyol lama seperti balada dengan imej mengejutkan avant-garde (<i>las vanguardias</i>). Federico García Lorca ialah salah seorang daripadanya. Perang Saudara Sepanyol (${M.WAR[0]}–${M.WAR[1]}) menamatkan dunia itu: Lorca ditembak berhampiran Granada pada ${M.LORCA_DIED}, beberapa minggu selepas menyiapkan <i>La casa de Bernarda Alba</i>. Di Caribbean, Nicolás Guillén dan, kemudian, Nancy Morejón menulis separuh Afrika sejarah Cuba ke dalam puisinya; pada ${M.REVOLUTION} Revolusi Cuba mengambil alih kuasa. Penyair wanita (Alfonsina Storni di Argentina, Julia de Burgos di Puerto Rico) mempersoalkan peranan yang ditulis masyarakat mereka untuk mereka.</p>
      <p>Karya dalam senarai wajib: <i>La casa de Bernarda Alba</i> dan “Prendimiento de Antoñito el Camborio en el camino de Sevilla” karya Lorca; <i>El hombre que se convirtió en perro</i> karya Osvaldo Dragún; “Walking around” karya Pablo Neruda; “Balada de los dos abuelos” karya Guillén; “Mujer negra” karya Morejón; “A Julia de Burgos” karya Burgos; “Peso ancestral” karya Storni.</p>
      <p>Tema yang mengalir melaluinya ialah tema CED: <i>la construcción del género</i> (pembinaan jantina) dan <i>el sistema patriarcal</i>; <i>las sociedades en contacto</i> (masyarakat yang bersentuhan); <i>las relaciones de poder</i> (kuasa); <i>la dualidad del ser</i> (diri yang terbelah). Drama membawa istilahnya sendiri: <i>acotaciones</i> (arahan pentas), <i>público</i> (penonton), <i>acto</i>, <i>tragedia</i>, <i>las tres unidades</i> (tiga kesatuan).</p>`,
    cam: { target: [ST.map - 1, 0, 4], az: 0, el: 58, dist: 92 }, lit: 'works', look: {}, scene: 'map',
    fig: "Lapan karya pada peta dan abad",
  },
  {
    kicker: "2.E", title: "La casa de Bernarda Alba", sub: "sebuah rumah wanita, pemerintahan seorang ibu dan harga maruah",
    body: `
      <p class="lede">Lorca menyiapkan <i>La casa de Bernarda Alba</i>, sebuah tragedi dalam ${M.ACTS} babak bersubtajuk “drama de mujeres en los pueblos de España”, pada Jun ${M.LORCA_DIED}, dua bulan sebelum dia dibunuh. Ia mula dipentaskan di Buenos Aires pada ${M.PREMIERE}. (Drama itu masih dilindungi hak cipta, maka ia dihuraikan di sini, tidak dipetik.)</p>
      <p>Plotnya mudah. Selepas pengebumian suami keduanya, Bernarda, ${M.BERNARDA_AGE}, mengurung dirinya dan lima anak perempuannya yang belum berkahwin di dalam rumah untuk ${M.MOURNING_YEARS} tahun berkabung (<i>luto</i>). Yang sulung, Angustias (${M.DAUGHTERS[0][1]}), mewarisi wang daripada bapanya, maka Pepe el Romano, seorang pemuda kampung, akan mengahwininya. Tetapi dia memikat yang bongsu, Adela (${M.DAUGHTERS[4][1]}), di tingkapnya pada waktu malam. Martirio, yang turut mencintainya, memerhati. Apabila Adela menentang ibunya dan mematahkan tongkatnya, Bernarda melepaskan tembakan ke arah Pepe; Martirio berkata dia sudah mati; Adela menggantung diri. Bernarda mengarahkan anaknya dipakaikan seperti perawan, dan menutup drama dengan menuntut kesenyapan.</p>
      <p>Bacalah sebagai teater. <b>Latar</b> tidak pernah berubah: satu rumah, dinding putihnya, tingkap berjerujinya. Lorca kekal dekat dengan <i>las tres unidades</i> (satu tempat, tempoh masa singkat, satu tindakan), maka penonton terkurung bersama wanita-wanita itu. Lelaki tidak pernah muncul: Pepe el Romano hanya diperkatakan, kehadiran di sebalik dinding. Arahan pentas (<i>acotaciones</i>) dan objek menjadi <b>simbol</b>: tongkat Bernarda (<i>el bastón</i>) untuk kuasanya, pakaian hijau Adela untuk keinginan dan pembangkangan, kuda jantan menendang dinding dalam Babak III untuk keghairahan yang tidak dapat ditampung rumah itu.</p>
      <p>Temanya ialah <i>sistema patriarcal</i> dan <i>construcción del género</i> daripada CED: seorang wanita menguatkuasakan peraturan kod maruah lelaki ke atas anak perempuannya sendiri, dan mengambil berat terutamanya tentang apa yang akan jiran katakan (<i>la imagen pública y la imagen privada</i>). <i>Falla trágica</i> (kecacatan tragis)nya ialah kebanggaan Bernarda; perkataan terakhirnya ialah perintahnya: “¡Silencio!”</p>
      ${essay("En <i>La casa de Bernarda Alba</i>, Lorca convierte la casa cerrada en el símbolo de una sociedad que sacrifica el deseo de las mujeres a la apariencia del honor.")}`,
    cam: { target: [ST.house, 1.8, 0], az: -6, el: 22, dist: 40 }, lit: 'bernarda', look: {}, scene: 'house',
    fig: "Rumah putih dan anak perempuan di pintu",
  },
  {
    kicker: "1.E", title: "El hombre que se convirtió en perro", sub: "kisah Dragún untuk pelakon: kemiskinan yang mengubah seorang lelaki menjadi anjing",
    body: `
      <p class="lede">Penulis drama Argentina Osvaldo Dragún menulis <i>El hombre que se convirtió en perro</i> sebagai salah satu daripada <i>Historias para ser contadas</i> (${W.dragun.year}), drama pendek “untuk diceritakan”. (Dilindungi hak cipta: dihuraikan di sini.)</p>
      <p>Bentuknya perkara pertama yang perlu dilihat. Ada ${M.ACTORS} pelaku, tiga pelakon lelaki dan seorang pelakon wanita; mereka naik ke pentas kosong dan memberitahu penonton bahawa mereka akan menceritakan sebuah kisah. Mereka memainkan setiap watak sesama mereka, bertukar peranan di hadapan kita: si lelaki, isterinya, para bos, pengawal malam, para pencerita. Tiada apa yang berpura-pura nyata. Istilah CED di sini ialah <i>personaje</i>, <i>ambiente</i>, <i>acotaciones</i>, <i>público</i>, <i>diálogo</i>, <i>ironía</i>, <i>sátira</i> dan <i>hipérbole</i>.</p>
      <p>Kisahnya: seorang lelaki yang mencari kerja tidak menemuinya, sehingga sebuah kilang menawarkannya kerja sebagai anjing penjaganya, yang telah mati. Dia menerimanya, kerana keluarga memerlukan wang, dan ia masih membayar terlalu sedikit untuk hidup. Dia tidur di reban anjing, terbiasa dengan tulang, belajar merangkak dan menyalak, dan sedikit demi sedikit tidak lagi dapat menjadi apa-apa yang lain. Akhirnya dia tidak sanggup menghadapi isterinya yang mengandung dan lari sambil menyalak.</p>
      <p>Drama ini tergolong dalam <b>teater absurd</b> (<i>teatro del absurdo</i>): peristiwa mustahil diceritakan dengan logik harian yang mendatar. Pembesar-besaran (<i>hipérbole</i>) itulah maksudnya. Menjadi anjing secara harfiah ialah cara Dragún menunjukkan apa yang dilakukan pekerjaan yang menghina dan ketakutan akan kemiskinan kepada seseorang. Kesopanan para bos ialah <i>ironía</i>; keseluruhannya ialah <i>sátira</i> masyarakat yang menghargai kerja melebihi pekerja. CED memasangkannya dengan tema <i>las divisiones socioeconómicas</i> dan <i>las relaciones de poder</i>, dan membandingkannya dengan <i>Lazarillo de Tormes</i>, satu lagi kisah kelaparan dan tuan.</p>
      ${essay("Dragún usa la hipérbole del teatro del absurdo para mostrar que un trabajo degradante puede quitarle a un hombre su humanidad.")}`,
    cam: { target: [ST.dog, 1.6, 0], az: -8, el: 20, dist: 36 }, lit: 'man', look: {}, scene: 'dog',
    fig: "Seorang lelaki, sebuah reban anjing dan pelakon yang menceritakannya",
  },
  {
    kicker: "1.B", title: "Prendimiento de Antoñito el Camborio", sub: "balada gipsi Lorca: seorang lelaki bangga ditangkap di jalan",
    body: `
      <p class="lede"><i>Romancero gitano</i> (${W.lorca1.year}) menceritakan semula orang Roma Andalusia (<i>gitanos</i>) dalam bentuk balada lama <i>romance</i>, dengan imej yang tidak akan dicipta penyanyi zaman pertengahan. Yang ini, dipersembahkan kepada pelakon Margarita Xirgu, menceritakan satu penangkapan.</p>
      ${poem(M.ROMANCE, "Federico García Lorca, “Prendimiento de Antoñito el Camborio en el camino de Sevilla”, <i>Romancero gitano</i> (1928)")}
      <p>Ceritanya ialah cerita sebuah <i>romance</i>: ia bermula di tengah-tengah (<i>in medias res</i>), di jalan, dengan sebuah nama, sebuah keluarga (“hijo y nieto de Camborios”) dan sebatang tongkat willow. Antonio anggun, bermalas-malas dan bangga: dia membaling limau ke dalam sungai sehingga airnya bertukar emas. Kemudian, “bajo las ramas de un olmo”, Pengawal Awam luar bandar menangkapnya “codo con codo”, lengan terikat. Apabila dia kembali ke dalam puisi dia “sin vara de mimbre / entre los cinco tricornios”.</p>
      <p>Siapa yang bercakap bahagian ketiga dibiarkan terbuka: Pengawal yang mengejeknya, suara kaumnya, atau penyair. Dalam apa jua keadaan ia menuduh Antonio bukan Camborio sejati, yang akan telah melawan (“una fuente / de sangre con cinco chorros”). “¡Se acabaron los gitanos / que iban por el monte solos!” meratapi dunia yang lebih bebas dan lebih lama; pisau yang “tiritando bajo el polvo” ialah keberaniannya yang hilang.</p>
      <p>Temanya ialah <i>las relaciones de poder</i> dan <i>las sociedades en contacto</i> daripada CED: negara, dengan topi tricorn, menentang kaum terpinggir. Pengakhirannya mengatakannya dengan ironi: para pengawal “beben limonada todos”, sementara langit “reluce / como la grupa de un potro”, sebebas Antonio yang tidak.</p>
      ${essay("Lorca enfrenta la libertad orgullosa del gitano con el orden de la Guardia Civil, y la detención de Antonio se vuelve la derrota de todo un pueblo.")}`,
    cam: { target: [ST.road, 1.2, 0], az: -6, el: 26, dist: 50 }, lit: 'antonio', look: {}, scene: 'road',
    fig: "Jalan ke Seville, pokok elm dan lima pengawal",
  },
  {
    kicker: "1.C", title: "Romance dan bunyinya", sub: "lapan suku kata, dan satu bunyi vokal pada setiap baris genap",
    body: `
      <p class="lede"><i>Romance</i> ialah puisi dengan sebarang panjang dalam oktosilabel (<i>versos octosílabos</i>), dengan <i>rima asonante</i> (asonans: vokal yang sama dari suku kata bertekanan terakhir) pada baris genap dan baris ganjil dibiarkan bebas (<i>verso blanco</i>). Ia bentuk popular tertua Sepanyol, bentuk “Romance de la pérdida de Alhama” zaman pertengahan (Unit 1).</p>
      <p><b>Kira suku kata</b> seperti dalam rajah. “${M.OCTO.syl.join('-')}”: ${M.OCTO.syl.length}. Tekanan terakhir jatuh pada suku kata ke-${M.OCTO.stress}, “-re-”, maka baris itu <i>llano</i> dan dikira seperti yang ditulis. “${M.OCTO2.syl.join('-')}” juga ${M.OCTO2.syl.length}, kerana “-jo y” bergabung dalam satu suku kata: <i>sinalefa</i> (dua vokal merentas sempadan perkataan berbunyi sebagai satu).</p>
      <p><b>Dengar asonans.</b> Baris genap berakhir Camborios, toros, garboso, ojos, redondos, oro, olmo, codo: semuanya ó bertekanan kemudian o (${M.ASSONANCE}). Puisi ini mengekalkan bunyi itu hingga perkataan terakhirnya, “potro”. Baris ganjil (Heredia, mimbre, luna, bucles) langsung tidak berirama.</p>
      <p>Mengapa ia penting untuk analisis: rentak lapan suku kata yang tetap dan ó-o yang berulang memberi puisi ini bunyi balada lama yang dinyanyikan kuat (<i>la tradición oral</i>), sementara imejnya baharu: seorang lelaki “moreno de verde luna”, petang yang “colgada a un hombro”. Gabungan bentuk popular dan metafora avant-garde itu ialah cap Lorca, dan petunjuk dalam mana-mana soalan yang meminta anda menamakan zaman.</p>
      <p>Istilah CED lain untuk puisi ini: <i>voz poética</i> (penutur), <i>símbolo</i>, <i>imagen</i>, <i>alusión</i>, <i>ambigüedad</i> (siapa yang mengejek Antonio?), <i>verosimilitud</i>.</p>`,
    cam: { target: [ST.meter - 1.5, 3.2, 0], az: 0, el: 6, dist: 40 }, lit: 'count', look: {}, scene: 'meter',
    fig: "Mengira octosílabo; mengikat asonans",
  },
  {
    kicker: "1.F", title: "Walking around", sub: "Neruda: seorang lelaki yang penat menjadi manusia",
    body: `
      <p class="lede">Pablo Neruda, dari Chile, menulis “Walking around” (dalam <i>Residencia en la tierra</i>, Madrid, ${W.neruda.year}) pada tahun-tahunnya sebagai konsul di luar negara. Puisi itu dilindungi hak cipta; baris pertamanya yang terkenal ialah “Sucede que me canso de ser hombre.”</p>
      <p>Penutur berjalan melalui sebuah bandar: ke kedai tukang jahit dan pawagam, melepasi tukang gunting rambut, hospital, kedai ortopedik, ambang pintu dan tingkap. Tiada yang dilihatnya indah dan tiada yang miliknya: bandar itu muncul sebagai senarai barang jualan dan badan serta pakaian tanpa orang di dalamnya. Dia mendambakan keganasan dan pelarian, dan imejnya makin mengganggu ketika dia berjalan.</p>
      <p>Peranti menjadikan keterasingan itu dirasai. <b>Sajak bebas</b> (<i>verso libre</i>): baris panjang tanpa rima yang bergerak seperti langkah penat. <b>Anafora</b> (<i>anáfora</i>): baris demi baris bermula dengan “Sucede que…” yang sama, maka puisi terus bermula semula dan tidak ke mana-mana. <b>Penghitungan</b> (<i>enumeración</i>) tanpa kata penghubung (<i>asíndeton</i>) atau dengan terlalu banyak (<i>polisíndeton</i>), menimbun benda-benda. <b>Imej surreal</b> (<i>imágenes</i>) tubuh yang berkeping-keping, yang menunjukkan diri yang berantakan di bandar moden.</p>
      <p>Tema CED ialah <i>la dualidad del ser</i> dan <i>la construcción de la realidad</i>: diri sebagai orang asing dalam tubuhnya sendiri dan bandarnya sendiri. Tajuk Inggeris itu sendiri ialah petunjuk: penutur ialah orang asing, mengembara tanpa tujuan.</p>
      ${essay("En “Walking around”, la anáfora y la enumeración convierten el paseo por la ciudad en una experiencia de alienación.")}`,
    cam: { target: [ST.city - 2, 1.6, 0], az: -10, el: 26, dist: 48 }, lit: 'walker', look: {}, scene: 'city',
    fig: "Seorang lelaki berjalan di jalan kedai",
  },
  {
    kicker: "2.A", title: "Guillén dan Morejón: orang Afrika di Cuba", sub: "dua datuk, dan seorang wanita yang menyeberangi abad",
    body: `
      <p class="lede">Dua puisi Cuba meletakkan akar Afrika Caribbean di tengah sejarahnya. Kedua-duanya dilindungi hak cipta, maka ia dihuraikan di sini.</p>
      <p><b>Nicolás Guillén, “Balada de los dos abuelos” (${W.guillen.year}).</b> Ia dibuka “Sombras que sólo yo veo”: penutur ditemani dua datuk, seorang Afrika dan seorang Sepanyol. Setiap seorang digambarkan dengan imejnya sendiri (gendang, hutan dan rantai kapal hamba bagi seorang; baju besi, emas dan perdagangan bagi yang lain) dan kesakitannya sendiri. Puisi itu bergerak daripada sejarah penaklukan dan perhambaan mereka kepada detik penutur menyatukan mereka, dan mereka berpelukan dan menyanyi. <i>Mestizaje</i> Cuba (warisan campuran Afrika dan Sepanyolnya) menjadi satu orang yang hidup. Peranti: <i>estribillo</i> (korus), <i>aliteración</i> dan <i>elementos auditivos</i> (bunyi gendang), <i>gradación</i>.</p>
      <p><b>Nancy Morejón, “Mujer negra” (${W.morejon.year}).</b> Baris pertamanya, “Todavía huelo la espuma del mar que me hicieron atravesar”, memulakan sejarah yang diceritakan oleh satu “yo” yang bercakap untuk generasi wanita kulit hitam: dibawa merentasi Atlantik, diperhamba, melarikan diri (<i>cimarrona</i>) ke penempatan bebas di bukit, bertempur dalam perang kemerdekaan, dan akhirnya turun dari Sierra bersama Revolusi. Suara yang pernah dimiliki berakhir sebagai pemilik tanah dan sejarahnya sendiri. Peranti: <i>verso libre</i>, <i>gradación</i>, suara sebagai seorang wanita dan ramai.</p>
      <p>CED mengelompokkannya di bawah <i>las sociedades en contacto</i> dan <i>el tiempo y el espacio</i>. Dalam perbandingan, lihat suara (seorang cucu yang menyatukan dua nenek moyang; seorang wanita yang <i>ialah</i> nenek moyangnya) dan masa (pertemuan di luar sejarah; perarakan melaluinya).</p>`,
    cam: { target: [ST.abuelos - 0.5, 1.8, 0], az: -4, el: 20, dist: 58 }, lit: 'woman', look: {}, scene: 'abuelos',
    fig: "Dua datuk bertemu; seorang wanita mendaki sejarahnya",
  },
  {
    kicker: "1.D", title: "A Julia de Burgos", sub: "penyair bercakap kepada dirinya yang lain",
    body: `
      <p class="lede">Julia de Burgos dari Puerto Rico menerbitkan “A Julia de Burgos” dalam <i>Poema en veinte surcos</i> (${W.burgos.year}). Ia dilindungi hak cipta; baris pertamanya ialah “Ya las gentes murmuran que yo soy tu enemiga”.</p>
      <p>Puisi itu ialah perpecahan dalam satu orang, yang dipanggil CED <i>desdoblamiento</i> (penggandaan). Tajuknya menamakan penyair, dan penutur menyapa “tú”: Julia de Burgos yang dilihat dan diluluskan masyarakat, seorang wanita terhormat, seorang isteri yang milik suaminya, berpakaian dan bersolek untuk orang lain, dikuasai oleh apa yang orang akan kata. Penutur, “yo”, ialah dirinya yang sebenar, si penyair: bebas, tidak dimiliki sesiapa, dibuat daripada perasaan dan fikiran.</p>
      <p>Strukturnya ialah <b>antitesis</b> panjang (<i>yuxtaposición</i> perlawanan): hampir setiap baris meletakkan “tú eres…” berlawanan “yo…”. Imejannya meletakkan anak patung sosial yang dingin, kerinting dan bersolek, berlawanan dengan diri yang telanjang dan membara. Pada akhirnya kedua-duanya tidak dapat hidup bersama lagi, dan penutur membayangkan orang ramai bangkit dan dirinya berarak bersamanya sementara “tú” ditinggalkan.</p>
      <p>Tema: <i>la dualidad del ser</i>, <i>la construcción del género</i> dan <i>el sistema patriarcal</i>. Nadanya (<i>tono</i>) menentang dan menghina kepada “tú”. CED membandingkan puisi ini dengan “Hombres necios” karya Sor Juana (Unit 3), “Peso ancestral” karya Storni dan “Borges y yo” karya Borges (Unit 7), satu lagi diri yang terbelah dua.</p>
      ${essay("Mediante el desdoblamiento del yo y el tú, Julia de Burgos separa la mujer que la sociedad exige de la poeta que ella elige ser.")}`,
    cam: { target: [ST.mirror, 1.6, 0], az: 0, el: 16, dist: 32 }, lit: 'self', look: {}, scene: 'mirror',
    fig: "“Yo” dan “tú”, merentasi cermin",
  },
  {
    kicker: "1.E", title: "Peso ancestral", sub: "Storni: air mata seorang lelaki yang tidak boleh menangis",
    body: `
      <p class="lede">Alfonsina Storni, dilahirkan di Switzerland dan dibesarkan di Argentina, menerbitkan “Peso ancestral” dalam <i>Irremediablemente…</i> (${W.storni.year}). Ia terdiri daripada tiga rangkap pendek.</p>
      ${poem(M.PESO, "Alfonsina Storni, “Peso ancestral”, <i>Irremediablemente…</i> (Buenos Aires, 1919)")}
      ${listen(M.PESO.filter(l => l).map(l => ['A', l]), { lang: 'es-AR', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p>Puisi ini ialah <i>apóstrofe</i>: penutur, seorang wanita, bercakap kepada “tú”, seorang lelaki. Dia memberitahunya bahawa lelaki dalam keluarganya tidak pernah menangis (“Eran de acero”) dan, ketika mengatakannya, dia menangis. Setitis air matanya jatuh ke dalam mulut wanita itu, dan ia racun paling teruk yang pernah diminumnya, daripada cawan sekecil itu. Dalam rangkap terakhir dia memahami apa yang telah ditelannya: “Dolor de siglos”, kesakitan semua generasi lelaki yang dilarang merasa, dan wanita yang menanggungnya bersama mereka. Jiwanya tidak dapat memikul “Todo su peso”.</p>
      <p>Bentuk membawa maknanya. Tiga baris sebelas suku kata (<i>endecasílabos</i>: “${M.ENDECA.syl.join('-')}”) kemudian baris pendek lima suku kata (“${M.QUEBRADO.syl.join('-')}”), sebuah <i>pie quebrado</i> (kaki patah) yang menamatkan setiap rangkap dengan satu tamparan: “Eran de acero.” “Así pequeño.” “Todo su peso.” Baris genap berkongsi asonans é-o (abuelo, acero; veneno, pequeño; beberlo, peso). “Tú me dijiste” yang berulang ialah anafora; air mata itu ialah <b>simbol</b> puisi bagi kod kejantanan yang diwarisi.</p>
      <p>Tema: <i>la construcción del género</i> dan <i>el sistema patriarcal</i>, di sini ditunjukkan menyakiti kedua-dua jantina; <i>perspectiva</i>: kebanggaan lelaki itu dilihat melalui wanita yang membayarnya. Tajuk mengatakan beban itu warisan nenek moyang: diturunkan, bukan dipilih.</p>
      ${essay("En “Peso ancestral”, Storni convierte una sola lágrima en el símbolo de un dolor heredado por los hombres y soportado por las mujeres.")}`,
    cam: { target: [ST.tear - 3.4, 2.2, 0], az: -4, el: 12, dist: 48 }, lit: 'tear', look: {}, scene: 'tear',
    fig: "Lelaki keluli, setitik air mata, beban berabad-abad",
  },
  {
    kicker: "2.C", title: "Dalam peperiksaan: penerangan teks", sub: "namakan pengarang dan zaman; terangkan tema",
    body: `
      <p class="lede">Soalan respons bebas 1 (kira-kira ${M.EXAM.q1Min} minit, ${M.EXAM.q1Pct}% daripada markah, ${M.EXAM.q1Pts} mata) memberi anda petikan daripada karya wajib, tanpa tajuk atau pengarangnya. Dalam satu perenggan, dalam bahasa Sepanyol, anda mengenal pasti pengarang dan zaman, dan menerangkan bagaimana tema yang dinamakan berkembang dalam petikan dan dalam karya secara keseluruhan.</p>
      <p>Ambil bahagian ketiga “Prendimiento” seperti dalam rajah. <b>Petunjuk bentuk</b>: oktosilabel dan asonans ó-o pada baris genap, maka sebuah <i>romance</i>. <b>Petunjuk dunia</b>: gitanos, Guardia Civil, Seville. <b>Petunjuk gaya</b>: pisau yang menggigil, langit seperti belakang anak kuda: imej avant-garde dalam bentuk popular. Bersama-sama ia menunjuk kepada Lorca dan <i>Romancero gitano</i>, ${W.lorca1.year}: avant-garde, <i>Generación del 27</i>. (Garis panduan 2025 menerima sebarang penamaan zaman yang tepat, seperti “siglo XX” atau aliran itu.)</p>
      <p>Kemudian <b>tema</b>, contohnya <i>las relaciones de poder</i>: tunjukkannya dalam petikan (Antonio “sin vara de mimbre / entre los cinco tricornios”; ejekan bahawa dia bukan Camborio sejati), kemudian kaitkannya dengan keseluruhan puisi (penangkapan di awal, penjara dan limonad para pengawal di akhir).</p>
      <p>Pemarkahan (2025): kandungan 1–3 dan bahasa 1–3. Skor 3 dalam kandungan menerangkan perkembangan tema dengan bukti yang berkaitan dan menamakan zaman dengan betul; skor 2 menamakan salah satu daripada pengarang atau zaman dan membincangkan tema dengan sedikit bukti; skor 1 hanya menyebut tema. Bahasa dinilai berdasarkan kosa kata, tatabahasa dan aksen.</p>
      ${essay("El fragmento pertenece al “Prendimiento de Antoñito el Camborio” de Federico García Lorca, del <i>Romancero gitano</i> (1928), época de las vanguardias. El tema de las relaciones de poder se desarrolla cuando Antonio, que antes iba libre “con una vara de mimbre”, aparece “entre los cinco tricornios”: la Guardia Civil le quita su libertad y su orgullo. La voz que lo acusa de no ser “legítimo Camborio” muestra que la derrota es de todo un pueblo, y al final de la obra los guardias “beben limonada” mientras él queda en el calabozo.")}`,
    cam: { target: [ST.explain - 1, 1.8, 0], az: -4, el: 12, dist: 44 }, lit: 'period', look: {}, scene: 'explain',
    fig: "Petunjuk, kemudian zaman dan pengarang, kemudian tema",
  },
];

const now = (s, key, f) => f(M.U(s, key));
export const PLATES = {
  land: { text: "Sepanyol dan benua Amerika, dari Granada ke Buenos Aires: tempat karya unit ini ditulis.", facts: () => [['works', `${M.WORKS.length}`], ['span', `${M.WORKS[0].year}–${M.WORKS.at(-1).year}`]] },
  war: { text: `Perang Saudara Sepanyol (${M.WAR[0]}–${M.WAR[1]}): Lorca ditembak berhampiran Granada pada minggu-minggu pertamanya, pada ${M.LORCA_DIED}.`, facts: () => [['began', `${M.WAR[0]}`], ['ended', `${M.WAR[1]}`]] },
  revolution: { text: `Revolusi Cuba mengambil alih kuasa pada ${M.REVOLUTION}; “Mujer negra” karya Morejón berakhir dengannya.`, facts: () => [['from', `${M.REVOLUTION}`]] },
  works: { text: "Setiap pin ialah satu karya, naik pada tahun ia diterbitkan atau disiapkan.", facts: s => { const y = M.mapYear(M.U(s, 'map')); const w = [...M.WORKS].reverse().find(x => x.year <= y); return [['year', `${Math.round(y)}`], ['latest', w ? `${w.who}, ${w.what}` : '—']]; } },
  century: { text: `Abad itu, ${M.ERA.from}–${M.ERA.to}: perang Sepanyol (merah) dan Cuba selepas Revolusi (biru).`, facts: () => [['war', `${M.WAR[0]}–${M.WAR[1]}`], ['revolution', `${M.REVOLUTION}`]] },
  house: { text: "Satu set untuk seluruh drama: sebuah bilik rumah Bernarda, dinding putih, pintu dan tingkap berjeruji tertutup kepada jalan.", facts: () => [['acts', `${M.ACTS}`], ['unities', "satu tempat, masa singkat, satu tindakan"]] },
  pepe: { text: "Pepe el Romano, bertunang dengan Angustias kerana wangnya, memikat Adela pada waktu malam: dia tidak pernah berada di pentas.", facts: () => [['seen', 'never']] },
  bernarda: { text: `Bernarda, ${M.BERNARDA_AGE}: dia memerintah dengan tongkatnya dan paling takut apa yang akan dikatakan kampung.`, facts: s => [['mourning', `${M.MOURNING_YEARS} years`], ['now', now(s, 'house', u => M.houseU(u).turn > 0.5 ? "berpaling kepada Adela" : 'watching')]] },
  daughters: { text: "Angustias, Magdalena, Amelia dan Martirio, dikurung di dalam rumah dalam berkabung.", facts: () => M.DAUGHTERS.slice(0, 4).map(([n, a]) => [n, `${a}`]) },
  adela: { text: `Adela, ${M.DAUGHTERS[4][1]}: pakaian hijau, tingkap, tongkat yang patah; dia tidak akan dikurung.`, facts: s => [['now', now(s, 'house', u => M.houseU(u).go > 0.5 ? "di pintu" : "bersama kakak-kakaknya")]] },
  stage: { text: "Pentas kosong: tiada apa yang berpura-pura nyata. Para pelakon memberitahu penonton bahawa mereka akan menceritakan sebuah kisah.", facts: () => [['performers', `${M.ACTORS}`]] },
  actors: { text: "Pelaku lain memainkan semua yang lain: para bos, isteri, pengawal, para pencerita.", facts: () => [["peranan setiap seorang", 'several']] },
  man: { text: "Si lelaki (Pelakon 1): menganggur, dia mengambil kerja anjing penjaga yang mati, dan menjadi anjing itu.", facts: s => [['now', now(s, 'dog', u => M.dogU(u).fall > 0.8 ? "merangkak" : M.dogU(u).fall > 0.3 ? 'stooping' : "seorang lelaki")]] },
  kennel: { text: "Reban (la casilla) tempat dia mesti tidur: rumah pekerjaan itu menjadi miliknya.", facts: () => [['device', "hipérbole, ironía"]] },
  road: { text: "Jalan ke Seville melalui kebun zaitun, sungai yang bertukar emas, pokok elm tempat dia ditangkap.", facts: () => [['destination', "“a ver los toros”"]] },
  antonio: { text: "Antonio Torres Heredia, “hijo y nieto de Camborios”: bangga, anggun, dan ditangkap tanpa perlawanan.", facts: s => [['now', now(s, 'road', u => M.roadU(u).guards > 0.5 ? "“sin vara de mimbre”" : 'free')]] },
  guards: { text: `Guardia Civil: ${M.GUARDS} topi tricorn, kuasa negara di jalan luar bandar.`, facts: () => [['count', `${M.GUARDS}`]] },
  romance: { text: "16 baris pertama romance sebagai palang; biru: baris genap, yang membawa asonans.", facts: () => [['lines', `${M.ROMANCE.filter(l => l).length}`], ['meter', 'octosílabo']] },
  ties: { text: `Rima asonante dalam ${M.ASSONANCE}: setiap baris genap, hingga perkataan terakhir puisi.`, facts: () => M.EVEN.slice(0, 4).map(i => [`line ${i + 1}`, M.ROMANCE[i].replace(/[,.]$/, '').split(' ').at(-1)]) },
  count: { text: "Dua baris dikira, suku kata demi suku kata; merah: tekanan terakhir, pada yang ke-7.", facts: () => [["baris 1", M.OCTO.syl.join('-')], ["baris 2", M.OCTO2.syl.join('-') + ' (sinalefa)']] },
  street: { text: "Bandar sebagai katalog kedai dan perkhidmatan: dunia benda, tiada satu pun miliknya.", facts: () => [["kedai dilukis", `${M.SHOPS * 2}`]] },
  walker: { text: "Penutur berjalan, penat “de ser hombre”, makin kecil pada setiap langkah.", facts: s => [['walked', `${Math.round(100 * M.cityU(M.U(s, 'city')).walk)}%`]] },
  anaphora: { text: "Anafora: pembukaan yang sama, berulang-ulang, maka puisi terus bermula semula.", facts: () => [['device', 'anáfora']] },
  grandfathers: { text: "Dua datuk Guillén, Afrika dan Sepanyol, bertemu dalam cucu mereka.", facts: () => [['theme', "las sociedades en contacto"]] },
  poet: { text: "Penutur, yang seorang diri melihat dua bayang, dan menyatukannya.", facts: () => [['voice', "cucu"]] },
  woman: { text: "“Yo” Morejón: seorang wanita yang ramai, mendaki sejarah Cuba.", facts: s => { const k = Math.min(Math.floor(M.abuelosU(M.U(s, 'abuelos')).climb), M.STEPS.length - 1); return [['now', M.STEPS[k]]]; } },
  glass: { text: "Cermin: desdoblamiento, seorang wanita terbelah dua.", facts: () => [['device', 'desdoblamiento']] },
  public: { text: "“Tú”: Julia de Burgos yang dilihat orang lain, terikat kepada suami, keluarga dan masyarakat.", facts: () => [["nada terhadapnya", 'scorn']] },
  self: { text: "“Yo”: penyair, diri sebenar, yang menuturkan puisi.", facts: () => [["milik", "tiada sesiapa"]] },
  peso: { text: "Puisi sebagai palang; biru: baris keempat pendek (pie quebrado) yang menamatkan setiap rangkap.", facts: () => [['stanzas', `${M.STANZAS}`], ['lines', '11, 11, 11, 5']] },
  ancestors: { text: "Si bapa, datuk, lelaki dalam keturunan: “Eran de acero.”", facts: () => [['cried', 'never']] },
  tu: { text: "“Tú”: lelaki yang membanggakan bahawa lelakinya tidak pernah menangis, dan menangis ketika mengatakannya.", facts: () => [["disapa sebagai", 'apóstrofe']] },
  speaker: { text: "Penutur: dia meminum air mata itu dan memahami “Dolor de siglos”.", facts: s => [['now', now(s, 'tear', u => M.tearU(u).weigh > 0.5 ? "menanggung bebannya" : "menerima air mata")]] },
  tear: { text: "Air mata: setitis, simbol puisi bagi kesakitan yang diwarisi.", facts: () => [['size', "“Así pequeño”"], ['weight', "“Todo su peso”"]] },
  excerpt: { text: "Petikan jenis yang diberikan soalan 1: penangkapan itu, tanpa tajuk atau pengarang.", facts: () => [['lines', '14']] },
  clues: { text: "Tiga petunjuk: bentuk romance, dunia gitano dan pengawal, imej avant-garde.", facts: () => [['count', `${M.CLUES}`]] },
  period: { text: `Zaman dan pengarang: Lorca, Romancero gitano (${W.lorca1.year}), avant-garde.`, facts: () => [['scored', "kandungan 1–3"]] },
  theme: { text: "Tema, diterangkan dalam petikan dan dalam keseluruhan karya.", facts: () => [['e.g.', "las relaciones de poder"]] },
};
