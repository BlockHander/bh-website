// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every passage is quoted verbatim from a public-domain text fetched for this chapter (URL beside it);
// sentences without a source were written for Atlas and the page says so. Figure words and weights come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

// a passage, set off, with its source on the line below
const q = (t, who) => `<blockquote>${t}<span class="who">${who}</span></blockquote>`;
const E = M.EXAM, J = M.JOINTS, C = M.COMPARE;
const PAINE = "Thomas Paine, <i>The American Crisis</i>, No. I, December 1776";   // https://www.gutenberg.org/cache/epub/3741/pg3741.txt
const DOUG = "Frederick Douglass, <i>Narrative of the Life of Frederick Douglass</i>, 1845, bab VI";   // https://www.gutenberg.org/cache/epub/23/pg23.txt
const FDR33 = "Franklin D. Roosevelt, first inaugural address, March 4, 1933";   // https://www.presidency.ucsb.edu/documents/inaugural-address-8
const FDR41 = "Franklin D. Roosevelt, ucapan kepada Kongres, 8 Disember 1941";   // https://www.presidency.ucsb.edu/documents/address-congress-requesting-declaration-war-with-japan
const JFK = "John F. Kennedy, inaugural address, January 20, 1961";   // https://www.presidency.ucsb.edu/documents/inaugural-address-2
const EMER = "Ralph Waldo Emerson, “Self-Reliance,” 1841";   // https://www.gutenberg.org/cache/epub/2944/pg2944.txt
const WALDEN = "Henry David Thoreau, <i>Walden</i>, 1854";   // https://www.gutenberg.org/cache/epub/205/pg205.txt
const SWIFT = "Jonathan Swift, <i>A Modest Proposal</i>, 1729";   // https://www.gutenberg.org/cache/epub/1080/pg1080.txt
const scaleTable = `<table class="data"><tr><th>perkataan</th><th>konotasi</th></tr>${M.SCALE.map(s => `<tr><td>${s.w}</td><td>${M.feel(s.c)}</td></tr>`).join('')}</table>`;
const jointTable = `<table class="data"><tr><th>tanda</th><th>apa yang dikatakannya tentang dua bahagian itu</th></tr>${J.map(j => `<tr><td>${j.mark} (${j.sign.trim()})</td><td>${j.job}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 4", title: 'Style', sub: "diksi, perbandingan, sintaks dan tanda baca",
    body: `
      <p class="lede">Two writers can make the same claim and sound nothing alike. The difference is <b>style</b>: the mix of word choice, syntax and conventions a writer uses.</p>
      <p>The figure runs one sentence, written for Atlas, through all three. A single word changes, “approved” to “forced through”, and the council goes from doing its job to bullying. The dependent clause moves from the front to the back. The comma marks where the opening clause ends, and goes when the clause moves.</p>
      <p>The course frames every one of these as a choice. Its enduring understanding for style: the rhetorical situation informs the strategic stylistic choices that writers make. A writer picks a word, a comparison or a sentence shape because of the audience, the purpose and the moment. Your job, reading, is to explain the choice by its effect on that audience; writing, it is to make choices that serve your own purpose.</p>
      <p>This chapter covers the four style skills in order: word choice and comparisons, clauses and how they combine, and grammar and punctuation.</p>
      <p>On the exam, style is two of the eight skill categories in the multiple-choice section: ${E.stlRead} of it reading style, ${E.stlWrite} writing style. In the essays, analysis of style is part of row B, and row C (sophistication) can be earned by “employing a style that is consistently vivid and persuasive.”</p>`,
    cam: { target: [ST.row, 1.4, 0], az: -8, el: 18, dist: 46 }, lit: 'word', look: {}, scene: 'row',
    fig: "Satu ayat, tiga jenis pilihan",
  },
  {
    kicker: "7.A · denotasi dan konotasi", title: "Diksi: apa makna sesuatu perkataan, dan apa yang disiratkannya", sub: "denotasi, konotasi dan tanggapan pembaca terhadap penulis",
    body: `
      <p class="lede">Perkataan mempunyai <b>denotasi</b>, makna kamusnya, dan <b>konotasi</b>, perasaan dan perkaitan yang menyertainya.</p>
      <p>Rajah meletakkan lima perkataan dengan satu denotasi (${M.DENOTE}) pada satu skala. Panggil seseorang thrifty dan anda memujinya; panggil dia stingy dan anda menuduhnya atas tabiat yang sama. Kedudukan sesuatu perkataan ialah penilaian pembaca, tetapi susunannya tidak diragui:</p>
      ${scaleTable}
      <p><b>Diksi</b> ialah pilihan kata penulis. Paine membuka kertas <i>Crisis</i> pertamanya, ditulis ketika tentera Washington berundur merentasi New Jersey, dengan dua frasa terkenal:</p>
      ${q("THESE are the times that try men’s souls. The summer soldier and the sunshine patriot will, in this crisis, shrink from the service of their country; but he that stands it now, deserves the love and thanks of man and woman.", PAINE)}
      <p>Summer soldier, dari segi denotasi, ialah orang yang berkhidmat pada musim panas. Konotasinyalah yang berperanan: seseorang yang berkhidmat hanya apabila mudah. “Sunshine patriot” mengatakan perkara yang sama tentang patriotisme, dan “shrink” menjadikan pengunduran itu kecil dan pengecut.</p>
      <p>Semakan menunjukkan diksi dengan paling jelas. Arkib Negara menyimpan draf taip Roosevelt bagi mesej perangnya: baris pertamanya berbunyi “a date which will live in world history.” Beliau mengubahnya dengan tangan. Ucapan yang beliau sampaikan:</p>
      ${q("Yesterday, December 7, 1941—a date which will live in infamy—the United States of America was suddenly and deliberately attacked by naval and air forces of the Empire of Japan.", FDR41)}
      <p>Kedua-dua versi bermaksud tarikh itu akan diingati. Hanya “infamy” mengatakan ia akan diingati kerana keaiban, dan meletakkan keaiban itu pada Jepun.</p>`,
    cam: { target: [ST.scale, 1.2, 0], az: -6, el: 18, dist: 50 }, lit: 'pointer', look: {}, scene: 'scale',
    fig: "Satu makna, lima perasaan",
  },
  {
    kicker: "7.A · perkataan deskriptif dan tepat", title: "Perkataan deskriptif dan tepat", sub: "pengubah yang memihak; perkataan yang meninggalkan satu bacaan",
    body: `
      <p class="lede">Perkataan deskriptif, seperti kata sifat dan kata keterangan, melakukan dua perkara serentak: ia menghadkan atau mengubah suai apa yang diperihalkan, dan menyampaikan perspektif penulis terhadapnya.</p>
      <p>Roosevelt boleh sahaja berkata Pearl Harbor diserang. Beliau berkata ia diserang “suddenly and deliberately.” “Suddenly” memerihalkan; “deliberately” menuduh. Kemudian dalam ucapan yang sama beliau meminta Kongres mengisytiharkan perang “since the unprovoked and dastardly attack by Japan.” Dua kata sifat menentukan pengajaran peristiwa itu sebelum Kongres mengundi.</p>
      <p>Pilihan kata yang <b>tepat</b> mengurangkan kekeliruan dan boleh membantu khalayak memahami perspektif penulis. Perkataan yang kabur membiarkan pembaca memilih antara makna; yang tepat memilih untuk mereka. Rajah mencuba tiga kata kerja dalam satu ayat, ditulis untuk Atlas: “The school ___ phones in class.”</p>
      <ul>${M.PRECISE.verbs.map(v => `<li>“${v.w}”: ${v.n.length === 1 ? "satu bacaan" : `${v.n.length} readings`} (${v.n.map(i => M.PRECISE.readings[i]).join('; ')})</li>`).join('')}</ul>
      <p>Penulis yang berhujah tentang peraturan itu memerlukan pembaca tahu peraturan yang mana. “Changed” menyembunyikannya; “banned” menyatakannya, dan menyatakan di mana pendirian penulis.</p>
      <p>Apabila anda menganalisis diksi, petik perkataan itu, katakan apa yang disiratkannya melebihi denotasinya, dan katakan apa yang ia lakukan untuk hujah itu: “deliberately” menjadikan serangan satu jenayah, yang menjadikan perang satu tindak balas dan bukan satu pilihan.</p>`,
    cam: { target: [ST.precise - 0.3, 2.6, 0], az: -8, el: 16, dist: 58 }, lit: 'verb', look: {}, scene: 'precise',
    fig: "Kata kerja yang kabur, yang tepat",
  },
  {
    kicker: "7.A · nada", title: "Nada: sikap penulis", sub: "dibaca daripada pilihan kata dan konotasinya",
    body: `
      <p class="lede"><b>Nada</b> (tone) penulis ialah sikap atau perasaan penulis tentang sesuatu subjek, disampaikan melalui pilihan kata dan gaya penulisan.</p>
      <p>Pembaca membuat kesimpulan tentang nada daripada pilihan kata, dan terutamanya daripada konotasi positif, negatif atau lain bagi perkataan itu. Roosevelt memegang jawatan pada Mac 1933, ketika bank-bank gagal di seluruh negara:</p>
      ${q(M.FDR33, FDR33)}
      <p>Rajah menimbang sembilan perkataan dan frasanya pada neraca: ${M.TONE_POS} membawa konotasi positif (truth, boldness, endurance, revival), ${M.TONE_NEG} konotasi negatif (shrinking, terror, paralysis). Alang neraca condong ke arah keyakinan. Itulah nadanya: berterus terang dan tegas. Beliau menamakan ketakutan itu, kemudian menolaknya sebagai “nameless, unreasoning, unjustified.”</p>
      <p>Namakan nada dengan perkataan yang tepat, seperti dalam peperiksaan. Bukan “positif” tetapi <i>tegas</i>, <i>penuh hormat</i>, <i>kagum</i>, <i>mendesak</i>; bukan “negatif” tetapi <i>berang</i>, <i>menghina</i>, <i>sinis</i>, <i>serius</i>, <i>jenaka kering</i>. Dan katakan terhadap apa: Roosevelt yakin tentang negara dan memandang hina ketakutan.</p>
      <p>Berat dalam rajah ialah penilaian pembaca, bukan ukuran. Yang menjadikan dakwaan tentang nada kuat ialah buktinya: perkataan yang dipetik, dan apa yang disiratkannya.</p>`,
    cam: { target: [ST.tone, 5.0, 0], az: -6, el: 10, dist: 56 }, lit: 'positive', look: {}, scene: 'tone',
    fig: "Perkataan ditimbang menjadi nada",
  },
  {
    kicker: "7.A · peralihan nada", title: "Peralihan nada, dan ironi", sub: "apabila sikap berubah, dan apabila ia mengatakan sebaliknya",
    body: `
      <p class="lede">Peralihan nada penulis daripada satu bahagian teks ke bahagian lain boleh menunjukkan penulis mengehadkan (qualify), memperhalus atau mempertimbangkan semula perspektifnya tentang sesuatu subjek.</p>
      <p>Douglass memerihalkan Sophia Auld, nyonya barunya di Baltimore, seperti yang mula-mula dikenalinya (beberapa ayat ditinggalkan):</p>
      ${q(`${M.SHIFT.slice(0, M.HINGE).map(s => s.t).join(' … ')}<br><br>${M.SHIFT.slice(M.HINGE).map(s => s.t).join(' ')}`, DOUG)}
      <p>Rajah melukis nada sebagai garis di atas tujuh ayat itu. Ia bermula hangat, kemudian berpusing pada engsel, “But, alas!”, dan jatuh. Peralihan itulah hujahnya: perhambaan merosakkannya. Wajah, suara dan mata yang sama kembali dalam ayat terakhir, masing-masing telah berubah (“that cheerful eye … that voice … that angelic face”), supaya pembaca melihat perubahan itu berlaku kepada seorang insan.</p>
      <p>Cari peralihan pada perkataan seperti <i>but</i>, <i>yet</i>, <i>still</i>, <i>however</i>, pada perenggan baharu, dan di tempat diksi bertukar daftar bahasa.</p>
      <p><b>Ironi</b>: penulis boleh mengisyaratkan perspektif yang rumit atau ironik melalui pilihan gaya. Ironi boleh timbul daripada perbezaan antara hujah dengan jangkaan atau nilai pembaca. Swift mencadangkan agar orang miskin Ireland menjual anak mereka sebagai makanan, dalam suara perancang yang tenang dan mengutamakan kepentingan awam:</p>
      ${q("I shall now therefore humbly propose my own thoughts, which I hope will not be liable to the least objection.", SWIFT)}
      <p>“Humbly” dan “not … the least objection” ialah diksi seorang lelaki yang waras. Cadangan itu kejam. Jurang antara nada yang sopan dengan kengerian itulah serangannya: terhadap masyarakat yang sudah pun melayan orang miskin sebagai barang dagangan.</p>`,
    cam: { target: [ST.shift - 0.8, 2.2, 0], az: -6, el: 14, dist: 58 }, lit: 'hinge', look: {}, scene: 'shift',
    fig: "Nada berpusing pada “But, alas!”",
  },
  {
    kicker: "7.A · perbandingan", title: "Perbandingan: simile, metafora, analogi", sub: "membawa apa yang khalayak tahu kepada apa yang mereka tidak tahu",
    body: `
      <p class="lede">Perbandingan meletakkan subjek penulis di sebelah sesuatu yang sudah dikenali khalayak, supaya perasaan khalayak tentang perkara yang biasa itu berpindah.</p>
      <ul>
        <li><b>Simile</b> ${C[0].how}: “${C[0].text}” (${C[0].who}). Rajah meletakkan papan dari neraka ke kezaliman, dan sifat yang dibawa merentas ialah apa yang Paine mahu pembacanya rasa tentang perang: ia perjuangan menentang sesuatu yang jahat, dan ia akan panjang.</li>
        <li><b>Metafora</b> ${C[1].how}: “${C[1].text}, in which the members agree, for the better securing of his bread to each shareholder, to surrender the liberty and culture of the eater” (${C[1].who}). Masyarakat tidak lagi menjadi komuniti dan menjadi perniagaan yang menukar kebebasan anda dengan makan tengah hari anda.</li>
        <li><b>Analogi</b> ${C[2].how}: “${C[2].text} …” (${C[2].who}). Rajah memecahkan kedua-duanya kepada corak bahagian kecil yang sama yang tidak mahu diam.</li>
      </ul>
      <p>Kursus ini turut menyenaraikan anekdot sebagai perbandingan: cerita pendek yang mewakili kes yang lebih besar.</p>
      <p>Perbandingan yang berkesan mesti dikongsi dan difahami khalayak untuk memajukan tujuan penulis. Pembaca Thoreau pada 1854 mengenali Konfederasi Jerman, pakatan longgar berpuluh-puluh negeri dengan sempadan yang berubah-ubah; kebanyakan pembaca hari ini perlu mencarinya, dan analogi itu hilang kekuatannya. Roosevelt pada 1933 boleh berkata “the money changers have fled from their high seats in the temple of our civilization” kepada khalayak yang mengenali kisah Injil tentang Yesus menghalau mereka.</p>
      <p>Untuk menganalisis perbandingan: namakan kedua-dua perkara, namakan sifat yang berpindah, dan terangkan mengapa sifat itu menyokong tujuan untuk khalayak itu.</p>`,
    cam: { target: [ST.compare, 2.6, 0], az: -8, el: 14, dist: 54 }, lit: 'bridge', look: {}, scene: 'compare',
    fig: "Apa yang melintasi jambatan",
  },
  {
    kicker: "7.A · sintaks", title: "Sintaks: panjang, corak dan susunan", sub: "keselarian, pengulangan, antitesis, ayat pendek, soalan",
    body: `
      <p class="lede"><b>Sintaks</b> ialah susunan perkataan menjadi frasa, klausa dan ayat. Seperti diksi, ia membawa nada.</p>
      <ul>
        <li><b>Struktur selari</b> (parallel structure) memberi idea yang sama berat bentuk tatabahasa yang sama. Kennedy: “we shall pay any price, bear any burden, meet any hardship, support any friend, oppose any foe to assure the survival and the success of liberty” (${JFK}). Dalam rajah, lima frasa itu ialah lima baris dengan bentuk yang sama. Corak itu membuat komitmen kedengaran menyeluruh, dan “any”, yang diulang, membuatnya tanpa had.</li>
        <li><b>Pengulangan</b> di awal ayat-ayat berturutan (anafora) membina tekanan. Roosevelt, sehari selepas Pearl Harbor: “Last night Japanese forces attacked Hong Kong. Last night Japanese forces attacked Guam. Last night Japanese forces attacked the Philippine Islands.” Setiap ayat ialah serangan baharu; pengulangan menjadikannya satu kempen.</li>
        <li><b>Antitesis</b> meletakkan idea yang bertentangan dalam bentuk selari. Douglass: “What he most dreaded, that I most desired. What he most loved, that I most hated.” <b>Kiasmus</b> (chiasmus) membalikkan susunan pada kali kedua: “ask not what your country can do for you—ask what you can do for your country.” Rajah menyilangkan perkataan yang berpadanan.</li>
        <li><b>Panjang ayat</b>. Selepas ayat yang panjang, ayat pendek mendarat dengan kuat. Roosevelt: “Hostilities exist.”</li>
        <li><b>Soalan retorik</b> membuat pembaca menjawab. Emerson: “Is it so bad then to be misunderstood?” Beliau menjawab dengan senarai orang yang disalah faham: Pythagoras, Socrates, Jesus, Luther, Copernicus, Galileo, Newton.</li>
        <li><b>Susunan songsang</b> meletakkan berat di tempat yang tidak dijangka. Roosevelt: “But always will our whole Nation remember the character of the onslaught against us.”</li>
      </ul>
      <p>Dalam peperiksaan, jangan berhenti pada menamakan peranti itu. Katakan apa yang corak itu lakukan: berat yang sama, pengumpulan, kontras, penekanan.</p>`,
    cam: { target: [ST.parallel + 0.2, 2.4, 0], az: -6, el: 14, dist: 62 }, lit: 'repeat', look: {}, scene: 'parallel',
    fig: "Lima frasa, satu bentuk",
  },
  {
    kicker: "7.B · klausa bebas dan klausa bergantung", title: "Klausa bebas dan klausa bergantung", sub: "apa yang boleh berdiri sendiri, dan apa yang mesti bergantung padanya",
    body: `
      <p class="lede">Penulis menyatakan idea dalam ayat. Ayat terdiri daripada klausa, sekurang-kurangnya satu daripadanya mestilah bebas.</p>
      <p><b>Klausa</b> ialah sekumpulan perkataan dengan subjek dan kata kerja. <b>Klausa bebas</b> boleh berdiri sendiri sebagai ayat. <b>Klausa bergantung</b> juga mempunyai subjek dan kata kerja, tetapi ia bermula dengan perkataan yang membuatnya bersandar pada klausa lain: kata hubung subordinat (<i>although</i>, <i>because</i>, <i>when</i>, <i>if</i>, <i>since</i>, <i>whilst</i>) atau kata ganti relatif (<i>who</i>, <i>which</i>, <i>that</i>). Jika ditanda baca sebagai ayat sendiri, klausa bergantung ialah <b>fragmen</b> (serpihan ayat).</p>
      ${q(M.CLAUSE.full, DOUG)}
      <p>Dalam rajah, “I was gladdened” berdiri sendiri dengan subjek dan kata kerjanya. “Whilst I was saddened” juga mempunyai subjek dan kata kerja, tetapi “whilst” mengaitkannya dengan klausa utama; apabila dilepaskan, ia jatuh. Idea utama ayat itu terletak dalam klausa bebas: apa yang Douglass peroleh, bukan apa yang hilang.</p>
      <p>Empat jenis ayat menyusul:</p>
      <table class="data"><tr><th>jenis</th><th>klausa</th></tr><tr><td>ringkas</td><td>satu bebas</td></tr><tr><td>majmuk</td><td>dua atau lebih bebas</td></tr><tr><td>kompleks</td><td>satu bebas, satu atau lebih bergantung</td></tr><tr><td>majmuk-kompleks</td><td>dua atau lebih bebas, satu atau lebih bergantung</td></tr></table>
      <p>Kursus ini meminta anda membaca dan menganalisis struktur klausa yang kompleks; ia tidak menjangka anda menulisnya dalam esei bermasa. Ayat yang jelas mendapat markah; yang berbunga-bunga tidak, kecuali jika ia menjadikan analisis lebih baik.</p>`,
    cam: { target: [ST.clauses, 1.8, 0], az: -10, el: 14, dist: 46 }, lit: 'dependent', look: {}, scene: 'clauses',
    fig: "Satu berdiri, satu tergantung",
  },
  {
    kicker: "7.B · koordinasi dan subordinasi", title: "Koordinasi dan subordinasi", sub: "idea yang setara, dan idea utama dengan syaratnya",
    body: `
      <p class="lede">Subordinasi dan koordinasi digunakan untuk menyatakan hubungan yang dimaksudkan antara idea dalam sesuatu ayat.</p>
      <p><b>Koordinasi</b> menyambung klausa yang sama taraf, dengan kata hubung koordinat (<i>for, and, nor, but, or, yet, so</i>) atau koma bertitik. Penulis kerap menggunakannya untuk menggambarkan keseimbangan atau kesetaraan antara idea. <b>Subordinasi</b> menjadikan satu klausa bergantung pada klausa lain. Penulis kerap menggunakannya untuk menggambarkan ketidakseimbangan atau ketidaksetaraan: klausa bebas membawa idea utama, klausa bergantung membawa syarat, sebab, masa atau konsesinya.</p>
      <p>Rajah meletakkan dua klausa, ditulis untuk Atlas, di atas alas, dan memberi idea utama topi merah:</p>
      <ul>${M.BAL_STATES.map(b => `<li>“${b.text}” Idea utama: ${b.main}.</li>`).join('')}</ul>
      <p>Fakta yang sama, tiga hujah. Yang pertama adil kepada kedua-duanya. Yang kedua menenangkan. Yang ketiga memberi amaran. Klausa mana yang utama memberitahu pembaca apa yang penulis mahu dipercayai.</p>
      <p>Paine mengimbangi: “Tyranny, like hell, is not easily conquered; yet we have this consolation with us, that the harder the conflict, the more glorious the triumph.” Tiada separuh yang menang; kesukaran dan hiburan dipegang bersama, itulah suasana yang beliau perlukan daripada askar. Douglass mensubordinasikan: kehilangan gurunya terletak dalam klausa “whilst”, pengajaran yang diambilnya daripadanya dalam klausa utama.</p>`,
    cam: { target: [ST.balance, 3.0, 0], az: -8, el: 12, dist: 46 }, lit: 'main', look: {}, scene: 'balance',
    fig: "Klausa mana yang lebih tinggi",
  },
  {
    kicker: "7.B · menyusun untuk penekanan", title: "Penempatan: ayat periodik dan kumulatif", sub: "di mana klausa utama diletakkan, dan di mana ayat mendarat",
    body: `
      <p class="lede">Susunan klausa, frasa dan perkataan dalam ayat boleh menekankan idea, begitu juga susunan ayat dalam teks.</p>
      <p>Hujung ayat ialah kedudukan tekanannya: apa yang datang terakhir ialah apa yang dibawa pergi oleh pembaca. Rajah memindahkan bahagian yang sama, ditulis untuk Atlas, antara dua susunan:</p>
      <ul>
        <li><b>Ayat periodik</b> menahan klausa utama hingga ke akhir: “Through three days of rain, against every forecast, while the town slept, the dam held.” Butirannya membina debaran; klausa utama melepaskannya.</li>
        <li>Ayat <b>kumulatif</b> (longgar) menyatakan klausa utama dahulu dan membiarkan butiran bertimbun selepasnya: “The dam held through three days of rain, against every forecast, while the town slept.”</li>
      </ul>
      <p>Mesej perang Roosevelt menggunakan susunan periodik untuk menjadikan kemenangan perkataan terakhir:</p>
      ${q("No matter how long it may take us to overcome this premeditated invasion, the American people in their righteous might will win through to absolute victory.", FDR41)}
      <p>Ucapan perasmian Kennedy menggunakan susunan kumulatif untuk memerihalkan satu generasi, satu frasa demi satu frasa:</p>
      ${q("Let the word go forth from this time and place, to friend and foe alike, that the torch has been passed to a new generation of Americans—born in this century, tempered by war, disciplined by a hard and bitter peace, proud of our ancient heritage …", JFK)}
      <p>Logik yang sama berfungsi merentas ayat. Emerson menamatkan perenggan pada ayatnya yang paling pendek dan paling mudah dipetik: “To be great is to be misunderstood.” Letakkan idea yang anda mahu diingati di hujung ayat dan di hujung perenggan.</p>`,
    cam: { target: [ST.order + 0.4, 1.4, 0], az: -6, el: 18, dist: 62 }, lit: 'mainclause', look: {}, scene: 'order',
    fig: "Klausa utama, terakhir atau pertama",
  },
  {
    kicker: "7.C · tanda baca yang menyambung", title: "Tanda baca yang menunjukkan hubungan", sub: "koma bertitik, noktah bertindih, sengkang, koma",
    body: `
      <p class="lede">Penulis menggunakan tanda baca secara strategik untuk menunjukkan hubungan antara idea dalam ayat. Antara dua klausa, tanda itu ialah dakwaan tentang bagaimana keduanya berkaitan.</p>
      ${jointTable}
      <p>Rajah menyambung empat pasangan klausa sebenar, satu tanda setiap satu:</p>
      <ul>${J.map(j => `<li><b>${j.mark}</b>: “${j.a}${j.sign === '—' ? '—' : `${j.sign} `}${j.b} …” (${j.who})</li>`).join('')}</ul>
      <p>Noktah bertindih Paine ialah janji yang ditepati: klausa selepasnya menerangkan mengapa apa yang kita dapat dengan murah kita hargai dengan ringan. Sengkang Roosevelt melontarkan berat kepada tiga kata sifat selepasnya. Koma bertitik mengatakan kedua-dua klausa rakan kongsi yang setara; “yet” Paine kemudian memalingkan yang kedua menentang yang pertama.</p>
      <p>Noktah bertindih juga boleh memperkenalkan senarai atau siri, dan Paine menimbunnya untuk kekuatan:</p>
      ${q("I call not upon a few, but upon all: not on this state or that state, but on every state: up and help us; lay your shoulders to the wheel …", PAINE)}
      <p>Dua kesilapan yang perlu dielakkan dalam penulisan anda sendiri: <b>sambungan koma</b> (comma splice), dua klausa bebas disambung dengan koma sahaja (“The bridge is old, it is safe”); dan koma bertitik sebelum klausa bergantung (“The bridge is safe; although it is old”). Betulkan yang pertama dengan koma bertitik, noktah, atau koma dan kata hubung; betulkan yang kedua dengan koma.</p>`,
    cam: { target: [ST.joints - 0.5, 4.2, 0], az: -6, el: 10, dist: 54 }, lit: 'colon', look: {}, scene: 'joints',
    fig: "Empat sambungan antara klausa",
  },
  {
    kicker: "7.C · penyampuk dan penekanan", title: "Tanda kurung, sengkang dan tanda lain", sub: "sampingan, tanda petikan, huruf condong dan huruf besar",
    body: `
      <p class="lede">Tanda baca (koma, noktah bertindih, koma bertitik, sengkang, tanda sempang, tanda kurung, tanda petikan atau tanda akhir) memajukan tujuan penulis dengan menjelaskan, menyusun, menekankan, menunjukkan tujuan, menambah maklumat atau menyumbang kepada nada.</p>
      <p><b>Unsur parentetikal</b>, walaupun tidak penting untuk memahami apa yang diperihalkannya, mencelah ayat untuk memberi maklumat tambahan yang boleh memenuhi keperluan khalayak atau memajukan tujuan penulis. Ujiannya: angkat sampingan itu keluar dan ayat masih berdiri. Rajah melakukannya dengan ayat yang ditulis untuk Atlas, kemudian meletakkan semula sampingan itu dengan tiga cara:</p>
      <ul>${M.PAREN.marks.map(m => `<li><b>${m.name}</b>: ${m.loud}</li>`).join('')}</ul>
      <p>“The new law, passed without a hearing, takes effect today” memaklumkan. “The new law—passed without a hearing—takes effect today” menuduh.</p>
      <p>Paine menggunakan hampir setiap alat dalam satu ayat:</p>
      ${q("Britain, with an army to enforce her tyranny, has declared that she has a right (not only to TAX) but “to BIND us in ALL CASES WHATSOEVER,” and if being bound in that manner, is not slavery, then is there not such a thing as slavery upon earth.", PAINE)}
      <p>Koma mengasingkan tentera; tanda kurung mengasingkan cukai, seolah-olah ia kezaliman yang lebih kecil; tanda petikan menunjukkan bahawa “to bind us in all cases whatsoever” ialah bahasa Parlimen sendiri (Declaratory Act 1766), jadi tuduhan itu dibuat dengan kata-kata Britain; huruf besar menjeritkannya.</p>
      <p>Sesetengah ciri reka bentuk, seperti huruf condong atau tebal, mencipta penekanan. Thoreau mencondongkan dua perkataan untuk membuat keraguan kedengaran lembut dan bermaksud sebaliknya: kebanyakan lelaki “have <i>somewhat hastily</i> concluded that it is the chief end of man here to ‘glorify God and enjoy him forever.’” Tanda akhir turut membawa nada: “Simplicity, simplicity, simplicity!”</p>`,
    cam: { target: [ST.paren, 1.8, 0], az: -8, el: 16, dist: 46 }, lit: 'aside', look: {}, scene: 'paren',
    fig: "Sampingan, diangkat keluar dan diletakkan semula",
  },
  {
    kicker: "8.C · tatabahasa dan mekanik", title: "Tatabahasa dan mekanik untuk kejelasan", sub: "pengubah, persetujuan, rujukan dan bentuk selari",
    body: `
      <p class="lede">Grammar and mechanics that follow established conventions of language enable clear communication. An error is a place where the reader has to stop and guess.</p>
      <p><b>Modifiers</b>, whether words, phrases or clauses, qualify, clarify or specify information about the thing with which they are associated. To reduce ambiguity, modifiers should be placed closest to the word, phrase or clause they are meant to modify. The figure shows a sentence written for Atlas:</p>
      <ul>
        <li><b>Dangling</b>: “Rushing to class, my phone fell out of my bag.” The opening phrase attaches to the first noun after it, so the phone was rushing.</li>
        <li><b>Fixed</b>: “Rushing to class, I dropped my phone.” The person who rushed comes right after the phrase.</li>
        <li><b>Misplaced</b>: “The council only approved the park on Tuesday” could mean it did nothing else, or approved nothing else, or did so on no other day. Put <i>only</i> beside what it limits: “approved only the park.”</li>
      </ul>
      <p>The other conventions the exam tests:</p>
      <ul>
        <li><b>Subject–verb agreement</b>, across words in between: “The list of demands <i>was</i> long,” not “were” (the subject is <i>list</i>).</li>
        <li><b>Pronoun reference</b>: “When the mayor met the senator, she agreed” leaves two candidates for <i>she</i>. Name the person.</li>
        <li><b>Parallel form</b>: items in a series take the same grammatical form. “The plan saves money, cuts traffic, and it would be popular” breaks the pattern; “saves money, cuts traffic, and wins votes” keeps it.</li>
        <li><b>Sentence boundaries</b>: no fragments, no comma splices (see the page on punctuation that shows relationships).</li>
      </ul>`,
    cam: { target: [ST.modifier, 2.4, 0], az: -6, el: 16, dist: 46 }, lit: 'modifier', look: {}, scene: 'modifier',
    fig: "Pengubah menemui kata namanya",
  },
  {
    kicker: "8.A · gaya anda sendiri", title: "Menulis dengan gaya", sub: "perkataan, perbandingan dan ayat yang sesuai dengan hujah anda",
    body: `
      <p class="lede">The writing skills turn the reading skills around: strategically use words, comparisons and syntax to convey a specific tone or style in an argument, and write sentences that clearly convey ideas and arguments.</p>
      <p><b>Words.</b> Choose for denotation first, then connotation, then effect on this audience. A student draft, written for Atlas, arguing for a later school start to the school board: “The board’s ridiculous schedule is torturing students.” The connotations are strong and the audience is the board: it will stop listening. “The current schedule costs students sleep they need” makes the same claim in words the board can accept. Precise words also do the arguing: “costs sleep” is a claim you can support; “torturing” is one you cannot.</p>
      <p><b>Comparisons.</b> Use one the audience already shares, and only when it carries a quality your argument needs. Comparing a first-period class to “a meeting at 3 a.m.” works for a board of adults who work days.</p>
      <p><b>Sentences.</b> Put each main idea in an independent clause. Subordinate what is background or concession (“Although later start times cost money to schedule buses, …”). Use coordination when two ideas really are equal. End sentences and paragraphs on the point you want remembered.</p>
      <p><b>In your essays.</b> When you analyze a writer’s style (Question 2, rhetorical analysis), every observation needs three parts: the choice (quoted), its effect, and how that effect serves the writer’s purpose with that audience. “Douglass shifts from warm to bitter diction at ‘But, alas!’ so that his readers watch slavery corrupt a kind woman, and see that it harms the enslaver too.” Naming a device without the purpose earns little.</p>`,
    cam: { target: [ST.precise + 1, 2.6, 0], az: 12, el: 22, dist: 52 }, lit: 'readings', look: {}, scene: 'precise',
    fig: "Memilih perkataan yang menyampaikannya",
  },
  {
    kicker: "7.A · soalan membaca", title: "Soalan membaca tentang gaya", sub: "“the shift in tone”, “the parallel structure emphasizes”",
    body: `
      <p class="lede">Bahagian I mempunyai ${E.mcq} soalan dalam ${E.minutes} minit, ${E.reading} daripadanya tentang petikan bacaan. Soalan gaya menunjuk anda kepada satu perkataan, satu ayat atau satu corak dan bertanya apa yang dilakukannya.</p>
      <p>Batang soalan yang lazim:</p>
      <ul>
        <li>“The writer’s use of the word ‘___’ (line 12) primarily serves to …”</li>
        <li>“The shift in tone in the third paragraph reflects …”</li>
        <li>“The parallel structure of lines 20–23 emphasizes …”</li>
        <li>“In context, lines 30–34 (‘…’) could be used to support which claim about the writer’s tone?”</li>
        <li>“The writer places the dependent clause at the beginning of the sentence most likely to …”</li>
      </ul>
      <p>Satu kaedah:</p>
      <ol>
        <li><b>Cari dan baca semula ayat di sekelilingnya.</b> Konotasi sesuatu perkataan dan makna sesuatu peralihan bergantung pada konteks.</li>
        <li><b>Namakan sendiri pilihan itu</b> sebelum anda melihat pilihan jawapan: “warm diction turning dark”, “three parallel clauses”, “a concession first”.</li>
        <li><b>Kaitkan dengan tujuan.</b> Jawapan yang betul menamakan fungsi dalam petikan ini: ia menekankan, mengontraskan, mengakui, menuduh.</li>
      </ol>
      <p>Cara jawapan salah dibina: huraian yang benar dengan fungsi yang salah; perkataan nada yang terlalu melampau untuk bukti (<i>furious</i> apabila teks itu <i>disappointed</i>); separuh betul (bahagian pertama peralihan tetapi bukan yang kedua); dakwaan yang tidak pernah dibuat oleh petikan.</p>`,
    cam: { target: [ST.shift - 0.4, 2.2, 0], az: 10, el: 20, dist: 58 }, lit: 'toneline', look: {}, scene: 'shift',
    fig: "Di mana sikap berubah",
  },
  {
    kicker: "8.A · soalan penulisan", title: "Soalan penulisan tentang gaya", sub: "“which version best”, “which punctuation”",
    body: `
      <p class="lede">${E.writing} soalan lain dalam Bahagian I memberi anda draf pelajar, dengan ayat bernombor, dan meminta anda menyemaknya seperti yang dilakukan penulis.</p>
      <p>Batang soalan yang lazim:</p>
      <ul>
        <li>“In sentence 4 (reproduced below), which of the following versions of the underlined text best conveys the writer’s concern … ?” dengan “(as it is now)” sebagai pilihan (A).</li>
        <li>“The writer wants to combine sentences 6 and 7. Which version best shows that the second idea is a result of the first?”</li>
        <li>“Which choice most effectively maintains the formal tone of the passage?”</li>
        <li>“The writer wants to emphasize the final example. Which punctuation …?”</li>
      </ul>
      <p>Satu kaedah, seperti rajah mencuba setiap versi dalam ruang itu:</p>
      <ol>
        <li><b>Baca matlamat dalam batang soalan dahulu.</b> Setiap soalan menyatakannya: nada, hubungan, penekanan, tujuan. Itulah satu-satunya ujian yang penting; keempat-empat versi mungkin betul dari segi tatabahasa.</li>
        <li><b>Uji setiap versi terhadap matlamat.</b> Versi yang mengatakan terlalu banyak (menambah dakwaan) atau terlalu sedikit (kehilangan hubungan) gagal, walaupun ia terbaca baik.</li>
        <li><b>Pertimbangkan “(as it is now)”.</b> Ia pilihan sebenar, dan kadangkala yang asal ialah versi terbaik.</li>
        <li><b>Padankan dengan draf.</b> Versi yang betul sesuai dengan khalayak, daftar bahasa dan aliran penaakulan penulis.</li>
      </ol>`,
    cam: { target: [ST.slot, 1.2, 1.4], az: -6, el: 30, dist: 44 }, lit: 'versions', look: {}, scene: 'slot',
    fig: "Versi yang sesuai",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cyc = (s, k, n) => M.cycle(s, k, n).k;
export const PLATES = {
  sentence: { text: "Satu ayat, ditulis untuk Atlas: klausa bergantung, koma dan klausa bebas.", facts: s => [['now', M.rowStep(M.U(s, 'row'))]] },
  depclause: { text: "Klausa bergantung: subjek dan kata kerja (“the debate ended”), tetapi “after” membuatnya bersandar pada klausa utama. Ia boleh diletakkan di awal atau di akhir.", facts: () => [['words', M.ROW.dep.join(' ')]] },
  word: { text: "Pilihan kata: perbuatan yang sama, dua sikap. “Approved” neutral; “forced through” menuduh.", facts: s => [['now', M.rowU(M.U(s, 'row')).flip > 0.5 ? M.ROW.swap : M.ROW.main[M.ROW.at]]] },
  rowcomma: { text: "Koma selepas klausa bergantung pembukaan menandakan tempat ia berakhir dan klausa utama bermula.", facts: s => [['shown', M.rowU(M.U(s, 'row')).comma > 0.5 ? "ya: klausa datang dahulu" : "tidak: klausa datang terakhir"]] },
  scale: { text: "Skala konotasi, daripada negatif melalui neutral kepada positif. Kedudukan ialah penilaian pembaca; susunanlah yang penting.", facts: () => M.SCALE.map(w => [w.w, M.feel(w.c)]) },
  denotation: { text: "Denotasi: makna kamus yang dikongsi kelima-lima perkataan.", facts: () => [['meaning', M.DENOTE]] },
  cards: { text: "Lima perkataan, satu denotasi. Setiap satu membawa sikap yang berbeza terhadap orang yang diperihalkan.", facts: () => [['words', M.SCALE.map(w => w.w).join(', ')]] },
  pointer: { text: "Perkataan yang sedang ditimbang, dan di mana konotasinya terletak.", facts: s => { const w = M.SCALE[cyc(s, 'scale', M.SCALE.length)]; return [['word', w.w], ['connotation', M.feel(w.c)]]; } },
  psentence: { text: "Ayat yang ditulis untuk Atlas, dengan kata kerjanya terbuka.", facts: () => [['frame', `${M.PRECISE.before} ___ ${M.PRECISE.after}`]] },
  verb: { text: "Kata kerja. Yang kabur membiarkan pembaca memilih antara bacaan; yang tepat memilih untuk mereka.", facts: s => { const v = M.PRECISE.verbs[cyc(s, 'precise', M.PRECISE.verbs.length)]; return [['verb', v.w], ['readings', `${v.n.length} of ${M.PRECISE.readings.length}`]]; } },
  readings: { text: "Apa yang pembaca mungkin anggap sebagai makna ayat itu.", facts: () => M.PRECISE.readings.map((r, i) => [`${i + 1}`, r]) },
  balance: { text: "Neraca untuk nada: konotasi positif di satu sisi, negatif di sisi lain. Condongannya ialah sikap, seperti yang dinilai pembaca.", facts: s => { const n = M.toneN(M.U(s, 'tone')); return [['weighed', `${n} of ${M.TONE_W.length}`], ['net', `${M.toneNet(n)}`]]; } },
  positive: { text: "Perkataan dengan konotasi positif dalam ucapan perasmian pertama Roosevelt: truth, boldness, endurance, revival.", facts: () => M.TONE_W.filter(t => t.v > 0).map(t => ['', t.w]) },
  negative: { text: "Perkataan dengan konotasi negatif: apa yang Roosevelt namakan untuk ditolak.", facts: () => M.TONE_W.filter(t => t.v < 0).map(t => ['', t.w]) },
  passage: { text: "Tujuh ayat daripada Narrative Douglass, bab VI, setiap blok sepanjang ayatnya (sesetengah ayat di antaranya ditinggalkan).", facts: s => { const k = Math.min(M.SHIFT.length - 1, Math.floor(M.shiftU(M.U(s, 'shift')) * M.SHIFT.length)); return [['reading', `sentence ${k + 1}`], ['', M.SHIFT[k].t]]; } },
  hinge: { text: "“But, alas!”: ayat tempat nada berubah daripada kekaguman kepada kesedihan dan tuduhan.", facts: () => [['sentence', `${M.HINGE + 1} of ${M.SHIFT.length}`], ['', M.SHIFT[M.HINGE].t]] },
  toneline: { text: "Nada seperti yang didengar pembaca, hangat di atas garis dan gelap di bawah. Penilaian pembaca, dilukis.", facts: () => [["sebelum pusingan", "mengagumi, hangat"], ['after', "pahit, berduka"]] },
  cmpbase: { text: "Dua perkara bersebelahan: subjek penulis dan sesuatu yang sudah diketahui khalayak.", facts: s => { const c = C[cyc(s, 'compare', C.length)]; return [['subject', c.a], ['familiar', c.b]]; } },
  subject: { text: "Subjek: apa yang penulis mahu khalayak lihat secara berbeza.", facts: s => [['now', C[cyc(s, 'compare', C.length)].a]] },
  image: { text: "Perkara yang biasa: sifatnya, dan perasaan khalayak tentangnya, ialah apa yang berpindah.", facts: s => [['now', C[cyc(s, 'compare', C.length)].b]] },
  bridge: { text: "Perbandingan itu sendiri: simile mengatakan like, metafora mengatakan is, analogi membawa seluruh hubungan merentas.", facts: s => { const c = C[cyc(s, 'compare', C.length)]; return [['kind', c.name], ['', `“${c.text}”`], ['source', c.who]]; } },
  parallel: { text: "Struktur selari: lima frasa dalam satu bentuk tatabahasa, kata kerja + “any” + kata nama.", facts: () => M.PAR.map((g, i) => [`${i + 1}`, g.join(' ')]) },
  repeat: { text: "Perkataan yang diulang “any”: ia menjadikan komitmen tanpa had.", facts: () => [['times', `${M.PAR.length}`]] },
  chiasmus: { text: "Antitesis dalam susunan terbalik (kiasmus): “your country” dan “you” bertukar tempat.", facts: () => [['first', M.CHI.a.join(' ')], ['second', M.CHI.b.join(' ')]] },
  ground: { text: "Berdiri sendiri: apa yang mesti dapat dilakukan oleh sesuatu ayat.", facts: () => [['needs', "sekurang-kurangnya satu klausa bebas"]] },
  independent: { text: "Klausa bebas: subjek dan kata kerja, dan tiada apa yang membuatnya bersandar pada klausa lain. Ia boleh menjadi ayat sendiri.", facts: () => [['clause', M.CLAUSE.main.join(' ')]] },
  dependent: { text: "Klausa bergantung: subjek dan kata kerja, tetapi “whilst” membuatnya bergantung pada klausa utama. Sendirian, ia ialah fragmen.", facts: s => { const p = M.clauseU(M.U(s, 'clauses')); return [['clause', M.CLAUSE.dep.join(' ')], ['now', p.drop > 0.5 && p.back < 0.5 ? "dilepaskan: satu fragmen" : 'attached']]; } },
  pedestals: { text: "Berapa berat setiap klausa dalam ayat: sama di bawah koordinasi, tidak sama di bawah subordinasi.", facts: s => [['now', M.BAL_STATES[cyc(s, 'balance', M.BAL_STATES.length)].text]] },
  clausepair: { text: "Dua idea bebas, ditulis untuk Atlas.", facts: () => [['first', M.BAL.a], ['second', M.BAL.b]] },
  main: { text: "Idea utama: klausa yang paling ditegaskan oleh ayat. Di bawah subordinasi ia ialah klausa bebas.", facts: s => [["idea utama", M.BAL_STATES[cyc(s, 'balance', M.BAL_STATES.length)].main]] },
  conj: { text: "Perkataan penyambung: kata hubung koordinat mengekalkan klausa setara; yang subordinat mengatur tarafnya.", facts: () => [['coordinating', "for, and, nor, but, or, yet, so"], ['subordinating', "although, because, when, if, since, while"]] },
  orderline: { text: "Ayat dari perkataan pertama hingga terakhir. Hujung ialah kedudukan tekanan.", facts: s => [['order', M.orderW(M.U(s, 'order')) < 0.5 ? 'periodic' : 'cumulative']] },
  mainclause: { text: "Klausa utama, klausa bebas. Di akhir, ia pelepasan; di awal, ia kerangka untuk apa yang menyusul.", facts: () => [['clause', M.ORDER.main]] },
  modifiers: { text: "Pengubah: dua frasa dan satu klausa bergantung, menambah butiran.", facts: () => M.ORDER.mods.map((m, i) => [`${i + 1}`, m]) },
  jbase: { text: "Empat ayat, masing-masing dua bahagian disambung dengan tanda yang berbeza.", facts: () => J.map(j => [j.mark, j.who]) },
  ...Object.fromEntries(J.map(j => [j.key, { text: `${j.mark}: ${j.job}.`, facts: () => [['before', j.a], ['after', j.b], ['writer', j.who]] }])),
  host: { text: "Ayat tanpa sampingannya, ditulis untuk Atlas: masih lengkap.", facts: () => [['sentence', [...M.PAREN.before, ...M.PAREN.after].join(' ')]] },
  aside: { text: "Unsur parentetikal: maklumat tambahan yang mencelah ayat. Tidak penting, tetapi boleh memenuhi keperluan khalayak atau memajukan tujuan.", facts: () => [['aside', M.PAREN.aside.join(' ')]] },
  pmarks: { text: "Tanda yang mengasingkan sampingan. Perkataan sama, kelantangan berbeza.", facts: s => { const m = M.PAREN.marks[M.parenU(M.U(s, 'paren')).k]; return [['now', m.name], ['effect', m.loud]]; } },
  modifier: { text: "Pengubah: frasa pembukaan memerihalkan kata nama pertama yang menyusulinya. Letakkan perkara yang diperihalkan tepat selepasnya.", facts: s => [['phrase', M.MOD.mod], ["melekat pada", M.modU(M.U(s, 'modifier')).fix < 0.5 ? M.MOD.bad[0] : M.MOD.good[0]]] },
  dangling: { text: "Versi tergantung: frasa itu mendarat pada telefon.", facts: () => [['sentence', `Rushing to class, ${M.MOD.bad.join(' ')}.`]] },
  fixed: { text: "Versi dibetulkan: orang yang bergegas datang tepat selepas frasa itu.", facts: () => [['sentence', `Rushing to class, ${M.MOD.good.join(' ')}.`]] },
  slotsentence: { text: "Ayat daripada draf pelajar, dengan bahagian bergaris bawahnya terbuka untuk semakan.", facts: () => [['test', "matlamat yang dinyatakan soalan"]] },
  versions: { text: "Empat versi. Hanya satu yang melakukan apa yang soalan minta; yang lain mengatakan terlalu banyak atau terlalu sedikit.", facts: s => { const i = [0, 1, 3, 2][M.slotAt(s).k]; return [['trying', `(${'ABCD'[i]})`], ['fits', i === M.SLOT.key ? 'yes' : 'no']]; } },
};
