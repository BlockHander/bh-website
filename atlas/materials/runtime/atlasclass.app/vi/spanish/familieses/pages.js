// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Nghe") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "Chương 1", title: "Gia đình và cộng đồng", sub: "thế giới nói tiếng Tây Ban Nha, và môn học vận hành thế nào",
    body: `
      <p class="lede">AP Tiếng Tây Ban Nha là một môn học về giao tiếp: hiểu tiếng Tây Ban Nha bạn đọc và nghe, và làm cho người khác hiểu mình, về những cuộc sống thật ở những nơi có thật.</p>
      <p>Tiếng Tây Ban Nha là ngôn ngữ chính thức ở ${M.COUNTRIES} quốc gia và ở Puerto Rico. Hình thắp sáng chúng theo từng vùng: ${M.REGIONS.map(r => es(r.es)).join(', ')}. Môn học yêu cầu bạn biết những nơi này như những cộng đồng, không phải một danh sách: người ta làm ra gì, làm gì, và vì sao.</p>
      <p>College Board xây dựng môn học trên ba <b>phương thức giao tiếp</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>Sáu chủ đề là các chủ đề, không phải các chương ngữ pháp: ${M.UNITS.join(', ')}. Ngữ pháp được dạy ở nơi nó phục vụ một nhiệm vụ, và CED nói thẳng rằng môn học “cố gắng không nhấn mạnh quá mức độ chính xác ngữ pháp mà bỏ qua giao tiếp.” Mỗi chương ở đây lấy một chủ đề, các mục tiêu học tập của nó, các bài đọc và bài nghe của các dạng bài, và phần ngữ pháp mà các nhiệm vụ ấy cần.</p>
      <p>Chủ đề 1 hỏi: ${es("¿Qué constituye una familia en las sociedades hispanohablantes?")} (Điều gì làm nên một gia đình trong các xã hội nói tiếng Tây Ban Nha?) và các gia đình và cộng đồng trải nghiệm thế giới ngày nay ra sao.</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'r0', look: {}, scene: 'map',
    fig: "Nơi tiếng Tây Ban Nha được nói",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "Sản phẩm, thực hành, quan điểm", sub: "con người làm ra gì, làm gì, và vì sao",
    body: `
      <p class="lede">Mọi câu hỏi văn hóa trong bài thi quy về ba từ mà CED định nghĩa chính xác.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${es(p.es + 's')}): ${p.def}.</li>`).join('')}</ul>
      <p>Hình dựng một ví dụ. <b>Sản phẩm</b> là bữa ăn Chủ nhật dài và các món ăn của nó (màu xanh). <b>Thực hành</b> là ${es("la sobremesa")}: cả nhà ở lại bàn ăn trò chuyện rất lâu sau khi đĩa đã hết. Bên dưới cả hai là <b>quan điểm</b> (màu đỏ): ${M.PPP[2].eg}.</p>
      <p>Quan điểm được vẽ như nền mà hai thứ kia đứng trên, vì đó là cách các hướng dẫn chấm điểm dùng nó. Ở phần Thuyết trình dự án, điểm cao nhất về hiểu biết văn hóa cần các ví dụ “giải thích các sản phẩm hoặc thực hành văn hóa cụ thể” liên quan đến quan điểm như thế nào. Mô tả món paella được ít điểm; giải thích rằng bữa ăn kéo dài bốn giờ vì thời gian bên nhau được coi trọng mới được điểm.</p>
      <p>Hãy tự kiểm tra với bất kỳ ví dụ nào: gọi tên vật (sản phẩm), thói quen (thực hành), và niềm tin giải thích chúng (quan điểm). Nếu bạn chỉ gọi được tên hai thứ đầu, bạn mới mô tả chứ chưa giải thích.</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Một thực hành đứng trên một quan điểm",
  },
  {
    kicker: '1.2 · the main idea', title: "Đọc để tìm ý chính", sub: "một bài báo: nói về điều gì, và vì sao được viết?",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas (the family is hypothetical):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (who lives where); sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${es(M.ARTICLE.lines[M.ARTICLE.main])} (For them, living together is not a sacrifice but a way of looking after one another.) Everything after it shows that care in action.</p>
      <p>Three habits for main-idea questions (${es("¿Cuál es la idea principal del artículo?")}, ${es("¿Cuál es el propósito del artículo?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the quotation at the end (${es("«Aquí nadie está solo»")}) restates the main idea in a speaker’s words.</li>
        <li>A choice that is true of one sentence is a detail, not the main idea.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${es('informar')} (inform), ${es('persuadir')}, ${es('criticar')}, ${es('promover')} (promote), ${es('comparar')}, ${es('describir')}.</li>
      </ul>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "Câu mà bài báo nói về",
  },
  {
    kicker: '1.3 · supporting details', title: "Chi tiết hỗ trợ", sub: "tìm sự kiện mà câu hỏi cần",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${es("Según el artículo, …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${es("¿Quién ayuda a los niños con la tarea?")} The article says ${es("los deberes")}; the question says ${es("la tarea")}. Both mean homework (the first is usual in Spain, the second across Latin America). The answer is the grandmother.</li>
        <li>${es("¿Cómo pagan los gastos de la casa?")} ${es("Se dividen entre las dos parejas")}: the two couples share them.</li>
        <li>${es("¿Cuánto dura a veces la comida del domingo?")} It starts at two and the ${es('sobremesa')} can run until six: up to four hours.</li>
      </ul>
      <p>Expect the paraphrase. The exam rewards recognizing the same fact in different words, so a choice that repeats the article’s exact words is often a trap aimed at a different detail.</p>
      <p>Words worth knowing from this article: ${es("el piso")} (apartment, Spain), ${es("el barrio")} (neighborhood), ${es("encargarse de")} (to be in charge of), ${es("la compra")} (the grocery shopping), ${es("los gastos")} (expenses).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "Các chi tiết cho thấy nó",
  },
  {
    kicker: '1.4 · promotional material', title: "Tài liệu quảng bá", sub: "một tờ rơi: dành cho ai, và muốn điều gì",
    body: `
      <p class="lede">Tài liệu quảng bá là một trong bốn dạng bài đọc: một quảng cáo, một tờ rơi, một tờ giới thiệu, một trang web bán hàng hoặc mời gọi.</p>
      <p>Tờ rơi này được viết cho Atlas (trung tâm cộng đồng là giả định):</p>
      ${passage(M.FLYER.lines)}
      <p>Mục đích của nó (màu đỏ) ở dòng ${M.FLYER.purpose + 1}: ${es(M.FLYER.lines[M.FLYER.purpose])} Nó mời ông bà và cháu cùng nấu các món ăn gia truyền. Câu mệnh lệnh ${es("¡Que te enseñe la receta!")} (Hãy để bà dạy con công thức nhé!) nói thẳng với đứa cháu.</p>
      <p>Các văn bản quảng bá nhồi chi tiết vào những dòng ngắn, và câu hỏi đi theo sau: khi nào (${es("los sábados de 10:00 a 12:00")}), bao nhiêu tiền (${es('gratis')}), đăng ký thế nào (${es("en la recepción o por teléfono")}), và còn bao nhiêu chỗ (${M.FLYER.pairs} cặp). Hãy đọc kỹ dòng chữ nhỏ: ${es("plazas limitadas")} (số chỗ có hạn) là kiểu dòng mà câu hỏi yêu cầu bạn suy ra (hãy đăng ký sớm).</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "Điều tờ rơi muốn",
  },
  {
    kicker: '1.5 · audio and chart', title: "Âm thanh và biểu đồ", sub: "một bản tin radio với một cuộc khảo sát bên cạnh",
    body: `
      <p class="lede">Âm thanh và Biểu đồ là một dạng bài nghe: bạn đọc một biểu đồ, rồi nghe một nguồn âm thanh về cùng chủ đề, và các câu hỏi hỏi về từng thứ và về cả hai cùng lúc.</p>
      <p>Biểu đồ (một khảo sát giả định ${M.SURVEY.n} gia đình ở Puebla, Mexico):</p>
      <table class="data"><tr><th lang="es">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>Giờ là bản tin, với một phóng viên và một cư dân (viết cho Atlas; giọng người Mexico):</p>
      ${say(M.REPORT, "Nghe bản tin", 'report', M.REPORT_LANG)}
      <p>Hãy để ý phần âm thanh làm gì với biểu đồ. Nó biến ${M.SURVEY.rows[0][1]}% thành lời (${es("casi dos de cada tres")}, gần hai trên ba) và chỉ ra cột thấp (màu đỏ trong hình): ${es("menos de una familia de cada cuatro")} tham gia các hoạt động của khu phố (${M.SURVEY.rows[M.CHART_KEY][1]}%). Rồi cư dân đưa ra lý do mà biểu đồ không thể: ${es("entre semana trabajamos mucho")}.</p>
      <p>Các câu hỏi kết hợp nhiều nguồn (${es("Según la tabla y el audio, …")}) thưởng đúng điều này: con số từ biểu đồ, lời giải thích từ giọng nói.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Cột mà bản tin nói đến",
  },
  {
    kicker: '1.6 · agreement', title: "Sự hòa hợp", sub: "giống và số, từ danh từ lan ra ngoài",
    body: `
      <p class="lede">In Spanish the noun decides, and the words around it agree. Use a variety of grammatical structures, and agreement is the one every sentence needs.</p>
      <p>The figure’s tiles each carry two studs, one for <b>gender</b> and one for <b>number</b>; a red stud is feminine or plural. Watch the noun (blue) change first, then the article, the adjective and the verb follow it, their endings in red:</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="es">${f.words.join(' ')}</td><td>${f.g === 'f' ? 'feminine' : 'masculine'}, ${f.n === 'p' ? 'plural' : 'singular'}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Articles</b>: ${es("el, la, los, las")}; ${es("un, una, unos, unas")}.</li>
        <li><b>Adjectives</b> in ${es('-o')} have four forms; adjectives in ${es('-e')} or a consonant have two (${es("el tío amable, la tía amable; los tíos amables")}).</li>
        <li><b>Verbs</b> agree in number (and person) with the subject, not in gender: ${es('cocina')}, ${es('cocinan')}.</li>
        <li>A mixed group takes the masculine plural: ${es("los abuelos")} can mean grandfather and grandmother.</li>
      </ul>
      <p>Agreement errors rarely stop a reader understanding you, but the rubric’s language-control row reads them as a sign of control or its absence. Check every noun phrase once before you finish writing.</p>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "Danh từ đổi; các từ của nó đổi theo",
  },
  {
    kicker: '1.7 · ser and estar', title: "Ser và estar", sub: "hai động từ cho to be",
    body: `
      <p class="lede">Tiếng Tây Ban Nha tách <i>to be</i> của tiếng Anh làm hai. ${es("Ser")} nói một vật là gì; ${es('estar')} nói nó ở đâu hoặc nó đang ra sao lúc này.</p>
      <p>Bảng chia cả hai ở thì hiện tại, mỗi lần một ngôi:</p>
      <table class="data"><tr><th></th><th lang="es">ser</th><th lang="es">estar</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="es">${p}</td><td lang="es">${M.SER[i]}</td><td lang="es">${M.ESTAR[i]}</td></tr>`).join('')}</table>
      <p>Các cặp dưới đây khác nhau một động từ, và nghĩa đổi theo nó:</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="es">${u.es}</td><td>${u.en}</td></tr>`).join('')}</table>
      <p>Cái bẫy là sự kiện. Vị trí dùng ${es('estar')} (${es("Mi abuela está en Oaxaca")}), nhưng nơi một sự kiện diễn ra dùng ${es('ser')}: ${es("La fiesta es en casa de mis tíos")}. Và một số tính từ đổi nghĩa: ${es("es aburrido")} (anh ấy nhàm chán), ${es("está aburrido")} (anh ấy đang chán); ${es("es listo")} (thông minh), ${es("está listo")} (sẵn sàng).</p>
      <p>${es("Vosotros")} (${es("sois, estáis")}) là số nhiều thân mật dùng ở Tây Ban Nha; châu Mỹ Latin dùng ${es('ustedes')} cho mọi nhóm. Bạn sẽ nghe cả hai trong bài thi.</p>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: "Ser và estar, từng ngôi một",
  },
  {
    kicker: '1.8 · family vocabulary', title: "Gọi tên một gia đình", sub: "họ hàng, và những mối ràng buộc ngoài huyết thống",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs.</p>
      <p>The figure walks a red line from ${es('yo')} (blue) to each relative in turn: ${M.WALK.map(k => es(M.TREE.find(t => t.key === k).es)).join(', ')}.</p>
      <table class="data">${M.TREE.filter(t => t.key !== 'yo').map(t => `<tr><td lang="es">${t.es}</td><td>${t.en}</td></tr>`).join('')}${M.MORE.map(([a, b]) => `<tr><td lang="es">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>Two notes for using them:</p>
      <ul>
        <li>The masculine plural names the mixed group: ${es("mis padres")} (my parents), ${es("mis tíos")} (my aunts and uncles), ${es("mis hermanos")} (my brothers and sisters).</li>
        <li>${es("El padrino")} and ${es("la madrina")} are chosen at a baptism or another milestone, and in many communities the bond is lifelong: the parents and godparents call each other ${es('compadres')}. It is a practice that shows a perspective: family is made by commitment as well as by birth.</li>
      </ul>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 34 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "Từ “yo” đến từng người thân",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "Nói điều bạn thích và nghĩ", sub: "gustar, và những động từ giống nó",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first verb for it works backward from English.</p>
      <p>${es("Me gusta la fiesta")} means <i>I like the party</i>, but word for word it says <i>the party pleases me</i>. The party is the subject, so the verb agrees with it, not with you. In the figure the thing liked (blue) becomes plural, and the verb (red) follows: ${M.GUSTAR.map(g => `${es(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>Who likes it goes in the pronoun: ${es("me, te, le, nos, os, les")}. ${es("A mis abuelos les encanta bailar")}: my grandparents love to dance.</li>
        <li>An infinitive counts as singular: ${es("Nos gusta cocinar y comer juntos")}.</li>
        <li>${es("Encantar")} (to love a thing), ${es('interesar')}, ${es('importar')}, ${es('molestar')} (to bother) and ${es('preocupar')} work the same way.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(es).join(', ')}. On the speaking tasks, an opinion with a reason (${es('porque…')}) and an example is worth far more than the opinion alone.</p>
      ${one("A mis abuelos les encanta bailar, pero a mí me gustan más las fiestas tranquilas.", "Nghe: một ý kiến có sự đối lập")}`,
    cam: { target: [ST.gustar, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'gsentence', look: {}, scene: 'gustar',
    fig: "Động từ theo sau thứ được thích",
  },
  {
    kicker: '1.10 · circumlocution', title: "Khi bạn không có từ", sub: "diễn đạt vòng và diễn đạt lại",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the Spanish for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${es(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="es">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. The presentation’s language-control row describes the strongest responses as ones that improve comprehensibility when they hit a gap, and the weakest as ones that rely on English. A Spanish description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${es("O sea, …")}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "Một lời mô tả ở chỗ của từ",
  },
  {
    kicker: '1.11 · pronunciation', title: "Phát âm và trọng âm", sub: "năm nguyên âm và các quy tắc về dấu",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. Two habits do most of the work: pure vowels and the right stressed syllable.</p>
      <p>Spanish has five vowel sounds, ${M.VOWELS.map(es).join(', ')}, each short and steady, never gliding as English vowels do. And it writes its stress rules into its spelling:</p>
      <ul>
        <li>A word ending in a vowel, <i>n</i> or <i>s</i> is stressed on the next-to-last syllable.</li>
        <li>A word ending in any other consonant is stressed on the last syllable.</li>
        <li>Any word that breaks these rules carries a written accent on the stressed vowel.</li>
      </ul>
      <p>The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="es">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "Nghe")}</td></tr>`).join('')}</table>
      <p>Accents also tell words apart: ${es('papa')} (potato) and ${es('papá')} (dad), ${es('el')} (the) and ${es('él')} (he), ${es('si')} (if) and ${es('sí')} (yes). On the essay, missing accents are spelling errors; in speech, the wrong stress can make a word hard to recognize.</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 34 }, lit: 'w2', look: {}, scene: 'stress',
    fig: "Âm tiết mang trọng âm, từng từ một",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "Hỏi đáp về dự án", sub: "bốn câu hỏi, mỗi câu nghe hai lần, mỗi câu 40 giây",
    body: `
      <p class="lede">The exam’s interpersonal task: after your Project Presentation, a recorded interlocutor asks you four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>Here is a practice set, on a presentation about family celebrations:</p>
      ${say(M.QA.intro, "Nghe: phần giới thiệu", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Câu hỏi ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer the question asked in your first sentence, then support it: a reason and an example from your research.</li>
        <li>Plan for the comparison. Question 3 asks for one outright: ${es("En mi comunidad, en cambio, …")} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${es("… perdón, quise decir …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Các câu hỏi vượt qua khoảng cách",
  },
  {
    kicker: "Bài thi · trắc nghiệm", title: "Phần trắc nghiệm vận hành thế nào", sub: "mười một bộ, mỗi bộ năm câu",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in Spanish.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that asks you to go beyond the source: ${es("¿Qué pregunta sería apropiada para…?")} (what would be a good question to ask the author) or which book or title would suit a report on the same topic.</p>
      <p>Habits that pay:</p>
      <ul>
        <li>Read the introduction line of each source: it names the topic, the kind of source and where it is from.</li>
        <li>Preview the questions before the audio plays, so you listen for something.</li>
        <li>Answers follow the order of the source; the last question is usually about the whole.</li>
      </ul>`,
    cam: { target: [ST.sets, 1.6, 0.6], az: -10, el: 24, dist: 26 }, lit: 'five', look: {}, scene: 'sets',
    fig: "Một nguồn, năm câu hỏi",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Thế giới Đại Tây Dương: châu Âu, châu Phi và châu Mỹ. Tiếng Tây Ban Nha đến châu Mỹ cùng Tây Ban Nha từ năm 1492 và nay được nói từ sông Río Grande đến Tierra del Fuego.", facts: () => [["chính thức ở", `${M.COUNTRIES} quốc gia và Puerto Rico`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.es}).`, facts: () => [['places', r.has.join(', ').replace('Dominican Rep.', 'Dominican Republic').replace('Eq. Guinea', 'Equatorial Guinea')]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.es}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  article: { text: "Một bài báo viết riêng cho Atlas. Ý chính là câu 2, không phải câu 1; phần còn lại là các chi tiết cho thấy nó.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "ý chính và các chi tiết của nó" : p.main > 0.5 && p.back < 0.5 ? "ý chính" : "chưa có gì"]]; } },
  flyer: { text: "Một tờ rơi viết riêng cho Atlas: tài liệu quảng bá. Dòng mục đích của nó mời gọi; các dòng nhỏ mang những chi tiết mà câu hỏi cần.", facts: () => [['places', `${M.FLYER.pairs} pairs`], ['cost', "gratis (miễn phí)"]] },
  chart: { text: `Một cuộc khảo sát ${M.SURVEY.n} gia đình (giả định): họ làm gì vào Chủ nhật. Được chọn nhiều hơn một đáp án, nên các thanh cộng lại hơn 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "Hàng mà bản tin chỉ ra: các hoạt động của khu phố, mà chưa đến một trên bốn gia đình tham gia.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "Nguồn âm thanh: một phóng viên và một cư dân, viết cho Atlas, đọc bằng giọng Mexico.", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "Một câu dưới dạng các thẻ. Danh từ (màu xanh) quyết định giống và số; mạo từ và tính từ hòa hợp cả hai, động từ hòa hợp về số. Các chốt: giống, rồi số; màu đỏ là giống cái hoặc số nhiều.", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: "Ser và estar ở thì hiện tại. Ser: nhận dạng, nguồn gốc, đặc điểm, thời gian, nơi một sự kiện diễn ra. Estar: vị trí, tình trạng, kết quả.", facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.SER[k]} · ${M.ESTAR[k]}`]]; } },
  family: { text: "Một gia đình ba thế hệ: ông bà ở phía sau, rồi các con của họ, rồi các cháu.", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "Quan hệ từ “yo” đến một người thân, gọi tên như người nói sẽ gọi.", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.es, t.en]]; } },
  gsentence: { text: "Một ý kiến với gustar. Thứ được thích là chủ ngữ: động từ hòa hợp với nó (gusta, gustan), không phải với người thích.", facts: s => { const p = M.gustarU(M.U(s, 'gustar')); return [['now', M.GUSTAR[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "Diễn đạt vòng: câu tiếp tục, với một lời mô tả ở chỗ của từ cần dùng.", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `Từ mà người nói không có (“${M.GAP.missing}”). Chuyển sang tiếng Anh thì mất ý; mô tả nó thì giữ được ý.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: "Người đối thoại (ghi âm) và bạn. Mỗi câu hỏi được nghe hai lần; bạn trả lời trong 40 giây.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "Bốn câu hỏi, không bao giờ được thấy trước. Ít nhất một câu mời một sự so sánh văn hóa.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "Nguồn của một bộ: ở phần đọc là một văn bản (một bài báo, một biểu đồ, một văn bản văn học, một quảng cáo), ở phần nghe là một bản ghi âm.", facts: () => [["bộ trong bài thi", `${M.EXAM.sets}`]] },
  five: { text: "Năm câu hỏi mỗi bộ, tất cả bằng tiếng Tây Ban Nha, theo thứ tự của nguồn.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
