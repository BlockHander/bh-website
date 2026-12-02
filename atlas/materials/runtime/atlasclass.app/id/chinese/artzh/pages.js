// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the article, the poem, the scripts) is set inside
// lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves it alone, and
// voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; sources are in model.js's
// header. The CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage } from '../hant.js';
import { listen } from '/id/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Dengarkan") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const R = M.VISITS.rows;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Seni dan kreativitas", sub: "apa yang dibuat, dijaga, dan ditampilkan sebuah komunitas",
    body: `
      <p class="lede">Unit 3 asks how art shapes daily life, and what a community’s art says about what it values.</p>
      <p>The CED frames the unit with four questions:</p>
      <ul>${M.QUESTIONS.map(([z, en]) => `<li>${zh(z)} ${en}</li>`).join('')}</ul>
      <p>The figure pins four places on UNESCO’s World Heritage List for their art and architecture:</p>
      <table class="data">${M.SITES.map(s => row(zh(s.zh), pinyin(s.py), `${s.en}, ${s.where}: ${s.what}`, `${s.year}`)).join('')}</table>
      <p>Living arts are on UNESCO’s list of intangible heritage too: ${M.ICH.map(([z, en, y]) => `${zh(z)} (${en}, ${y})`).join(', ')}. The unit’s contexts run from these to fashion and design, literature, and the performing arts.</p>
      <p>The skills it practises: reading data and trends, seeing how a text or talk is built, and, for the Project Presentation, organizing a talk with cohesive devices, using culturally relevant expressions, and researching real examples.</p>`,
    cam: { target: [ST.map + 2, 0, 2], az: 0, el: 64, dist: 92 }, lit: 's0', look: {}, scene: 'map',
    fig: "Empat tempat warisan seni",
  },
  {
    kicker: '3.1 · products, practices, perspectives', title: "福 yang terbalik", sub: "pintu Tahun Baru, dibaca dengan tiga cara",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art in daily life is full of them.</p>
      <p>Before the Spring Festival, families decorate their doors and windows. The <b>products</b> (blue) are the decorations: a red paper diamond with ${zh('福', 'fu2')} (good fortune) brushed on it, and paper-cuts for the windows, ${zh('窗花', 'chuang1hua1')}. Chinese paper-cut was inscribed on UNESCO’s intangible heritage list in ${M.ICH[0][2]}.</p>
      <p>The <b>practice</b>: many families paste the ${zh('福')} <i>upside down</i>, as the figure turns it. Why? The <b>perspective</b> (red) is in a pun. Upside down is ${zh('倒', 'dao4')}; arrived is ${zh('到', 'dao4')}: the same sound. ${zh('福倒了', "fu2 dao4 le5")} (fortune is upside down) sounds like ${zh('福到了', "fu2 dao4 le5")} (fortune has arrived). The door is a wish that the new year brings good fortune to the household.</p>
      <p>On the Project Presentation this is the move that earns cultural understanding: not ‘they put 福 on the door’ (a description), but why it is upside down, and what that says the family hopes for.</p>`,
    cam: { target: [ST.ppp - 0.8, 2.4, 0], az: -14, el: 16, dist: 32 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Keberuntungan tiba dengan terbalik",
  },
  {
    kicker: '3.2 · data points', title: "Membaca diagram", sub: "artikel dan bagan: angka yang ditanyakan soal",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Article and Chart is a reading task type: a text and a chart on one topic.</p>
      <p>The chart (a city museum, hypothetical): ${zh(M.VISITS.title)}. ${zh('万', 'wan4')} is ten thousand, and ${zh('人次', 'ren2ci4')} counts visits, not people (one person visiting twice is two).</p>
      <table class="data"><tr>${R.map(([y]) => `<th>${y}</th>`).join('')}</tr><tr>${R.map(([, v]) => `<td>${v}</td>`).join('')}</tr></table>
      <p>The article beside it (written for Atlas):</p>
      ${passage(M.ARTICLE, '博物馆的新观众')}
      <p>The figure lights the two bars the article compares. ${R[M.LOW][0]} is the lowest, ${R[M.LOW][1]}; ${R[M.HIGH][0]} the highest, ${R[M.HIGH][1]}: ${zh('四倍', "si4 bei4")}, ${M.TIMES} times as many. Careful with ${zh('倍')}: ${zh('是……的四倍')} means four times as many; ${zh('增加了三倍')} usually means it grew by three times, to four times as many.</p>
      <p>Questions mix the sources: the chart gives the number, the article gives the reason (${zh('夜游博物馆')}: the museum opened in the evenings). And ${zh('一下子', 'yi2xia4zi5')}, all at once, is the article’s word for the jump in ${R[4][0]}.</p>`,
    cam: { target: [ST.bars, 2.6, 0], az: -10, el: 16, dist: 44 }, lit: 'low', look: {}, scene: 'bars',
    fig: "Pengunjung paling sedikit, dan empat kali lipat",
  },
  {
    kicker: '3.3 · trends', title: "Menggambarkan sebuah tren", sub: "laporan audio yang memuat angka",
    body: `
      <p class="lede">Laporan audio sering memuat angka, dan soal menanyakan apa yang berubah dan seberapa besar. Gambar menelusuri tren (merah) yang dijelaskan laporan.</p>
      <p>Dengarkan laporannya (ditulis untuk Atlas; angkanya hipotetis):</p>
      ${say(M.REPORT, "Dengarkan laporannya", 'report')}
      <table class="data"><tr>${M.TREND.rows.map(([y]) => `<th>${y}</th>`).join('')}</tr><tr>${M.TREND.rows.map(([, v]) => `<td>${v}%</td>`).join('')}</tr></table>
      <p>Dari ${M.TREND.rows[0][1]}% menjadi ${M.TREND.rows.at(-1)[1]}%: ${zh('翻了一番', "fan1 le5 yi4 fan1")}, naik dua kali lipat. Satu-satunya penurunan (${zh('下降', 'xia4jiang4')}) adalah ${M.TREND.rows[2][0]}, dan laporan menyebut sebabnya: kelas dihentikan (${zh('停课', 'ting2ke4')}).</p>
      <p>Kata-kata untuk perubahan:</p>
      <table class="data">${M.WORDS.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>Persentase diucapkan ‘dari seratus bagian’: ${zh('百分之三十')} adalah 30%. CED mencatat bahwa bagan sulit di awal kursus ‘karena mereka belum tahu kosakatanya’: pelajari kata-kata ini sebelum angkanya.</p>
`,
    cam: { target: [ST.trend, 2.8, 0], az: 0, el: 6, dist: 28 }, lit: 'traced', look: {}, scene: 'trend',
    fig: "Naik dua kali lipat, dengan satu penurunan",
  },
  {
    kicker: '3.4 · organizing structures', title: "Bagaimana sebuah pembicaraan disusun", sub: "presentasi: pertama, kedua, terakhir, singkatnya",
    body: `
      <p class="lede">Identify organizing and/or rhetorical structures. Presentation is a listening task type: a talk, often by a student, and questions on how it is organized.</p>
      <p>Listen to a student’s talk on Peking opera masks, ${zh('京剧脸谱', "Jing1ju4 lian3pu3")} (written for Atlas):</p>
      ${say(M.TALK, "Dengarkan presentasinya", 'lecture')}
      <p>The figure deals out its five parts as the talk reaches each one:</p>
      <table class="data">${M.PARTS.map(([z, en]) => row(zh(z), en)).join('')}</table>
      <p>The middle point is the masks themselves. The colours tell the audience who a character is:</p>
      <table class="data">${M.MASKS.map(([z, en, means, who]) => row(zh(z), en, means, zh(who))).join('')}</table>
      <p>Structure questions ask what the speaker does first, how the points are ordered, or what an example is for (${zh('比如', 'bi3ru2')}: for example, introduces evidence). The words that open each part are the map: listen for them, and use them yourself.</p>`,
    cam: { target: [ST.talk, 1, 0], az: -8, el: 46, dist: 30 }, lit: 'parts', look: {}, scene: 'talk',
    fig: "Lima bagian, berurutan",
  },
  {
    kicker: '3.5 · cohesive devices', title: "Menghubungkan gagasan", sub: "penghubung yang datang berpasangan",
    body: `
      <p class="lede">Use a variety of cohesive devices. The CED warns that students lean on ‘and, but, and because’; Chinese connectors often come in pairs, one in each clause, and using them well is what the organization rows reward.</p>
      <p>The figure lifts the pair (red) around its two clauses:</p>
      <table class="data">${M.LINKS.map(l => row(zh(`${l.a}……${l.b}`), pinyin(l.py), l.en, zh(l.s))).join('')}</table>
      <ul>
        <li>The second word cannot be dropped as English drops it: ${zh('虽然……但是')} keeps both, where English says only although.</li>
        <li>With one subject, the first connector follows it: ${zh('她不但会画画……')}. With two subjects, it goes first: ${zh('不但她会画画，而且她的哥哥也会。')}</li>
        <li>For a sequence of points: ${zh('首先', 'shou3xian1')}, ${zh('其次', 'qi2ci4')}, ${zh('另外', 'ling4wai4')} (in addition), ${zh('最后', 'zui4hou4')}, ${zh('总之', 'zong3zhi1')}.</li>
      </ul>
      ${one('虽然京剧很难懂，但是我很喜欢看。', "Dengarkan: 虽然……但是")}`,
    cam: { target: [ST.link, 0.6, 0.6], az: 0, el: 42, dist: 46 }, lit: 'link', look: {}, scene: 'link',
    fig: "Sepasang penghubung",
  },
  {
    kicker: '3.6 · measure words for art', title: "Sebuah lukisan, sebuah puisi, sebuah pagoda", sub: "kata penggolong yang dibutuhkan seni",
    body: `
      <p class="lede">Bab 1 memperkenalkan kata penggolong untuk orang, buku, dan hewan. Menggambarkan seni membutuhkan kata penggolong tersendiri: bilangan, kata penggolong (merah), kata benda (biru).</p>
      <table class="data">${M.MEASURE.map(m => row(zh(m.n + m.m + m.noun), pinyin(m.py), m.en, m.why)).join('')}</table>
      <p>${zh('这幅画')} (lukisan ini), ${zh('那首诗')} (puisi itu): kata penggolong juga mengikuti ${zh('这')} dan ${zh('那')}. ${zh('个')} yang umum akan dipahami, tetapi kata khusus yang tepat adalah bagian dari variasi kosakata dan struktur yang dijelaskan baris kendali bahasa pada presentasi.</p>
      <p>Perhatikan nada ${zh('一')} dalam pinyin: ${pinyin('yi4')} sebelum ${zh('幅')} dan ${zh('首')}, ${pinyin('yi2')} sebelum nada keempat pada ${zh('座')}, ${zh('件')} dan ${zh('部')} (perubahan nada di Bab 1).</p>
`,
    cam: { target: [ST.measure, 0.6, 0.6], az: 0, el: 42, dist: 26 }, lit: 'measure', look: {}, scene: 'measure',
    fig: "Kata penggolong untuk seni",
  },
  {
    kicker: '3.7 · 是……的', title: "Kapan, di mana, bagaimana dibuat", sub: "是……的 untuk detail masa lampau",
    body: `
      <p class="lede">Membicarakan sebuah karya seni sering berarti menyebut kapan, di mana, atau bagaimana karya itu dibuat. Ketika peristiwanya sudah diketahui dan detailnya yang jadi pokok, bahasa Mandarin membingkai detail itu dengan ${zh('是……的', "shi4 … de5")}.</p>
      <p>Dalam gambar, ${zh('是')} dan ${zh('的')} (biru) menahan detail (merah) di tempatnya:</p>
      <table class="data">${M.SHIDE.map(e => row(zh(e.w.join('')), e.focus, e.en)).join('')}</table>
      <p>Pagoda itu nyata: pagoda kayu di Yingxian, Shanxi, dibangun pada ${M.PAGODA}, dan merupakan pagoda seluruhnya dari kayu tertua yang masih berdiri di Tiongkok.</p>
      <ul>
        <li>Detail diletakkan di antara ${zh('是')} dan kata kerja: ${zh('你是什么时候来的？')} Kapan kamu datang?</li>
        <li>${zh('是')} boleh dilesapkan dalam percakapan; ${zh('的')} tidak boleh: ${zh('我昨天来的。')}</li>
        <li>Untuk peristiwa baru, pakai ${zh('了')} sebagai gantinya: ${zh('我昨天买了一幅画。')} Aku membeli sebuah lukisan kemarin. Jika ditanyakan untuk nanti, menjadi ${zh('这幅画是在哪儿买的？')}</li>
      </ul>
`,
    cam: { target: [ST.shide, 0.6, 0.8], az: 0, el: 44, dist: 44 }, lit: 'shide', look: {}, scene: 'shide',
    fig: "Detail di antara 是 dan 的",
  },
  {
    kicker: '3.8 · literary text', title: "Struktur sebuah puisi", sub: "Li Bai, Pikiran di Malam yang Sunyi",
    body: `
      <p class="lede">Teks Sastra adalah jenis tugas membaca. Berikut salah satu puisi paling terkenal dalam bahasa ini, oleh ${zh('李白', "Li3 Bai2")} (701–762), seperti dicetak antologi ${zh('唐诗三百首')}:</p>
      ${passage(M.POEM.lines.map((l, i) => `${l}${i % 2 ? '。' : '，'}`), `${M.POEM.title} · ${M.POEM.author}`)}
      <table class="data">${M.POEM.lines.map((l, i) => row(pinyin(M.POEM.py[i]), M.POEM.en[i])).join('')}</table>
      ${one(M.POEM.lines.map((l, i) => `${l}${i % 2 ? '。' : '，'}`).join(''), "Dengarkan puisinya")}
      <p>Strukturnya terlihat dalam gambar, empat baris dengan lima aksara:</p>
      <ul>
        <li><b>Rima</b> (merah): baris 1, 2, dan 4 berakhir dengan bunyi akhir yang sama, ${pinyin('guang1')}, ${pinyin('shuang1')}, ${pinyin('xiang1')}.</li>
        <li><b>Paralelisme</b> (biru): baris 3 dan 4 dibuka dengan bentuk yang sama, ${zh('举头')} (mengangkat kepala) dan ${zh('低头')} (menundukkan kepala), dan bulan di atas berubah menjadi kampung halaman yang jauh.</li>
        <li><b>Titik balik</b>: cahaya bulan yang disangka embun beku (baris 1–2) menjadi rindu kampung halaman (3–4).</li>
      </ul>
      <p>Edisi lama membaca ${zh('看月光')} dan ${zh('望山月')}; versi di atas adalah yang dipelajari anak sekolah. Pada ujian, soal teks sastra menanyakan suasana dan sikap selain fakta: di sini, kerinduan seorang pengembara akan rumah (${zh('思故乡')}).</p>
`,
    cam: { target: [ST.poem, 0.4, 0.2], az: 0, el: 60, dist: 30 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "Rima dan baris yang sejajar",
  },
  {
    kicker: '3.9 · rate and intonation', title: "Membaca nyaring", sub: "nada dan jeda dalam sebuah baris",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation patterns. The presentation’s delivery row asks for pacing and intonation the audience can follow.</p>
      <p>The graph paper plots the first line of the poem as it is read: each syllable’s tone (Chapter 1’s pitch scale), traced in red, and a pause (blue) after the second syllable.</p>
      <p>${zh(M.LINE.zh.join(''))}: ${pinyin(M.POEM.py[0])}, tones ${M.LINE.tones.join(' ')}. Five-character lines are read in two beats, two syllables and then three: ${zh('床前')} / ${zh('明月光')}.</p>
      <ul>
        <li>Keep each tone whole even when you speed up; it is the tones that let a listener follow a fast speaker.</li>
        <li>Pause at the joints of meaning, not mid-phrase: after ${zh('首先')}, after a topic, before ${zh('但是')}.</li>
        <li>A steady rate beats a fast one: the delivery row asks that the audience can follow you without effort.</li>
      </ul>
      ${one('床前明月光', "Dengarkan: baris 1")}`,
    cam: { target: [ST.voice, 2.7, 0], az: 0, el: 6, dist: 30 }, lit: 'reading', look: {}, scene: 'voice',
    fig: "Dua ketukan, lalu tiga",
  },
  {
    kicker: '3.10 · idiomatic expressions', title: "Melukis mata sang naga", sub: "idiom empat aksara tentang seni",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Chinese has thousands of four-character idioms, ${zh('成语', 'cheng2yu3')}, many with a story behind them.</p>
      <p>${zh('画龙点睛', "hua4 long2 dian3 jing1")}: paint a dragon, dot its eyes. A ninth-century history of painting tells of the painter ${zh('张僧繇', "Zhang1 Seng1yao2")}, who painted dragons on a temple wall without eyes, saying that if he dotted them they would fly away. People thought it nonsense and insisted; he dotted two, and those two flew off in thunder, while the eyeless ones stayed on the wall. The idiom now means ${M.IDIOM.means}.</p>
      <p>The figure lights the four characters in turn; the last, the eye ${zh('睛')}, is the point.</p>
      <table class="data">${M.MORE.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>Used well, one idiom lifts a presentation: ${zh('这幅画的颜色很简单，可是那一点红色真是画龙点睛。')} (The painting’s colours are simple, but that one touch of red really brings it to life.) Used wrongly, it stands out; choose one or two you are sure of.</p>`,
    cam: { target: [ST.idiom, 0.8, 0.6], az: 0, el: 40, dist: 28 }, lit: 'eye', look: {}, scene: 'idiom',
    fig: "Mata menghidupkan sang naga",
  },
  {
    kicker: '3.11 · research', title: "Meneliti sebuah topik", sub: "setiap klaim terikat pada sumber",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The Project Presentation rewards what you found, not what you assumed.</p>
      <p>The CED names the habit to avoid: students ‘often use generalizations, personal anecdotes, and even stereotypes rather than researched examples’, and it suggests credible sources: reputable news outlets, cultural institutions, government, and authentic media from the target culture.</p>
      <p>The figure ties each claim about the qipao (${zh('旗袍', 'qi2pao2')}) to its source (notes written for Atlas):</p>
      <table class="data">${M.RESEARCH.claims.map(([z, en], i) => row(zh(z), en, `${zh(M.RESEARCH.sources[i][0])} · ${M.RESEARCH.sources[i][1]}`)).join('')}</table>
      <p>A claim with no tie, like ${zh(M.RESEARCH.weak)} (${M.RESEARCH.weakEn}), is a generalization, and a wrong one: it costs the cultural-understanding row.</p>
      <p>Cite as you speak: ${zh('根据……', 'gen1ju4')} (according to), ${zh('……的文章说', "de5 wen2zhang1 shuo1")} (…’s article says), ${zh('我在……上看到', "wo3 zai4 … shang4 kan4dao4")} (I saw on…).</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 20, dist: 38 }, lit: 'sources', look: {}, scene: 'research',
    fig: "Klaim yang terikat pada sumber",
  },
  {
    kicker: '3.12 · the Project Presentation', title: "Presentasi Proyek", sub: `${M.PREP} menit untuk bersiap, ${M.SPEAK} untuk berbicara, ${M.POINTS} poin`,
    body: `
      <p class="lede">Soal pertama ujian, 20% dari nilai. Kamu meneliti topik yang dirilis dalam Paket Proyek Kursus pada bulan Januari, mengumpulkan garis besar (Personalized Project Reference), dan pada hari ujian punya ${M.PREP} menit untuk bersiap dan ${M.SPEAK} untuk presentasi, dengan garis besar itu di hadapanmu.</p>
      <p>${M.POINTS} poin, baris demi baris (gambar menyorot masing-masing):</p>
      <table class="data">${M.ROWS.map(([n, p, w]) => row(n, `${p}`, w)).join('')}</table>
      <p>Dengarkan pembukaan sebuah pembicaraan contoh tentang sulam Suzhou, ${zh('苏绣', 'Su1xiu4')} (ditulis untuk Atlas):</p>
      ${say(M.MODEL, "Dengarkan modelnya", 'lecture')}
      <p>Apa yang dilakukannya: ia menyebut topik, memberi tiga faktor berurutan (${zh('首先')}, ${zh('其次')}, ${zh('另外')}), mendukungnya dengan contoh (satu karya butuh berbulan-bulan untuk disulam; kini ada sekolah untuknya), dan mengaitkan praktik itu dengan sebuah perspektif (${zh('慢慢做、做到最好的精神')}: nilai mengerjakan sesuatu dengan perlahan dan sebaik-baiknya). Lalu ia menutup dengan ${zh('总之')}.</p>
      <p>Tiga menit itu singkat. Rencanakan tiga faktor dengan satu contoh masing-masing, satu kalimat tentang perspektif untuk tiap faktor, dan kalimat pembuka serta penutup yang kamu hafal.</p>
`,
    cam: { target: [ST.rubric, 0.6, 0.6], az: 0, el: 40, dist: 44 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "Sebelas poin dalam lima baris",
  },
  {
    kicker: "Ujian · soal uraian", title: "Soal uraian", sub: "empat tugas, separuh nilai",
    body: `
      <p class="lede">Bagian I terdiri dari empat tugas, 50% ujian: dua lisan, dua tulisan.</p>
      <table class="data"><tr><th>tugas</th><th></th><th>bobot</th><th>waktu</th></tr>${M.FRQ.map(f => row(f.name, zh(f.zh), `${f.weight}%`, f.time)).join('')}</table>
      <ul>
        <li><b>Presentasi Proyek</b> dan <b>Tanya Jawab</b> (merah pada gambar) bertumpu pada proyek kursusmu; keduanya lisan dan direkam.</li>
        <li><b>Narasi Cerita</b> (cerita dari empat gambar) dan <b>Balasan Email</b> (balasan kepada seorang teman atau anggota komunitas) diketik, dalam salah satu aksara, dan tidak ada hubungannya dengan proyek. Kamu punya 30 menit untuk keduanya.</li>
      </ul>
      <p>Yang sama pada keempatnya, dalam kata-kata CED untuk setiap tugas: organisasi yang logis dengan ‘kata dan frasa yang meningkatkan alur’, dan ‘beragam kosakata dan struktur tata bahasa’. Penghubung dan struktur di bab ini berguna untuk keempatnya.</p>
`,
    cam: { target: [ST.frq, 1.8, 0.6], az: -8, el: 20, dist: 40 }, lit: 'section', look: {}, scene: 'frq',
    fig: "Bagian I menurut bobot",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Tiongkok dan negara-negara tetangganya. Pin menandai empat tempat dalam Daftar Warisan Dunia UNESCO karena seni dan arsitekturnya.", facts: () => [['places', `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map((s, i) => [`s${i}`, { text: `${s.zh}, ${s.en} (${s.where}): ${s.what}.`, facts: () => [["Daftar Warisan Dunia", `${s.year}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.zh}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `Kunjungan setahun ke sebuah museum kota, dalam ${M.VISITS.unit} (puluhan ribu; hipotetis).`, facts: () => R.map(([y, v]) => [`${y}`, `${v}`]) },
  low: { text: "Kunjungan paling sedikit dalam bagan.", facts: () => [[`${R[M.LOW][0]}`, `${R[M.LOW][1]} ${M.VISITS.unit}`]] },
  high: { text: `Kunjungan terbanyak: ${M.TIMES} kali yang paling sedikit, 四倍.`, facts: () => [[`${R[M.HIGH][0]}`, `${R[M.HIGH][1]} ${M.VISITS.unit}`]] },
  trend: { text: "Persentase murid sekolah dasar sebuah kota dalam kelas seni tradisional (kaligrafi, lukisan, musik rakyat), per tahun (hipotetis).", facts: () => M.TREND.rows.map(([y, v]) => [`${y}`, `${v}%`]) },
  traced: { text: "Tren yang ditelusuri sejak tahun pertama: satu penurunan, lalu naik hingga dua kali lipat.", facts: () => [['from', `${M.TREND.rows[0][1]}%`], ['to', `${M.TREND.rows.at(-1)[1]}% (×${M.DOUBLE})`]] },
  parts: { text: "Lima bagian sebuah pembicaraan, ditampilkan saat dicapai: pendahuluan, tiga poin, kesimpulan.", facts: s => { const g = M.talkU(M.U(s, 'talk')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['now', k < 0 ? "belum ada" : `${M.PARTS[k][0]} · ${M.PARTS[k][1]}`]]; } },
  link: { text: "Penghubung berpasangan: satu kata sebelum tiap klausa, keduanya diperlukan.", facts: s => { const l = M.LINKS[M.turn(s, 'link', M.LINKS.length).k]; return [['now', l.s], ['means', l.en]]; } },
  measure: { text: "Bilangan, kata penggolong, kata benda. Kata penggolong (merah) menggolongkan kata benda (biru) menurut jenisnya.", facts: s => { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return [['now', `${m.n}${m.m}${m.noun}: ${m.en}`], ['why', m.why]]; } },
  shide: { text: "是……的 membingkai detail (kapan, di mana, bagaimana) dari sesuatu yang sudah terjadi.", facts: s => { const e = M.SHIDE[M.turn(s, 'shide', M.SHIDE.length).k]; return [['now', e.w.join('')], ['detail', e.focus]]; } },
  poem: { text: `${M.POEM.title}, oleh ${M.POEM.author} (Dinasti Tang): empat baris dengan lima aksara. Baris 1, 2, dan 4 berima; baris 3 dan 4 sejajar.`, facts: () => [['rhymes', "光 霜 乡"], ['parallel', "举头 · 低头"]] },
  voice: { text: "Baris pertama puisi sebagai nada terhadap waktu: nada 2 2 2 4 1, dengan jeda setelah suku kata kedua.", facts: () => [['beats', '2 + 3']] },
  reading: { text: "Suku kata yang sedang dibaca, nadanya ditelusuri.", facts: s => { const u = M.voiceU(M.U(s, 'voice')), k = Math.min(Math.floor(u * 5), 4); return [['now', `${M.LINE.zh[k]}: nada ${M.LINE.tones[k]}`]]; } },
  idiom: { text: `画龙点睛: ${M.IDIOM.means}.`, facts: () => M.IDIOM.zh.map((c, i) => [c, `${pinyin(M.IDIOM.py[i])}: ${M.IDIOM.en[i]}`]) },
  eye: { text: "Mata: dalam kisahnya, titik yang membuat naga lukisan itu terbang.", facts: () => [['story', "历代名画记, abad ke-9"]] },
  sources: { text: "Catatan riset tentang qipao (ditulis untuk Atlas): sumber di kiri, klaim di kanan, masing-masing terikat.", facts: () => M.RESEARCH.sources.map(([z, en]) => [z, en]) },
  rubric: { text: `${M.POINTS} poin Presentasi Proyek dalam lima baris.`, facts: s => { const r = M.ROWS[M.rubricU(M.U(s, 'rubric')).k]; return [[r[0], `${r[1]} points`], ["menanyakan", r[2]]]; } },
  section: { text: "Bagian I: empat tugas soal uraian, 50% dari nilai.", facts: () => M.FRQ.map(f => [f.name, `${f.weight}%`]) },
};
