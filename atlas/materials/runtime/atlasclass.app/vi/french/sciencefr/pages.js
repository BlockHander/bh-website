// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the interview, the instructions, the essay)
// is written for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const table = (rows, head) => `<table class="data">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' lang="fr"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const survey = table(M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]), [`<span lang="fr">${M.SURVEY.title}</span>`, '%']);
const pct = k => M.SURVEY.rows[k][1];
// the essay's audio source (Source 1), in Senegalese voices: written for Atlas, the speakers hypothetical
const SOURCE1 = [
  ['A', "Au Sénégal, le paiement par téléphone fait désormais partie de la vie quotidienne, du taxi au marché."],
  ['B', "Moi, je paie presque tout avec mon téléphone. C’est rapide, et je n’ai plus peur de perdre mon portefeuille."],
  ['A', "Mais quand le réseau tombe en panne, certains commerçants ne peuvent plus rien vendre. C’est pourquoi beaucoup gardent toujours un peu d’argent liquide."],
];

export const PAGES = [
  {
    kicker: "Chương 4", title: "Khoa học và công nghệ", sub: "từ trong ngữ cảnh, các nguồn liên kết và bài luận",
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in French-speaking communities, and it asks more of your French: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>Its essential questions: ${M.QUESTIONS.map(([f, e]) => `${fr(f)} (${e})`).join('; ')}.</p>
      <p>The francophone world gives the unit its examples: ${M.FACTS.map(f => `<b>${f.who}</b>, ${f.what}`).join('; ')}.</p>
      <p>The unit’s reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills all build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position, using all three.</p>
      <p>The figure is that task in miniature. Three sources (blue) stand on the left: ${M.SOURCES.map(s => `${s.name}, ${fr(s.fr)}`).join('; ')}. Each is tied in turn to a claim on the right, and the claims hold up one position (red): ${fr(M.POSITION)}</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: "Ba nguồn dưới một lập trường",
  },
  {
    kicker: '4.1 · words in context', title: "Từ suy ra từ ngữ cảnh", sub: "đọc một từ lạ nhờ các từ bên cạnh",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. On the exam, no one gives you a glossary.</p>
      <p>The figure’s sentence, from a fishing port in Senegal (written for Atlas), has one word you may not know (red): ${fr(M.CONTEXT.words.join(' '))}</p>
      <p>Its neighbors light up one by one (blue): ${M.CONTEXT.cues.map(k => fr(M.CONTEXT.words[k].replace(/[.,]$/, ''))).join(', ')}. Something measured in meters, that keeps fishermen in port: ${fr("la houle")} must be ${M.CONTEXT.gloss}.</p>
      <p>Cues to use, in order:</p>
      <ul>
        <li><b>The topic</b>: what is the sentence about? A port, a phone, a hospital narrows the field.</li>
        <li><b>The grammar</b>: ${fr("la houle")} has an article, so it is a noun, and ${fr("dépasse trois mètres")} (goes over three meters) says it can be measured.</li>
        <li><b>Cause and restatement words</b>: ${fr("parce que")}, ${fr('donc')}, ${fr('mais')}, ${fr('c’est-à-dire')} (that is) often explain the word for you.</li>
        <li><b>The rest of the passage</b>: the word may come back in a form you know, or beside a synonym (${fr("les vagues")}, the waves).</li>
      </ul>
      <p>Word-in-context questions look like ${fr("Que signifie le mot « houle » dans le contexte de l’article ?")} or ${fr("Que veut dire l’expression « … » ?")} The right choice fits <i>this</i> sentence; a real meaning of the word in another context is the usual trap.</p>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 40, dist: 52 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "Các từ bên cạnh cho bạn biết nghĩa của từ",
  },
  {
    kicker: '4.2 · word formation', title: "Tách từ ra từng phần", sub: "tiền tố, gốc từ và đuôi từ",
    body: `
      <p class="lede">Tiếng Pháp kỹ thuật được xây từ những phần bạn học một lần là đọc được ở mọi nơi.</p>
      <p>Hình tách ba từ, tiền tố màu đỏ và gốc từ màu xanh lam:</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>Những phần hoạt động nhiều nhất trong các bài đọc của chủ đề này:</p>
      ${table(M.AFFIX, ['part', 'means', "ví dụ"])}
      <p>Hai lưu ý. Đuôi trạng từ ${fr('-ment')} thêm vào tính từ giống cái (${fr('lente')} → ${fr('lentement')}), còn ${fr('-ment')} thêm vào thân động từ thì tạo danh từ (${fr('développer')} → ${fr("le développement")}). Và một từ bạn chưa từng thấy, như ${fr('réutilisable')}, tách ra thành ${fr('ré-')} (lại) + ${fr('utilis-')} (dùng) + ${fr('-able')}: dùng lại được. Cùng các manh mối ngữ cảnh ở trang trước, hầu hết từ mới đều tự lộ nghĩa.</p>`,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: "Tiền tố, gốc từ, đuôi từ",
  },
  {
    kicker: '4.3 · cognates', title: "Từ đồng nguyên và faux amis", sub: "khi từ tiếng Anh trông giống giúp ích, và khi nó nói dối",
    body: `
      <p class="lede">Tiếng Pháp và tiếng Anh có chung hàng nghìn từ, phần lớn qua tiếng Latinh và qua tiếng Pháp được nói ở nước Anh sau năm 1066. Phần lớn từ đồng nguyên có ích; các ${fr("faux amis")} (bạn giả) thì đánh lừa.</p>
      <p>Trong hình, mỗi từ tiếng Pháp được nối với từ tiếng Anh trông giống nó. Từ đồng nguyên thật chuyển sang xanh lam; từ giả chuyển sang đỏ, kèm nghĩa thật của chúng:</p>
      ${table(M.COGNATES.map(c => [c.fr, c.looks, c.means]), ["Pháp", "trông giống", 'means'])}
      <p>Những faux amis cứ xuất hiện lặp lại:</p>
      ${table(M.FALSE)}
      <p>Trong bài thi, phương án nhiễu thường là faux ami: một lựa chọn hiểu ${fr('actuellement')} là “actually” trong khi văn bản có nghĩa “vào lúc này”. Khi một từ đồng nguyên khiến câu trở nên lạ, hãy thử nghĩa còn lại.</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "Từ trông giống thật và giả",
  },
  {
    kicker: '4.4 · article and chart', title: "Kết nối một bài báo và một biểu đồ", sub: "cùng một sự kiện bằng lời và bằng số",
    body: `
      <p class="lede">Connect information within or across sources. The Article and Chart task gives you both and asks what they say together.</p>
      <p>The article (written for Atlas; the vendor is hypothetical):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>And the chart (${M.SURVEY.place}; more than one answer allowed):</p>
      ${survey}
      <p>In the figure a red tie joins sentence ${M.ARTICLE.link + 1} to the bar it describes: ${fr("plus de deux clients sur trois")} is the chart’s ${pct(M.CHART_KEY)}%. Questions on the pair work the same way:</p>
      <ul>
        <li>${fr("Selon l’infographie, …")} reads one number; ${fr("D’après l’article et l’infographie, …")} needs both.</li>
        <li>The article rounds and paraphrases (${fr("plus de deux sur trois")}); the chart is exact. Match the claim to the bar.</li>
        <li>The chart can complicate the article. Sentence 4 mentions only ${fr("certains clients âgés")} who pay cash, but the chart’s ${fr(M.SURVEY.rows[1][0])} bar is ${pct(1)}%: cash is far from gone.</li>
      </ul>
      <p>Numbers in French: a decimal comma (${fr('3,5 %')}), a space before the percent sign, and fractions in words: ${fr("la moitié")} (half), ${fr("un tiers")} (a third), ${fr("un quart")} (a quarter).</p>`,
    cam: { target: [ST.chart + 1.2, 2.2, 0], az: -8, el: 16, dist: 50 }, lit: 'link', look: {}, scene: 'chart',
    fig: "Một câu nối với thanh của nó",
  },
  {
    kicker: '4.5 · the interview', title: "Nghe một cuộc phỏng vấn", sub: "hỏi và đáp, kết nối với nhau",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Belgian voices (the engineer and her network are hypothetical; the floods of July 2021 in the Vesdre valley are real):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "Nghe cuộc phỏng vấn", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (people warned too late, ${fr("quand l’eau était déjà dans la rue")}) explains the invention.</li>
        <li>The invention (${fr("des capteurs qui mesurent le niveau de l’eau")}) answers the problem.</li>
        <li>The cost question leads to the solution for small towns: ${fr("les communes les partagent")}.</li>
      </ul>
      <p>Belgian French you will hear: ${fr('septante')} (70) and ${fr('nonante')} (90) where France says ${fr('soixante-dix')} and ${fr('quatre-vingt-dix')}, and ${fr("un GSM")} for a cell phone (${fr("un portable")} in France, ${fr("un cellulaire")} in Québec, ${fr("un natel")} in Switzerland). The exam draws its audio from across the French-speaking world.</p>
      <p>Questions to expect: ${fr("Pourquoi l’ingénieure a-t-elle créé ce réseau ?")} (cause), ${fr("Comment résout-elle le problème du coût ?")} (connection), and one that goes beyond: ${fr("Quelle question serait appropriée pour continuer l’interview ?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "Hỏi, đáp, hỏi, đáp",
  },
  {
    kicker: '4.6 · instructional guidance', title: "Chỉ dẫn và lời khuyên", sub: "nghe các bước, đưa ra các bước",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in a Québec voice:</p>
      ${listen(M.STEPS.map(s => ['A', s.fr]), { lang: M.STEPS_LANG, label: "Nghe các chỉ dẫn", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.fr))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${fr("Que faut-il faire en premier ?")} or ${fr("Qu’est-ce que l’enregistrement conseille de NE PAS faire ?")} Listen for sequence words: ${fr('d’abord')}, ${fr('ensuite')}, ${fr('puis')}, ${fr('enfin')}, ${fr("avant de")}, ${fr("dès que")} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${fr("Je te conseille de…")}, ${fr("Il vaut mieux que…")} (+ subjunctive), ${fr("Tu devrais…")} (you should), ${fr("Si j’étais toi, …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "Năm bước, theo thứ tự",
  },
  {
    kicker: '4.7 · the imperative', title: "Lối mệnh lệnh", sub: "tu, nous và vous, khẳng định và phủ định",
    body: `
      <p class="lede">The French imperative has three persons and no subject pronoun. The board lights them a row at a time.</p>
      ${table(M.CMD_VERBS.map((v, c) => [v, ...M.CMDS.map(r => r[c])]), ['', ...M.CMD_ROWS])}
      <ul>
        <li><b>The forms</b> are the present tense’s ${fr('tu')}, ${fr('nous')} and ${fr('vous')} forms without the pronoun: ${fr("choisis, choisissons, choisissez")}.</li>
        <li><b>-er verbs drop the s</b> of the ${fr('tu')} form: ${fr("tu fermes")} → ${fr("Ferme !")}; ${fr("tu vas")} → ${fr("Va !")} The s comes back before ${fr('y')} and ${fr('en')}: ${fr("Vas-y !")}, ${fr('Parles-en.')}</li>
        <li><b>Four irregulars</b> borrow subjunctive-like forms: ${M.IRREG.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join('; ')}. ${fr("Veuillez")} + infinitive is the formal “please” of written instructions: ${fr("Veuillez éteindre votre téléphone.")}</li>
        <li><b>The negative</b> wraps the same form in ${fr("ne … pas")}: ${fr("Ne fermez pas")}. Unlike Spanish, nothing changes mood.</li>
        <li><b>Pronouns</b> follow an affirmative command, with a hyphen, and ${fr('me')}, ${fr('te')} become ${fr('moi')}, ${fr('toi')}: ${fr('Éteins-le')}, ${fr('Déconnecte-toi')}. In the negative they go back in front: ${fr("Ne l’éteins pas")}.</li>
      </ul>
      <p>Choose the person for your audience: a friend gets ${fr('tu')}; a teacher, an official or the reader of a formal text gets ${fr('vous')}. Printed rules often use the infinitive: ${fr("Ne pas fumer.")}</p>`,
    cam: { target: [ST.commands - 1, 0, 0.4], az: 0, el: 56, dist: 40 }, lit: 'cmd', look: {}, scene: 'commands',
    fig: "Bốn hàng câu mệnh lệnh",
  },
  {
    kicker: '4.8 · the subjunctive', title: "Lối giả định sau il faut que", sub: "một từ kích hoạt lật mệnh đề",
    body: `
      <p class="lede">Một số động từ và cách diễn đạt bật một công tắc: động từ trong mệnh đề sau chúng chuyển sang lối giả định.</p>
      <p>Hình có bốn cần gạt. Ba cần được gạt, và động từ của mệnh đề đổi từ ${fr(M.CLAUSE.ind)} sang ${fr(M.CLAUSE.subj)} (đỏ); cần thứ tư vẫn tắt, và động từ vẫn ở lối trực thuyết (xanh lam):</p>
      ${table(M.TRIG.map(t => [`${t.fr} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li><b>Các từ kích hoạt</b> trong chủ đề này: sự cần thiết (${fr("il faut que, il est nécessaire que")}), lời khuyên và yêu cầu (${fr("recommander, conseiller, demander que")}), mong muốn (${fr("vouloir, souhaiter, préférer que")}) và đánh giá (${fr("il est important, il vaut mieux que")}).</li>
        <li><b>Hai chủ ngữ.</b> Công tắc chỉ hoạt động khi mệnh đề có chủ ngữ mới: ${fr("Je veux que tu éteignes ton portable")} nhưng ${fr("Je veux éteindre mon portable")}.</li>
        <li><b>Sự thật vẫn ở lối trực thuyết</b>: ${fr("il est vrai que")}, ${fr("je sais que")}. ${fr("espérer que")} cũng vậy: ${fr("J’espère que tu viens")}, một cái bẫy cho ai biết tiếng Tây Ban Nha.</li>
      </ul>
      <p>Cách lập: lấy dạng ${fr('ils')} của thì hiện tại, bỏ <i>-ent</i> và thêm ${fr("-e, -es, -e, -ions, -iez, -ent")}. Bảng bên cạnh các cần gạt làm điều này cho ${fr('éteindre')}, từng ngôi một: gốc ${fr('éteign-')} xuất hiện ở mọi ngôi, còn với động từ -er chỉ ${fr('nous')} và ${fr('vous')} phát âm khác (${fr("que nous parlions")}).</p>
      ${table(M.SUBJ_FORMS, ['infinitive', "ils, hiện tại", 'subjunctive'])}
      <p>Bảy động từ bất quy tắc cần thuộc lòng: ${M.SUBJ_IRREG.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join(', ')}.</p>`,
    cam: { target: [ST.subj + 4, 0.6, -0.2], az: 0, el: 40, dist: 70 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: "Gạt công tắc, đổi lối",
  },
  {
    kicker: '4.9 · on and the passive', title: "On và thể bị động đại từ", sub: "không chỉ ai cụ thể",
    body: `
      <p class="lede">Tiếng Pháp khoa học và kỹ thuật thường bỏ không nói ai thực hiện hành động. ${fr("On")} và thể bị động đại từ là cách làm điều đó.</p>
      <p>Với ${fr('se')}, động từ hòa hợp với danh từ đứng sau nó. Trong hình, danh từ (xanh lam) chuyển sang số nhiều và động từ (đỏ) theo sau: ${M.SE.map(g => `${fr(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>${fr("On")}</b> + ngôi thứ ba số ít: người ta nói chung, ai đó, hoặc (trong lời nói) chúng ta: ${fr("on dit que…")} (người ta nói rằng…), ${fr("on a découvert…")}.</li>
        <li><b>Thể bị động đại từ</b>: ${fr('se')} + động từ, cho cách mọi thứ thường được làm: ${fr("ça ne se fait pas")} (điều đó không được làm), ${fr("ce mot s’écrit avec deux l")}.</li>
        <li><b>Thể bị động với être</b> + quá khứ phân từ, hòa hợp với chủ ngữ: ${fr("Le radium a été découvert par Marie et Pierre Curie.")}</li>
      </ul>
      <p>Mẹo đọc: trong một bài báo, ${fr("on a découvert")}, ${fr("on estime que")}, ${fr("il a été démontré que")} tường thuật điều được tìm thấy hoặc được tin mà không nêu ai. Một câu hỏi hỏi ai làm có thể không có đáp án trong văn bản, và lựa chọn đúng nói rõ điều đó.</p>`,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: "Động từ theo sau danh từ",
  },
  {
    kicker: '4.10 · integrating sources', title: "Dùng cả ba nguồn", sub: "bằng chứng, có trích dẫn, cho lập trường của bạn",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources can earn 1 point, only all three earn 2.</p>
      <p>A practice prompt, with the exam’s stable wording: ${fr(`${M.ESSAY.stem} ${M.ESSAY.prompt}`)}</p>
      <p>Source 1, an audio report (Senegalese voices; written for Atlas):</p>
      ${listen(SOURCE1, { lang: 'fr-SN', label: "Nghe Nguồn 1", kind: 'report', plays: M.ESSAY.plays })}
      <p>Source 2 is the article on the market in Thiès, and Source 3 the survey chart (both six pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${fr("La vendeuse affirme : « Le téléphone ne remplace pas la confiance, il l’accompagne » (Source 2).")}</li>
        <li><b>Paraphrase</b>: ${fr("Le reportage explique qu’une panne de réseau peut empêcher les commerçants de vendre (Source 1).")}</li>
        <li><b>Cite a number</b>: ${fr(`Selon l’enquête, ${pct(1)} % des clients paient encore en espèces (Source 3).`)}</li>
      </ul>
      <p>The CED allows citing by title, author or source number. Verbs that bring a source in: ${fr("selon, d’après, affirme, explique, souligne, montre")}. French quotation marks are ${fr('« … »')}, with spaces inside.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "Mỗi nguồn được nối với một luận điểm",
  },
  {
    kicker: '4.11 · organization', title: "Tổ chức bài luận", sub: "năm đoạn, một lập trường",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Row D gives 2 points to an essay that is easy to follow, with an introduction and a conclusion.</p>
      <p>The figure deals the essay out a paragraph at a time:</p>
      ${table(M.PARAS.map(p => [`${p.name} : ${p.fr}`, p.role]))}
      <p>A model introduction and first body paragraph for the practice prompt (written for Atlas):</p>
      <blockquote lang="fr">Aujourd’hui, au Sénégal comme ailleurs, on peut presque tout payer avec un téléphone. Pourtant, je pense que le paiement mobile doit compléter l’argent liquide, et non le remplacer, car tout le monde n’y a pas accès de la même façon.</blockquote>
      <blockquote lang="fr">Il est vrai que le paiement mobile simplifie la vie : selon l’enquête menée au marché de Thiès (Source 3), ${pct(0)} % des clients paient avec leur téléphone. De plus, la vendeuse explique qu’elle garde moins d’argent liquide sur elle (Source 2). Cependant, la même enquête montre que ${pct(1)} % des clients utilisent encore les espèces, et le reportage (Source 1) rappelle qu’une panne de réseau peut bloquer toutes les ventes. Par conséquent, supprimer l’argent liquide exclurait une partie des clients au lieu de les aider.</blockquote>
      <p>Notice the position at the end of the introduction (Row A), all three sources in one paragraph (Row B), and a claim explained, not only reported (Row C: ${fr("par conséquent")} draws the conclusion from the evidence).</p>
      <p>Build the paragraphs around your claims, not around the sources. The CED’s scoring notes put an essay organized ‘around source-by-source summaries rather than claims’ at 1 point in Row D, not 2.</p>
      <p>Plan before you write: of the ${M.ESSAY.minutes} minutes, spend the first few listing each source’s main point and deciding which side each supports.</p>`,
    cam: { target: [ST.essay, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "Bài luận, từng đoạn một",
  },
  {
    kicker: '4.12 · cohesive devices', title: "Nối các ý với nhau", sub: "các từ chuyển ý cho người đọc biết điều gì đến tiếp theo",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${fr(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Three notes. ${fr("Bien que")} always takes the subjunctive: ${fr("bien que le réseau soit lent")}; ${fr("même si")} never does: ${fr("même si le réseau est lent")}. The relative pronoun ${fr('dont')} replaces ${fr('de')} + a noun and joins two sentences into one: ${fr("C’est une application dont tout le monde parle")}. And variety counts: the rubric’s top organization score ‘effectively uses a variety of cohesive devices’, so an essay that says ${fr('aussi')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 48 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "Một từ nối, bốn hướng",
  },
  {
    kicker: "Kỳ thi · Bài luận nghị luận", title: "Bài luận được chấm thế nào", sub: "năm hàng, mười điểm",
    body: `
      <p class="lede">Câu 3 của Phần I: ${M.ESSAY.minutes} phút, ${M.ESSAY.weight} bài thi, chấm theo năm hàng với ${M.ESSAY.points} điểm.</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "điều điểm cao nhất cần có"])}
      <p>Hình điền đầy bảng cho một bài luận mẫu: ${M.SCORED.reduce((a, b) => a + b, 0)} trên ${M.ESSAY.points}. Bài có lập trường rõ, dùng cả ba nguồn và giải thích các luận điểm, nhưng phần tổ chức và kiểm soát ngôn ngữ làm mất điểm.</p>
      <p>Nhiệm vụ diễn ra ngày thi như sau:</p>
      <ul>
        <li>Đề luôn mở đầu theo cùng một cách: ${fr(M.ESSAY.stem)} Các nguồn được gắn nhãn ${fr("Source 1 : audio")}, ${fr("Source 2 : article")} và ${fr("Source 3 : infographie")}.</li>
        <li>Bạn đọc đề và hai nguồn in sẵn trong ${M.ESSAY.countdown} phút đếm ngược trước khi phát âm thanh.</li>
        <li>Nguồn âm thanh phát ${M.ESSAY.plays} lần. Lần đầu ghi chú ý chính, lần hai ghi chi tiết và con số.</li>
        <li>Ghi chú của CED cho Hàng A: một lập trường có điều kiện (‘It depends…’) vẫn được điểm nếu trả lời đề bài; một bài luận bằng tiếng Anh không được điểm nào.</li>
        <li>Hàng C thưởng cho việc giải thích bằng chứng hỗ trợ luận điểm ra sao; một bài luận chỉ tóm tắt các nguồn vẫn ở mức 1 điểm.</li>
      </ul>`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "Thang chấm, điền từng hàng",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: "Ba nguồn của một Argumentative Essay: một bản tin âm thanh nghe hai lần, một bài báo và một đồ họa thông tin. Hàng B: hai nguồn có thể được 1 điểm, cả ba nguồn được 2.", facts: s => [["được nối với một luận điểm", `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} trên 3`]] },
  position: { text: "Lập trường: một câu trả lời rõ ràng cho đề bài, được các luận điểm đỡ (Hàng A, 1 điểm).", facts: () => [['here', M.POSITION]] },
  csentence: { text: "Một câu có một từ lạ. Các từ bên cạnh là manh mối: chủ đề, ngữ pháp, số đo.", facts: () => [["bằng tiếng Anh", M.CONTEXT.en]] },
  unknown: { text: `Từ lạ: la houle, ${M.CONTEXT.gloss}.`, facts: () => [["đọc từ", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: "Các từ tiếng Pháp được nối với từ tiếng Anh trông giống chúng. Từ đồng nguyên thật (xanh lam) cùng nghĩa; faux amis (đỏ) thì không.", facts: () => M.COGNATES.map(c => [c.fr, c.means]) },
  article: { text: "Một bài báo viết cho Atlas; người bán hàng là giả định. Câu 2 là câu mà biểu đồ đo.", facts: () => [["câu được nối", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `Một khảo sát (giả định): ${M.SURVEY.place}. Được chọn nhiều hơn một đáp án.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: `Mối liên hệ: “plus de deux clients sur trois” của bài báo là thanh đầu tiên của biểu đồ, ${pct(M.CHART_KEY)}%.`, facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${pct(M.CHART_KEY)}%`]] },
  speakers: { text: "Một người dẫn chương trình radio và một kỹ sư, viết cho Atlas, bằng giọng người Bỉ.", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "Các lượt nói của cuộc phỏng vấn, theo thứ tự: câu hỏi màu xanh lam, câu trả lời màu giấy.", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "Các chỉ dẫn dưới dạng câu mệnh lệnh ngôi tu, theo thứ tự. Câu mệnh lệnh phủ định (đỏ) bọc cùng dạng ấy trong ne … jamais.", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: "Lối mệnh lệnh: các dạng tu, nous và vous của thì hiện tại bỏ đại từ; động từ -er bỏ chữ s của dạng tu.", facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: "Các từ kích hoạt: sự cần thiết, lời khuyên và mong muốn đưa mệnh đề kế tiếp vào lối giả định; câu khẳng định sự thật thì không.", facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.fr, t.subj ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "Mệnh đề sau từ kích hoạt. Động từ của nó đổi lối; phần còn lại giữ nguyên.", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  forms: { text: "Éteindre ở thì hiện tại lối trực thuyết và lối giả định. Gốc của lối giả định là gốc của dạng ils (éteign-).", facts: s => { const k = M.turn(s, 'subj', 6).k; return [[M.PERSONS[k], `${M.IND[k]} · que … ${M.SUBJ[k]}`]]; } },
  sesentence: { text: "Thể bị động đại từ: động từ hòa hợp với danh từ đứng trước se.", facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: "Một bài luận gồm năm đoạn: mở bài với lập trường, ba đoạn thân bài với các nguồn, kết luận.", facts: () => M.PARAS.map(p => [p.name, p.fr]) },
  connector: { text: "Một từ nối cho người đọc biết câu kế tiếp sẽ làm gì: bổ sung, đối lập, kết luận, minh họa.", facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `Thang chấm Argumentative Essay: các hàng A đến E, ${M.ESSAY.points} điểm.`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
