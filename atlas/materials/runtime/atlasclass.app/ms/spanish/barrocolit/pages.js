// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and line comes from model.js. Every quotation is public domain, copied from the source
// named beside it: Don Quijote from Project Gutenberg's text (https://www.gutenberg.org/ebooks/2000), the poems and
// El burlador from es.wikisource.org (El_burlador_de_Sevilla/Acto_II and Acto_III).
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ms/js/speech.js';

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
    kicker: "Bab 3", title: "El siglo XVII", sub: "Baroque: kekecewaan, kecerdasan dan Don Quijote",
    body: `
      <p class="lede">Pada tahun 1600-an Sepanyol masih memerintah empayar terbesar di dunia, dan tahu cengkamannya semakin longgar. Penulisnya mengubah pengetahuan itu menjadi seni ${term('desengaño', "kekecewaan, saat mata terbuka")}: kecantikan reput, kemuliaan runtuh, dan dunia ialah set pentas yang menyembunyikan kematian.</p>
      <p>Rajah menunjukkan empayar tempat abad itu ditulis. Istana terletak di Madrid; Sevilla ialah pelabuhan Hindia, tempat armada belayar ke Veracruz dan pulang dengan perak; Ciudad de México ialah ibu negara New Spain, tempat Sor Juana Inés de la Cruz menulis di sebuah biara. Wang mengalir, begitu juga kekalahan: Armada pada ${M.DESENGANO_YEARS[0]}, pemberontakan Portugal dan Catalonia pada ${M.DESENGANO_YEARS[1]}, Rocroi pada ${M.DESENGANO_YEARS[2]}.</p>
      <p>Inilah ${term("Barroco", "Barok")}, dan ia mempunyai dua gaya. ${term("Culteranismo", 'cultism')}, milik Góngora, menimbun perkataan berasal Latin, ${term('hipérbaton', "susunan perkataan terbalik")} dan imej yang mempesonakan. ${term("Conceptismo", 'conceptism')}, milik Quevedo, memadatkan idea dalam permainan kata dan paradoks. Kedua-duanya mendorong bentuk Renaissance dalam Unit 2 (soneta, ${term("carpe diem", "rebutlah hari ini")}) ke tahap yang melampau, dan kedua-duanya berakhir dengan pengajaran yang sama.</p>
      <p>Lima karya wajib unit ini, mengikut urutan kemunculannya: Soneto CLXVI Góngora (${yr("Góngora")}); <i>Don Quijote</i> (bahagian satu ${M.QUIJOTE.part1}, bahagian dua ${M.QUIJOTE.part2}); Salmo XVII Quevedo (ditulis ${yr("Quevedo")}, dicetak ${M.QUEVEDO_PRINTED}); <i>El burlador de Sevilla</i> Tirso de Molina (dicetak ${yr("Tirso de Molina")}); redondillas Sor Juana “Hombres necios que acusáis” (dicetak ${yr('Sor Juana')}).</p>
      <p>Dalam peperiksaan ini ialah unit terbesar daripada lapan unit, dan yang paling kerap ditanya mengikut zaman. Dalam Penjelasan Teks (soalan 1) anda mesti menamakan pengarang dan zaman sesuatu petikan tanpa diberitahu: “el Barroco” atau “el Siglo de Oro” untuk karya-karya ini, dengan ${term('desengaño', 'disillusion')} dan permainan antara rupa dan hakikat sebagai bukti anda.</p>`,
    cam: { target: [ST.map, 0, -1.6], az: 0, el: 50, dist: 62 }, lit: 'spain', look: {}, scene: 'map',
    fig: "Sebuah empayar, dan abadnya",
  },
  {
    kicker: "2.C", title: "Dari Garcilaso kepada Góngora", sub: "carpe diem yang sama, setengah abad lebih gelap",
    body: `
      <p class="lede">Soneto CLXVI Góngora menulis semula Soneto XXIII Garcilaso daripada Unit 2. Rancangannya sama; pengakhirannya tidak. Membaca keduanya bersebelahan ialah cara paling pantas untuk melihat apa yang berubah dari Renaissance ke Baroque.</p>
      ${poem(sonnet(M.GARCILASO), "Garcilaso de la Vega, Soneto XXIII (sebelum 1536; dicetak 1543)")}
      ${poem(sonnet(M.GONGORA), `Luis de Góngora, Soneto CLXVI (${yr("Góngora")})`)}
      <p>Kedua-duanya ${term('sonetos', 'sonnets')}: empat belas ${term('endecasílabos', "baris sebelas suku kata")} dalam dua ${term('cuartetos', 'quatrains')} dan dua ${term('tercetos', 'tercets')}, kuatrin berima ABBA ABBA (${term("rima consonante", "rima penuh")}). Kedua-duanya menghabiskan kuatrin untuk kecantikan seorang wanita muda, dalam warna potret Renaissance: mawar dan lili, rambut emas, leher putih. Kedua-duanya berpusing pada baris 9 kepada satu perintah: “coged … el dulce fruto” Garcilaso, “goza” Góngora. Itulah ${term("carpe diem", "rebutlah hari ini")}.</p>
      <p>Sekarang pengakhirannya. Masa Garcilaso ialah satu musim: salji akan menutup “la hermosa cumbre”, mawar akan layu, tetapi “por no hacer mudanza en su costumbre”: perubahan ialah tabiat alam, dan musim bunga kembali. Masa Góngora berakhir di liang kubur. Wanita itu dan semua hartanya akan menjadi bukan sahaja rambut perak dan violet yang dipotong tetapi “en tierra, en humo, en polvo, en sombra, en nada”. Puisi Renaissance menggesa kenikmatan; puisi Baroque menggesanya sambil merenung tengkorak. Peralihan itu, daripada ${term("carpe diem", "rebutlah hari ini")} kepada ${term("memento mori", "ingatlah bahawa kamu akan mati")}, ialah ${term('desengaño', 'disillusion')} Baroque.</p>
      <p>Peperiksaan sering memasangkan puisi ini. CED menyenaraikan setiap satu sebagai karya perbandingan yang lain, bersama Salmo XVII Quevedo dan “En perseguirme, mundo, ¿qué interesas?” Sor Juana.</p>
      ${essay("Mientras que Garcilaso confía en el ciclo de la naturaleza, Góngora convierte el mismo carpe diem en un memento mori: la belleza no se marchita para renacer, sino que acaba “en nada”.")}`,
    cam: { target: [ST.sonnets, 2.6, 0], az: 0, el: 10, dist: 56 }, lit: 'gongorasonnet', look: {}, scene: 'sonnets',
    fig: "Dua soneta, dua pengakhiran",
  },
  {
    kicker: "1.C", title: "Gradación Góngora", sub: "empat pertandingan dimenangi, dan lima perkataan menjadi tiada",
    body: `
      <p class="lede">Góngora membina puisi itu sebagai satu set pertandingan yang dimenangi wanita itu, kemudian mengambil setiap hadiah dalam satu baris. Ikuti strukturnya dan anda memperoleh maknanya.</p>
      <p>${listen([['A', M.GONGORA.join(' ')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}</p>
      <p>Kuatrin ialah empat klausa ${term('mientras', 'while')} (satu ${term('anáfora', 'anaphora')}: perkataan yang sama membuka baris demi baris), masing-masing satu pertandingan. Rambutnya mengalahkan emas, yang “relumbra en vano”; dahinya mengalahkan lili; bibirnya menarik lebih banyak mata daripada anyelir; lehernya mengatasi kristal yang berkilau. Setiap perbandingan ialah ${term('metáfora', 'metaphor')} potret Petrarchan, dan setiap satu ialah ${term('hipérbole', 'hyperbole')}.</p>
      <p>Baris 9 mengumpulkan empat bahagian badannya dalam satu nafas, “goza cuello, cabello, labio, y frente”, dan baris 11 mengumpulkan empat hartanya, “oro, lilio, clavel, cristal luciente”. Penyenaraian itu ialah ${term('enumeración', 'enumeration')} tanpa “dan” di antara perkara (${term('asíndeton', 'asyndeton')}), dan ia memasangkan setiap bahagian badan dengan hartanya dalam urutan terbalik: ${term('correlación', 'correlation')} puisi itu melipat ke atas dirinya.</p>
      <p>Kemudian baris terakhir, ${term('gradación', 'climax')}: “en tierra, en humo, en polvo, en sombra, en nada”. Setiap perkataan kurang pejal daripada yang sebelumnya: tanah, asap, debu, bayang, tiada. Rajah mengiranya sebagai bait juga: sebelas suku kata apabila vokal merentas perkataan digabungkan (${term('sinalefa', 'synalepha')}: “tie-<b>rraen</b>”, “hu-<b>moen</b>”), dengan tekanan pada suku kata ${M.LAST_STRESS.join(', ')}, jadi baris itu berarak sekata menuruni ke perkataan terakhirnya.</p>
      <p>${term('hipérbaton', 'hyperbaton')} pada baris-baris pertama (“Mientras por competir con tu cabello / oro bruñido al sol relumbra en vano”, di mana subjek, “oro”, tiba selepas tujuan) ialah tanda tangan culteranisme. Namakannya dan nyatakan apa yang dilakukannya: ia melewatkan emas, jadi rambut menang sebelum emas muncul.</p>
      ${essay("La gradación final, “en tierra, en humo, en polvo, en sombra, en nada”, deshace en cinco palabras la belleza que los cuartetos habían construido verso a verso.")}`,
    cam: { target: [ST.gongora, 1.4, 0.4], az: 0, el: 22, dist: 48 }, lit: 'gradacion', look: {}, scene: 'gongora',
    fig: "Kecantikan mengatasi harta; kemudian tiada",
  },
  {
    kicker: "1.B", title: "Quevedo, Salmo XVII", sub: "tembok, ladang, rumah, pedang: setiap satu peringatan tentang kematian",
    body: `
      <p class="lede">Soneta Quevedo ialah perjalanan dari luar ke dalam, dari tembok negaranya ke tangannya sendiri, dan pada setiap langkah dia menemui perkara yang sama.</p>
      ${poem(sonnet(M.QUEVEDO), `Francisco de Quevedo, Salmo XVII, <i>Heráclito cristiano</i> (${yr("Quevedo")}; dicetak dalam <i>El Parnaso español</i>, ${M.QUEVEDO_PRINTED})`)}
      <p>Strukturnya ialah perjalanan melalui empat tempat, masing-masing dibuka oleh kata kerja gerakan atau penglihatan: “Miré los muros”, “Salime al campo”, “Entré en mi casa”, dan akhirnya pedangnya. Tembok tanah air, yang dahulu kukuh, “desmoronados” (runtuh). Di ladang matahari meminum anak sungai ais yang cair, dan kawanan haiwan mengeluh kerana bayang gunung telah mencuri cahaya siang. Dalam rumahnya semuanya “despojos” (runtuhan), dan tongkat jalannya “más corvo y menos fuerte”. Akhir sekali, pedangnya, “vencida de la edad”.</p>
      <p>Tema yang dinamakan oleh CED ialah ${term("el tiempo y el espacio", "masa dan ruang")}: ${term("memento mori", "ingatlah bahawa kamu akan mati")}. Tempat-tempat mengecil daripada negara kepada tubuh, dan ${term('enumeración', 'enumeration')} runtuhan menjadi hujah: jika tembok, tanah, rumah dan pedang semuanya menua, begitu juga lelaki itu. Tersit penutup mengubahnya menjadi hukum sejagat: “y no hallé cosa en que poner los ojos / que no fuese recuerdo de la muerte”.</p>
      <p>Pembaca telah lama mendengar kemerosotan Sepanyol dalam baris pertama: “la patria mía” ialah tempat kelahiran dan negaranya, dan temboknya runtuh “de la carrera de la edad cansados”. Bacaan berganda itu, diri dan empayar menua bersama, ialah konteks Baroque yang anda bawa ke dalam esei. ${term('hipérbaton', "susunan terbalik")} “de anciana habitación era despojos” dan ${term('metáfora', 'metaphor')} matahari yang “bebía / los arroyos” ialah alat yang disenaraikan oleh CED untuknya.</p>
      ${essay("Quevedo recorre el espacio de lo público a lo íntimo (los muros, el campo, la casa, la espada) para mostrar que el paso del tiempo no perdona ni a la patria ni al yo.")}`,
    cam: { target: [ST.quevedo - 3, 2.0, -0.6], az: 0, el: 18, dist: 60 }, lit: 'muerte', look: {}, scene: 'quevedo',
    fig: "Segala yang dilihatnya mengingatkannya kepada kematian",
  },
  {
    kicker: "1.D", title: "Sor Juana, “Hombres necios que acusáis”", sub: "redondillas menentang standard berganda",
    body: `
      <p class="lede">Sor Juana Inés de la Cruz, seorang biarawati tarekat San Jerónimo di Ciudad de México dan penyair terhebat New Spain, mengalihkan kecerdasan Baroque kepada lelaki yang menghakimi wanita.</p>
      ${poem([...M.SOR_OPEN, '', ...M.SOR_TAIL, '', ...M.SOR_PAGA], `Sor Juana Inés de la Cruz, “Hombres necios que acusáis”, <i>Inundación castálida</i> (${yr('Sor Juana')}); rangkap 1, 8 dan 14 daripada ${M.REDONDILLAS}`)}
      <p>Puisi ini ${M.REDONDILLAS} ${term('redondillas', "rangkap empat baris lapan suku kata berima abba")}. ${term('octosílabo', "baris lapan suku kata")} ialah ukuran puisi Sepanyol rakyat, dan rajah mengira baris pertama: “Hom-bres-ne-cios-quea-cu-sáis” ialah tujuh bunyi apabila “que a” bercantum, ditambah satu kerana baris itu berakhir pada suku kata bertekanan (${term("verso agudo", "baris yang berakhir dengan tekanan")}): lapan.</p>
      <p>${term("voz poética", "suara puitis")} bercakap terus kepada lelaki, dalam bentuk ${term('vosotros', "kamu semua")}, dan menuduh si penuduh: mereka ialah “la ocasión / de lo mismo que culpáis”. Setiap rangkap ialah perangkap kecil. Wanita yang menolak mereka “es ingrata”; yang menerima “es liviana”, jadi “Opinión, ninguna gana”. Penimbang dalam rajah sentiasa condong menentangnya, sehingga puisi itu memusingkan soalan itu.</p>
      <p>Alat yang disenaraikan oleh CED ialah ${term('paradoja', 'paradox')}, ${term('antítesis', 'antithesis')} dan terutamanya ${term('retruécano', "kiasmus, perkataan diulang dalam urutan terbalik")}: “la que peca por la paga / o el que paga por pecar”. Membalikkan perkataan membalikkan kesalahan. Temanya ialah ${term("la construcción del género", "pembinaan jantina")}, ${term("el machismo", 'machismo')} dan ${term("el sistema patriarcal", "sistem patriarki")}; CED memasangkan puisi ini dengan <i>El burlador de Sevilla</i> dan Julia de Burgos.</p>
      ${essay("Con retruécanos y antítesis, Sor Juana demuestra que la lógica de los “hombres necios” se contradice sola: condenan en la mujer lo que ellos mismos provocan.")}`,
    cam: { target: [ST.sorjuana - 2.4, 2.4, 0.6], az: 0, el: 14, dist: 46 }, lit: 'balanza', look: {}, scene: 'sorjuana',
    fig: "Penimbang yang sentiasa condong menentangnya",
  },
  {
    kicker: "2.C", title: "Don Quijote I.1–5: pembaca yang menjadi kesatria", sub: "parodi buku kesatriaan",
    body: `
      <p class="lede">Cervantes membuka novel moden pertama dengan seorang lelaki yang hancur kerana membaca. Jenakanya ditujukan kepada ${term("libros de caballerías", "buku kesatriaan")}, buku terlaris abad ke-1500-an, dan ia menjadi lebih besar daripada itu.</p>
      ${prose(["En un lugar de la Mancha, de cuyo nombre no quiero acordarme, no ha mucho tiempo que vivía un hidalgo de los de lanza en astillero, adarga antigua, rocín flaco y galgo corredor.",
        "En resolución, él se enfrascó tanto en su letura, que se le pasaban las noches leyendo de claro en claro, y los días de turbio en turbio; y así, del poco dormir y del mucho leer, se le secó el celebro, de manera que vino a perder el juicio."],
        `Miguel de Cervantes, <i>Don Quijote de la Mancha</i>, primera parte, capítulo 1 (${M.QUIJOTE.part1})`)}
      <p>${term('hidalgo', "bangsawan rendah")} itu miskin (hidangannya menghabiskan kebanyakan pendapatannya), berumur kira-kira ${M.QUIJOTE.age}, dan menganggur. Dia menjual tanah ladang untuk membeli buku, membaca sehingga otaknya kering, dan memutuskan untuk menjadi ${term("caballero andante", 'knight-errant')}. Dia menggilap baju besi moyangnya, membuat visor daripada kadbod, mengambil ${M.RENAME[0].days} hari untuk menamakan kudanya Rocinante dan ${M.RENAME[1].days} hari untuk menamakan dirinya “don Quijote de la Mancha”, dan memilih seorang gadis ladang, Aldonza Lorenzo, sebagai puan hatinya Dulcinea del Toboso.</p>
      <p>Bab 2–5 menghantarnya keluar. Sebuah rumah penginapan menjadi istana, pelacur menjadi puteri, dan tuan penginapan menabalkannya sebagai kesatria dalam upacara olok-olok (bab 3). Dia “menyelamatkan” budak lelaki Andrés, yang dipukul lebih teruk sebaik dia pergi (bab 4), dan dia sendiri dipukul oleh penghalau baghal seorang saudagar dan dibawa pulang di atas keldai jiran, sambil mendeklamasikan balada (bab 5).</p>
      <p>Istilah CED ialah ${term('parodia', 'parody')} dan ${term('sátira', 'satire')} (gaya kesatriaan ditiru untuk diejek: “La razón de la sinrazón que a mi razón se hace…”), ${term('intertextualidad', 'intertextuality')} (Amadís de Gaula, karya perbandingan, ada di mana-mana), dan ${term('antihéroe', 'anti-hero')}. Malah pencerita licin sejak baris pertama: dia tidak akan mengingati nama kampung itu, dan nama sebenar wira itu ialah Quijada, Quesada atau Quejana, “que en esto hay alguna diferencia en los autores”.</p>`,
    cam: { target: [ST.books + 0.4, 1.2, 0.4], az: -8, el: 18, dist: 30 }, lit: 'hidalgo', look: {}, scene: 'books',
    fig: "Buku masuk, kesatria keluar",
  },
  {
    kicker: "1.D", title: "Don Quijote I.8: kincir angin", sub: "satu dataran, dua cara melihat",
    body: `
      <p class="lede">Adegan paling terkenal dalam sastera Sepanyol ialah pertikaian tentang apa yang ada di situ.</p>
      ${prose(["— Mire vuestra merced —respondió Sancho— que aquellos que allí se parecen no son gigantes, sino molinos de viento, y lo que en ellos parecen brazos son las aspas, que, volteadas del viento, hacen andar la piedra del molino.",
        "— Bien parece —respondió don Quijote— que no estás cursado en esto de las aventuras: ellos son gigantes; y si tienes miedo, quítate de ahí, y ponte en oración en el espacio que yo voy a entrar con ellos en fiera y desigual batalla."],
        "Cervantes, <i>Don Quijote</i>, primera parte, capítulo 8")}
      <p>Don Quijote melihat ${M.MILLS.seen} “desaforados gigantes” dengan lengan “de casi dos leguas”; Sancho, pengiring barunya, melihat kincir angin. Dialog meletakkan dua ${term('perspectivas', "sudut pandangan")} bersebelahan, dan pencerita membiarkan pembaca melihat kedua-duanya: angin memutar kipas, lembing patah, kesatria itu bergolek “muy maltrecho por el campo”.</p>
      <p>Perhatikan apa yang berlaku selepas jatuh. Don Quijote tidak melepaskan penglihatannya; dia menjelaskan bukti itu. Ahli sihir Frestón, yang mencuri perpustakaannya, “ha vuelto estos gigantes en molinos por quitarme la gloria de su vencimiento”. Realiti terpaksa tunduk untuk sesuai dengan buku dalam kepalanya. Itulah tema besar novel itu, ${term("la construcción de la realidad", "pembinaan realiti")}, dan itulah sebabnya <i>Don Quijote</i> tergolong dalam Baroque: rupa dan hakikat, ${term('engaño', 'deception')} dan ${term('desengaño', 'disillusion')}.</p>
      <p>Sancho ialah ${term('contrapunto', 'counterpoint')}: praktikal, lapar, seorang petani yang bercakap dalam peribahasa. Sepanjang novel kedua-duanya bertukar tempat sedikit (“quijotización de Sancho” dan “sanchificación de don Quijote” menurut pengkritik), tetapi di sini kontrasnya jelas, dan komedi bergantung padanya.</p>
      ${essay("El episodio de los molinos opone dos perspectivas, la del caballero que impone sus libros a la realidad y la del escudero que la ve como es, y deja que el lector juzgue entre ellas.")}`,
    cam: { target: [ST.molinos + 1, 1.8, 0], az: -6, el: 16, dist: 64 }, lit: 'molinosgigantes', look: {}, scene: 'molinos',
    fig: "Kincir angin atau gergasi",
  },
  {
    kicker: "1.E", title: "Don Quijote I.9: Cide Hamete Benengeli", sub: "metafiksyen: siapa yang menceritakan kisah ini?",
    body: `
      <p class="lede">Bab 8 berakhir di tengah ayunan: don Quijote dan seorang pengiring Biscay, pedang diangkat, dan pencerita berhenti kerana sumbernya habis. Bab 9 menceritakan bagaimana selebihnya ditemui.</p>
      ${prose(["Estando yo un día en el Alcaná de Toledo, llegó un muchacho a vender unos cartapacios y papeles viejos a un sedero; y, como yo soy aficionado a leer, aunque sean los papeles rotos de las calles, llevado desta mi natural inclinación, tomé un cartapacio de los que el muchacho vendía, y vile con caracteres que conocí ser arábigos."],
        "Cervantes, <i>Don Quijote</i>, primera parte, capítulo 9")}
      <p>Seorang “pengarang kedua” membeli kertas-kertas itu dengan “${M.PRICE.paper}” (bernilai, dia mengaku, “${M.PRICE.worth}”), menemui seorang ${term('morisco', "Moor yang dikristiankan")} untuk menterjemahnya dengan “${M.PRICE.fee}”, dan mengetahui tajuknya: <i>Historia de don Quijote de la Mancha, escrita por Cide Hamete Benengeli, historiador arábigo</i>. Mulai sini novel itu kononnya terjemahan kronik seorang sejarawan Arab, dan pencerita memberi amaran bahawa orang Arab “muy propios … ser mentirosos”.</p>
      <p>Hitung bingkai dalam rajah: pembaca; pengarang kedua; penterjemah; Cide Hamete; dan barulah cerita. Inilah ${term('metaficción', 'metafiction')}: fiksyen yang menunjukkan kepada anda bagaimana ia dibuat, dan dengan itu mengingatkan anda bahawa ia dibuat. Setiap bingkai ialah kemungkinan ${term("narrador no fidedigno", "pencerita tidak boleh dipercayai")}, dan jenaka terhadap roman kesatriaan, yang mendakwa sebagai manuskrip yang ditemui, menjadi persoalan sebenar tentang siapa yang boleh dipercayai untuk menceritakan kebenaran.</p>
      <p>Konteks budaya juga penting. Di Toledo pada 1605, kertas Arab yang dijual sebagai besi buruk dan penterjemah morisco ialah perkara biasa; morisco diusir dari Sepanyol pada 1609–1614. Cervantes menjadikan pengarang buku besar Sepanyol seorang Moor, pilihan yang masih dipertikaikan oleh pengkritik (${term("las sociedades en contacto", "masyarakat yang bersentuhan")}).</p>`,
    cam: { target: [ST.marcos - 1.6, 1.4, 2.6], az: -18, el: 26, dist: 36 }, lit: 'marcos', look: {}, scene: 'marcos',
    fig: "Bingkai di dalam bingkai",
  },
  {
    kicker: "1.B", title: "Don Quijote II.74: Alonso Quijano el Bueno", sub: "orang gila mati dalam keadaan waras",
    body: `
      <p class="lede">Bab terakhir bahagian kedua (${M.QUIJOTE.part2}) membawa kesatria itu pulang untuk mati, dan memulangkan namanya.</p>
      ${prose(["— Señores —dijo don Quijote—, vámonos poco a poco, pues ya en los nidos de antaño no hay pájaros hogaño: yo fui loco, y ya soy cuerdo; fui don Quijote de la Mancha, y soy agora, como he dicho, Alonso Quijano el Bueno."],
        "Cervantes, <i>Don Quijote</i>, segunda parte, capítulo 74")}
      <p>Selepas demam dia bangun “libre y claro” dan mengutuk buku kesatriaan; satu-satunya kesalannya “que este desengaño ha llegado tan tarde”. Rakan-rakannya menyangka ia kegilaan baharu. Sansón Carrasco, yang mengalahkannya untuk membawanya pulang, merayu supaya dia menjadi gembala; Sancho merayu supaya dia bangun dan meneruskan pengembaraan. Dia membuat wasiat, mengaku dosa dan mati “tan sosegadamente y tan cristiano”.</p>
      <p>Inilah ${term('desengaño', 'disillusion')} seluruh abad dalam satu watak, dan Cervantes enggan menjadikannya sekadar gembira. Kewarasan menelan nyawa dan ceritanya, dan epitaf Sansón memuji kegilaan itu: dia berjaya “morir cuerdo y vivir loco”. Pengakhiran itu juga menjawab seorang saingan: pada 1614 seorang penulis yang menamakan dirinya Avellaneda telah menerbitkan bahagian kedua palsu, jadi paderi meminta notari mengesahkan kematian itu, supaya tiada pengarang lain boleh “resucitar” don Quijote. Cide Hamete menggantung penanya: “Para mí sola nació don Quijote, y yo para él; él supo obrar y yo escribir”.</p>
      <p>Tema CED: ${term("la dualidad del ser", "dualiti kewujudan")} (don Quijote dan Alonso Quijano), ${term("la imagen pública y la imagen privada", "imej awam dan imej peribadi")}, dan ${term("el ser y la creación literaria", "kewujudan dan penciptaan sastera")}: watak itu wujud kerana dia ditulis, dan pengarangnya menuntutnya.</p>
      ${essay("Al recuperar su nombre, Alonso Quijano encarna el desengaño barroco, pero Cervantes deja abierta la pregunta de si es más feliz el cuerdo que muere o el loco que vivió.")}`,
    cam: { target: [ST.muerte + 0.6, 2.2, 0], az: -6, el: 14, dist: 34 }, lit: 'identidad', look: {}, scene: 'muerte',
    fig: "Don Quijote menjadi Alonso Quijano",
  },
  {
    kicker: "2.E", title: "El burlador de Sevilla", sub: "Don Juan, maruah, dan tetamu batu",
    body: `
      <p class="lede">Tirso de Molina (sami Gabriel Téllez) memberi Eropah watak Don Juan. Drama itu dicetak pada ${M.BURLADOR.printed}; kepengarangannya masih diperdebatkan, tetapi CED dan peperiksaan menamakan Tirso.</p>
      ${poem(["Sevilla a voces me llama", "el burlador, y el mayor", "gusto que en mí puede haber", "es burlar una mujer", "y dejarla sin honor."], "Tirso de Molina, <i>El burlador de Sevilla y convidado de piedra</i>, jornada II (don Juan)")}
      <p>Ia ialah ${term('comedia', "drama Zaman Keemasan")} dalam tiga ${term('jornadas', 'acts')}, dalam bait yang berubah bentuk mengikut adegan (${term('polimetría', "pelbagai ukuran")}: ${term('redondillas', "kuatrin lapan suku kata")}, ${term('romance', "ukuran balada")}). Ia bermula ${term("in medias res", "di tengah tindakan")}, dalam istana gelap di Naples, tempat Don Juan baru menipu duquesa Isabela dengan menyamar sebagai tunangnya. Kemudian datang Tisbea di pantai Tarragona, doña Ana de Ulloa di Sevilla (dia membunuh ayahnya, comendador don Gonzalo), dan Aminta pada malam perkahwinannya di Dos Hermanas. Setiap ${term('burla', "helah, pemikatan dengan tipu daya")} ialah janji perkahwinan atau identiti yang dicuri.</p>
      <p>Setiap amaran mendapat jawapan yang sama, ${term('estribillo', 'refrain')} drama itu: “¿Tan largo me lo fiáis?”, “anda beri saya kredit yang begitu panjang”, bermaksud kematian dan penghakiman jauh; dia boleh bertaubat kemudian. Hambanya Catalinón, ${term('gracioso', "hamba pelawak")}, memberi amaran kepadanya dalam ${term('apartes', 'asides')}. Pengakhiran menjawab korus itu. Don Juan mengejek patung di makam don Gonzalo dan menjemputnya makan malam; ia datang, dan menjemputnya kembali. Di kapel para penyanyi memutarkan korus itu menentangnya (“no es justo que diga nadie / qué largo me lo fiáis / siendo tan breve el cobrarse”), patung itu memegang tangannya, dia terbakar, dan rayuannya untuk seorang paderi pengakuan ditolak: “Ésta es justicia de Dios, / quien tal hace, que tal pague”.</p>
      <p>Konteksnya ialah Sepanyol Kontra-Reformasi: maruah, kedudukan sosial, dan doktrin bahawa taubat tidak boleh ditangguhkan selama-lamanya. Tema CED ialah ${term("la construcción del género", 'gender')}, ${term("el machismo", 'machismo')} dan ${term("el carpe diem y el memento mori", "rebutlah hari ini dan ingat kematian")}; istilahnya termasuk ${term("falla trágica", "kecacatan tragis")}, ${term('acotaciones', "arahan pentas")}, ${term('monólogo', 'monologue')}, ${term('humor', 'humour')} dan ${term('ironía', 'irony')}.</p>`,
    cam: { target: [ST.burlador, 2.2, 0.6], az: 0, el: 16, dist: 44 }, lit: 'donjuan', look: {}, scene: 'burlador',
    fig: "Empat burla, kemudian tetamu batu",
  },
  {
    kicker: "5.B", title: "Dalam peperiksaan: analisis satu teks", sub: "zaman, konteks, alat, dan tesis yang menyatukannya",
    body: `
      <p class="lede">Soalan 3 memberi anda petikan daripada karya wajib dan ${M.EXAM.q3min} minit. Ia bernilai ${M.EXAM.q3pct}% daripada peperiksaan: ${M.EXAM.q3pts} markah, separuh untuk kandungan dan separuh untuk bahasa, dan anda menulisnya dalam bahasa Sepanyol.</p>
      <p>Gesaan mempunyai bentuk tetap: <i>analiza cómo el texto representa las características de</i> [satu zaman, gerakan atau genre] <i>y el contexto</i> [histórico, social o cultural] <i>de</i> [satu tempat dan masa]. <i>En tu ensayo, incluye una discusión de los recursos literarios del texto que apoyan tu análisis.</i> Tiga perkara, setiap kali: satu ciri, satu konteks, dan alat yang membawanya. Rajah mengumpulkan setiap satu daripada teks soneta Quevedo dan menyatukannya di bawah satu tesis.</p>
      <p>Untuk teks Baroque, cirinya ialah ${term('desengaño', 'disillusion')}, ${term("memento mori", "ingatlah bahawa kamu akan mati")}, kontras antara rupa dan hakikat, dan kecerdasan ${term('conceptismo', 'conceptism')} atau hiasan ${term('culteranismo', 'cultism')}. Konteksnya ialah abad ketujuh belas Sepanyol: empayar yang merosot, Kontra-Reformasi, kod maruah. Alatnya ialah yang boleh anda petik: ${term('enumeración', 'enumeration')}, ${term('metáfora', 'metaphor')}, ${term('hipérbaton', 'hyperbaton')}, ${term('antítesis', 'antithesis')}, ${term('gradación', 'climax')}.</p>
      <p>Skor kandungan tertinggi (5) meminta anda <i>menerangkan</i> bagaimana teks mewakili kedua-dua zaman dan konteks, dengan bukti yang dipilih baik dan satu tesis; skor 4 membincangkan kedua-duanya tetapi satu lemah; skor 3 kebanyakannya perihalan. Ringkasan plot mendapat sedikit markah. Alat yang dinamakan tetapi tidak diterangkan mendapat tidak banyak lebih.</p>
      ${essay("En el Salmo XVII, Quevedo expresa el desengaño barroco de una España en decadencia: la enumeración de ruinas, de los muros de la patria a la espada del yo poético, convierte cada objeto en “recuerdo de la muerte”.")}`,
    cam: { target: [ST.ensayo - 2.6, 2.0, 0], az: 0, el: 12, dist: 52 }, lit: 'tesis', look: {}, scene: 'ensayo',
    fig: "Ciri, konteks, alat: satu tesis",
  },
];

const turnOf = (s, key, n) => Math.min(Math.floor(n), M.STATIONS.length);
export const PLATES = {
  spain: { text: "Sepanyol di bawah Habsburg: istana di Madrid, pelabuhan Sevilla, empayar di empat benua.", facts: () => [['court', "Madrid"], ["pelabuhan Hindia", "Sevilla"]] },
  nueva: { text: "Naib-kerajaan New Spain, diperintah dari Ciudad de México, tempat Sor Juana menulis.", facts: () => [['capital', "Ciudad de México"]] },
  flota: { text: "Armada Hindia: Sevilla ke Veracruz, perak pulang. Laluan itu hanya lakaran.", facts: () => [['from', "Sevilla"], ['to', "Veracruz"]] },
  places: { text: "Tempat karya unit ini ditulis dan berlatarkan.", facts: () => M.PLACES.map(p => [p.name, p.what]) },
  century: { text: "Karya unit ini pada garis masa abad itu.", facts: () => M.WORKS.map(w => [`${w.y}`, `${w.who}, ${w.what}`]) },
  garcilaso: { text: "Soneto XXIII Garcilaso, carpe diem Renaissance: biru menandakan perintah, “coged … el dulce fruto”.", facts: () => [['rhyme', M.RHYME.garcilaso], ['ends', "kitaran alam"]] },
  gongorasonnet: { text: "Soneto CLXVI Góngora, jawapan Baroque: merah menandakan “goza” dan baris terakhir.", facts: () => [['rhyme', M.RHYME.gongora], ['ends', "“en nada”"]] },
  rimas: { text: "Rima kuatrin, ABBA ABBA dalam kedua-duanya: rima consonante, setiap bunyi selepas tekanan diulang.", facts: () => [["Góngora A", "cabello · llano · … · bello"], ['meter', 'endecasílabo']] },
  endings: { text: "Perbezaan dalam satu gambar: salji Garcilaso akan cair; kecantikan Góngora bertambah dan kemudian menjadi tiada.", facts: () => [["Garcilaso", "perubahan ialah adat alam"], ["Góngora", "tierra, humo, polvo, sombra, nada"]] },
  dama: { text: "Empat kecantikan wanita itu, masing-masing memenangi pertandingannya dalam satu baris kuatrin.", facts: () => M.PAIRS.map(p => [p.her, `beats ${p.thing}`]) },
  tesoros: { text: "Empat harta yang diatasinya, metafora lazim potret Petrarchan.", facts: () => [["baris 11", "“oro, lilio, clavel, cristal luciente”"]] },
  gradacion: { text: "Gradación baris terakhir: setiap perkataan kurang pejal daripada yang sebelumnya.", facts: s => { const k = Math.min(Math.floor(M.gongoraU(M.U(s, 'gongora')).fall), M.NADA.length); return [['now', k ? `en ${M.NADA[k - 1]}` : "kecantikannya, utuh"]]; } },
  endecasilabo: { text: "Baris terakhir dikira: sebelas suku kata apabila vokal bercantum merentas perkataan (sinalefa), bertekanan pada yang genap.", facts: () => [['syllables', `${M.LAST_SYL.length}`], ['stresses', M.LAST_STRESS.join(', ')]] },
  salmo: { text: "Soneta; merah menandakan baris setiap perhentian apabila penutur sampai kepadanya.", facts: () => [['written', `${yr("Quevedo")}`], ['printed', `${M.QUEVEDO_PRINTED}`]] },
  muros: { text: "Tembok tanah air: “si un tiempo fuertes, ya desmoronados”. Pembaca mendengar kemerosotan Sepanyol di dalamnya.", facts: () => [['station', "1 daripada 4"]] },
  campo: { text: "Ladang: matahari meminum anak sungai yang mencair, dan bayang gunung mencuri cahaya.", facts: () => [['station', "2 daripada 4"]] },
  casa: { text: "Rumah yang runtuh, dan tongkat yang membengkok bersama pemiliknya.", facts: () => [['station', "3 daripada 4"]] },
  espada: { text: "Pedang itu, “vencida de la edad”: malah senjata seorang askar pun tunduk kepada usia.", facts: () => [['station', "4 daripada 4"]] },
  speaker: { text: "Suara puisi itu berjalan ke dalam, dari tanah air ke tubuhnya sendiri.", facts: s => [['reached', `${turnOf(s, 'quevedo', M.quevedoU(M.U(s, 'quevedo')).walk)} of ${M.STATIONS.length}`]] },
  muerte: { text: "Jumlah semua perhentian: “recuerdo de la muerte”, memento mori.", facts: () => M.STATIONS.map(st => [st.where, st.sign]) },
  octosilabo: { text: "Baris 1 dikira: tujuh bunyi (“que a” bercantum melalui sinalefa), ditambah satu kerana berakhir pada suku kata bertekanan (verso agudo).", facts: () => [['count', '7 + 1 = 8'], ['stresses', M.LINE1_STRESS.join(', ')]] },
  balanza: { text: "Standard berganda sebagai neraca: apa pun yang dilakukannya, neraca itu condong menentangnya, sehingga soalan-soalan Sor Juana mengubahnya.", facts: () => [['refuses', "“es ingrata”"], ['accepts', "“es liviana”"]] },
  hombres: { text: "Para “hombres necios”, disapa dengan vosotros: punca perkara yang mereka salahkan.", facts: () => [["kesalahan mereka", "“sois la ocasión”"]] },
  mujer: { text: "Wanita yang mereka hakimi: “Opinión, ninguna gana”.", facts: () => [['retruécano', "“la que peca por la paga / o el que paga por pecar”"]] },
  estudio: { text: "Rumah hidalgo itu di sebuah kampung tanpa nama di La Mancha.", facts: () => [['ama', `past ${M.QUIJOTE.ama}`], ['sobrina', `under ${M.QUIJOTE.sobrina}`]] },
  libros: { text: "Buku-buku kesatria yang dibelinya dengan menjual tanah pertanian; yang merah mewakili Amadís dan Feliciano de Silva.", facts: () => [['effect', "“vino a perder el juicio”"]] },
  hidalgo: { text: "Alonso Quijano (atau Quijada, Quesada, Quejana), yang menamakan dirinya semula don Quijote de la Mancha.", facts: s => [['now', M.booksU(M.U(s, 'books')).mad > 0.5 ? "don Quijote" : "hidalgo itu, sedang membaca"]] },
  armas: { text: "Baju besi moyangnya, topi besi berpelindung muka daripada kadbod, sebatang lembing dan kuda tua yang dinamakannya Rocinante.", facts: () => M.RENAME.map(r => [r.to, `${r.days} hari untuk memberi nama`]) },
  llanura: { text: "Dataran tempat Don Quijote dan Sancho menemui kincir angin.", facts: () => [['seen', M.MILLS.seen]] },
  molinosgigantes: { text: "Satu set kincir, dua pembacaan: gergasi bagi sang kesatria, kincir angin bagi pengiringnya.", facts: () => [["don Quijote", "“desaforados gigantes”"], ["Sancho", "“molinos de viento”"]] },
  caballero: { text: "Don Quijote menyerbu kincir pertama; sebilah kipasnya mematahkan lembingnya dan melontarkannya.", facts: s => [['now', M.molinosU(M.U(s, 'molinos')).fall > 0.5 ? "di atas tanah" : 'charging']] },
  sancho: { text: "Sancho Panza di atas keledainya: dia melihat apa yang ada di situ.", facts: () => [['says', "“no eran sino molinos de viento”"]] },
  marcos: { text: "Bingkai antara anda dan cerita: pengarang kedua, penterjemah, Cide Hamete, kemudian cerita itu sendiri.", facts: s => [['open', `${Math.min(Math.floor(M.marcosU(M.U(s, 'marcos')).open), M.FRAMES.length - 1)} of ${M.FRAMES.length - 1}`]] },
  lector: { text: "Pembaca, di luar setiap bingkai, diminta menilai semuanya.", facts: () => [['prologue', "“desocupado lector”"]] },
  personajes: { text: "Don Quijote dan orang Biscay, pedang terangkat sejak akhir bab 8.", facts: () => [['resumed', "bab 9"]] },
  lecho: { text: "Katil ajal dalam II.74.", facts: () => [['died', "“muerto naturalmente”"]] },
  identidad: { text: "Sang kesatria pudar dan lelaki itu kembali: “yo fui loco, y ya soy cuerdo”.", facts: s => [['now', M.muerteU(M.U(s, 'muerte')).fade > 0.5 ? "Alonso Quijano el Bueno" : "don Quijote"]] },
  dolientes: { text: "Anak saudara perempuan, pengurus rumah, Sancho, paderi, Sansón Carrasco dan tukang gunting rambut.", facts: () => [['epitaph', "“morir cuerdo y vivir loco”"]] },
  pluma: { text: "Cide Hamete menggantung penanya supaya tiada ahli sejarah palsu dapat mengambilnya.", facts: () => [['against', "Bahagian kedua palsu oleh Avellaneda (1614)"]] },
  escenario: { text: `Sebuah comedia dalam ${M.BURLADOR.acts} jornada, dicetak ${M.BURLADOR.printed}.`, facts: () => [['verse', 'polimetría']] },
  victimas: { text: "Empat wanita yang diperdaya Don Juan, mengikut urutan drama itu.", facts: () => M.BURLAS.map(b => [b.where, b.whom]) },
  donjuan: { text: "Don Juan Tenorio: penipuan sebagai keseronokan, penyesalan sentiasa ditangguhkan.", facts: () => [['refrain', "“¡qué largo me lo fiáis!”"]] },
  convidado: { text: "Patung don Gonzalo de Ulloa, tetamu batu yang membawa keadilan ilahi.", facts: () => [['verdict', "“quien tal hace, que tal pague”"]] },
  mesa: { text: "Jamuan di kapel, tempat ulang suara dinyanyikan menentangnya.", facts: () => [['song', "“siendo tan breve el cobrarse”"]] },
  texto: { text: "Teks yang dianalisis oleh esei; warna merah menandakan baris yang dipetik sebagai bukti.", facts: () => [['lines', '2, 11, 14']] },
  rasgo: { text: "Ciri zaman, aliran atau genre itu.", facts: () => [['here', M.ESSAY[0].ex]] },
  contexto: { text: "Konteks sejarah, sosial atau budaya yang dinamakan oleh soalan.", facts: () => [['here', M.ESSAY[1].ex]] },
  recurso: { text: "Peranti sastera yang membawa ciri dan konteks itu.", facts: () => [['here', M.ESSAY[2].ex]] },
  tesis: { text: "Tesis yang menyatukan ketiga-tiganya, seperti yang dituntut oleh skor tertinggi.", facts: () => [['scored', `${M.EXAM.q3pts} markah: kandungan 5, bahasa 5`]] },
};
