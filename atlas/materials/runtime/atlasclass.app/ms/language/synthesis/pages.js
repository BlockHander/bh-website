// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Exam facts are the CED's (Fall 2024) and the Question 1 rubric's (Fall 2019). The sample prompt, its
// six sources, every sample thesis, paragraph and the sample essay are written for Atlas and hypothetical; every number
// comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const E = M.EXAM, C = M.CHART, S = k => M.SOURCES.find(s => s.key === k);
// a quotation from the CED or the rubric, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
// an Atlas-written passage (a source, a sample paragraph), set off and labelled
const BQ = 'style="margin: 10px 0; border-left: 1px solid var(--mid); padding-left: 14px; font: 16px/1.45 var(--serif); color: var(--strong)"';
const ex = (t, label) => `<blockquote ${BQ}>${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${label}</span></blockquote>`;
const intro = s => `<i>Source ${s.key} (${s.short}). ${s.who[0].toUpperCase() + s.who.slice(1)}; ${s.where}.</i>`;
const chartTable = `<table class="data"><tr><th>purata pengunjung harian</th>${C.cats.map(c => `<th>${c}</th>`).join('')}</tr><tr><td>sebelum penutupan</td>${C.before.map(v => `<td>${M.n0(v)}</td>`).join('')}</tr><tr><td>semasa penutupan</td>${C.during.map(v => `<td>${M.n0(v)}</td>`).join('')}</tr><tr><td>perubahan</td>${M.CH_DIFF.map((d, i) => `<td>+${M.n0(d)} (${M.pct(M.CH_PCT[i])})</td>`).join('')}</tr></table>`;
const rowB = `<table class="data"><tr><th>mata</th><th>bukti</th><th>ulasan</th></tr>${M.ROWB.map(b => `<tr><td>${b.pts}</td><td>${b.evid}</td><td>${b.comm}</td></tr>`).join('')}</table>`;
const timeTable = `<table class="data"><tr><th>bila</th><th>apa</th><th>minit</th></tr>${M.PLAN.map(p => `<tr><td>${p.when}</td><td>${p.name}</td><td>${p.min}</td></tr>`).join('')}</table>`;

// the six sources of Atlas's sample prompt (all hypothetical: invented people, a made-up town, invented numbers)
const TEXT = {
  A: "I have sold hardware on Main Street for twenty-two years. My customers do not carry forty-pound bags of mulch three blocks to a parking garage. During the pilot closure, my sales fell by a fifth. The people strolling past with ice cream are pleasant to see, but they are not buying lumber. If the town makes the closure permanent, my customers will drive to the store by the highway, and they will not come back.",
  C: "When a street closes to cars, restaurants and cafés gained the most in nearly every town I studied: their customers linger. Stores that sell bulky goods are another matter. Their customers need to load a car at the door, and in several towns those stores lost sales in the first year. The towns that kept them added short-term loading spaces on side streets and a carry-to-your-car service. A car-free street is not one decision but many.",
  D: "Our drivers can serve a car-free Main Street. What we cannot do is carry a refrigerator two blocks from a legal space. If the town allows deliveries on Main Street before 10 a.m. and keeps loading zones on the side streets, our members will adjust their routes. Without those two things, deliveries will be slower and more expensive, and the shops will pay for it.",
  E: "A photograph taken on a Saturday in July during the pilot: café tables in the roadway, people walking in the middle of the street, a bike rack, and a loading-zone sign at the corner of Elm Street.",
  F: "I use a wheelchair, and for thirty years I have parked in front of the pharmacy on Main Street. During the pilot, the nearest accessible space was three blocks away, up the Elm Street hill. I am glad the street was lively. I could not get to it. If the town closes Main Street for good, it must keep accessible drop-off at each end and run a shuttle on market days. Otherwise a street “for people” will be a street for some people.",
};
const PROMPT = `${M.TOPICS[2].intro.replace(' …', '')}, turning them into space for people on foot and on bicycles. Supporters point to busier, safer streets; critics worry about shops, deliveries and residents who depend on cars.`;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Esei sintesis", sub: "Soalan 1: enam sumber, pendirian anda",
    body: `
      <p class="lede">Soalan 1 memberi anda enam sumber tentang satu perdebatan dan meminta pendirian anda tentangnya. Sumber ialah bukti anda; hujahnya mesti milik anda.</p>
      <p>Rajah ialah esei dalam bentuk kecil. Enam sumber terletak di atas meja sebagai kad kertas: empat teks, satu carta dan satu gambar. <b>Pendirian</b> (position) anda ialah pin merah. Setiap kali anda menggunakan sumber untuk menyokongnya, seutas benang terentang dari kad itu ke pin. Rubrik memerlukan sekurang-kurangnya ${E.minSources} benang, dan setiap satunya mesti diikat dengan penjelasan anda sendiri.</p>
      <p>Huraian peperiksaan sendiri: enam sumber, ${E.visual} daripadanya visual, sekurang-kurangnya satu daripadanya kuantitatif (carta, graf, jadual), sumber teks kira-kira ${E.words} patah perkataan setiap satu. Anda mesti mensintesis bahan daripada sekurang-kurangnya ${E.minSources}, dan membangunkan pendirian anda sendiri. <b>Mensintesis</b>, dalam kata-kata CED, ialah “combine different perspectives from sources to form a support of a coherent position.”</p>
      <p>Soalan ini bernilai ${E.points} mata, dinilai pada tiga baris: Baris A, tesis (0–1); Baris B, bukti dan ulasan (0–4); Baris C, kecanggihan (0–1). Ketiga-tiga esei bersama-sama ialah ${Math.round(100 * E.weight)}% markah peperiksaan.</p>
      <p>Bab ini meneliti satu prompt yang ditulis oleh Atlas dari bacaan pertama hingga esei penuh, dinilai baris demi baris: prompt, jam, membaca dan mengasingkan sumber, tesis, bukti dengan ulasan, memetik, aliran penaakulan, carta, sumber yang tidak bersetuju, dan tiga baris rubrik.</p>`,
    cam: { target: [ST.table + 0.6, 0.8, 0], az: -6, el: 36, dist: 56 }, lit: 'pin', look: {}, scene: 'table',
    fig: "Enam sumber, satu pendirian",
  },
  {
    kicker: "Q1 · prompt", title: "Gesaan dan ayat tetapnya", sub: "dua ruang berubah; yang lain sama setiap tahun",
    body: `
      <p class="lede">Setiap prompt sintesis dibina daripada kerangka yang sama. Hanya dua bahagian yang berubah: pengenalan subjek, dan subjek khusus yang anda ambil pendirian tentangnya.</p>
      ${q(`[Subject introduction].<br>${M.STABLE[0]}<br>${M.STABLE[1]} [specific subject from the introduction].`, "CED, kata-kata prompt yang tetap untuk Soalan 1")}
      <p>Contoh CED sendiri mengisi ruang itu dengan eminent domain (“develops your position on ${M.TOPICS[0].subject}”) dan perpustakaan awam (“${M.TOPICS[1].subject}”). Di bawah kerangka itu, prompt menyenaraikan empat tugas yang sama setiap tahun: tesis dengan pendirian yang boleh dipertahankan; bukti daripada sekurang-kurangnya tiga sumber, dipetik sebagai Source A, Source B dan seterusnya, atau melalui keterangan dalam kurungan; ulasan yang menerangkan bagaimana bukti menyokong aliran penaakulan anda; dan tatabahasa serta tanda baca yang sesuai.</p>
      <p>Oleh sebab kerangka itu tidak pernah berubah, bacalah sekali sekarang dan gunakan masa anda pada ruang-ruang itu. Ruang kedua ialah tugas anda: apa-apa yang mengikuti “develops your position on” ialah apa yang mesti dijawab oleh tesis anda. Berikut contoh prompt Atlas, yang digunakan oleh bahagian bab selebihnya (ia dan enam sumbernya ialah rekaan):</p>
      ${ex(`${PROMPT}<br>${M.STABLE[0]} ${M.STABLE[1]} ${M.TOPICS[2].subject}.`, "Contoh prompt Atlas")}
      <p>Perhatikan apa yang diminta oleh “develops your position on whether towns should close their main streets to cars”: ya, tidak, atau ya atau tidak bersyarat, dihujahkan. Ia tidak meminta anda menerangkan perdebatan itu.</p>`,
    cam: { target: [ST.prompt + 0.8, 5.6, 0], az: -8, el: 6, dist: 46 }, lit: 'slots', look: {}, scene: 'prompt',
    fig: "Kerangka yang sama, ruang baharu",
  },
  {
    kicker: "Q1 · jam", title: "Lima belas minit untuk membaca, empat puluh untuk menulis", sub: "tempoh membaca, dan pelan untuk esei",
    body: `
      <p class="lede">Bahagian II ialah ${E.sectionMin / 60 | 0} jam ${E.sectionMin % 60} minit untuk tiga esei, dan itu termasuk <b>tempoh membaca</b> ${E.readingMin} minit. CED mengesyorkan kira-kira ${E.perEssay} minit setiap esei.</p>
      <p>${E.readingMin} + ${E.essays} × ${E.perEssay} = ${E.readingMin + E.essays * E.perEssay} minit: bahagian itu tepat tempoh membaca dan tiga esei. Sintesis ialah bacaan terpanjang dalam peperiksaan (empat teks kira-kira ${E.words} patah perkataan, satu carta dan satu imej), jadi tempoh membaca ialah masa yang sesuai untuk membaca sumbernya. Rajah menjalankan bahagian itu sebagai satu reben dengan jam, dan pelan untuk Soalan 1 di bawahnya:</p>
      ${timeTable}
      <p>Ini ialah pelan yang dicadangkan Atlas, bukan peraturan; anda menguruskan masa anda sendiri merentas tiga esei. Apa yang dilindunginya:</p>
      <ul>
        <li><b>Baca dengan pensel.</b> Bagi setiap sumber, catat dakwaannya dalam beberapa patah perkataan, pendiriannya terhadap prompt, dan satu baris atau nombor yang mungkin anda gunakan.</li>
        <li><b>Putuskan sebelum menulis.</b> Lima minit untuk memilih pendirian dan tiga sebab menjimatkan dua puluh minit esei yang berubah fikiran separuh jalan.</li>
        <li><b>Baca semula untuk rubrik.</b> Adakah setiap perenggan isi memetik sumber dan menerangkannya? Adakah sekurang-kurangnya tiga sumber dipetik dengan huruf atau keterangan?</li>
      </ul>
      <p>Jika masa suntuk, satu perenggan siap dengan ulasan lebih bernilai daripada dua ringkasan lagi.</p>`,
    cam: { target: [ST.timing, 1.2, 0.4], az: -4, el: 32, dist: 50 }, lit: 'plan', look: {}, scene: 'timing',
    fig: "Bahagian itu pada satu jam",
  },
  {
    kicker: "Q1 · membaca sumber", title: "Enam sumber, dibaca dari atas", sub: "baris pengenalan: siapa, di mana dan mengapa",
    body: `
      <p class="lede">Prompt menyuruh anda membaca “the introductory information for each source.” Ia perkara pertama yang dibaca pada setiap sumber, dan yang paling kurang dimanfaatkan.</p>
      <p>Setiap sumber bermula dengan baris yang memberitahu anda siapa yang menulis atau membuatnya, di mana ia muncul dan bila. Baris itu ialah bukti anda tentang bukti itu. Dalam rajah setiap kad terangkat bergilir-gilir dan baris pengenalannya dibaca dahulu. Enam daripada Atlas (rekaan):</p>
      <ul>${M.SOURCES.map(s => `<li>Source ${s.key} (${s.kind === 'text' ? 'text' : s.kind === 'chart' ? 'chart' : 'image'}): ${s.who}; ${s.where}.</li>`).join('')}</ul>
      <p>Baca setiap satu secara retorik: siapa yang bercakap, kepada siapa, dan dengan kepentingan apa dalam hasilnya? CED jelas tentang perkara ini.</p>
      <ul>
        <li>Sesetengah sumber lebih boleh dipercayai atau berwibawa daripada yang lain. Perancang yang mengkaji banyak bandar (Source C) tahu lebih banyak daripada satu musim seorang pemilik kedai (Source A); seorang pemilik mengenali kedainya sendiri lebih baik daripada sesiapa pun.</li>
        <li>Hujah yang paling kuat mengenali dan mengakui <b>kecenderungan dan had</b> sumbernya serta mengambilnya kira. Pejabat pelancongan (Source E) mahu bandar kelihatan baik, dan memilih hari Sabtu musim panas; Pejabat Perancangan (Source B) menjalankan projek perintis yang dilaporkannya.</li>
        <li>Sejauh mana sesuatu sumber mempertimbangkan pendirian lain mencerminkan <b>kecenderungannya</b> (bias). Okafor (Source A) tidak pernah menyebut perbelanjaan pengunjung; Lin (Source C) menimbang pihak yang menang dan kalah.</li>
      </ul>
      <p>Kecenderungan bukan sebab untuk membuang sumber. Ia sebab untuk menyatakan apa yang boleh dan tidak boleh ditunjukkannya, iaitu sejenis ulasan yang diberi ganjaran oleh rubrik.</p>
      ${ex(TEXT.A, intro(S('A')))}
      ${ex(TEXT.C, intro(S('C')))}
      ${ex(TEXT.D, intro(S('D')))}
      ${ex(TEXT.E, intro(S('E')))}
      ${ex(TEXT.F, intro(S('F')))}
      <p>Source B ialah carta; angkanya terdapat pada halaman tentang membaca sumber kuantitatif.</p>`,
    cam: { target: [ST.sources, 2.6, 0], az: -4, el: 8, dist: 60 }, lit: 'reading', look: {}, scene: 'sources',
    fig: "Baca baris atas dahulu",
  },
  {
    kicker: "Q1 · mengasingkan sumber", title: "Menyokong, merumitkan, mencabar", sub: "di mana setiap sumber berdiri, dan dari mana",
    body: `
      <p class="lede">Sebelum mengambil pendirian, asingkan sumber terhadap pendirian sementara. Bukti dan sumber sama ada menyokong, melengkapi atau bercanggah dengan sesuatu tesis.</p>
      <p>Cuba pendirian “close Main Street.” Dalam rajah, enam kad meluncur ke dalam tiga longgokan:</p>
      <table class="data"><tr><th>longgokan</th><th>sumber</th></tr>${['for', 'complicates', 'against'].map(st => `<tr><td>${M.STANCE[st]}</td><td>${M.SOURCES.filter(s => s.stance === st).map(s => `${s.key} (${s.short})`).join(', ')}</td></tr>`).join('')}</table>
      <p>Longgokan tengah paling kaya. Lin (Source C) dan Hale (Source D) tidak berkata ya atau tidak; mereka berkata <i>ya, jika</i>. Syarat-syarat itulah tempat esei menemui sesuatu untuk dikatakan melebihi “it is good” atau “it is bad.”</p>
      <p><b>Pendirian</b> dan <b>perspektif</b> adalah berbeza. Okafor (Source A) dan Abernathy (Source F) kedua-duanya mencabar penutupan itu, tetapi dari perspektif yang berbeza: pemilik kedai yang bimbang tentang jualan, dan penduduk yang langsung tidak dapat sampai ke jalan itu. Sumber dengan pendirian yang sama boleh memberi anda dua sebab yang berbeza, dan dua jawapan yang berbeza.</p>
      <p>Pengasingan itu juga menguji pendirian sementara anda. Jika longgokan yang menentang anda lebih berat daripada jangkaan, ubahlah: CED menyatakan bahawa bukti baharu mungkin memerlukan tesis atau aliran penaakulan disemak. Esei yang memasuki perbualan melibatkan pendirian yang sudah dihujahkan, bukannya mengabaikan longgokan yang tidak disetujuinya.</p>
      <p>Tiada longgokan yang betul untuk dihujahkan. Esei yang boleh dipertahankan boleh berhujah untuk menutup, menentangnya, atau menutup dengan syarat, selagi sumber memberinya bukti.</p>`,
    cam: { target: [ST.sort, 0.4, 0.2], az: -4, el: 42, dist: 60 }, lit: 'sorted', look: {}, scene: 'sort',
    fig: "Tiga longgokan",
  },
  {
    kicker: "Q1 · baris rubrik A", title: "Mengambil pendirian", sub: "Baris A, tesis: satu mata",
    body: `
      <p class="lede">Baris A memberi satu mata untuk tesis yang “responds to the prompt with a thesis that presents a defensible position.” Kebanyakan mata yang hilang di sini hilang dengan tiga cara yang sama.</p>
      <p>Rajah mencuba tiga tesis yang dimaksudkan pada soalan yang sama. Hanya satu yang membuat pin berdiri.</p>
      <ul>${M.THESES.map(t => `<li><i>${t.name}</i> (${t.pts} ${t.pts === 1 ? 'point' : 'points'}): “${t.text}”</li>`).join('')}</ul>
      <p>Peraturan keputusan rubrik menyatakan jawapan tidak memperoleh mata jika ia:</p>
      <ul>
        <li>hanya mengulangi prompt;</li>
        <li>tidak mengambil pendirian, atau pendiriannya kabur atau perlu disimpulkan;</li>
        <li>mengelak atau meringkaskan hujah orang lain tetapi bukan hujah pelajar (“some people say it’s good, some people say it’s bad”);</li>
        <li>menyatakan fakta yang jelas dan bukannya membuat dakwaan yang memerlukan pembelaan (“Millbrook closed Main Street for one summer.”).</li>
      </ul>
      <p>Tesis yang <b>boleh dipertahankan</b> ialah tesis yang boleh dibantah oleh pembaca yang munasabah, dan yang diberi sekurang-kurangnya bukti minimum oleh sumber. Anda tidak perlu memetik bukti itu dalam tesis itu sendiri.</p>
      <p>Nota lain rubrik, yang wajar diketahui dengan tepat:</p>
      <ul>
        <li>Tesis boleh lebih daripada satu ayat, jika ayat-ayat itu berdekatan, dan boleh berada di mana-mana dalam jawapan. Letakkan juga di hujung perenggan pertama, tempat pembaca mencarinya.</li>
        <li>Ia boleh menjangka aliran penaakulan, tetapi tidak semestinya; tesis tidak perlu menyenaraikan perkara yang akan datang.</li>
        <li>Mata diberikan untuk tesis, sama ada seluruh esei menyokongnya atau tidak.</li>
      </ul>
      <p>Pendirian yang dihadkan (“close it, but only once …”) tetap pendirian, dan selalunya lebih kuat. Pendirian tanpa sebelah langsung tidak.</p>`,
    cam: { target: [ST.pin, 1.6, 0], az: -10, el: 24, dist: 30 }, lit: 'thesis', look: {}, scene: 'pin',
    fig: "Pin yang berdiri",
  },
  {
    kicker: "Q1 · bukti dan ulasan", title: "Bukti, bukan ringkasan", sub: "sumber hanya kukuh apabila anda mengikatnya pada dakwaan anda",
    body: `
      <p class="lede">Sumber bukan hujah. Ia menjadi bukti apabila anda menerangkan apa yang ditunjukkannya dan mengapa ia menyokong dakwaan anda. Penjelasan itu ialah <b>ulasan</b> (commentary).</p>
      <p>Dalam rajah, benang daripada Source B tergantung longgar di bawah dakwaan yang jatuh: itu ringkasan. Kemudian ulasan (simpulan merah) mengikatnya, dan dakwaan berdiri. CED: penggunaan bukti yang berkesan menggunakan ulasan untuk mewujudkan hubungan logik antara bukti dengan dakwaan yang disokongnya. Penulis memperkenalkan bahan sumber dengan menggunakan ulasan untuk menyepadukannya ke dalam aliran penaakulan mereka.</p>
      ${ex("Source B is a chart from the Planning Office. It shows visitors on Main Street before and during the closure. On weekends, there were more visitors during the closure.", "draf pelajar, ringkasan (ditulis oleh Atlas)")}
      ${ex(`The closure brought people downtown even on ordinary days: average weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} (Source B), a ${M.pct(M.CH_PCT[0])} increase that festival weekends cannot explain. A street that draws more people on a Tuesday is a street more shops can live on.`, "bukti yang sama dengan ulasan (ditulis oleh Atlas)")}
      <p>Versi kedua melakukan tiga perkara yang tidak dilakukan oleh versi pertama:</p>
      <ul>
        <li>Ia bermula dengan <b>dakwaannya sendiri</b>, bukan sumber: pembaca tahu mengapa angka itu ada.</li>
        <li>Ia memilih <b>butiran khusus</b> yang penting (hari bekerja, peratusan), bukannya memerihalkan carta.</li>
        <li>Ia berakhir dengan menyatakan <b>apa maksud bukti itu</b> untuk hujah.</li>
      </ul>
      <p>Ujian yang berguna: tutup ayat sumber. Jika yang tinggal tidak mengatakan apa-apa, perenggan itu semuanya ringkasan. Sintesis, dalam kata-kata CED, memerlukan pertimbangan, penjelasan dan penyepaduan hujah orang lain ke dalam hujah sendiri.</p>`,
    cam: { target: [ST.threads, 2.4, 0], az: -6, el: 12, dist: 34 }, lit: 'commentary', look: {}, scene: 'threads',
    fig: "Ulasan mengikat benang",
  },
  {
    kicker: "Q1 · memetik", title: "Memetik sumber", sub: "Source C, atau keterangan dalam kurungan",
    body: `
      <p class="lede">Setiap penggunaan sumber memerlukan petikan, sama ada anda memetiknya, memparafrasanya atau meringkaskannya. Penulis mesti mengakui perkataan, idea, imej dan karya orang lain.</p>
      <p>Prompt membenarkan dua bentuk: “Sources may be cited as Source A, Source B, etc., or by using the description in parentheses.” Keterangan itu ialah label dalam kurungan pada senarai sumber, seperti (Lin article). Kedua-duanya boleh; pilih satu dan kekalkannya.</p>
      <p>Tiga cara membawa masuk sumber, masing-masing tetap dipetik (rajah berputar melalui ketiga-tiganya):</p>
      <ul>${M.CITE.map(c => `<li><b>${c.name[0].toUpperCase() + c.name.slice(1)}</b>: ${c.ex}</li>`).join('')}</ul>
      <ul>
        <li><b>Petik</b> apabila perkataan tepat penting: frasa yang menonjol, atau dakwaan yang anda mahu tunjukkan benar-benar dibuat oleh sumber. Pastikan petikan pendek dan muatkannya dalam ayat anda sendiri.</li>
        <li><b>Parafrasa</b> apabila idea lebih penting daripada perkataan. Ia tetap idea sumber itu: petiklah.</li>
        <li><b>Ringkaskan</b> untuk memperkenalkan sumber dalam satu klausa, kemudian gunakan ayat anda untuk apa maksudnya.</li>
      </ul>
      <p>Namakan pembicara apabila ia membantu hujah: “Okafor, who has sold hardware on Main Street for twenty-two years, …” menjadikan baris pengenalan sebagai bukti kebolehpercayaan. Memetik gambar adalah sama: “the tourism office’s photograph (Source E) shows …”.</p>
      <p>Rubrik mengira sumber untuk Baris B, jadi pastikan setiap sumber yang anda gunakan kelihatan. Parafrasa tanpa petikan ialah sumber yang tidak dapat dikira oleh pembaca.</p>`,
    cam: { target: [ST.cite + 0.6, 1.0, 0], az: -6, el: 22, dist: 38 }, lit: 'tag', look: {}, scene: 'cite',
    fig: "Petik, parafrasa, ringkaskan: sebutkan sumber",
  },
  {
    kicker: "Q1 · aliran penaakulan", title: "Sekurang-kurangnya tiga sumber, satu aliran penaakulan", sub: "dakwaan yang memimpin, langkah demi langkah, ke tesis",
    body: `
      <p class="lede">Baris B memberi ganjaran kepada <b>aliran penaakulan</b> (line of reasoning): urutan dakwaan, masing-masing disokong bukti, yang bersama-sama memimpin ke tesis. Tiga sumber ialah minimum; aliran itu matlamatnya.</p>
      <p>Dalam rajah, setiap dakwaan ialah batu loncatan ke arah tesis, dan setiap satu ditahan oleh benang daripada dua sumber. Kiraan sumber mencapai ${E.minSources} separuh jalan; aliran itu belum selesai sehingga setiap dakwaan ditahan. Pelan esei contoh:</p>
      <ol>${M.CLAIMS.map(c => `<li>${c.name[0].toUpperCase() + c.name.slice(1)}: Sources ${c.src.join(' and ')}.</li>`).join('')}</ol>
      <p>Apabila mensintesis, penulis mengambil hujah daripada pelbagai sumber, memilih maklumat yang paling relevan secara strategik, dan menggabungkan bahan sumber yang tepat dan khusus sebagai sebahagian daripada hujah sendiri. Itu bermakna:</p>
      <ul>
        <li><b>Susun mengikut dakwaan, bukan mengikut sumber.</b> Satu perenggan setiap sumber (“Source A says … Source B says …”) ialah lawatan sumber. Satu perenggan setiap dakwaan, dengan dua sumber berbual, ialah sintesis.</li>
        <li><b>Gunakan sumber bersama-sama.</b> Batu kedua dalam rajah memadankan sumber yang mencabar pendirian (A) dengan yang menjawabnya (C). Sumber yang bersetuju, tidak bersetuju atau mengehadkan antara satu sama lain dalam perenggan yang sama ialah sintesis yang paling jelas.</li>
        <li><b>Susun dakwaan.</b> Pelan bergerak daripada kes untuk menutup, kepada kosnya, kepada syarat yang menjawab kos itu. Setiap dakwaan memerlukan yang sebelumnya.</li>
        <li><b>Gunakan apa yang anda perlu.</b> Keenam-enam sumber tidak diwajibkan. Tiga yang digunakan dengan baik mengatasi enam yang sekadar disebut.</li>
      </ul>
      <p>Peralihan membawa aliran itu: “More visitors do not mean every shop gains.” “The same is true of access.” Setiap satu menyatakan bagaimana dakwaan seterusnya berkaitan dengan yang terakhir.</p>`,
    cam: { target: [ST.line, 1.4, -0.8], az: -8, el: 32, dist: 60 }, lit: 'linereason', look: {}, scene: 'line',
    fig: "Setiap batu ditahan",
  },
  {
    kicker: "Q1 · sumber kuantitatif", title: "Membaca carta", sub: "apa yang diukurnya, apa yang ditunjukkannya, dan apa yang tidak",
    body: `
      <p class="lede">Sekurang-kurangnya satu sumber bersifat kuantitatif: carta, graf atau jadual. Bacalah seperti anda membaca teks: siapa yang membuatnya, apa dakwaannya, dan apa yang boleh dan tidak boleh disokong oleh angkanya.</p>
      ${ex(chartTable, `<i>Source B (${S('B').short}). Adapted from a report by the Millbrook Office of Planning, which ran the summer pilot. Visitors were counted by sensors at both ends of Main Street.</i> (hypothetical)`)}
      <p>Bacalah mengikut urutan:</p>
      <ul>
        <li><b>Tajuk dan paksi.</b> Ia mengira <i>pengunjung</i>, orang di jalan. Ia tidak mengukur jualan, atau siapa yang berbelanja.</li>
        <li><b>Perbandingan.</b> Sebelum berbanding semasa, untuk hari bekerja dan hujung minggu secara berasingan.</li>
        <li><b>Buat pengiraan.</b> Hari bekerja: ${M.n0(C.during[0])} − ${M.n0(C.before[0])} = ${M.n0(M.CH_DIFF[0])}, iaitu ${M.n0(M.CH_DIFF[0])} ÷ ${M.n0(C.before[0])} = ${M.pct(M.CH_PCT[0])}. Hujung minggu: ${M.n0(C.during[1])} − ${M.n0(C.before[1])} = ${M.n0(M.CH_DIFF[1])}, atau ${M.pct(M.CH_PCT[1])}. Pertambahan hujung minggu lebih besar dari segi bilangan orang dan peratusan, tetapi ia bukan “double.”</li>
        <li><b>Had.</b> Satu musim panas, daripada pejabat yang menjalankan projek perintis. Musim panas mungkin sibuk pun; carta tidak mempunyai jalan perbandingan.</li>
      </ul>
      <p>Kemudian gunakannya sebagai bukti, dengan ulasan, dan kekalkan dakwaan dalam lingkungan yang ditunjukkannya:</p>
      ${ex(`Weekday visitors rose ${M.pct(M.CH_PCT[0])} during the closure (Source B), so the street drew people on ordinary days, not just weekends; whether those people spent money in every shop is a question the chart cannot answer, and Okafor’s falling sales suggest they did not.`, 'Atlas-written')}
      <p>Terlebih mendakwa tentang carta (“the closure doubled business”) ialah cara paling biasa menyalahgunakannya. Dakwaan kecil yang betul lebih baik sebagai bukti daripada yang besar tetapi salah.</p>`,
    cam: { target: [ST.chart + 0.6, 3.4, 0], az: -4, el: 6, dist: 36 }, lit: 'diff', look: {}, scene: 'chart',
    fig: "Sebelum dan semasa",
  },
  {
    kicker: "Q1 · sumber yang tidak bersetuju", title: "Konsesi dan sangkalan", sub: "akui apa yang benar, kemudian jawab selebihnya dengan sumber",
    body: `
      <p class="lede">Sumber akan tidak bersetuju, dan esei yang paling kuat menggunakannya. Penulis meningkatkan kebolehpercayaan mereka apabila mereka menyangkal, membalas atau mengakui hujah yang menentang dan bukti yang bercanggah.</p>
      <p>CED mentakrifkan kedua-dua langkah itu:</p>
      <ul>
        <li><b>Mengakui</b> (concede) ialah menerima semua atau sebahagian dakwaan yang bersaing sebagai betul, bersetuju ia betul dalam keadaan berbeza, atau mengakui had hujah sendiri.</li>
        <li><b>Menyangkal</b> (rebut) ialah menawarkan perspektif yang berbeza tentang hujah dan buktinya, atau menyediakan bukti alternatif yang menunjukkan semua atau sebahagian dakwaan yang bersaing tidak sah.</li>
      </ul>
      <p>Dalam rajah, Source A menolak dakwaan anda dan ia senget. Anda mengakui sebahagian (baji: <i>for most shops</i>), dan Source C menolak balik. Dakwaan berdiri semula, lebih sempit dan lebih mantap.</p>
      ${ex(`Okafor’s loss is real: her sales “fell by a fifth” during the pilot (Source A). But Lin found the same pattern elsewhere and the fix for it: towns that kept their bulky-goods stores “added short-term loading spaces on side streets” (Source C). The problem is not the closure but a closure without loading.`, "Ditulis oleh Atlas: akui, kemudian sangkal dengan sumber")}
      <p>Tiga perkara untuk diperhatikan:</p>
      <ul>
        <li>Konsesi itu <b>khusus</b> dan dipetik, bukan “some may disagree” yang kabur.</li>
        <li>Sangkalan menggunakan <b>sumber lain</b>, jadi kedua-duanya berbual: sintesis.</li>
        <li>Dakwaan keluar <b>dihadkan</b> (qualified). Hujah ialah sebahagian wacana yang berterusan, jadi yang berkesan sering mengelak istilah mutlak; pengubah seperti <i>most</i>, <i>often</i>, <i>only if</i> menghadkan dakwaan kepada apa yang disokong bukti.</li>
      </ul>`,
    cam: { target: [ST.counter, 2.6, 0], az: -6, el: 10, dist: 40 }, lit: 'concede', look: {}, scene: 'counter',
    fig: "Akui, kemudian sangkal",
  },
  {
    kicker: "Q1 · baris rubrik B", title: "Baris B, langkah demi langkah", sub: "bukti dan ulasan: 0 hingga 4 markah",
    body: `
      <p class="lede">Baris B ialah empat daripada enam mata. Setiap langkah naik memerlukan lebih banyak sumber dan, terutamanya, ulasan yang lebih baik.</p>
      ${rowB}
      <p>Baris B menilai keseluruhan esei; di sini satu perenggan yang ditulis oleh Atlas menaiki tangga supaya anda dapat melihat setiap langkah. (Tulisan dengan kesilapan yang mengganggu komunikasi tidak boleh memperoleh mata keempat.)</p>
      ${ex("Closing Main Street is a good idea because it makes the town better. A better town is good for everyone, so Millbrook should do it.", "0: mengulangi tesis; tiada sumber")}
      ${ex("Source B is a chart about how many people visited Main Street before and during the closure. Source E is a photograph of the street with people and tables. These sources are about the closure.", "1: dua sumber, diringkaskan")}
      ${ex("Source B shows that more people visited during the closure. Source C says restaurants did well. Source E shows people at tables. This proves that closing the street is good, because people like it.", "2: tiga sumber; penjelasan yang terlalu mudah, tiada aliran penaakulan")}
      ${ex(`Closing Main Street brings people downtown. Weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} during the pilot (Source B), and the tourism photo shows tables and crowds in the roadway (Source E). Lin found that restaurants and cafés “gained the most” (Source C). More people on the street means more customers for the town’s businesses.`, "3: bukti khusus daripada tiga sumber untuk dakwaan; menerangkan sebahagiannya")}
      ${ex(`Closing Main Street brings people downtown, and the kind of visit it brings matters. Weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} during the pilot (Source B), a ${M.pct(M.CH_PCT[0])} rise on ordinary days, not only on busy weekends. The tourism photo shows why: with the cars gone, the roadway becomes space to sit, and café tables fill it (Source E). That is where Lin found the gains, since restaurants and cafés “gained the most” (Source C) because their customers linger. The closure rewards the businesses people stay in, which is the case for closing the street, and also the first sign of who it may leave behind.`, "4: setiap bukti diterangkan, dan perenggan memimpin ke dakwaan seterusnya")}
      <p>Dari 3 ke 4 buktinya hampir tidak berubah; ulasannya yang berubah. Yang 3 berakhir dengan generalisasi (“more customers for the town’s businesses”) yang dipercanggahkan oleh Source C sendiri. Yang 4 menerangkan setiap butiran dan memalingkan perenggan ke arah dakwaan seterusnya.</p>`,
    cam: { target: [ST.stair, 2.6, 0], az: -18, el: 14, dist: 36 }, lit: 'climber', look: {}, scene: 'stair',
    fig: "Baris B, 0 hingga 4",
  },
  {
    kicker: "Q1 · baris rubrik C", title: "Kecanggihan", sub: "Baris C: satu mata untuk kerumitan yang menjadi sebahagian daripada hujah",
    body: `
      <p class="lede">Baris C memberi satu mata untuk “sophistication of thought and/or a complex understanding of the rhetorical situation.” Ia diperoleh oleh hujah secara keseluruhan, bukan oleh satu frasa.</p>
      <p>Peraturan keputusan rubrik untuk esei sintesis menyenaraikan empat cara memperolehnya:</p>
      <ol>${M.ROWC.map(r => `<li>${r[0].toUpperCase() + r.slice(1)}.</li>`).join('')}</ol>
      <p>Dua yang pertama paling boleh dipercayai dalam esei sintesis. Dalam rajah, pendirian terletak antara dua sumber yang saling menarik (lebih ramai pengunjung, Source B; tiada jalan masuk, Source F), dan gelanggang konteks yang lebih luas melebar di sekeliling mereka: soalan tentang untuk siapa jalan awam.</p>
      <p>Jawapan <i>tidak</i> memperoleh mata apabila ia:</p>
      <ul>
        <li>cuba meletakkan dalam konteks, tetapi kebanyakannya dengan generalisasi menyeluruh (“Throughout history, people have always loved walking”);</li>
        <li>hanya membayangkan atau mencadangkan hujah lain;</li>
        <li>menggunakan ayat atau perbendaharaan kata yang rumit yang tidak menambah baik hujah.</li>
      </ul>
      <p>Dan nota rubrik: mata diberikan hanya jika kecanggihan itu sebahagian daripada hujah pelajar, bukan sekadar frasa atau rujukan. Satu “however” dalam kesimpulan bukan hujah yang bernuansa; pendirian yang dibina daripada ketegangan, dan dihadkan olehnya dalam setiap perenggan, ialah hujah yang bernuansa.</p>
      <p>Kurang memahami kerumitan sesuatu isu membawa kepada pemudahan berlebihan. Kecanggihan ialah sebaliknya: melihat bahawa pengunjung dalam Source B dan penduduk dalam Source F kedua-duanya nyata, dan berhujah untuk jalan yang menjawab kedua-duanya. Ia juga <b>had</b>: menyatakan apa yang tidak dapat dibuktikan oleh sumber terbaik anda.</p>`,
    cam: { target: [ST.context, 1.4, 0.6], az: -6, el: 34, dist: 56 }, lit: 'tension', look: {}, scene: 'context',
    fig: "Ketegangan, dalam konteks",
  },
  {
    kicker: "Q1 · esei penuh", title: "Esei contoh, dinilai", sub: "prompt Atlas, satu esei, baris demi baris",
    body: `
      <p class="lede">Esei yang ditulis oleh Atlas tentang prompt Main Street, kira-kira 450 patah perkataan, panjang yang boleh dicapai oleh jawapan 40 minit yang kuat. Kemudian markah, baris demi baris.</p>
      ${ex("Every town’s main street was built for a purpose, and for most of the last century that purpose was the car. Millbrook’s summer pilot suggests the street can serve more people with the cars gone. <u>The town should close Main Street to cars for good, but only if it builds in the access that deliveries and residents with disabilities need; without that, the closure trades one group of users for another.</u>", "perenggan 1")}
      ${ex(`The strongest case for closing the street is that people come. During the pilot, average weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} and weekend visitors from ${M.n0(C.before[1])} to ${M.n0(C.during[1])} (Source B), an increase of more than a third on weekends. The tourism office’s photograph shows what those numbers looked like: café tables in the roadway and a crowd on foot (Source E). Both sources come from offices that want the pilot to look good, and the photo was taken on a summer Saturday, the busiest day there is. But a count is still a count, and a ${M.pct(M.CH_PCT[0])} rise on ordinary weekdays means the street drew people who were not there before. A main street that more people visit is doing its job better.`, "perenggan 2")}
      ${ex("More visitors do not mean every shop gains. Dana Okafor, who has sold hardware on Main Street for twenty-two years, writes that her sales “fell by a fifth” because her customers “do not carry forty-pound bags of mulch three blocks” (Source A). Her loss is real, and Priya Lin’s research confirms the pattern: restaurants and cafés “gained the most,” while stores selling bulky goods “lost sales in the first year” (Source C). Yet Lin also reports what fixed it: towns that kept such stores “added short-term loading spaces on side streets.” Okafor’s problem is not the closure itself but a closure without loading, and that is a problem the town can solve.", "perenggan 3")}
      ${ex("The same is true of access. The delivery drivers’ association says its members “can serve a car-free Main Street” if deliveries are allowed “before 10 a.m.” and side-street loading zones stay (Source D). Ruth Abernathy, who uses a wheelchair, found the nearest accessible space “three blocks away, up the Elm Street hill”; she was glad the street was lively but “could not get to it” (Source F). Her warning, that a street “for people” can become “a street for some people,” names the real risk. Drop-off points at each end and a market-day shuttle are small costs next to the business a busy street brings.", "perenggan 4")}
      ${ex("The question, then, is not whether cars or people own Main Street, but whether everyone can still reach it. Millbrook should close it, and should judge the closure by the people who could not come before: the shopper with a bag of mulch, the driver with a refrigerator, the woman in the wheelchair.", "perenggan 5")}
      <table class="data"><tr><th>baris</th><th>markah</th><th>sebab</th></tr>
        <tr><td>A tesis</td><td>1 daripada 1</td><td>Ayat bergaris bawah mengambil pendirian yang boleh dipertahankan dan dihadkan (close it, only with access) yang disokong sumber dan boleh dipertikaikan oleh pembaca. Ia bukan ulangan dan bukan “some say.”</td></tr>
        <tr><td>B bukti dan ulasan</td><td>4 daripada 4</td><td>Keenam-enam sumber dipetik; sekurang-kurangnya tiga diperlukan. Setiap perenggan isi membuat satu dakwaan, memberi bukti khusus (angka, frasa yang dipetik), dan menerangkannya. Dakwaan itu membentuk satu aliran: orang datang; pertambahan tidak sekata, tetapi boleh diperbaiki; akses mesti dibina sekali.</td></tr>
        <tr><td>C kecanggihan</td><td>1 daripada 1</td><td>Ia meneroka ketegangan merentas sumber sepanjang esei (pengunjung berbanding akses, Okafor berbanding Lin), menamakan had bukti terbaiknya sendiri (siapa yang membuat Source B dan E, dan bila), dan meletakkan perdebatan itu dalam soalan yang lebih luas: untuk siapa jalan awam.</td></tr></table>
      <p>${M.EXAM.points} daripada ${M.EXAM.points}. Perhatikan apa yang tidak dilakukannya: ia tidak meringkaskan sumber mengikut urutan, tidak mendakwa lebih daripada yang ditunjukkan carta, dan tidak pernah meninggalkan petikan tanpa ayat tentang maksudnya.</p>`,
    cam: { target: [ST.table + 2.4, 1.4, 0], az: -8, el: 32, dist: 62 }, lit: 'score', look: { score: 1 }, scene: 'table',
    fig: "Enam daripada enam",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const srcFacts = s => [['who', s.who], ['where', s.where], ['kind', s.kind], ['stance', M.STANCE[s.stance]], ['says', s.gist]];
export const PLATES = {
  tablesrc: { text: "Enam sumber prompt contoh Atlas, semuanya rekaan: empat teks, satu carta (Source B) dan satu gambar (Source E).", facts: () => [['texts', "A, C, D, F"], ['visual', "B (kuantitatif), E"], ["petik sekurang-kurangnya", `${E.minSources}`]] },
  pin: { text: "Pendirian anda: dakwaan yang dipertahankan esei. Setiap bukti diikat padanya.", facts: () => [["Baris A", "pendirian yang boleh dipertahankan, 1 mata"]] },
  threads6: { text: "Seutas benang untuk setiap sumber yang digunakan sebagai bukti. Jalur rubrik yang lebih tinggi memerlukan bukti khusus daripada sekurang-kurangnya tiga.", facts: s => [['threads', `${M.tableN(M.U(s, 'table'))} of ${M.SOURCES.length}`], ['needed', `${E.minSources}`]] },
  score: { text: "Markah esei contoh, satu kubus setiap mata.", facts: () => [["Baris A", "1 daripada 1"], ["Baris B", "4 daripada 4"], ["Baris C", "1 daripada 1"], ['total', `${E.points} of ${E.points}`]] },
  sheet: { text: "Kata-kata tetap: kerangka setiap prompt sintesis, sama setiap tahun.", facts: () => [['always', M.STABLE[0]], ['then', `${M.STABLE[1]} …`]] },
  slots: { text: "Dua ruang yang berubah: pengenalan subjek (biru), dan subjek khusus yang mesti dijawab oleh pendirian anda (merah).", facts: s => { const t = M.TOPICS[M.promptAt(s).k]; return [['now', t.from], ["position on", t.subject]]; } },
  section: { text: `Bahagian II: ${E.sectionMin} minit untuk tiga esei, termasuk tempoh membaca ${E.readingMin} minit.`, facts: () => [["setiap esei", `kira-kira ${E.perEssay} minit (CED)`], ['weight', `${Math.round(100 * E.weight)}% daripada peperiksaan`]] },
  plan: { text: "Pelan yang dicadangkan Atlas untuk Soalan 1: baca dalam tempoh membaca, kemudian pelan ringkas, isi, dan bacaan semula.", facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "Jam, menyapu bahagian itu.", facts: s => { const m = M.timeMin(M.U(s, 'timing')); return [['minute', `${Math.floor(m)} of ${E.sectionMin}`], ['doing', M.planAt(m)]]; } },
  ...Object.fromEntries(M.SOURCES.map(s => [`src${s.key}`, { text: `Source ${s.key}, dibaca daripada baris pengenalannya (rekaan).`, facts: () => srcFacts(s) }])),
  reading: { text: "Baris pengenalan: siapa yang membuat sumber, di mana ia muncul, dan dengan itu kepentingan apa yang mungkin dimilikinya.", facts: s => { const t = M.SOURCES[M.srcAt(s).k]; return [['source', t.key], ['who', t.who], ['where', t.where]]; } },
  trays: { text: "Tiga longgokan terhadap pendirian sementara: menyokong, merumitkan, mencabar.", facts: () => ['for', 'complicates', 'against'].map(st => [M.STANCE[st], M.SOURCES.filter(s => s.stance === st).map(s => s.key).join(', ')]) },
  position2: { text: "Pendirian sementara untuk mengasingkan sumber. Ia mungkin berubah selepas sumber diasingkan.", facts: () => [['position', "close Main Street to cars"]] },
  sorted: { text: "Enam sumber, masing-masing diletakkan mengikut pendiriannya. Source A dan F berkongsi pendirian dari perspektif yang berbeza.", facts: () => M.SOURCES.map(s => [`Source ${s.key}`, M.STANCE[s.stance]]) },
  board: { text: "Soalan yang ditanya prompt: sama ada bandar patut menutup jalan utamanya kepada kereta.", facts: () => [["jawab", "ya, tidak, atau ya/tidak dengan syarat"]] },
  thesis: { text: "Tesis yang dimaksudkan. Ulangan terbaring rata; “some say, others say” bergoyang antara dua tempat; pendirian yang boleh dipertahankan berdiri.", facts: s => { const t = M.THESES[M.pinAt(s).k]; return [['now', t.name], ['thesis', t.text], ["Baris A", `${t.pts}`]]; } },
  srcB2: { text: "Source B, carta Pejabat Perancangan, yang akan digunakan sebagai bukti.", facts: () => srcFacts(S('B')) },
  claim: { text: "Dakwaan anda: sebab untuk pendirian anda. Ia berdiri hanya apabila bukti diikat padanya.", facts: () => [['claim', "the closure brings people downtown"]] },
  evthread: { text: "Bukti. Diringkaskan tanpa ulasan, ia tergantung longgar: ia dekat dengan dakwaan tetapi tidak menahannya.", facts: s => [['now', M.threadsU(M.U(s, 'threads')).tie < 0.5 ? 'summary' : "diikat dengan ulasan"]] },
  commentary: { text: "Ulasan: penjelasan anda tentang apa yang ditunjukkan bukti dan mengapa ia menyokong dakwaan.", facts: () => [['CED', "mewujudkan hubungan logik antara bukti dengan dakwaan"]] },
  sentence: { text: "Ayat anda: perkataan anda sendiri membawa perkataan sumber.", facts: () => [['rule', "setiap penggunaan sumber dipetik"]] },
  borrowed: { text: "Bahagian daripada sumber: petikan (perkataan tepat), parafrasa (ideanya dalam perkataan anda), atau ringkasan (perkara utamanya, dimampatkan).", facts: s => { const c = M.CITE[M.citeAt(s).k]; return [['now', c.name], ['example', c.ex]]; } },
  tag: { text: "Petikan: Source C, atau keterangan dalam kurungan, (Lin article).", facts: s => [['now', M.CITE[M.citeAt(s).k].tag]] },
  cards6: { text: "Enam sumber. Aliran penaakulan menggunakan yang diperlukannya: sekurang-kurangnya tiga.", facts: s => [["dipetik setakat ini", `${M.lineSources(M.U(s, 'line'))}`]] },
  linereason: { text: "Aliran penaakulan: tiga dakwaan, masing-masing memimpin ke yang seterusnya, masing-masing ditahan oleh dua sumber.", facts: () => M.CLAIMS.map((c, i) => [`claim ${i + 1}`, `${c.name} (${c.src.join(', ')})`]) },
  thesis2: { text: "Tesis yang dituju oleh dakwaan-dakwaan itu.", facts: () => [['thesis', M.THESES[2].text]] },
  lineev: { text: "Benang bukti, satu sumber pada satu masa.", facts: s => [['threads', `${M.lineShown(M.U(s, 'line'))} of ${M.LINE_N}`], ['sources', `${M.lineSources(M.U(s, 'line'))}`]] },
  chartbars: { text: `Source B (rekaan): ${C.title.toLowerCase()}, sebelum (biru) dan semasa (merah) penutupan.`, facts: () => C.cats.map((c, i) => [c, `${M.n0(C.before[i])} → ${M.n0(C.during[i])}`]) },
  diff: { text: "Perbezaan, semasa tolak sebelum, dan sebagai peratusan daripada sebelum. Ia mengukur pengunjung, bukan jualan.", facts: () => C.cats.map((c, i) => [c, `+${M.n0(M.CH_DIFF[i])} (${M.pct(M.CH_PCT[i])})`]) },
  claim2: { text: "Dakwaan anda, diuji oleh sumber yang tidak bersetuju.", facts: s => [['now', M.counterStep(M.U(s, 'counter'))]] },
  opposing: { text: "Source A menolak balik: pemilik kedai perkakasan yang jualannya jatuh semasa projek perintis.", facts: () => srcFacts(S('A')) },
  concede: { text: "Konsesi: akui bahagian yang benar. Dakwaan dikecilkan kepada kebanyakan kedai, bukan setiap kedai.", facts: () => [['CED', "menerima semua atau sebahagian dakwaan yang bersaing"]] },
  rebut: { text: "Sangkalan: sumber lain (Lin, Source C) menjawab baki bantahan itu.", facts: () => [['CED', "bukti alternatif bahawa sebahagian dakwaan tidak sah"]] },
  stair: { text: "Baris B sebagai tangga: setiap anak tangga ialah satu jalur rubrik.", facts: () => M.ROWB.map(b => [`${b.pts}`, b.comm]) },
  climber: { text: "Satu jawapan, naik apabila bukti dan ulasannya bertambah baik.", facts: s => { const b = M.ROWB[M.stairAt(s).k]; return [['points', `${b.pts}`], ['evidence', b.evid], ['commentary', b.comm]]; } },
  tension: { text: "Ketegangan merentas sumber: lebih ramai pengunjung (Source B) berbanding penduduk yang tidak dapat sampai ke jalan itu (Source F).", facts: () => [["Laluan Baris C", M.ROWC[0]]] },
  pin3: { text: "Pendirian anda, dipegang antara kedua-dua sumber dan dihadkan oleh kedua-duanya.", facts: () => [['position', "close it, with access built in"]] },
  ctx: { text: "Konteks yang lebih luas: perdebatan sebagai sebahagian daripada soalan yang lebih besar.", facts: () => [["Laluan Baris C", M.ROWC[1]]] },
};
