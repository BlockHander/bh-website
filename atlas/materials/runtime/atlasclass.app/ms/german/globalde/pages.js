// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST, mapX, mapZ } from './world.js';
import { listen } from '/ms/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const shares = `<table class="data"><tr><th lang="de">Stadtteil</th><th lang="de">vorher</th><th lang="de">nachher</th><th lang="de">Radschnellweg</th></tr>${M.SHARE.map(r => `<tr><td lang="de">${r.area}</td><td>${r.before}%</td><td>${r.after}%</td><td lang="de">${r.route ? 'ja' : 'nein'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="de">Testabschnitt Wendburg</th><th lang="de">vor dem Tempolimit</th><th lang="de">zwei Jahre danach</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="de">${k}</td><td>${a}</td><td>${b}</td></tr>`).join('')}</table>`;
const R = M.REAL, H = M.HYPO;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Konteks global", sub: "satu sungai, enam negara, dan esei hujah",
    body: `
      <p class="lede">Unit terakhir bertanya bagaimana persoalan besar dunia (iklim, pengangkutan, sejarah, dasar) sampai kepada komuniti berbahasa Jerman, dan apa yang orang lakukan mengenainya.</p>
      <p>Soalan pentingnya, seperti yang diberikan CED: ${de("Wie wirken sich globale Phänomene auf deutschsprachige Regionen aus?")} dan ${de("Welche Rolle können individuelle Personen beim Verstehen von und im Umgang mit globalen Phänomenen spielen?")} (Bagaimanakah fenomena global mempengaruhi wilayah berbahasa Jerman, dan apakah peranan individu dalam memahami dan bertindak balas terhadapnya?)</p>
      <p>Rajah mengikuti satu perkara yang merentasi sempadan: ${de("der Rhein")}, sungai Rhine, melalui ${M.COUNTRIES} negara.</p>
      <ul>${M.STOPS.map(s => `<li>${de(s.de)}: ${s.what}.</li>`).join('')}</ul>
      <p>Sungai itu sendiri ialah konteks global: air daripada glasier Alps, kapal membawa barangan antara Switzerland dan laut, sempadan yang dilukis di sepanjangnya. Konteks yang disyorkan unit ini ialah Komunikasi Global, Dunia Semula Jadi, Sejarah, Dasar dan Perancangan, dan Pengangkutan.</p>
      <p>Ia juga kemuncak kursus: ia melatih setiap objektif pembelajaran interpretatif, dan setiap kemahiran yang dinilai oleh <b>Esei Hujah</b>. Separuh kedua bab ini membina satu esei daripada sumbernya hingga draf akhir.</p>
    `,
    cam: { target: [mapX(7), 0, mapZ(49.4)], az: 0, el: 62, dist: 100 }, lit: 'rhine', look: {}, scene: 'map',
    fig: "Sungai Rhine, dari Alps ke laut",
  },
  {
    kicker: '6.1 · audio report', title: "Laporan audio, didengar dua kali", sub: "intipati dahulu, kemudian butiran dan sikap",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Swiss voices (the village is hypothetical; the shrinking of Swiss glaciers is real and measured every year):</p>
      ${say(M.REPORT, "Dengar laporan itu", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>${p.name}</b> (${p.name === 'first play' ? 'blue' : 'red'} dalam rajah): ${p.listen}. Nota seperti ${p.notes.map(de).join(', ')}.</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${de("Das Eis können wir nicht auf den Berg zurückbringen. Aber wir können entscheiden, wie wir ohne es leben.")} The tone is not despair but resolve: the loss accepted, the response chosen.</p>
      <p>Two things to expect from Swiss speakers: the written standard has no ${de('ß')} (${de("Grossvater")}, not ${de("Großvater")}), and Swiss Standard German has its own words (${de("das Velo")} for the bicycle). The grandfather’s words come as reported speech, ${de("der Gletscher sei unser Wasserspeicher")}: the Konjunktiv I (${de('sei')}) marks what someone else said.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "Dua kali mendengar, dua jenis nota",
  },
  {
    kicker: '6.2 · article and chart', title: "Artikel dan carta", sub: "lebuh raya basikal, dalam kata-kata dan angka",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Cycle highways (${de("Radschnellwege")}) are a real policy in German cities: wide, nearly signal-free routes for commuters. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives the share of trips made by bike in four districts:</p>
      ${shares}
      <p>The figure draws each district’s share before (paper) and after (blue), and a commuter on the route behind. One bar barely moves: the Südstadt (red), the district the route does not reach. The chart shows a gap the article only reports as a complaint in its last line.</p>
      <p>Read the numbers in German: ${de("Prozent")}, ${de("der Anteil")} (the share), ${de("stieg von 9 auf 21 Prozent")} (rose from 9 to 21 percent), ${de("hat sich mehr als verdoppelt")} (more than doubled).</p>`,
    cam: { target: [ST.bike, 2.2, -1], az: -10, el: 22, dist: 50 }, lit: 'left', look: {}, scene: 'bike',
    fig: "Daerah yang terlepas daripada laluan",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "Menghubungkan dua sumber", sub: "satu tuntutan dalam artikel, satu nombor dalam carta",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${de("Laut dem Artikel und der Grafik …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="de">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone: ${de("In den Stadtteilen mit Radschnellweg fahren mehr als doppelt so viele Menschen Rad, aber in der Südstadt hat sich fast nichts verändert: Deshalb sind die Leute dort unzufrieden.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${de("Der Radschnellweg hat die Luft verbessert")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: "Setiap tuntutan dikaitkan dengan nombornya",
  },
  {
    kicker: '6.4 · words in context', title: "Perkataan yang anda tidak tahu", sub: "membiarkan ayat, dan bahagian perkataan, mentakrifkannya",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${de(M.CONTEXT.words.join(' '))} The figure lights the clues (blue) around the unknown word (red): ${de("nach Wochen der")} says it lasts a long time, and ${de("das Wasser rationieren")} says what it causes. A long spell that forces water rationing: a <b>${M.CONTEXT.en}</b>.</p>
      <p>German gives you a second clue inside the word: ${de('trocken')} (dry) + ${de('-heit')} (a noun ending) is dryness. Long words are often compounds of short ones you know; read them from the end, because the last part names the thing (${de("die Wasserknappheit")}: water + scarcity, a scarcity of water).</p>
      <ul>
        <li><b>Noun endings</b>: ${de("-heit, -keit, -ung, -schaft")} make nouns (${de("die Sicherheit")}, safety; ${de("die Erwärmung")}, warming).</li>
        <li><b>Prefixes</b>: ${de('un-')} (not: ${de('unsicher')}), ${de('ver-')} often a change or a loss (${de('verschwinden')}, to disappear), ${de('-los')} without (${de('arbeitslos')}).</li>
        <li><b>Cause and contrast</b>: ${de("deshalb, darum")} link the word to its effect; ${de("aber, sondern, dagegen")} tell you it means the opposite of something you know.</li>
        <li><b>Cognates, with care</b>: ${de("das Klima")} is the climate, but ${de("das Gift")} is poison, ${de('aktuell')} means current, and ${de('eventuell')} means possibly.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 70 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "Petunjuk di sekeliling perkataan",
  },
  {
    kicker: '6.5 · real conditions', title: "Jika ia berlaku: wenn + kala kini", sub: "dan ke mana kata kerja pergi",
    body: `
      <p class="lede">Hujah bergantung pada syarat: jika ini dilakukan, itu akan menyusul. Dalam bahasa Jerman syarat juga menggerakkan kata kerja, dan rajah menunjukkan kedua-dua pergerakan.</p>
      <p>Mulakan daripada dua ayat biasa: ${de(R.plainDe)} Disambung dengan ${de('wenn')}:</p>
      <p>${de(R.de)} (${R.en})</p>
      <ul>
        <li><b>Dalam klausa wenn kata kerja pergi ke hujung</b> (biru): ${de("wenn es morgen regnet")}. ${de("Wenn")} ialah kata hubung subordinat, seperti ${de("weil, dass, obwohl")}.</li>
        <li><b>Seluruh klausa wenn kemudian dikira sebagai unsur pertama</b> ayat, jadi klausa utama dibuka dengan kata kerjanya (merah), kata kerja di tempat kedua: ${de("…, sagen wir den Ausflug ab")}, bukan ${de("…, wir sagen den Ausflug ab")}.</li>
        <li>Awalan boleh pisah kekal di hujung: ${de('absagen')} → ${de("sagen … ab")}.</li>
      </ul>
      <p>Syarat nyata, yang mungkin berlaku, menggunakan kala kini pada kedua-dua belah (atau kala depan dengan ${de('werden')}, atau perintah): ${de("Wenn die Stadt mehr Radwege baut, fahren mehr Menschen Rad.")} ${de("Wenn du Müll im Wald siehst, nimm ihn mit.")} Dalam esei, syarat nyata membuat ramalan yang boleh anda pertahankan.</p>
    `,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 50 }, lit: 'wenn', look: {}, scene: 'real',
    fig: "Dua klausa menjadi satu",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "Jika begitulah: Konjunktiv II", sub: "hätte, wäre, würde",
    body: `
      <p class="lede">Syarat <b>hipotesis</b>, yang tidak benar sekarang atau tidak mungkin, menggunakan Konjunktiv II: ${de('hätte')}, ${de('wäre')}, atau ${de('würde')} + infinitif.</p>
      <p>Tuil menukar satu ayat daripada nyata kepada hipotesis; kata kerja syarat berubah, dan dalam akibatnya ${de('würden')} mengambil tempat kedua manakala infinitif (merah) pergi ke hujung sekali:</p>
      <table class="data"><tr><td lang="de">${H.realDe}</td><td>${H.realEn}</td></tr><tr><td lang="de">${H.hypoDe}</td><td>${H.hypoEn}</td></tr></table>
      <p>Fakta tidak berubah; pandangan penutur terhadapnya yang berubah. Bentuk yang perlu diketahui:</p>
      <table class="data"><tr><th></th>${M.KII.map(v => `<th lang="de">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="de">${p}</td>${M.KII.map(v => `<td lang="de">${v.forms[r]}</td>`).join('')}</tr>`).join('')}</table>
      <p>Gunakan ${de('wäre')} dan ${de('hätte')} dan bukan ${de("würde sein")} atau ${de("würde haben")}; bagi kebanyakan kata kerja lain, ${de('würde')} + infinitif. Kata kerja modal mempunyai bentuk sendiri: ${M.MODALS.map(([a, b]) => `${de(a)} → ${de(b)}`).join(', ')}.</p>
      <p>Syarat tentang masa lalu yang tidak berlaku: ${de('hätte')} atau ${de('wäre')} + participle lepas: ${de(M.PAST.de)} (${M.PAST.en})</p>
      <p>Dalam esei, Konjunktiv II ialah cara semula jadi untuk mencadangkan dan bersopan tentangnya: ${de("Es wäre sinnvoll, …")}, ${de("Die Regierung sollte …")}, ${de("Man könnte …")}.</p>
    `,
    cam: { target: [ST.hypo - 0.5, 0.6, 0.4], az: 0, el: 40, dist: 82 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "Satu tuas: nyata atau hipotetikal",
  },
  {
    kicker: '6.7 · the genitive in formal writing', title: "Genitif", sub: "wegen des Regens, trotz der Kosten",
    body: `
      <p class="lede">Bahasa Jerman mempunyai empat kasus, dan genitif ialah yang akan lebih banyak anda baca daripada dengar. Penulisan formal, dan esei, mengharapkannya selepas beberapa preposisi.</p>
      <p>Dalam pertuturan harian ramai orang Jerman berkata ${de("wegen dem Regen")} (datif). Dalam tulisan ia ${de("wegen des Regens")}: genitif. Rajah membalikkan setiap frasa daripada lisan kepada tulisan, jubin artikel (merah) membawa kasus itu:</p>
      <table class="data">${M.GEN.map(g => `<tr><td lang="de">${g.prep} ${g.dat.join(' ')}</td><td lang="de">${g.prep} ${g.gen.join(' ')}</td><td>${g.en}</td></tr>`).join('')}</table>
      <p>Artikel genitif:</p>
      <table class="data">${M.ARTICLES.map(([g, e, r]) => `<tr><td>${g}</td><td lang="de">${e}</td><td>${r}</td></tr>`).join('')}</table>
      <ul>
        <li>Preposisi dengan genitif: ${de('wegen')} (kerana), ${de('trotz')} (walaupun), ${de('während')} (semasa), ${de('statt')} (sebagai ganti), ${de("innerhalb, außerhalb")} (di dalam, di luar), ${de('aufgrund')} (berdasarkan).</li>
        <li>Genitif juga menunjukkan milikan: ${de("die Ufer des Rheins")} (tebing sungai Rhine), ${de("die Zukunft der Städte")}.</li>
        <li>Kata nama maskulin dan neuter menambah ${de('-s')} (atau ${de('-es')} selepas s, ß, z: ${de("des Flusses")}).</li>
      </ul>
      <p>Dalam esei, satu atau dua genitif yang betul (${de("trotz der hohen Kosten")}) menunjukkan struktur pelbagai yang dicari oleh baris kawalan bahasa.</p>
    `,
    cam: { target: [ST.gen, 0.6, 0.4], az: 0, el: 42, dist: 30 }, lit: 'genitive', look: {}, scene: 'gen',
    fig: "Datif lisan, genitif tulisan",
  },
  {
    kicker: '6.8 · cohesive devices', title: "Penghubung dan kata kerja", sub: "tiga jenis, tiga susunan perkataan",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. In German, choosing a connector also chooses where the verb goes.</p>
      <p>The figure changes one connector in each sentence, and the verb (red) moves:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="de">${c.aDe}</td><td lang="de">${c.bDe}</td><td>${c.rule}</td></tr>`).join('')}</table>
      <p>Every connector belongs to one of three kinds:</p>
      <table class="data">${M.KINDS.map(k => `<tr><td>${k.kind}</td><td lang="de">${k.words.join(', ')}</td><td lang="de">${k.eg}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Deshalb")} and ${de('trotzdem')} are adverbs: they take the first place themselves, so the verb follows at once.</li>
        <li>${de("Weil")} and ${de('obwohl')} open a subordinate clause: a comma before, the conjugated verb last.</li>
        <li>${de("Denn")} and ${de('weil')} both mean because, but only ${de('weil')} moves the verb.</li>
        <li>For sequence: ${de("erstens, zweitens, schließlich")}; to conclude: ${de("zusammenfassend, insgesamt")}; to give an example: ${de("zum Beispiel, das heißt")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${de('außerdem')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.6], az: 0, el: 46, dist: 40 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "Penghubung menggerakkan kata kerja",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "Soalan dan tiga sumber", sub: "sebuah Hörtext, sebuah Artikel, sebuah Infografik",
    body: `
      <p class="lede">Esei Hujah (15% daripada peperiksaan, 10 markah, 55 minit) memberikan satu soalan dan tiga sumber yang berlainan pandangan, satu daripadanya audio yang didengar dua kali. Anda mengambil pendirian dan mempertahankannya dengan ketiga-tiganya.</p>
      <p>Gesaan latihan penuh, ditulis untuk Atlas dalam bentuk CED (jalur ujian dan angkanya rekaan; bahawa sebahagian besar Autobahn tiada had laju umum, hanya 130 km/j yang disyorkan, adalah benar):</p>
      <p lang="de">${M.INSTR} <b>${M.PROMPT}</b></p>
      <p><b lang="de">${M.SOURCES[0].de}</b>, ${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, "Dengar Quellenmaterial 1", 'report', M.LANG, 2)}
      <p><b lang="de">${M.SOURCES[1].de}</b>, ${M.SOURCES[1].name}:</p>
      <blockquote lang="de">${M.ESSAY_ARTICLE}</blockquote>
      <p><b lang="de">${M.SOURCES[2].de}</b>, ${M.SOURCES[2].name}:</p>
      ${chart}
      <p>Baca ketiga-tiganya sebelum memilih pihak, dan catat untuk apa setiap satu: audio memberi suara (seorang komuter, polis, sebuah kelab kereta), artikel satu bantahan, carta angka yang menguji kedua-duanya.</p>
    `,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "Tiga sumber, diagihkan",
  },
  {
    kicker: '6.10 · claims and evidence', title: "Mengaitkan tuntutan dengan sumber", sub: "setiap sumber digunakan, setiap tuntutan disokong",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="de">${c.de}</td><td>${c.srcs.map(x => `Quelle ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in German: ${de("laut Quelle 3 …")} or ${de("laut der Infografik …")}; ${de("wie der Artikel (Quelle 2) betont, …")}; ${de("im Hörtext berichtet die Polizei, dass …")}; a short quotation in ${de('„…“')}, or a paraphrase. The CED allows citing by title, author or source number.</p>
      <p>Then turn the claims into a position: ${de(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "Setiap tuntutan dikaitkan dengan buktinya",
  },
  {
    kicker: '6.11 · organizing the essay', title: "Esei, perenggan demi perenggan", sub: "draf akhir yang telah dikerjakan",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="de">${p.de}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${de("wenn der Staat gleichzeitig …")}), which the scoring notes allow; every body paragraph opens with its claim (${de("Erstens, Zweitens")}) and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${de("Es stimmt zwar, dass … Trotzdem …")}); the conclusion ends on a Konjunktiv II (${de("Wenn der Staat … investieren würde, müsste niemand …")}). It also reports speech in the Konjunktiv I (${de("er komme kaum später an")}), as German newspapers do.</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "Lima perenggan, disusun",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "Bagaimana esei dimarkahkan", sub: `${M.TOTAL} mata dalam lima baris`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Two scoring notes from the CED change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘It depends…’) can still earn the position point, as long as it directly responds to the prompt.</li>
        <li>A response in English, or in any language other than German, earns no position point.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written German, counts:</p>
      <ul>
        <li>Every noun takes a capital: ${de("die Stadt, das Tempolimit, die Sicherheit")}; so does the formal ${de("Sie")}.</li>
        <li>Umlauts and ${de('ß')} (${de("größer, außerdem, Straße")}); if a keyboard lacks them, ${de("ae, oe, ue, ss")} are the accepted spellings.</li>
        <li>A comma before every subordinate clause: ${de("…, dass …")}, ${de("…, weil …")}, ${de("…, wenn …")}.</li>
        <li>Quotation marks ${de('„so“')}, and verbs in their places: second in a main clause, last in a subordinate one.</li>
      </ul>
      <p>Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "Lima baris, sepuluh mata",
  },
  {
    kicker: "Peperiksaan · Esei Hujah", title: "55 minit", sub: "kira detik, dua kali mendengar, merancang, menulis, menyemak",
    body: `
      <p class="lede">Dalam peperiksaan, esei diberi ${M.MINUTES} minit. Sebelum audio dimainkan, kiraan detik ${M.COUNTDOWN} minit muncul; arahan menyuruh, dalam bahasa Jerman, membaca arahan, gesaan dan sumber bertulis sementara anda menunggu (${de("Lesen Sie die Anweisungen, das Aufsatzthema und die schriftlichen Quellenmaterialien, während Sie auf den Beginn des Hörtextes warten.")}).</p>
      <p>Rajah menggerakkan jam sepanjang pelan yang dicadangkan (pembahagian Atlas; hanya kiraan detik itu milik College Board):</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} min</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>Semasa kiraan detik, tandakan dalam setiap sumber bertulis satu fakta yang boleh anda gunakan dan satu yang perlu anda jawab.</li>
        <li>Gunakan dua pendengaran seperti halaman laporan: intipati dahulu, kemudian butiran dan sikap penutur.</li>
        <li>Rancang di atas kertas sebelum menulis: pendirian dalam satu ayat, tiga dakwaan, satu sumber bagi setiap satu, satu konsesi.</li>
        <li>Tulis dalam bahasa Jerman dari awal; menterjemah daripada bahasa Inggeris memakan masa dan meninggalkan susunan perkataan Inggeris, dengan kata kerja di tempat yang salah.</li>
      </ul>
    `,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "Jam sepanjang pelan",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const NAME = { Switzerland: "Switzerland (die Schweiz)", Austria: "Austria (Österreich)", Germany: "Jerman (Deutschland)", France: "Perancis (Frankreich)", Netherlands: "Belanda (die Niederlande)" };
export const PLATES = {
  land: { text: "Eropah tengah dan barat dalam relief kertas.", facts: () => [["negara di sepanjang Rhine", `${M.COUNTRIES}`]] },
  rhine: { text: "Sungai Rhine, dari sumbernya di Alps Switzerland melalui Tasik Constance dan sepanjang sempadan Perancis–Jerman, merentasi Jerman dan Belanda hingga ke Laut Utara.", facts: s => [["kini di", M.STOPS[M.stopNow(M.U(s, 'map'))].de]] },
  ...Object.fromEntries(["Switzerland", "Austria", "Jerman", "Perancis", "Belanda"].map(c => [`c${c}`, { text: `${NAME[c]}: sebuah negara di sepanjang Rhine.`, facts: () => [['stops', M.STOPS.filter(s => s.has.includes(c)).map(s => s.de).join(', ')]] }])),
  ...Object.fromEntries(M.STOPS.map((s, i) => [`s${i}`, { text: `${s.de} (${s.en}): ${s.what}.`, facts: () => [["negara menyala", s.has.length ? s.has.join(', ') : "Liechtenstein, terlalu kecil untuk jubin peta"]] }])),
  plays: { text: "Rakaman sepanjang jalur masa, dimainkan dua kali: pemainan pertama (biru) untuk intipati, yang kedua (merah) untuk butiran dan sikap.", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "pemainan kedua" : 'first play']]; } },
  radio: { text: "Laporan audio: sebuah kampung gunung yang air musim panasnya datang daripada glasier (ditulis untuk Atlas, suara Switzerland).", facts: () => [['lines', `${M.REPORT.length}`]] },
  shares: { text: "Bahagian perjalanan dengan basikal di setiap daerah, sebelum (kertas) dan selepas (biru) lebuh raya basikal (rekaan).", facts: () => M.SHARE.map(r => [r.area, `${r.before}% → ${r.after}%`]) },
  left: { text: "Südstadt: laluan itu tidak sampai ke sana, jadi hampir tiada perubahan. Aduan artikel, dalam bentuk angka.", facts: () => { const r = M.SHARE.find(x => !x.route); return [[r.area, `${r.before}% → ${r.after}%`]]; } },
  route: { text: "Lebuh raya basikal: lebar, hampir tanpa lampu isyarat, dari daerah utara ke stesen utama.", facts: () => [['length', "12 km"]] },
  ties: { text: "Setiap tuntutan dalam artikel dikaitkan dengan baris carta yang menyokongnya.", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "Satu perkataan yang tidak diketahui (merah) dan petunjuknya (biru): berapa lama ia berlangsung, dan apa yang disebabkannya.", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? `${M.CONTEXT.parts.join(' + ')}: ${M.CONTEXT.en}` : '…']]; } },
  wenn: { text: "Syarat nyata. Dalam klausa wenn kata kerja pergi ke hujung; klausa itu mengisi tempat pertama, jadi klausa utama bermula dengan kata kerjanya.", facts: () => [['', M.REAL.de], ['', M.REAL.en]] },
  hyposi: { text: "Ayat yang sama, nyata atau hipotesis: hätten dalam syarat, würden di tempat kedua dalam akibat, infinitif di hujung.", facts: s => { const h = M.hypoU(M.U(s, 'hypo')).go > 0.5; return [['now', h ? M.HYPO.hypoDe : M.HYPO.realDe]]; } },
  lever: { text: "Pilihan penutur: menganggap syarat itu mungkin, atau tidak begitu.", facts: () => [['real', "wenn + kala kini"], ['hypothetical', "wenn + Konjunktiv II"]] },
  genitive: { text: "Preposisi yang mengambil genitif dalam tulisan; artikel membawa kasus itu.", facts: s => { const g = M.GEN[M.turn(s, 'gen', M.GEN.length).k]; return [['spoken', `${g.prep} ${g.dat.join(' ')}`], ['written', `${g.prep} ${g.gen.join(' ')}`]]; } },
  connector: { text: "Dua ayat, satu penghubung ditukar dalam setiap satu. Deshalb mengambil tempat pertama, jadi kata kerja mengikutinya; weil memulakan klausa subordinat, jadi kata kerja pergi ke hujung.", facts: () => M.CONN.map(c => [`${c.from} → ${c.to}`, c.rule]) },
  prompt: { text: "Soalan esei: ambil satu pendirian tentangnya.", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "Tiga sumber: laporan audio (didengar dua kali), artikel pendapat, carta.", facts: () => M.SOURCES.map(s => [s.de, s.name]) },
  claimties: { text: "Tiga tuntutan, masing-masing dikaitkan dengan sumber yang menyokongnya. Setiap sumber digunakan sekurang-kurangnya sekali.", facts: () => M.CLAIMS.map(c => [c.de, c.srcs.join(' + ')]) },
  paras: { text: "Lima perenggan esei, mengikut urutan.", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `Lima baris garis panduan pemarkahan, ${M.TOTAL} mata kesemuanya.`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `${M.MINUTES} minit: kira detik ${M.COUNTDOWN} minit, kemudian pelan yang dicadangkan.`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "Di mana jam berada.", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
