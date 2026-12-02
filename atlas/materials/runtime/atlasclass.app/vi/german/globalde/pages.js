// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST, mapX, mapZ } from './world.js';
import { listen } from '/vi/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const shares = `<table class="data"><tr><th lang="de">Stadtteil</th><th lang="de">vorher</th><th lang="de">nachher</th><th lang="de">Radschnellweg</th></tr>${M.SHARE.map(r => `<tr><td lang="de">${r.area}</td><td>${r.before}%</td><td>${r.after}%</td><td lang="de">${r.route ? 'ja' : 'nein'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="de">Testabschnitt Wendburg</th><th lang="de">vor dem Tempolimit</th><th lang="de">zwei Jahre danach</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="de">${k}</td><td>${a}</td><td>${b}</td></tr>`).join('')}</table>`;
const R = M.REAL, H = M.HYPO;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Bối cảnh toàn cầu", sub: "một con sông, sáu quốc gia, và bài luận lập luận",
    body: `
      <p class="lede">Đơn vị cuối hỏi những câu hỏi lớn của thế giới (khí hậu, giao thông, lịch sử, chính sách) đến với các cộng đồng nói tiếng Đức như thế nào, và người ta làm gì về chúng.</p>
      <p>Các câu hỏi cốt lõi của nó, như CED nêu: ${de("Wie wirken sich globale Phänomene auf deutschsprachige Regionen aus?")} và ${de("Welche Rolle können individuelle Personen beim Verstehen von und im Umgang mit globalen Phänomenen spielen?")} (Các hiện tượng toàn cầu ảnh hưởng đến các vùng nói tiếng Đức ra sao, và cá nhân có thể đóng vai trò gì trong việc hiểu và ứng phó với chúng?)</p>
      <p>Hình theo dõi một thứ băng qua biên giới: ${de("der Rhein")}, sông Rhine, đi qua ${M.COUNTRIES} quốc gia.</p>
      <ul>${M.STOPS.map(s => `<li>${de(s.de)}: ${s.what}.</li>`).join('')}</ul>
      <p>Bản thân dòng sông là một bối cảnh toàn cầu: nước từ các sông băng trên dãy Alps, tàu chở hàng giữa Thụy Sĩ và biển, những đường biên giới được vạch dọc theo nó. Các bối cảnh được đề xuất của đơn vị là Giao tiếp toàn cầu, Thế giới tự nhiên, Lịch sử, Chính sách và quy hoạch, và Giao thông vận tải.</p>
      <p>Nó cũng là phần đỉnh cao của khóa học: nó luyện mọi mục tiêu học tập về diễn giải, và mọi kỹ năng mà <b>Bài luận lập luận</b> chấm điểm. Nửa sau của chương này dựng một bài luận từ các nguồn đến bản nháp cuối cùng.</p>`,
    cam: { target: [mapX(7), 0, mapZ(49.4)], az: 0, el: 62, dist: 100 }, lit: 'rhine', look: {}, scene: 'map',
    fig: "Sông Rhine, từ dãy Alps ra biển",
  },
  {
    kicker: '6.1 · audio report', title: "Một bản tin âm thanh, nghe hai lần", sub: "nắm ý chung trước, rồi chi tiết và thái độ",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Swiss voices (the village is hypothetical; the shrinking of Swiss glaciers is real and measured every year):</p>
      ${say(M.REPORT, "Nghe bản tin", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>${p.name}</b> (${p.name === 'first play' ? 'blue' : 'red'} trong hình): ${p.listen}. Các ghi chú như ${p.notes.map(de).join(', ')}.</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${de("Das Eis können wir nicht auf den Berg zurückbringen. Aber wir können entscheiden, wie wir ohne es leben.")} The tone is not despair but resolve: the loss accepted, the response chosen.</p>
      <p>Two things to expect from Swiss speakers: the written standard has no ${de('ß')} (${de("Grossvater")}, not ${de("Großvater")}), and Swiss Standard German has its own words (${de("das Velo")} for the bicycle). The grandfather’s words come as reported speech, ${de("der Gletscher sei unser Wasserspeicher")}: the Konjunktiv I (${de('sei')}) marks what someone else said.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "Hai lần nghe, hai loại ghi chú",
  },
  {
    kicker: '6.2 · article and chart', title: "Bài báo và biểu đồ", sub: "một đường cao tốc xe đạp, bằng lời và bằng số",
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
    fig: "Khu phố mà tuyến đường bỏ sót",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "Kết nối hai nguồn", sub: "một luận điểm trong bài báo, một con số trong biểu đồ",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${de("Laut dem Artikel und der Grafik …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="de">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone: ${de("In den Stadtteilen mit Radschnellweg fahren mehr als doppelt so viele Menschen Rad, aber in der Südstadt hat sich fast nichts verändert: Deshalb sind die Leute dort unzufrieden.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${de("Der Radschnellweg hat die Luft verbessert")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: "Mỗi luận điểm gắn với con số của nó",
  },
  {
    kicker: '6.4 · words in context', title: "Một từ bạn không biết", sub: "để câu văn, và các bộ phận của từ, tự định nghĩa nó",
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
    fig: "Các manh mối quanh từ",
  },
  {
    kicker: '6.5 · real conditions', title: "Nếu nó xảy ra: wenn + hiện tại", sub: "và động từ đứng ở đâu",
    body: `
      <p class="lede">Lập luận dựa trên các điều kiện: nếu làm điều này, điều kia sẽ theo sau. Trong tiếng Đức, một điều kiện còn làm động từ dời chỗ, và hình cho thấy cả hai việc.</p>
      <p>Bắt đầu từ hai câu đơn giản: ${de(R.plainDe)} Nối bằng ${de('wenn')}:</p>
      <p>${de(R.de)} (${R.en})</p>
      <ul>
        <li><b>Trong mệnh đề wenn, động từ đi xuống cuối</b> (xanh lam): ${de("wenn es morgen regnet")}. ${de("Wenn")} là liên từ phụ thuộc, giống như ${de("weil, dass, obwohl")}.</li>
        <li><b>Cả mệnh đề wenn khi đó được tính là thành phần đầu tiên</b> của câu, nên mệnh đề chính mở đầu bằng động từ của nó (đỏ), động từ ở vị trí thứ hai: ${de("…, sagen wir den Ausflug ab")}, không bao giờ là ${de("…, wir sagen den Ausflug ab")}.</li>
        <li>Tiền tố tách được ở lại cuối câu: ${de('absagen')} → ${de("sagen … ab")}.</li>
      </ul>
      <p>Một điều kiện có thật, điều có thể xảy ra, dùng thì hiện tại ở cả hai vế (hoặc thì tương lai với ${de('werden')}, hoặc một câu mệnh lệnh): ${de("Wenn die Stadt mehr Radwege baut, fahren mehr Menschen Rad.")} ${de("Wenn du Müll im Wald siehst, nimm ihn mit.")} Trong bài luận, điều kiện có thật đưa ra những dự đoán mà bạn có thể bảo vệ.</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 50 }, lit: 'wenn', look: {}, scene: 'real',
    fig: "Hai mệnh đề thành một",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "Nếu nó là như vậy: Konjunktiv II", sub: "hätte, wäre, würde",
    body: `
      <p class="lede">Một điều kiện <b>giả định</b>, điều không đúng bây giờ hoặc khó xảy ra, dùng Konjunktiv II: ${de('hätte')}, ${de('wäre')}, hoặc ${de('würde')} + động từ nguyên mẫu.</p>
      <p>Cần gạt lật một câu từ có thật sang giả định; động từ của điều kiện đổi, và ở vế kết quả ${de('würden')} chiếm vị trí thứ hai trong khi động từ nguyên mẫu (đỏ) đi xuống tận cuối:</p>
      <table class="data"><tr><td lang="de">${H.realDe}</td><td>${H.realEn}</td></tr><tr><td lang="de">${H.hypoDe}</td><td>${H.hypoEn}</td></tr></table>
      <p>Sự việc không đổi; cách người nói nhìn chúng thì đổi. Các dạng cần biết:</p>
      <table class="data"><tr><th></th>${M.KII.map(v => `<th lang="de">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="de">${p}</td>${M.KII.map(v => `<td lang="de">${v.forms[r]}</td>`).join('')}</tr>`).join('')}</table>
      <p>Dùng ${de('wäre')} và ${de('hätte')} thay vì ${de("würde sein")} hay ${de("würde haben")}; với hầu hết các động từ khác, dùng ${de('würde')} + động từ nguyên mẫu. Các động từ khuyết thiếu có dạng riêng: ${M.MODALS.map(([a, b]) => `${de(a)} → ${de(b)}`).join(', ')}.</p>
      <p>Một điều kiện về quá khứ đã không xảy ra: ${de('hätte')} hoặc ${de('wäre')} + quá khứ phân từ: ${de(M.PAST.de)} (${M.PAST.en})</p>
      <p>Trong bài luận, Konjunktiv II là cách tự nhiên để đề xuất và để lịch sự khi làm vậy: ${de("Es wäre sinnvoll, …")}, ${de("Die Regierung sollte …")}, ${de("Man könnte …")}.</p>`,
    cam: { target: [ST.hypo - 0.5, 0.6, 0.4], az: 0, el: 40, dist: 82 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "Một cần gạt: có thật hay giả định",
  },
  {
    kicker: '6.7 · the genitive in formal writing', title: "Sở hữu cách", sub: "wegen des Regens, trotz der Kosten",
    body: `
      <p class="lede">Tiếng Đức có bốn cách, và sở hữu cách là cách bạn sẽ đọc thấy nhiều hơn xa so với nghe thấy. Văn viết trang trọng, và bài luận, mong đợi nó sau một số giới từ.</p>
      <p>Trong lời nói hằng ngày nhiều người Đức nói ${de("wegen dem Regen")} (tặng cách). Trong văn viết là ${de("wegen des Regens")}: sở hữu cách. Hình lật từng cụm từ từ lời nói sang văn viết, ô mạo từ (đỏ) mang cách đó:</p>
      <table class="data">${M.GEN.map(g => `<tr><td lang="de">${g.prep} ${g.dat.join(' ')}</td><td lang="de">${g.prep} ${g.gen.join(' ')}</td><td>${g.en}</td></tr>`).join('')}</table>
      <p>Các mạo từ sở hữu cách:</p>
      <table class="data">${M.ARTICLES.map(([g, e, r]) => `<tr><td>${g}</td><td lang="de">${e}</td><td>${r}</td></tr>`).join('')}</table>
      <ul>
        <li>Giới từ đi với sở hữu cách: ${de('wegen')} (vì), ${de('trotz')} (mặc dù), ${de('während')} (trong suốt), ${de('statt')} (thay vì), ${de("innerhalb, außerhalb")} (bên trong, bên ngoài), ${de('aufgrund')} (dựa trên).</li>
        <li>Sở hữu cách cũng chỉ quyền sở hữu: ${de("die Ufer des Rheins")} (các bờ sông Rhine), ${de("die Zukunft der Städte")}.</li>
        <li>Danh từ giống đực và giống trung thêm ${de('-s')} (hoặc ${de('-es')} sau s, ß, z: ${de("des Flusses")}).</li>
      </ul>
      <p>Trong bài luận, một hoặc hai sở hữu cách đúng (${de("trotz der hohen Kosten")}) cho thấy sự đa dạng về cấu trúc mà hàng chấm điểm kiểm soát ngôn ngữ tìm kiếm.</p>`,
    cam: { target: [ST.gen, 0.6, 0.4], az: 0, el: 42, dist: 30 }, lit: 'genitive', look: {}, scene: 'gen',
    fig: "Tặng cách khi nói, sở hữu cách khi viết",
  },
  {
    kicker: '6.8 · cohesive devices', title: "Từ nối và động từ", sub: "ba loại, ba trật tự từ",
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
    fig: "Từ nối làm động từ dời chỗ",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "Đề bài và ba nguồn", sub: "một Hörtext, một Artikel, một Infografik",
    body: `
      <p class="lede">Bài luận lập luận (15% kỳ thi, 10 điểm, 55 phút) đưa ra một câu hỏi và ba nguồn có các quan điểm khác nhau, một trong số đó là âm thanh nghe hai lần. Bạn chọn một lập trường và bảo vệ nó bằng cả ba nguồn.</p>
      <p>Một đề luyện tập đầy đủ, viết cho Atlas theo dạng của CED (đoạn đường thử nghiệm và các con số của nó là giả định; việc phần lớn Autobahn không có giới hạn tốc độ chung, chỉ có mức khuyến nghị 130 km/h, là có thật):</p>
      <p lang="de">${M.INSTR} <b>${M.PROMPT}</b></p>
      <p><b lang="de">${M.SOURCES[0].de}</b>, ${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, "Nghe Quellenmaterial 1", 'report', M.LANG, 2)}
      <p><b lang="de">${M.SOURCES[1].de}</b>, ${M.SOURCES[1].name}:</p>
      <blockquote lang="de">${M.ESSAY_ARTICLE}</blockquote>
      <p><b lang="de">${M.SOURCES[2].de}</b>, ${M.SOURCES[2].name}:</p>
      ${chart}
      <p>Hãy đọc cả ba trước khi chọn một phía, và ghi nhận mỗi nguồn dùng để làm gì: âm thanh cho các giọng nói (một người đi làm, cảnh sát, một câu lạc bộ xe), bài báo cho một sự phản đối, biểu đồ cho các con số để kiểm chứng cả hai.</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "Ba nguồn, chia ra",
  },
  {
    kicker: '6.10 · claims and evidence', title: "Gắn luận điểm với các nguồn", sub: "mỗi nguồn đều được dùng, mỗi luận điểm đều được hỗ trợ",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="de">${c.de}</td><td>${c.srcs.map(x => `Quelle ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in German: ${de("laut Quelle 3 …")} or ${de("laut der Infografik …")}; ${de("wie der Artikel (Quelle 2) betont, …")}; ${de("im Hörtext berichtet die Polizei, dass …")}; a short quotation in ${de('„…“')}, or a paraphrase. The CED allows citing by title, author or source number.</p>
      <p>Then turn the claims into a position: ${de(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "Mỗi luận điểm gắn với bằng chứng của nó",
  },
  {
    kicker: '6.11 · organizing the essay', title: "Bài luận, từng đoạn một", sub: "một bản nháp cuối hoàn chỉnh",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="de">${p.de}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${de("wenn der Staat gleichzeitig …")}), which the scoring notes allow; every body paragraph opens with its claim (${de("Erstens, Zweitens")}) and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${de("Es stimmt zwar, dass … Trotzdem …")}); the conclusion ends on a Konjunktiv II (${de("Wenn der Staat … investieren würde, müsste niemand …")}). It also reports speech in the Konjunktiv I (${de("er komme kaum später an")}), as German newspapers do.</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "Năm đoạn văn, trải ra",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "Bài luận được chấm thế nào", sub: `${M.TOTAL} ý trong năm hàng`,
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
    fig: "Năm hàng, mười điểm",
  },
  {
    kicker: "Kỳ thi · Bài luận nghị luận", title: "55 phút", sub: "đếm ngược, hai lần nghe, lập kế hoạch, viết, rà soát",
    body: `
      <p class="lede">Trong kỳ thi, bài luận có ${M.MINUTES} phút. Trước khi âm thanh phát, một bộ đếm ngược ${M.COUNTDOWN} phút xuất hiện; hướng dẫn nói, bằng tiếng Đức, hãy đọc hướng dẫn, đề bài và các nguồn viết trong lúc chờ (${de("Lesen Sie die Anweisungen, das Aufsatzthema und die schriftlichen Quellenmaterialien, während Sie auf den Beginn des Hörtextes warten.")}).</p>
      <p>Hình đưa một chiếc đồng hồ chạy dọc một kế hoạch đề xuất (cách chia của Atlas; chỉ bộ đếm ngược là của College Board):</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} phút</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>Trong lúc đếm ngược, hãy đánh dấu ở mỗi nguồn viết một sự kiện bạn có thể dùng và một sự kiện bạn sẽ phải phản bác.</li>
        <li>Dùng hai lần nghe như trang bản tin đã làm: nắm ý chính trước, rồi đến các chi tiết và thái độ của người nói.</li>
        <li>Lên kế hoạch trên giấy trước khi viết: lập trường trong một câu, ba luận điểm, một nguồn cho mỗi luận điểm, một sự nhượng bộ.</li>
        <li>Hãy viết bằng tiếng Đức ngay từ đầu; dịch từ tiếng Anh tốn thời gian và để lại trật tự từ tiếng Anh, với các động từ sai chỗ.</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "Chiếc đồng hồ dọc theo kế hoạch",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const NAME = { Switzerland: "Thụy Sĩ (die Schweiz)", Austria: "Áo (Österreich)", Germany: "Đức (Deutschland)", France: "Pháp (Frankreich)", Netherlands: "Hà Lan (die Niederlande)" };
export const PLATES = {
  land: { text: "Trung và Tây Âu dạng phù điêu giấy.", facts: () => [["các quốc gia trên sông Rhine", `${M.COUNTRIES}`]] },
  rhine: { text: "Sông Rhine, từ nguồn ở dãy Alps Thụy Sĩ qua hồ Constance và dọc biên giới Pháp–Đức, băng qua Đức và Hà Lan ra Biển Bắc.", facts: s => [["hiện ở", M.STOPS[M.stopNow(M.U(s, 'map'))].de]] },
  ...Object.fromEntries(["Thụy Sĩ", "Áo", "Đức", "Pháp", "Hà Lan"].map(c => [`c${c}`, { text: `${NAME[c]}: một quốc gia trên sông Rhine.`, facts: () => [['stops', M.STOPS.filter(s => s.has.includes(c)).map(s => s.de).join(', ')]] }])),
  ...Object.fromEntries(M.STOPS.map((s, i) => [`s${i}`, { text: `${s.de} (${s.en}): ${s.what}.`, facts: () => [["các quốc gia được làm sáng", s.has.length ? s.has.join(', ') : "Liechtenstein, quá nhỏ so với các ô của bản đồ"]] }])),
  plays: { text: "Bản ghi âm dọc theo một dải thời gian, phát hai lần: lần đầu (màu xanh) để nắm ý chung, lần thứ hai (màu đỏ) cho chi tiết và thái độ.", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "lần phát thứ hai" : 'first play']]; } },
  radio: { text: "Bản tin âm thanh: một ngôi làng trên núi có nước mùa hè đến từ một sông băng (viết cho Atlas, giọng người Thụy Sĩ).", facts: () => [['lines', `${M.REPORT.length}`]] },
  shares: { text: "Tỉ lệ các chuyến đi bằng xe đạp ở mỗi khu phố, trước (giấy) và sau (xanh lam) khi có đường cao tốc xe đạp (giả định).", facts: () => M.SHARE.map(r => [r.area, `${r.before}% → ${r.after}%`]) },
  left: { text: "Südstadt: tuyến đường không tới đó, nên hầu như không đổi. Lời phàn nàn của bài báo, thể hiện bằng một con số.", facts: () => { const r = M.SHARE.find(x => !x.route); return [[r.area, `${r.before}% → ${r.after}%`]]; } },
  route: { text: "Đường cao tốc xe đạp: rộng, gần như không có đèn giao thông, từ các khu phía bắc đến ga chính.", facts: () => [['length', "12 km"]] },
  ties: { text: "Mỗi luận điểm trong bài báo nối với hàng của biểu đồ chứng minh nó.", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "Một từ lạ (màu đỏ) và các manh mối của nó (màu xanh): nó kéo dài bao lâu, và gây ra điều gì.", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? `${M.CONTEXT.parts.join(' + ')}: ${M.CONTEXT.en}` : '…']]; } },
  wenn: { text: "Một điều kiện có thật. Trong mệnh đề wenn, động từ đi xuống cuối; mệnh đề chiếm vị trí đầu, nên mệnh đề chính bắt đầu bằng động từ của nó.", facts: () => [['', M.REAL.de], ['', M.REAL.en]] },
  hyposi: { text: "Cùng một câu, có thật hoặc giả định: hätten trong điều kiện, würden ở vị trí thứ hai trong kết quả, động từ nguyên mẫu ở cuối.", facts: s => { const h = M.hypoU(M.U(s, 'hypo')).go > 0.5; return [['now', h ? M.HYPO.hypoDe : M.HYPO.realDe]]; } },
  lever: { text: "Lựa chọn của người nói: coi điều kiện là có thể, hay là không phải vậy.", facts: () => [['real', "wenn + hiện tại"], ['hypothetical', "wenn + Konjunktiv II"]] },
  genitive: { text: "Một giới từ đi với sở hữu cách trong văn viết; mạo từ mang cách đó.", facts: s => { const g = M.GEN[M.turn(s, 'gen', M.GEN.length).k]; return [['spoken', `${g.prep} ${g.dat.join(' ')}`], ['written', `${g.prep} ${g.gen.join(' ')}`]]; } },
  connector: { text: "Hai câu, mỗi câu đổi một từ nối. Deshalb chiếm vị trí đầu, nên động từ theo sau nó; weil mở đầu một mệnh đề phụ, nên động từ đi xuống cuối.", facts: () => M.CONN.map(c => [`${c.from} → ${c.to}`, c.rule]) },
  prompt: { text: "Câu hỏi của bài luận: hãy chọn một lập trường về nó.", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "Ba nguồn: một bản tin âm thanh (nghe hai lần), một bài báo ý kiến, một biểu đồ.", facts: () => M.SOURCES.map(s => [s.de, s.name]) },
  claimties: { text: "Ba luận điểm, mỗi luận điểm gắn với các nguồn hỗ trợ nó. Mỗi nguồn được dùng ít nhất một lần.", facts: () => M.CLAIMS.map(c => [c.de, c.srcs.join(' + ')]) },
  paras: { text: "Năm đoạn của bài luận, theo thứ tự.", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `Năm hàng của hướng dẫn chấm điểm, tổng cộng ${M.TOTAL} điểm.`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `${M.MINUTES} phút: bộ đếm ngược ${M.COUNTDOWN} phút, rồi một kế hoạch gợi ý.`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "Đồng hồ đang ở đâu.", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
