// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the email, the scripts) is written for Atlas, set inside
// lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves it alone, and
// voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's wording (effective
// Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/ms/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Dengar") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const pct = M.SURVEY.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('');
const letter = [`发件人：${M.LETTER.from}`, `收件人：${M.LETTER.to}`, `邮件主题：${M.LETTER.subject}`];

export const PAGES = [
  {
    kicker: "Bab 1", title: "Keluarga dan komuniti", sub: "di mana bahasa Cina dituturkan, dan bagaimana kursus ini berfungsi",
    body: `
      <p class="lede">AP Chinese ialah kursus dalam bahasa Mandarin: memahaminya apabila anda membaca dan mendengar, dan membuat diri anda difahami, tentang kehidupan sebenar di tempat yang sebenar.</p>
      <p>Bahasa Mandarin mempunyai tiga nama, dan rajah ini menyerlahkan tempat setiap satu digunakan. Di tanah besar China ia ialah ${zh('普通话', 'Pu3tong1hua4')}, ‘pertuturan umum’; di Taiwan, ${zh('国语', 'Guo2yu3')}, ‘bahasa kebangsaan’; di Singapura, tempat ia salah satu daripada empat bahasa rasmi, ${zh('华语', 'Hua2yu3')}. Di Malaysia (biru) ia ialah bahasa komuniti Cina yang besar dan sekolah-sekolahnya, walaupun bukan bahasa rasmi.</p>
      <p><b>Dua tulisan.</b> Tanah besar China meringkaskan banyak aksara mulai ${M.SCRIPTS.simplified}, dan Singapura serta Malaysia menggunakan bentuk ringkas; Taiwan, Hong Kong dan Macau menulis bentuk tradisional. Peperiksaan memberikan setiap teks dalam kedua-duanya, dan anda boleh menulis dalam salah satu. Dalam buku ini setiap teks bahasa Cina ditulis dalam aksara ringkas dengan bentuk tradisional di sebelahnya (bukanya di bawah bacaan), dan pinyin, perlambangan Rumi yang diterima pakai pada ${M.SCRIPTS.pinyin}, di mana ia membantu: ${zh('汉字', 'han4zi4')} (aksara).</p>
      <p>College Board membina kursus ini berdasarkan tiga <b>mod komunikasi</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>Enam unit itu ialah tema, bukan bab tatabahasa: ${M.UNITS.join(', ')}. CED mengatakan kursus ini ‘berusaha untuk tidak terlalu menekankan ketepatan tatabahasa sehingga mengorbankan komunikasi’, jadi tatabahasa diperkenalkan di sini apabila sesuatu tugasan memerlukannya.</p>
      <p>Unit 1 bertanya: ${zh('在讲中文的社会里，家庭是由什么构成的？')} (Apakah yang membentuk sebuah keluarga dalam masyarakat berbahasa Cina?) dan bagaimana keluarga dan komuniti mengalami dunia hari ini.</p>`,
    cam: { target: [ST.map + 2, 0, 2], az: 0, el: 64, dist: 92 }, lit: 'p0', look: {}, scene: 'map',
    fig: "Di mana bahasa Mandarin dituturkan",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "Produk, amalan, perspektif", sub: "apa yang dihasilkan orang, apa yang mereka lakukan, dan mengapa",
    body: `
      <p class="lede">Setiap soalan budaya dalam peperiksaan bergantung pada tiga perkataan yang ditakrifkan dengan tepat oleh CED.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${zh(p.zh)}): ${p.def}.</li>`).join('')}</ul>
      <p>Rajah ini membina satu contoh, makan malam pada malam menjelang Pesta Musim Bunga, ${zh('年夜饭', 'nian2ye4fan4')}. <b>Produk</b> ialah hidangannya (biru): ladu, ${zh('饺子', 'jiao3zi5')}, dan seekor ikan penuh, ${zh('鱼', 'yu2')}, kerana ${zh('鱼', 'yu2')} berbunyi seperti ${zh('余', 'yu2')} (lebihan), dan harapan Tahun Baharu ialah ${zh('年年有余', "nian2nian2 you3 yu2")}: semoga setiap tahun meninggalkan sesuatu yang berlebihan. <b>Amalan</b> ialah pulang untuknya: orang merentasi seluruh negara untuk duduk di satu meja bulat, dan minggu-minggu perjalanan sebelum pesta itu mempunyai nama tersendiri, ${zh('春运', 'chun1yun4')}. Di bawah kedua-duanya ialah <b>perspektif</b> (merah): ${zh('团圆', 'tuan2yuan2')}, kepercayaan bahawa sebuah keluarga harus bersama, lengkap, pada pergantian tahun. Malah meja bulat itu mengatakannya: ${zh('圆', 'yuan2')} bermaksud bulat, dan lengkap.</p>
      <p>Perspektif dilukis sebagai tapak tempat dua yang lain berdiri, kerana itulah cara garis panduan pemarkahan menggunakannya. Dalam Pembentangan Projek, markah tertinggi dalam pemahaman budaya memerlukan contoh yang menunjukkan ‘hubungan antara perspektif budaya dan produk/amalan budaya’. Menyebut nama ladu memperoleh sedikit sahaja; menerangkan bahawa keluarga bergerak berhari-hari kerana menjadi ${zh('团圆')} itu penting memperoleh markah.</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 34, dist: 36 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Satu amalan yang berdiri di atas satu perspektif",
  },
  {
    kicker: '1.2 · the main idea', title: "Membaca untuk idea utama", sub: "sebuah e-mel: untuk apa?",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose. Correspondence (emails, letters, notes) is one of the reading task types, and Unit 1 practices it.</p>
      <p>Read this email, written for Atlas (the people are hypothetical):</p>
      ${both(letter)}
      ${passage([`${M.LETTER.to}：`, '你好！', ...M.LETTER.lines, M.LETTER.from])}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (Grandma’s eightieth birthday); sentence ${M.LETTER.main + 1}, lit red in the figure, says what the email is for: ${zh(M.LETTER.lines[M.LETTER.main])} (I’d like to invite you to come too, because Grandma has long wanted to meet my American friend.) The rest is what David needs to accept.</p>
      <p>Habits for main-idea and purpose questions (on the exam they are in English: ‘Why did Xiaoyu send the email?’):</p>
      <ul>
        <li>Read the subject line (${zh('邮件主题')}) and the first and last lines first. The last line here (${zh('请在星期四以前告诉我')}: please tell me before Thursday) confirms it is an invitation.</li>
        <li>A choice that is true of one sentence is a detail, not the purpose.</li>
        <li>Know the purpose words: ${zh('邀请', 'yao1qing3')} (invite), ${zh('通知', 'tong1zhi1')} (notify), ${zh('感谢', 'gan3xie4')} (thank), ${zh('道歉', 'dao4qian4')} (apologize), ${zh('建议', 'jian4yi4')} (suggest).</li>
      </ul>`,
    cam: { target: [ST.read, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'letter', look: {}, scene: 'read',
    fig: "Ayat yang menjadi tujuan e-mel itu",
  },
  {
    kicker: '1.3 · supporting details', title: "Butiran sokongan", sub: "mencari fakta yang diminta oleh soalan",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: everything David needs. The questions are in English, so the work is finding the Chinese that answers them:</p>
      <ul>
        <li>Who is making the dumplings? ${zh('我妈妈和婶婶')}: her mother and her aunt (${zh('婶婶', 'shen3shen5')}, the wife of her father’s younger brother).</li>
        <li>What will Xiaoyu bring? ${zh('我负责去买蛋糕')}: she is in charge of buying the cake.</li>
        <li>Why noodles? ${zh('长寿面', 'chang2shou4mian4')}, ‘long-life noodles’, are eaten on birthdays, and the wish goes with them: ${zh('祝奶奶健康长寿')}, may Grandma have health and a long life.</li>
        <li>How does he get there? Line 2 of the subway, to People’s Park station: ${zh('坐二号线到人民公园站')}.</li>
      </ul>
      <p>Expect the paraphrase: a choice that says ‘her relatives will cook’ matches ${zh('妈妈和婶婶……包饺子')} without one shared word. And watch numbers: ${zh('十几个人')} is ‘a dozen or more’, not ten.</p>
      <p>Words worth knowing from this email: ${zh('过生日', "guo4 sheng1ri5")} (celebrate a birthday), ${zh('一共', 'yi2gong4')} (in all), ${zh('负责', 'fu4ze2')} (be in charge of), ${zh('离……不远', "li2 … bu4 yuan3")} (not far from).</p>`,
    cam: { target: [ST.read, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'letter', look: {}, scene: 'read',
    fig: "Butiran yang menjawab soalan",
  },
  {
    kicker: '1.4 · instructional guidance', title: "Panduan arahan", sub: "sebuah notis rakaman: apa yang perlu dilakukan, mengikut turutan apa",
    body: `
      <p class="lede">Panduan Arahan ialah jenis tugasan mendengar: pengumuman atau set arahan yang dirakam, seperti sambutan perpustakaan dalam contoh CED (waktu buka, tempat mendapatkan kad, apa yang ada di setiap tingkat).</p>
      <p>Dengar notis ini daripada sebuah pusat komuniti penduduk (ditulis untuk Atlas):</p>
      ${say(M.GUIDE.script, "Dengar notis itu", 'announcement')}
      <p>Tujuannya didahulukan: satu malam Pertengahan Musim Luruh untuk setiap keluarga dalam komuniti (${zh('中秋晚会')}). Kemudian langkah-langkahnya, mengikut turutan, yang diagihkan oleh rajah satu demi satu (merah ialah langkah yang sedang diberikan):</p>
      <ol>${M.GUIDE.steps.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>Soalan tentang arahan bertanya tujuan, khalayak (${zh('各位居民')}: semua penduduk), satu langkah (bila membayar, berapa banyak: ${M.GUIDE.fee} yuan satu keluarga) dan apa yang disediakan (${zh('月饼和水果由社区准备')}: pusat itu membekalkan kuih bulan dan buah-buahan). Perkataan susunan membawa struktur: ${zh('先', 'xian1')} (pertama), ${zh('然后', 'ran2hou4')} (kemudian), ${zh('以前', 'yi3qian2')} (sebelum), ${zh('以后', 'yi3hou4')} (selepas).</p>
      <p>Nasihat CED untuk jenis tugasan ini: pratonton kosa kata yang anda jangkakan. Notis tentang sesuatu acara akan memberikan masa, tempat, kos dan sesuatu untuk dibawa.</p>`,
    cam: { target: [ST.guide - 1.6, 1, 0.4], az: -8, el: 40, dist: 24 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "Langkah-langkah, mengikut turutan",
  },
  {
    kicker: '1.5 · audio and chart', title: "Audio dan carta", sub: "laporan radio dengan sebuah tinjauan di sebelahnya",
    body: `
      <p class="lede">Audio dan Carta ialah jenis tugasan mendengar: anda membaca sebuah carta, kemudian mendengar sumber audio tentang topik yang sama, dan soalan bertanya tentang setiap satu dan tentang kedua-duanya bersama.</p>
      <p>Carta itu (${M.SURVEY.place}):</p>
      <table class="data"><tr><th>${zh(M.SURVEY.title)}</th><th></th><th>%</th></tr>${pct}</table>
      <p>Sekarang laporannya, dengan seorang wartawan dan seorang bapa (ditulis untuk Atlas):</p>
      ${say(M.REPORT, "Dengar laporan itu", 'report')}
      <p>Perhatikan apa yang dilakukan oleh audio itu terhadap carta. Ia menjadikan ${M.SURVEY.rows[0][2]}% perkataan, ${zh('三分之二以上', "san1 fen1 zhi1 er4 yi3shang4")} (lebih daripada dua pertiga), dan menyerlahkan bar yang rendah (merah dalam rajah): aktiviti komuniti, ${zh('不到五分之一')} (kurang daripada satu perlima: ${M.SURVEY.rows[M.CHART_KEY][2]}%). Kemudian si bapa memberikan sebab yang tidak dapat diberikan oleh carta: ${zh('平时上班太忙了')}.</p>
      <p>Pecahan disebut bahagian bawah dahulu: ${zh('三分之二')} ialah ‘daripada tiga bahagian, dua’. Pelajari perkataan carta yang disebut oleh CED sebagai sukar: ${zh('百分之', "bai3 fen1 zhi1")} (peratus), ${zh('增加', 'zeng1jia1')} (peningkatan), ${zh('减少', 'jian3shao3')} (penurunan), ${zh('将近', 'jiang1jin4')} (hampir), ${zh('以上', 'yi3shang4')} (lebih daripada).</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Bar yang dibicarakan oleh laporan itu",
  },
  {
    kicker: '1.6 · tones', title: "Empat nada", sub: "nada ialah sebahagian daripada setiap perkataan",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In Mandarin that starts with tone: the same syllable with a different pitch is a different word.</p>
      <p>The graph paper plots pitch (1 low, 5 high, the scale linguists use) against time, one syllable to a column. The figure traces each in red as it is said:</p>
      <table class="data">${M.MA.map(m => row(zh(m.zh), pinyin(m.py), m.en, m.tone ? `nada ${m.tone}: ${m.chao}` : "neutral: pendek dan ringan", one(m.zh))).join('')}</table>
      <ul>
        <li><b>Tone 1</b> stays high and level, as if holding a note.</li>
        <li><b>Tone 2</b> rises, like a surprised ‘what?’.</li>
        <li><b>Tone 3</b> dips low and comes back up when said alone; inside a phrase it usually stays low.</li>
        <li><b>Tone 4</b> falls sharply from the top, like a firm ‘no!’.</li>
        <li>The <b>neutral tone</b> is short and unstressed, as in ${zh('吗')} and the second syllable of ${zh('妈妈', 'ma1ma5')}.</li>
      </ul>
      <p>Pinyin marks the tone over the vowel: ${pinyin("ma1 ma2 ma3 ma4 ma5")}. So ${zh('妈妈骂马吗？', "Ma1ma5 ma4 ma3 ma5")} is a whole question in one syllable: Is Mom scolding the horse? ${one('妈妈骂马吗？', "Dengar")}</p>
      <p>On the speaking tasks, a wrong tone rarely stops a listener who has context, but many in a row do. The rubric’s delivery and fluency rows ask that you be understood without effort.</p>`,
    cam: { target: [ST.tones, 2.6, 0], az: 0, el: 6, dist: 30 }, lit: 'said', look: {}, scene: 'tones',
    fig: "Nada mengikut masa, satu suku kata pada satu masa",
  },
  {
    kicker: '1.7 · tone changes', title: "Apabila nada berubah", sub: "nada ketiga berturut-turut, 不 dan 一",
    body: `
      <p class="lede">Some syllables change tone because of the one after them. Dictionaries write the tone a syllable has alone; speakers say the changed one.</p>
      <p>In the figure the written tone of the first syllable is blue, and it bends into the tone that is said (red):</p>
      <table class="data">${M.SANDHI.map(e => row(zh(e.zh.join('')), `written ${pinyin(e.py.join(' '))}`, `said ${pinyin(e.said)}`, e.rule, one(e.zh.join('')))).join('')}</table>
      <ul>
        <li><b>Third tone + third tone</b>: the first becomes a second tone. ${zh('你好', "ni2 hao3")}, ${zh('很好', "hen2 hao3")}, ${zh('可以', 'ke2yi3')}.</li>
        <li><b>不</b> is ${pinyin('bu4')}, but before a fourth tone ${pinyin('bu2')}: ${zh('不对', "bu2 dui4")}, ${zh('不客气', "bu2 ke4qi5")}.</li>
        <li><b>一</b> is ${pinyin('yi1')} alone and in counting; before a fourth tone it is ${pinyin('yi2')} (${zh('一个', "yi2 ge4")}), before the others ${pinyin('yi4')} (${zh('一起', 'yi4qi3')}, ${zh('一天', "yi4 tian1")}).</li>
      </ul>
      <p>The changes are automatic for fluent speakers, so they are part of sounding natural (rate and intonation build on it). Practise them in the phrases you say most: ${zh('你好')}, ${zh('不是')}, ${zh('一起')}, ${zh('不客气')}.</p>`,
    cam: { target: [ST.sandhi, 2.7, 0], az: 0, el: 6, dist: 21 }, lit: 'spoken', look: {}, scene: 'sandhi',
    fig: "Ditulis satu cara, disebut cara lain",
  },
  {
    kicker: '1.8 · family vocabulary', title: "Menamakan sebuah keluarga", sub: "sebelah mana, dan siapa yang lebih tua",
    body: `
      <p class="lede">Use a variety of vocabulary. English has one word for grandmother, uncle or cousin; Chinese says which side of the family and, often, who is older.</p>
      <p>The figure walks a red line from ${zh('我')} (blue) to each relative in turn. Father’s side on the left, mother’s on the right:</p>
      <table class="data">${M.KIN.filter(t => t.key !== 'wo').map(t => row(zh(t.zh), pinyin(t.py), t.en)).join('')}${M.MORE.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <ul>
        <li>The mother’s side often carries ${zh('外', 'wai4')}, ‘outside’: ${zh('外公')}, ${zh('外婆')} (in the north also ${zh('姥爷')}, ${zh('姥姥')}). It is a trace of the old custom that a married woman joined her husband’s family.</li>
        <li>Cousins split the same way: ${zh('堂', 'tang2')} for a father’s brother’s children (who share the family name), ${zh('表', 'biao3')} for all other cousins.</li>
        <li>Order of birth is in the word: ${zh('哥哥')}, ${zh('弟弟')}, ${zh('姐姐')}, ${zh('妹妹')}.</li>
      </ul>
      <p>The precision is a perspective, not just vocabulary: who you are to someone (older, younger, which side) shapes how you address them. Children call adult friends of the family ${zh('叔叔')} and ${zh('阿姨')}, as if they were relatives.</p>`,
    cam: { target: [ST.kin, 1, 0.4], az: 0, el: 42, dist: 38 }, lit: 'walk', look: {}, scene: 'kin',
    fig: "Daripada 我 kepada setiap saudara",
  },
  {
    kicker: '1.9 · measure words', title: "Penjodoh bilangan", sub: "nombor tidak pernah berdiri tepat sebelum kata nama",
    body: `
      <p class="lede">Use a variety of grammatical structures. In Chinese a number needs a measure word between it and the noun: number (plain), measure word (red), noun (blue).</p>
      <table class="data">${M.MEASURE.map(m => row(zh(m.n + m.m + m.noun), pinyin(m.py), m.en, m.why)).join('')}</table>
      <p>The measure word sorts the noun by kind. ${zh('个')} is the general one, and safe when you are unsure, but the right specific one shows control (the rubric’s language-control rows read it that way):</p>
      <ul>
        <li>${zh('口')} counts the members of a household: ${zh('我家有五口人', "Wo3 jia1 you3 wu3 kou3 ren2")}. Counting people anywhere else takes ${zh('个')} or the polite ${zh('位')}.</li>
        <li>${zh('两', 'liang3')}, not ${zh('二')}, comes before a measure word: ${zh('两个人')}, never ${zh('二个人')}.</li>
        <li>The measure word also follows ${zh('这')}, ${zh('那')} and ${zh('几')}: ${zh('这本书')} (this book), ${zh('几口人？')} (how many people?).</li>
      </ul>
      <p>The same words turn up on the reading part in things to count: ${zh('一张票', "yi4 zhang1 piao4")} (a ticket), ${zh('一件衣服', "yi2 jian4 yi1fu5")} (a piece of clothing), ${zh('一辆车', "yi2 liang4 che1")} (a car), ${zh('一杯茶', "yi4 bei1 cha2")} (a cup of tea).</p>`,
    cam: { target: [ST.measure, 0.6, 0.4], az: 0, el: 42, dist: 22 }, lit: 'measure', look: {}, scene: 'measure',
    fig: "Nombor, penjodoh bilangan, kata nama",
  },
  {
    kicker: '1.10 · word order', title: "Masa dan tempat didahulukan", sub: "segala-galanya sebelum kata kerja, dan topik sebelum semuanya",
    body: `
      <p class="lede">English puts when and where after the verb; Chinese puts them before it. In the figure the tiles start in English order, then the time (red), place and company move in front of the verb (blue).</p>
      <p>${zh('我每天晚上在家跟奶奶吃饭。')} I eat dinner with Grandma at home every evening.</p>
      <p>The order is: subject, time, place, with whom (or how), verb, object. Two rules carry most sentences:</p>
      <ul>
        <li><b>Time before place</b>, both before the verb: ${zh('我们星期六在奶奶家过生日。')} We are celebrating at Grandma’s on Saturday.</li>
        <li><b>The topic first</b>: Chinese often names what it is talking about, then comments on it. ${zh(M.ORDER.topic.join('，') + '。')} Dumplings: I love eating them most. ${zh('这本书我看过。')} This book, I have read.</li>
      </ul>
      <p>Opinions follow the same pattern (expressing preferences and opinions): ${zh('我觉得', "wo3 jue2de5")} (I feel), ${zh('我认为', "wo3 ren4wei2")} (I think, more formal), ${zh('对我来说', "dui4 wo3 lai2shuo1")} (for me), ${zh('我最喜欢', "wo3 zui4 xi3huan5")} (I like … most). ${one('对我来说，过年最重要的是跟家人在一起。', "Dengar: satu pendapat")}</p>`,
    cam: { target: [ST.order, 0.6, 0.6], az: 0, el: 46, dist: 38 }, lit: 'sentence', look: {}, scene: 'order',
    fig: "Kata kerja di hujung",
  },
  {
    kicker: '1.11 · circumlocution', title: "Apabila anda tiada perkataannya", sub: "perihalkannya, dalam bahasa Cina",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so describing is how you keep talking.</p>
      <p>In the figure a speaker telling a New Year story doesn’t know the word ${zh(M.GAP.missing, 'hong2bao1')}. A gap opens (red), and a description fills it (blue): ${zh(`${M.GAP.before.join('，')}${M.GAP.fill.join('')}。`)} (At New Year, Grandma gave me ${M.GAP.en}.)</p>
      <p>The pattern that works for almost anything is a description before ${zh('的')}, then a general noun:</p>
      <table class="data">${M.FRAMES.map(([z, en]) => row(zh(z), en)).join('')}</table>
      <p>${zh('一种用来包饺子的薄皮', "yi4 zhong3 yong4lai2 bao1 jiao3zi5 de5 bao2 pi2")}: a kind of thin wrapper used for wrapping dumplings. ${zh('跟蛋糕差不多，可是是中秋节吃的')}: about the same as a cake, but eaten at Mid-Autumn (a mooncake).</p>
      <p>The rubric rewards this: the strongest responses keep going in Chinese when they hit a gap, and the weakest switch to English. A clumsy Chinese description keeps you in the language; an English word drops you out of it.</p>`,
    cam: { target: [ST.circ, 0.6, 0.4], az: 0, el: 42, dist: 30 }, lit: 'circ', look: {}, scene: 'circ',
    fig: "Satu huraian di tempat perkataan itu",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "Soal Jawab Projek", sub: "empat soalan, masing-masing didengar dua kali, 40 saat setiap satu",
    body: `
      <p class="lede">The exam’s spoken interpersonal task: after your Project Presentation, a recorded interlocutor asks four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>A practice set, after a presentation on New Year reunions:</p>
      ${say(M.QA.intro, "Dengar: pengenalan", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Soalan ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer in your first sentence, reusing the question’s words: ${zh('我选择这个话题，是因为……')} (I chose this topic because…).</li>
        <li>Plan the comparison. Question 3 asks for one: ${zh('在我们社区……，可是在中国……')} (In our community…, but in China…).</li>
        <li>Fill the 40 seconds: four or five sentences, with a reason and an example.</li>
        <li>Correct yourself out loud when you hear a slip: ${zh('不对，我是说……', "bu2 dui4, wo3 shi4 shuo1")} (no, I mean…). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Soalan merentasi jurang",
  },
  {
    kicker: "Peperiksaan · aneka pilihan", title: "Bagaimana aneka pilihan berfungsi", sub: "sebelas set lima, ditanya dalam bahasa Inggeris",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two Chinese sources and five questions about them. The questions and answer choices are in English; the sources come in both simplified and traditional characters.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, the audience, the speaker’s attitude, a word in context, and often an inference: ‘What is most likely true about…?’.</p>
      <p>Listening gets only a minute a question, so:</p>
      <ul>
        <li>Read the line that introduces each source: who is talking, where, and why.</li>
        <li>Preview the questions before the audio plays, so you listen for something.</li>
        <li>Answers follow the order of the source; the last question is usually about the whole, or how someone feels at the end.</li>
      </ul>`,
    cam: { target: [ST.sets, 1.6, 0.6], az: -10, el: 24, dist: 26 }, lit: 'five', look: {}, scene: 'sets',
    fig: "Satu sumber, lima soalan",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Asia Timur dan Asia Tenggara. Bahasa Mandarin ialah bahasa rasmi di China, Taiwan dan Singapura, dan bahasa komuniti Cina yang besar di seluruh Asia Tenggara dan seterusnya.", facts: () => [["rasmi di", M.PLACES.filter(p => p.official).map(p => p.name).join(', ')]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.name} (${p.zh}). Bahasa Mandarin di sini dipanggil ${p.says}, ${p.en}${p.official ? '' : "; ia bukan bahasa rasmi di sini"}.`, facts: () => [['characters', p.script], ['status', p.official ? 'official' : "bahasa komuniti"]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.zh}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  letter: { text: "Sebuah e-mel yang ditulis untuk Atlas: satu jemputan. Tujuannya ialah ayat 2, bukan ayat 1; selebihnya ialah butiran yang David perlukan.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "tujuan dan butirannya" : p.main > 0.5 && p.back < 0.5 ? "tujuan" : "belum ada"]]; } },
  notice: { text: "Sebuah notis rakaman daripada pusat komuniti (ditulis untuk Atlas): panduan arahan. Ia memberikan tujuannya, kemudian langkah-langkah mengikut turutan.", facts: () => [['fee', `${M.GUIDE.fee} yuan satu keluarga`]] },
  steps: { text: "Langkah yang diberikan oleh notis itu, diagihkan seperti yang diberikannya.", facts: s => { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['step', k < 0 ? "belum ada" : `${k + 1}: ${M.GUIDE.steps[k][1]}`]]; } },
  chart: { text: `Tinjauan terhadap ${M.SURVEY.n} keluarga (hipotesis): apa yang mereka lakukan bersama keluarga pada hujung minggu. Lebih daripada satu jawapan dibenarkan, jadi bar itu berjumlah lebih daripada 100%.`, facts: () => M.SURVEY.rows.map(([z, en, v]) => [en, `${v}%`]) },
  key: { text: "Baris yang dipilih oleh laporan itu: aktiviti komuniti, yang disertai oleh kurang daripada satu dalam lima keluarga.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "Sumber audio: seorang wartawan dan seorang bapa, ditulis untuk Atlas, disuarakan dalam bahasa Mandarin.", facts: () => [['lines', `${M.REPORT.length}`]] },
  tones: { text: "Empat nada dan nada neutral bagi suku kata ma, sebagai nada (1 rendah, 5 tinggi) mengikut masa.", facts: () => M.MA.map(m => [`${m.zh} ${pinyin(m.py)}`, m.tone ? `nada ${m.tone} · ${m.chao}` : 'neutral']) },
  said: { text: "Suku kata yang disebut, nadanya dijejak apabila suara bergerak.", facts: s => { const m = M.MA[M.turn(s, 'tones', M.MA.length).k]; return [['now', `${m.zh} ${pinyin(m.py)}: ${m.en}`]]; } },
  sandhi: { text: "Dua suku kata. Nada tulisan yang pertama (biru) bukan nada yang disebut.", facts: s => { const e = M.SANDHI[M.sandhiU(M.U(s, 'sandhi')).k]; return [['written', pinyin(e.py.join(' '))], ['said', pinyin(e.said)]]; } },
  spoken: { text: "Nada seperti yang sebenarnya disebut.", facts: s => { const e = M.SANDHI[M.sandhiU(M.U(s, 'sandhi')).k]; return [['rule', e.rule]]; } },
  family: { text: "Sebuah keluarga tiga generasi: datuk nenek di belakang, kemudian ibu bapa dengan seorang bapa saudara di kedua-dua sisi, kemudian anak-anak. Sebelah bapa di kiri.", facts: () => [['people', `${M.KIN.length}`]] },
  walk: { text: "Hubungan daripada 我 kepada seorang saudara, dinamakan seperti yang dilakukan oleh penutur.", facts: s => { const t = M.KIN.find(x => x.key === M.WALK[M.turn(s, 'kin', M.WALK.length).k]); return [[t.zh, `${pinyin(t.py)}: ${t.en}`]]; } },
  measure: { text: "Nombor, penjodoh bilangan, kata nama. Penjodoh bilangan (merah) mengelaskan kata nama (biru) mengikut jenis.", facts: s => { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return [['now', `${m.n}${m.m}${m.noun}: ${m.en}`], ['why', m.why]]; } },
  sentence: { text: "Sebuah ayat dalam susunan bahasa Cina: subjek, masa, tempat, bersama siapa, kemudian kata kerja.", facts: () => [["English", "Saya makan malam bersama Nenek di rumah setiap petang."], ["Cina", M.ORDER.chinese.map(i => M.ORDER.words[i][0]).join('')]] },
  circ: { text: "Huraian pengganti: ayat itu bersambung, dengan satu huraian di tempat perkataan itu sepatutnya berada.", facts: () => [['description', M.GAP.fill.join('')]] },
  missing: { text: `Perkataan yang tidak dimiliki oleh penutur: ${M.GAP.missing}, ${M.GAP.en}. Bertukar ke bahasa Inggeris menghilangkan intinya; menghuraikannya mengekalkannya.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  people: { text: "Penemu bual (rakaman) dan anda. Setiap soalan didengar dua kali; anda menjawab dalam 40 saat.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "Empat soalan, tidak pernah dilihat lebih awal. Sekurang-kurangnya satu menjemput perbandingan budaya.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "Sumber satu set: dalam bahagian bacaan sebuah teks (artikel, e-mel, iklan, cerita, carta), dalam bahagian mendengar sebuah rakaman.", facts: () => [["set dalam peperiksaan", `${M.EXAM.sets}`]] },
  five: { text: "Lima soalan setiap set, dalam bahasa Inggeris, mengikut susunan sumber.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
