// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Nghe") => say([['A', M.nb(t)]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "Chương 1", title: "Gia đình và cộng đồng", sub: "thế giới nói tiếng Pháp, và khóa học hoạt động ra sao",
    body: `
      <p class="lede">AP French là một khóa học về giao tiếp: hiểu tiếng Pháp bạn đọc và nghe, và làm cho người khác hiểu mình, về những cuộc sống thật ở những nơi có thật.</p>
      <p>Tiếng Pháp là ngôn ngữ chính thức ở ${M.COUNTRIES} quốc gia, trên năm châu lục. Hình làm sáng chúng từng vùng một: ${M.REGIONS.map(r => fr(r.fr)).join(', ')}; ${M.OFF_MAP.join(', ')} quá nhỏ để vẽ. Rồi, bằng màu xanh, là những nơi tiếng Pháp là một phần của đời sống hằng ngày nhưng không phải ngôn ngữ chính thức: Maghreb (Morocco, Algeria, Tunisia), Mali, Burkina Faso và Niger (đã công nhận các ngôn ngữ quốc gia là chính thức từ năm 2023 đến 2025 và giữ tiếng Pháp làm ngôn ngữ làm việc), và Louisiana. Tổ chức Quốc tế các nước Pháp ngữ (Organisation internationale de la Francophonie) thống kê được ${M.SPEAKERS} triệu người nói tiếng Pháp vào năm 2022.</p>
      <p>College Board xây dựng khóa học trên ba <b>phương thức giao tiếp</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>Sáu đơn vị là các chủ đề, không phải các chương ngữ pháp: ${M.UNITS.join(', ')}. Ngữ pháp được dạy ở nơi nó phục vụ một nhiệm vụ. Mỗi chương ở đây lấy một chủ đề, các mục tiêu học tập của nó, các bài đọc và âm thanh của các dạng bài, và phần ngữ pháp những bài ấy cần.</p>
      <p>Đơn vị 1 hỏi: ${fr("Quels sont quelques aspects importants des valeurs familiales et de la vie de famille dans les sociétés francophones ?")} (Những khía cạnh quan trọng của giá trị gia đình và đời sống gia đình trong các xã hội nói tiếng Pháp là gì?) và ${fr("Comment les familles et les communautés vivent-elles le monde d’aujourd’hui ?")}</p>`,
    cam: { target: [ST.map + 2.8, 0, -1], az: 0, el: 64, dist: 90 }, lit: 'r0', look: {}, scene: 'map',
    fig: "Nơi tiếng Pháp được nói",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "Sản phẩm, thực hành, quan điểm", sub: "con người làm ra gì, làm gì, và vì sao",
    body: `
      <p class="lede">Mọi câu hỏi về văn hóa trong kỳ thi đều quy về ba từ mà CED định nghĩa chính xác.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${fr(p.fr + 's')}): ${p.def}.</li>`).join('')}</ul>
      <p>Hình dựng một ví dụ từ Senegal: lễ đặt tên cho đứa trẻ sơ sinh, ${fr("le baptême")}, gọi là ${fr('ngénte')} trong tiếng Wolof. <b>Sản phẩm</b> (màu xanh) là ${M.PPP[0].eg}. <b>Thực hành</b>: ${M.PPP[1].eg}; đứa trẻ trùng tên là ${fr('homonyme')} của người đó. Dưới cả hai là <b>quan điểm</b> (màu đỏ): ${M.PPP[2].eg}.</p>
      <p>Quan điểm được vẽ như mặt đất mà hai điều kia đứng trên, vì đó là cách hướng dẫn chấm điểm dùng nó. Ở phần Trình bày dự án, muốn đạt điểm cao về hiểu biết văn hóa cần những ví dụ cho thấy mối quan hệ giữa các quan điểm văn hóa với các sản phẩm hoặc thực hành. Tả món cháo thì được ít điểm; giải thích rằng em bé được đặt tên trước mặt hàng xóm vì một đứa trẻ thuộc về cộng đồng thì được điểm.</p>
      <p>Tự kiểm tra với bất kỳ ví dụ nào: gọi tên vật (sản phẩm), thói quen (thực hành) và niềm tin giải thích chúng (quan điểm). Nếu bạn chỉ gọi được hai điều đầu, bạn mới mô tả, chưa giải thích.</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Một thực hành đứng trên một quan điểm",
  },
  {
    kicker: '1.2 · the main idea', title: "Đọc để tìm ý chính", sub: "một bài báo: nói về điều gì, và vì sao được viết?",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas (the family is hypothetical):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (who lives where); sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${fr(M.ARTICLE.lines[M.ARTICLE.main])} (For them, living together is not a burden but a way of looking after one another.) Everything after it shows that care in action.</p>
      <p>Three habits for main-idea questions (${fr("Quelle est l’idée principale de l’article ?")}, ${fr("Quel est le but de l’article ?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the quotation at the end (${fr("« Ici, personne n’est seul »")}) restates the main idea in a speaker’s words.</li>
        <li>A choice that is true of one sentence is a detail, not the main idea.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${fr('informer')}, ${fr('persuader')}, ${fr('critiquer')}, ${fr('promouvoir')} (promote), ${fr('comparer')}, ${fr('décrire')}.</li>
      </ul>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "Câu mà bài báo nói về",
  },
  {
    kicker: '1.3 · supporting details', title: "Chi tiết hỗ trợ", sub: "tìm sự kiện mà câu hỏi cần",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${fr("Selon l’article, …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${fr("Qui aide les enfants à faire leurs devoirs ?")} The article says ${fr("va chercher les enfants à l’école et les aide")}; a choice might say ${fr("s’occupe des enfants après l’école")}. Both point to the grandmother.</li>
        <li>${fr("Comment paient-ils les dépenses de la maison ?")} ${fr("Elles sont partagées entre les deux couples")}: the two couples split them.</li>
        <li>${fr("Quand commence le déjeuner du dimanche ?")} ${fr("À quatorze heures")}: at 2 p.m. French schedules use the 24-hour clock, so ${fr("dix-neuf heures")} is 7 p.m.</li>
      </ul>
      <p>Expect the paraphrase. The exam rewards recognizing the same fact in different words, so a choice that repeats the article’s exact words is often a trap aimed at a different detail.</p>
      <p>Words worth knowing from this article: ${fr("le quartier")} (neighborhood), ${fr("prendre soin de")} (to take care of), ${fr("faire les courses")} (to do the grocery shopping), ${fr("les commerçants")} (shopkeepers), ${fr("les dépenses")} (expenses).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "Các chi tiết cho thấy nó",
  },
  {
    kicker: '1.4 · promotional material', title: "Tài liệu quảng bá", sub: "một tờ rơi: dành cho ai, và muốn điều gì",
    body: `
      <p class="lede">Tài liệu quảng bá là một trong bốn dạng bài đọc: một quảng cáo, một tờ rơi, một cuốn sách mỏng, một trang web để bán hàng hoặc mời gọi.</p>
      <p>Tờ rơi này từ Brussels được viết riêng cho Atlas (ngôi nhà cộng đồng là giả định):</p>
      ${passage(M.FLYER.lines)}
      <p>Mục đích của nó (sáng màu đỏ) nằm ở dòng ${M.FLYER.purpose + 1}: mời ông bà và cháu cùng nấu các món ăn gia đình. Nó nói thẳng với đứa cháu bằng ${fr('tu')} (${fr("Ta grand-mère")}, ${fr("Viens")}), và ví dụ của nó là món Bỉ: ${fr("la carbonnade")}, thịt bò hầm chậm trong bia.</p>
      <p>Các văn bản quảng bá nén chi tiết vào những dòng ngắn, và các câu hỏi nhắm vào chúng: khi nào (${fr("le samedi de 10 h à 12 h")}; tiếng Pháp viết giờ là ${fr("10 h")}), bao nhiêu (${fr('gratuit')}), cách đăng ký (${fr("à l’accueil ou par téléphone")}), và bao nhiêu chỗ (${M.FLYER.pairs} cặp). Hãy đọc phần chữ nhỏ: ${fr("places limitées")} (số chỗ có hạn) là kiểu dòng mà câu hỏi yêu cầu bạn suy ra từ đó (hãy đăng ký sớm).</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "Điều tờ rơi muốn",
  },
  {
    kicker: '1.5 · audio and chart', title: "Âm thanh và biểu đồ", sub: "một bản tin radio với một cuộc khảo sát bên cạnh",
    body: `
      <p class="lede">Âm thanh và biểu đồ là một dạng bài nghe: bạn đọc một biểu đồ, rồi nghe một nguồn âm thanh về cùng chủ đề, và các câu hỏi hỏi về từng nguồn và về cả hai cùng lúc.</p>
      <p>Biểu đồ (một cuộc khảo sát giả định về ${M.SURVEY.n} gia đình ở thành phố Québec):</p>
      <table class="data"><tr><th lang="fr">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>Giờ là bản tin, với một phóng viên và một người dân (viết riêng cho Atlas; giọng Québec):</p>
      ${say(M.REPORT, "Nghe bản tin", 'report', M.REPORT_LANG)}
      <p>Hãy để ý phần âm thanh làm gì với biểu đồ. Nó biến ${M.SURVEY.rows[0][1]}% thành lời (${fr("près de deux familles sur trois")}, gần hai trên ba) và chỉ ra thanh thấp nhất (màu đỏ trong hình): ${fr("moins d’une famille sur quatre")} tham gia các hoạt động của khu phố (${M.SURVEY.rows[M.CHART_KEY][1]}%). Rồi người dân đưa ra lý do mà biểu đồ không thể: ${fr("la semaine, on travaille fort")}.</p>
      <p>Tiếng Pháp Québec hiện ra trong các từ: ${fr("le souper")} là bữa tối (ở Québec, cũng như ở Bỉ và Thụy Sĩ, ${fr("déjeuner, dîner, souper")} là bữa sáng, bữa trưa, bữa tối), ${fr("travailler fort")} là làm việc chăm chỉ, và ${fr('pis')} là dạng nói của ${fr('puis')} (rồi thì). Các câu hỏi kết hợp nhiều nguồn (${fr("Selon le tableau et l’audio, …")}) thưởng đúng điều này: con số từ biểu đồ, lời giải thích từ giọng nói.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Cột mà bản tin nói đến",
  },
  {
    kicker: '1.6 · agreement', title: "Sự hòa hợp", sub: "giống và số, từ danh từ lan ra ngoài",
    body: `
      <p class="lede">In French the noun decides, and the words around it agree. Use a variety of grammatical structures, and agreement is the one every sentence needs.</p>
      <p>The figure’s tiles each carry two studs, one for <b>gender</b> and one for <b>number</b>; a red stud is feminine or plural. Watch the noun (blue) change first, then the article, the adjective and the verb follow it, their endings in red:</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="fr">${f.words.join(' ')}</td><td>${f.g === 'f' ? 'feminine' : 'masculine'}, ${f.n === 'p' ? 'plural' : 'singular'}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Articles</b>: ${fr("le, la, l’, les")}; ${fr("un, une, des")}. ${fr("Le")} and ${fr('la')} become ${fr('l’')} before a vowel: ${fr("l’oncle, l’amie")}.</li>
        <li><b>Adjectives</b> add ${fr('-e')} for the feminine and ${fr('-s')} for the plural, with patterns: ${fr("-eux → -euse")} (${fr("généreux, généreuse")}), ${fr("-if → -ive")} (${fr("sportif, sportive")}). An adjective already in ${fr('-x')} or ${fr('-s')} keeps its form in the masculine plural.</li>
        <li>A few adjectives have a third form before a vowel sound: ${M.BEAU.map(([a, b]) => `${fr(a)} (${b})`).join(', ')}. ${fr("Nouveau")} (${fr('nouvel')}) and ${fr('vieux')} (${fr('vieil')}) work the same way.</li>
        <li><b>Verbs</b> agree in number and person with the subject: ${fr('cuisine')}, ${fr('cuisinent')}. Listen to them, though: the two sound the same. Much French agreement is written, not heard, so check it on the essay even when your ear does not catch it.</li>
        <li>A mixed group takes the masculine plural: ${fr("les grands-parents")}, ${fr("mes cousins")} for cousins of both sexes.</li>
      </ul>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "Danh từ đổi; các từ của nó đổi theo",
  },
  {
    kicker: '1.7 · être and avoir', title: "Être và avoir", sub: "là và có, và những chỗ tiếng Pháp dùng động từ còn lại",
    body: `
      <p class="lede">Hai động từ được dùng nhiều nhất trong tiếng Pháp, cả hai đều bất quy tắc, và cả hai được dùng ở những chỗ tiếng Anh không ngờ tới.</p>
      <p>Bảng chia cả hai ở thì hiện tại, từng ngôi một:</p>
      <table class="data"><tr><th></th><th lang="fr">être</th><th lang="fr">avoir</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="fr">${p}</td><td lang="fr">${M.ETRE[i]}</td><td lang="fr">${M.AVOIR[i]}</td></tr>`).join('')}</table>
      <p>Nơi tiếng Anh nói <i>to be</i> (là), tiếng Pháp thường nói <i>to have</i> (có):</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="fr">${u.fr}</td><td>${u.en}</td></tr>`).join('')}</table>
      <p>Lỗi kinh điển là tuổi: ${fr("J’ai seize ans")}, không bao giờ ${fr("je suis seize")}. Những cụm khác nên học như một khối: ${fr("avoir chaud, avoir soif, avoir peur, avoir raison, avoir tort, avoir envie de")}. Với nghề nghiệp hoặc quốc tịch đứng sau ${fr('être')}, tiếng Pháp bỏ mạo từ (${fr("Elle est avocate")}), nhưng sau ${fr('c’est')} thì giữ nó (${fr("C’est une avocate")}).</p>
      <p>${fr("On")} (người ta nói chung, hoặc, trong hội thoại, chúng ta) dùng ngôi thứ ba số ít: ${fr("on est")}, ${fr("on a")}. Khi nói, bạn sẽ nghe ${fr('on')} nhiều hơn ${fr('nous')} rất nhiều.</p>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: "Être và avoir, từng ngôi một",
  },
  {
    kicker: '1.8 · family vocabulary', title: "Gọi tên một gia đình", sub: "họ hàng, và những mối ràng buộc ngoài huyết thống",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs.</p>
      <p>The figure walks a red line from ${fr('moi')} (blue) to each relative in turn: ${M.WALK.map(k => fr(M.TREE.find(t => t.key === k).fr)).join(', ')}.</p>
      <table class="data">${M.TREE.filter(t => t.key !== 'moi').map(t => `<tr><td lang="fr">${t.fr}</td><td>${t.en}</td></tr>`).join('')}${M.MORE.map(([a, b]) => `<tr><td lang="fr">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>Three notes for using them:</p>
      <ul>
        <li>${fr('Beau-')} and ${fr('belle-')} name both the in-law and the step-relative: ${fr("mon beau-père")} is my husband’s or wife’s father, or my mother’s husband. Context decides; ${fr("la famille recomposée")} is a blended family.</li>
        <li>Possessives agree with the thing owned, not the owner: ${fr("sa mère")} is his mother or her mother. Before a vowel ${fr('ma')} becomes ${fr('mon')}: ${fr("mon amie, mon arrière-grand-mère")}.</li>
        <li>${fr("Le parrain")} and ${fr("la marraine")} are chosen at a baptism or another milestone, and in many families the bond lasts a lifetime. It is a practice that shows a perspective: family is made by commitment as well as by birth.</li>
      </ul>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 34 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "Từ “moi” đến từng người thân",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "Nói điều bạn thích và nghĩ", sub: "aimer, adorer, détester, và mạo từ đi theo chúng",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first rule is about the article.</p>
      <p>To say what you eat, French uses the partitive (${fr("des, du, de la")}); to say what you like, it uses the definite article (${fr("le, la, les")}), because a taste is about the thing in general. In the figure the verb (blue) becomes one of liking, and the article (red) follows it: ${M.LIKE.map(g => `${fr(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>${fr("Aimer, adorer, détester, préférer")} all take ${fr("le, la, les")}: ${fr("Ma sœur déteste le poisson")}.</li>
        <li>In the negative, the definite article stays (${fr("Je n’aime pas le café")}) but ${fr("des, du, de la")} become ${fr('de')} (${fr("Je ne bois pas de café")}).</li>
        <li>An infinitive follows directly: ${fr("Mes grands-parents adorent danser")}.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(fr).join(', ')}. ${fr("Je pense que")} and ${fr("je trouve que")} take the indicative; on the speaking tasks, an opinion with a reason (${fr("parce que…")}) and an example is worth far more than the opinion alone.</p>
      ${one("Mes grands-parents adorent danser, mais moi, je préfère les fêtes tranquilles.", "Nghe: một ý kiến có sự đối lập")}`,
    cam: { target: [ST.opinion, 0.6, 0.4], az: 0, el: 42, dist: 28 }, lit: 'osentence', look: {}, scene: 'opinion',
    fig: "Mạo từ đi theo động từ chỉ sự yêu thích",
  },
  {
    kicker: '1.10 · circumlocution', title: "Khi bạn không có từ", sub: "diễn đạt vòng và diễn đạt lại",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the French for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${fr(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>(There are names for it, and they differ by place: ${fr("une auberge espagnole")} in France, ${fr("un repas-partage")} in Québec. The description works everywhere.)</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="fr">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. A French description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${fr("Enfin, je veux dire…")}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "Một lời mô tả ở chỗ của từ",
  },
  {
    kicker: '1.11 · pronunciation', title: "Phát âm", sub: "chữ câm, nối âm, nguyên âm mũi",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In French the hard part is what you leave out.</p>
      <p>The figure raises, a word at a time, the piece each rule is about:</p>
      <table class="data">${M.SOUNDS.map(w => `<tr><td lang="fr">${w.parts.join('·')}</td><td>${w.rule}: ${w.why.replace(/^[^:]+: /, '')}</td><td>${one(w.word, "Nghe")}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Silent finals.</b> Most final consonants are not said (${fr("petit, grand, les")}), but c, r, f, l usually are (${fr("avec, bonjour, neuf, avril")}). A final ${fr('-e')} without an accent is silent too, and it is what makes the consonant before it heard: ${fr('petit')} (pe-ti) but ${fr('petite')} (pe-tit).</li>
        <li><b>Liaison</b> links a silent final consonant to a following vowel inside a group: ${fr("les enfants")} (lé-zan-fan), ${fr("nous avons")}, ${fr("un ami")}. Never across ${fr('et')}: ${fr("mon frère et / elle")}.</li>
        <li><b>Nasal vowels</b>: ${M.NASALS.map(([a, b]) => `${fr(a)} như trong ${fr(b)}`).join('; ')}. The n or m only marks the vowel; say it and you sound English.</li>
        <li><b>Stress</b> falls on the last syllable of each group of words, not on each word: ${fr("ma famille | habite à Dakar")}.</li>
      </ul>`,
    cam: { target: [ST.sound - 0.6, 0.5, 0.4], az: 0, el: 52, dist: 38 }, lit: 'w1', look: {}, scene: 'sound',
    fig: "Phần mà mỗi quy tắc nói đến",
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
        <li>Plan for the comparison. Question 3 asks for one outright: ${fr("Dans ma communauté, par contre, …")} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Answer in the register you are asked in: the interlocutor says ${fr('vous')}, so keep your answer polite too.</li>
        <li>Correct yourself out loud when you hear a slip (${fr("… pardon, je voulais dire …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Các câu hỏi vượt qua khoảng cách",
  },
  {
    kicker: "Bài thi · trắc nghiệm", title: "Phần trắc nghiệm vận hành thế nào", sub: "mười một bộ, mỗi bộ năm câu",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in French.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that asks you to go beyond the source: ${fr("Quelle question serait appropriée pour…?")} (what would be a good question to ask the author) or which title would suit a report on the same topic.</p>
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
  land: { text: "Thế giới Đại Tây Dương: châu Âu, châu Phi và châu Mỹ. Tiếng Pháp lan ra từ Pháp và Bỉ qua các đế quốc thuộc địa ở Bắc Mỹ, vùng Caribe, châu Phi và Ấn Độ Dương.", facts: () => [["chính thức ở", `${M.COUNTRIES} countries`], ["người nói (OIF, 2022)", `${M.SPEAKERS} million`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.fr}).`, facts: () => [['countries', r.has.join(', ').replace('Central African Rep.', 'Central African Republic').replace('Dem. Rep. Congo', 'Democratic Republic of the Congo').replace('Eq. Guinea', 'Equatorial Guinea').replace('Congo,', 'Republic of the Congo,')]] }])),
  wide: { text: "Tiếng Pháp trong đời sống hằng ngày không có địa vị chính thức: ở Maghreb nó là ngôn ngữ của trường học, kinh doanh và truyền thông; Mali, Burkina Faso và Niger giữ nó làm ngôn ngữ làm việc; ở Louisiana nó là ngôn ngữ di sản, được dạy ở các trường song ngữ tiếng Pháp.", facts: () => [['places', "Ma-rốc, Algeria, Tunisia, Mali, Burkina Faso, Niger, Louisiana"]] },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.fr}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  article: { text: "Một bài báo viết riêng cho Atlas. Ý chính là câu 2, không phải câu 1; phần còn lại là các chi tiết cho thấy nó.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "ý chính và các chi tiết của nó" : p.main > 0.5 && p.back < 0.5 ? "ý chính" : "chưa có gì"]]; } },
  flyer: { text: "Một tờ rơi viết riêng cho Atlas: tài liệu quảng bá. Dòng mục đích của nó mời gọi; các dòng nhỏ mang những chi tiết mà câu hỏi cần.", facts: () => [['places', `${M.FLYER.pairs} pairs`], ['cost', "gratuit (miễn phí)"]] },
  chart: { text: `Một cuộc khảo sát ${M.SURVEY.n} gia đình (giả định): họ làm gì vào Chủ nhật. Được chọn nhiều hơn một đáp án, nên các thanh cộng lại hơn 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "Hàng mà bản tin chỉ ra: các hoạt động của khu phố, mà chưa đến một trên bốn gia đình tham gia.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "Nguồn âm thanh: một phóng viên và một người dân, viết riêng cho Atlas, đọc bằng tiếng Pháp Québec.", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "Một câu dưới dạng các thẻ. Danh từ (màu xanh) quyết định giống và số; mạo từ và tính từ hòa hợp cả hai, động từ hòa hợp về số. Các chốt: giống, rồi số; màu đỏ là giống cái hoặc số nhiều.", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: "Être và avoir ở thì hiện tại. Avoir còn dùng cho tuổi, đói, khát, lạnh, nhu cầu và sợ hãi: j’ai seize ans, j’ai faim.", facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.ETRE[k]} · ${M.AVOIR[k]}`]]; } },
  family: { text: "Một gia đình ba thế hệ: ông bà ở phía sau, rồi các con của họ, rồi các cháu.", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "Quan hệ từ “moi” đến một người thân, được gọi tên như người nói sẽ gọi.", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.fr, t.en]]; } },
  osentence: { text: "Một ý kiến với adorer. Một động từ chỉ sự yêu thích nói về sự vật nói chung, nên mạo từ là le, la hoặc les, không phải des.", facts: s => { const p = M.likeU(M.U(s, 'opinion')); return [['now', M.LIKE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "Diễn đạt vòng: câu tiếp tục, với một lời mô tả ở chỗ của từ cần dùng.", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `Từ mà người nói không có (“${M.GAP.missing}”). Chuyển sang tiếng Anh thì mất ý; mô tả nó thì giữ được ý.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.SOUNDS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.rule}.`, facts: () => [["mảnh", w.parts[w.at]], ['rule', w.why]] }])),
  people: { text: "Người đối thoại (ghi âm) và bạn. Mỗi câu hỏi được nghe hai lần; bạn trả lời trong 40 giây.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "Bốn câu hỏi, không bao giờ được thấy trước. Ít nhất một câu mời một sự so sánh văn hóa.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "Nguồn của một bộ: ở phần đọc là một văn bản (một bài báo, một biểu đồ, một văn bản văn học, một quảng cáo), ở phần nghe là một bản ghi âm.", facts: () => [["bộ trong bài thi", `${M.EXAM.sets}`]] },
  five: { text: "Năm câu hỏi mỗi bộ, tất cả bằng tiếng Pháp, theo thứ tự của nguồn.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
