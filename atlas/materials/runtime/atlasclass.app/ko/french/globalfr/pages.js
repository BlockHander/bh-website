// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="fr">quartier</th><th lang="fr">avant (min)</th><th lang="fr">après (min)</th><th lang="fr">station</th></tr>${M.COMMUTE.map(r => `<tr><td lang="fr">${r.q}</td><td>${r.before}</td><td>${r.after}</td><td lang="fr">${r.tram ? 'oui' : 'non'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="fr">Valmont</th><th lang="fr">avant la fermeture</th><th lang="fr">deux ans après</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="fr">${k}</td><td>${a.toLocaleString('fr-FR')}</td><td>${b.toLocaleString('fr-FR')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "6단원", title: "글로벌 맥락", sub: "자연 세계, 변화, 그리고 논증 에세이",
    body: `
      <p class="lede">마지막 단원은 세계의 큰 문제(기후, 에너지, 교통, 재난, 정책)가 프랑스어권 공동체에 어떻게 닿는지, 그리고 사람들이 그에 대해 무엇을 하는지 묻습니다.</p>
      <p>핵심 질문: ${fr("Comment les phénomènes mondiaux influencent-ils les communautés francophones ?")}와(과) ${fr("Quel rôle les individus jouent-ils dans la compréhension et la réponse aux phénomènes mondiaux ?")}(세계적 현상은 프랑스어권 공동체에 어떤 영향을 미치며, 개인은 그것을 이해하고 대응하는 데 어떤 역할을 하는가?)</p>
      <p>그림은 여섯 곳을 표시하며, 각각 주변 땅과 함께 켜집니다.</p>
      <ul>${M.PLACES.map(p => `<li>${fr(p.fr)} (${p.where}): ${p.what}.</li>`).join('')}</ul>
      <p>이 단원의 권장 맥락은 세계적 소통, 자연 세계, 역사, 정책과 계획, 교통입니다. 또한 이 과목의 마무리이기도 합니다. 모든 해석적 학습 목표와 <b>논증 에세이</b>가 채점하는 모든 기술을 연습합니다. 이 단원의 후반부는 자료에서 최종 원고까지 에세이 하나를 완성합니다.</p>`,
    cam: { target: [ST.map + 3, 0, 0], az: 0, el: 64, dist: 80 }, lit: 'p0', look: {}, scene: 'map',
    fig: "여섯 곳, 하나의 세계",
  },
  {
    kicker: '6.1 · audio report', title: "두 번 들려주는 음성 보도", sub: "먼저 요지, 그다음 세부 내용과 태도",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Senegalese voices (the village is hypothetical; the Great Green Wall is real):</p>
      ${say(M.REPORT, "보도 듣기", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map((p, i) => `<li><b>${p.name}</b>(${i ? 'red' : 'blue'}, 그림에서): ${p.listen}. 메모 예: ${p.notes.map(fr).join(', ')}.</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${fr(M.REPORT.at(-1)[1])} The tone is not despair but resolve: the drought accepted, staying and planting chosen.</p>
      <p>Note-taking that works in French: abbreviate as French students do (${fr('bcp')} for ${fr('beaucoup')}, ${fr('pcq')} for ${fr("parce que")}, ${fr('qqch')} for ${fr("quelque chose")}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "두 번 듣기, 두 가지 메모",
  },
  {
    kicker: '6.2 · article and chart', title: "기사와 도표", sub: "트램 노선을 말과 숫자로",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Trams came back to French-speaking cities as mass transit: Nantes reopened a line in 1985, and Casablanca’s tram opened in 2012. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four quartiers to the center:</p>
      ${commute}
      <p>The figure draws each quartier’s time before (paper) and after (blue), and the tram running its line behind. One bar barely moves: ${fr(M.COMMUTE.find(r => !r.tram).q)} (red), the quartier without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.tram, 1.6, -3], az: -10, el: 38, dist: 54 }, lit: 'left', look: {}, scene: 'tram',
    fig: "트램이 지나친 구역",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "두 자료 연결하기", sub: "기사 속 주장, 차트 속 숫자",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${fr("D’après l’article et le tableau, …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="fr">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${fr("Les quartiers desservis mettent environ deux fois moins de temps, mais les Hauts-de-Brune n’ont presque rien gagné : c’est pourquoi leurs habitants se plaignent.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${fr("le tramway a réduit la pollution")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 44 }, lit: 'ties', look: {}, scene: 'link',
    fig: "각 주장과 이어진 숫자",
  },
  {
    kicker: '6.4 · words in context', title: "모르는 단어", sub: "문장이 정의하게 하기",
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
    fig: "단어 주변의 단서",
  },
  {
    kicker: '6.5 · real conditions', title: "일어날 수 있는 일: si + 현재", sub: "실현될 수 있는 조건",
    body: `
      <p class="lede">논증은 조건 위에서 움직입니다. 이것이 이루어지면 저것이 뒤따릅니다. 프랑스어는 조건이 얼마나 가능한지를 ${fr('si')} 뒤의 시제로 표시합니다.</p>
      <p><b>현실</b> 조건, 즉 일어날 수 있는 조건은 ${fr('si')} 뒤에 현재를 쓰고, 결과에는 미래(또는 명령, 또는 현재)를 씁니다. ${fr(M.REAL.words.join(' '))}(${M.REAL.en}) 그림에서 조건(파란색)이 올라오고 결과(빨간색)가 따라옵니다.</p>
      <ul>
        <li>${fr("Si le gouvernement investit dans les trains, les émissions baisseront.")}(futur)</li>
        <li>${fr(M.SI[0].fr)}(impératif)</li>
        <li>${fr("Si on chauffe la glace, elle fond.")}(présent: 늘 일어나는 일)</li>
      </ul>
      <p>영어 화자가 가장 많이 어기는 규칙: <b>${fr('si')} 바로 뒤에는 절대 미래나 조건법을 쓰지 않는다</b>. ${fr("Si il pleuvra")}와(과) ${fr("si il pleuvrait")}은(는) 둘 다 틀립니다(${fr("si il")}은(는) ${fr('s’il')}로 축약되지만 ${fr("si elle")}은(는) 그렇지 않습니다). 프랑스어는 스페인어와 달리 ${fr('si')} 뒤에 접속법도 쓰지 않습니다. 에세이에서 현실 조건은 옹호할 수 있는 예측을 합니다. ${fr("Si les villes ferment le centre, l’air s’améliorera.")}</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'realsi', look: {}, scene: 'real',
    fig: "조건, 그다음 결과",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "그렇다면: si + 반과거", sub: "상상하고 제안하기",
    body: `
      <p class="lede"><b>가정</b> 조건, 즉 지금은 사실이 아니거나 가능성이 낮은 조건은 ${fr('si')} 뒤에 <b>반과거</b>를 쓰고, 결과에는 <b>조건법 현재</b>를 씁니다. ${fr('si')} 자체 뒤에는 절대 조건법을 쓰지 않습니다.</p>
      <p>그림의 레버는 문장 하나를 현실에서 가정으로 뒤집습니다. 조건이 먼저 바뀌고 결과가 따라 바뀝니다.</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="fr">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>사실은 바뀌지 않았고, 그것을 보는 화자의 관점이 바뀌었습니다. 첫 문장은 버스 증편을 현실적인 가능성으로, 둘째 문장은 도시에 없는 것으로 다룹니다.</p>
      <ul>
        <li><b>반과거</b>: 현재형의 ${fr('nous')} 형태에서 ${fr('-ons')}을(를) 떼고 ${fr("-ais, -ais, -ait, -ions, -iez, -aient")}을(를) 붙입니다(${fr("nous avons → j’avais")}, ${fr("nous finissons → je finissais")}). 불규칙은 ${fr('être')}뿐입니다. ${fr('j’étais')}.</li>
        <li><b>조건법</b>: 미래 어간에 같은 어미를 붙입니다(${fr("laisser → je laisserais")}, ${fr("avoir → j’aurais")}, ${fr("être → je serais")}, ${fr("faire → je ferais")}, ${fr("pouvoir → je pourrais")}).</li>
      </ul>
      <p>에세이에서 가정은 제안하는 자연스러운 방법입니다. ${fr("Si les villes développaient les transports en commun, personne n’aurait besoin de sa voiture.")} 이것은 언어 사용 항목이 눈여겨보는 구조이기도 합니다.</p>`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "레버 하나: 현실 또는 가정",
  },
  {
    kicker: '6.7 · unreal past conditions', title: "그랬다면: si + 대과거", sub: "후회와 뒤늦은 깨달음을 위한 조건법 과거",
    body: `
      <p class="lede">일어나지 않은 과거에 관한 조건은 ${fr('si')} 뒤에 <b>대과거</b>를 쓰고, 결과에는 <b>조건법 과거</b>를 씁니다. ${fr(M.PAST.fr)}(${M.PAST.en})</p>
      <p>세 가지 유형을 나란히 봅니다.</p>
      <table class="data"><tr><th>조건</th><th>si 뒤</th><th>결과절</th><th></th></tr>${M.SI.map(r => `<tr><td>${r.kind}</td><td lang="fr">${r.si}</td><td lang="fr">${r.res}</td><td lang="fr">${r.fr}</td></tr>`).join('')}</table>
      <p>조건법 과거는 ${fr('avoir')}나 ${fr('être')}의 조건법에 과거분사를 붙입니다. 복합과거에서 ${fr('être')}을(를) 쓰는 동사는 여기서도 그것을 쓰고, 그 과거분사는 주어와 일치합니다. 판은 인칭별로 하나씩 켭니다.</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="fr">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="fr">${p}</td>${M.VERBS.map(v => `<td lang="fr">${M.condPast(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>대과거는 조동사의 반과거로 같은 방식으로 만듭니다. ${fr("si nous avions su")}, ${fr("si elle était partie")}. 과거의 원인이 현재에 결과를 낳을 때는 섞어 쓸 수 있습니다. ${fr("Si on avait planté ces arbres il y a vingt ans, il ferait moins chaud aujourd’hui.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'past',
    fig: "동사 둘, 인칭별로 하나씩",
  },
  {
    kicker: '6.8 · cohesive devices', title: "접속사", sub: "두 생각 사이의 말",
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
    fig: "같은 절, 다른 관계",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "문제와 세 자료", sub: "음성, 기사, 차트",
    body: `
      <p class="lede">논증 에세이(시험의 15%, 10점, 55분)는 질문 하나와 서로 다른 견해를 가진 세 자료를 줍니다. 그중 하나는 두 번 들려주는 음성입니다. 입장을 정하고 세 자료를 모두 써서 옹호합니다.</p>
      <p>지시문은 해마다 같은 말로 시작합니다. ${fr(M.INSTR)} Atlas를 위해 쓴 전체 연습 문제입니다(도시와 숫자는 가상입니다).</p>
      <p lang="fr"><b>${M.PROMPT}</b></p>
      <p><b>자료 1</b>, ${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, "자료 1 듣기", 'report', M.LANG, 2)}
      <p><b>자료 2</b>, ${M.SOURCES[1].name}:</p>
      <blockquote lang="fr">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>자료 3</b>, ${M.SOURCES[2].name}:</p>
      ${chart}
      <p>편을 고르기 전에 세 자료를 모두 읽고, 각각의 쓸모를 적어 두세요. 음성은 목소리(제빵사, 의사, 고령 주민)를, 기사는 반론을, 차트는 둘을 시험하는 숫자를 줍니다.</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "펼쳐 놓은 세 자료",
  },
  {
    kicker: '6.10 · claims and evidence', title: "주장을 자료에 연결하기", sub: "모든 자료를 쓰고, 모든 주장을 뒷받침하기",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="fr">${c.fr}</td><td>${c.srcs.map(x => `Source ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in French: ${fr("selon la Source 3, …")}; ${fr("comme l’affirme l’auteur de l’article, …")}; ${fr("le reportage (Source 1) montre que…")}; a short quotation in ${fr('« … »')} or a paraphrase. The CED allows citing by title, author or source number.</p>
      <p>Then turn the claims into a position: ${fr(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "각 주장과 이어진 근거",
  },
  {
    kicker: '6.11 · organizing the essay', title: "문단별로 본 에세이", sub: "완성된 최종 원고의 예",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="fr">${p.fr}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${fr("à condition de…")}), which the scoring notes allow; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${fr("certes… cependant…")}); the conclusion ends on a hypothetical (${fr("Si les villes développaient…, personne ne devrait…")}).</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "펼쳐 놓은 다섯 문단",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "에세이는 어떻게 채점되는가", sub: `다섯 항목, ${M.TOTAL}점`,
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
    fig: "다섯 항목, 10점",
  },
  {
    kicker: "시험 · 논증 에세이", title: "55분", sub: "카운트다운, 두 번 듣기, 계획, 쓰기, 고쳐 쓰기",
    body: `
      <p class="lede">시험에서 에세이는 ${M.MINUTES}분입니다. 음성이 나오기 전에 ${M.COUNTDOWN}분 카운트다운이 나타나며, 기다리는 동안 문제와 글로 된 두 자료를 읽습니다(${fr("Lisez les instructions, le sujet de l’essai et les sources écrites en attendant le début de l’audio.")}).</p>
      <p>그림은 시계를 제안된 계획을 따라 움직입니다(분배는 Atlas의 것이고, 카운트다운만 College Board의 것입니다).</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min}분</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>카운트다운 동안 글로 된 각 자료에서 쓸 수 있는 사실 하나와 반박해야 할 사실 하나에 밑줄을 치세요.</li>
        <li>두 번 듣기는 보도 페이지에서 하던 대로 하세요. 먼저 요지, 그다음 세부 내용과 화자의 태도입니다.</li>
        <li>쓰기 전에 종이에 계획하세요. 한 문장의 입장, 세 주장, 각각의 자료, 양보 하나.</li>
        <li>처음부터 프랑스어로 쓰세요. 영어에서 번역하면 시간이 들고 언어 사용 항목에서 드러납니다.</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "계획을 따라 움직이는 시계",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "종이 부조로 만든 대서양 세계: 유럽, 아프리카, 아메리카.", facts: () => [["표시한 장소", `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.fr} (${p.en}): ${p.what}.`, facts: () => [['where', p.where]] }])),
  plays: { text: "시간 띠를 따라 두 번 재생되는 녹음: 첫 번째 듣기(파란색)는 요지, 두 번째 듣기(빨간색)는 세부 내용과 태도.", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "두 번째 듣기" : "첫 번째 듣기"]]; } },
  radio: { text: "음성 보도: 사헬의 한 마을과 그 텃밭(Atlas를 위해 쓴 글, 세네갈 사람들의 목소리).", facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: "구역별로 중심까지 걸리는 시간(분): 트램 이전(종이색)과 이후(파란색)(가상).", facts: () => M.COMMUTE.map(r => [r.q, `${r.before} → ${r.after}`]) },
  left: { text: "Les Hauts-de-Brune: 역이 없어서 거의 변화가 없음. 기사의 불만을 숫자로 나타낸 것.", facts: () => { const r = M.COMMUTE.find(x => !x.tram); return [[r.q, `${r.before} → ${r.after}분`]]; } },
  tram: { text: "북쪽 구역들을 철도역과 잇는 트램 노선.", facts: () => [['stations', `${M.STATIONS}`]] },
  ties: { text: "기사의 각 주장이 그것을 뒷받침하는 차트의 행과 이어짐.", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "모르는 단어(빨간색)와 그 단서(파란색): 얼마나 오래 가는지, 무엇을 일으키는지.", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: "현실 조건: si + présent, 그다음 futur. 일어날 수 있음.", facts: () => [['', M.REAL.en]] },
  hyposi: { text: "같은 문장의 현실과 가정: si + imparfait, 그다음 conditionnel.", facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: "화자의 선택: 조건을 가능한 것으로 볼 것인가, 그렇지 않은 것으로 볼 것인가.", facts: () => [['real', "si + présent"], ['hypothetical', "si + imparfait"]] },
  conj: { text: "조건법 과거: 조건법의 avoir 또는 être, 그다음 과거분사(être일 때는 일치).", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.condPast(v, k)).join(' · ')]]; } },
  connector: { text: "두 절 사이의 연결어: 바꾸면 관계가 바뀝니다.", facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: "에세이 문제: 이에 대해 입장을 정하세요.", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "세 자료: 음성 보도(두 번 들려줌), 의견 기사, 차트.", facts: () => M.SOURCES.map(s => [s.fr, s.name]) },
  claimties: { text: "세 주장, 각각 그것을 뒷받침하는 자료와 이어짐. 모든 자료를 적어도 한 번 사용.", facts: () => M.CLAIMS.map(c => [c.fr, c.srcs.join(' + ')]) },
  paras: { text: "에세이의 다섯 문단, 순서대로.", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `채점 지침의 다섯 항목, 모두 ${M.TOTAL}점.`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `${M.MINUTES}분: ${M.COUNTDOWN}분 카운트다운, 그다음 제안된 계획.`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "시계의 현재 위치.", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
