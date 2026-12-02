// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ms/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Dengar") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="de">${k}</td><td>${v}%</td></tr>`).join('');
const V2 = o => o.map(i => M.V2.words[i]).join(' ');

export const PAGES = [
  {
    kicker: "Bab 1", title: "Keluarga dan komuniti", sub: "dunia berbahasa Jerman, dan cara kursus ini berfungsi",
    body: `
      <p class="lede">AP German ialah kursus berkomunikasi: memahami bahasa Jerman yang anda baca dan dengar, dan membuat diri anda difahami, tentang kehidupan sebenar di tempat sebenar.</p>
      <p>Bahasa Jerman ialah bahasa rasmi di ${M.COUNTRIES} negara: ${M.REGIONS.map(r => de(r.de)).join(', ')}, dan ${M.PINS.slice(0, 3).map(p => de(p.de)).join(', ')} (timur Belgium yang berbahasa Jerman), serta di ${de("Südtirol")}, sebuah wilayah Itali. Rajah menyalakannya satu demi satu; yang terkecil ialah pin. Kursus ini mahu anda mengenali tempat-tempat ini sebagai komuniti, bukan senarai: apa yang orang hasilkan, apa yang mereka lakukan, dan sebabnya.</p>
      <p>College Board membina kursus ini atas tiga <b>mod komunikasi</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>Enam unit ialah tema, bukan bab tatabahasa: ${M.UNITS.join(', ')}. Tatabahasa diajar di mana ia berguna untuk sesuatu tugasan. Setiap bab di sini mengambil satu tema, objektif pembelajarannya, bahan bacaan dan audio jenis tugasannya, serta tatabahasa yang diperlukan tugasan itu.</p>
      <p>Unit 1 bertanya: ${de("Wie erleben Familien und Gemeinschaften die heutige Welt?")} (Bagaimanakah keluarga dan komuniti mengalami dunia hari ini?)</p>
    `,
    cam: { target: [ST.map - 7, 0, -2.4], az: 0, el: 62, dist: 54 }, lit: 'r0', look: {}, scene: 'map',
    fig: "Tempat bahasa Jerman dituturkan",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "Produk, amalan, perspektif", sub: "apa yang dihasilkan orang, apa yang mereka lakukan, dan mengapa",
    body: `
      <p class="lede">Setiap soalan budaya dalam peperiksaan berpunca daripada tiga perkataan yang ditakrifkan tepat oleh CED.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${de(p.de)}): ${p.def}.</li>`).join('')}</ul>
      <p>Rajah membina satu contoh. <b>Produk</b> ialah kek Ahad (biru), selalunya dibakar di rumah. <b>Amalan</b> ialah ${de("Kaffee und Kuchen")}: sekitar pukul tiga petang Ahad, keluarga, dan selalunya datuk nenek, berkumpul di meja untuk minum kopi dan makan kek. Di bawah kedua-duanya ialah <b>perspektif</b> (merah): ${M.PPP[2].eg}.</p>
      <p>Perspektif itu tertulis dalam undang-undang. Di Jerman, Perkara 140 Undang-Undang Asas mengekalkan peraturan Perlembagaan Weimar bahawa hari Ahad dilindungi sebagai hari rehat, dan kebanyakan kedai tutup; Austria juga menutup kedai pada hari Ahad. Perkataan untuknya ialah ${de("die Sonntagsruhe")}, ketenangan hari Ahad.</p>
      <p>Perspektif dilukis sebagai tanah tempat dua yang lain berdiri, kerana itulah cara garis panduan pemarkahan menggunakannya: markah tertinggi dalam pemahaman budaya memerlukan contoh yang menerangkan bagaimana produk atau amalan berkait dengan perspektif. Menerangkan kek sahaja mendapat sedikit markah; menjelaskan bahawa petang itu panjang kerana hari Ahad milik keluarga mendapat markah.</p>
    `,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Satu amalan yang berdiri di atas satu perspektif",
  },
  {
    kicker: '1.2 · the main idea', title: "Membaca untuk idea utama", sub: "sebuah artikel: tentang apakah ia, dan mengapa ia ditulis?",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas. Multigenerational houses (${de("Mehrgenerationenhäuser")}) are real, backed by a federal program since 2006; this one and its people are hypothetical.</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene; sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${de(M.ARTICLE.lines[M.ARTICLE.main])} (The house is neither a care home nor a nursery school but a meeting place where young and old help each other.) Everything after it shows that help in action.</p>
      <p>Three habits for main-idea questions (${de("Was ist die Hauptidee des Artikels?")}, ${de("Was ist der Zweck des Artikels?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the quotation at the end restates the idea in a speaker’s words.</li>
        <li>Watch for ${de("nicht … sondern")} (not … but): German often puts its point after ${de('sondern')}.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${de('informieren')}, ${de('überzeugen')} (persuade), ${de('kritisieren')}, ${de("werben für")} (promote), ${de('vergleichen')}, ${de('beschreiben')}.</li>
      </ul>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "Ayat yang menjadi perkara artikel itu",
  },
  {
    kicker: '1.3 · supporting details', title: "Butiran sokongan", sub: "mencari fakta yang diminta oleh soalan",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${de("Laut dem Artikel …")} or ${de("Dem Artikel nach …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${de("Wer hilft den älteren Menschen mit dem Handy?")} The article says ${de("Telefon pintar")} and ${de("Senioren")}; the question says ${de("Handy")} and ${de("älteren Menschen")}. The answer is the teenagers (${de("Jugendliche")}).</li>
        <li>${de("Wie viel kostet das Mittagessen?")} ${de("Vier Euro")}, and volunteers cook it.</li>
        <li>${de("Woher kommt das Geld für das Haus?")} From the city and from donations (${de("Spenden")}).</li>
      </ul>
      <p>Expect the paraphrase. The exam rewards recognizing the same fact in different words, so a choice that repeats the article’s exact words is often a trap aimed at a different detail.</p>
      <p>Words worth knowing from this article: ${de("der Stadtteil")} (district), ${de("die Kita")} (daycare, short for ${de("Kindertagesstätte")}), ${de("der Rentner, die Rentnerin")} (retiree), ${de('ehrenamtlich')} or ${de('freiwillig')} (volunteer), ${de("die Spende")} (donation).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "Butiran yang menunjukkannya",
  },
  {
    kicker: '1.4 · promotional material', title: "Bahan promosi", sub: "sehelai risalah: untuk siapa, dan apa yang dimahukannya",
    body: `
      <p class="lede">Bahan Promosi ialah salah satu daripada empat jenis tugasan membaca: iklan, risalah, brosur, laman web yang menjual atau menjemput.</p>
      <p>Risalah ini ditulis untuk Atlas; kafe pembaikan di daerah Lend, Graz, Austria, adalah rekaan (kafe pembaikan sendiri biasa terdapat di seluruh negara berbahasa Jerman):</p>
      ${passage(M.FLYER.lines)}
      <p>Tujuannya (menyala merah) terdapat pada baris ${M.FLYER.purpose + 1}: ${de(M.FLYER.lines[M.FLYER.purpose])} Ia menjemput orang membawa barang rosak dan membaikinya bersama-sama. Bentuk perintah ${de("Bring … mit")} menyapa pembaca sebagai ${de('du')}, seperti kebanyakan iklan yang ditujukan kepada orang ramai sekarang.</p>
      <p>Teks promosi memadatkan butiran dalam baris pendek, dan soalan mengikutinya: bila (${de("jeden ersten Samstag im Monat")}), berapa (${de("Eintritt frei")}), siapa yang membantu (${de('ehrenamtliche')} juruelektrik, tukang jahit dan tukang kayu), dan had (${M.FLYER.items} barang seorang). Tajuk ${de("Wegwerfen? Nicht mit uns!")} (Buang? Bukan di sini!) menamakan perspektif di sebalik amalan itu: barang bernilai untuk disimpan.</p>
    `,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "Apa yang dimahukan oleh risalah itu",
  },
  {
    kicker: '1.5 · audio and chart', title: "Audio dan carta", sub: "laporan radio dengan sebuah tinjauan di sebelahnya",
    body: `
      <p class="lede">Audio dan Carta ialah jenis tugasan mendengar: anda membaca carta, kemudian mendengar sumber audio tentang topik yang sama, dan soalan bertanya tentang setiap satu dan tentang kedua-duanya bersama.</p>
      <p>Carta (tinjauan rekaan terhadap ${M.SURVEY.n} keluarga di Vienna):</p>
      <table class="data"><tr><th lang="de">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>Sekarang laporan, dengan seorang wartawan dan seorang penduduk (ditulis untuk Atlas; suara Austria):</p>
      ${say(M.REPORT, "Dengar laporan itu", 'report', M.REPORT_LANG)}
      <p>Perhatikan apa yang dilakukan audio kepada carta. Ia menukar ${M.SURVEY.rows[0][1]}% menjadi kata-kata (${de("fast zwei von drei")}, hampir dua daripada tiga) dan menonjolkan bar yang rendah (merah): ${de("weniger als jede fünfte")} keluarga aktif dalam kelab (${M.SURVEY.rows[M.CHART_KEY][1]}%). Kemudian penduduk itu memberi sebab yang tidak dapat diberikan carta: ${de("Unter der Woche sind wir alle so eingespannt")} (pada hari bekerja kami semua sangat sibuk).</p>
      <p>Dengar Austria dalam suara itu: ucapan ${de("Grüß Gott")}, dan ${de('fix')} dalam erti Austria “mantap, pasti”. Soalan yang menggabungkan sumber (${de("Laut der Tabelle und dem Bericht …")}) memberi ganjaran tepat kepada hal ini: angka daripada carta, penjelasan daripada suara.</p>
    `,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -10, el: 18, dist: 42 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Bar yang dibicarakan oleh laporan itu",
  },
  {
    kicker: '1.6 · gender', title: "Der, die, das", sub: "tiga jantina, satu jamak, dan perkataan yang mengikuti kata nama",
    body: `
      <p class="lede">Every German noun has a gender: masculine (${de('der')}), feminine (${de('die')}) or neuter (${de('das')}). The noun decides, and the article, the adjective and the verb follow it.</p>
      <p>Use a variety of grammatical structures. In the figure the noun (blue) changes first, then the words around it, their endings in red. The first stud on each tile shows gender (red feminine, blue neuter), the second number (red plural):</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="de">${f.words.join(' ')}</td><td>${M.GENDER[f.g]}</td><td>${f.en}</td></tr>`).join('')}</table>
      <ul>
        <li>Learn every noun with its article: ${de("der Tisch, die Lampe, das Fenster")}. The gender is grammatical, not natural: ${de("das Mädchen")} (the girl) is neuter, because every noun in ${de('-chen')} is.</li>
        <li>Some endings help: ${de("-ung, -heit, -keit, -schaft")} are feminine (${de("die Gemeinschaft")}); ${de("-chen, -lein")} neuter.</li>
        <li>The plural article is ${de('die')} for all three genders; the plural ending varies (${de("Nachbarn, Kinder, Feste")}).</li>
        <li>Many nouns for people add ${de('-in')} for a woman: ${de("der Nachbar, die Nachbarin")}.</li>
      </ul>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "Kata nama berubah; perkataannya mengikut",
  },
  {
    kicker: '1.7 · the four cases', title: "Empat kasus", sub: "artikel memberitahu siapa melakukan apa kepada siapa",
    body: `
      <p class="lede">Bahasa Jerman menandakan tugas setiap frasa nama dalam ayat pada artikelnya. Terdapat empat kasus ini.</p>
      <p>Ayat dalam rajah mengandungi keempat-empatnya: ${de(M.SENTENCE.words.join(' ') + '.')} (${M.SENTENCE.en}) Setiap kata nama ialah maskulin, namun artikelnya berubah mengikut peranannya, dan papan di belakang menyalakan bentuk yang diambilnya:</p>
      <table class="data"><tr><th>kasus</th><th>soalan</th><th>di sini</th><th>tugas</th></tr>${M.ROLES.map(r => `<tr><td>${M.CASE_EN[r.c]}</td><td lang="de">${r.q}</td><td lang="de">${M.SENTENCE.words[r.art]} ${M.SENTENCE.words[r.noun]}</td><td>${r.role}</td></tr>`).join('')}</table>
      <table class="data"><tr><th></th>${M.GENDERS.map(g => `<th lang="de">${g}</th>`).join('')}</tr>${M.ART.map((row, r) => `<tr><td lang="de">${M.CASES[r]}</td>${row.map(a => `<td lang="de">${a}</td>`).join('')}</tr>`).join('')}</table>
      <ul>
        <li>Hanya maskulin yang berubah dalam akusatif: ${de("der → den")}. ${de("Die")} dan ${de('das')} kekal sama.</li>
        <li>Preposisi mengambil kasus tetap: ${de("mit, bei, nach, von, zu, aus, seit")} mengambil datif (${de("mit dem Opa")}); ${de("für, ohne, gegen, durch, um")} akusatif (${de("für den Opa")}).</li>
        <li>Genitif kebanyakannya bahasa tulisan; dalam pertuturan ${de('von')} + datif sering menggantikannya (${de("der Ball von dem Nachbarn")}, ${de("vom Nachbarn")}).</li>
      </ul>
    `,
    cam: { target: [ST.cases, 0.4, 0.8], az: 0, el: 50, dist: 44 }, lit: 'artboard', look: {}, scene: 'cases',
    fig: "Setiap artikel menyalakan kasusnya",
  },
  {
    kicker: '1.8 · word order', title: "Kata kerja datang kedua", sub: "apa-apa boleh di depan; kata kerja tidak pernah berpindah",
    body: `
      <p class="lede">Dalam ayat penyata Jerman, kata kerja yang dikonjugasi ialah unsur kedua. Apa yang di depan terpulang kepada anda; kata kerja kekal di tempatnya, dan subjek berpindah ke belakangnya jika sesuatu yang lain mengambil tempat di depan.</p>
      <p>Rajah menggelongsorkan frasa satu ayat mengelilingi kata kerja (merah) di slot 2:</p>
      <table class="data">${M.V2.orders.map((o, i) => `<tr><td lang="de">${V2(o)}.</td><td>pertama: ${M.V2.first[i]}</td></tr>`).join('')}</table>
      <p>Ketiga-tiganya bermaksud ${M.V2.en} Yang ketiga hanya mungkin kerana kasus menandakan peranan: ${de("den Enkel")} ialah akusatif, jadi dialah yang dilawati di mana-mana pun ia berada. Meletakkannya di depan memberinya penekanan (cucu itulah yang dilawatinya, bukan orang lain).</p>
      <ul>
        <li>Unsur di tempat pertama boleh panjang: ${de("Jeden Sonntag nach dem Mittagessen besucht …")}; ia tetap dikira satu.</li>
        <li>${de("Und, aber, oder, denn, sondern")} berada di luar kiraan: ${de("…, aber am Sonntag besucht der Opa …")}.</li>
        <li>Soalan ya/tidak meletakkan kata kerja di depan: ${de("Besucht der Opa den Enkel?")} Kata tanya mengambil slot 1: ${de("Wann besucht der Opa den Enkel?")}</li>
      </ul>
      <p>Memulakan dengan frasa masa dan menyongsangkan ialah cara pantas untuk menunjukkan kepelbagaian struktur dalam tugasan bertutur.</p>
      ${one("Am Sonntag besucht der Opa den Enkel.", "Dengar: frasa masa di depan")}
    `,
    cam: { target: [ST.v2, 0.6, 0.6], az: 0, el: 40, dist: 38 }, lit: 'v2', look: {}, scene: 'v2',
    fig: "Kata kerja memegang tempat kedua",
  },
  {
    kicker: '1.9 · family vocabulary', title: "Menamakan sebuah keluarga", sub: "saudara-mara, dan keluarga yang dibentuk orang",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs.</p>
      <p>The figure walks a red line from ${de('ich')} (blue) to each relative in turn: ${M.WALK.map(k => de(M.TREE.find(t => t.key === k).de)).join(', ')}.</p>
      <table class="data">${M.TREE.filter(t => t.key !== 'ich').map(t => `<tr><td lang="de">${t.de}</td><td>${t.en}</td></tr>`).join('')}${M.MORE.map(([a, b]) => `<tr><td lang="de">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Die Eltern")} (parents) and ${de("die Geschwister")} (siblings) are plural-only words for the group; ${de("die Großeltern")} the grandparents.</li>
        <li>Possessives take the noun’s gender and case: ${de("mein Vater, meine Mutter, mein Kind")}; ${de("Ich besuche meinen Vater")} (accusative).</li>
        <li>${de("Die Patchworkfamilie")}, a family with children from earlier relationships, is everyday German, and a good example of a perspective: family is the people who live it, not only the people born into it.</li>
      </ul>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 34 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "Daripada “ich” kepada setiap saudara",
  },
  {
    kicker: '1.10 · opinions and preferences', title: "Menyatakan apa yang anda suka dan fikirkan", sub: "gefallen, mögen, dan pendapat dengan sebab",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. One of the commonest verbs for it works backward from English.</p>
      <p>${de("Mir gefällt das Fest")} means <i>I like the festival</i>, but word for word it says <i>the festival pleases me</i>. The festival is the subject, so the verb agrees with it; the person who likes it is in the dative (${de("mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen")}). In the figure the thing liked (blue) becomes plural and the verb (red) follows: ${M.GEFALLEN.map(g => `${de(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>${de("Mögen")} works like English: ${de("Ich mag Feste")}. ${de("Gern")} with a verb says you like doing it: ${de("Ich tanze gern")}; ${de("am liebsten")} is best of all.</li>
        <li>${de("Ich finde, dass …")} and ${de("Ich glaube, dass …")} send the verb to the end: ${de("Ich finde, dass Familienfeste wichtig sind.")}</li>
        <li>${de("Meiner Meinung nach")} fills the first slot, so the verb comes next: ${de("Meiner Meinung nach sind Familienfeste wichtig.")}</li>
      </ul>
      <p>Openers, from tastes to positions: ${M.OPINION.map(de).join(', ')}. On the speaking tasks, an opinion with a reason (${de("weil …")}) and an example is worth far more than the opinion alone.</p>
      ${one("Meinen Großeltern gefallen die alten Dorffeste, aber mir gefallen die Stadtfeste besser.", "Dengar: satu pendapat dengan pertentangan")}`,
    cam: { target: [ST.gefallen, 0.6, 0.4], az: 0, el: 42, dist: 30 }, lit: 'gsentence', look: {}, scene: 'gefallen',
    fig: "Kata kerja mengikut perkara yang disukai",
  },
  {
    kicker: '1.11 · circumlocution', title: "Apabila anda tiada perkataannya", sub: "perifrasis dan parafrasa",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure a speaker doesn’t know a German word for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${de(`${M.GAP.before} ${M.GAP.fill.join(' ')}`)} (On Saturday we are having a party where everyone brings something.)</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="de">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>German gives you a second tool: build the word. Compounds are made of parts you know, so ${de("das Familienfest")} (family party) or ${de("das Nachbarschaftsfest")} (neighborhood party) is often understood even if no dictionary lists it.</p>
      <p>The rubric rewards this. Its language-control rows credit responses that keep communication going when they hit a gap; switching to an English word drops you out of the language.</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 60 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "Satu huraian di tempat perkataan itu",
  },
  {
    kicker: '1.12 · pronunciation', title: "Sebutan dan tekanan", sub: "umlaut, ch, dan suku kata yang ditekankan",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. A few sounds and one stress rule do most of the work.</p>
      <ul>
        <li><b>Umlauts</b> change meaning, often singular to plural: ${M.UMLAUT.map(([a, b]) => `${de(a)} / ${de(b)}`).join(', ')}. For ${de('ü')}, say “ee” with rounded lips; for ${de('ö')}, “eh” with rounded lips.</li>
        <li><b>ch</b> is soft after ${de("e, i, ä, ö, ü")} and consonants (${de("ich, Milch")}) and throaty after ${de("a, o, u")} (${de("ach, Buch")}).</li>
        <li><b>ei</b> sounds like English “eye” and <b>ie</b> like “ee”: ${de("Wein")}, ${de("Wien")}. <b>w</b> is English v; <b>v</b> is usually f (${de("der Vater")}); <b>z</b> is ts.</li>
      </ul>
      <p>Stress: native German words stress their first syllable, unless it is an unstressed prefix (${de("be-, ge-, er-, ver-, zer-, ent-, emp-")}). Words from Latin and French often stress late. The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="de">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "Dengar")}</td></tr>`).join('')}</table>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w3', look: {}, scene: 'stress',
    fig: "Suku kata bertekanan, perkataan demi perkataan",
  },
  {
    kicker: '1.13 · the Project Q&A', title: "Soal Jawab Projek", sub: "empat soalan, masing-masing didengar dua kali, 40 saat setiap satu",
    body: `
      <p class="lede">The exam’s interpersonal task: after your Project Presentation, a recorded interlocutor asks you four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>Here is a practice set, on a presentation about family celebrations:</p>
      ${say(M.QA.intro, "Dengar: pengenalan", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Soalan ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer the question asked in your first sentence, then support it: a reason (${de("weil …")}) and an example from your research.</li>
        <li>Plan for the comparison. Question 3 asks for one outright: ${de("In meiner Gemeinde dagegen …")} (In my community, on the other hand).</li>
        <li>The interlocutor says ${de('du')}; answer in kind. Fill the 40 seconds: a strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${de("… Entschuldigung, ich meine …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Soalan merentasi jurang",
  },
  {
    kicker: "Peperiksaan · aneka pilihan", title: "Bagaimana aneka pilihan berfungsi", sub: "sebelas set, setiap satu lima soalan",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in German.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that goes beyond the source: ${de("Welche Frage wäre passend für …?")} (which question would suit the author) or which title would suit a report on the same topic.</p>
      <p>Habits that pay:</p>
      <ul>
        <li>Read the introduction line of each source: it names the topic, the kind of source and where it is from.</li>
        <li>Preview the questions before the audio plays, so you listen for something.</li>
        <li>Answers follow the order of the source; the last question is usually about the whole.</li>
      </ul>`,
    cam: { target: [ST.sets, 1.6, 0.6], az: -10, el: 24, dist: 26 }, lit: 'five', look: {}, scene: 'sets',
    fig: "Satu sumber, lima soalan",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Eropah Tengah sebagai relief kertas. Bahasa Jerman dituturkan di tengah benua, dari Laut Utara dan Baltik hingga Alps.", facts: () => [["rasmi di", `${M.COUNTRIES} negara, dan Tyrol Selatan (Itali)`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.de}).`, facts: () => [["Jerman", r.note]] }])),
  ...Object.fromEntries(M.PINS.map((p, i) => [`p${i}`, { text: `${p.name} (${p.de}).`, facts: () => [["Jerman", p.note]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.de}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  article: { text: "Sebuah artikel yang ditulis untuk Atlas. Idea utama ialah ayat 2, bukan ayat 1; yang selebihnya ialah butiran yang menunjukkannya.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "idea utama dan butirannya" : p.main > 0.5 && p.back < 0.5 ? "idea utama" : "belum ada"]]; } },
  flyer: { text: "Sehelai risalah yang ditulis untuk Atlas: bahan promosi. Baris tujuannya menjemput; baris-baris kecil membawa butiran yang diminta oleh soalan.", facts: () => [['limit', `${M.FLYER.items} barang seorang`], ['entry', "Eintritt frei (percuma)"]] },
  chart: { text: `Tinjauan terhadap ${M.SURVEY.n} keluarga (rekaan): apa yang mereka lakukan pada hujung minggu. Lebih daripada satu jawapan dibenarkan, jadi bar melebihi 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "Baris yang ditonjolkan laporan: kelab, yang disertai aktif oleh kurang daripada satu keluarga dalam lima.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "Sumber audio: seorang wartawan dan seorang penduduk, ditulis untuk Atlas, disuarakan dalam bahasa Jerman Austria.", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "Satu ayat sebagai jubin. Kata nama (biru) menetapkan jantina dan bilangan; artikel dan kata sifat mengikutinya, kata kerja mengikut bilangannya. Stud: jantina (merah feminin, biru neuter), kemudian bilangan (merah jamak).", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')], ['gender', M.GENDER[M.FORMS[t.k].g]]]; } },
  casesent: { text: "Satu ayat dengan keempat-empat kasus. Setiap kata nama di sini maskulin, jadi hanya artikel yang menunjukkan tugas setiap satu.", facts: s => { const r = M.ROLES[M.turn(s, 'cases', M.ROLES.length).k]; return [[M.CASE_EN[r.c], `${M.SENTENCE.words[r.art]} ${M.SENTENCE.words[r.noun]}`], ['job', r.role]]; } },
  artboard: { text: "Artikel tentu dalam setiap kasus dan jantina. Pelajarinya sebagai grid: lajur maskulin paling banyak berubah.", facts: s => { const r = M.ROLES[M.turn(s, 'cases', M.ROLES.length).k]; return [['lit', `${M.CASES[r.c]}, ${M.GENDERS[r.g]}: ${M.ART[r.c][r.g]}`]]; } },
  v2: { text: "Kata kerja kedua: satu unsur di depan, kemudian kata kerja yang dikonjugasi, kemudian selebihnya. Subjek berada di belakang kata kerja apabila sesuatu yang lain datang dahulu.", facts: s => { const k = M.turn(s, 'v2', M.V2.orders.length).k; return [['now', V2(M.V2.orders[k])], ['first', M.V2.first[k]]]; } },
  family: { text: "Sebuah keluarga tiga generasi: datuk nenek di belakang, kemudian anak-anak mereka, kemudian cucu-cucu.", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "Hubungan daripada “ich” kepada seorang saudara, dinamakan seperti yang akan disebut penutur.", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.de, t.en]]; } },
  gsentence: { text: "Pendapat dengan gefallen. Apa yang disukai ialah subjek: kata kerja sepakat dengannya (gefällt, gefallen), dan orang yang menyukainya berada dalam datif (mir).", facts: s => { const p = M.gefallenU(M.U(s, 'gefallen')); return [['now', M.GEFALLEN[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "Huraian pengganti: ayat itu bersambung, dengan satu huraian di tempat perkataan itu sepatutnya berada.", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `Perkataan yang penutur tidak ada (“${M.GAP.missing}”). Bertukar kepada bahasa Inggeris menghilangkan maksudnya; menghuraikannya mengekalkannya.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: "Penemu bual (rakaman) dan anda. Setiap soalan didengar dua kali; anda menjawab dalam 40 saat.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "Empat soalan, tidak pernah dilihat lebih awal. Sekurang-kurangnya satu menjemput perbandingan budaya.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "Sumber satu set: dalam bahagian membaca ialah teks (artikel, carta, teks sastera, iklan), dalam bahagian mendengar ialah rakaman.", facts: () => [["set dalam peperiksaan", `${M.EXAM.sets}`]] },
  five: { text: "Lima soalan setiap set, semuanya dalam bahasa Jerman, mengikut susunan sumber.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
