// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the story, the email, the scripts) is written for
// Atlas, set inside lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves
// it alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's
// wording (effective Fall 2026) is quoted where it is quoted.
// Facts: the gaokao starts on June 7 each year and has had more than ten million registered candidates a year recently
// (13.42 million in 2024, Ministry of Education figures as reported by Xinhua); the opener's dates are public record.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/ms/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Dengar") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const pct = M.SURVEY.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('');
const A = Object.fromEntries(M.ASPECT.map(a => [a.key, a]));
const aspectRows = a => `<table class="data">${a.eg.map((e, i) => row(zh(e), a.en[i], one(e))).join('')}</table>`;
const strip = z => ({ target: [ST.aspect, 0.6, z], az: 0, el: 48, dist: 22 });

export const PAGES = [
  {
    kicker: "Bab 5", title: "Kehidupan kontemporari", sub: "bagaimana kehidupan harian telah berubah, dan apa yang kekal",
    body: `
      <p class="lede">Unit 5 is about life now: school and work, food and health, sport, media, travel. Its interpretive skills are the hardest on the exam: drawing conclusions and inferring what a source only implies.</p>
      <p>The CED asks three questions of the unit:</p>
      <ul>${M.EQ.map(q => `<li>${zh(q)}</li>`).join('')}</ul>
      <p>(How has contemporary life changed in the last twenty years? What impact do cultural values and traditions have on it? What influences how people see what matters?)</p>
      <p>The figure lays the last twenty years on a strip and raises a few markers from them: ${M.EVENTS.map(e => `${zh(e.zh)}, ${e.en}`).join('; ')}. Each one changed daily life: how people pay, talk, travel and watch.</p>
      <p>This is also the unit where the Project Presentation and the Project Q&A come together, and where the grammar of telling what happened (了, 过, 着) and of comparing (比) does most of its work.</p>`,
    cam: { target: [ST.years, 1.6, 0.5], az: -6, el: 26, dist: 58 }, lit: 'e0', look: {}, scene: 'years',
    fig: "Dua puluh tahun pada sebuah jalur",
  },
  {
    kicker: '5.1 · cultural products, practices, perspectives', title: "Gaokao", sub: "peperiksaan yang disiapkan oleh seluruh negara",
    body: `
      <p class="lede">${zh('高考', 'gao1kao3')}, peperiksaan kemasukan kolej kebangsaan, bermula pada ${M.GAOKAO.day} setiap tahun, dan tahun-tahun kebelakangan ini mempunyai lebih sepuluh juta calon.</p>
      <p>Rajah ini membinanya mengikut cara CED:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>: ${zh(p.zh, p.py)}, ${p.eg}.</li>`).join('')}</ul>
      <p>Peperiksaan (biru) ialah produknya. Amalan ialah apa yang tumbuh di sekelilingnya: tahun akhir calon (${zh('高三')}) diserahkan untuk ulang kaji, bandar menyunyikan jalan berhampiran tempat peperiksaan, pemandu menawarkan tumpangan. Di bawahnya (merah) ialah perspektif yang menjelaskan kedua-duanya: ${zh('重视教育')}, pendidikan sebagai jalan ke kehidupan yang lebih baik, untuk keluarga seperti juga untuk pelajar.</p>
      <p>Jawapan pembentangan atau Soal Jawab yang kukuh membuat kaitan itu secara jelas. ‘Pelajar belajar bersungguh-sungguh’ menghuraikan; ‘pelajar memberikan setahun penuh kerana keluarga melihat pendidikan sebagai masa depan anak-anak mereka’ menerangkan, dan itulah yang dihargai oleh baris pemahaman budaya.</p>
      <p>Perkataan untuk konteks ini: ${zh('考试', 'kao3shi4')} (peperiksaan), ${zh('成绩', 'cheng2ji4')} (keputusan), ${zh('压力', 'ya1li4')} (tekanan), ${zh('复习', 'fu4xi2')} (ulang kaji), ${zh('考上大学', "kao3shang4 da4xue2")} (masuk universiti).</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 34, dist: 36 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Peperiksaan yang berdiri di atas satu perspektif",
  },
  {
    kicker: '5.2 · literary text', title: "Membaca apa yang tidak dinyatakan", sub: "sebuah cerita yang tidak pernah menyatakan mengapa",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam leave the important thing unsaid, and a question asks for it anyway.</p>
      <p>Read this short story, written for Atlas:</p>
      ${passage(M.STORY.lines, M.STORY.title)}
      <p>The story never says why Grandma makes so many dumplings. The clues (blue in the figure) are in sentences ${M.STORY.clue.map(i => i + 1).join(' and ')}: she keeps watching the clock, as if waiting for someone, and when the doorbell rings she runs faster than anyone. The last sentence (red) is the answer, given as an action: she says nothing and goes back to make more dumplings. ${M.STORY.meaning}.</p>
      <p>How to answer ‘What can be inferred…?’:</p>
      <ul>
        <li>Find the details that do not explain themselves (why watch the clock?).</li>
        <li>Choose the answer that explains all of them, not one.</li>
        <li>Reject a choice that needs facts the text does not give: nothing says she is ill or that the uncle is unwelcome.</li>
      </ul>
      <p>Useful words: ${zh('好像', 'hao3xiang4')} (seem, as if), ${zh('一边……一边……', "yi4bian1 … yi4bian1")} (doing two things at once), ${zh('什么也没说', "shen2me5 ye3 mei2 shuo1")} (said nothing at all).</p>`,
    cam: { target: [ST.story, 2.4, 0], az: -6, el: 8, dist: 22 }, lit: 'story', look: {}, scene: 'story',
    fig: "Petunjuk, dan apa yang disiratkannya",
  },
  {
    kicker: '5.3 · correspondence', title: "Penolakan yang sopan", sub: "apa yang dimaksudkan oleh e-mel tetapi tidak dinyatakan",
    body: `
      <p class="lede">Surat-menyurat sering mengatakan tidak dengan lembut. CED menyatakan pelajar sukar mengikuti surat-menyurat; membacanya sepotong demi sepotong membantu, begitu juga mengetahui di mana peralihan berlaku.</p>
      <p>Sebuah e-mel yang ditulis untuk Atlas, daripada seorang pengurus syarikat kepada seorang pelajar yang memohon latihan amali musim panas:</p>
      ${both([`发件人：${M.MAIL.from}`, `收件人：${M.MAIL.to}`, `邮件主题：${M.MAIL.subject}`])}
      ${passage([`${M.MAIL.to}同学：`, ...M.MAIL.lines, M.MAIL.from])}
      <p>Jawapannya ada dalam ayat ${M.MAIL.turn + 1} (merah): ${zh(M.MAIL.lines[M.MAIL.turn])} Tempat untuk tahun ini sudah penuh. Segala-galanya di sekelilingnya (biru) melembutkannya: pujian dahulu, janji kemudian.</p>
      <ul>
        <li>${zh('不过', 'bu2guo4')}, ${zh('可是', 'ke3shi4')}, ${zh('但是', 'dan4shi4')}: peralihan biasanya menyusuli salah satu daripada ini.</li>
        <li>${zh('有机会的话', "you3 ji1hui4 de5hua4")} (jika ada peluang) adalah sopan, bukan janji: inferensnya ialah Li Ming tidak sepatutnya mengharapkan tempat tahun ini.</li>
        <li>Soalan seperti ‘What is most likely true about Li Ming’s application?’ mahukan maknanya, bukan kesopanannya.</li>
      </ul>`,
    cam: { target: [ST.mail, 2.2, 0], az: 8, el: 8, dist: 20 }, lit: 'mail', look: {}, scene: 'mail',
    fig: "Peralihan, dan pelembutan di sekelilingnya",
  },
  {
    kicker: '5.4 · audio and chart', title: "Membuat kesimpulan", sub: "tinjauan dan laporan, dibaca bersama",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set the last questions want something neither source says alone.</p>
      <p>The chart (${M.SURVEY.place}):</p>
      <table class="data"><tr><th>${zh(M.SURVEY.title)}</th><th></th><th>%</th></tr>${pct}</table>
      <p>The report (written for Atlas):</p>
      ${say(M.REPORT, "Dengar laporan itu", 'report')}
      <p>The chart gives the numbers: tutoring ${M.SURVEY.rows[0][2]}%, sports ${M.SURVEY.rows[M.CHART_KEY][2]}% (red). The report gives the reason (${zh('妈妈说高考最重要')}) and the expert’s advice (${zh('每天应该至少运动一个小时')}). Together they support a conclusion: exam pressure leaves students little time for exercise, though exercise could help their studies too.</p>
      <p>A conclusion is right when both sources back it and it claims no more than they do. ‘Students in Hangzhou do not like sports’ goes too far: the student wants to play basketball.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Bar yang menjadi tumpuan kedua-dua sumber",
  },
  {
    kicker: '5.5 · instructional guidance', title: "Mengikut arahan", sub: "pelajaran memasak yang dirakam",
    body: `
      <p class="lede">Panduan Arahan meminta anda mengikut langkah yang hanya didengar sekali atau dua kali. Dengar kata penunjuk urutan.</p>
<p>Pelajaran yang dirakam oleh seorang guru memasak (ditulis untuk Atlas), untuk hidangan yang hampir setiap keluarga masak, ${zh('西红柿炒鸡蛋', "xi1hong2shi4 chao3 ji1dan4")} (tomato dan telur):</p>
${say(M.GUIDE.script, "Dengar pelajaran itu", 'announcement')}
<ol>${M.GUIDE.steps.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
<p>Strukturnya terletak pada kata yang menandakan setiap langkah: ${zh('第一步', "di4yi1 bu4")}, ${zh('第二步', "di4er4 bu4")}, ${zh('先', 'xian1')}, ${zh('再', 'zai4')}, ${zh('最后', 'zui4hou4')}, dan dalam ${zh('以后', 'yi3hou4')} (selepas) dan ${zh('就', 'jiu4')} (kemudian, serta-merta): ${zh('鸡蛋熟了就盛出来')}, keluarkan telur sebaik sahaja masak.</p>
<p>Soalan bertanya apa yang dilakukan dahulu, apa yang perlu ditambah (garam pada telur, gula pada akhir), berapa banyak (${M.GUIDE.eggs} biji telur) dan mengapa sesuatu langkah dilakukan (telur dimasukkan semula pada akhir supaya kekal lembut).</p>`,
    cam: { target: [ST.guide - 1.6, 1, 0.4], az: -8, el: 40, dist: 24 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "Langkah-langkah, mengikut turutan",
  },
  {
    kicker: '5.6 · presentation', title: "Satu pembentangan", sub: "tarian persegi, dan dua sisinya",
    body: `
      <p class="lede">Tugas mendengar Pembentangan ialah ceramah pendek yang mempunyai struktur: topik, beberapa isi, selalunya dua sisi, dan pandangan sendiri penceramah pada akhir.</p>
<p>Pembentangan seorang pelajar, ditulis untuk Atlas, tentang ${zh('广场舞', 'guang3chang3wu3')}, iaitu kumpulan yang menari mengikut muzik di dataran dan taman, pemandangan petang yang biasa di bandar-bandar China:</p>
${say(M.DANCE.script, "Dengar pembentangan itu", 'lecture')}
<p>Dengar strukturnya: apa itu; mengapa orang melakukannya (${zh('不但能锻炼身体，而且能交朋友')}); masalahnya (muzik, merah dalam rajah, dan jiran, biru); tindak balasnya (waktu dan kelantangan yang ditetapkan, menari dengan fon kepala); pandangan penceramah (${zh('我觉得')}…).</p>
<p>Kesimpulan itu mengaitkan satu amalan dengan satu perspektif: warga emas menghargai kesihatan dan kehidupan bermasyarakat. Soalan peperiksaan tentang pembentangan meminta idea utama, satu butiran, pandangan yang bertentangan, dan kesimpulan penceramah.</p>`,
    cam: { target: [ST.dance + 1.5, 1.2, -0.5], az: -12, el: 34, dist: 40 }, lit: 'music', look: {}, scene: 'dance',
    fig: "Penari, muzik dan jiran",
  },
  {
    kicker: '5.7 · aspect 了', title: "了: selesai, atau berubah", sub: "apa yang berlaku, dan apa yang baharu",
    body: `
      <p class="lede">Kata kerja bahasa Cina tidak berubah mengikut kala. Partikel menyatakan bagaimana sesuatu tindakan terletak dalam masa, dan 了 ialah yang pertama: tindakan itu sudah selesai (titik merah), dan kesannya kekal (biru).</p>
${aspectRows(A.le)}
<ul>
<li>Selepas kata kerja, 了 menandakan tindakan yang telah selesai: ${zh('我吃了饺子')}. Ia bukan ‘kala lampau’: ${zh('明天我下了课就去')} (esok, selepas kelas tamat, saya akan pergi) ialah masa depan.</li>
<li>Di hujung ayat, 了 menandakan perubahan, keadaan baharu: ${zh('下雨了')} (hujan sudah mula turun), ${zh('我十七岁了')} (saya sudah tujuh belas tahun).</li>
<li>Bentuk nafi menggugurkan 了 dan menggunakan 没: ${zh('我没吃饺子')}.</li>
</ul>
<p>Dalam Penceritaan Kisah, 了 membawa peristiwa ke hadapan: ${zh('他跑了过去，拿起了手机')}. Tetapi bukan setiap kata kerja lampau menggunakannya: tabiat dan keadaan tidak (${zh('小时候我常常去奶奶家')}).</p>`,
    cam: strip(-6), lit: 'le', look: {}, scene: 'aspect',
    fig: "Sudah selesai, dan masih benar sekarang",
  },
  {
    kicker: '5.8 · aspect 过', title: "过: pernah, sebelum ini", sub: "pengalaman di suatu ketika pada masa lalu",
    body: `
      <p class="lede">过 menyatakan bahawa perkara itu telah berlaku sekurang-kurangnya sekali, pada suatu masa sebelum sekarang. Bila tidak penting; yang penting ialah ia berlaku. Rajah meletakkan titik (merah) di mana-mana pada bentangan masa lalu (biru).</p>
${aspectRows(A.guo)}
<ul>
<li>${zh('我去过北京')}: Saya pernah ke Beijing (saya tahu tempat itu). ${zh('我去了北京')}: Saya pergi ke Beijing (dalam satu lawatan yang anda ceritakan).</li>
<li>Bentuk nafinya ialah ${zh('没（有）……过')}: ${zh('我没吃过臭豆腐', "wo3 mei2 chi1guo5 chou4dou4fu5")}, saya tidak pernah makan tauhu busuk.</li>
<li>Soalannya: ${zh('你去过中国吗？')} atau ${zh('你去过中国没有？')}</li>
</ul>
<p>过 ialah partikel bagi soalan perbandingan dan pengalaman dalam Soal Jawab Projek: ${zh('你吃过……吗？')} (Pernahkah anda makan…?) mahukan jawapan dengan 过: ${zh('我吃过一次，可是……')}</p>`,
    cam: strip(0), lit: 'guo', look: {}, scene: 'aspect',
    fig: "Sekali, pada suatu masa sebelum sekarang",
  },
  {
    kicker: '5.9 · aspect 着', title: "着: sedang berlangsung", sub: "keadaan yang kekal, sekitar sekarang",
    body: `
      <p class="lede">着 menyatakan bahawa sesuatu keadaan sedang berlangsung: pintu terbuka, dia memakai qipao. Rajah melukisnya sebagai satu rentang (merah) di atas masa kini. Taiwan menulisnya ${zh('著')}, sebab itulah teks tradisional dalam buku ini menunjukkan ${zh('着')} sebagai 著.</p>
${aspectRows(A.zhe)}
<ul>
<li>着 menerangkan bagaimana keadaan sesuatu, selalunya dalam sesuatu adegan: ${zh('墙上挂着一幅画')} (sebuah lukisan tergantung di dinding).</li>
<li>Ia juga menetapkan cara bagi tindakan kedua: ${zh('他笑着说')} (katanya sambil tersenyum), ${zh('走着去')} (berjalan kaki).</li>
<li>着 ialah keadaan; 在 ialah tindakan yang sedang berlangsung. ${zh('她在穿衣服')}: dia sedang memakai bajunya. ${zh('她穿着旗袍')}: dia memakai qipao.</li>
</ul>
<p>Dalam sebuah cerita, 着 melukis latar belakang manakala 了 menggerakkan peristiwa: ${zh('外面下着雨，他打开了门。')} Di luar hujan turun; dia membuka pintu.</p>`,
    cam: strip(6), lit: 'zhe', look: {}, scene: 'aspect',
    fig: "Satu keadaan, sedang berlangsung sekitar sekarang",
  },
  {
    kicker: '5.10 · comparing', title: "Membuat perbandingan", sub: "比, 没有……那么, 跟……一样",
    body: `
      <p class="lede">Compare cultural products, practices and perspectives among distinct communities. The Q&A always invites a comparison, so the grammar for it has to be ready.</p>
      <p>The figure compares two students’ hours of sleep (hypothetical), the thing compared red, the other blue:</p>
      <table class="data">${M.COMPARE.map(c => row(zh(c.zh), c.en, c.form)).join('')}</table>
      <ul>
        <li>${zh('比')} takes the adjective bare, never with ${zh('很')}: ${zh('北京比上海冷')}, not ${zh('北京比上海很冷')}. To say how much, put it after: ${zh('冷得多')} (much colder), ${zh('冷一点儿')} (a little colder).</li>
        <li>The negative of 比 is usually ${zh('没有……（那么）')}: ${zh('我们社区没有那里那么热闹')}.</li>
        <li>Sameness: ${zh('跟……一样')}; difference: ${zh('跟……不一样')}, ${zh('跟……不同')}.</li>
      </ul>
      <p>A comparison earns the cultural-understanding point when it goes past the facts to why: ${zh('在我们社区，大家更重视……；在那里，人们更重视……')}</p>`,
    cam: { target: [ST.compare, 2, 0], az: 0, el: 18, dist: 22 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "Satu dibandingkan dengan yang lain",
  },
  {
    kicker: '5.11 · the complement of degree', title: "Betapa baik, betapa cepat", sub: "kata kerja + 得 + satu huraian",
    body: `
      <p class="lede">Untuk menyatakan betapa baik atau betapa cepat seseorang melakukan sesuatu, bahasa Cina meletakkan huraian selepas kata kerja, dihubungkan oleh ${zh('得', 'de5')} (merah); huraian itu (biru) ialah pelengkapnya.</p>
<table class="data">${M.DE.map(d => row(zh(d.w.join('')), pinyin(d.py), d.en)).join('')}</table>
<ul>
<li>Dengan objek, sebut kata kerja dua kali atau alihkan objek ke hadapan: ${zh('他说中文说得很流利')}, atau ${zh('他中文说得很流利')}.</li>
<li>Bentuk nafi diletakkan selepas 得: ${zh('我跑得不快')}, bukan ${zh('我不跑得快')}.</li>
<li>Itulah cara memuji, dan cara menghuraikan sesuatu persembahan: ${zh('她唱得非常好')}; ${zh('你中文说得真好！')}</li>
</ul>
<p>Tiga partikel berbunyi sama tetapi ditulis berbeza: ${zh('的')} sebelum kata nama (${zh('我的书')}), ${zh('地')} sebelum kata kerja (${zh('慢慢地走')}), ${zh('得')} selepas kata kerja (${zh('走得慢')}). Baris kawalan bahasa dalam tugas menulis menilai perbezaan penulisan itu (ortografi).</p>`,
    cam: { target: [ST.de, 0.6, 0.4], az: 0, el: 42, dist: 26 }, lit: 'de', look: {}, scene: 'de',
    fig: "Kata kerja, 得, dan bagaimana",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "Soal Jawab Projek, dijawab dengan baik", sub: "sembilan mata, empat jawapan, empat puluh saat setiap satu",
    body: `
      <p class="lede">Soal Jawab dinilai pada empat baris: ${M.QA.rows.map(([r, p]) => `${r.toLowerCase()} (${p})`).join(', ')}, jumlah ${M.QA.points} mata.</p>
<p>Satu set latihan, selepas pembentangan tentang makanan dan kesihatan di sebuah bandar China:</p>
${say(M.QA.intro, "Dengar: pengenalan", 'prompt')}
<ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Soalan ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
<p>Jawapan markah penuh untuk soalan 3, perbandingan:</p>
${say(M.QA.model, "Dengar: jawapan contoh", 'prompt')}
${both([M.QA.model[0][1]])}
<p>Ia menjawab dalam perkataan pertamanya (${zh('跟我们社区比')}), memberikan contoh daripada penyelidikan (${zh('夏天喝绿豆汤')}), membandingkan dengan ${zh('更')} dan ${zh('很少')}, dan berakhir dengan satu perspektif (${zh('把健康看成是日常生活的一部分')}).</p>
<p>Amaran CED untuk tugas ini: jawab setiap soalan sepenuhnya; jangan bergantung pada frasa lazim (‘Soalan yang bagus’, ‘Biar saya fikir sebentar’) dalam setiap giliran; kekalkan daftar yang anda mulakan; dan betulkan diri anda apabila tersilap, kerana pelajar ‘tidak dihukum kerana berbuat demikian dalam peperiksaan.’ Gunakan penuh 40 saat itu.</p>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Soalan merentasi jurang",
  },
  {
    kicker: "Peperiksaan · pertuturan", title: "Bahagian pertuturan", sub: "bersedia, membentang, menjawab",
    body: `
      <p class="lede">Bahagian A Seksyen I dituturkan dan dirakam, kira-kira lima belas minit kesemuanya. Rajah menjalankan jamnya: ${M.SPEAK.prep} minit untuk bersedia (biru), ${M.SPEAK.talk} untuk membentang, kemudian empat jawapan sebanyak ${M.SPEAK.answer * 60} saat (merah).</p>
<table class="data">
<tr><th>soalan</th><th>bahagian</th><th>mata</th><th>masa</th></tr>
<tr><td>S1 Pembentangan Projek</td><td>${M.SPEAK.share[0]}%</td><td>${M.SPEAK.points[0]}</td><td>${M.SPEAK.prep} min untuk bersedia, ${M.SPEAK.talk} untuk membentang, dengan Rujukan Projek Peribadi anda</td></tr>
<tr><td>S2 Soal Jawab Projek</td><td>${M.SPEAK.share[1]}%</td><td>${M.SPEAK.points[1]}</td><td>4 soalan, setiap satu didengar dua kali, ${M.SPEAK.answer * 60} s setiap jawapan</td></tr>
</table>
<p>Kedua-duanya bersama bernilai lebih daripada satu pertiga peperiksaan. Cara menggunakan masa dengan baik:</p>
<ul>
<li>Dalam 3 minit persediaan, nomborkan tiga faktor anda pada rujukan anda dan pilih satu contoh perspektif bagi setiap satu.</li>
<li>Dalam pembentangan, sebut struktur itu dengan lantang: ${zh('首先……其次……最后……总的来说……')}</li>
<li>Dalam Soal Jawab, ayat pertama menjawab; selebihnya memberikan sebab dan contoh. Berdiam diri lebih merugikan daripada kesilapan kecil.</li>
</ul>`,
    cam: { target: [ST.speak, 0.6, 0], az: 0, el: 40, dist: 36 }, lit: 'clock', look: {}, scene: 'speak',
    fig: "Bersedia, membentang, menjawab",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  years: { text: "Dua puluh tahun kehidupan harian pada satu jalur, beberapa penanda dinaikkan daripadanya.", facts: () => [['from', `${M.YEARS.from}`], ['to', `${M.YEARS.to}`]] },
  ...Object.fromEntries(M.EVENTS.map((e, i) => [`e${i}`, { text: `${e.zh}: ${e.en}.`, facts: () => [['year', `${Math.floor(e.y)}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}: ${p.zh} (${pinyin(p.py)}).`, facts: () => [['here', p.eg]] }])),
  story: { text: "Sebuah cerita pendek yang ditulis untuk Atlas. Petunjuknya biru; ayat terakhir, merah, menjawabnya tanpa menyatakan sebabnya.", facts: () => [['clues', `sentences ${M.STORY.clue.map(i => i + 1).join(', ')}`], ['implied', M.STORY.meaning]] },
  mail: { text: "E-mel yang ditulis untuk Atlas: penolakan yang sopan. Peralihannya merah; pelembutan di sekelilingnya biru.", facts: () => [["jawapannya", `sentence ${M.MAIL.turn + 1}`]] },
  chart: { text: `Tinjauan terhadap ${M.SURVEY.n} pelajar (hipotesis): apa yang paling kerap mereka lakukan selepas sekolah.`, facts: () => M.SURVEY.rows.map(([z, en, v]) => [en, `${v}%`]) },
  key: { text: "Baris yang menjadi tumpuan laporan dan pakar: sukan.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "Sumber audio: seorang wartawan dan seorang pelajar, ditulis untuk Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  cook: { text: "Pelajaran memasak yang dirakam (ditulis untuk Atlas): panduan arahan.", facts: () => [['eggs', `${M.GUIDE.eggs}`]] },
  steps: { text: "Langkah yang diberikan guru, disusun mengikut urutan.", facts: s => { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['step', k < 0 ? "belum ada" : `${k + 1}: ${M.GUIDE.steps[k][1]}`]]; } },
  square: { text: "Tarian persegi: kumpulan menari mengikut muzik di dataran awam pada waktu petang.", facts: () => [['dancers', `${M.DANCE.rows * M.DANCE.cols}`]] },
  music: { text: "Pembesar suara: muzik ialah masalah yang menjadi tumpuan pembentangan.", facts: () => [['response', "waktu dan kelantangan yang ditetapkan; menari dengan fon kepala"]] },
  neighbors: { text: "Jiran yang mahukan ketenangan pada waktu petang: sisi lain pembentangan itu.", facts: () => [['complaint', "muziknya terlalu kuat"]] },
  ...Object.fromEntries(M.ASPECT.map(a => [a.key, { text: `${a.p} (${pinyin(a.py)}): ${a.name}.`, facts: () => a.eg.map((e, i) => [e, a.en[i]]) }])),
  compare: { text: "Dua bar dibandingkan. Bentuknya: 比 untuk lebih, 没有……那么 untuk kurang, 跟……一样 untuk sama.", facts: s => { const c = M.COMPARE[M.turn(s, 'compare', M.COMPARE.length).k]; return [['now', c.zh], ['form', c.form]]; } },
  de: { text: "Kata kerja + 得 + satu huraian: betapa baik, betapa cepat, betapa banyak.", facts: s => { const d = M.DE[M.turn(s, 'de', M.DE.length).k]; return [['now', d.w.join('')], ['meaning', d.en]]; } },
  people: { text: "Penemu bual (rakaman) dan anda. Setiap soalan didengar dua kali; anda menjawab dalam 40 saat.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "Empat soalan, tidak pernah dilihat lebih awal. Satu meminta perbandingan.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  clock: { text: "Bahagian pertuturan pada jam dalam minit.", facts: () => [['prepare', `${M.SPEAK.prep} min`], ['present', `${M.SPEAK.talk} min`], ['answers', `4 × ${M.SPEAK.answer * 60} s`]] },
};
