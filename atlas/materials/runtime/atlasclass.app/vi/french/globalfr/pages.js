// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="fr">quartier</th><th lang="fr">avant (min)</th><th lang="fr">après (min)</th><th lang="fr">station</th></tr>${M.COMMUTE.map(r => `<tr><td lang="fr">${r.q}</td><td>${r.before}</td><td>${r.after}</td><td lang="fr">${r.tram ? 'oui' : 'non'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="fr">Valmont</th><th lang="fr">avant la fermeture</th><th lang="fr">deux ans après</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="fr">${k}</td><td>${a.toLocaleString('fr-FR')}</td><td>${b.toLocaleString('fr-FR')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Bối cảnh toàn cầu", sub: "thế giới tự nhiên, sự thay đổi, và bài luận nghị luận",
    body: `
      <p class="lede">Đơn vị cuối cùng hỏi các câu hỏi lớn của thế giới (khí hậu, năng lượng, giao thông, thiên tai, chính sách) đến với các cộng đồng nói tiếng Pháp như thế nào, và con người làm gì về chúng.</p>
      <p>Các câu hỏi cốt lõi của nó: ${fr("Comment les phénomènes mondiaux influencent-ils les communautés francophones ?")} và ${fr("Quel rôle les individus jouent-ils dans la compréhension et la réponse aux phénomènes mondiaux ?")} (Các hiện tượng toàn cầu ảnh hưởng đến các cộng đồng nói tiếng Pháp như thế nào, và cá nhân đóng vai trò gì trong việc hiểu và ứng phó với chúng?)</p>
      <p>Hình ghim sáu địa điểm, mỗi nơi sáng lên cùng vùng đất quanh nó:</p>
      <ul>${M.PLACES.map(p => `<li>${fr(p.fr)} (${p.where}): ${p.what}.</li>`).join('')}</ul>
      <p>Các bối cảnh được đề xuất của đơn vị là Giao tiếp toàn cầu, Thế giới tự nhiên, Lịch sử, Chính sách và quy hoạch, và Giao thông. Đây cũng là phần đỉnh cao của khóa học: nó luyện mọi mục tiêu học tập về diễn giải, và mọi kỹ năng mà <b>Bài luận nghị luận</b> chấm điểm. Nửa sau của chương này dựng một bài luận từ các nguồn đến bản nháp cuối.</p>`,
    cam: { target: [ST.map + 3, 0, 0], az: 0, el: 64, dist: 80 }, lit: 'p0', look: {}, scene: 'map',
    fig: "Sáu địa điểm, một thế giới",
  },
  {
    kicker: '6.1 · audio report', title: "Một bản tin âm thanh, nghe hai lần", sub: "nắm ý chung trước, rồi chi tiết và thái độ",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Senegalese voices (the village is hypothetical; the Great Green Wall is real):</p>
      ${say(M.REPORT, "Nghe bản tin", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map((p, i) => `<li><b>${p.name}</b> (${i ? 'red' : 'blue'} trong hình): ${p.listen}. Các ghi chú như ${p.notes.map(fr).join(', ')}.</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${fr(M.REPORT.at(-1)[1])} The tone is not despair but resolve: the drought accepted, staying and planting chosen.</p>
      <p>Note-taking that works in French: abbreviate as French students do (${fr('bcp')} for ${fr('beaucoup')}, ${fr('pcq')} for ${fr("parce que")}, ${fr('qqch')} for ${fr("quelque chose")}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "Hai lần nghe, hai loại ghi chú",
  },
  {
    kicker: '6.2 · article and chart', title: "Bài báo và biểu đồ", sub: "một tuyến xe điện, bằng lời và bằng số",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Trams came back to French-speaking cities as mass transit: Nantes reopened a line in 1985, and Casablanca’s tram opened in 2012. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four quartiers to the center:</p>
      ${commute}
      <p>The figure draws each quartier’s time before (paper) and after (blue), and the tram running its line behind. One bar barely moves: ${fr(M.COMMUTE.find(r => !r.tram).q)} (red), the quartier without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.tram, 1.6, -3], az: -10, el: 38, dist: 54 }, lit: 'left', look: {}, scene: 'tram',
    fig: "Khu phố mà xe điện bỏ sót",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "Kết nối hai nguồn", sub: "một luận điểm trong bài báo, một con số trong biểu đồ",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${fr("D’après l’article et le tableau, …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="fr">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${fr("Les quartiers desservis mettent environ deux fois moins de temps, mais les Hauts-de-Brune n’ont presque rien gagné : c’est pourquoi leurs habitants se plaignent.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${fr("le tramway a réduit la pollution")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 44 }, lit: 'ties', look: {}, scene: 'link',
    fig: "Mỗi luận điểm gắn với con số của nó",
  },
  {
    kicker: '6.4 · words in context', title: "Một từ bạn không biết", sub: "để câu văn tự định nghĩa nó",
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
    fig: "Các manh mối quanh từ",
  },
  {
    kicker: '6.5 · real conditions', title: "Nếu nó xảy ra: si + présent", sub: "những điều kiện có thể thành sự thật",
    body: `
      <p class="lede">Lập luận chạy trên các điều kiện: nếu làm điều này, điều kia sẽ theo sau. Tiếng Pháp đánh dấu mức độ có thể xảy ra của điều kiện bằng thì đứng sau ${fr('si')}.</p>
      <p>Một điều kiện <b>có thật</b>, có thể xảy ra, dùng thì hiện tại sau ${fr('si')}, và thì tương lai (hoặc một mệnh lệnh, hoặc thì hiện tại) ở phần kết quả: ${fr(M.REAL.words.join(' '))} (${M.REAL.en}) Trong hình, điều kiện (màu xanh) nhô lên, và kết quả (màu đỏ) theo sau.</p>
      <ul>
        <li>${fr("Si le gouvernement investit dans les trains, les émissions baisseront.")} (futur)</li>
        <li>${fr(M.SI[0].fr)} (impératif)</li>
        <li>${fr("Si on chauffe la glace, elle fond.")} (présent: điều luôn xảy ra)</li>
      </ul>
      <p>Quy tắc người nói tiếng Anh vi phạm nhiều nhất: <b>không bao giờ dùng thì tương lai hoặc điều kiện ngay sau ${fr('si')}</b>. ${fr("Si il pleuvra")} và ${fr("si il pleuvrait")} đều sai (và ${fr("si il")} lược thành ${fr('s’il')}; ${fr("si elle")} thì không). Tiếng Pháp cũng không có thức giả định sau ${fr('si')}, khác với tiếng Tây Ban Nha. Trong một bài luận, các điều kiện có thật đưa ra những dự đoán bạn có thể bảo vệ: ${fr("Si les villes ferment le centre, l’air s’améliorera.")}</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'realsi', look: {}, scene: 'real',
    fig: "Điều kiện, rồi kết quả của nó",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "Nếu nó là như vậy: si + imparfait", sub: "tưởng tượng và đề xuất",
    body: `
      <p class="lede">Một điều kiện <b>giả định</b>, không đúng bây giờ hoặc khó xảy ra, dùng <b>imparfait</b> sau ${fr('si')} và <b>conditionnel présent</b> ở phần kết quả. Không bao giờ dùng điều kiện ngay sau chính ${fr('si')}.</p>
      <p>Cần gạt trong hình đổi một câu từ có thật sang giả định; điều kiện đổi trước, rồi đến kết quả:</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="fr">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>Sự việc không đổi; cách người nói nhìn chúng thì đổi. Câu đầu coi việc có thêm xe buýt là một khả năng có thật, câu thứ hai coi đó là điều thành phố không có.</p>
      <ul>
        <li><b>Imparfait</b>: dạng ${fr('nous')} của thì hiện tại bỏ ${fr('-ons')}, cộng ${fr("-ais, -ais, -ait, -ions, -iez, -aient")} (${fr("nous avons → j’avais")}; ${fr("nous finissons → je finissais")}). Chỉ ${fr('être')} là bất quy tắc: ${fr('j’étais')}.</li>
        <li><b>Conditionnel</b>: gốc của thì tương lai cộng các đuôi như trên (${fr("laisser → je laisserais")}; ${fr("avoir → j’aurais")}, ${fr("être → je serais")}, ${fr("faire → je ferais")}, ${fr("pouvoir → je pourrais")}).</li>
      </ul>
      <p>Trong bài luận, thể giả định là cách tự nhiên để đề xuất: ${fr("Si les villes développaient les transports en commun, personne n’aurait besoin de sa voiture.")} Đó cũng là một cấu trúc mà hàng kiểm soát ngôn ngữ chú ý đến.</p>`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "Một cần gạt: có thật hay giả định",
  },
  {
    kicker: '6.7 · unreal past conditions', title: "Nếu nó đã là như vậy: si + plus-que-parfait", sub: "conditionnel passé, để tiếc nuối và để nhìn lại",
    body: `
      <p class="lede">Một điều kiện về quá khứ mà đã không xảy ra dùng <b>plus-que-parfait</b> sau ${fr('si')} và <b>conditionnel passé</b> ở phần kết quả: ${fr(M.PAST.fr)} (${M.PAST.en})</p>
      <p>Ba mẫu câu cạnh nhau:</p>
      <table class="data"><tr><th>điều kiện</th><th>sau si</th><th>trong phần kết quả</th><th></th></tr>${M.SI.map(r => `<tr><td>${r.kind}</td><td lang="fr">${r.si}</td><td lang="fr">${r.res}</td><td lang="fr">${r.fr}</td></tr>`).join('')}</table>
      <p>Conditionnel passé là ${fr('avoir')} hoặc ${fr('être')} ở thức điều kiện, rồi phân từ quá khứ. Những động từ dùng ${fr('être')} trong passé composé cũng dùng nó ở đây, và phân từ của chúng hòa hợp với chủ ngữ. Bảng chia sáng lên từng ngôi một:</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="fr">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="fr">${p}</td>${M.VERBS.map(v => `<td lang="fr">${M.condPast(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>Plus-que-parfait được tạo theo cùng cách với imparfait của trợ động từ: ${fr("si nous avions su")}, ${fr("si elle était partie")}. Được phép trộn khi một nguyên nhân trong quá khứ có kết quả ở hiện tại: ${fr("Si on avait planté ces arbres il y a vingt ans, il ferait moins chaud aujourd’hui.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'past',
    fig: "Hai động từ, từng ngôi một",
  },
  {
    kicker: '6.8 · cohesive devices', title: "Các từ nối", sub: "từ nằm giữa hai ý",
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
    fig: "Cùng các mệnh đề, quan hệ khác nhau",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "Đề bài và ba nguồn", sub: "một bản âm thanh, một bài báo, một biểu đồ",
    body: `
      <p class="lede">Bài luận nghị luận (15% bài thi, 10 điểm, 55 phút) đưa ra một câu hỏi và ba nguồn có những quan điểm khác nhau, một trong số đó là âm thanh nghe hai lần. Bạn chọn một lập trường và bảo vệ nó bằng cả ba nguồn.</p>
      <p>Phần hướng dẫn năm nào cũng mở đầu giống nhau: ${fr(M.INSTR)} Một đề luyện tập đầy đủ, viết riêng cho Atlas (thành phố và các con số của nó là giả định):</p>
      <p lang="fr"><b>${M.PROMPT}</b></p>
      <p><b>Nguồn 1</b>, ${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, "Nghe Nguồn 1", 'report', M.LANG, 2)}
      <p><b>Nguồn 2</b>, ${M.SOURCES[1].name}:</p>
      <blockquote lang="fr">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>Nguồn 3</b>, ${M.SOURCES[2].name}:</p>
      ${chart}
      <p>Hãy đọc cả ba nguồn trước khi chọn phe, và ghi lại mỗi nguồn dùng để làm gì: âm thanh cho các giọng nói (một người làm bánh, các bác sĩ, những cư dân lớn tuổi), bài báo cho một lời phản đối, biểu đồ cho các con số kiểm chứng cả hai.</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "Ba nguồn, chia ra",
  },
  {
    kicker: '6.10 · claims and evidence', title: "Gắn luận điểm với các nguồn", sub: "mỗi nguồn đều được dùng, mỗi luận điểm đều được hỗ trợ",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="fr">${c.fr}</td><td>${c.srcs.map(x => `Source ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in French: ${fr("selon la Source 3, …")}; ${fr("comme l’affirme l’auteur de l’article, …")}; ${fr("le reportage (Source 1) montre que…")}; a short quotation in ${fr('« … »')} or a paraphrase. The CED allows citing by title, author or source number.</p>
      <p>Then turn the claims into a position: ${fr(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "Mỗi luận điểm gắn với bằng chứng của nó",
  },
  {
    kicker: '6.11 · organizing the essay', title: "Bài luận, từng đoạn một", sub: "một bản nháp cuối hoàn chỉnh",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="fr">${p.fr}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${fr("à condition de…")}), which the scoring notes allow; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${fr("certes… cependant…")}); the conclusion ends on a hypothetical (${fr("Si les villes développaient…, personne ne devrait…")}).</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "Năm đoạn văn, trải ra",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "Bài luận được chấm thế nào", sub: `${M.TOTAL} ý trong năm hàng`,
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
    fig: "Năm hàng, mười điểm",
  },
  {
    kicker: "Kỳ thi · Bài luận nghị luận", title: "55 phút", sub: "đếm ngược, hai lần nghe, lập kế hoạch, viết, rà soát",
    body: `
      <p class="lede">Trong kỳ thi, bài luận có ${M.MINUTES} phút. Trước khi âm thanh phát, một bộ đếm ngược ${M.COUNTDOWN} phút xuất hiện: hãy đọc đề bài và hai nguồn viết trong lúc chờ (${fr("Lisez les instructions, le sujet de l’essai et les sources écrites en attendant le début de l’audio.")}).</p>
      <p>Hình dẫn một chiếc đồng hồ dọc theo một kế hoạch gợi ý (cách chia của Atlas; chỉ phần đếm ngược là của College Board):</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} phút</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>Trong lúc đếm ngược, hãy gạch dưới ở mỗi nguồn viết một sự kiện bạn có thể dùng và một sự kiện bạn sẽ phải phản bác.</li>
        <li>Hãy dùng hai lần nghe như trang bản tin đã làm: nắm ý chung trước, rồi các chi tiết và thái độ của những người nói.</li>
        <li>Hãy lập kế hoạch trên giấy trước khi viết: lập trường trong một câu, ba luận điểm, một nguồn cho mỗi luận điểm, một sự nhượng bộ.</li>
        <li>Hãy viết bằng tiếng Pháp ngay từ đầu; dịch từ tiếng Anh tốn thời gian và lộ ra ở hàng kiểm soát ngôn ngữ.</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "Chiếc đồng hồ dọc theo kế hoạch",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Thế giới Đại Tây Dương: châu Âu, châu Phi và châu Mỹ, dưới dạng phù điêu giấy.", facts: () => [["các địa điểm được ghim", `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.fr} (${p.en}): ${p.what}.`, facts: () => [['where', p.where]] }])),
  plays: { text: "Bản ghi âm dọc theo một dải thời gian, phát hai lần: lần đầu (màu xanh) để nắm ý chung, lần thứ hai (màu đỏ) cho chi tiết và thái độ.", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "lần phát thứ hai" : "lần phát đầu"]]; } },
  radio: { text: "Bản tin âm thanh: một ngôi làng ở Sahel và khu vườn của nó (viết riêng cho Atlas, giọng người Senegal).", facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: "Số phút từ mỗi khu phố đến trung tâm, trước (màu giấy) và sau (màu xanh) khi có xe điện (giả định).", facts: () => M.COMMUTE.map(r => [r.q, `${r.before} → ${r.after}`]) },
  left: { text: "Les Hauts-de-Brune: không có ga, nên gần như không đổi. Lời phàn nàn của bài báo, thành một con số.", facts: () => { const r = M.COMMUTE.find(x => !x.tram); return [[r.q, `${r.before} → ${r.after} phút`]]; } },
  tram: { text: "Tuyến xe điện, nối các khu phố phía bắc với nhà ga xe lửa.", facts: () => [['stations', `${M.STATIONS}`]] },
  ties: { text: "Mỗi luận điểm trong bài báo nối với hàng của biểu đồ chứng minh nó.", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "Một từ lạ (màu đỏ) và các manh mối của nó (màu xanh): nó kéo dài bao lâu, và gây ra điều gì.", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: "Một điều kiện có thật: si + présent, rồi futur. Nó có thể xảy ra.", facts: () => [['', M.REAL.en]] },
  hyposi: { text: "Cùng một câu, có thật hoặc giả định: si + imparfait, rồi conditionnel.", facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: "Lựa chọn của người nói: coi điều kiện là có thể, hay là không phải vậy.", facts: () => [['real', "si + présent"], ['hypothetical', "si + imparfait"]] },
  conj: { text: "Conditionnel passé: avoir hoặc être ở thức điều kiện, rồi phân từ quá khứ (với être, nó hòa hợp).", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.condPast(v, k)).join(' · ')]]; } },
  connector: { text: "Một từ nối giữa hai mệnh đề: đổi nó thì quan hệ cũng đổi.", facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: "Câu hỏi của bài luận: hãy chọn một lập trường về nó.", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "Ba nguồn: một bản tin âm thanh (nghe hai lần), một bài báo ý kiến, một biểu đồ.", facts: () => M.SOURCES.map(s => [s.fr, s.name]) },
  claimties: { text: "Ba luận điểm, mỗi luận điểm gắn với các nguồn hỗ trợ nó. Mỗi nguồn được dùng ít nhất một lần.", facts: () => M.CLAIMS.map(c => [c.fr, c.srcs.join(' + ')]) },
  paras: { text: "Năm đoạn của bài luận, theo thứ tự.", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `Năm hàng của hướng dẫn chấm điểm, tổng cộng ${M.TOTAL} điểm.`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `${M.MINUTES} phút: bộ đếm ngược ${M.COUNTDOWN} phút, rồi một kế hoạch gợi ý.`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "Đồng hồ đang ở đâu.", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
