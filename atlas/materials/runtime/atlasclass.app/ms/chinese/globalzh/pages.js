// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the article, the notice, the stories, the scripts) is
// written for Atlas, set inside lang="zh-Hans" (its traditional form, from ../hant.js, in lang="zh-Hant") so translation
// leaves it alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the
// CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/ms/js/speech.js';

const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "Dengar") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const km = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Bab 6", title: "Konteks global", sub: "sebuah komuniti, sungai-sungainya, dan dunia yang lebih luas",
    body: `
      <p class="lede">The last unit asks how the world reaches into Chinese-speaking communities, and what one person can do about it.</p>
      <p>Its essential questions, in the CED’s Chinese: ${zh('全球性现象怎样影响讲中文的社区？')} (How do global phenomena impact Chinese-speaking communities?) ${zh('在了解和回应全球性现象方面，个人有什么作用？')} (What role do individuals play in understanding and responding to them?) ${zh('复杂的问题怎样影响一个社会的文化？')} (How do complex issues affect a society’s culture?)</p>
      <p>The figure draws China’s two great rivers from source to sea. ${M.RIVERS.map(r => `${zh(r.zh, r.py)}, ${r.en}, mengalir sekitar ${km(r.km)} km`).join('; ')}. The Yangtze is the longest river in China, and ${zh('长江')} means simply ‘the long river’; the Yellow River, second, is called ${zh('母亲河', "mu3qin1 he2")}, the mother river, because Chinese civilization grew up along it. Cities, farms, dams and floods along both are the stuff of this unit’s contexts: the natural world, history, policy and planning, transportation, global communication.</p>
      <p>The skills are all of them at once: every interpretive skill and, in writing, the <b>Story Narration</b>, taught in full here.</p>`,
    cam: { target: [ST.rivers + 1, 0, -5], az: 0, el: 64, dist: 56 }, lit: 'yellow', look: {}, scene: 'rivers',
    fig: "Sungai Yangtze dan Sungai Kuning",
  },
  {
    kicker: '6.1 · audio and chart', title: "Dahulu dan kini", sub: "sebuah carta dua tahun, dan laporan mengenainya",
    body: `
      <p class="lede">Identify data points, patterns and trends. A chart with two years asks you to read change, not just size.</p>
      <p>The chart (${M.POWER.place}):</p>
      <table class="data"><tr><th>${zh(M.POWER.title)}</th><th></th><th>${M.POWER.years[0]}</th><th>${M.POWER.years[1]}</th></tr>${M.POWER.rows.map(([z, en, a, b]) => row(zh(z), en, `${a}%`, `${b}%`)).join('')}</table>
      <p>The report (written for Atlas):</p>
      ${say(M.REPORT, "Dengar laporan itu", 'report')}
      <p>Match the words to the numbers. ${zh('三分之二以上')} (over two thirds) is coal’s ${M.POWER.rows[0][2]}% in ${M.POWER.years[0]}; ${zh('不到一半')} (under half) is its ${M.POWER.rows[0][3]}% now. ${zh('增加得最快')} (grew fastest) points to solar (red), ${M.POWER.rows[3][2]}% to ${M.POWER.rows[3][3]}%, and wind. Then the report adds what no chart can: a family’s lower bills, and an expert’s caution that sun and wind depend on the weather.</p>
      <p>Trend words: ${zh('增加', 'zeng1jia1')}, ${zh('减少', 'jian3shao3')}, ${zh('提高', 'ti2gao1')} (rise), ${zh('下降', 'xia4jiang4')} (fall), ${zh('翻了一番', "fan1 le5 yi4 fan1")} (doubled), ${zh('变化不大', "bian4hua4 bu2 da4")} (little change).</p>`,
    cam: { target: [ST.chart - 1.5, 2, 0], az: -10, el: 18, dist: 48 }, lit: 'chart', look: {}, scene: 'chart',
    fig: "Dua tahun bersebelahan",
  },
  {
    kicker: '6.2 · article', title: "Sebatang sungai dikembalikan", sub: "idea utama dan apa yang menyokongnya",
    body: `
      <p class="lede">Main idea and details, on an Article: what it is about, and the details that show it.</p>
      <p>Read this article, written for Atlas (the town and people are hypothetical):</p>
      ${passage(M.ARTICLE.lines, M.ARTICLE.title)}
      <p>Sentence 1 is the past: a black, smelly river with almost no fish. Sentence ${M.ARTICLE.main + 1}, lit red, is the point: ${zh(M.ARTICLE.lines[M.ARTICLE.main])} (After more than ten years of work, the water is clear and the river is the town’s most beautiful place again.) The details (blue) say how: the government closed three paper mills and built a sewage plant; residents formed a volunteer ‘river chief’ team (${zh('河长', 'he2zhang3')}); egrets came back.</p>
      <p>The last line is a quotation, and quotations at the end often restate the main idea in a person’s words: Grandpa Li swam here as a child, and now his grandson can too.</p>
      <p>Note ${zh('又……又……', "you4 … you4 …")} (both … and …): ${zh('又黑又臭')}, black and smelly; and ${zh('经过', 'jing1guo4')} (after, through) for a long process.</p>`,
    cam: { target: [ST.read, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'article', look: {}, scene: 'read',
    fig: "Intinya, dan bagaimana ia berlaku",
  },
  {
    kicker: '6.3 · conversation', title: "Mengubah fikiran", sub: "sudut pandangan, dan bagaimana ia berubah",
    body: `
      <p class="lede">Determine point of view, perspective, tone or attitude. In a Conversation the attitudes can change before the end.</p>
      ${say(M.TALK, "Dengar perbualan itu")}
      <p>Two classmates (written for Atlas) discuss a plan to ban disposable cups and plastic bags in the cafeteria. In the figure each speaker’s position is a lever: back is against the ban, forward is for it; the speaker talking is red.</p>
      <ul>
        <li>A is for it from the start, with a number: ${zh('一天要用两千多个纸杯')} (over two thousand paper cups a day).</li>
        <li>B objects: ${zh('太麻烦了')} (too much trouble), then concedes, ${zh('这倒是', "zhe4 dao4 shi4")} (that’s true), and agrees with a condition: ${zh('如果食堂能卖便宜的杯子……我就同意')}.</li>
        <li>They end on a joint plan: a suggestion to the student council.</li>
      </ul>
      <p>So ‘How does B’s attitude change?’ has the answer ‘from reluctant to conditionally supportive’. Listen for the turning words: ${zh('这倒是')}, ${zh('可是')}, ${zh('不过')}, ${zh('那好吧')}.</p>`,
    cam: { target: [ST.talk, 1.2, 0], az: -10, el: 30, dist: 32 }, lit: 'stances', look: {}, scene: 'talk',
    fig: "Dua pendirian, satu daripadanya bergerak",
  },
  {
    kicker: '6.4 · synthesis', title: "Dua sumber, satu kesimpulan", sub: "apa yang berikutan daripada kedua-duanya bersama",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The hardest questions in a two-source set ask what both sources, together, support.</p>
      <p>Source 1, an article (written for Atlas):</p>
      ${passage(M.SYNTH.s1)}
      <p>Source 2, a chart (hypothetical): the share of commuters in one city who cycle to work.</p>
      <table class="data">${M.SYNTH.s2.map(([y, v]) => row(y, `${v}%`)).join('')}</table>
      <p>Neither source says the conclusion alone. The article gives the bike lanes and the health finding; the chart gives the trend. In the figure each feeds a rod (red) into the conclusion: ${zh(M.SYNTH.conclusion)} (${M.SYNTH.en}).</p>
      <p>A conclusion choice is wrong if it goes past the sources (‘cars will soon be banned’), reverses one (‘fewer people cycle’), or rests on one source when the question says both.</p>`,
    cam: { target: [ST.synth, 1, 0.4], az: 0, el: 44, dist: 36 }, lit: 'conclusion', look: {}, scene: 'synth',
    fig: "Dua sumber menyalurkan satu kesimpulan",
  },
  {
    kicker: '6.5 · inference', title: "Apa yang tidak dinyatakan oleh sebuah notis", sub: "makna tersirat daripada konteks",
    body: `
      <p class="lede">Infer implied meaning through context. Questions begin ‘What is most likely true…?’ or ‘What can be inferred…?’.</p>
      <p>A notice at a scenic area (written for Atlas):</p>
      ${passage(M.NOTICE.lines)}
      <p>It never says ‘you cannot come in’. But line ${M.NOTICE.implied + 1} (red) does the work: ${zh(M.NOTICE.lines[M.NOTICE.implied])} (today’s tickets are all booked), with the daily limit before it. So: ${M.NOTICE.said}. And ${zh('谢谢您的理解')} (thank you for your understanding) is how Chinese notices soften a refusal.</p>
      <p>An inference must follow from the text; it is not a guess about the world. ‘The area is closed tomorrow’ goes against line 4; ‘the area is too crowded to be enjoyable’ is an opinion the notice never gives.</p>`,
    cam: { target: [ST.infer, 2, 0], az: -6, el: 8, dist: 18 }, lit: 'notice', look: {}, scene: 'infer',
    fig: "Baris yang menyiratkan jawapan",
  },
  {
    kicker: '6.6 · organizing structures', title: "Masalah, punca, penyelesaian", sub: "bagaimana sebuah laporan dibina",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. News reports about the natural world often follow one shape: a problem, its cause, a solution, a result.</p>
      ${say(M.BUILD.script, "Dengar laporan itu", 'report')}
      <p>The report (written for Atlas) is about spring dust storms in northern China and the tree-planting meant to stop them. The figure deals out its parts in order:</p>
      <ol>${M.BUILD.parts.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>Each part has its signal: a cause, ${zh('原因', 'yuan2yin1')} or ${zh('因为')}; a purpose, ${zh('为了解决这个问题', "wei4le5 jie3jue2 zhe4ge5 wen4ti2")} (to solve this problem); a result, ${zh('已经……了')}. A question ‘How is the report organized?’ is answered by naming the parts in order.</p>
      <p>The ‘Green Great Wall’ (${zh('绿色长城')}) is the popular name for the shelter-belt forests planted across northern China since the late 1970s.</p>`,
    cam: { target: [ST.build, 0.6, -0.4], az: -6, el: 50, dist: 22 }, lit: 'parts', look: {}, scene: 'build',
    fig: "Empat bahagian laporan",
  },
  {
    kicker: '6.7 · connectors', title: "Sebaik sahaja, asalkan, selain daripada", sub: "tiga lagi penghubung",
    body: `
      <p class="lede">Use a variety of grammatical structures. These three join clauses in stories and arguments; the figure lights each connector red in its clause.</p>
      <table class="data">${M.PAIRS.map(g => row(zh(g.s.join(g.a === '除了' ? '' : '，')), pinyin(g.py), g.en)).join('')}</table>
      <ul>
        <li>${zh('一……就……')}: one thing follows at once on another. ${zh('他一回家就打开电脑。')} As soon as he gets home he turns on the computer.</li>
        <li>${zh('只要……就……')}: a condition that is enough. ${zh('只要每个人都做一点儿，环境就会变好。')} As long as everyone does a little, the environment will improve.</li>
        <li>${zh('除了……以外，还/也……')}: besides, adding more. ${zh('除了……以外，都……')}: except, leaving it out. ${zh('除了小王以外，我们都去了。')} Everyone went except Xiao Wang.</li>
      </ul>
      <p>In a Story Narration, ${zh('一……就……')} speeds up action: ${zh('他一看到小树，就跑了过去。')}</p>`,
    cam: { target: [ST.pairs, 0.6, 0.6], az: 0, el: 44, dist: 30 }, lit: 'pairs', look: {}, scene: 'pairs',
    fig: "Dua klausa, disambungkan",
  },
  {
    kicker: '6.8 · the bei passive', title: "Apa yang berlaku kepadanya", sub: "被, untuk sesuatu yang dilakukan kepada seseorang atau sesuatu",
    body: `
      <p class="lede">Bahasa Cina meletakkan benda yang terkesan dahulu dengan ${zh('被', 'bei4')}, dan ia cara semula jadi untuk menceritakan apa yang berlaku kepada seseorang dalam sebuah cerita, selalunya sesuatu yang tidak diingini.</p>
      <p>Dalam rajah, jubin bermula dalam ayat ${zh('把')} (pelaku dahulu); kemudian pokok kecil (merah) bergerak ke hadapan dan ${zh('把')} menjadi ${zh('被')}:</p>
      <table class="data">${row(zh('大风把小树吹倒了。'), M.BEI.en[0])}${row(zh('小树被大风吹倒了。'), M.BEI.en[1])}</table>
      <ul>
        <li>Coraknya: benda + ${zh('被')} + pelaku + kata kerja + apa yang terhasil (${zh('吹倒了')}, ${zh('偷走了')}, ${zh('打破了')}). Kata kerja jarang berdiri sendiri.</li>
        <li>Pelaku boleh ditinggalkan: ${zh('我的自行车被偷了。')} Basikal saya dicuri.</li>
        <li>${zh('被')} biasanya melaporkan sesuatu yang buruk berlaku; untuk berita baik bahasa Cina cenderung menggunakan ayat aktif.</li>
      </ul>
      <p>${one('小树被大风吹倒了，小明把它绑好了。')} Pokok kecil itu ditiup tumbang, dan Xiaoming mengikatnya: 被 untuk apa yang berlaku kepadanya, 把 untuk apa yang dilakukannya mengenainya.</p>`,
    cam: { target: [ST.bei, 0.6, 0.6], az: 0, el: 44, dist: 30 }, lit: 'bei', look: {}, scene: 'bei',
    fig: "Benda yang terkesan didahulukan",
  },
  {
    kicker: '6.9 · organization', title: "Perkataan yang menggerakkan sebuah cerita", sub: "pertama, kemudian, tiba-tiba, akhirnya",
    body: `
      <p class="lede">Apply an appropriate organizational structure. A story needs a beginning, a middle and an end, and the scoring guidelines look for ‘clear stages of the story’.</p>
      <p>The figure places a story’s time words along its time line. The two in red turn the plot:</p>
      <table class="data">${M.SEQ.map(w => row(zh(w.zh), pinyin(w.py), w.en)).join('')}</table>
      <ul>
        <li>${zh('先……然后……')} order the steps of an action.</li>
        <li>${zh('突然', 'tu1ran2')} and ${zh('没想到', "mei2 xiang3dao4")} mark the turn, the moment something goes wrong or surprises; every story in four pictures has one.</li>
        <li>${zh('后来', 'hou4lai2')} jumps forward in time (afterwards, later on); ${zh('最后', 'zui4hou4')} brings the end.</li>
      </ul>
      <p>Add a time phrase to the opening and the reader is placed at once: ${zh('上个星期六下午', "shang4 ge5 xing1qi1liu4 xia4wu3")}, ${zh('有一天', "you3 yi4 tian1")}, ${zh('第二天一早', "di4 er4 tian1 yi4 zao3")} (early the next day).</p>`,
    cam: { target: [ST.seq, 1, 0.4], az: 0, el: 36, dist: 46 }, lit: 'timeline', look: {}, scene: 'seq',
    fig: "Garis masa sebuah cerita",
  },
  {
    kicker: "Peperiksaan · Penceritaan Kisah", title: "Penceritaan Kisah", sub: "empat gambar, satu kisah",
    body: `
      <p class="lede">Soalan 3 peperiksaan: ‘Use all four pictures to narrate a complete story that follows the order of the pictures.’ Ia bernilai 7.5% daripada markah dan berkongsi 30 minit dengan Jawapan E-mel.</p>
      <p>Empat gambar, seperti yang disusun oleh rajah (diperihalkan dengan perkataan di sini):</p>
      <ol>${M.STORY.pictures.map(p => `<li>${p}</li>`).join('')}</ol>
      <p>Setiap gambar ialah satu peringkat: ${M.STORY.stages.map(([z, en]) => `${zh(z)} (${en})`).join(', ')}. Sebuah cerita yang mendapat markah penuh, ditulis untuk Atlas:</p>
      ${both(M.STORY.model)}
      <p>Apa yang menjadikannya berkesan: setiap gambar ada di dalamnya, mengikut turutan; ia menamakan orang dan memberikan mereka kata-kata (${zh('爷爷说……')}); perkataan masa membawanya (${zh('先')}, ${zh('然后')}, ${zh('没想到')}, ${zh('突然')}, ${zh('第二天一早')}, ${zh('后来')}); dan ia melangkaui gambar kepada maknanya, seorang budak lelaki dan sebatang pokok membesar bersama. Tahap tertinggi garis panduan pemarkahan: cerita yang ‘akan jelas walaupun tanpa imej’.</p>`,
    cam: { target: [ST.story, 0.6, 0.4], az: 0, el: 50, dist: 70 }, lit: 'pic2', look: {}, scene: 'story',
    fig: "Empat gambar, diceritakan mengikut turutan",
  },
  {
    kicker: "Peperiksaan · pemarkahan Penceritaan Kisah", title: "Bagaimana cerita itu dimarkahkan", sub: "lapan mata dalam tiga baris",
    body: `
      <p class="lede">Penceritaan Kisah dimarkahkan dengan rubrik analitik, ${M.RUBRIC.reduce((a, r) => a + r[1], 0)} mata dalam tiga baris (CED hlm. 115–118). Rajah ini membina setiap baris mata demi mata.</p>
      <table class="data"><tr><th>baris</th><th>mata</th><th>tahap tertinggi</th></tr>${M.RUBRIC.map(([r, n, t]) => row(r, n, t)).join('')}</table>
      <ul>
        <li><b>Perkembangan cerita</b> jatuh kepada 2 untuk cerita yang lengkap tetapi tanpa butiran atau dialog, atau yang meninggalkan satu gambar; kepada 1 untuk ‘hanya huraian gambar’ tanpa penceritaan.</li>
        <li><b>Penyusunan</b> mengira perangkai wacana, ‘tidak terhad kepada perkataan tertentu’: kata ganti nama yang merujuk ke belakang (${zh('它')}, ${zh('他们')}), kata hubung, peralihan.</li>
        <li><b>Kawalan bahasa</b> mengira kesilapan hanya apabila ia menghalang pemahaman; cerita dengan ayat ringkas, semuanya jelas, boleh memperoleh 2.</li>
      </ul>
      <p>Kehilangan lazim: menghuraikan setiap gambar secara bergilir (${zh('第一张图里有……')}) dan bukannya menceritakan kisah; terlupa gambar keempat; cerita tanpa pengakhiran. Tulis pengakhiran dahulu dalam perancangan anda.</p>`,
    cam: { target: [ST.rubric, 0.8, 0.4], az: -8, el: 26, dist: 24 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "Lapan mata dalam tiga baris",
  },
  {
    kicker: '6.12 · written conventions', title: "Menaip aksara yang betul", sub: "satu pinyin, beberapa aksara",
    body: `
      <p class="lede">Use standard conventions of written language. On the exam you type: you enter pinyin and pick a character from a list, and the list offers several with the same sound.</p>
      <p>In the figure the pinyin (blue) brings up the candidates; the one the sentence needs rises red:</p>
      <table class="data">${M.TYPE.map(t => row(pinyin(t.py), t.cands.map(c => zh(c)).join(' '), zh(t.s.replace('___', t.cands[t.key])), t.why)).join('')}</table>
      <ul>
        <li>${zh('的')}, ${zh('得')}, ${zh('地')} are all ${pinyin('de5')}: ${zh('的')} before a noun (${zh('我的书')}), ${zh('得')} after a verb before how it was done (${zh('跑得快')}), ${zh('地')} before a verb (${zh('慢慢地走')}).</li>
        <li>Type whole words, not single syllables: ${pinyin('zai4jian4')} brings up ${zh('再见')} at once.</li>
        <li>Punctuate in Chinese: the full stop ${zh('。')}, the comma ${zh('，')}, the list comma ${zh('、')}, quotation marks ${zh('“ ”')}.</li>
      </ul>
      <p>A wrong character the reader can still follow costs little; several in a row ‘impede comprehensibility’, which the language-control row does count.</p>`,
    cam: { target: [ST.type, 0.8, 0.6], az: 0, el: 40, dist: 22 }, lit: 'type', look: {}, scene: 'type',
    fig: "Pilih aksara yang diperlukan oleh ayat itu",
  },
  {
    kicker: "Peperiksaan · seluruh peperiksaan", title: "Seluruh peperiksaan", sub: "enam bahagian, dua seksyen",
    body: `
      <p class="lede">Kira-kira 1 jam 50 minit, digital dalam Bluebook mulai Mei 2027. Rajah ini mendirikan setiap bahagian sebagai bar bahagiannya: jawapan bebas biru, aneka pilihan merah.</p>
      <table class="data"><tr><th>bahagian</th><th>seksyen</th><th>bahagian markah</th></tr>${M.EXAM.map(e => row(e.q, e.sec, `${e.share}%`)).join('')}</table>
      <p>Strategi Seksyen II, dengan nombor: mendengar ialah ${M.MC.listening.n} soalan dalam ${M.MC.listening.minutes} minit, jadi kira-kira seminit setiap satu; membaca ialah ${M.MC.reading.n} dalam ${M.MC.reading.minutes}, lebih sedikit daripada seminit setiap satu.</p>
      <ul>
        <li>Baca pengenalan setiap sumber; ia menyatakan siapa, di mana dan jenis teks apa.</li>
        <li>Baca lima soalan sebelum petikan atau audio; ia dalam bahasa Inggeris, dan ia memberitahu anda apa yang perlu dicari.</li>
        <li>Jawab setiap soalan: tiada penalti untuk jawapan yang salah.</li>
        <li>Sumber datang dalam aksara ringkas dan tradisional; baca yang anda tahu, dan kekal dengan satu tulisan apabila anda menaip.</li>
      </ul>
      <p>Segala-galanya dalam buku ini menuju satu matlamat yang dinamakan CED pada halaman pertamanya: berkomunikasi, ‘memahami dan difahami oleh orang lain’.</p>`,
    cam: { target: [ST.exam + 0.4, 2.2, 0], az: -8, el: 18, dist: 54 }, lit: 'exam', look: {}, scene: 'exam',
    fig: "Enam bahagian peperiksaan",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "China dan negara jirannya, sebagai relief kertas.", facts: () => M.RIVERS.map(r => [r.en, `kira-kira ${km(r.km)} km`]) },
  ...Object.fromEntries(M.RIVERS.map(r => [r.key, { text: `${r.en} (${r.zh}), ${r.nick[0]}: ${r.nick[1]}. Dilukis melalui ${r.cities.map(c => c[1]).join(', ')}.`, facts: () => [['length', `kira-kira ${km(r.km)} km`]] }])),
  chart: { text: `Elektrik sebuah bandar mengikut sumber pada ${M.POWER.years.join(' and ')} (hipotesis): ${M.POWER.years[0]} biru, ${M.POWER.years[1]} merah.`, facts: () => M.POWER.rows.map(([z, en, a, b]) => [en, `${a}% → ${b}%`]) },
  radio: { text: "Sumber audio: seorang wartawan dan seorang penduduk, ditulis untuk Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  article: { text: "Sebuah artikel yang ditulis untuk Atlas. Idea utamanya ialah ayat 2; butirannya menceritakan bagaimana sungai itu dibersihkan.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "idea utama dan butirannya" : p.main > 0.5 && p.back < 0.5 ? "idea utama" : "belum ada"]]; } },
  speakers: { text: "Dua rakan sekelas dalam perbualan yang ditulis untuk Atlas. Yang sedang bercakap diserlahkan.", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [[`line ${k + 1}`, M.TALK[k][1]]]; } },
  stances: { text: "Pendirian setiap penutur tentang larangan itu: ke belakang bermaksud menentang, ke hadapan bermaksud menyokong.", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [['A', M.STANCE[k][0] ? 'for' : 'against'], ['B', M.STANCE[k][1] ? 'for' : 'against']]; } },
  sources: { text: "Dua sumber yang ditulis untuk Atlas: sebuah artikel dan sebuah carta bahagian penumpang ulang-alik yang berbasikal.", facts: () => M.SYNTH.s2.map(([y, v]) => [y, `${v}%`]) },
  conclusion: { text: "Kesimpulan yang disokong oleh kedua-dua sumber bersama-sama.", facts: () => [['conclusion', M.SYNTH.en]] },
  notice: { text: "Sebuah notis yang ditulis untuk Atlas. Ia tidak pernah mengatakan “dilarang masuk hari ini”; baris 3 menyiratkannya.", facts: () => [['implied', M.NOTICE.said]] },
  parts: { text: "Struktur laporan itu: masalah, punca, penyelesaian, hasil.", facts: () => M.BUILD.parts.map(([z, en]) => [z, en]) },
  pairs: { text: "Dua klausa, disambungkan oleh penghubung.", facts: s => { const g = M.PAIRS[M.pairsU(M.U(s, 'pairs')).k]; return [[`${g.a} … ${g.b}`, g.en]]; } },
  bei: { text: "Pasif 被: benda yang terkesan, 被, pelaku, kata kerja dan hasilnya.", facts: () => [['把', M.BEI.en[0]], ['被', M.BEI.en[1]]] },
  timeline: { text: "Perkataan masa sebuah cerita, mengikut turutan yang digunakan oleh cerita.", facts: () => M.SEQ.map(w => [w.zh, w.en]) },
  ...Object.fromEntries(M.STORY.pictures.map((p, i) => [`pic${i}`, { text: `Gambar ${i + 1}: ${p}`, facts: () => [['stage', `${M.STORY.stages[i][0]}: ${M.STORY.stages[i][1]}`]] }])),
  rubric: { text: "Garis panduan pemarkahan Penceritaan Kisah: 8 mata dalam tiga baris.", facts: () => M.RUBRIC.map(([r, n]) => [r, `${n} points`]) },
  type: { text: "Menaip bahasa Cina: pinyin memaparkan beberapa aksara dengan bunyi yang sama.", facts: s => { const t = M.TYPE[M.typeU(M.U(s, 'type')).k]; return [[pinyin(t.py), t.cands.join(' ')], ['here', t.cands[t.key]]]; } },
  exam: { text: "Peperiksaan AP Chinese, mengikut bahagian markah.", facts: () => M.EXAM.map(e => [e.q, `${e.share}%`]) },
};
