// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French is set inside lang="fr" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Verlaine's (public domain; source in model.js); every other French
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/id/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const one = (t, label = "Dengarkan", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="fr">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.book} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Bahasa dan budaya", sub: "bagaimana sebuah bahasa membawa orang-orang yang menuturkannya",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${fr(M.nb("Comment la langue et la culture s’influencent-elles mutuellement ?"))}</p>
      <p>Start with a number: seventy. In France it is ${fr('soixante-dix')}, sixty-ten, and ninety is ${fr('quatre-vingt-dix')}, four-twenties-ten. In Belgium and French-speaking Switzerland (red in the figure) it is ${fr('septante')} and ${fr('nonante')}. France (blue) keeps the old counting in twenties, and Québec and most of francophone Africa count as France does.</p>
      <p>A number is a small thing, but it is the kind of difference the course is about. French is spoken on five continents, and the exam’s sources come from all of them: a radio report from Montréal, an article from Dakar, a poem from Paris. Which word a speaker uses, and which <i>you</i>, tells you where they are from and how they see the person they are talking to.</p>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write French’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map - 8.4, 0, 3.1], az: 0, el: 64, dist: 46 }, lit: 'septante', look: {}, scene: 'map',
    fig: "Tempat tujuh puluh adalah septante",
  },
  {
    kicker: '2.1 · tu and vous', title: "Register sebagai jarak", sub: "pertanyaan yang sama kepada tiga pendengar",
    body: `
      <p class="lede">Register adalah seberapa formal kamu terhadap seseorang, dan dalam bahasa Prancis ia tertanam dalam kata ganti dan kata kerja. Gambar menggambarkannya sebagai jarak.</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="fr">${x.form}</td><td lang="fr">${x.fr}</td></tr>`).join('')}</table>
      <p>Pertanyaan yang sama, tiga jarak. Kepada teman jaraknya kecil: ${fr('tu')}, ${fr("tu viens")}. Kepada tetangga yang lebih tua jaraknya melebar: ${fr('vous')}, ${fr("vous venez")}. Kepada kepala sekolah jaraknya melebar lagi, dengan gelar (${fr("Madame")}) di atas ${fr('vous')}. Beralih dari ${fr('vous')} ke ${fr('tu')} adalah satu langkah dalam sebuah hubungan, dan bahasa Prancis punya kata kerja untuknya: ${fr('tutoyer')} dan ${fr('vouvoyer')}. ${fr(M.nb("On se tutoie ?"))} meminta izin untuk mengambilnya.</p>
      <p>Register juga merupakan bukti saat kamu membaca. Teks yang menyebut pembacanya ${fr('tu')} (${fr(M.nb("Tu arrives à Montréal… ?"))}) ditujukan kepada anak muda atau sebaya; yang memakai ${fr('vous')} (${fr(M.nb("Madame, Monsieur, nous vous informons que…"))}) bersifat formal, sering bisnis atau lembaga. Soal tentang sasaran pembaca (${fr(M.nb("À qui ce texte s’adresse-t-il ?"))}) sering dijawab oleh bentuk <i>you</i>.</p>
      <p>Dan ia berbeda menurut tempat. Di Québec ${fr('tu')} datang jauh lebih cepat daripada di Prancis, bahkan dengan pelayan atau guru. Di banyak keluarga Afrika Barat, anak-anak mengatakan ${fr('vous')} kepada kerabat yang lebih tua sebagai tanda hormat. Aturannya bukan “vous itu dingin”; melainkan “simak dulu, lalu sesuaikan.”</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "Jaraknya adalah register",
  },
  {
    kicker: '2.2 · regional variety', title: "Menghitung melewati enam puluh", sub: "Prancis, Belgia, dan Swiss",
    body: `
      <p class="lede">Kamu akan mendengar bahasa Prancis dari banyak negara dalam ujian. Angka adalah tempat perbedaan paling mudah terlihat, dan soal menyimak dapat bergantung pada satu angka.</p>
      <table class="data"><tr><th></th>${M.PLACES_N.map(p => `<th>${p}</th>`).join('')}</tr>${M.NUMS.map(n => `<tr><td>${n.v}</td>${n.w.map(w => `<td lang="fr">${w}</td>`).join('')}</tr>`).join('')}</table>
      <ul>
        <li>Prancis menyusun 70 sampai 99 atas dua puluhan: ${fr('soixante-dix')} adalah 60 + 10, ${fr('quatre-vingts')} adalah 4 × 20, ${fr('quatre-vingt-dix-neuf')} adalah 4 × 20 + 10 + 9.</li>
        <li>Belgia dan Swiss mengatakan ${fr('septante')} dan ${fr('nonante')}. ${fr("Huitante")} untuk 80 adalah khas Swiss, dan hanya di kanton Vaud, Valais, dan Fribourg; Jenewa mengatakan ${fr('quatre-vingts')} (merah pada papan menandai kata yang berbeda dari Prancis).</li>
        <li>${fr('Quatre-vingts')} memakai <i>s</i> hanya bila tidak ada yang mengikutinya: ${fr("quatre-vingts ans")}, tetapi ${fr("quatre-vingt-deux ans")}.</li>
      </ul>
      <p>Sistem mana pun benar dalam bahasa Prancismu sendiri; kenali saja semuanya. Harga ${fr("nonante euros")} di Belgia sama dengan 90 euro seperti ${fr("quatre-vingt-dix euros")} di Paris.</p>
      ${one("Ça fait nonante-cinq euros, s’il vous plaît.", "Simak: sebuah harga di Brussel", 'fr-BE')}`,
    cam: { target: [ST.nums, 0, 0.4], az: 0, el: 56, dist: 44 }, lit: 'numboard', look: {}, scene: 'nums',
    fig: "Tujuh puluh sampai sembilan puluh sembilan, tiga cara",
  },
  {
    kicker: '2.3 · the intended audience', title: "Untuk siapa?", sub: "sebuah artikel dan sebuah bagan",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="fr">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): ${fr(M.ARTICLE.lines[0].split(' Attends')[0])} It speaks to a student arriving from elsewhere, as ${fr('tu')}, and gives advice (${fr("Notre conseil…")}). Clues to an audience: the form of address, what the text assumes you already know, and what it asks you to do.</p>
      <p>The chart adds what the article only says in words. Most young people still say ${fr('vous')} to an older stranger (${M.CHART.rows[0][1]}%) or an employer (${M.CHART.rows[1][1]}%), fewer than half to a teacher (${M.CHART.rows[2][1]}%), and almost none to their parents (${M.CHART.rows[4][1]}%): the article’s quick ${fr('tu')}, measured.</p>`,
    cam: { target: [ST.article + 3.6, 2.2, 0], az: -6, el: 12, dist: 74 }, lit: 'article', look: {}, scene: 'article',
    fig: "Baris yang menyebut pembacanya",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "Dua sudut pandang", sub: "sebuah laporan audio",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.REPORT_LANG, label: "Dengarkan laporannya", kind: 'report' })}
      <p>A radio report written for Atlas, voiced from Québec: should French say ${fr('courriel')} or ${fr('e-mail')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${fr(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${fr("Ça ne m’inquiète pas du tout")} and ${fr("jamais été aussi vivant")}; the writer says ${fr("Moi, ça m’inquiète")} and ${fr("C’est de la paresse")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${fr("l’important, c’est que tout le monde se comprenne")}).</p>
      <p>The debate is real. ${fr("Courriel")} was coined in Québec, where the Office québécois de la langue française recommends French words for new things, and France’s official terminology commission adopted it in 2003; in everyday speech in France ${fr('mail')} is still common.</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${fr("optimiste, inquiet, critique, enthousiaste, indifférent, nostalgique, ironique, objectif")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 60 }, lit: 'views', look: {}, scene: 'report',
    fig: "Dua pandangan, satu ikatan",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "Nada dalam sebuah puisi", sub: "Verlaine, Il pleure dans mon cœur",
    body: `
      <p class="lede">Teks Sastra adalah jenis tugas membaca: sebuah puisi, cerita, adegan. Soal nada menanyakan apa yang dirasakan suara itu, dan buktinya ada pada bunyi dan bentuk sama seperti pada kata-katanya.</p>
      <p>Epigraf puisi: ${fr(M.nb(M.POEM.epigraph))}</p>
      ${verse(M.POEM.lines)}
      <p>Paul Verlaine (1844–1896) menerbitkannya dalam ${fr(M.POEM.book)} pada ${M.POEM.year}. Baris pertama dibangun di atas gema: ${fr("il pleure")} (ia menangis) berbunyi hampir seperti ${fr("il pleut")} (hujan turun). Gambar menyorot kedua sisi gema itu: hujan di luar (biru) dan hati di dalam (merah).</p>
      <p>Nadanya melankolis, kelelahan tanpa sebab. Sang penutur mencari sebabnya dan tidak menemukan apa-apa: ${fr(M.nb("Quoi ! nulle trahison ?"))} (Apa! tidak ada pengkhianatan?), ${fr("Ce deuil est sans raison")}. Bait terakhir menyebut yang terburuk: ${fr("la pire peine / De ne savoir pourquoi")}, rasa sakit terburuk adalah tidak tahu mengapa. Baris-baris pendek dan ${fr('cœur')} dan ${fr('pluie')} yang berulang membuat puisi itu terdengar seperti hujan tetap yang dilukiskannya.</p>
      <p>Kata nada untuk ujian: ${fr("mélancolique, nostalgique, résigné, angoissé, serein, joyeux, ironique")}.</p>`,
    cam: { target: [ST.poem, 5.4, 0], az: -6, el: 8, dist: 36 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "Hujan di luar, hati di dalam",
  },
  {
    kicker: '2.6 · passé composé and imparfait', title: "Menceritakan sebuah kisah", sub: "latar dengan imparfait, peristiwa dengan passé composé",
    body: `
      <p class="lede">Setiap cerita dalam bahasa Prancis memakai dua kala lampau sekaligus. Imparfait melukiskan latarnya; passé composé menggerakkan alurnya.</p>
      ${passage(M.STORY.map(x => x.fr))}
      ${one(M.STORY.map(x => x.fr).join(' '), "Dengarkan ceritanya", 'fr-CA')}
      <p>Malam Natal di Kota Québec, ditulis untuk Atlas (${fr('tourtière')} adalah pai daging khas ${fr('réveillon')} di Québec). Pada garis waktu di gambar, imparfait berupa rentang (biru): ${M.STORY.filter(x => x.span).map(x => fr(x.verb)).join(', ')} sedang berlangsung, tanpa awal atau akhir yang terlihat. Passé composé berupa tonggak (merah): ${M.STORY.filter(x => x.at !== undefined).map(x => fr(x.verb)).join(', ')} terjadi, satu demi satu, di dalam latar itu.</p>
      <ul>
        <li><b>Imparfait</b>: latar, deskripsi, waktu dan cuaca (${fr("c’était, il faisait froid")}), apa yang sedang berlangsung (${fr('préparait')}), apa yang dulu biasa terjadi.</li>
        <li><b>Passé composé</b>: peristiwa yang sudah selesai secara berurutan, terutama setelah ${fr("tout à coup")}.</li>
      </ul>
      <p>Kalimat terakhir memuat keduanya: ${fr(M.nb("ma cousine est entrée : elle arrivait de Paris"))}. Dia masuk (sebuah peristiwa); dia dalam perjalanan dari Paris (latar dari peristiwa itu). Saat membaca, pergantian kala memberi tahu kapan tindakan dimulai; saat menulis, ketepatannya menunjukkan ragam struktur yang dihargai oleh baris penguasaan bahasa.</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "Rentang dan tonggak",
  },
  {
    kicker: '2.7 · the passé composé', title: "Membentuk passé composé", sub: "avoir atau être, dan participe",
    body: `
      <p class="lede">Passé composé terdiri dari dua kata: kata kerja bantu dalam kala kini, lalu participe lampau. Sebagian besar kata kerja memakai ${fr('avoir')}; sejumlah kecil memakai ${fr('être')}. Papan ini mengonjugasikan satu contoh dari masing-masing, satu orang demi satu orang.</p>
      <table class="data"><tr><th></th><th lang="fr">fêter (avoir)</th><th lang="fr">arriver (être)</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="fr">${p}</td><td lang="fr">${M.PC_AVOIR[i]}</td><td lang="fr">${M.PC_ETRE[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>Dengan ${fr('être')}, participe menyesuaikan diri dengan subjek seperti kata sifat: ${fr("elle est arrivée")}, ${fr("ils sont arrivés")}, ${fr("elles sont arrivées")}.</li>
        <li>Kata kerja ${fr('être')} adalah kata kerja pergi dan datang serta perubahan keadaan: ${M.WITH_ETRE.map(fr).join(', ')}; dan setiap kata kerja refleksif (${fr("je me suis levée")}).</li>
        <li>Dengan ${fr('avoir')}, participe tidak menyesuaikan diri dengan subjek (${fr("elles ont fêté")}); ia hanya menyesuaikan diri dengan objek langsung yang diletakkan sebelumnya (${fr("la fête qu’elles ont organisée")}).</li>
      </ul>
      <p>Imparfait hanya satu langkah: ambil bentuk ${fr('nous')} dari kala kini, buang ${fr('-ons')}, tambahkan ${fr("-ais, -ais, -ait, -ions, -iez, -aient")}: ${M.IMPF.map(fr).join(', ')}. Hanya ${fr('être')} yang tidak beraturan (${fr('j’étais')}).</p>
      <table class="data"><tr><td>passé composé</td><td lang="fr">${M.CUES.pc.join(', ')}</td></tr><tr><td>imparfait</td><td lang="fr">${M.CUES.impf.join(', ')}</td></tr></table>
      <p>Kata penanda membantu, tetapi maknalah yang menentukan: ${fr("Chaque année, nous fêtions Noël chez mes grands-parents, mais cette année-là, nous l’avons fêté à Paris.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'pcboard', look: {}, scene: 'past',
    fig: "J’ai fêté, je suis arrivé",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "Idiom", sub: "ungkapan yang maknanya lebih dari kata-katanya",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="fr">${d.fr.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${fr("Il m’a posé un lapin")}: he put down a rabbit for me?), look for the figurative one.</p>
      <p>Some expressions belong to a place. One exclamation, <i>how great!</i>, four ways:</p>
      <table class="data">${M.COOL.map(([e, w]) => `<tr><td lang="fr">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${fr(M.COOL[1][0])} is fine in a conversation and out of place in an argumentative essay, where ${fr("il faut souligner que")} or ${fr("sans aucun doute")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "Lima idiom, satu per satu",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "Satu benda, tiga kata", sub: "Bahasa Prancis di dunia",
    body: `
      <p class="lede">Bahasa Prancis adalah satu bahasa dengan kosakata regional. Sumber ujian berasal dari banyak tempat, jadi hal yang sama bisa punya nama berbeda dalam dua sumber di satu set soal.</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="fr">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>Waktu makan adalah jebakannya. Di Québec, Belgia, dan Swiss, ${fr("le déjeuner")} berarti sarapan dan ${fr("le dîner")} berarti makan siang; di Prancis, keduanya berarti makan siang dan makan malam. Undangan ${fr("à dîner")} berarti tengah hari di Brussel dan malam hari di Paris.</p>
      <p>Lebih banyak kata dari berbagai penjuru dunia berbahasa Prancis:</p>
      <table class="data">${M.MORE.map(([a, b, c]) => `<tr><td lang="fr">${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>Kata regional bukanlah kesalahan: CED meminta kamu memahami ‘beragam penutur bahasa sasaran’, bukan satu ragam baku. Untuk tulisanmu sendiri, pilih satu ragam dan bertahanlah di dalamnya, dan bila tidak tahu suatu kata, jelaskan saja maknanya (sirkumlokusi, Bab 1).</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "Satu baris demi satu baris",
  },
  {
    kicker: '2.10 · written conventions', title: "Menulis dengan benar", sub: "aksen, huruf kecil, spasi",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${fr(M.MARKS.wrong.join(' '))} → ${fr(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${fr(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>Accents that tell words apart</b>: ${fr('où/ou')} (where, or), ${fr('à/a')} (to, has), ${fr('là/la')} (there, the), ${fr('dû/du')}.</li>
        <li><b>Small letters</b> for days, months and languages: ${fr("le lundi, en mai, le français")}. A nationality is capitalized as a noun and not as an adjective: ${fr("les Français")}, but ${fr("la cuisine française")}.</li>
        <li><b>Spaces before</b> ${fr('? ! : ;')} and inside ${fr("« guillemets »")}, the French quotation marks: ${fr(M.nb("Il a dit : « Tu viens ? »"))}</li>
        <li><b>Accents on capitals</b> are standard in careful writing: ${fr("À bientôt, État")}.</li>
      </ul>
      <p>The essay rubric’s language row counts errors in ‘written language conventions’ against you when they get in the way; a final read for accents takes a minute. The College Board also accepts the 1990 spelling reform (${fr("la nouvelle orthographe")}): ${fr('paraitre')} without its circumflex is not penalized.</p>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "Satu tanda demi satu tanda",
  },
  {
    kicker: '2.11 · organization', title: "Sebuah esai, tertata", sub: "paragraf dan kata-kata yang menghubungkannya",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="fr">${e.fr}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="fr">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${fr("de plus")} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "Lima paragraf, dibagikan satu per satu",
  },
  {
    kicker: '2.12 · integrating sources', title: "Menganyam sumber", sub: "setiap sumber dikaitkan dengan satu klaim",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay requires all three of its sources for full marks in source use.</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td>${x.name} (${x.kind})</td><td lang="fr">${x.claim}</td><td lang="fr">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: by number, title or author, as the prompt allows.</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${fr("Cela montre que…")}, ${fr("Par conséquent,…")}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${fr("Bien que la source 2 affirme que…, …")}; ${fr("bien que")} takes the subjunctive).</li>
      </ul>
      <p>The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 2, 1.6, 0], az: -4, el: 14, dist: 50 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "Sumber yang dikaitkan dengan klaim",
  },
  {
    kicker: '2.13 · comparing celebrations', title: "Sebuah perbandingan budaya", sub: "adat dan perayaan",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&amp;A asks for a comparison in at least one answer.</p>
      <p>The figure ties two celebrations together row by row: the Tabaski, as Senegal and much of West Africa call Eid al-Adha, and Thanksgiving.</p>
      <table class="data"><tr><th></th><th lang="fr">${M.COMPARE.left}</th><th lang="fr">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="fr">${r.l}</td><td lang="fr">${r.r}</td></tr>`).join('')}</table>
      <p>A comparison earns credit when it goes past the list to a perspective. Both are family feasts built around one dish. At the Tabaski the sheep is sacrificed in memory of Abraham, and part of the meat is given to neighbors and to those who have less: the feast is a duty of sharing. Thanksgiving centers on gratitude within the family. The Tabaski follows the Islamic lunar calendar, so it comes about eleven days earlier each year; Thanksgiving is fixed to a weekday.</p>
      <p>A comparison sentence: ${fr("Au Sénégal, les familles partagent la viande du mouton avec leurs voisins, alors qu’aux États-Unis, le repas de Thanksgiving reste surtout familial ; dans les deux cas, cependant, la fête réunit toute la famille autour d’un plat.")}</p>
      <p>Useful structures: ${fr("alors que, tandis que, en revanche, comme, à la différence de, aussi … que, plus … que")}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 62 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "Dua perayaan, dikaitkan baris demi baris",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Eropa Barat dan Maghreb. Bahasa Prancis menghitung tujuh puluh dan sembilan puluh dengan dua cara di sini.", facts: () => [["perbandingan angka", `${M.NUMS.length}`]] },
  septante: { text: "Septante (70) dan nonante (90): Belgia dan Swiss bagian berbahasa Prancis. Huitante (80) dipakai di Vaud, Valais, dan Fribourg.", facts: () => [['70', 'septante'], ['90', 'nonante']] },
  soixante: { text: "Soixante-dix dan quatre-vingt-dix: Prancis, menghitung dalam kelipatan dua puluh. Québec dan sebagian besar Afrika berbahasa Prancis menghitung dengan cara yang sama.", facts: () => [['70', 'soixante-dix'], ['90', 'quatre-vingt-dix']] },
  pair: { text: "Seorang penutur dan seorang pendengar: jarak di antara mereka adalah register, yang ditentukan oleh siapa pendengarnya.", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  numboard: { text: "Tujuh puluh sampai sembilan puluh sembilan di Prancis, Belgia, dan Swiss bagian berbahasa Prancis. Merah: kata yang berbeda dari kata di Prancis.", facts: s => { const n = M.NUMS[M.turn(s, 'nums', M.NUMS.length).k]; return [[`${n.v}`, n.w.join(' · ')]]; } },
  article: { text: "Sebuah artikel yang ditulis untuk Atlas, bagi siswa yang tiba di Montréal: baris pertamanya menyebut siapa pembacanya.", facts: () => [['audience', "siswa yang datang untuk belajar, disapa dengan tu"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Dua sudut pandang dari sebuah laporan audio yang ditulis untuk Atlas, dan satu titik yang mereka sepakati (ikatan merah).", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["mereka sepakat", M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}: seluruh puisi. Biru: hujan; merah: hati.`, facts: () => [['tone', 'melancholy'], ['published', `${M.POEM.year}`]] },
  timeline: { text: "Satu malam pada garis waktu, dari saat pertama Malam Natal sampai saat terakhirnya.", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "Latarnya, dalam imparfait: apa yang sedang berlangsung, tanpa awal atau akhir yang terlihat.", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.fr]) },
  events: { text: "Peristiwanya, dalam passé composé: sudah selesai, berurutan.", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.fr]) },
  pcboard: { text: "Passé composé: fêter dengan avoir, arriver dengan être (participe-nya menyesuaikan diri dengan subjek).", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PC_AVOIR[k]} · ${M.PC_ETRE[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.fr.join(' ')}: kata per kata, “${d.lit}”.`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "Satu benda, kata dari tiga tempat: Prancis, Québec, dan Belgia.", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "Sebuah pertanyaan yang diketik tergesa-gesa, diperbaiki satu konvensi demi satu konvensi.", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "Paragraf-paragraf sebuah esai, masing-masing dibuka oleh kata penghubung.", facts: () => M.ESSAY.map(e => [e.part, e.fr]) },
  srcs: { text: "Tiga sumber, masing-masing dikaitkan dengan klaim yang didukungnya, dan dikutip.", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `Sebuah perbandingan budaya: ${M.COMPARE.left} dan ${M.COMPARE.right}.`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
