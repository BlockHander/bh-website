// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. All of this unit's required works are under copyright, so they are described in
// Atlas's own words, with at most one quoted line each: Ulibarrí's first line (checked against the College Board's copy,
// secure-media.collegeboard.org/apc/micaballomago_8393.pdf) and Montero's red light (as the 2024 AP scoring guidelines
// quote it, ap24-sg-spanish-literature.pdf, Q4). Explanations in English; quotations and terms in Spanish.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/id/js/speech.js';

const essay = t => `<p lang="es" style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const quote = (t, src) => `<blockquote lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p>${t}</p></blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const es = t => `<i lang="es">${t}</i>`;
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));

export const PAGES = [
  {
    kicker: "Bab 8", title: "Escritores contemporáneos de Estados Unidos y España", sub: "perbatasan, tanah, dan kemacetan",
    body: `
      <p class="lede">Unit terakhir kursus ini paling dekat dengan masa kini. Keempat bacaan wajibnya ditulis antara ${W.caballo.y} dan ${W.montero.y}, tiga di antaranya oleh penulis Hispanik Amerika Serikat dan satu oleh seorang jurnalis di Madrid.</p>
      <p>Peta menunjukkan asal mereka. Dengan warna merah, New Mexico dan Texas: Sabine R. Ulibarrí lahir di Tierra Amarilla, di pegunungan New Mexico utara, pada ${M.LIVES.ulibarri[0]}; Tomás Rivera di Crystal City, Texas, pada ${M.LIVES.rivera[0]}. Garis merah adalah ${es("arus migran")}: jalan tahunan yang ditempuh para buruh tani Meksiko-Amerika dari Texas Selatan ke utara menuju ladang-ladang Iowa, Minnesota, dan Michigan, jalan masa kecil Rivera sendiri. Dengan warna biru, Spanyol, tempat Rosa Montero, lahir di Madrid pada ${M.LIVES.montero}, menulis untuk sebuah negara yang meninggalkan empat puluh tahun kediktatoran.</p>
      <p>Bacaan wajibnya adalah cerita Ulibarrí “Mi caballo mago”, dari ${es(W.caballo.book)} (${W.caballo.y}); dua bab dari ${es(W.tierra.book)} (${W.tierra.y}) karya Rivera: cerita judulnya dan “La noche buena”; serta “Como la vida misma” (${W.montero.y}) karya Montero. CED memberi unit ini sekitar ${M.PERIODS[0]}–${M.PERIODS[1]} jam pelajaran, yang paling sedikit dari semua unit kecuali yang pertama.</p>
      <p>Keempat karya ini masih berhak cipta, jadi bab ini menguraikannya dengan kata-katanya sendiri dan mengutip paling banyak satu baris dari tiap karya. Ujian akan memberimu kutipannya; tugasmu adalah mengenal setiap karya cukup baik untuk menyebut pengarang dan periodenya, menjelaskan temanya, dan menganalisis perangkatnya, dalam bahasa Spanyol.</p>`,
    cam: { target: [ST.map, 0, 0.5], az: 0, el: 64, dist: 80 }, lit: 'stream', look: {}, scene: 'map',
    fig: "Barat Daya, jalan ke utara, dan Madrid",
  },
  {
    kicker: "1.C", title: "Mi caballo mago", sub: "Sabine R. Ulibarrí: sebuah legenda, sebuah pengejaran, dan melepaskan",
    body: `
      <p class="lede">“Mi caballo mago” dituturkan oleh seorang lelaki yang mengenang tahun ketika ia berusia ${M.CAB.boyAge}, di daerah peternakan New Mexico utara. Cerita ini dibuka dengan kuda itu sendiri:</p>
      ${quote("Era blanco. Blanco como el olvido.", `Sabine R. Ulibarrí, “Mi caballo mago”, <i>Tierra Amarilla</i> (${W.caballo.y})`)}
      <p>${es('símil')} (simile) “blanco como el olvido” menjadikan kuda itu lebih sebagai gagasan daripada hewan, putih seperti sesuatu yang hilang dari ingatan. Para koboi membicarakannya di sekitar api unggun mereka sebagai legenda yang tak dapat ditahan tali mana pun. Sang anak lelaki berbagi kegilaan mereka. Pada suatu malam musim panas ia melihat kuda itu di sebuah bukit, diam seperti patung, lalu ia menghilang. Pada musim dingin, sendirian di salju tebal, ia mengikutinya sepanjang hari, kedua kuda itu menggores parit putih yang panjang di dataran, sampai sang kuda jantan yang lelah membiarkan dirinya dijerat. Ia menuntunnya pulang dengan bangga, dan ayahnya menjabat tangannya.</p>
      <p>Saat fajar kandang itu kosong. Kuda itu telah menjebol pagar kawat berduri; ada bulu putih dan darah pada kawat. Sang anak menangis, dan terkejut mendapati bahwa ia menangis karena gembira: kuda itu bebas, dan akan tetap menjadi cita-cita seperti selamanya. Ayahnya menemukannya di sana dan merangkul bahunya. Gambar memainkan seluruh cerita dalam satu putaran: penglihatan musim panas, parit merah pengejaran musim dingin, penangkapan, pagar, sang ayah.</p>
      <p>Istilah CED untuk cerita ini adalah ${es('descripción')}, ${es('ambiente')} dan ${es('atmósfera')}, ${es('hipérbole')}, ${es('epíteto')}, ${es('asíndeton')} dan ${es('enumeración')}, ${es('cromatismo')} (putih kuda dan salju melawan merah darah), ${es('metáfora')} dan ${es('símil')}. Gayanya ditulis dalam kalimat-kalimat pendek tanpa kata kerja, daftar citra, kala kini yang menyela ingatan pada klimaksnya. Temanya: ${es("la trayectoria y la transformación")} (seorang anak lelaki menjadi dewasa, yang belajar melepaskan), ${es("la naturaleza y el ambiente")}, ${es("el amor y el desprecio")}, ${es("la construcción de la realidad")} (legenda dan fakta).</p>
      ${essay("En “Mi caballo mago”, Ulibarrí convierte la caza de un caballo en un rito de paso: el muchacho se hace hombre no cuando captura al Mago, sino cuando acepta, llorando de alegría, que el ideal debe quedar libre.")}`,
    cam: { target: [ST.caballo - 1.5, 1.4, 0], az: -8, el: 24, dist: 62 }, lit: 'mago', look: {}, scene: 'caballo',
    fig: "Kuda putih: penglihatan, pengejaran, penangkapan, kebebasan",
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
    fig: "Ladang, panas, kutukan",
  },
  {
    kicker: "1.D", title: "La noche buena", sub: "Tomás Rivera: seorang ibu sendirian di kota",
    body: `
      <p class="lede">“La noche buena” is another chapter of the same book, told in the third person. It follows doña María, a migrant worker’s wife and mother, on Christmas Eve.</p>
      <p>This year she decides to buy her children Christmas presents herself. That means going downtown alone, something she almost never does: she speaks little English, she is afraid of getting lost, and the crowds and the noise frighten her. She sets out; the figure walks her (in red) from home along the street, the Christmas crowd thickening around her, to a crowded store. Overwhelmed, she walks out with toys she has not paid for. She is stopped and accused of stealing, and her husband has to come and explain her situation before she is let go. She comes home without the gifts.</p>
      <p>Rivera tells it without self-pity, and without blaming her. The point of view (the exam asks about perspective, attitude and tone) stays close to doña María’s fear: the city is shown as she feels it, a press of people and sound she cannot read. The CED’s terms here are ${es("la tradición oral")}, ${es('ambiente')} and ${es('atmósfera')}, ${es('hipérbole')}, ${es('regionalismo')}, ${es('perspectiva')} and ${es('sátira')}; its themes ${es("las sociedades en contacto")}, ${es("las divisiones socioeconómicas")}, ${es("la asimilación y la marginación")}, ${es("la tradición y la ruptura")} and ${es("las relaciones familiares")}.</p>
      <p>The CED pairs it with Carmen Lomas Garza’s painting “Tamalada” and with Lorca’s ${es("La casa de Bernarda Alba")}: two other pictures of women whose lives are bounded by the house. That kind of pairing is what the text-and-art and text-comparison questions ask for.</p>
      ${essay("En “La noche buena”, Rivera mide la distancia entre la familia migrante y la ciudad: el centro, lleno de luces y de regalos, se vuelve para doña María un espacio hostil que la margina por su lengua y por su pobreza.")}`,
    cam: { target: [ST.nochebuena, 1.4, 0], az: -4, el: 24, dist: 52 }, lit: 'maria', look: {}, scene: 'nochebuena',
    fig: "Rumah, keramaian, toko, rumah lagi",
  },
  {
    kicker: "1.E", title: "Como la vida misma", sub: "Rosa Montero: pagi dalam kemacetan kota",
    body: `
      <p class="lede">Rosa Montero menulis “Como la vida misma” sebagai kolom surat kabar (${W.montero.y}). Isinya beberapa menit dalam kemacetan di kota, dilihat dari dalam kepala seorang pengemudi.</p>
      <p>Kolom itu berbicara kepada pengemudinya sebagai ${es('tú')}: orang kedua menempatkan pembaca di belakang kemudi. Waktu disebutkan sampai menit, pukul sembilan kurang seperempat, lalu sembilan kurang tiga belas, sembilan kurang sepuluh, sembilan kurang lima, sementara mobil hanya bergerak beberapa sentimeter. Lampu berubah merah lagi dan lagi:</p>
      ${quote("¡Rojjjjo! ¡Rojo de nuevo!", `Rosa Montero, “Como la vida misma” (${W.montero.y}), seperti dikutip dalam pedoman penilaian AP Spanish Literature 2024`)}
      <p>Huruf-huruf yang diperpanjang adalah ${es('onomatopeya')} yang berubah menjadi erangan. Istilah CED untuk kolom ini adalah ${es('onomatopeya')}, ${es('exclamaciones')} dan ${es("narrador omnisciente")}; catatan penilaian College Board 2024 juga menunjuk pada kalimat-kalimat pendek tanpa kata kerja yang membuat waktu berpacu sementara ruang diam, pertanyaan retoris, hinaan yang dilontarkan sang pengemudi kepada semua orang, dan arus pikiran yang berayun dari amarah ke rasa kasihan pada diri sendiri. Ironinya ada pada judul: inilah, katanya, kehidupan itu sendiri, semua orang terjebak bersama dan masing-masing sendirian.</p>
      <p>Gambar menjalankan jam: ${M.hm(M.TIMES[0])} hingga ${M.hm(M.TIMES.at(-1))}, lampu merah hampir sepanjang waktu, beberapa detik hijau, dan mobilmu (merah) merayap maju bersama semua yang lain. Tema: ${es("la dualidad del ser")}, ${es("el individuo y la comunidad")}, ${es("el tiempo y el espacio")}, ${es("el individuo en su entorno")}. CED memasangkannya dengan “La autopista del sur” karya Cortázar, kemacetan yang jauh lebih panjang.</p>
      ${essay("Montero usa la segunda persona y el reloj minuto a minuto para que el lector viva el atasco desde dentro: en la ciudad moderna el tiempo corre y el espacio no se mueve, y cada conductor queda solo entre miles.")}`,
    cam: { target: [ST.montero, 1.6, 0], az: -6, el: 28, dist: 48 }, lit: 'driver', look: {}, scene: 'montero',
    fig: "Madrid, 8:45 hingga 8:55: lampu merah",
  },
  {
    kicker: "2.E", title: "Dua konteks", sub: "gerakan Chicano dan Spanyol setelah Franco",
    body: `
      <p class="lede">Karya-karya unit ini berasal dari dua momen yang sangat berbeda, yang disandingkan oleh garis waktu.</p>
      <p>Di Amerika Serikat, ${es("Movimiento chicano")} pada 1960-an dan 1970-an (merah) tumbuh dari perjuangan buruh tani (pemogokan anggur Delano dimulai pada ${M.EVENTS[0].y}) dan tuntutan para mahasiswa akan sekolah yang menghormati bahasa dan sejarah mereka. Sastranya menuntut hak untuk menceritakan kehidupan Meksiko-Amerika dalam bahasa Spanyol, dalam bahasa Inggris, atau keduanya. Ulibarrí (${W.caballo.y}) menulis tentang New Mexico Hispanik, tempat keluarga-keluarga telah tinggal selama berabad-abad sebelum menjadi bagian Amerika Serikat; Rivera (${W.tierra.y}) tentang para buruh migran Texas dan Midwest.</p>
      <p>Di Spanyol, Francisco Franco meninggal pada 20 November ${M.EVENTS[1].y}. ${es("Transición")} (biru) membawa Konstitusi demokratis pada ${M.EVENTS[2].y} dan ledakan kebebasan dalam pers dan budaya Madrid. Montero, seorang jurnalis pers baru itu, menulis tentang kehidupan kota sehari-hari (${W.montero.y}): tak lagi disensor, sering ironis, dan perkotaan.</p>
      <p>Dengarkan presentasi singkat tentang awal sastra Chicano, jenis yang diputar satu kali pada bagian mendengarkan ujian. Lalu jawab: apa kesamaan buku Rivera dan Ulibarrí, menurut pembicara?</p>
      ${listen(M.LECTURE, { lang: 'es-US', label: "Escucha la presentación", kind: 'lecture', plays: 1 })}
      <p>(Jawaban pembicara: keduanya bersikeras bahwa pengalaman komunitas mereka layak diceritakan dalam bahasanya sendiri.)</p>`,
    cam: { target: [ST.contexts, 1, 0.6], az: 0, el: 40, dist: 54 }, lit: 'chicano', look: {}, scene: 'contexts',
    fig: "Dua negara, satu garis waktu",
  },
  {
    kicker: "5.B", title: "Soal-soal esai", sub: "empat tugas, dan cara membandingkan dua teks",
    body: `
      <p class="lede">Bagian esai ujian terdiri dari ${M.FRQS.length} soal dalam 1 jam 40 menit, setengah dari nilai, semuanya ditulis dalam bahasa Spanyol. Gambar menegakkannya menurut bobot.</p>
      <ul>${M.FRQS.map((f, i) => `<li><b>${i + 1}. ${f.name}</b> (${es(f.es)}): sekitar ${f.min} menit, ${f.pct}% dari ujian, dinilai ${f.pts / 2} untuk isi dan ${f.pts / 2} untuk bahasa (${f.pts} poin).</li>`).join('')}</ul>
      <p>Soal 1 dan 2 berupa jawaban singkat, satu paragraf masing-masing. Soal 1 memberi kutipan dari sebuah karya wajib: sebut pengarang dan periodenya, lalu jelaskan bagaimana sebuah tema berkembang di dalamnya dalam kaitannya dengan seluruh karya. Soal 2 memasangkan kutipan wajib dengan sebuah karya seni. Soal 3 menanyakan bagaimana kutipan wajib mewakili sebuah genre atau aliran dan sebuah konteks. Soal 4, yang sering memuat karya-karya unit ini, memasangkan teks wajib dengan teks yang tidak ada dalam daftar: kamu membandingkan bagaimana keduanya mengembangkan tema, dengan menganalisis setidaknya satu perangkat sastra dalam masing-masing.</p>
      <p>Untuk soal 4, susunlah esai seperti gambar: Teks 1 (merah) dan Teks 2 (biru) masing-masing membawa sebuah perangkat dan efeknya, dan keduanya menyuplai satu tesis yang membandingkannya. Skor isi tertinggi menuntut perbandingan yang eksplisit, bukti relevan dari kedua teks, setidaknya dua perangkat, dan organisasi yang jelas; uraian tentang tiap teks secara bergantian, tanpa perbandingan, tetap berada di tengah.</p>
      ${essay("Tesis modelo: Aunque Montero encierra a su conductor en el atasco de la ciudad y Ulibarrí suelta a su muchacho en la nieve abierta de Nuevo México, los dos textos muestran que el ser humano se define por su relación con el espacio: la ciudad aísla con su prisa, mientras la naturaleza enseña a soltar lo que se ama.")}`,
    cam: { target: [ST.skill, 1.6, 0], az: -6, el: 20, dist: 46 }, lit: 'thesis', look: {}, scene: 'skill',
    fig: "Empat soal; dua teks, satu tesis",
  },
];

const now = s => M.cabPhase(M.U(s, 'caballo'));
export const PLATES = {
  southwest: { text: "New Mexico dan Texas: kampung halaman Ulibarrí dan Rivera.", facts: () => [["Ulibarrí", `Tierra Amarilla, NM, lahir ${M.LIVES.ulibarri[0]}`], ["Rivera", `Crystal City, TX, lahir ${M.LIVES.rivera[0]}`]] },
  spain: { text: "Spanyol, setelah kematian Franco pada 1975: Madrid milik Montero.", facts: () => [["Montero", `lahir di Madrid, ${M.LIVES.montero}`]] },
  writers: { text: "Tempat para penulis unit ini dilahirkan.", facts: () => M.PLACES.map(p => [p.name, p.who]) },
  stream: { text: "Arus migran: dari Texas Selatan ke ladang-ladang Midwest setiap musim semi, kembali setiap musim dingin.", facts: () => [['from', "Texas Selatan"], ['to', "Iowa, Minnesota, Michigan"]] },
  sierra: { text: "Latarnya: hutan dan dataran New Mexico utara, hijau di musim panas, tertimbun salju di musim dingin.", facts: s => [['now', now(s)]] },
  mago: { text: "Kuda jantan putih dalam legenda, “Blanco como el olvido”: sebuah cita-cita yang tak dapat dimiliki siapa pun.", facts: s => [['now', now(s)]] },
  boy: { text: "Sang narator pada usia lima belas, mengenang sebagai lelaki dewasa. Dalam cerita judul buku Rivera, anak lelaki yang mengutuk.", facts: () => [['age', `${M.CAB.boyAge}`]] },
  trail: { text: "Parit putih panjang yang digores pengejaran di salju.", facts: () => [['season', 'winter']] },
  fence: { text: "Pagar kawat berduri yang dijebol kuda itu pada malam hari: bulu putih dan darah pada kawat.", facts: () => [['color', "merah di atas putih: cromatismo"]] },
  father: { text: "Sang ayah: bangga atas penangkapan itu, diam dan dekat di akhir.", facts: () => [['gesture', "merangkul bahu putranya"]] },
  field: { text: "Ladang: kerja borongan di bawah terik matahari untuk seluruh keluarga.", facts: s => [['now', M.tierraU(M.U(s, 'tierra')).morning > 0.5 ? "keesokan paginya" : "panas siang hari"]] },
  sun: { text: "Matahari yang menumbangkan sang ayah lalu adik laki-lakinya.", facts: () => [['effect', 'sunstroke']] },
  family: { text: "Sang ayah dan adik laki-laki, tumbang oleh panas; lebih baik keesokan paginya.", facts: s => [['now', M.tierraU(M.U(s, 'tierra')).morning > 0.5 ? 'recovered' : 'ill']] },
  earth: { text: "Tanah yang ia takutkan akan terbuka setelah kutukannya. Ia bertahan.", facts: () => [['belief', "siapa yang mengutuk Tuhan, ditelan bumi"]] },
  street: { text: "Pusat kota pada Malam Natal: keramaian, lampu, kebisingan.", facts: () => [["untuknya", "tempat yang menakutkan"]] },
  home: { text: "Rumah: tempat doña María hampir selalu berada, dan tempat anak-anaknya menunggu.", facts: () => [["ia pulang", "tanpa hadiah"]] },
  store: { text: "Sebuah toko pusat kota yang sesak penuh mainan.", facts: () => [["apa yang terjadi", "ia keluar tanpa membayar"]] },
  crowd: { text: "Keramaian dan kebisingan yang membuatnya kewalahan.", facts: s => [['density', `${Math.round(100 * M.nbU(M.U(s, 'nochebuena')).crowd)}%`]] },
  maria: { text: "Doña María: seorang ibu yang hanya sedikit berbahasa Inggris dan jarang keluar rumah, menantang kota demi anak-anaknya.", facts: () => [['themes', "marginación, las relaciones familiares"]] },
  guard: { text: "Toko menghentikannya di pintu; suaminya datang menjelaskan.", facts: () => [["dituduh", 'stealing']] },
  road: { text: "Sebuah jalan raya kota pada pagi hari kerja, semua lajur berhenti.", facts: s => [['time', M.hm(M.monteroU(M.U(s, 'montero')).min)]] },
  cars: { text: "Para pengemudi lain: di mata kolom itu, saingan dan musuh.", facts: () => [['cars', `${3 * M.CARS}`]] },
  driver: { text: "Sang pengemudi, disapa dengan “tú”: pembaca ditempatkan di belakang kemudi.", facts: () => [['narration', "orang kedua, monolog batin"]] },
  light: { text: "Lampu merah: “¡Rojjjjo! ¡Rojo de nuevo!”", facts: s => [['now', M.monteroU(M.U(s, 'montero')).green ? 'green' : 'red']] },
  clock: { text: "Kolom itu menyebut waktu sampai menit sementara mobil nyaris tak bergerak.", facts: s => [['time', M.hm(M.monteroU(M.U(s, 'montero')).min)]] },
  timeline: { text: `${M.TL.from}–${M.TL.to}: tahun-tahun karya unit ini.`, facts: s => [['year', `${Math.floor(M.tlYear(M.U(s, 'contexts')))}`]] },
  chicano: { text: `Gerakan Chicano, ${M.SPANS[0].a}–${M.SPANS[0].b}: hak sipil, buruh tani, sekolah, sebuah sastra tersendiri.`, facts: () => [['works', "Ulibarrí 1964, Rivera 1971"]] },
  transicion: { text: `La Transición, ${M.SPANS[1].a}–${M.SPANS[1].b}: dari kediktatoran ke demokrasi.`, facts: () => [['work', "Montero 1982"]] },
  works: { text: "Karya-karya wajib, menurut tahun terbit pertama.", facts: () => M.WORKS.map(w => [w.what, `${w.y}`]) },
  events: { text: "Tiga tanggal untuk konteks.", facts: () => M.EVENTS.map(e => [`${e.y}`, e.what]) },
  frqs: { text: "Keempat soal esai, menurut bagian dari skor ujian.", facts: () => M.FRQS.map(f => [f.name, `${f.pct}% · ${f.pts} poin`]) },
  textA: { text: "Teks 1, dari daftar wajib: satu perangkat dan efeknya pada tema.", facts: () => [['needs', "sebuah perangkat, bukti yang dikutip"]] },
  textB: { text: "Teks 2, tidak ada dalam daftar: satu perangkat dan efeknya pada tema yang sama.", facts: () => [['needs', "sebuah perangkat, bukti yang dikutip"]] },
  thesis: { text: "Tesis membandingkan: bagaimana kedua teks mengembangkan tema, persamaan dan perbedaannya.", facts: () => [["skor tertinggi", "perbandingan eksplisit, 2+ perangkat"]] },
};
