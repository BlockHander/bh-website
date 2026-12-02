// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (the report, the article, the essay and its sources) is written for
// Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js). Every
// number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted. The figures for Italian
// emigration (about 14 million departures between 1876 and 1915, the peak years of the great emigration) are ISTAT's
// historical series as the Fondazione Migrantes summarises them.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="it">quartiere</th><th lang="it">prima (min)</th><th lang="it">dopo (min)</th><th lang="it">stazione</th></tr>${M.COMMUTE.map(r => `<tr><td lang="it">${r.quarter}</td><td>${r.before}</td><td>${r.after}</td><td lang="it">${r.cable ? 'sì' : 'no'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="it">Valdora</th><th lang="it">prima della chiusura</th><th lang="it">due anni dopo</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="it">${k}</td><td>${a.toLocaleString('it-IT')}</td><td>${b.toLocaleString('it-IT')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Bối cảnh toàn cầu", sub: "thế giới tự nhiên, sự thay đổi, và bài luận nghị luận",
    body: `
      <p class="lede">Đơn vị cuối hỏi các câu hỏi lớn của thế giới (khí hậu, giao thông, lịch sử, chính sách) đến với các cộng đồng nói tiếng Ý ra sao, và con người làm gì về chúng.</p>
      <p>Các câu hỏi cốt lõi của nó: ${it("In che modo i fenomeni globali incidono sulle comunità italofone?")} và ${it("Qual è il ruolo degli individui nella comprensione e nella risposta ai fenomeni globali?")} (Các hiện tượng toàn cầu ảnh hưởng thế nào đến các cộng đồng nói tiếng Ý, và các cá nhân đóng vai trò gì trong việc hiểu và ứng phó với chúng?)</p>
      <p>Hình vẽ ghim sáu địa điểm, mỗi nơi sáng lên cùng quốc gia chứa nó. Ba nơi thuộc thế giới tự nhiên của Ý, một nơi chung với Thụy Sĩ, và hai nơi ở bên kia đại dương, vì lịch sử nước Ý cũng là lịch sử của sự ra đi: trong làn sóng di cư lớn, từ thập niên 1870 đến Thế chiến thứ nhất, khoảng mười bốn triệu người Ý đã ra đi, nhiều người đến Argentina, Brazil và Hoa Kỳ.</p>
      <ul>${M.PLACES.map(p => `<li>${it(p.it)}: ${p.what}.</li>`).join('')}</ul>
      <p>Các bối cảnh được đề xuất của đơn vị là Giao tiếp toàn cầu, Thế giới tự nhiên, Lịch sử, Chính sách và quy hoạch, và Giao thông. Nó cũng là đơn vị tổng kết của khóa học: nó luyện mọi mục tiêu học tập diễn giải, và mọi kỹ năng mà <b>Argumentative Essay</b> chấm điểm. Nửa sau của chương này xây dựng một bài luận từ các nguồn đến bản nháp cuối.</p>`,
    cam: { target: [ST.map + 2.2, 0, 0.6], az: 0, el: 64, dist: 104 }, lit: 'p0', look: {}, scene: 'map',
    fig: "Sáu địa điểm, trong nước và ngoài nước",
  },
  {
    kicker: '6.1 · audio report', title: "Một bản tin âm thanh, nghe hai lần", sub: "nắm ý chung trước, rồi chi tiết và thái độ",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas on Venice and the ${it("acqua alta")}, the high tides that flood the city (the speaker is hypothetical; the MOSE flood barriers are real and were first raised in 2020):</p>
      ${say(M.REPORT, "Nghe bản tin", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>${p.name}</b> (${p.name === 'first play' ? 'blue' : 'red'} trong hình): ${p.listen}. Các ghi chú như ${p.notes.map(it).join(', ')}.</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${it("Non possiamo fermare il mare. Possiamo però imparare a convivere con lui.")} The tone is neither alarm nor denial but calm realism.</p>
      <p>Note-taking that works in Italian: abbreviate (${it('cmq')} for ${it('comunque')}, ${it('x')} for ${it('per')}, ${it('xché')} for ${it('perché')}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "Hai lần nghe, hai loại ghi chú",
  },
  {
    kicker: '6.2 · article and chart', title: "Bài báo và biểu đồ", sub: "một tuyến cáp treo, bằng lời và bằng số",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Hillside cities climb by cable: Genoa’s funiculars and lifts are part of its public transport. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four quarters to the centre:</p>
      ${commute}
      <p>The figure draws each quarter’s time before (paper) and after (blue), and the cabin climbing behind. One bar barely moves: ${M.COMMUTE.find(r => !r.cable).quarter} (red), the quarter without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.cable, 2.8, -1], az: -10, el: 18, dist: 56 }, lit: 'left', look: {}, scene: 'cable',
    fig: "Khu phố mà cáp treo bỏ sót",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "Kết nối hai nguồn", sub: "một luận điểm trong bài báo, một con số trong biểu đồ",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${it("Secondo l’articolo e il grafico, …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="it">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${it("I quartieri con la stazione ci mettono circa la metà del tempo, ma La Valletta è quasi rimasta com’era: per questo i suoi abitanti si lamentano.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${it("la funivia ha ridotto l’inquinamento")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: "Mỗi luận điểm gắn với con số của nó",
  },
  {
    kicker: '6.4 · words in context', title: "Một từ bạn không biết", sub: "để câu văn tự định nghĩa nó",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${it(M.CONTEXT.words.join(' ').replace(' ,', ','))} The figure lights the clues (blue) around the unknown word (red): ${it("mesi di")} says it lasts a long time, and ${it("razionare l’acqua")} says what it causes. A long period that forces water rationing: <b>${M.CONTEXT.en}</b>.</p>
      <p>Clues to look for:</p>
      <ul>
        <li><b>Cause and effect</b>: ${it("perciò, quindi, così")} link the word to what it does.</li>
        <li><b>Contrast</b>: ${it("ma, bensì, invece")} tell you it means the opposite of something you know.</li>
        <li><b>Word parts</b>: ${it('s-')} or ${it('dis-')} (undo: ${it("scaricare, disfare")}), ${it('-aio')} (a trade: ${it("il fornaio")}), ${it('-tà')} (an abstract noun: ${it("città, libertà")}), ${it("a-, in-")} + adjective + ${it('-ire')} (to become: ${it("peggiorare, invecchiare")}).</li>
        <li><b>Cognates, with care</b>: ${it('l’inquinamento')} is pollution, but ${it('attuale')} means current and ${it("la fabbrica")} is a factory.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 66 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "Các manh mối quanh từ",
  },
  {
    kicker: '6.5 · real conditions', title: "Nếu điều đó xảy ra: se + hiện tại", sub: "những điều kiện có thể thành sự thật",
    body: `
      <p class="lede">Các lập luận dựa trên điều kiện: nếu làm điều này, điều kia sẽ theo sau. Tiếng Ý đánh dấu mức độ khả dĩ của điều kiện bằng thì sau ${it('se')} (${it("il periodo ipotetico")}).</p>
      <p>Một điều kiện <b>có thật</b>, có thể xảy ra, dùng thì hiện tại (hoặc tương lai) sau ${it('se')}, và tương lai, một mệnh lệnh, hoặc hiện tại ở phần kết quả: ${it(M.REAL.words.join(' '))} (${M.REAL.en}) Trong hình, điều kiện (màu xanh) nhô lên, và kết quả (màu đỏ) theo sau.</p>
      <ul>
        <li>${it("Se il governo investe nei treni, le emissioni diminuiranno.")} (tương lai)</li>
        <li>${it("Se vedi della plastica sulla spiaggia, raccoglila.")} (mệnh lệnh)</li>
        <li>${it("Se piove, il fiume cresce.")} (hiện tại: điều luôn xảy ra)</li>
      </ul>
      <p>Tiếng Ý cũng có thể đặt tương lai ở cả hai vế: ${it("Se pioverà, annulleremo la gita.")} Điều nó không bao giờ làm là đặt điều kiện cách sau ${it('se')}: ${it("se pioverebbe")} là một lỗi kinh điển. Trong một bài luận, các điều kiện có thật đưa ra những dự đoán bạn có thể bảo vệ: ${it("Se le città chiudono il centro, l’aria migliorerà.")}</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'realsi', look: {}, scene: 'real',
    fig: "Điều kiện, rồi kết quả của nó",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "Nếu là như vậy: se + giả định imperfetto", sub: "tưởng tượng, đề xuất, hối tiếc",
    body: `
      <p class="lede">Một điều kiện <b>giả định</b>, điều không đúng bây giờ hoặc khó xảy ra, dùng thức giả định imperfetto (${it("congiuntivo imperfetto")}) sau ${it('se')} và điều kiện cách ở phần kết quả.</p>
      <p>Cần gạt trong hình lật một câu từ có thật sang giả định; điều kiện đổi trước, rồi đến kết quả:</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="it">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>Sự việc không đổi; cách người nói nhìn chúng thì đổi. Câu đầu coi việc có thêm xe buýt là một khả năng có thật, câu thứ hai coi đó là thứ thành phố không có.</p>
      <p>Một điều kiện về quá khứ đã không xảy ra dùng thức giả định quá khứ hoàn thành, và điều kiện cách (hiện tại hoặc quá khứ) ở phần kết quả: ${it(M.PAST.it)} (${M.PAST.en})</p>
      <p>Ở bài luận, giả định là cách tự nhiên để đề xuất: ${it("Se le città potenziassero i mezzi pubblici, nessuno avrebbe bisogno dell’auto.")} Nó cũng là một cấu trúc mà hàng kiểm soát ngôn ngữ để ý.</p>`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "Một cần gạt: có thật hay giả định",
  },
  {
    kicker: '6.7 · the imperfect subjunctive', title: "Thức giả định imperfetto", sub: "một quy tắc cho gần như mọi động từ",
    body: `
      <p class="lede">Thức giả định imperfetto được xây trên imperfetto, nên nó có rất ít động từ bất quy tắc riêng.</p>
      <p>Lấy thân của ${it('imperfetto')} (${it("parla-vo, ave-vo, dormi-vo")}) và thêm ${it("-ssi, -ssi, -sse, -ssimo, -ste, -ssero")}. Bảng làm sáng từng ngôi một:</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="it">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="it">${p}</td>${M.VERBS.map(v => `<td lang="it">${M.imperf(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>Các động từ có thân imperfetto dài giữ nguyên: ${it("fare → facevo → facessi")}, ${it("dire → dicevo → dicessi")}, ${it("bere → bevevo → bevessi")}. Các động từ bất quy tắc thật sự rất ít: ${it("essere → fossi")}, ${it("dare → dessi")}, ${it("stare → stessi")}.</p>
      <p>Nơi nó xuất hiện ngoài ${it('se')}:</p>
      <ul>${M.TRIGGERS.map(([w, e]) => `<li>${w}: ${it(e)}</li>`).join('')}</ul>`,
    cam: { target: [ST.imperf, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'conj', look: {}, scene: 'imperf',
    fig: "Ba động từ, từng ngôi một",
  },
  {
    kicker: '6.8 · cohesive devices', title: "Các từ nối", sub: "từ nằm giữa hai ý",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. The essay’s organization row scores them directly.</p>
      <p>In the figure two clauses stay put and the connector between them (red) changes, and with it the relation:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="it">${c.a} <b>${c.c}</b> ${c.b}</td><td>${c.rel}</td></tr>`).join('')}</table>
      <ul>
        <li>${it("Tuttavia")} and ${it('però')} turn against what came before; ${it('invece')} sets two things side by side.</li>
        <li>${it("Sebbene")}, ${it('benché')} and ${it('nonostante')} take the subjunctive (${it("sebbene costi di più")}); ${it("anche se")} takes the indicative (${it("anche se costa di più")}).</li>
        <li>For sequence: ${it("in primo luogo, in secondo luogo, infine")}; to conclude: ${it("in conclusione, insomma")}; to give an example: ${it("per esempio, cioè")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${it('inoltre')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.4], az: 0, el: 42, dist: 54 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "Cùng các mệnh đề, quan hệ khác nhau",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "Đề bài và ba nguồn", sub: "một bản âm thanh, một bài báo, một biểu đồ",
    body: `
      <p class="lede">Argumentative Essay (15% bài thi, 10 điểm, 55 phút) đưa ra một câu hỏi và ba nguồn có quan điểm khác nhau, một trong số đó là âm thanh nghe hai lần. Bạn chọn một lập trường và bảo vệ nó bằng cả ba nguồn.</p>
      <p>Một đề bài luyện tập đầy đủ, theo cách diễn đạt ổn định của bài thi (CED tr. 100), viết riêng cho Atlas (thành phố và các con số của nó là giả định). Đóng cửa một trung tâm lịch sử là một vấn đề của nước Ý: hầu hết các thành phố Ý giữ một ${it('ZTL')}, một ${it("zona a traffico limitato")}, nơi xe riêng cần giấy phép.</p>
      <p lang="it">${M.STABLE} <b>${M.PROMPT}</b></p>
      <p><b>Fonte 1</b>, ${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, "Nghe Fonte 1", 'report', M.LANG, 2)}
      <p><b>Fonte 2</b>, ${M.SOURCES[1].name}:</p>
      <blockquote lang="it">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>Fonte 3</b>, ${M.SOURCES[2].name}:</p>
      ${chart}
      <p>Hãy đọc cả ba nguồn trước khi chọn phe, và ghi chú mỗi nguồn dùng để làm gì: âm thanh cho các giọng nói (một chủ cửa hàng, các bác sĩ, những cư dân lớn tuổi), bài báo cho một phản đối, biểu đồ cho các con số kiểm chứng cả hai.</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "Ba nguồn, chia ra",
  },
  {
    kicker: '6.10 · claims and evidence', title: "Gắn luận điểm với các nguồn", sub: "mỗi nguồn đều được dùng, mỗi luận điểm đều được hỗ trợ",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="it">${c.it}</td><td lang="it">${c.srcs.map(x => `Fonte ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in Italian: ${it("secondo la Fonte 3, …")}; ${it("come afferma l’autore dell’articolo, …")}; ${it("il servizio (Fonte 1) mostra che…")}; a short quotation in ${it('« »')} or a paraphrase. The prompt allows citing by number, title or author.</p>
      <p>Then turn the claims into a position: ${it(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "Mỗi luận điểm gắn với bằng chứng của nó",
  },
  {
    kicker: '6.11 · organizing the essay', title: "Bài luận, từng đoạn một", sub: "một bản nháp cuối hoàn chỉnh",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="it">${p.it}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${it("a patto che…")}, followed by the subjunctive), which the scoring allows; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${it("è vero… tuttavia…")}); the conclusion ends on a hypothetical (${it("Se le città potenziassero…, nessuno dovrebbe…")}).</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "Năm đoạn văn, trải ra",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "Bài luận được chấm thế nào", sub: `${M.TOTAL} ý trong năm hàng`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Two scoring notes change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘it depends…’) can earn the position point, as long as it responds directly to the prompt.</li>
        <li>A response in English earns no position point and nothing for language.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written Italian, counts: final accents (${it("città, perché, più")}), ${it('è')} against ${it('e')}, apostrophes (${it("un’amica, po’, qual è")}), small letters for days, months, languages and nationalities (${it("il lunedì, a maggio, l’italiano, gli argentini")}). Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "Năm hàng, mười điểm",
  },
  {
    kicker: "Kỳ thi · Bài luận nghị luận", title: "55 phút", sub: "đếm ngược, hai lần nghe, lập kế hoạch, viết, rà soát",
    body: `
      <p class="lede">Trong bài thi, bài luận có ${M.MINUTES} phút. Trước khi âm thanh phát, một đồng hồ đếm ngược ${M.COUNTDOWN} phút xuất hiện: hãy đọc đề bài và hai nguồn viết trong lúc chờ.</p>
      <p>Hình vẽ cho một chiếc đồng hồ đi dọc một kế hoạch gợi ý (cách chia của Atlas; chỉ đồng hồ đếm ngược là của College Board):</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} phút</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>Trong lúc đếm ngược, hãy gạch chân ở mỗi nguồn viết một sự kiện bạn có thể dùng và một sự kiện bạn phải đáp lại.</li>
        <li>Dùng hai lần nghe như trang bản tin đã làm: nắm ý chung trước, rồi các chi tiết và thái độ của người nói.</li>
        <li>Lập kế hoạch trên giấy trước khi viết: lập trường trong một câu, ba luận điểm, một nguồn cho mỗi luận điểm, một sự nhượng bộ.</li>
        <li>Hãy viết bằng tiếng Ý ngay từ đầu; dịch từ tiếng Anh tốn thời gian và lộ ra ở hàng kiểm soát ngôn ngữ.</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "Chiếc đồng hồ dọc theo kế hoạch",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Châu Âu và châu Mỹ bằng phù điêu giấy: nước Ý, và các nước nơi người Ý di cư định cư.", facts: () => [["các địa điểm được ghim", `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.it} (${p.en}): ${p.what}.`, facts: () => [['country', p.has.join(' and ')]] }])),
  plays: { text: "Bản ghi âm dọc theo một dải thời gian, phát hai lần: lần đầu (màu xanh) để nắm ý chung, lần thứ hai (màu đỏ) cho chi tiết và thái độ.", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "lần phát thứ hai" : 'first play']]; } },
  radio: { text: "Bản tin âm thanh: Venice, những đợt triều cường và các rào chắn MOSE (viết riêng cho Atlas).", facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: "Số phút từ mỗi khu phố đến trung tâm, trước (màu giấy) và sau (màu xanh) khi có cáp treo (giả định).", facts: () => M.COMMUTE.map(r => [r.quarter, `${r.before} → ${r.after}`]) },
  left: { text: "Khu phố không có ga: hầu như không thay đổi. Lời phàn nàn của bài báo, trong một con số.", facts: () => { const r = M.COMMUTE.find(x => !x.cable); return [[r.quarter, `${r.before} → ${r.after} phút`]]; } },
  cable: { text: "Cáp treo: bốn nhà ga nối các khu phố trên sườn đồi với tàu điện ngầm.", facts: () => [['stations', '4']] },
  ties: { text: "Mỗi luận điểm trong bài báo nối với hàng của biểu đồ chứng minh nó.", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "Một từ lạ (màu đỏ) và các manh mối của nó (màu xanh): nó kéo dài bao lâu, và gây ra điều gì.", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: "Một điều kiện có thật: se + hiện tại, rồi tương lai. Nó có thể xảy ra.", facts: () => [['', M.REAL.en]] },
  hyposi: { text: "Cùng một câu, có thật hay giả định: se + giả định imperfetto, rồi điều kiện cách.", facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: "Lựa chọn của người nói: coi điều kiện là có thể, hay là không phải vậy.", facts: () => [['real', "se + hiện tại"], ['hypothetical', "se + congiuntivo imperfetto"]] },
  conj: { text: "Thức giả định imperfetto: thân của imperfetto cộng -ssi, -ssi, -sse, -ssimo, -ste, -ssero.", facts: s => { const k = M.turn(s, 'imperf', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.imperf(v, k)).join(' · ')]]; } },
  connector: { text: "Một từ nối giữa hai mệnh đề: đổi nó thì quan hệ cũng đổi.", facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: "Câu hỏi của bài luận: hãy chọn một lập trường về nó.", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "Ba nguồn: một bản tin âm thanh (nghe hai lần), một bài báo ý kiến, một biểu đồ.", facts: () => M.SOURCES.map(s => [s.it, s.name]) },
  claimties: { text: "Ba luận điểm, mỗi luận điểm gắn với các nguồn hỗ trợ nó. Mỗi nguồn được dùng ít nhất một lần.", facts: () => M.CLAIMS.map(c => [c.it, c.srcs.join(' + ')]) },
  paras: { text: "Năm đoạn của bài luận, theo thứ tự.", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `Năm hàng của hướng dẫn chấm điểm, tổng cộng ${M.TOTAL} điểm.`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `${M.MINUTES} phút: bộ đếm ngược ${M.COUNTDOWN} phút, rồi một kế hoạch gợi ý.`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "Đồng hồ đang ở đâu.", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
