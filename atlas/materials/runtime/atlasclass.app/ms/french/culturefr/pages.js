// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French is set inside lang="fr" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Verlaine's (public domain; source in model.js); every other French
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ms/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const one = (t, label = "Dengar", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="fr">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.book} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Bahasa dan budaya", sub: "bagaimana bahasa membawa orang yang menuturkannya",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${fr(M.nb("Comment la langue et la culture s’influencent-elles mutuellement ?"))}</p>
      <p>Start with a number: seventy. In France it is ${fr('soixante-dix')}, sixty-ten, and ninety is ${fr('quatre-vingt-dix')}, four-twenties-ten. In Belgium and French-speaking Switzerland (red in the figure) it is ${fr('septante')} and ${fr('nonante')}. France (blue) keeps the old counting in twenties, and Québec and most of francophone Africa count as France does.</p>
      <p>A number is a small thing, but it is the kind of difference the course is about. French is spoken on five continents, and the exam’s sources come from all of them: a radio report from Montréal, an article from Dakar, a poem from Paris. Which word a speaker uses, and which <i>you</i>, tells you where they are from and how they see the person they are talking to.</p>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write French’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map - 8.4, 0, 3.1], az: 0, el: 64, dist: 46 }, lit: 'septante', look: {}, scene: 'map',
    fig: "Tempat tujuh puluh ialah septante",
  },
  {
    kicker: '2.1 · tu and vous', title: "Ragam bahasa sebagai jarak", sub: "soalan yang sama kepada tiga pendengar",
    body: `
      <p class="lede">Ragam bahasa ialah tahap rasmi anda dengan seseorang, dan dalam bahasa Perancis ia terbina dalam kata ganti dan kata kerja. Rajah melukisnya sebagai jarak.</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="fr">${x.form}</td><td lang="fr">${x.fr}</td></tr>`).join('')}</table>
      <p>Soalan yang sama, tiga jarak. Kepada kawan jaraknya kecil: ${fr('tu')}, ${fr("tu viens")}. Kepada jiran yang lebih tua ia melebar: ${fr('vous')}, ${fr("vous venez")}. Bagi pengetua ia melebar lagi, dengan gelaran (${fr("Madame")}) di atas ${fr('vous')}. Beralih daripada ${fr('vous')} kepada ${fr('tu')} ialah satu langkah dalam sesuatu hubungan, dan bahasa Perancis ada kata kerja untuknya: ${fr('tutoyer')} dan ${fr('vouvoyer')}. ${fr(M.nb("On se tutoie ?"))} meminta kebenaran untuk mengambilnya.</p>
      <p>Ragam bahasa juga ialah bukti semasa anda membaca. Teks yang memanggil pembacanya ${fr('tu')} (${fr(M.nb("Tu arrives à Montréal… ?"))}) ditujukan kepada anak muda atau rakan sebaya; yang menggunakan ${fr('vous')} (${fr(M.nb("Madame, Monsieur, nous vous informons que…"))}) bersifat rasmi, selalunya perniagaan atau institusi. Soalan tentang khalayak yang dimaksudkan (${fr(M.nb("À qui ce texte s’adresse-t-il ?"))}) sering dijawab oleh bentuk <i>anda</i>.</p>
      <p>Dan ia berbeza mengikut tempat. Di Québec ${fr('tu')} datang lebih awal berbanding di Perancis, walaupun dengan pelayan atau guru. Dalam banyak keluarga Afrika Barat kanak-kanak berkata ${fr('vous')} kepada saudara yang lebih tua sebagai tanda hormat. Peraturannya bukan “vous itu dingin”; ia “dengar dahulu, kemudian sesuaikan.”</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "Jurangnya ialah ragam bahasa",
  },
  {
    kicker: '2.2 · regional variety', title: "Mengira melepasi enam puluh", sub: "Perancis, Belgium dan Switzerland",
    body: `
      <p class="lede">Anda akan mendengar bahasa Perancis dari banyak negara dalam peperiksaan. Nombor ialah tempat perbezaan paling mudah dilihat, dan soalan mendengar boleh bergantung pada satu daripadanya.</p>
      <table class="data"><tr><th></th>${M.PLACES_N.map(p => `<th>${p}</th>`).join('')}</tr>${M.NUMS.map(n => `<tr><td>${n.v}</td>${n.w.map(w => `<td lang="fr">${w}</td>`).join('')}</tr>`).join('')}</table>
      <ul>
        <li>Perancis membina 70 hingga 99 atas dua puluhan: ${fr('soixante-dix')} ialah 60 + 10, ${fr('quatre-vingts')} ialah 4 × 20, ${fr('quatre-vingt-dix-neuf')} ialah 4 × 20 + 10 + 9.</li>
        <li>Belgium dan Switzerland menyebut ${fr('septante')} dan ${fr('nonante')}. ${fr("Huitante")} untuk 80 ialah Switzerland, dan hanya di kanton Vaud, Valais dan Fribourg; Geneva menyebut ${fr('quatre-vingts')} (merah pada papan menandakan perkataan yang berbeza daripada Perancis).</li>
        <li>${fr('Quatre-vingts')} mengambil <i>s</i> hanya apabila tiada apa yang mengikutinya: ${fr("quatre-vingts ans")}, tetapi ${fr("quatre-vingt-deux ans")}.</li>
      </ul>
      <p>Mana-mana sistem betul dalam bahasa Perancis anda sendiri; cuma kenali kesemuanya. Harga Belgium ${fr("nonante euros")} ialah 90 euro yang sama dengan ${fr("quatre-vingt-dix euros")} di Paris.</p>
      ${one("Ça fait nonante-cinq euros, s’il vous plaît.", "Dengarkan: satu harga di Brussels", 'fr-BE')}`,
    cam: { target: [ST.nums, 0, 0.4], az: 0, el: 56, dist: 44 }, lit: 'numboard', look: {}, scene: 'nums',
    fig: "Tujuh puluh hingga sembilan puluh sembilan, tiga cara",
  },
  {
    kicker: '2.3 · the intended audience', title: "Untuk siapa?", sub: "sebuah artikel dan sebuah carta",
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
    fig: "Baris yang menamakan pembacanya",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "Dua sudut pandangan", sub: "sebuah laporan audio",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.REPORT_LANG, label: "Dengar laporan itu", kind: 'report' })}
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
      <p class="lede">Teks Sastera ialah jenis tugasan membaca: puisi, cerita, babak. Soalan nada bertanya apa yang dirasai oleh suara itu, dan buktinya terdapat dalam bunyi dan bentuk sama seperti dalam perkataan.</p>
      <p>Epigraf puisi itu: ${fr(M.nb(M.POEM.epigraph))}</p>
      ${verse(M.POEM.lines)}
      <p>Paul Verlaine (1844–1896) menerbitkannya dalam ${fr(M.POEM.book)} pada ${M.POEM.year}. Baris pertama dibina atas gema: ${fr("il pleure")} (ia menangis) berbunyi hampir sama dengan ${fr("il pleut")} (hujan turun). Rajah menyalakan kedua-dua belah gema itu: hujan di luar (biru) dan hati di dalam (merah).</p>
      <p>Nadanya melankolik, keletihan tanpa sebab. Penutur mencari satu dan tidak menemuinya: ${fr(M.nb("Quoi ! nulle trahison ?"))} (Apa! tiada pengkhianatan?), ${fr("Ce deuil est sans raison")}. Rangkap terakhir menamakan yang paling teruk: ${fr("la pire peine / De ne savoir pourquoi")}, kesakitan terburuk ialah tidak tahu mengapa. Baris pendek dan ${fr('cœur')} dan ${fr('pluie')} yang berulang menjadikan puisi itu berbunyi seperti hujan yang turun tanpa henti yang dilukiskannya.</p>
      <p>Perkataan nada untuk peperiksaan: ${fr("mélancolique, nostalgique, résigné, angoissé, serein, joyeux, ironique")}.</p>`,
    cam: { target: [ST.poem, 5.4, 0], az: -6, el: 8, dist: 36 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "Hujan di luar, hati di dalam",
  },
  {
    kicker: '2.6 · passé composé and imparfait', title: "Menceritakan sebuah kisah", sub: "latar dalam imparfait, peristiwa dalam passé composé",
    body: `
      <p class="lede">Setiap cerita dalam bahasa Perancis menggunakan dua kala lampau serentak. Imparfait melukiskan latar; passé composé menggerakkan plot.</p>
      ${passage(M.STORY.map(x => x.fr))}
      ${one(M.STORY.map(x => x.fr).join(' '), "Dengar cerita itu", 'fr-CA')}
      <p>Malam Krismas di Bandar Québec, ditulis untuk Atlas (${fr('tourtière')} ialah pai daging untuk ${fr('réveillon')} Québec). Pada garis masa rajah, imparfait ialah rentang (biru): ${M.STORY.filter(x => x.span).map(x => fr(x.verb)).join(', ')} sedang berlaku, tanpa permulaan atau pengakhiran yang kelihatan. Passé composé ialah tiang (merah): ${M.STORY.filter(x => x.at !== undefined).map(x => fr(x.verb)).join(', ')} berlaku, satu demi satu, di dalam latar itu.</p>
      <ul>
        <li><b>Imparfait</b>: latar belakang, perihalan, masa dan cuaca (${fr("c’était, il faisait froid")}), perkara yang sedang berlangsung (${fr('préparait')}), perkara yang dahulu biasa berlaku.</li>
        <li><b>Passé composé</b>: peristiwa yang telah selesai secara berturutan, terutamanya selepas ${fr("tout à coup")}.</li>
      </ul>
      <p>Baris terakhir mempunyai kedua-duanya: ${fr(M.nb("ma cousine est entrée : elle arrivait de Paris"))}. Dia masuk (satu peristiwa); dia dalam perjalanan dari Paris (latar belakang bagi peristiwa itu). Semasa membaca, pertukaran kala memberitahu anda bilakah tindakan bermula; semasa menulis, ketepatannya menunjukkan kepelbagaian struktur yang dihargai oleh baris kawalan bahasa.</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "Rentang dan tiang",
  },
  {
    kicker: '2.7 · the passé composé', title: "Membentuk passé composé", sub: "avoir atau être, dan participe",
    body: `
      <p class="lede">Passé composé terdiri daripada dua perkataan: kata kerja bantu dalam kala kini, kemudian participe lampau. Kebanyakan kata kerja menggunakan ${fr('avoir')}; senarai pendek menggunakan ${fr('être')}. Papan itu mengkonjugasikan satu daripada setiap jenis, seorang demi seorang.</p>
      <table class="data"><tr><th></th><th lang="fr">fêter (avoir)</th><th lang="fr">arriver (être)</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="fr">${p}</td><td lang="fr">${M.PC_AVOIR[i]}</td><td lang="fr">${M.PC_ETRE[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>Dengan ${fr('être')}, participe sepadan dengan subjek seperti kata sifat: ${fr("elle est arrivée")}, ${fr("ils sont arrivés")}, ${fr("elles sont arrivées")}.</li>
        <li>Kata kerja ${fr('être')} ialah kata kerja pergi dan datang serta perubahan keadaan: ${M.WITH_ETRE.map(fr).join(', ')}; dan setiap kata kerja refleksif (${fr("je me suis levée")}).</li>
        <li>Dengan ${fr('avoir')}, participe tidak sepadan dengan subjek (${fr("elles ont fêté")}); ia hanya sepadan dengan objek langsung yang diletakkan sebelumnya (${fr("la fête qu’elles ont organisée")}).</li>
      </ul>
      <p>Imparfait hanya satu langkah: ambil bentuk ${fr('nous')} kala kini, buang ${fr('-ons')}, tambah ${fr("-ais, -ais, -ait, -ions, -iez, -aient")}: ${M.IMPF.map(fr).join(', ')}. Hanya ${fr('être')} yang tidak sekata (${fr('j’étais')}).</p>
      <table class="data"><tr><td>passé composé</td><td lang="fr">${M.CUES.pc.join(', ')}</td></tr><tr><td>imparfait</td><td lang="fr">${M.CUES.impf.join(', ')}</td></tr></table>
      <p>Isyarat membantu, tetapi maknalah yang menentukan: ${fr("Chaque année, nous fêtions Noël chez mes grands-parents, mais cette année-là, nous l’avons fêté à Paris.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'pcboard', look: {}, scene: 'past',
    fig: "J’ai fêté, je suis arrivé",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "Simpulan bahasa", sub: "ungkapan yang bermakna lebih daripada perkataannya",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="fr">${d.fr.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${fr("Il m’a posé un lapin")}: he put down a rabbit for me?), look for the figurative one.</p>
      <p>Some expressions belong to a place. One exclamation, <i>how great!</i>, four ways:</p>
      <table class="data">${M.COOL.map(([e, w]) => `<tr><td lang="fr">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${fr(M.COOL[1][0])} is fine in a conversation and out of place in an argumentative essay, where ${fr("il faut souligner que")} or ${fr("sans aucun doute")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "Lima simpulan bahasa, satu demi satu",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "Satu benda, tiga perkataan", sub: "Bahasa Perancis di dunia",
    body: `
      <p class="lede">Bahasa Perancis ialah satu bahasa dengan kosa kata serantau. Sumber peperiksaan datang dari banyak tempat, jadi benda yang sama mungkin mempunyai nama yang berbeza dalam dua sumber daripada satu set.</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="fr">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>Waktu makan ialah perangkapnya. Di Québec, Belgium dan Switzerland, ${fr("le déjeuner")} ialah sarapan dan ${fr("le dîner")} ialah makan tengah hari; di Perancis, kedua-duanya ialah makan tengah hari dan makan malam. Jemputan ${fr("à dîner")} bermaksud tengah hari di Brussels dan waktu petang di Paris.</p>
      <p>Lebih banyak perkataan dari seluruh dunia berbahasa Perancis:</p>
      <table class="data">${M.MORE.map(([a, b, c]) => `<tr><td lang="fr">${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>Perkataan serantau bukan kesilapan: CED meminta anda memahami ‘pelbagai penutur bahasa sasaran’, bukan satu bentuk piawai sahaja. Untuk tulisan anda sendiri, pilih satu ragam dan kekal dengannya, dan apabila anda tidak tahu sesuatu perkataan, huraikannya (perifrasis, Bab 1).</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "Satu baris demi satu baris",
  },
  {
    kicker: '2.10 · written conventions', title: "Menulis dengan betul", sub: "aksen, huruf kecil, ruang",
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
    kicker: '2.11 · organization', title: "Sebuah esei yang tersusun", sub: "perenggan dan perkataan yang menghubungkannya",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="fr">${e.fr}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="fr">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${fr("de plus")} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "Lima perenggan, diagihkan",
  },
  {
    kicker: '2.12 · integrating sources', title: "Menganyam sumber", sub: "setiap sumber dikaitkan dengan satu tuntutan",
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
    fig: "Sumber dikaitkan dengan tuntutan",
  },
  {
    kicker: '2.13 · comparing celebrations', title: "Perbandingan budaya", sub: "adat dan perayaan",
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
  land: { text: "Eropah Barat dan Maghribi. Bahasa Perancis mengira tujuh puluh dan sembilan puluh dalam dua cara di sini.", facts: () => [["nombor dibandingkan", `${M.NUMS.length}`]] },
  septante: { text: "Septante (70) dan nonante (90): Belgium dan Switzerland berbahasa Perancis. Huitante (80) disebut di Vaud, Valais dan Fribourg.", facts: () => [['70', 'septante'], ['90', 'nonante']] },
  soixante: { text: "Soixante-dix dan quatre-vingt-dix: Perancis, mengira dalam kumpulan dua puluh. Québec dan kebanyakan Afrika berbahasa Perancis mengira dengan cara yang sama.", facts: () => [['70', 'soixante-dix'], ['90', 'quatre-vingt-dix']] },
  pair: { text: "Seorang penutur dan seorang pendengar: jarak antara mereka ialah laras bahasa, ditentukan oleh siapa pendengarnya.", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  numboard: { text: "Tujuh puluh hingga sembilan puluh sembilan di Perancis, Belgium dan Switzerland berbahasa Perancis. Merah: perkataan yang berbeza daripada perkataan Perancis.", facts: s => { const n = M.NUMS[M.turn(s, 'nums', M.NUMS.length).k]; return [[`${n.v}`, n.w.join(' · ')]]; } },
  article: { text: "Sebuah artikel yang ditulis untuk Atlas, untuk pelajar yang tiba di Montréal: baris pertamanya menamakan pembacanya.", facts: () => [['audience', "pelajar yang datang untuk belajar, disapa dengan tu"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Dua pandangan daripada laporan audio yang ditulis untuk Atlas, dan satu pandangan yang mereka kongsi (ikatan merah).", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["mereka bersetuju", M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}: keseluruhan puisi. Biru: hujan; merah: hati.`, facts: () => [['tone', 'melancholy'], ['published', `${M.POEM.year}`]] },
  timeline: { text: "Satu malam pada garis masa, dari detik pertama Malam Krismas hingga detik terakhirnya.", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "Latar, dalam imparfait: apa yang sedang berlaku, tanpa permulaan atau pengakhiran yang kelihatan.", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.fr]) },
  events: { text: "Peristiwa, dalam passé composé: telah selesai, mengikut urutan.", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.fr]) },
  pcboard: { text: "Passé composé: fêter dengan avoir, arriver dengan être (participenya sepadan dengan subjek).", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PC_AVOIR[k]} · ${M.PC_ETRE[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.fr.join(' ')}: perkataan demi perkataan, “${d.lit}”.`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "Satu benda, perkataan dari tiga tempat: Perancis, Québec dan Belgium.", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "Soalan yang ditaip tergesa-gesa, dibetulkan satu konvensyen demi satu konvensyen.", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "Perenggan sebuah esei, setiap satu dibuka oleh sebuah penghubung.", facts: () => M.ESSAY.map(e => [e.part, e.fr]) },
  srcs: { text: "Tiga sumber, setiap satu dikaitkan dengan tuntutan yang disokongnya, dan dipetik.", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `Perbandingan budaya: ${M.COMPARE.left} dan ${M.COMPARE.right}.`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
