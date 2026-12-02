// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ms/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="fr">quartier</th><th lang="fr">avant (min)</th><th lang="fr">après (min)</th><th lang="fr">station</th></tr>${M.COMMUTE.map(r => `<tr><td lang="fr">${r.q}</td><td>${r.before}</td><td>${r.after}</td><td lang="fr">${r.tram ? 'oui' : 'non'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="fr">Valmont</th><th lang="fr">avant la fermeture</th><th lang="fr">deux ans après</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="fr">${k}</td><td>${a.toLocaleString('fr-FR')}</td><td>${b.toLocaleString('fr-FR')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Konteks global", sub: "dunia semula jadi, perubahan, dan esei hujah",
    body: `
      <p class="lede">Unit terakhir bertanya bagaimana soalan besar dunia (iklim, tenaga, pengangkutan, bencana, dasar) sampai kepada komuniti berbahasa Perancis, dan apa yang orang lakukan tentangnya.</p>
      <p>Soalan pentingnya: ${fr("Comment les phénomènes mondiaux influencent-ils les communautés francophones ?")} dan ${fr("Quel rôle les individus jouent-ils dans la compréhension et la réponse aux phénomènes mondiaux ?")} (Bagaimanakah fenomena global menjejaskan komuniti berbahasa Perancis, dan apakah peranan individu dalam memahami dan bertindak balas terhadapnya?)</p>
      <p>Rajah itu menyematkan pin pada enam tempat, masing-masing menyala bersama kawasan di sekelilingnya:</p>
      <ul>${M.PLACES.map(p => `<li>${fr(p.fr)} (${p.where}): ${p.what}.</li>`).join('')}</ul>
      <p>Konteks yang disyorkan bagi unit ini ialah Komunikasi Global, Dunia Semula Jadi, Sejarah, Dasar dan Perancangan, dan Pengangkutan. Ia juga ialah kemuncak kursus: ia melatih setiap objektif pembelajaran interpretatif, dan setiap kemahiran yang dinilai oleh <b>Esei Hujah</b>. Separuh kedua bab ini membina satu esei daripada sumbernya hingga draf akhir.</p>`,
    cam: { target: [ST.map + 3, 0, 0], az: 0, el: 64, dist: 80 }, lit: 'p0', look: {}, scene: 'map',
    fig: "Enam tempat, satu dunia",
  },
  {
    kicker: '6.1 · audio report', title: "Laporan audio, didengar dua kali", sub: "intipati dahulu, kemudian butiran dan sikap",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Senegalese voices (the village is hypothetical; the Great Green Wall is real):</p>
      ${say(M.REPORT, "Dengar laporan itu", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map((p, i) => `<li><b>${p.name}</b> (${i ? 'red' : 'blue'} dalam rajah): ${p.listen}. Nota seperti ${p.notes.map(fr).join(', ')}.</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${fr(M.REPORT.at(-1)[1])} The tone is not despair but resolve: the drought accepted, staying and planting chosen.</p>
      <p>Note-taking that works in French: abbreviate as French students do (${fr('bcp')} for ${fr('beaucoup')}, ${fr('pcq')} for ${fr("parce que")}, ${fr('qqch')} for ${fr("quelque chose")}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "Dua kali mendengar, dua jenis nota",
  },
  {
    kicker: '6.2 · article and chart', title: "Artikel dan carta", sub: "satu laluan trem, dalam perkataan dan dalam nombor",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Trams came back to French-speaking cities as mass transit: Nantes reopened a line in 1985, and Casablanca’s tram opened in 2012. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four quartiers to the center:</p>
      ${commute}
      <p>The figure draws each quartier’s time before (paper) and after (blue), and the tram running its line behind. One bar barely moves: ${fr(M.COMMUTE.find(r => !r.tram).q)} (red), the quartier without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.tram, 1.6, -3], az: -10, el: 38, dist: 54 }, lit: 'left', look: {}, scene: 'tram',
    fig: "Quartier yang terlepas daripada trem",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "Menghubungkan dua sumber", sub: "satu tuntutan dalam artikel, satu nombor dalam carta",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${fr("D’après l’article et le tableau, …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="fr">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${fr("Les quartiers desservis mettent environ deux fois moins de temps, mais les Hauts-de-Brune n’ont presque rien gagné : c’est pourquoi leurs habitants se plaignent.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${fr("le tramway a réduit la pollution")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 44 }, lit: 'ties', look: {}, scene: 'link',
    fig: "Setiap tuntutan dikaitkan dengan nombornya",
  },
  {
    kicker: '6.4 · words in context', title: "Perkataan yang anda tidak tahu", sub: "biarkan ayat itu mentakrifkannya",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${fr(M.CONTEXT.words.join(' ').replace(' ,', ','))} The figure lights the clues (blue) around the unknown word (red): ${fr("des mois de")} says it lasts a long time, and ${fr("rationner l’eau")} says what it causes. A long period that forces water rationing: <b>${M.CONTEXT.en}</b>.</p>
      <p>Clues to look for:</p>
      <ul>
        <li><b>Cause and effect</b>: ${fr("donc, c’est pourquoi, par conséquent")} link the word to what it does.</li>
        <li><b>Contrast</b>: ${fr("mais, pourtant, en revanche")} tell you it means the opposite of something you know.</li>
        <li><b>Word parts</b>: ${fr('dé-')} (undo: ${fr('défaire')}), ${fr('re-/ré-')} (again: ${fr('reboiser')}, to replant a forest), ${fr('-eur/-euse')} (a person: ${fr('vendeur')}), ${fr('-té')} (an abstract noun: ${fr('pauvreté')}), ${fr('-ment')} on an adjective (an adverb: ${fr('rapidement')}), ${fr('en-/em-')} + adjective or noun (to make or become: ${fr('enrichir')}, ${fr('embellir')}).</li>
        <li><b>Cognates, with care</b>: ${fr("la pollution")} is pollution, but ${fr('actuellement')} means currently, ${fr('éventuellement')} possibly, ${fr("une librairie")} a bookshop, and ${fr('sensible')} sensitive.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 66 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "Petunjuk di sekeliling perkataan",
  },
  {
    kicker: '6.5 · real conditions', title: "Jika ia berlaku: si + présent", sub: "syarat yang mungkin menjadi kenyataan",
    body: `
      <p class="lede">Hujah bergantung pada syarat: jika ini dilakukan, itu akan menyusul. Bahasa Perancis menandakan betapa mungkin syarat itu melalui kala selepas ${fr('si')}.</p>
      <p>Syarat <b>nyata</b>, yang mungkin berlaku, menggunakan kala kini selepas ${fr('si')}, dan kala depan (atau arahan, atau kala kini) dalam hasilnya: ${fr(M.REAL.words.join(' '))} (${M.REAL.en}) Dalam rajah, syarat (biru) naik, dan hasil (merah) mengikutinya.</p>
      <ul>
        <li>${fr("Si le gouvernement investit dans les trains, les émissions baisseront.")} (futur)</li>
        <li>${fr(M.SI[0].fr)} (impératif)</li>
        <li>${fr("Si on chauffe la glace, elle fond.")} (présent: apa yang sentiasa berlaku)</li>
      </ul>
      <p>Peraturan yang paling kerap dilanggar oleh penutur bahasa Inggeris: <b>jangan sekali-kali kala depan atau kondisional terus selepas ${fr('si')}</b>. ${fr("Si il pleuvra")} dan ${fr("si il pleuvrait")} kedua-duanya salah (dan ${fr("si il")} dielisi menjadi ${fr('s’il')}; ${fr("si elle")} tidak). Bahasa Perancis juga tidak mempunyai subjonctif selepas ${fr('si')}, tidak seperti bahasa Sepanyol. Dalam esei, syarat nyata membuat ramalan yang dapat anda pertahankan: ${fr("Si les villes ferment le centre, l’air s’améliorera.")}</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'realsi', look: {}, scene: 'real',
    fig: "Syarat, kemudian hasilnya",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "Jika begitulah keadaannya: si + imparfait", sub: "membayangkan dan mencadangkan",
    body: `
      <p class="lede">Syarat <b>hipotetikal</b>, yang tidak benar sekarang atau tidak mungkin, menggunakan <b>imparfait</b> selepas ${fr('si')} dan <b>conditionnel présent</b> dalam hasilnya. Jangan sekali-kali kondisional selepas ${fr('si')} itu sendiri.</p>
      <p>Tuas dalam rajah menukar satu ayat daripada nyata kepada hipotetikal; syarat berubah dahulu, kemudian hasilnya:</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="fr">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>Fakta tidak berubah; pandangan penutur terhadapnya yang berubah. Ayat pertama menganggap lebih banyak bas sebagai kemungkinan sebenar, ayat kedua sebagai sesuatu yang tidak dimiliki oleh bandar itu.</p>
      <ul>
        <li><b>Imparfait</b>: bentuk ${fr('nous')} kala kini tolak ${fr('-ons')}, tambah ${fr("-ais, -ais, -ait, -ions, -iez, -aient")} (${fr("nous avons → j’avais")}; ${fr("nous finissons → je finissais")}). Hanya ${fr('être')} yang tidak sekata: ${fr('j’étais')}.</li>
        <li><b>Conditionnel</b>: pangkal kala depan ditambah akhiran yang sama (${fr("laisser → je laisserais")}; ${fr("avoir → j’aurais")}, ${fr("être → je serais")}, ${fr("faire → je ferais")}, ${fr("pouvoir → je pourrais")}).</li>
      </ul>
      <p>Dalam esei, hipotetikal ialah cara semula jadi untuk mencadangkan: ${fr("Si les villes développaient les transports en commun, personne n’aurait besoin de sa voiture.")} Ia juga struktur yang diperhatikan oleh baris kawalan bahasa.</p>`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "Satu tuas: nyata atau hipotetikal",
  },
  {
    kicker: '6.7 · unreal past conditions', title: "Jika begitulah keadaannya: si + plus-que-parfait", sub: "conditionnel passé, untuk penyesalan dan renungan kemudian",
    body: `
      <p class="lede">Syarat tentang masa lampau yang tidak berlaku menggunakan <b>plus-que-parfait</b> selepas ${fr('si')} dan <b>conditionnel passé</b> dalam hasilnya: ${fr(M.PAST.fr)} (${M.PAST.en})</p>
      <p>Tiga corak bersebelahan:</p>
      <table class="data"><tr><th>syarat</th><th>selepas si</th><th>dalam hasil</th><th></th></tr>${M.SI.map(r => `<tr><td>${r.kind}</td><td lang="fr">${r.si}</td><td lang="fr">${r.res}</td><td lang="fr">${r.fr}</td></tr>`).join('')}</table>
      <p>Conditionnel passé ialah ${fr('avoir')} atau ${fr('être')} dalam kondisional, kemudian participe lampau. Kata kerja yang menggunakan ${fr('être')} dalam passé composé menggunakannya di sini juga, dan participenya sepadan dengan subjek. Papan itu menyalakan seorang demi seorang:</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="fr">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="fr">${p}</td>${M.VERBS.map(v => `<td lang="fr">${M.condPast(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>Plus-que-parfait dibentuk dengan cara yang sama dengan imparfait kata kerja bantu: ${fr("si nous avions su")}, ${fr("si elle était partie")}. Campuran dibenarkan apabila sebab lampau mempunyai hasil masa kini: ${fr("Si on avait planté ces arbres il y a vingt ans, il ferait moins chaud aujourd’hui.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'past',
    fig: "Dua kata kerja, seorang demi seorang",
  },
  {
    kicker: '6.8 · cohesive devices', title: "Penghubung", sub: "perkataan antara dua idea",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. The essay’s organization row scores them directly.</p>
      <p>In the figure two clauses stay put and the connector between them (red) changes, and with it the relation:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="fr">${c.a} <b>${c.c}</b>${c.c.endsWith('’') ? '' : ' '}${c.b}</td><td>${c.rel}</td></tr>`).join('')}</table>
      <ul>
        <li>${fr("Cependant")}, ${fr('pourtant')} and ${fr('toutefois')} turn against what came before; ${fr("en revanche")} (in speech also ${fr("par contre")}) sets two things side by side.</li>
        <li>${fr("Bien que")} and ${fr('quoique')} always take the subjunctive, fact or not: ${fr("bien qu’il soit plus cher")} (although it is more expensive). ${fr("Même si")} takes the indicative: ${fr("même s’il est plus cher")}.</li>
        <li>For consequence: ${fr('donc')} inside the sentence, ${fr("par conséquent")} or ${fr("c’est pourquoi")} to open one. For sequence: ${fr("d’abord, ensuite, enfin")}; to conclude: ${fr("en conclusion, en somme")}; to give an example: ${fr("par exemple, autrement dit")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${fr("de plus")} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.4], az: 0, el: 42, dist: 54 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "Klausa yang sama, hubungan yang berbeza",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "Soalan dan tiga sumber", sub: "sebuah audio, sebuah artikel, sebuah carta",
    body: `
      <p class="lede">Esei Hujah (15% daripada peperiksaan, 10 mata, 55 minit) memberikan satu soalan dan tiga sumber yang mengemukakan pandangan berbeza, salah satunya audio yang didengar dua kali. Anda mengambil satu pendirian dan mempertahankannya dengan ketiga-tiganya.</p>
      <p>Arahan dibuka dengan cara yang sama setiap tahun: ${fr(M.INSTR)} Satu soalan latihan penuh, ditulis untuk Atlas (bandar dan nombornya rekaan):</p>
      <p lang="fr"><b>${M.PROMPT}</b></p>
      <p><b>Sumber 1</b>, ${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, "Dengar Sumber 1", 'report', M.LANG, 2)}
      <p><b>Sumber 2</b>, ${M.SOURCES[1].name}:</p>
      <blockquote lang="fr">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>Sumber 3</b>, ${M.SOURCES[2].name}:</p>
      ${chart}
      <p>Baca ketiga-tiganya sebelum memilih pihak, dan catat fungsi setiap satu: audio memberi suara (seorang pembuat roti, doktor, penduduk yang lebih tua), artikel memberi bantahan, carta memberi nombor yang menguji kedua-duanya.</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "Tiga sumber, diagihkan",
  },
  {
    kicker: '6.10 · claims and evidence', title: "Mengaitkan tuntutan dengan sumber", sub: "setiap sumber digunakan, setiap tuntutan disokong",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="fr">${c.fr}</td><td>${c.srcs.map(x => `Source ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in French: ${fr("selon la Source 3, …")}; ${fr("comme l’affirme l’auteur de l’article, …")}; ${fr("le reportage (Source 1) montre que…")}; a short quotation in ${fr('« … »')} or a paraphrase. The CED allows citing by title, author or source number.</p>
      <p>Then turn the claims into a position: ${fr(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "Setiap tuntutan dikaitkan dengan buktinya",
  },
  {
    kicker: '6.11 · organizing the essay', title: "Esei, perenggan demi perenggan", sub: "draf akhir yang telah dikerjakan",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="fr">${p.fr}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${fr("à condition de…")}), which the scoring notes allow; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${fr("certes… cependant…")}); the conclusion ends on a hypothetical (${fr("Si les villes développaient…, personne ne devrait…")}).</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "Lima perenggan, disusun",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "Bagaimana esei dimarkahkan", sub: `${M.TOTAL} mata dalam lima baris`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Scoring notes from the CED that change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘it depends…’) can earn the position point, as long as it directly responds to the prompt.</li>
        <li>A response in English earns no position point, and one mostly in English earns no language-control points.</li>
        <li>Language copied straight from the sources, without paraphrase or summary, earns no language-control points: quote briefly, then say it in your own words.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written French, counts: accents (${fr("à, où, déjà, très, forêt")}), the space before ${fr(': ; ? !')} and inside ${fr('« »')}, and lower case for days, months, languages and adjectives of nationality (${fr("le lundi, en mai, le français, une ville française")}), but a capital for the people (${fr("les Français, les Québécois")}). Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "Lima baris, sepuluh mata",
  },
  {
    kicker: "Peperiksaan · Esei Hujah", title: "55 minit", sub: "kira detik, dua kali mendengar, merancang, menulis, menyemak",
    body: `
      <p class="lede">Dalam peperiksaan, esei diberi ${M.MINUTES} minit. Sebelum audio dimainkan, kira detik ${M.COUNTDOWN} minit muncul: baca soalan dan dua sumber bertulis sementara anda menunggu (${fr("Lisez les instructions, le sujet de l’essai et les sources écrites en attendant le début de l’audio.")}).</p>
      <p>Rajah itu menggerakkan jam sepanjang pelan yang dicadangkan (pembahagian Atlas; hanya kira detik itu milik College Board):</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} min</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>Semasa kira detik, garis bawahi dalam setiap sumber bertulis satu fakta yang boleh anda gunakan dan satu yang perlu anda jawab.</li>
        <li>Gunakan dua kali mendengar seperti yang dilakukan oleh halaman laporan: intipati dahulu, kemudian butiran dan sikap para penutur.</li>
        <li>Rancang di atas kertas sebelum menulis: pendirian dalam satu ayat, tiga tuntutan, satu sumber untuk setiap satu, satu konsesi.</li>
        <li>Tulis dalam bahasa Perancis dari awal; menterjemah daripada bahasa Inggeris memakan masa dan kelihatan dalam baris kawalan bahasa.</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "Jam sepanjang pelan",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Dunia Atlantik: Eropah, Afrika dan Amerika, dalam relief kertas.", facts: () => [["tempat ditanda", `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.fr} (${p.en}): ${p.what}.`, facts: () => [['where', p.where]] }])),
  plays: { text: "Rakaman sepanjang jalur masa, dimainkan dua kali: pemainan pertama (biru) untuk intipati, yang kedua (merah) untuk butiran dan sikap.", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "pemainan kedua" : "pemainan pertama"]]; } },
  radio: { text: "Laporan audio: sebuah kampung Sahel dan kebunnya (ditulis untuk Atlas, suara orang Senegal).", facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: "Minit dari setiap quartier ke pusat bandar, sebelum (kertas) dan selepas (biru) trem (rekaan).", facts: () => M.COMMUTE.map(r => [r.q, `${r.before} → ${r.after}`]) },
  left: { text: "Les Hauts-de-Brune: tiada stesen, jadi hampir tiada perubahan. Rungutan artikel itu, dalam satu nombor.", facts: () => { const r = M.COMMUTE.find(x => !x.tram); return [[r.q, `${r.before} → ${r.after} min`]]; } },
  tram: { text: "Laluan trem, yang menghubungkan quartier utara dengan stesen kereta api.", facts: () => [['stations', `${M.STATIONS}`]] },
  ties: { text: "Setiap tuntutan dalam artikel dikaitkan dengan baris carta yang menyokongnya.", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "Satu perkataan yang tidak diketahui (merah) dan petunjuknya (biru): berapa lama ia berlangsung, dan apa yang disebabkannya.", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: "Syarat nyata: si + présent, kemudian futur. Ia mungkin berlaku.", facts: () => [['', M.REAL.en]] },
  hyposi: { text: "Ayat yang sama, nyata atau hipotetikal: si + imparfait, kemudian conditionnel.", facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: "Pilihan penutur: menganggap syarat itu mungkin, atau tidak begitu.", facts: () => [['real', "si + présent"], ['hypothetical', "si + imparfait"]] },
  conj: { text: "Conditionnel passé: avoir atau être dalam kondisional, kemudian participe lampau (dengan être, ia sepadan).", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.condPast(v, k)).join(' · ')]]; } },
  connector: { text: "Satu penghubung antara dua klausa: ubahlah dan hubungannya berubah.", facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: "Soalan esei: ambil satu pendirian tentangnya.", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "Tiga sumber: laporan audio (didengar dua kali), artikel pendapat, carta.", facts: () => M.SOURCES.map(s => [s.fr, s.name]) },
  claimties: { text: "Tiga tuntutan, masing-masing dikaitkan dengan sumber yang menyokongnya. Setiap sumber digunakan sekurang-kurangnya sekali.", facts: () => M.CLAIMS.map(c => [c.fr, c.srcs.join(' + ')]) },
  paras: { text: "Lima perenggan esei, mengikut urutan.", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `Lima baris garis panduan pemarkahan, ${M.TOTAL} mata kesemuanya.`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `${M.MINUTES} minit: kira detik ${M.COUNTDOWN} minit, kemudian pelan yang dicadangkan.`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "Di mana jam berada.", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
