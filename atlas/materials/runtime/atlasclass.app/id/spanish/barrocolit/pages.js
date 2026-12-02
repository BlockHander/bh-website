// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and line comes from model.js. Every quotation is public domain, copied from the source
// named beside it: Don Quijote from Project Gutenberg's text (https://www.gutenberg.org/ebooks/2000), the poems and
// El burlador from es.wikisource.org (El_burlador_de_Sevilla/Acto_II and Acto_III).
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/id/js/speech.js';

// a prose passage (paragraphs) or a poem (lines; '' starts a new stanza), with its source line
const prose = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
// a sonnet's fourteen lines with its stanza breaks (4 + 4 + 3 + 3)
const sonnet = ls => [...ls.slice(0, 4), '', ...ls.slice(4, 8), '', ...ls.slice(8, 11), '', ...ls.slice(11)];
// a model sentence for an essay (in Spanish, as the exam is written)
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const term = (es, en) => `<i>${es}</i> (${en})`;
const W = M.WORKS, yr = who => W.find(w => w.who === who).y;

export const PAGES = [
  {
    kicker: "Bab 3", title: "El siglo XVII", sub: "Barok: kekecewaan, kecerdasan, dan Don Quijote",
    body: `
      <p class="lede">Pada tahun 1600-an Spanyol masih memerintah kekaisaran terbesar di dunia, dan tahu bahwa cengkeramannya melemah. Para penulisnya mengubah pengetahuan itu menjadi seni ${term('desengaño', "kekecewaan, saat mata terbuka")}: keindahan membusuk, kejayaan runtuh, dan dunia adalah panggung yang menyembunyikan kematian.</p>
      <p>Gambar menunjukkan kekaisaran tempat abad itu menulis. Istana berada di Madrid; Sevilla adalah pelabuhan Hindia, tempat armada berlayar ke Veracruz dan pulang membawa perak; Ciudad de México adalah ibu kota Nueva España, tempat Sor Juana Inés de la Cruz menulis di sebuah biara. Uang mengalir, begitu pula kekalahan: Armada pada ${M.DESENGANO_YEARS[0]}, pemberontakan Portugal dan Katalonia pada ${M.DESENGANO_YEARS[1]}, Rocroi pada ${M.DESENGANO_YEARS[2]}.</p>
      <p>Inilah ${term("Barroco", "Barok")}, dan ia punya dua gaya. ${term("Culteranismo", 'cultism')}, milik Góngora, menumpuk kata-kata berbau Latin, ${term('hipérbaton', "susunan kata terbalik")}, dan citra yang memukau. ${term("Conceptismo", 'conceptism')}, milik Quevedo, memadatkan gagasan dalam permainan kata dan paradoks. Keduanya mendorong bentuk Renaisans pada Unit 2 (soneta, ${term("carpe diem", "petiklah hari ini")}) sampai ekstrem, dan keduanya berakhir pada pelajaran yang sama.</p>
      <p>Lima karya wajib unit ini, menurut urutan kemunculannya: Soneto CLXVI karya Góngora (${yr("Góngora")}); <i>Don Quijote</i> (bagian pertama ${M.QUIJOTE.part1}, bagian kedua ${M.QUIJOTE.part2}); Salmo XVII karya Quevedo (ditulis ${yr("Quevedo")}, dicetak ${M.QUEVEDO_PRINTED}); <i>El burlador de Sevilla</i> karya Tirso de Molina (dicetak ${yr("Tirso de Molina")}); redondillas “Hombres necios que acusáis” karya Sor Juana (dicetak ${yr('Sor Juana')}).</p>
      <p>Dalam ujian ini adalah unit terbesar dari delapan, dan yang paling sering ditanyakan menurut periode. Pada Text Explanation (pertanyaan 1) kamu harus menyebut pengarang dan periode sebuah kutipan tanpa diberi tahu: “el Barroco” atau “el Siglo de Oro” untuk karya-karya ini, dengan ${term('desengaño', 'disillusion')} dan permainan antara penampilan dan kenyataan sebagai buktimu.</p>`,
    cam: { target: [ST.map, 0, -1.6], az: 0, el: 50, dist: 62 }, lit: 'spain', look: {}, scene: 'map',
    fig: "Sebuah kekaisaran, dan abadnya",
  },
  {
    kicker: "2.C", title: "Dari Garcilaso ke Góngora", sub: "carpe diem yang sama, setengah abad lebih gelap",
    body: `
      <p class="lede">Soneto CLXVI karya Góngora menulis ulang Soneto XXIII karya Garcilaso dari Unit 2. Rencananya sama; akhirnya tidak. Membacanya berdampingan adalah cara tercepat untuk melihat apa yang berubah dari Renaisans ke Barok.</p>
      ${poem(sonnet(M.GARCILASO), "Garcilaso de la Vega, Soneto XXIII (sebelum 1536; dicetak 1543)")}
      ${poem(sonnet(M.GONGORA), `Luis de Góngora, Soneto CLXVI (${yr("Góngora")})`)}
      <p>Keduanya adalah ${term('sonetos', 'sonnets')}: empat belas ${term('endecasílabos', "baris sebelas suku kata")} dalam dua ${term('cuartetos', 'quatrains')} dan dua ${term('tercetos', 'tercets')}, kuatrain berima ABBA ABBA (${term("rima consonante", "rima penuh")}). Keduanya menghabiskan kuatrain untuk keindahan seorang perempuan muda, dalam warna potret Renaisans: mawar dan bunga bakung, rambut emas, leher putih. Keduanya berbelok pada baris 9 menuju sebuah perintah: “coged … el dulce fruto” milik Garcilaso, “goza” milik Góngora. Itulah ${term("carpe diem", "petiklah hari ini")}.</p>
      <p>Sekarang akhirnya. Waktu pada Garcilaso adalah sebuah musim: salju akan menutupi “la hermosa cumbre”, mawar akan layu, tetapi “por no hacer mudanza en su costumbre”: perubahan adalah kebiasaan alam, dan musim semi kembali. Waktu pada Góngora berakhir di kubur. Sang nona dan seluruh hartanya akan berubah bukan hanya menjadi rambut perak dan violet yang dipotong tetapi “en tierra, en humo, en polvo, en sombra, en nada”. Puisi Renaisans mendesak kenikmatan; puisi Barok mendesaknya sambil menatap tengkorak. Pergeseran itu, dari ${term("carpe diem", "petiklah hari ini")} ke ${term("memento mori", "ingatlah bahwa kamu akan mati")}, adalah ${term('desengaño', 'disillusion')} khas Barok.</p>
      <p>Ujian sering memasangkan puisi-puisi ini. CED mencantumkan masing-masing sebagai karya pembanding bagi yang lain, bersama Salmo XVII karya Quevedo dan “En perseguirme, mundo, ¿qué interesas?” karya Sor Juana.</p>
      ${essay("Mientras que Garcilaso confía en el ciclo de la naturaleza, Góngora convierte el mismo carpe diem en un memento mori: la belleza no se marchita para renacer, sino que acaba “en nada”.")}`,
    cam: { target: [ST.sonnets, 2.6, 0], az: 0, el: 10, dist: 56 }, lit: 'gongorasonnet', look: {}, scene: 'sonnets',
    fig: "Dua soneta, dua akhir",
  },
  {
    kicker: "1.C", title: "Gradación Góngora", sub: "empat pertandingan dimenangkan, dan lima kata menuju ketiadaan",
    body: `
      <p class="lede">Góngora membangun puisi itu sebagai serangkaian pertandingan yang dimenangkan sang nona, lalu merebut setiap hadiah dalam satu baris. Ikuti strukturnya dan kamu menemukan maknanya.</p>
      <p>${listen([['A', M.GONGORA.join(' ')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}</p>
      <p>Kuatrain adalah empat klausa ${term('mientras', 'while')} (sebuah ${term('anáfora', 'anaphora')}: kata yang sama membuka baris demi baris), masing-masing sebuah perlombaan. Rambutnya mengalahkan emas, yang “relumbra en vano”; dahinya mengalahkan bunga bakung; bibirnya menarik lebih banyak mata daripada anyelir; lehernya menang atas kristal berkilau. Setiap perbandingan adalah ${term('metáfora', 'metaphor')} dari potret Petrarkis, dan setiap perbandingan adalah ${term('hipérbole', 'hyperbole')}.</p>
      <p>Baris 9 mengumpulkan empat bagian tubuhnya dalam satu napas, “goza cuello, cabello, labio, y frente”, dan baris 11 mengumpulkan empat hartanya, “oro, lilio, clavel, cristal luciente”. Daftar itu adalah ${term('enumeración', 'enumeration')} tanpa “dan” di antara butirnya (${term('asíndeton', 'asyndeton')}), dan ia memasangkan setiap bagian tubuh dengan hartanya dalam urutan terbalik: ${term('correlación', 'correlation')} puisi itu melipat kembali pada dirinya sendiri.</p>
      <p>Lalu baris terakhir, ${term('gradación', 'climax')}: “en tierra, en humo, en polvo, en sombra, en nada”. Setiap kata kurang padat daripada yang sebelumnya: tanah, asap, debu, bayangan, ketiadaan. Gambar menghitungnya sebagai bait juga: sebelas suku kata setelah vokal antarkata digabungkan (${term('sinalefa', 'synalepha')}: “tie-<b>rraen</b>”, “hu-<b>moen</b>”), dengan tekanan pada suku kata ${M.LAST_STRESS.join(', ')}, sehingga baris itu berderap merata turun menuju kata terakhirnya.</p>
      <p>${term('hipérbaton', 'hyperbaton')} pada baris-baris pertama (“Mientras por competir con tu cabello / oro bruñido al sol relumbra en vano”, tempat subjek, “oro”, tiba setelah tujuannya) adalah ciri khas culteranismo. Sebutkan namanya dan katakan apa fungsinya: ia menunda emas, sehingga rambut menang sebelum emas muncul.</p>
      ${essay("La gradación final, “en tierra, en humo, en polvo, en sombra, en nada”, deshace en cinco palabras la belleza que los cuartetos habían construido verso a verso.")}`,
    cam: { target: [ST.gongora, 1.4, 0.4], az: 0, el: 22, dist: 48 }, lit: 'gradacion', look: {}, scene: 'gongora',
    fig: "Keindahan mengalahkan harta; lalu tiada apa-apa",
  },
  {
    kicker: "1.B", title: "Quevedo, Salmo XVII", sub: "tembok, ladang, rumah, pedang: masing-masing pengingat kematian",
    body: `
      <p class="lede">Soneta Quevedo adalah perjalanan dari luar ke dalam, dari tembok negerinya ke tangannya sendiri, dan di setiap langkah ia menemukan hal yang sama.</p>
      ${poem(sonnet(M.QUEVEDO), `Francisco de Quevedo, Salmo XVII, <i>Heráclito cristiano</i> (${yr("Quevedo")}; dicetak dalam <i>El Parnaso español</i>, ${M.QUEVEDO_PRINTED})`)}
      <p>Strukturnya adalah perjalanan melewati empat tempat, masing-masing dibuka oleh kata kerja gerak atau penglihatan: “Miré los muros”, “Salime al campo”, “Entré en mi casa”, dan akhirnya pedangnya. Tembok tanah air, yang dulu kuat, “desmoronados” (runtuh). Di ladang matahari meminum anak-anak sungai es yang mencair, dan kawanan ternak mengeluh karena bayangan gunung telah mencuri cahaya siang. Di rumahnya semuanya “despojos” (puing), dan tongkat jalannya “más corvo y menos fuerte”. Terakhir, pedangnya, “vencida de la edad”.</p>
      <p>Tema yang disebut CED adalah ${term("el tiempo y el espacio", "waktu dan ruang")}: ${term("memento mori", "ingatlah bahwa kamu akan mati")}. Tempat-tempat itu menyusut dari bangsa ke tubuh, dan ${term('enumeración', 'enumeration')} puing menjadi sebuah argumen: jika tembok, tanah, rumah, dan pedang semuanya menua, begitu pula sang manusia. Terset penutup mengubahnya menjadi hukum universal: “y no hallé cosa en que poner los ojos / que no fuese recuerdo de la muerte”.</p>
      <p>Para pembaca sejak lama mendengar kemunduran Spanyol pada baris pertama: “la patria mía” adalah tanah kelahiran sekaligus negerinya, dan tembok-temboknya runtuh “de la carrera de la edad cansados”. Pembacaan ganda itu, diri dan kekaisaran menua bersama, adalah konteks Barok yang akan kamu bawa ke dalam esai. ${term('hipérbaton', "susunan terbalik")} pada “de anciana habitación era despojos” dan ${term('metáfora', 'metaphor')} tentang matahari yang “bebía / los arroyos” adalah perangkat yang dicantumkan CED untuknya.</p>
      ${essay("Quevedo recorre el espacio de lo público a lo íntimo (los muros, el campo, la casa, la espada) para mostrar que el paso del tiempo no perdona ni a la patria ni al yo.")}`,
    cam: { target: [ST.quevedo - 3, 2.0, -0.6], az: 0, el: 18, dist: 60 }, lit: 'muerte', look: {}, scene: 'quevedo',
    fig: "Semua yang dilihatnya mengingatkannya pada kematian",
  },
  {
    kicker: "1.D", title: "Sor Juana, “Hombres necios que acusáis”", sub: "redondillas melawan standar ganda",
    body: `
      <p class="lede">Sor Juana Inés de la Cruz, seorang biarawati ordo San Jerónimo di Ciudad de México dan penyair terbesar Nueva España, mengarahkan kecerdasan Barok kepada para lelaki yang menghakimi perempuan.</p>
      ${poem([...M.SOR_OPEN, '', ...M.SOR_TAIL, '', ...M.SOR_PAGA], `Sor Juana Inés de la Cruz, “Hombres necios que acusáis”, <i>Inundación castálida</i> (${yr('Sor Juana')}); bait 1, 8, dan 14 dari ${M.REDONDILLAS}`)}
      <p>Puisi ini terdiri dari ${M.REDONDILLAS} ${term('redondillas', "bait empat baris delapan suku kata berima abba")}. ${term('octosílabo', "baris delapan suku kata")} adalah matra puisi rakyat Spanyol, dan gambar menghitung baris pertama: “Hom-bres-ne-cios-quea-cu-sáis” adalah tujuh bunyi setelah “que a” bergabung, ditambah satu karena baris berakhir pada suku kata bertekanan (${term("verso agudo", "baris yang berakhir pada tekanan")}): delapan.</p>
      <p>${term("voz poética", "suara puitis")} berbicara langsung kepada para lelaki, dalam bentuk ${term('vosotros', "kalian semua")}, dan menuduh para penuduh: merekalah “la ocasión / de lo mismo que culpáis”. Setiap bait adalah perangkap kecil. Perempuan yang menolak mereka “es ingrata”; yang menerima “es liviana”, sehingga “Opinión, ninguna gana”. Timbangan pada gambar selalu menjatuhkan dia, sampai puisi itu membalikkan pertanyaannya.</p>
      <p>Perangkat yang dicantumkan CED adalah ${term('paradoja', 'paradox')}, ${term('antítesis', 'antithesis')}, dan terutama ${term('retruécano', "kiasmus, kata-kata diulang dalam urutan terbalik")}: “la que peca por la paga / o el que paga por pecar”. Membalik kata-kata membalik kesalahan. Temanya adalah ${term("la construcción del género", "konstruksi gender")}, ${term("el machismo", 'machismo')}, dan ${term("el sistema patriarcal", "sistem patriarkal")}; CED memasangkan puisi ini dengan <i>El burlador de Sevilla</i> dan Julia de Burgos.</p>
      ${essay("Con retruécanos y antítesis, Sor Juana demuestra que la lógica de los “hombres necios” se contradice sola: condenan en la mujer lo que ellos mismos provocan.")}`,
    cam: { target: [ST.sorjuana - 2.4, 2.4, 0.6], az: 0, el: 14, dist: 46 }, lit: 'balanza', look: {}, scene: 'sorjuana',
    fig: "Timbangan yang selalu menjatuhkannya",
  },
  {
    kicker: "2.C", title: "Don Quijote I.1–5: pembaca yang menjadi kesatria", sub: "parodi buku-buku ksatria",
    body: `
      <p class="lede">Cervantes membuka novel modern pertama dengan seorang lelaki yang hancur karena membaca. Leluconnya diarahkan pada ${term("libros de caballerías", "buku-buku ksatria")}, buku terlaris tahun 1500-an, dan ia menjadi jauh lebih dari itu.</p>
      ${prose(["En un lugar de la Mancha, de cuyo nombre no quiero acordarme, no ha mucho tiempo que vivía un hidalgo de los de lanza en astillero, adarga antigua, rocín flaco y galgo corredor.",
        "En resolución, él se enfrascó tanto en su letura, que se le pasaban las noches leyendo de claro en claro, y los días de turbio en turbio; y así, del poco dormir y del mucho leer, se le secó el celebro, de manera que vino a perder el juicio."],
        `Miguel de Cervantes, <i>Don Quijote de la Mancha</i>, primera parte, capítulo 1 (${M.QUIJOTE.part1})`)}
      <p>${term('hidalgo', "bangsawan rendah")} itu miskin (makanannya menghabiskan sebagian besar pendapatannya), berusia sekitar ${M.QUIJOTE.age}, dan menganggur. Ia menjual lahan pertanian untuk membeli buku, membaca sampai otaknya mengering, dan memutuskan menjadi ${term("caballero andante", 'knight-errant')}. Ia menggosok baju zirah kakek buyutnya, membuat visor dari karton, menghabiskan ${M.RENAME[0].days} hari untuk menamai kudanya Rocinante dan ${M.RENAME[1].days} untuk menamai dirinya “don Quijote de la Mancha”, dan memilih seorang gadis desa, Aldonza Lorenzo, sebagai nonanya Dulcinea del Toboso.</p>
      <p>Bab 2–5 mengirimnya keluar. Sebuah penginapan menjadi kastel, pelacur menjadi nona bangsawan, dan pemilik penginapan menobatkannya sebagai kesatria dalam upacara olok-olok (bab 3). Ia “menyelamatkan” bocah Andrés, yang dipukuli lebih parah begitu ia pergi (bab 4), dan ia sendiri dipukuli oleh seorang pengemudi bagal pedagang dan dibawa pulang di atas keledai tetangga, sambil melantunkan balada (bab 5).</p>
      <p>Istilah CED adalah ${term('parodia', 'parody')} dan ${term('sátira', 'satire')} (gaya ksatria yang ditiru untuk diolok-olok: “La razón de la sinrazón que a mi razón se hace…”), ${term('intertextualidad', 'intertextuality')} (Amadís de Gaula, karya pembanding, ada di mana-mana), dan ${term('antihéroe', 'anti-hero')}. Bahkan sang narator licin sejak baris pertama: ia tak mau mengingat nama desa itu, dan nama asli sang tokoh adalah Quijada, Quesada, atau Quejana, “que en esto hay alguna diferencia en los autores”.</p>`,
    cam: { target: [ST.books + 0.4, 1.2, 0.4], az: -8, el: 18, dist: 30 }, lit: 'hidalgo', look: {}, scene: 'books',
    fig: "Buku masuk, seorang kesatria keluar",
  },
  {
    kicker: "1.D", title: "Don Quijote I.8: kincir angin", sub: "satu dataran, dua cara memandang",
    body: `
      <p class="lede">Adegan paling terkenal dalam sastra Spanyol adalah perdebatan tentang apa yang ada di sana.</p>
      ${prose(["— Mire vuestra merced —respondió Sancho— que aquellos que allí se parecen no son gigantes, sino molinos de viento, y lo que en ellos parecen brazos son las aspas, que, volteadas del viento, hacen andar la piedra del molino.",
        "— Bien parece —respondió don Quijote— que no estás cursado en esto de las aventuras: ellos son gigantes; y si tienes miedo, quítate de ahí, y ponte en oración en el espacio que yo voy a entrar con ellos en fiera y desigual batalla."],
        "Cervantes, <i>Don Quijote</i>, primera parte, capítulo 8")}
      <p>Don Quijote melihat ${M.MILLS.seen} “desaforados gigantes” dengan lengan “de casi dos leguas”; Sancho, pengawal barunya, melihat kincir angin. Dialog itu menempatkan dua ${term('perspectivas', "sudut pandang")} berdampingan, dan narator membiarkan pembaca melihat keduanya: angin memutar sebuah sayap, tombak patah, sang kesatria terguling “muy maltrecho por el campo”.</p>
      <p>Perhatikan apa yang terjadi setelah jatuh. Don Quijote tidak melepaskan penglihatannya; ia menjelaskan bukti itu hingga lenyap. Penyihir Frestón, yang mencuri perpustakaannya, “ha vuelto estos gigantes en molinos por quitarme la gloria de su vencimiento”. Kenyataan harus tunduk agar sesuai dengan buku di kepalanya. Itulah tema besar novel ini, ${term("la construcción de la realidad", "konstruksi realitas")}, dan itulah sebabnya <i>Don Quijote</i> termasuk Barok: penampilan dan kenyataan, ${term('engaño', 'deception')} dan ${term('desengaño', 'disillusion')}.</p>
      <p>Sancho adalah ${term('contrapunto', 'counterpoint')}: praktis, lapar, petani yang berbicara dengan peribahasa. Sepanjang novel keduanya bertukar tempat sedikit (“quijotización de Sancho” dan “sanchificación de don Quijote” menurut para kritikus), tetapi di sini kontrasnya bersih, dan komedi bergantung padanya.</p>
      ${essay("El episodio de los molinos opone dos perspectivas, la del caballero que impone sus libros a la realidad y la del escudero que la ve como es, y deja que el lector juzgue entre ellas.")}`,
    cam: { target: [ST.molinos + 1, 1.8, 0], az: -6, el: 16, dist: 64 }, lit: 'molinosgigantes', look: {}, scene: 'molinos',
    fig: "Kincir angin atau raksasa",
  },
  {
    kicker: "1.E", title: "Don Quijote I.9: Cide Hamete Benengeli", sub: "metafiksi: siapa yang menceritakan kisah ini?",
    body: `
      <p class="lede">Bab 8 berakhir di tengah ayunan: don Quijote dan seorang pengawal Vizcaya, pedang terangkat, dan narator berhenti karena sumbernya habis. Bab 9 menceritakan bagaimana sisanya ditemukan.</p>
      ${prose(["Estando yo un día en el Alcaná de Toledo, llegó un muchacho a vender unos cartapacios y papeles viejos a un sedero; y, como yo soy aficionado a leer, aunque sean los papeles rotos de las calles, llevado desta mi natural inclinación, tomé un cartapacio de los que el muchacho vendía, y vile con caracteres que conocí ser arábigos."],
        "Cervantes, <i>Don Quijote</i>, primera parte, capítulo 9")}
      <p>Seorang “pengarang kedua” membeli kertas-kertas itu seharga “${M.PRICE.paper}” (yang menurutnya bernilai “${M.PRICE.worth}”), menemukan seorang ${term('morisco', "Moor yang dikristenkan")} untuk menerjemahkannya dengan bayaran “${M.PRICE.fee}”, dan mengetahui judulnya: <i>Historia de don Quijote de la Mancha, escrita por Cide Hamete Benengeli, historiador arábigo</i>. Sejak itu novel ini konon terjemahan kronik seorang sejarawan Arab, dan narator memperingatkan bahwa orang Arab “muy propios … ser mentirosos”.</p>
      <p>Hitunglah bingkai pada gambar: pembaca; pengarang kedua; penerjemah; Cide Hamete; dan baru kemudian ceritanya. Inilah ${term('metaficción', 'metafiction')}: fiksi yang menunjukkan bagaimana ia dibuat, dan dengan begitu mengingatkanmu bahwa ia dibuat. Setiap bingkai adalah ${term("narrador no fidedigno", "narator tak tepercaya")} yang mungkin, dan lelucon terhadap roman ksatria, yang mengaku sebagai naskah yang ditemukan, menjadi pertanyaan sungguhan tentang siapa yang bisa dipercaya untuk mengatakan kebenaran.</p>
      <p>Konteks budaya juga penting. Di Toledo pada 1605, kertas-kertas Arab yang dijual sebagai barang bekas dan seorang penerjemah morisco adalah hal sehari-hari; para morisco diusir dari Spanyol pada 1609–1614. Cervantes menjadikan pengarang buku besar Spanyol seorang Moor, pilihan yang masih diperdebatkan para kritikus (${term("las sociedades en contacto", "masyarakat yang saling bersentuhan")}).</p>`,
    cam: { target: [ST.marcos - 1.6, 1.4, 2.6], az: -18, el: 26, dist: 36 }, lit: 'marcos', look: {}, scene: 'marcos',
    fig: "Bingkai di dalam bingkai",
  },
  {
    kicker: "1.B", title: "Don Quijote II.74: Alonso Quijano el Bueno", sub: "si gila mati dalam keadaan waras",
    body: `
      <p class="lede">Bab terakhir bagian kedua (${M.QUIJOTE.part2}) membawa sang kesatria pulang untuk mati, dan mengembalikan namanya.</p>
      ${prose(["— Señores —dijo don Quijote—, vámonos poco a poco, pues ya en los nidos de antaño no hay pájaros hogaño: yo fui loco, y ya soy cuerdo; fui don Quijote de la Mancha, y soy agora, como he dicho, Alonso Quijano el Bueno."],
        "Cervantes, <i>Don Quijote</i>, segunda parte, capítulo 74")}
      <p>Setelah demam ia terbangun “libre y claro” dan mengutuk buku-buku ksatria; satu-satunya penyesalannya adalah “que este desengaño ha llegado tan tarde”. Teman-temannya mengira itu kegilaan baru. Sansón Carrasco, yang mengalahkannya untuk membawanya pulang, memohon agar ia menjadi gembala; Sancho memohon agar ia bangun dan melanjutkan petualangan. Ia membuat surat wasiat, mengaku dosa, dan meninggal “tan sosegadamente y tan cristiano”.</p>
      <p>Inilah ${term('desengaño', 'disillusion')} seluruh abad dalam satu tokoh, dan Cervantes menolak membuatnya sekadar bahagia. Kewarasan merenggut nyawa dan ceritanya, dan epitaf Sansón memuji kegilaannya: ia berhasil “morir cuerdo y vivir loco”. Akhir ini juga menjawab seorang saingan: pada 1614 seorang penulis yang menyebut dirinya Avellaneda menerbitkan bagian kedua palsu, sehingga sang pastor meminta notaris mengesahkan kematian itu, agar tak ada pengarang lain yang bisa “resucitar” don Quijote. Cide Hamete menggantung penanya: “Para mí sola nació don Quijote, y yo para él; él supo obrar y yo escribir”.</p>
      <p>Tema CED: ${term("la dualidad del ser", "dualitas keberadaan")} (don Quijote dan Alonso Quijano), ${term("la imagen pública y la imagen privada", "citra publik dan citra pribadi")}, dan ${term("el ser y la creación literaria", "keberadaan dan penciptaan sastra")}: sang tokoh ada karena ia ditulis, dan pengarangnya mengakuinya.</p>
      ${essay("Al recuperar su nombre, Alonso Quijano encarna el desengaño barroco, pero Cervantes deja abierta la pregunta de si es más feliz el cuerdo que muere o el loco que vivió.")}`,
    cam: { target: [ST.muerte + 0.6, 2.2, 0], az: -6, el: 14, dist: 34 }, lit: 'identidad', look: {}, scene: 'muerte',
    fig: "Don Quijote menjadi Alonso Quijano",
  },
  {
    kicker: "2.E", title: "El burlador de Sevilla", sub: "Don Juan, kehormatan, dan tamu patung batu",
    body: `
      <p class="lede">Tirso de Molina (biarawan Gabriel Téllez) memberi Eropa tokoh Don Juan. Lakon ini dicetak pada ${M.BURLADOR.printed}; kepengarangannya masih diperdebatkan, tetapi CED dan ujian menyebut Tirso.</p>
      ${poem(["Sevilla a voces me llama", "el burlador, y el mayor", "gusto que en mí puede haber", "es burlar una mujer", "y dejarla sin honor."], "Tirso de Molina, <i>El burlador de Sevilla y convidado de piedra</i>, jornada II (don Juan)")}
      <p>Ini adalah sebuah ${term('comedia', "lakon Zaman Keemasan")} dalam tiga ${term('jornadas', 'acts')}, dalam bait yang bentuknya berubah menurut adegan (${term('polimetría', "banyak matra")}: ${term('redondillas', "kuatrain delapan suku kata")}, ${term('romance', "matra balada")}). Ia dibuka ${term("in medias res", "di tengah aksi")}, di sebuah istana gelap di Napoli, tempat Don Juan baru saja menipu duquesa Isabela dengan menyamar sebagai tunangannya. Lalu datang Tisbea di pantai Tarragona, doña Ana de Ulloa di Sevilla (ia membunuh ayahnya, comendador don Gonzalo), dan Aminta pada malam pernikahannya di Dos Hermanas. Setiap ${term('burla', "tipu muslihat, rayuan dengan tipuan")} adalah janji pernikahan atau identitas yang dicuri.</p>
      <p>Setiap peringatan mendapat jawaban yang sama, ${term('estribillo', 'refrain')} lakon ini: “¿Tan largo me lo fiáis?”, “kamu memberiku kredit yang begitu panjang”, artinya kematian dan penghakiman masih jauh; ia bisa bertobat nanti. Pelayannya Catalinón, sang ${term('gracioso', "pelayan jenaka")}, memperingatkannya dalam ${term('apartes', 'asides')}. Akhirnya menjawab refrain itu. Don Juan mengolok-olok patung di makam don Gonzalo dan mengundangnya makan malam; patung itu datang, dan mengundangnya balik. Di kapel para penyanyi membalikkan refrain itu kepadanya (“no es justo que diga nadie / qué largo me lo fiáis / siendo tan breve el cobrarse”), patung itu menggenggam tangannya, ia terbakar, dan permohonannya akan seorang pengaku dosa ditolak: “Ésta es justicia de Dios, / quien tal hace, que tal pague”.</p>
      <p>Konteksnya adalah Spanyol Kontra-Reformasi: kehormatan, pangkat sosial, dan doktrin bahwa pertobatan tidak bisa ditunda selamanya. Tema CED adalah ${term("la construcción del género", 'gender')}, ${term("el machismo", 'machismo')}, dan ${term("el carpe diem y el memento mori", "petiklah hari ini dan ingatlah kematian")}; istilahnya meliputi ${term("falla trágica", "cacat tragis")}, ${term('acotaciones', "petunjuk panggung")}, ${term('monólogo', 'monologue')}, ${term('humor', 'humour')}, dan ${term('ironía', 'irony')}.</p>`,
    cam: { target: [ST.burlador, 2.2, 0.6], az: 0, el: 16, dist: 44 }, lit: 'donjuan', look: {}, scene: 'burlador',
    fig: "Empat burlas, lalu tamu patung batu",
  },
  {
    kicker: "5.B", title: "Dalam ujian: analisis satu teks", sub: "periode, konteks, perangkat, dan sebuah tesis yang menyatukannya",
    body: `
      <p class="lede">Pertanyaan 3 memberimu kutipan dari karya wajib dan ${M.EXAM.q3min} menit. Bobotnya ${M.EXAM.q3pct}% dari ujian: ${M.EXAM.q3pts} poin, separuh untuk isi dan separuh untuk bahasa, dan kamu menulisnya dalam bahasa Spanyol.</p>
      <p>Soalnya punya bentuk tetap: <i>analiza cómo el texto representa las características de</i> [sebuah periode, gerakan, atau genre] <i>y el contexto</i> [histórico, social o cultural] <i>de</i> [sebuah tempat dan waktu]. <i>En tu ensayo, incluye una discusión de los recursos literarios del texto que apoyan tu análisis.</i> Tiga hal, setiap kali: sebuah ciri, sebuah konteks, dan perangkat yang membawanya. Gambar mengumpulkan masing-masing dari teks soneta Quevedo dan menyatukannya di bawah satu tesis.</p>
      <p>Untuk teks Barok, cirinya adalah ${term('desengaño', 'disillusion')}, ${term("memento mori", "ingatlah bahwa kamu akan mati")}, kontras penampilan dan kenyataan, dan kecerdasan ${term('conceptismo', 'conceptism')} atau hiasan ${term('culteranismo', 'cultism')}. Konteksnya adalah abad ketujuh belas Spanyol: kekaisaran yang merosot, Kontra-Reformasi, kode kehormatan. Perangkatnya adalah yang bisa kamu kutip: ${term('enumeración', 'enumeration')}, ${term('metáfora', 'metaphor')}, ${term('hipérbaton', 'hyperbaton')}, ${term('antítesis', 'antithesis')}, ${term('gradación', 'climax')}.</p>
      <p>Skor isi tertinggi (5) meminta kamu <i>menjelaskan</i> bagaimana teks mewakili periode dan konteks sekaligus, dengan bukti yang dipilih baik dan sebuah tesis; skor 4 membahas keduanya tetapi satu lemah; skor 3 sebagian besar deskripsi. Ringkasan alur mendapat sedikit. Perangkat yang disebut tanpa dijelaskan mendapat hampir sama sedikitnya.</p>
      ${essay("En el Salmo XVII, Quevedo expresa el desengaño barroco de una España en decadencia: la enumeración de ruinas, de los muros de la patria a la espada del yo poético, convierte cada objeto en “recuerdo de la muerte”.")}`,
    cam: { target: [ST.ensayo - 2.6, 2.0, 0], az: 0, el: 12, dist: 52 }, lit: 'tesis', look: {}, scene: 'ensayo',
    fig: "Ciri, konteks, perangkat: sebuah tesis",
  },
];

const turnOf = (s, key, n) => Math.min(Math.floor(n), M.STATIONS.length);
export const PLATES = {
  spain: { text: "Spanyol di bawah Habsburg: istana di Madrid, pelabuhan Sevilla, kekaisaran di empat benua.", facts: () => [['court', "Madrid"], ["pelabuhan Hindia", "Sevilla"]] },
  nueva: { text: "Wakil Kerajaan Nueva España, diperintah dari Ciudad de México, tempat Sor Juana menulis.", facts: () => [['capital', "Ciudad de México"]] },
  flota: { text: "Armada Hindia: Sevilla ke Veracruz, perak pulang. Rutenya hanya sketsa.", facts: () => [['from', "Sevilla"], ['to', "Veracruz"]] },
  places: { text: "Tempat karya-karya unit ini ditulis dan berlatar.", facts: () => M.PLACES.map(p => [p.name, p.what]) },
  century: { text: "Karya-karya unit ini pada garis waktu abad itu.", facts: () => M.WORKS.map(w => [`${w.y}`, `${w.who}, ${w.what}`]) },
  garcilaso: { text: "Soneto XXIII karya Garcilaso, carpe diem Renaisans: biru menandai perintah, “coged … el dulce fruto”.", facts: () => [['rhyme', M.RHYME.garcilaso], ['ends', "siklus alam"]] },
  gongorasonnet: { text: "Soneto CLXVI karya Góngora, jawaban Barok: merah menandai “goza” dan baris terakhir.", facts: () => [['rhyme', M.RHYME.gongora], ['ends', "“en nada”"]] },
  rimas: { text: "Rima kuatrain, ABBA ABBA pada keduanya: rima consonante, setiap bunyi setelah tekanan diulang.", facts: () => [["Góngora A", "cabello · llano · … · bello"], ['meter', 'endecasílabo']] },
  endings: { text: "Perbedaan dalam satu gambar: salju Garcilaso akan mencair; keindahan Góngora tumbuh lalu menjadi ketiadaan.", facts: () => [["Garcilaso", "perubahan adalah kebiasaan alam"], ["Góngora", "tierra, humo, polvo, sombra, nada"]] },
  dama: { text: "Empat keindahan sang nona, masing-masing memenangkan pertandingannya dalam satu baris kuatrain.", facts: () => M.PAIRS.map(p => [p.her, `beats ${p.thing}`]) },
  tesoros: { text: "Empat harta yang ia kalahkan, metafora baku potret Petrarkis.", facts: () => [["baris 11", "“oro, lilio, clavel, cristal luciente”"]] },
  gradacion: { text: "Gradación pada baris terakhir: setiap kata kurang padat daripada yang sebelumnya.", facts: s => { const k = Math.min(Math.floor(M.gongoraU(M.U(s, 'gongora')).fall), M.NADA.length); return [['now', k ? `en ${M.NADA[k - 1]}` : "keindahannya, utuh"]]; } },
  endecasilabo: { text: "Baris terakhir dihitung: sebelas suku kata setelah vokal bergabung antarkata (sinalefa), bertekanan pada yang genap.", facts: () => [['syllables', `${M.LAST_SYL.length}`], ['stresses', M.LAST_STRESS.join(', ')]] },
  salmo: { text: "Soneta itu; merah menandai baris setiap perhentian saat sang penutur mencapainya.", facts: () => [['written', `${yr("Quevedo")}`], ['printed', `${M.QUEVEDO_PRINTED}`]] },
  muros: { text: "Tembok tanah air: “si un tiempo fuertes, ya desmoronados”. Para pembaca mendengar kemunduran Spanyol di dalamnya.", facts: () => [['station', "1 dari 4"]] },
  campo: { text: "Ladang: matahari meminum anak-anak sungai yang mencair, dan bayangan gunung mencuri cahaya.", facts: () => [['station', "2 dari 4"]] },
  casa: { text: "Rumah yang runtuh, dan tongkat yang melengkung bersama pemiliknya.", facts: () => [['station', "3 dari 4"]] },
  espada: { text: "Pedang itu, “vencida de la edad”: bahkan senjata sang prajurit pun menyerah.", facts: () => [['station', "4 dari 4"]] },
  speaker: { text: "Suara puisi yang berjalan ke dalam, dari bangsa menuju tubuhnya sendiri.", facts: s => [['reached', `${turnOf(s, 'quevedo', M.quevedoU(M.U(s, 'quevedo')).walk)} of ${M.STATIONS.length}`]] },
  muerte: { text: "Jumlah dari setiap perhentian: “recuerdo de la muerte”, memento mori.", facts: () => M.STATIONS.map(st => [st.where, st.sign]) },
  octosilabo: { text: "Larik 1 dihitung: tujuh bunyi (“que a” menyatu lewat sinalefa), ditambah satu karena berakhir pada suku kata bertekanan (verso agudo).", facts: () => [['count', '7 + 1 = 8'], ['stresses', M.LINE1_STRESS.join(', ')]] },
  balanza: { text: "Standar ganda sebagai timbangan: apa pun yang dilakukannya, timbangan itu condong melawannya, sampai pertanyaan-pertanyaan Sor Juana membalikkannya.", facts: () => [['refuses', "“es ingrata”"], ['accepts', "“es liviana”"]] },
  hombres: { text: "Para “hombres necios”, disapa dengan vosotros: penyebab dari apa yang mereka salahkan.", facts: () => [["kesalahan mereka", "“sois la ocasión”"]] },
  mujer: { text: "Perempuan yang mereka hakimi: “Opinión, ninguna gana”.", facts: () => [['retruécano', "“la que peca por la paga / o el que paga por pecar”"]] },
  estudio: { text: "Rumah sang hidalgo di sebuah desa tak bernama di La Mancha.", facts: () => [['ama', `past ${M.QUIJOTE.ama}`], ['sobrina', `under ${M.QUIJOTE.sobrina}`]] },
  libros: { text: "Buku-buku kesatria yang ia beli dengan menjual tanah pertanian; yang merah melambangkan Amadís dan Feliciano de Silva.", facts: () => [['effect', "“vino a perder el juicio”"]] },
  hidalgo: { text: "Alonso Quijano (atau Quijada, Quesada, Quejana), yang menamai ulang dirinya don Quijote de la Mancha.", facts: s => [['now', M.booksU(M.U(s, 'books')).mad > 0.5 ? "don Quijote" : "sang hidalgo, sedang membaca"]] },
  armas: { text: "Baju zirah kakek buyut, topeng pelindung dari kardus, sebatang tombak, dan kuda kurus yang ia namai Rocinante.", facts: () => M.RENAME.map(r => [r.to, `${r.days} hari untuk memberi nama`]) },
  llanura: { text: "Dataran tempat Don Quijote dan Sancho menemukan kincir angin.", facts: () => [['seen', M.MILLS.seen]] },
  molinosgigantes: { text: "Satu set kincir, dua cara membaca: raksasa bagi sang kesatria, kincir angin bagi sang pengawal.", facts: () => [["don Quijote", "“desaforados gigantes”"], ["Sancho", "“molinos de viento”"]] },
  caballero: { text: "Don Quijote menyerbu kincir pertama; sebuah bilah merusak tombaknya dan melemparkannya.", facts: s => [['now', M.molinosU(M.U(s, 'molinos')).fall > 0.5 ? "di tanah" : 'charging']] },
  sancho: { text: "Sancho Panza di atas keledainya: ia melihat apa yang ada di sana.", facts: () => [['says', "“no eran sino molinos de viento”"]] },
  marcos: { text: "Bingkai-bingkai di antara Anda dan cerita: pengarang kedua, penerjemah, Cide Hamete, lalu cerita itu sendiri.", facts: s => [['open', `${Math.min(Math.floor(M.marcosU(M.U(s, 'marcos')).open), M.FRAMES.length - 1)} of ${M.FRAMES.length - 1}`]] },
  lector: { text: "Sang pembaca, di luar semua bingkai, diminta menilai semuanya.", facts: () => [['prologue', "“desocupado lector”"]] },
  personajes: { text: "Don Quijote dan orang Vizcaya, pedang terangkat sejak akhir bab 8.", facts: () => [['resumed', "bab 9"]] },
  lecho: { text: "Ranjang kematian di II.74.", facts: () => [['died', "“muerto naturalmente”"]] },
  identidad: { text: "Sang kesatria memudar dan sang manusia kembali: “yo fui loco, y ya soy cuerdo”.", facts: s => [['now', M.muerteU(M.U(s, 'muerte')).fade > 0.5 ? "Alonso Quijano el Bueno" : "don Quijote"]] },
  dolientes: { text: "Sang keponakan, sang pengurus rumah, Sancho, sang pastor, Sansón Carrasco dan sang tukang cukur.", facts: () => [['epitaph', "“morir cuerdo y vivir loco”"]] },
  pluma: { text: "Cide Hamete menggantung penanya agar tak ada sejarawan palsu yang dapat mengambilnya.", facts: () => [['against', "Bagian kedua palsu karya Avellaneda (1614)"]] },
  escenario: { text: `Sebuah comedia dalam ${M.BURLADOR.acts} jornada, dicetak ${M.BURLADOR.printed}.`, facts: () => [['verse', 'polimetría']] },
  victimas: { text: "Keempat perempuan yang diperdaya Don Juan, sesuai urutan dalam lakon.", facts: () => M.BURLAS.map(b => [b.where, b.whom]) },
  donjuan: { text: "Don Juan Tenorio: penipuan sebagai kesenangan, pertobatan yang selalu ditunda.", facts: () => [['refrain', "“¡qué largo me lo fiáis!”"]] },
  convidado: { text: "Patung don Gonzalo de Ulloa, tamu batu yang membawa keadilan ilahi.", facts: () => [['verdict', "“quien tal hace, que tal pague”"]] },
  mesa: { text: "Santap malam di kapel, tempat refrein dinyanyikan melawannya.", facts: () => [['song', "“siendo tan breve el cobrarse”"]] },
  texto: { text: "Teks yang dianalisis esai; warna merah menandai larik yang dikutip sebagai bukti.", facts: () => [['lines', '2, 11, 14']] },
  rasgo: { text: "Ciri khas dari periode, aliran, atau genre.", facts: () => [['here', M.ESSAY[0].ex]] },
  contexto: { text: "Konteks sejarah, sosial, atau budaya yang disebut dalam soal.", facts: () => [['here', M.ESSAY[1].ex]] },
  recurso: { text: "Perangkat sastra yang membawa ciri khas dan konteks tersebut.", facts: () => [['here', M.ESSAY[2].ex]] },
  tesis: { text: "Tesis yang menyatukan ketiganya, seperti yang dituntut skor tertinggi.", facts: () => [['scored', `${M.EXAM.q3pts} poin: isi 5, bahasa 5`]] },
};
