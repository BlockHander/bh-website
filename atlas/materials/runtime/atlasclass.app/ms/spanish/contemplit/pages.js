// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. All of this unit's required works are under copyright, so they are described in
// Atlas's own words, with at most one quoted line each: Ulibarrí's first line (checked against the College Board's copy,
// secure-media.collegeboard.org/apc/micaballomago_8393.pdf) and Montero's red light (as the 2024 AP scoring guidelines
// quote it, ap24-sg-spanish-literature.pdf, Q4). Explanations in English; quotations and terms in Spanish.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ms/js/speech.js';

const essay = t => `<p lang="es" style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const quote = (t, src) => `<blockquote lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p>${t}</p></blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const es = t => `<i lang="es">${t}</i>`;
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));

export const PAGES = [
  {
    kicker: "Bab 8", title: "Escritores contemporáneos de Estados Unidos y España", sub: "sempadan, bumi dan kesesakan lalu lintas",
    body: `
      <p class="lede">Unit terakhir kursus ini paling hampir dengan masa kini. Empat bacaan wajibnya ditulis antara ${W.caballo.y} dan ${W.montero.y}, tiga daripadanya oleh penulis Hispanik Amerika Syarikat dan satu oleh seorang wartawan di Madrid.</p>
      <p>Peta menunjukkan dari mana mereka datang. Dalam warna merah, New Mexico dan Texas: Sabine R. Ulibarrí dilahirkan di Tierra Amarilla, di pergunungan utara New Mexico, pada ${M.LIVES.ulibarri[0]}; Tomás Rivera di Crystal City, Texas, pada ${M.LIVES.rivera[0]}. Garis merah ialah ${es("aliran migran")}: jalan tahunan yang diikuti pekerja ladang Mexican American dari Texas Selatan ke utara menuju ladang Iowa, Minnesota dan Michigan, jalan zaman kanak-kanak Rivera sendiri. Dalam warna biru, Sepanyol, tempat Rosa Montero, dilahirkan di Madrid pada ${M.LIVES.montero}, menulis untuk sebuah negara yang meninggalkan empat puluh tahun kediktatoran.</p>
      <p>Bacaan wajibnya ialah cerita “Mi caballo mago” oleh Ulibarrí, daripada ${es(W.caballo.book)} (${W.caballo.y}); dua bab daripada ${es(W.tierra.book)} (${W.tierra.y}) oleh Rivera: cerita tajuk dan “La noche buena”; dan “Como la vida misma” (${W.montero.y}) oleh Montero. CED memperuntukkan unit ini kira-kira ${M.PERIODS[0]}–${M.PERIODS[1]} waktu kelas, yang paling sedikit antara semua unit kecuali yang pertama.</p>
      <p>Keempat-empat karya masih dilindungi hak cipta, jadi bab ini memerihalkannya dengan kata-katanya sendiri dan memetik paling banyak satu baris daripada setiap satu. Peperiksaan akan memberi anda petikan; tugas anda ialah mengenali setiap karya dengan cukup baik untuk menamakan pengarang dan zamannya, menerangkan temanya dan menganalisis perantinya, dalam bahasa Sepanyol.</p>`,
    cam: { target: [ST.map, 0, 0.5], az: 0, el: 64, dist: 80 }, lit: 'stream', look: {}, scene: 'map',
    fig: "Barat Daya, jalan ke utara, dan Madrid",
  },
  {
    kicker: "1.C", title: "Mi caballo mago", sub: "Sabine R. Ulibarrí: sebuah legenda, satu kejaran dan melepaskan",
    body: `
      <p class="lede">“Mi caballo mago” diceritakan oleh seorang lelaki yang mengenang tahun dia berumur ${M.CAB.boyAge} tahun, di kawasan ladang ternakan utara New Mexico. Ia bermula dengan kuda itu sendiri:</p>
      ${quote("Era blanco. Blanco como el olvido.", `Sabine R. Ulibarrí, “Mi caballo mago”, <i>Tierra Amarilla</i> (${W.caballo.y})`)}
      <p>${es('símil')} (perumpamaan) “blanco como el olvido” menjadikan kuda itu lebih sebagai idea daripada haiwan, putih seperti sesuatu yang hilang daripada ingatan. Para koboi bercakap tentangnya di sekeliling api unggun mereka sebagai legenda yang tidak dapat dipegang oleh tali. Budak lelaki itu berkongsi kegilaan mereka. Pada suatu petang musim panas dia melihat kuda itu di atas bukit, tidak bergerak seperti patung, dan kemudian ia hilang. Pada musim sejuk, bersendirian dan dalam salji tebal, dia mengikutinya sepanjang hari, kedua-dua kuda membuat parit putih yang panjang merentasi dataran, sehingga kuda jantan yang letih itu membiarkan dirinya dijerat. Dia membawanya pulang dengan kemenangan, dan bapanya menjabat tangannya.</p>
      <p>Pada waktu subuh kandang itu kosong. Kuda itu telah memecah keluar melalui pagar dawai berduri; ada bulu putih dan darah pada dawai. Budak itu menangis, dan terkejut mendapati dia menangis kerana gembira: kuda itu bebas, dan akan kekal sebagai ideal seperti dahulu. Bapanya menjumpainya di situ dan meletakkan lengan di bahunya. Rajah memainkan seluruh cerita dalam satu gelung: penglihatan musim panas, parit merah kejaran musim sejuk, penangkapan, pagar, bapa.</p>
      <p>Istilah CED untuk cerita ini ialah ${es('descripción')}, ${es('ambiente')} dan ${es('atmósfera')}, ${es('hipérbole')}, ${es('epíteto')}, ${es('asíndeton')} dan ${es('enumeración')}, ${es('cromatismo')} (warna putih kuda dan salji berbanding merah darah), ${es('metáfora')} dan ${es('símil')}. Gayanya ditulis dalam ayat pendek tanpa kata kerja, senarai imej, kala kini yang memecah masuk ke dalam ingatan pada kemuncaknya. Temanya: ${es("la trayectoria y la transformación")} (seorang budak yang menjadi lelaki, yang belajar melepaskan), ${es("la naturaleza y el ambiente")}, ${es("el amor y el desprecio")}, ${es("la construcción de la realidad")} (legenda dan fakta).</p>
      ${essay("En “Mi caballo mago”, Ulibarrí convierte la caza de un caballo en un rito de paso: el muchacho se hace hombre no cuando captura al Mago, sino cuando acepta, llorando de alegría, que el ideal debe quedar libre.")}`,
    cam: { target: [ST.caballo - 1.5, 1.4, 0], az: -8, el: 24, dist: 62 }, lit: 'mago', look: {}, scene: 'caballo',
    fig: "Kuda putih: penglihatan, kejaran, penangkapan, kebebasan",
  },
  {
    kicker: "2.E", title: "…y no se lo tragó la tierra", sub: "Tomás Rivera: kutukan, dan tanah yang bertahan",
    body: `
      <p class="lede">Tomás Rivera’s ${es(W.tierra.book)} won the Premio Quinto Sol in 1970 and was published in ${W.tierra.y}. It is not a novel in the usual sense: it is a set of short stories and brief vignettes, framed by a boy trying to recover a “lost year” of memories, that together give the voice of a whole community of Mexican American migrant farm workers in the 1940s and 1950s.</p>
      <p>The title story is its center. The boy’s family is working in the fields in the heat. His father falls ill from the sun and has to be laid in the shade and carried home; then his younger brother is struck down too. The boy, furious at a world that lets this happen to people who only work, asks why it is always them, and does what he has been taught never to do: he curses God. He has heard all his life that whoever curses God will be swallowed by the earth. He waits for the ground to open. It does not. He even kicks it. The next morning his father and brother are better, and he goes back to work feeling something new: that he can stand on the earth without fear, and question what he was told to accept.</p>
      <p>The figure follows the day: the sun crossing, the father and the brother falling in the rows, the boy’s curse thrown at the sky (the red arrow), the red ring where he fears the earth will open, the ground that holds.</p>
      <p>CED terms: ${es("la tradición oral")}, ${es('ambiente')}, ${es('hipérbole')}, ${es('verosimilitud')}, ${es('regionalismo')}, ${es('perspectiva')}. Themes: ${es("el tiempo y el espacio")}, ${es("la naturaleza y el ambiente")}, ${es("las relaciones familiares")}, ${es("la espiritualidad y la religión")}, ${es("la tradición y la ruptura")}. The title echoes the old belief (it goes back to the Book of Numbers, where the earth opens and swallows the rebels); the story turns it into an awakening. The exam asks you to relate a text to its context: here, the exploitation of migrant workers that the Chicano movement of the 1960s and 1970s was protesting.</p>
      ${essay("Cuando la tierra no se lo traga, el niño de Rivera descubre que la resignación no es una ley de la naturaleza: el cuento convierte la blasfemia en el primer paso de una conciencia nueva.")}`,
    cam: { target: [ST.tierra, 2.4, 0], az: -6, el: 24, dist: 50 }, lit: 'boy', look: {}, scene: 'tierra',
    fig: "Ladang, kepanasan, kutukan",
  },
  {
    kicker: "1.D", title: "La noche buena", sub: "Tomás Rivera: seorang ibu bersendirian di bandar",
    body: `
      <p class="lede">“La noche buena” is another chapter of the same book, told in the third person. It follows doña María, a migrant worker’s wife and mother, on Christmas Eve.</p>
      <p>This year she decides to buy her children Christmas presents herself. That means going downtown alone, something she almost never does: she speaks little English, she is afraid of getting lost, and the crowds and the noise frighten her. She sets out; the figure walks her (in red) from home along the street, the Christmas crowd thickening around her, to a crowded store. Overwhelmed, she walks out with toys she has not paid for. She is stopped and accused of stealing, and her husband has to come and explain her situation before she is let go. She comes home without the gifts.</p>
      <p>Rivera tells it without self-pity, and without blaming her. The point of view (the exam asks about perspective, attitude and tone) stays close to doña María’s fear: the city is shown as she feels it, a press of people and sound she cannot read. The CED’s terms here are ${es("la tradición oral")}, ${es('ambiente')} and ${es('atmósfera')}, ${es('hipérbole')}, ${es('regionalismo')}, ${es('perspectiva')} and ${es('sátira')}; its themes ${es("las sociedades en contacto")}, ${es("las divisiones socioeconómicas")}, ${es("la asimilación y la marginación")}, ${es("la tradición y la ruptura")} and ${es("las relaciones familiares")}.</p>
      <p>The CED pairs it with Carmen Lomas Garza’s painting “Tamalada” and with Lorca’s ${es("La casa de Bernarda Alba")}: two other pictures of women whose lives are bounded by the house. That kind of pairing is what the text-and-art and text-comparison questions ask for.</p>
      ${essay("En “La noche buena”, Rivera mide la distancia entre la familia migrante y la ciudad: el centro, lleno de luces y de regalos, se vuelve para doña María un espacio hostil que la margina por su lengua y por su pobreza.")}`,
    cam: { target: [ST.nochebuena, 1.4, 0], az: -4, el: 24, dist: 52 }, lit: 'maria', look: {}, scene: 'nochebuena',
    fig: "Rumah, orang ramai, kedai, rumah semula",
  },
  {
    kicker: "1.E", title: "Como la vida misma", sub: "Rosa Montero: satu pagi dalam kesesakan lalu lintas di bandar",
    body: `
      <p class="lede">Rosa Montero menulis “Como la vida misma” sebagai ruangan akhbar (${W.montero.y}). Ia ialah beberapa minit dalam kesesakan lalu lintas di bandar, dilihat dari dalam kepala seorang pemandu.</p>
      <p>Ruangan itu bercakap kepada pemandunya sebagai ${es('tú')}: orang kedua meletakkan pembaca di belakang stereng. Masa diberikan hingga ke minit, lapan empat puluh lima, kemudian sembilan kurang tiga belas, sepuluh minit, lima minit, sementara kereta hanya bergerak beberapa sentimeter. Lampu bertukar merah berulang kali:</p>
      ${quote("¡Rojjjjo! ¡Rojo de nuevo!", `Rosa Montero, “Como la vida misma” (${W.montero.y}), seperti yang dipetik dalam garis panduan pemarkahan AP Spanish Literature 2024`)}
      <p>Huruf yang dipanjangkan ialah ${es('onomatopeya')} yang menjadi rungutan. Istilah CED untuk ruangan itu ialah ${es('onomatopeya')}, ${es('exclamaciones')} dan ${es("narrador omnisciente")}; nota pemarkahan College Board 2024 juga menunjuk kepada ayat pendek tanpa kata kerja yang membuat masa berlari sementara ruang kekal, soalan retorik, cacian yang dilemparkan pemandu kepada semua orang lain, dan aliran fikiran yang berayun daripada kemarahan kepada mengasihani diri. Ironi terletak pada tajuk: inilah, katanya, kehidupan itu sendiri, semua orang terperangkap bersama dan masing-masing bersendirian.</p>
      <p>Rajah menjalankan jam: ${M.hm(M.TIMES[0])} hingga ${M.hm(M.TIMES.at(-1))}, lampu merah kebanyakan masanya, beberapa saat hijau, dan kereta anda (merah) bergerak sedikit demi sedikit bersama semua yang lain. Tema: ${es("la dualidad del ser")}, ${es("el individuo y la comunidad")}, ${es("el tiempo y el espacio")}, ${es("el individuo en su entorno")}. CED memasangkannya dengan “La autopista del sur” oleh Cortázar, kesesakan lalu lintas yang jauh lebih panjang.</p>
      ${essay("Montero usa la segunda persona y el reloj minuto a minuto para que el lector viva el atasco desde dentro: en la ciudad moderna el tiempo corre y el espacio no se mueve, y cada conductor queda solo entre miles.")}`,
    cam: { target: [ST.montero, 1.6, 0], az: -6, el: 28, dist: 48 }, lit: 'driver', look: {}, scene: 'montero',
    fig: "Madrid, 8:45 hingga 8:55: lampu merah",
  },
  {
    kicker: "2.E", title: "Dua konteks", sub: "gerakan Chicano dan Sepanyol selepas Franco",
    body: `
      <p class="lede">Karya unit ini datang daripada dua detik yang sangat berbeza, yang diletakkan bersebelahan oleh garis masa.</p>
      <p>Di Amerika Syarikat, ${es("Movimiento chicano")} tahun 1960-an dan 1970-an (merah) tumbuh daripada perjuangan pekerja ladang (mogok anggur Delano bermula pada ${M.EVENTS[0].y}) dan tuntutan pelajar untuk sekolah yang menghormati bahasa dan sejarah mereka. Sastera mereka menuntut hak untuk menceritakan kehidupan Mexican American dalam bahasa Sepanyol, dalam bahasa Inggeris atau kedua-duanya. Ulibarrí (${W.caballo.y}) menulis tentang New Mexico Hispanik, tempat keluarga telah hidup selama berabad-abad sebelum ia menjadi sebahagian daripada Amerika Syarikat; Rivera (${W.tierra.y}) tentang pekerja migran Texas dan Midwest.</p>
      <p>Di Sepanyol, Francisco Franco meninggal dunia pada 20 November ${M.EVENTS[1].y}. ${es("Transición")} (biru) membawa Perlembagaan demokratik pada ${M.EVENTS[2].y} dan ledakan kebebasan dalam akhbar dan budaya Madrid. Montero, seorang wartawan akhbar baharu itu, menulis tentang kehidupan bandar yang biasa (${W.montero.y}): tidak lagi ditapis, sering ironis, dan bersifat bandar.</p>
      <p>Dengar satu pembentangan pendek tentang permulaan sastera Chicano, seperti yang dimainkan sekali dalam bahagian mendengar peperiksaan. Kemudian jawab: apakah persamaan buku Rivera dan Ulibarrí, menurut penutur?</p>
      ${listen(M.LECTURE, { lang: 'es-US', label: "Escucha la presentación", kind: 'lecture', plays: 1 })}
      <p>(Jawapan penutur: kedua-duanya menegaskan bahawa pengalaman komuniti mereka patut diceritakan dalam bahasanya sendiri.)</p>`,
    cam: { target: [ST.contexts, 1, 0.6], az: 0, el: 40, dist: 54 }, lit: 'chicano', look: {}, scene: 'contexts',
    fig: "Dua negara, satu garis masa",
  },
  {
    kicker: "5.B", title: "Soalan respons bebas", sub: "empat tugasan, dan cara membandingkan dua teks",
    body: `
      <p class="lede">Bahagian respons bebas peperiksaan terdiri daripada ${M.FRQS.length} soalan dalam 1 jam 40 minit, separuh daripada skor, semuanya ditulis dalam bahasa Sepanyol. Rajah menyusunnya mengikut pemberat.</p>
      <ul>${M.FRQS.map((f, i) => `<li><b>${i + 1}. ${f.name}</b> (${es(f.es)}): kira-kira ${f.min} minit, ${f.pct}% daripada peperiksaan, dimarkahkan ${f.pts / 2} untuk kandungan dan ${f.pts / 2} untuk bahasa (${f.pts} markah).</li>`).join('')}</ul>
      <p>Soalan 1 dan 2 ialah jawapan pendek, satu perenggan setiap satu. Soalan 1 memberi petikan daripada karya wajib: namakan pengarang dan zamannya, kemudian terangkan bagaimana tema berkembang di dalamnya berkaitan keseluruhan karya. Soalan 2 memasangkan petikan wajib dengan karya seni. Soalan 3 bertanya bagaimana petikan wajib mewakili genre atau gerakan dan konteks. Soalan 4, yang sering menjadi tempat karya unit ini muncul, memasangkan teks wajib dengan teks yang tiada dalam senarai: anda membandingkan bagaimana kedua-duanya membangunkan tema, menganalisis sekurang-kurangnya satu peranti sastera dalam setiap satu.</p>
      <p>Untuk soalan 4, bina esei seperti yang dibuat oleh rajah: Teks 1 (merah) dan Teks 2 (biru) masing-masing membawa peranti dan kesannya, dan kedua-duanya menyumbang kepada satu tesis yang membandingkannya. Skor kandungan tertinggi menuntut perbandingan yang jelas, bukti yang relevan daripada kedua-dua teks, sekurang-kurangnya dua peranti, dan organisasi yang jelas; huraian setiap teks secara bergilir, tanpa perbandingan, kekal di tengah.</p>
      ${essay("Tesis modelo: Aunque Montero encierra a su conductor en el atasco de la ciudad y Ulibarrí suelta a su muchacho en la nieve abierta de Nuevo México, los dos textos muestran que el ser humano se define por su relación con el espacio: la ciudad aísla con su prisa, mientras la naturaleza enseña a soltar lo que se ama.")}`,
    cam: { target: [ST.skill, 1.6, 0], az: -6, el: 20, dist: 46 }, lit: 'thesis', look: {}, scene: 'skill',
    fig: "Empat soalan; dua teks, satu tesis",
  },
];

const now = s => M.cabPhase(M.U(s, 'caballo'));
export const PLATES = {
  southwest: { text: "New Mexico dan Texas: kampung halaman Ulibarrí dan Rivera.", facts: () => [["Ulibarrí", `Tierra Amarilla, NM, l. ${M.LIVES.ulibarri[0]}`], ["Rivera", `Crystal City, TX, l. ${M.LIVES.rivera[0]}`]] },
  spain: { text: "Sepanyol, selepas kematian Franco pada 1975: Madrid Montero.", facts: () => [["Montero", `l. Madrid, ${M.LIVES.montero}`]] },
  writers: { text: "Tempat penulis unit ini dilahirkan.", facts: () => M.PLACES.map(p => [p.name, p.who]) },
  stream: { text: "Aliran migran: Texas Selatan ke ladang Midwest setiap musim bunga, kembali setiap musim sejuk.", facts: () => [['from', "Texas Selatan"], ['to', "Iowa, Minnesota, Michigan"]] },
  sierra: { text: "Latarnya: hutan dan dataran utara New Mexico, hijau pada musim panas, dalam salji pada musim sejuk.", facts: s => [['now', now(s)]] },
  mago: { text: "Kuda jantan putih legenda itu, “Blanco como el olvido”: ideal yang tidak dapat dimiliki sesiapa.", facts: s => [['now', now(s)]] },
  boy: { text: "Pencerita pada usia lima belas tahun, mengenang sebagai lelaki dewasa. Dalam cerita tajuk buku Rivera, budak yang mengutuk.", facts: () => [['age', `${M.CAB.boyAge}`]] },
  trail: { text: "Parit putih panjang yang dibuat oleh kejaran merentasi salji.", facts: () => [['season', 'winter']] },
  fence: { text: "Pagar dawai berduri yang dipecahkan kuda pada waktu malam: bulu putih dan darah pada dawai.", facts: () => [['color', "merah di atas putih: cromatismo"]] },
  father: { text: "Si bapa: bangga dengan penangkapan itu, diam dan dekat pada akhirnya.", facts: () => [['gesture', "lengan di bahu anaknya"]] },
  field: { text: "Ladang: kerja bergaji upah mengikut hasil di bawah matahari untuk seluruh keluarga.", facts: s => [['now', M.tierraU(M.U(s, 'tierra')).morning > 0.5 ? "keesokan paginya" : "kepanasan hari itu"]] },
  sun: { text: "Matahari yang merebahkan bapa dan kemudian adik lelaki.", facts: () => [['effect', 'sunstroke']] },
  family: { text: "Bapa dan adik lelaki, rebah akibat kepanasan; sembuh pada keesokan paginya.", facts: s => [['now', M.tierraU(M.U(s, 'tierra')).morning > 0.5 ? 'recovered' : 'ill']] },
  earth: { text: "Tanah yang ditakutinya akan terbuka selepas kutukannya. Ia bertahan.", facts: () => [['belief', "sesiapa yang mengutuk Tuhan, bumi menelannya"]] },
  street: { text: "Pusat bandar pada Malam Krismas: orang ramai, lampu, bunyi bising.", facts: () => [["untuknya", "tempat yang menakutkan"]] },
  home: { text: "Rumah: tempat doña María hampir selalu tinggal, dan tempat anak-anaknya menunggu.", facts: () => [["dia pulang", "tanpa hadiah"]] },
  store: { text: "Sebuah kedai pusat bandar yang sesak penuh mainan.", facts: () => [["apa yang berlaku", "dia keluar tanpa membayar"]] },
  crowd: { text: "Orang ramai dan bunyi bising yang menguasainya.", facts: s => [['density', `${Math.round(100 * M.nbU(M.U(s, 'nochebuena')).crowd)}%`]] },
  maria: { text: "Doña María: seorang ibu yang bercakap sedikit bahasa Inggeris dan jarang keluar, menempuh bandar demi anak-anaknya.", facts: () => [['themes', "marginación, las relaciones familiares"]] },
  guard: { text: "Kedai menghentikannya di pintu; suaminya datang menerangkan.", facts: () => [["dituduh", 'stealing']] },
  road: { text: "Sebuah jalan raya bandar pada pagi hari bekerja, semua lorong terhenti.", facts: s => [['time', M.hm(M.monteroU(M.U(s, 'montero')).min)]] },
  cars: { text: "Pemandu lain: pada pandangan ruangan itu, pesaing dan musuh.", facts: () => [['cars', `${3 * M.CARS}`]] },
  driver: { text: "Pemandu, disapa sebagai “tú”: pembaca diletakkan di belakang stereng.", facts: () => [['narration', "orang kedua, monolog dalaman"]] },
  light: { text: "Lampu merah: “¡Rojjjjo! ¡Rojo de nuevo!”", facts: s => [['now', M.monteroU(M.U(s, 'montero')).green ? 'green' : 'red']] },
  clock: { text: "Ruangan itu menyebut masa hingga ke minit sementara kereta hampir tidak bergerak.", facts: s => [['time', M.hm(M.monteroU(M.U(s, 'montero')).min)]] },
  timeline: { text: `${M.TL.from}–${M.TL.to}: tahun karya unit ini.`, facts: s => [['year', `${Math.floor(M.tlYear(M.U(s, 'contexts')))}`]] },
  chicano: { text: `Gerakan Chicano, ${M.SPANS[0].a}–${M.SPANS[0].b}: hak sivil, pekerja ladang, sekolah, sastera tersendiri.`, facts: () => [['works', "Ulibarrí 1964, Rivera 1971"]] },
  transicion: { text: `La Transición, ${M.SPANS[1].a}–${M.SPANS[1].b}: daripada kediktatoran kepada demokrasi.`, facts: () => [['work', "Montero 1982"]] },
  works: { text: "Karya wajib, mengikut tahun penerbitan pertama.", facts: () => M.WORKS.map(w => [w.what, `${w.y}`]) },
  events: { text: "Tiga tarikh untuk konteks.", facts: () => M.EVENTS.map(e => [`${e.y}`, e.what]) },
  frqs: { text: "Empat soalan respons bebas, mengikut bahagian skor peperiksaan.", facts: () => M.FRQS.map(f => [f.name, `${f.pct}% · ${f.pts} markah`]) },
  textA: { text: "Teks 1, daripada senarai wajib: satu peranti dan kesannya terhadap tema.", facts: () => [['needs', "satu peranti, bukti yang dipetik"]] },
  textB: { text: "Teks 2, tiada dalam senarai: satu peranti dan kesannya terhadap tema yang sama.", facts: () => [['needs', "satu peranti, bukti yang dipetik"]] },
  thesis: { text: "Tesis membandingkan: bagaimana kedua-dua teks membangunkan tema, persamaan dan perbezaan.", facts: () => [["skor tertinggi", "perbandingan yang jelas, 2+ peranti"]] },
};
