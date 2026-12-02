// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every passage is quoted verbatim from a public-domain text fetched for this chapter (URL beside it);
// sentences without a source were written for Atlas and the page says so. Figure words and weights come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

// a passage, set off, with its source on the line below
const q = (t, who) => `<blockquote>${t}<span class="who">${who}</span></blockquote>`;
const E = M.EXAM, J = M.JOINTS, C = M.COMPARE;
const PAINE = "Thomas Paine, <i>The American Crisis</i>, No. I, Desember 1776";   // https://www.gutenberg.org/cache/epub/3741/pg3741.txt
const DOUG = "Frederick Douglass, <i>Narrative of the Life of Frederick Douglass</i>, 1845, bab VI";   // https://www.gutenberg.org/cache/epub/23/pg23.txt
const FDR33 = "Franklin D. Roosevelt, first inaugural address, March 4, 1933";   // https://www.presidency.ucsb.edu/documents/inaugural-address-8
const FDR41 = "Franklin D. Roosevelt, pidato di hadapan Kongres, 8 Desember 1941";   // https://www.presidency.ucsb.edu/documents/address-congress-requesting-declaration-war-with-japan
const JFK = "John F. Kennedy, inaugural address, January 20, 1961";   // https://www.presidency.ucsb.edu/documents/inaugural-address-2
const EMER = "Ralph Waldo Emerson, “Self-Reliance,” 1841";   // https://www.gutenberg.org/cache/epub/2944/pg2944.txt
const WALDEN = "Henry David Thoreau, <i>Walden</i>, 1854";   // https://www.gutenberg.org/cache/epub/205/pg205.txt
const SWIFT = "Jonathan Swift, <i>A Modest Proposal</i>, 1729";   // https://www.gutenberg.org/cache/epub/1080/pg1080.txt
const scaleTable = `<table class="data"><tr><th>kata</th><th>konotasi</th></tr>${M.SCALE.map(s => `<tr><td>${s.w}</td><td>${M.feel(s.c)}</td></tr>`).join('')}</table>`;
const jointTable = `<table class="data"><tr><th>tanda baca</th><th>apa yang dikatakannya tentang kedua bagian</th></tr>${J.map(j => `<tr><td>${j.mark} (${j.sign.trim()})</td><td>${j.job}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 4", title: 'Style', sub: "diksi, perbandingan, sintaksis, dan tanda baca",
    body: `
      <p class="lede">Two writers can make the same claim and sound nothing alike. The difference is <b>style</b>: the mix of word choice, syntax and conventions a writer uses.</p>
      <p>The figure runs one sentence, written for Atlas, through all three. A single word changes, “approved” to “forced through”, and the council goes from doing its job to bullying. The dependent clause moves from the front to the back. The comma marks where the opening clause ends, and goes when the clause moves.</p>
      <p>The course frames every one of these as a choice. Its enduring understanding for style: the rhetorical situation informs the strategic stylistic choices that writers make. A writer picks a word, a comparison or a sentence shape because of the audience, the purpose and the moment. Your job, reading, is to explain the choice by its effect on that audience; writing, it is to make choices that serve your own purpose.</p>
      <p>This chapter covers the four style skills in order: word choice and comparisons, clauses and how they combine, and grammar and punctuation.</p>
      <p>On the exam, style is two of the eight skill categories in the multiple-choice section: ${E.stlRead} of it reading style, ${E.stlWrite} writing style. In the essays, analysis of style is part of row B, and row C (sophistication) can be earned by “employing a style that is consistently vivid and persuasive.”</p>`,
    cam: { target: [ST.row, 1.4, 0], az: -8, el: 18, dist: 46 }, lit: 'word', look: {}, scene: 'row',
    fig: "Satu kalimat, tiga jenis pilihan",
  },
  {
    kicker: "7.A · denotasi dan konotasi", title: "Diksi: apa arti sebuah kata, dan apa yang diisyaratkannya", sub: "denotasi, konotasi, dan kesan pembaca tentang penulis",
    body: `
      <p class="lede">Kata memiliki <b>denotasi</b>, yaitu arti kamusnya, dan <b>konotasi</b>, yaitu perasaan dan asosiasi yang menyertainya.</p>
      <p>Gambar menempatkan lima kata dengan satu denotasi (${M.DENOTE}) pada sebuah skala. Menyebut seseorang thrifty berarti memujinya; menyebutnya stingy berarti menuduhnya atas kebiasaan yang sama. Letak sebuah kata adalah penilaian pembaca, tetapi urutannya tidak diragukan:</p>
      ${scaleTable}
      <p><b>Diksi</b> adalah pilihan kata penulis. Paine membuka makalah <i>Crisis</i> pertamanya, yang ditulis saat tentara Washington mundur melintasi New Jersey, dengan dua frasa terkenal:</p>
      ${q("THESE are the times that try men’s souls. The summer soldier and the sunshine patriot will, in this crisis, shrink from the service of their country; but he that stands it now, deserves the love and thanks of man and woman.", PAINE)}
      <p>Secara denotasi, summer soldier adalah orang yang bertugas di musim panas. Konotasinyalah yang bekerja: orang yang bertugas hanya ketika mudah. “Sunshine patriot” mengatakan hal yang sama tentang patriotisme, dan “shrink” membuat mundurnya pasukan tampak kecil dan pengecut.</p>
      <p>Revisi memperlihatkan diksi dengan paling jelas. Arsip Nasional menyimpan draf ketikan Roosevelt untuk pesan perangnya: baris pertamanya berbunyi “a date which will live in world history.” Ia mengubahnya dengan tulisan tangan. Pidato yang ia sampaikan:</p>
      ${q("Yesterday, December 7, 1941—a date which will live in infamy—the United States of America was suddenly and deliberately attacked by naval and air forces of the Empire of Japan.", FDR41)}
      <p>Kedua versi menyatakan bahwa tanggal itu akan diingat. Hanya “infamy” yang mengatakan bahwa tanggal itu akan diingat karena aib, dan menimpakan aib itu pada Jepang.</p>`,
    cam: { target: [ST.scale, 1.2, 0], az: -6, el: 18, dist: 50 }, lit: 'pointer', look: {}, scene: 'scale',
    fig: "Satu makna, lima perasaan",
  },
  {
    kicker: "7.A · kata deskriptif dan kata yang tepat", title: "Kata deskriptif dan kata yang tepat", sub: "pewatas yang memihak; kata yang menyisakan satu penafsiran",
    body: `
      <p class="lede">Kata deskriptif, seperti adjektiva dan adverbia, melakukan dua hal sekaligus: membatasi atau mewatasi apa yang dijelaskannya, dan menyampaikan sudut pandang penulis terhadapnya.</p>
      <p>Roosevelt bisa saja mengatakan Pearl Harbor diserang. Ia mengatakan bahwa Pearl Harbor diserang “suddenly and deliberately.” “Suddenly” menggambarkan; “deliberately” menuduh. Kemudian dalam pidato yang sama ia meminta Kongres menyatakan perang “since the unprovoked and dastardly attack by Japan.” Dua adjektiva menentukan makna moral peristiwa itu sebelum Kongres memberi suara.</p>
      <p>Pilihan kata yang <b>tepat</b> mengurangi kebingungan dan dapat membantu audiens menangkap sudut pandang penulis. Kata yang kabur membiarkan pembaca memilih di antara beberapa makna; kata yang tepat memilihkannya untuk mereka. Gambar mencoba tiga kata kerja dalam satu kalimat, ditulis untuk Atlas: “The school ___ phones in class.”</p>
      <ul>${M.PRECISE.verbs.map(v => `<li>“${v.w}”: ${v.n.length === 1 ? "satu penafsiran" : `${v.n.length} readings`} (${v.n.map(i => M.PRECISE.readings[i]).join('; ')})</li>`).join('')}</ul>
      <p>Penulis yang berargumen tentang aturan itu perlu pembacanya tahu aturan yang mana. “Changed” menyembunyikannya; “banned” menyatakannya, dan menyatakan pendirian penulis.</p>
      <p>Saat menganalisis diksi, kutip katanya, jelaskan apa yang diisyaratkannya di luar denotasinya, dan jelaskan apa yang dilakukannya bagi argumen: “deliberately” mengubah serangan menjadi kejahatan, yang menjadikan perang sebuah tanggapan, bukan pilihan.</p>`,
    cam: { target: [ST.precise - 0.3, 2.6, 0], az: -8, el: 16, dist: 58 }, lit: 'verb', look: {}, scene: 'precise',
    fig: "Kata kerja yang kabur, yang tepat",
  },
  {
    kicker: "7.A · nada", title: "Nada: sikap penulis", sub: "dibaca dari pilihan kata dan konotasinya",
    body: `
      <p class="lede"><b>Nada</b> (tone) penulis adalah sikap atau perasaan penulis tentang suatu topik, yang disampaikan lewat pilihan kata dan gaya menulis.</p>
      <p>Pembaca menyimpulkan nada dari pilihan kata, dan terutama dari konotasi positif, negatif, atau lainnya pada kata-kata itu. Roosevelt menjabat pada Maret 1933, saat bank-bank bangkrut di seluruh negeri:</p>
      ${q(M.FDR33, FDR33)}
      <p>Gambar menimbang sembilan kata dan frasanya pada neraca: ${M.TONE_POS} berkonotasi positif (truth, boldness, endurance, revival), ${M.TONE_NEG} berkonotasi negatif (shrinking, terror, paralysis). Balok neraca miring ke arah keyakinan. Itulah nadanya: terus terang dan tegas. Ia menyebut ketakutan itu, lalu menepisnya sebagai “nameless, unreasoning, unjustified.”</p>
      <p>Namai nada dengan kata yang tepat, seperti dalam ujian. Bukan “positive” tetapi <i>resolute</i>, <i>reverent</i>, <i>admiring</i>, <i>urgent</i>; bukan “negative” tetapi <i>indignant</i>, <i>contemptuous</i>, <i>sardonic</i>, <i>grave</i>, <i>wry</i>. Dan sebutkan terhadap apa: Roosevelt yakin akan bangsa itu dan memandang rendah ketakutan.</p>
      <p>Bobot pada gambar adalah penilaian pembaca, bukan pengukuran. Yang membuat klaim tentang nada kuat adalah buktinya: kata-kata yang dikutip, dan apa yang diisyaratkannya.</p>`,
    cam: { target: [ST.tone, 5.0, 0], az: -6, el: 10, dist: 56 }, lit: 'positive', look: {}, scene: 'tone',
    fig: "Kata-kata ditimbang menjadi nada",
  },
  {
    kicker: "7.A · pergeseran nada", title: "Pergeseran nada, dan ironi", sub: "ketika sikap berbalik, dan ketika mengatakan kebalikannya",
    body: `
      <p class="lede">Pergeseran nada penulis dari satu bagian teks ke bagian lain dapat menunjukkan kualifikasi, penyempurnaan, atau pertimbangan ulang penulis atas sudut pandangnya tentang suatu topik.</p>
      <p>Douglass menggambarkan Sophia Auld, nyonya barunya di Baltimore, saat pertama kali ia mengenalnya (beberapa kalimat dihilangkan):</p>
      ${q(`${M.SHIFT.slice(0, M.HINGE).map(s => s.t).join(' … ')}<br><br>${M.SHIFT.slice(M.HINGE).map(s => s.t).join(' ')}`, DOUG)}
      <p>Gambar menarik nada sebagai garis di atas tujuh kalimat itu. Garis itu mula-mula hangat, lalu berbelok pada engselnya, “But, alas!”, dan jatuh. Pergeseran itulah argumennya: perbudakan merusak dirinya. Wajah, suara, dan mata yang sama kembali di kalimat terakhir, masing-masing berubah (“that cheerful eye … that voice … that angelic face”), sehingga pembaca melihat perubahan itu terjadi pada satu orang.</p>
      <p>Carilah pergeseran pada kata seperti <i>but</i>, <i>yet</i>, <i>still</i>, <i>however</i>, pada paragraf baru, dan pada tempat diksi berganti register.</p>
      <p><b>Ironi</b>: penulis dapat memberi isyarat sudut pandang yang kompleks atau ironis lewat pilihan gaya. Ironi dapat muncul dari perbedaan antara sebuah argumen dan harapan atau nilai pembaca. Swift mengusulkan agar kaum miskin Irlandia menjual anak-anak mereka sebagai makanan, dengan suara seorang perencana yang tenang dan berjiwa pelayanan publik:</p>
      ${q("I shall now therefore humbly propose my own thoughts, which I hope will not be liable to the least objection.", SWIFT)}
      <p>“Humbly” dan “not … the least objection” adalah diksi seorang pria yang masuk akal. Usulannya mengerikan. Jurang antara nada yang sopan dan kengeriannya adalah serangannya: terhadap masyarakat yang sudah memperlakukan kaum miskin sebagai komoditas.</p>`,
    cam: { target: [ST.shift - 0.8, 2.2, 0], az: -6, el: 14, dist: 58 }, lit: 'hinge', look: {}, scene: 'shift',
    fig: "Nada berbelok pada “But, alas!”",
  },
  {
    kicker: "7.A · perbandingan", title: "Perbandingan: simile, metafora, analogi", sub: "membawa apa yang diketahui audiens ke apa yang belum diketahuinya",
    body: `
      <p class="lede">Perbandingan menempatkan topik penulis di samping sesuatu yang sudah diketahui audiens, sehingga perasaan audiens terhadap hal yang akrab itu menyeberang.</p>
      <ul>
        <li><b>Simile</b> ${C[0].how}: “${C[0].text}” (${C[0].who}). Gambar membentangkan papan dari neraka ke tirani, dan sifat yang dibawa menyeberang adalah apa yang ingin Paine rasakan oleh pembacanya tentang perang: ini perlawanan terhadap sesuatu yang jahat, dan akan panjang.</li>
        <li><b>Metafora</b> ${C[1].how}: “${C[1].text}, in which the members agree, for the better securing of his bread to each shareholder, to surrender the liberty and culture of the eater” (${C[1].who}). Masyarakat berhenti menjadi komunitas dan menjadi bisnis yang menukar kebebasanmu dengan makan siangmu.</li>
        <li><b>Analogi</b> ${C[2].how}: “${C[2].text} …” (${C[2].who}). Gambar memecah keduanya menjadi pola yang sama berupa bagian-bagian kecil yang tidak mau diam.</li>
      </ul>
      <p>Kursus ini juga memasukkan anekdot ke dalam perbandingan: cerita pendek yang mewakili kasus yang lebih besar.</p>
      <p>Perbandingan yang efektif harus dimiliki bersama dan dipahami audiens agar memajukan tujuan penulis. Pembaca Thoreau pada 1854 mengenal Konfederasi Jerman, perserikatan longgar puluhan negara bagian dengan perbatasan yang berubah-ubah; kebanyakan pembaca masa kini harus mencarinya, dan analogi itu kehilangan daya. Roosevelt pada 1933 bisa mengatakan “the money changers have fled from their high seats in the temple of our civilization” kepada audiens yang mengenal kisah Injil tentang Yesus yang mengusir mereka.</p>
      <p>Untuk menganalisis perbandingan: sebutkan kedua hal itu, sebutkan sifat yang menyeberang, jelaskan mengapa sifat itu melayani tujuan untuk audiens tersebut.</p>`,
    cam: { target: [ST.compare, 2.6, 0], az: -8, el: 14, dist: 54 }, lit: 'bridge', look: {}, scene: 'compare',
    fig: "Apa yang menyeberangi jembatan",
  },
  {
    kicker: "7.A · sintaksis", title: "Sintaksis: panjang, pola, dan urutan", sub: "paralelisme, pengulangan, antitesis, kalimat pendek, pertanyaan",
    body: `
      <p class="lede"><b>Sintaksis</b> adalah penyusunan kata menjadi frasa, klausa, dan kalimat. Seperti diksi, sintaksis membawa nada.</p>
      <ul>
        <li><b>Struktur paralel</b> memberi gagasan yang bobotnya sama bentuk gramatikal yang sama. Kennedy: “we shall pay any price, bear any burden, meet any hardship, support any friend, oppose any foe to assure the survival and the success of liberty” (${JFK}). Pada gambar, kelima frasa adalah lima baris dengan bentuk yang sama. Polanya membuat komitmen terdengar total, dan “any”, yang diulang, membuatnya tanpa batas.</li>
        <li><b>Pengulangan</b> di awal kalimat-kalimat berurutan (anafora) membangun tekanan. Roosevelt, sehari setelah Pearl Harbor: “Last night Japanese forces attacked Hong Kong. Last night Japanese forces attacked Guam. Last night Japanese forces attacked the Philippine Islands.” Setiap kalimat adalah serangan baru; pengulangan menjadikannya satu kampanye.</li>
        <li><b>Antitesis</b> menempatkan gagasan yang berlawanan dalam bentuk paralel. Douglass: “What he most dreaded, that I most desired. What he most loved, that I most hated.” <b>Kiasmus</b> (chiasmus) membalik urutan pada kali kedua: “ask not what your country can do for you—ask what you can do for your country.” Gambar menyilangkan kata-kata yang berpasangan.</li>
        <li><b>Panjang kalimat</b>. Setelah kalimat-kalimat panjang, satu kalimat pendek mendarat dengan keras. Roosevelt: “Hostilities exist.”</li>
        <li><b>Pertanyaan retoris</b> membuat pembaca menjawab. Emerson: “Is it so bad then to be misunderstood?” Ia menjawabnya dengan daftar orang yang disalahpahami: Pythagoras, Socrates, Jesus, Luther, Copernicus, Galileo, Newton.</li>
        <li><b>Urutan terbalik</b> menaruh bobot di tempat yang tak terduga. Roosevelt: “But always will our whole Nation remember the character of the onslaught against us.”</li>
      </ul>
      <p>Pada ujian, jangan berhenti pada menyebut perangkatnya. Jelaskan apa yang dilakukan polanya: bobot setara, penumpukan, kontras, penekanan.</p>`,
    cam: { target: [ST.parallel + 0.2, 2.4, 0], az: -6, el: 14, dist: 62 }, lit: 'repeat', look: {}, scene: 'parallel',
    fig: "Lima frasa, satu bentuk",
  },
  {
    kicker: "7.B · klausa bebas dan klausa terikat", title: "Klausa bebas dan klausa terikat", sub: "apa yang bisa berdiri sendiri, dan apa yang harus bergantung padanya",
    body: `
      <p class="lede">Penulis menyampaikan gagasan dalam kalimat. Kalimat tersusun dari klausa, dan sedikitnya satu harus berupa klausa bebas.</p>
      <p><b>Klausa</b> adalah sekelompok kata dengan subjek dan predikat. <b>Klausa bebas</b> (independent clause) dapat berdiri sendiri sebagai kalimat. <b>Klausa terikat</b> (dependent clause) juga punya subjek dan predikat, tetapi diawali kata yang membuatnya bersandar pada klausa lain: konjungsi subordinatif (<i>although</i>, <i>because</i>, <i>when</i>, <i>if</i>, <i>since</i>, <i>whilst</i>) atau pronomina relatif (<i>who</i>, <i>which</i>, <i>that</i>). Jika diberi tanda baca sebagai kalimat tersendiri, klausa terikat menjadi <b>fragmen</b>.</p>
      ${q(M.CLAUSE.full, DOUG)}
      <p>Pada gambar, “I was gladdened” berdiri di atas kakinya sendiri, dengan subjek dan predikatnya. “Whilst I was saddened” juga punya subjek dan predikat, tetapi “whilst” mengaitkannya pada klausa utama; saat dilepas, ia jatuh. Gagasan utama kalimat ada di klausa bebas: apa yang Douglass peroleh, bukan apa yang ia kehilangan.</p>
      <p>Empat jenis kalimat menyusul:</p>
      <table class="data"><tr><th>jenis</th><th>klausa</th></tr><tr><td>tunggal</td><td>satu klausa bebas</td></tr><tr><td>majemuk</td><td>dua klausa bebas atau lebih</td></tr><tr><td>kompleks</td><td>satu klausa bebas, satu klausa terikat atau lebih</td></tr><tr><td>majemuk-kompleks</td><td>dua klausa bebas atau lebih, satu klausa terikat atau lebih</td></tr></table>
      <p>Kursus ini meminta kamu membaca dan menganalisis struktur klausa yang kompleks; kamu tidak diharapkan menulisnya pada esai berwaktu. Kalimat yang jelas mendapat skor; kalimat yang berbelit tidak, kecuali membuat analisis lebih baik.</p>`,
    cam: { target: [ST.clauses, 1.8, 0], az: -10, el: 14, dist: 46 }, lit: 'dependent', look: {}, scene: 'clauses',
    fig: "Satu berdiri, satu bergantung",
  },
  {
    kicker: "7.B · koordinasi dan subordinasi", title: "Koordinasi dan subordinasi", sub: "gagasan yang setara, dan gagasan utama dengan syaratnya",
    body: `
      <p class="lede">Subordinasi dan koordinasi dipakai untuk menyatakan hubungan yang dimaksudkan antara gagasan dalam sebuah kalimat.</p>
      <p><b>Koordinasi</b> menggabungkan klausa yang setara, dengan konjungsi koordinatif (<i>for, and, nor, but, or, yet, so</i>) atau titik koma. Penulis sering memakainya untuk menggambarkan keseimbangan atau kesetaraan antara gagasan. <b>Subordinasi</b> membuat satu klausa bergantung pada klausa lain. Penulis sering memakainya untuk menggambarkan ketidakseimbangan atau ketidaksetaraan: klausa bebas membawa gagasan utama, klausa terikat membawa syarat, sebab, waktu, atau konsesinya.</p>
      <p>Gambar menempatkan dua klausa, ditulis untuk Atlas, di atas alas, dan memberi gagasan utama tutup merah:</p>
      <ul>${M.BAL_STATES.map(b => `<li>“${b.text}” Gagasan utama: ${b.main}.</li>`).join('')}</ul>
      <p>Fakta sama, tiga argumen. Yang pertama adil bagi keduanya. Yang kedua menenangkan. Yang ketiga memperingatkan. Klausa mana yang utama memberi tahu pembaca apa yang ingin penulis percayai.</p>
      <p>Paine menyeimbangkan: “Tyranny, like hell, is not easily conquered; yet we have this consolation with us, that the harder the conflict, the more glorious the triumph.” Tidak ada paruh yang menang; kesulitan dan penghiburan dipegang bersama, itulah suasana yang ia butuhkan dari para prajurit. Douglass menyubordinasi: kehilangan gurunya berada di klausa “whilst”, pelajaran yang ia ambil darinya di klausa utama.</p>`,
    cam: { target: [ST.balance, 3.0, 0], az: -8, el: 12, dist: 46 }, lit: 'main', look: {}, scene: 'balance',
    fig: "Klausa mana yang lebih tinggi",
  },
  {
    kicker: "7.B · menyusun untuk penekanan", title: "Penempatan: kalimat periodik dan kumulatif", sub: "di mana klausa utama berada, dan di mana kalimat mendarat",
    body: `
      <p class="lede">Penyusunan klausa, frasa, dan kata dalam sebuah kalimat dapat menekankan gagasan, begitu pula penyusunan kalimat dalam sebuah teks.</p>
      <p>Akhir kalimat adalah posisi tekanannya: apa yang datang terakhir adalah apa yang dibawa pergi pembaca. Gambar memindahkan potongan yang sama, ditulis untuk Atlas, di antara dua urutan:</p>
      <ul>
        <li><b>Kalimat periodik</b> menahan klausa utama sampai akhir: “Through three days of rain, against every forecast, while the town slept, the dam held.” Rincian membangun ketegangan; klausa utama melepaskannya.</li>
        <li><b>Kalimat kumulatif</b> (longgar) menyatakan klausa utama lebih dulu dan membiarkan rincian menumpuk sesudahnya: “The dam held through three days of rain, against every forecast, while the town slept.”</li>
      </ul>
      <p>Pesan perang Roosevelt memakai urutan periodik agar kemenangan menjadi kata terakhir:</p>
      ${q("No matter how long it may take us to overcome this premeditated invasion, the American people in their righteous might will win through to absolute victory.", FDR41)}
      <p>Pidato pelantikan Kennedy memakai urutan kumulatif untuk menggambarkan satu generasi, satu frasa demi satu frasa:</p>
      ${q("Let the word go forth from this time and place, to friend and foe alike, that the torch has been passed to a new generation of Americans—born in this century, tempered by war, disciplined by a hard and bitter peace, proud of our ancient heritage …", JFK)}
      <p>Logika yang sama bekerja antarkalimat. Emerson mengakhiri paragraf dengan kalimat terpendek dan paling mudah dikutip: “To be great is to be misunderstood.” Taruh gagasan yang ingin diingat di akhir kalimat dan di akhir paragraf.</p>`,
    cam: { target: [ST.order + 0.4, 1.4, 0], az: -6, el: 18, dist: 62 }, lit: 'mainclause', look: {}, scene: 'order',
    fig: "Klausa utama, di akhir atau di awal",
  },
  {
    kicker: "7.C · tanda baca yang menggabungkan", title: "Tanda baca yang menunjukkan hubungan", sub: "titik koma, titik dua, tanda pisah, koma",
    body: `
      <p class="lede">Penulis memakai tanda baca secara strategis untuk menunjukkan hubungan antargagasan dalam sebuah kalimat. Di antara dua klausa, tanda baca adalah klaim tentang bagaimana keduanya berhubungan.</p>
      ${jointTable}
      <p>Gambar menggabungkan empat pasang klausa nyata, masing-masing dengan satu tanda:</p>
      <ul>${J.map(j => `<li><b>${j.mark}</b>: “${j.a}${j.sign === '—' ? '—' : `${j.sign} `}${j.b} …” (${j.who})</li>`).join('')}</ul>
      <p>Titik dua Paine adalah janji yang ditepati: klausa sesudahnya menjelaskan mengapa apa yang kita dapat dengan murah kita hargai ringan. Tanda pisah Roosevelt melemparkan bobot ke tiga adjektiva sesudahnya. Titik koma mengatakan kedua klausa adalah mitra setara; “yet” Paine lalu membalikkan yang kedua melawan yang pertama.</p>
      <p>Titik dua juga dapat memperkenalkan daftar atau deretan, dan Paine menumpuknya untuk kekuatan:</p>
      ${q("I call not upon a few, but upon all: not on this state or that state, but on every state: up and help us; lay your shoulders to the wheel …", PAINE)}
      <p>Dua kesalahan yang harus dihindari dalam tulisanmu sendiri: <b>comma splice</b>, dua klausa bebas yang digabung hanya dengan koma (“The bridge is old, it is safe”); dan titik koma sebelum klausa terikat (“The bridge is safe; although it is old”). Perbaiki yang pertama dengan titik koma, titik, atau koma dan konjungsi; perbaiki yang kedua dengan koma.</p>`,
    cam: { target: [ST.joints - 0.5, 4.2, 0], az: -6, el: 10, dist: 54 }, lit: 'colon', look: {}, scene: 'joints',
    fig: "Empat sambungan antarklausa",
  },
  {
    kicker: "7.C · sisipan dan penekanan", title: "Tanda kurung, tanda pisah, dan tanda lain", sub: "sisipan, tanda petik, huruf miring, dan huruf kapital",
    body: `
      <p class="lede">Tanda baca (koma, titik dua, titik koma, tanda pisah, tanda hubung, tanda kurung, tanda petik, atau tanda akhir kalimat) memajukan tujuan penulis dengan memperjelas, menata, menekankan, menunjukkan tujuan, menambah informasi, atau menyumbang pada nada.</p>
      <p><b>Unsur parentetis</b>, meski tidak esensial untuk memahami apa yang dijelaskannya, menyela kalimat untuk memberikan informasi tambahan yang dapat memenuhi kebutuhan audiens atau memajukan tujuan penulis. Ujinya: angkat sisipan itu keluar dan kalimat tetap berdiri. Gambar melakukannya dengan kalimat yang ditulis untuk Atlas, lalu mengembalikan sisipan dengan tiga cara:</p>
      <ul>${M.PAREN.marks.map(m => `<li><b>${m.name}</b>: ${m.loud}</li>`).join('')}</ul>
      <p>“The new law, passed without a hearing, takes effect today” memberi tahu. “The new law—passed without a hearing—takes effect today” menuduh.</p>
      <p>Paine memakai hampir semua alat dalam satu kalimat:</p>
      ${q("Britain, with an army to enforce her tyranny, has declared that she has a right (not only to TAX) but “to BIND us in ALL CASES WHATSOEVER,” and if being bound in that manner, is not slavery, then is there not such a thing as slavery upon earth.", PAINE)}
      <p>Koma mengapit tentara; tanda kurung mengapit pajak, seakan itu pelanggaran yang lebih kecil; tanda petik menunjukkan bahwa “to bind us in all cases whatsoever” adalah bahasa Parlemen sendiri (Declaratory Act tahun 1766), sehingga tuduhannya memakai kata-kata Inggris sendiri; huruf kapital meneriakkannya.</p>
      <p>Beberapa fitur desain, seperti huruf miring atau tebal, menciptakan penekanan. Thoreau memiringkan dua kata agar keraguan terdengar lembut tetapi bermakna sebaliknya: kebanyakan orang “have <i>somewhat hastily</i> concluded that it is the chief end of man here to ‘glorify God and enjoy him forever.’” Tanda akhir kalimat juga membawa nada: “Simplicity, simplicity, simplicity!”</p>`,
    cam: { target: [ST.paren, 1.8, 0], az: -8, el: 16, dist: 46 }, lit: 'aside', look: {}, scene: 'paren',
    fig: "Sisipan, diangkat keluar dan dikembalikan",
  },
  {
    kicker: "8.C · tata bahasa dan mekanika", title: "Tata bahasa dan mekanika demi kejelasan", sub: "pewatas, kesesuaian, rujukan, dan bentuk paralel",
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
    fig: "Pewatas menemukan kata bendanya",
  },
  {
    kicker: "8.A · gaya milikmu sendiri", title: "Menulis dengan gaya", sub: "kata, perbandingan, dan kalimat yang cocok dengan argumenmu",
    body: `
      <p class="lede">The writing skills turn the reading skills around: strategically use words, comparisons and syntax to convey a specific tone or style in an argument, and write sentences that clearly convey ideas and arguments.</p>
      <p><b>Words.</b> Choose for denotation first, then connotation, then effect on this audience. A student draft, written for Atlas, arguing for a later school start to the school board: “The board’s ridiculous schedule is torturing students.” The connotations are strong and the audience is the board: it will stop listening. “The current schedule costs students sleep they need” makes the same claim in words the board can accept. Precise words also do the arguing: “costs sleep” is a claim you can support; “torturing” is one you cannot.</p>
      <p><b>Comparisons.</b> Use one the audience already shares, and only when it carries a quality your argument needs. Comparing a first-period class to “a meeting at 3 a.m.” works for a board of adults who work days.</p>
      <p><b>Sentences.</b> Put each main idea in an independent clause. Subordinate what is background or concession (“Although later start times cost money to schedule buses, …”). Use coordination when two ideas really are equal. End sentences and paragraphs on the point you want remembered.</p>
      <p><b>In your essays.</b> When you analyze a writer’s style (Question 2, rhetorical analysis), every observation needs three parts: the choice (quoted), its effect, and how that effect serves the writer’s purpose with that audience. “Douglass shifts from warm to bitter diction at ‘But, alas!’ so that his readers watch slavery corrupt a kind woman, and see that it harms the enslaver too.” Naming a device without the purpose earns little.</p>`,
    cam: { target: [ST.precise + 1, 2.6, 0], az: 12, el: 22, dist: 52 }, lit: 'readings', look: {}, scene: 'precise',
    fig: "Memilih kata yang tepat",
  },
  {
    kicker: "7.A · soal membaca", title: "Soal membaca tentang gaya bahasa", sub: "“the shift in tone”, “the parallel structure emphasizes”",
    body: `
      <p class="lede">Bagian I memiliki ${E.mcq} soal dalam ${E.minutes} menit, ${E.reading} di antaranya tentang bacaan. Soal gaya bahasa menunjuk sebuah kata, kalimat, atau pola dan menanyakan apa fungsinya.</p>
      <p>Pokok soal yang umum:</p>
      <ul>
        <li>“The writer’s use of the word ‘___’ (line 12) primarily serves to …”</li>
        <li>“The shift in tone in the third paragraph reflects …”</li>
        <li>“The parallel structure of lines 20–23 emphasizes …”</li>
        <li>“In context, lines 30–34 (‘…’) could be used to support which claim about the writer’s tone?”</li>
        <li>“The writer places the dependent clause at the beginning of the sentence most likely to …”</li>
      </ul>
      <p>Sebuah metode:</p>
      <ol>
        <li><b>Temukan dan baca ulang kalimat di sekitarnya.</b> Konotasi sebuah kata dan makna sebuah pergeseran bergantung pada konteks.</li>
        <li><b>Namai sendiri pilihannya</b> sebelum melihat pilihan jawaban: “warm diction turning dark”, “three parallel clauses”, “a concession first”.</li>
        <li><b>Hubungkan dengan tujuan.</b> Jawaban yang benar menyebut fungsi dalam bacaan ini: menekankan, mengontraskan, mengakui, menuduh.</li>
      </ol>
      <p>Cara jawaban salah dibuat: deskripsi yang benar dengan fungsi yang salah; kata nada yang terlalu ekstrem untuk buktinya (<i>furious</i> padahal teksnya <i>disappointed</i>); setengah benar (bagian pertama pergeseran tetapi bukan yang kedua); klaim yang tidak pernah dibuat bacaan itu.</p>`,
    cam: { target: [ST.shift - 0.4, 2.2, 0], az: 10, el: 20, dist: 58 }, lit: 'toneline', look: {}, scene: 'shift',
    fig: "Tempat sikap berbalik",
  },
  {
    kicker: "8.A · soal menulis", title: "Soal menulis tentang gaya bahasa", sub: "“which version best”, “which punctuation”",
    body: `
      <p class="lede">${E.writing} soal lainnya di Bagian I memberimu draf siswa, dengan kalimat bernomor, dan memintamu merevisinya seperti yang akan dilakukan penulis.</p>
      <p>Pokok soal yang umum:</p>
      <ul>
        <li>“In sentence 4 (reproduced below), which of the following versions of the underlined text best conveys the writer’s concern … ?” dengan “(as it is now)” sebagai pilihan (A).</li>
        <li>“The writer wants to combine sentences 6 and 7. Which version best shows that the second idea is a result of the first?”</li>
        <li>“Which choice most effectively maintains the formal tone of the passage?”</li>
        <li>“The writer wants to emphasize the final example. Which punctuation …?”</li>
      </ul>
      <p>Sebuah metode, sementara gambar mencoba tiap versi pada tempatnya:</p>
      <ol>
        <li><b>Baca tujuan dalam pokok soal lebih dulu.</b> Setiap soal menyatakan satu: nada, hubungan, penekanan, tujuan. Itulah satu-satunya ujian yang penting; keempat versi mungkin gramatikal semua.</li>
        <li><b>Uji tiap versi terhadap tujuan.</b> Versi yang mengatakan terlalu banyak (menambah klaim) atau terlalu sedikit (kehilangan hubungan) gagal, meski enak dibaca.</li>
        <li><b>Pertimbangkan tetap “(as it is now)”.</b> Itu pilihan nyata, dan kadang aslinya adalah versi terbaik.</li>
        <li><b>Cocokkan dengan draf.</b> Versi yang benar sesuai dengan audiens, register, dan alur penalaran penulis.</li>
      </ol>`,
    cam: { target: [ST.slot, 1.2, 1.4], az: -6, el: 30, dist: 44 }, lit: 'versions', look: {}, scene: 'slot',
    fig: "Versi yang cocok",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cyc = (s, k, n) => M.cycle(s, k, n).k;
export const PLATES = {
  sentence: { text: "Sebuah kalimat, ditulis untuk Atlas: klausa terikat, koma, dan klausa bebas.", facts: s => [['now', M.rowStep(M.U(s, 'row'))]] },
  depclause: { text: "Klausa terikat: subjek dan predikat (“the debate ended”), tetapi “after” membuatnya bersandar pada klausa utama. Ia bisa di depan atau di belakang.", facts: () => [['words', M.ROW.dep.join(' ')]] },
  word: { text: "Pilihan kata: tindakan yang sama, dua sikap. “Approved” netral; “forced through” menuduh.", facts: s => [['now', M.rowU(M.U(s, 'row')).flip > 0.5 ? M.ROW.swap : M.ROW.main[M.ROW.at]]] },
  rowcomma: { text: "Koma setelah klausa terikat pembuka menandai tempat klausa itu berakhir dan klausa utama dimulai.", facts: s => [['shown', M.rowU(M.U(s, 'row')).comma > 0.5 ? "ya: klausa di depan" : "tidak: klausa di belakang"]] },
  scale: { text: "Skala konotasi, dari negatif lewat netral ke positif. Posisi adalah penilaian pembaca; urutannya yang penting.", facts: () => M.SCALE.map(w => [w.w, M.feel(w.c)]) },
  denotation: { text: "Denotasi: arti kamus yang dimiliki kelima kata.", facts: () => [['meaning', M.DENOTE]] },
  cards: { text: "Lima kata, satu denotasi. Masing-masing membawa sikap berbeda terhadap orang yang digambarkan.", facts: () => [['words', M.SCALE.map(w => w.w).join(', ')]] },
  pointer: { text: "Kata yang sedang ditimbang, dan letak konotasinya.", facts: s => { const w = M.SCALE[cyc(s, 'scale', M.SCALE.length)]; return [['word', w.w], ['connotation', M.feel(w.c)]]; } },
  psentence: { text: "Sebuah kalimat ditulis untuk Atlas, dengan kata kerjanya dikosongkan.", facts: () => [['frame', `${M.PRECISE.before} ___ ${M.PRECISE.after}`]] },
  verb: { text: "Kata kerja. Yang kabur membiarkan pembaca memilih di antara penafsiran; yang tepat memilihkannya untuk mereka.", facts: s => { const v = M.PRECISE.verbs[cyc(s, 'precise', M.PRECISE.verbs.length)]; return [['verb', v.w], ['readings', `${v.n.length} of ${M.PRECISE.readings.length}`]]; } },
  readings: { text: "Apa yang mungkin dianggap pembaca sebagai arti kalimat itu.", facts: () => M.PRECISE.readings.map((r, i) => [`${i + 1}`, r]) },
  balance: { text: "Neraca untuk nada: konotasi positif di satu sisi, negatif di sisi lain. Kemiringannya adalah sikap, seperti yang dinilai pembaca.", facts: s => { const n = M.toneN(M.U(s, 'tone')); return [['weighed', `${n} of ${M.TONE_W.length}`], ['net', `${M.toneNet(n)}`]]; } },
  positive: { text: "Kata berkonotasi positif dalam pidato pelantikan pertama Roosevelt: truth, boldness, endurance, revival.", facts: () => M.TONE_W.filter(t => t.v > 0).map(t => ['', t.w]) },
  negative: { text: "Kata berkonotasi negatif: apa yang disebut Roosevelt untuk ditepis.", facts: () => M.TONE_W.filter(t => t.v < 0).map(t => ['', t.w]) },
  passage: { text: "Tujuh kalimat dari Narrative karya Douglass, bab VI, tiap blok sepanjang kalimatnya (beberapa kalimat di antaranya dihilangkan).", facts: s => { const k = Math.min(M.SHIFT.length - 1, Math.floor(M.shiftU(M.U(s, 'shift')) * M.SHIFT.length)); return [['reading', `sentence ${k + 1}`], ['', M.SHIFT[k].t]]; } },
  hinge: { text: "“But, alas!”: kalimat tempat nada berbelok dari kekaguman menjadi duka dan tuduhan.", facts: () => [['sentence', `${M.HINGE + 1} of ${M.SHIFT.length}`], ['', M.SHIFT[M.HINGE].t]] },
  toneline: { text: "Nada seperti didengar pembaca, hangat di atas garis dan gelap di bawah. Penilaian pembaca, digambar.", facts: () => [["sebelum perubahan", "mengagumi, hangat"], ['after', "getir, berduka"]] },
  cmpbase: { text: "Dua hal berdampingan: topik penulis dan sesuatu yang sudah diketahui audiens.", facts: s => { const c = C[cyc(s, 'compare', C.length)]; return [['subject', c.a], ['familiar', c.b]]; } },
  subject: { text: "Topik: apa yang ingin penulis agar audiens lihat secara berbeda.", facts: s => [['now', C[cyc(s, 'compare', C.length)].a]] },
  image: { text: "Hal yang akrab: sifat-sifatnya, dan perasaan audiens tentangnya, adalah yang menyeberang.", facts: s => [['now', C[cyc(s, 'compare', C.length)].b]] },
  bridge: { text: "Perbandingan itu sendiri: simile mengatakan like, metafora mengatakan is, analogi membawa seluruh hubungan menyeberang.", facts: s => { const c = C[cyc(s, 'compare', C.length)]; return [['kind', c.name], ['', `“${c.text}”`], ['source', c.who]]; } },
  parallel: { text: "Struktur paralel: lima frasa dalam satu bentuk gramatikal, kata kerja + “any” + kata benda.", facts: () => M.PAR.map((g, i) => [`${i + 1}`, g.join(' ')]) },
  repeat: { text: "Kata yang diulang “any”: membuat komitmen tanpa batas.", facts: () => [['times', `${M.PAR.length}`]] },
  chiasmus: { text: "Antitesis dengan urutan terbalik (kiasmus): “your country” dan “you” bertukar tempat.", facts: () => [['first', M.CHI.a.join(' ')], ['second', M.CHI.b.join(' ')]] },
  ground: { text: "Berdiri sendiri: apa yang harus dapat dilakukan sebuah kalimat.", facts: () => [['needs', "sedikitnya satu klausa bebas"]] },
  independent: { text: "Klausa bebas: subjek dan predikat, dan tidak ada yang membuatnya bersandar pada klausa lain. Ia bisa menjadi kalimat sendiri.", facts: () => [['clause', M.CLAUSE.main.join(' ')]] },
  dependent: { text: "Klausa terikat: subjek dan predikat, tetapi “whilst” membuatnya bergantung pada klausa utama. Sendirian, ia fragmen.", facts: s => { const p = M.clauseU(M.U(s, 'clauses')); return [['clause', M.CLAUSE.dep.join(' ')], ['now', p.drop > 0.5 && p.back < 0.5 ? "dilepas: sebuah fragmen" : 'attached']]; } },
  pedestals: { text: "Seberapa berat tiap klausa dalam kalimat: setara dalam koordinasi, tidak setara dalam subordinasi.", facts: s => [['now', M.BAL_STATES[cyc(s, 'balance', M.BAL_STATES.length)].text]] },
  clausepair: { text: "Dua gagasan bebas, ditulis untuk Atlas.", facts: () => [['first', M.BAL.a], ['second', M.BAL.b]] },
  main: { text: "Gagasan utama: klausa yang paling ditegaskan kalimat. Dalam subordinasi, itu klausa bebas.", facts: s => [["gagasan utama", M.BAL_STATES[cyc(s, 'balance', M.BAL_STATES.length)].main]] },
  conj: { text: "Kata penghubung: konjungsi koordinatif menjaga klausa tetap setara; konjungsi subordinatif menjenjangkannya.", facts: () => [['coordinating', "for, and, nor, but, or, yet, so"], ['subordinating', "although, because, when, if, since, while"]] },
  orderline: { text: "Kalimat dari kata pertama sampai terakhir. Akhir adalah posisi tekanan.", facts: s => [['order', M.orderW(M.U(s, 'order')) < 0.5 ? 'periodic' : 'cumulative']] },
  mainclause: { text: "Klausa utama, sebuah klausa bebas. Di akhir, ia pelepasan; di awal, ia kerangka bagi yang mengikuti.", facts: () => [['clause', M.ORDER.main]] },
  modifiers: { text: "Pewatas: dua frasa dan satu klausa terikat, menambah rincian.", facts: () => M.ORDER.mods.map((m, i) => [`${i + 1}`, m]) },
  jbase: { text: "Empat kalimat, masing-masing dua bagian yang digabung dengan tanda berbeda.", facts: () => J.map(j => [j.mark, j.who]) },
  ...Object.fromEntries(J.map(j => [j.key, { text: `${j.mark}: ${j.job}.`, facts: () => [['before', j.a], ['after', j.b], ['writer', j.who]] }])),
  host: { text: "Kalimat tanpa sisipannya, ditulis untuk Atlas: masih lengkap.", facts: () => [['sentence', [...M.PAREN.before, ...M.PAREN.after].join(' ')]] },
  aside: { text: "Unsur parentetis: informasi tambahan yang menyela kalimat. Tidak esensial, tetapi dapat memenuhi kebutuhan audiens atau memajukan tujuan.", facts: () => [['aside', M.PAREN.aside.join(' ')]] },
  pmarks: { text: "Tanda yang mengapit sisipan. Kata sama, volume berbeda.", facts: s => { const m = M.PAREN.marks[M.parenU(M.U(s, 'paren')).k]; return [['now', m.name], ['effect', m.loud]]; } },
  modifier: { text: "Pewatas: frasa pembuka menerangkan kata benda pertama yang mengikutinya. Taruh hal yang diterangkannya tepat sesudahnya.", facts: s => [['phrase', M.MOD.mod], ["melekat pada", M.modU(M.U(s, 'modifier')).fix < 0.5 ? M.MOD.bad[0] : M.MOD.good[0]]] },
  dangling: { text: "Versi menggantung: frasa itu mendarat pada ponsel.", facts: () => [['sentence', `Rushing to class, ${M.MOD.bad.join(' ')}.`]] },
  fixed: { text: "Versi diperbaiki: orang yang terburu-buru datang tepat sesudah frasa itu.", facts: () => [['sentence', `Rushing to class, ${M.MOD.good.join(' ')}.`]] },
  slotsentence: { text: "Sebuah kalimat dari draf siswa, dengan bagian bergaris bawahnya terbuka untuk direvisi.", facts: () => [['test', "tujuan yang dinyatakan soal"]] },
  versions: { text: "Empat versi. Hanya satu yang melakukan apa yang diminta soal; yang lain mengatakan terlalu banyak atau terlalu sedikit.", facts: s => { const i = [0, 1, 3, 2][M.slotAt(s).k]; return [['trying', `(${'ABCD'[i]})`], ['fits', i === M.SLOT.key ? 'yes' : 'no']]; } },
};
