// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST, mapX, mapZ } from './world.js';
import { listen } from '/ko/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const shares = `<table class="data"><tr><th lang="de">Stadtteil</th><th lang="de">vorher</th><th lang="de">nachher</th><th lang="de">Radschnellweg</th></tr>${M.SHARE.map(r => `<tr><td lang="de">${r.area}</td><td>${r.before}%</td><td>${r.after}%</td><td lang="de">${r.route ? 'ja' : 'nein'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="de">Testabschnitt Wendburg</th><th lang="de">vor dem Tempolimit</th><th lang="de">zwei Jahre danach</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="de">${k}</td><td>${a}</td><td>${b}</td></tr>`).join('')}</table>`;
const R = M.REAL, H = M.HYPO;

export const PAGES = [
  {
    kicker: "6단원", title: "글로벌 맥락", sub: "강 하나, 나라 여섯, 그리고 논증 에세이",
    body: `
      <p class="lede">마지막 단원은 세계의 큰 문제들(기후, 교통, 역사, 정책)이 독일어권 공동체에 어떻게 닿는지, 그리고 사람들이 그에 대해 무엇을 하는지를 묻습니다.</p>
      <p>CED가 제시한 핵심 질문: ${de("Wie wirken sich globale Phänomene auf deutschsprachige Regionen aus?")}와 ${de("Welche Rolle können individuelle Personen beim Verstehen von und im Umgang mit globalen Phänomenen spielen?")}(세계적 현상은 독일어권 지역에 어떤 영향을 미치며, 개인은 그것을 이해하고 대응하는 데 어떤 역할을 할 수 있는가?)</p>
      <p>그림은 국경을 넘는 한 가지를 따라갑니다. ${de("der Rhein")}, 곧 라인강이 ${M.COUNTRIES}개 나라를 지나갑니다.</p>
      <ul>${M.STOPS.map(s => `<li>${de(s.de)}: ${s.what}.</li>`).join('')}</ul>
      <p>이 강은 그 자체로 하나의 세계적 맥락입니다. 알프스 빙하에서 오는 물, 스위스와 바다 사이에서 물건을 나르는 배, 강을 따라 그어진 국경이 그렇습니다. 이 단원에서 권장하는 맥락은 세계적 소통, 자연 세계, 역사, 정책과 계획, 교통입니다.</p>
      <p>이 장은 과목의 마무리이기도 합니다. 모든 해석 학습 목표와 <b>논증 에세이</b>가 채점하는 모든 기능을 연습합니다. 이 장의 후반부는 출처에서 최종 초고까지 에세이 한 편을 만들어 갑니다.</p>
    `,
    cam: { target: [mapX(7), 0, mapZ(49.4)], az: 0, el: 62, dist: 100 }, lit: 'rhine', look: {}, scene: 'map',
    fig: "알프스에서 바다까지, 라인강",
  },
  {
    kicker: '6.1 · audio report', title: "두 번 들려주는 음성 보도", sub: "먼저 요지, 그다음 세부 내용과 태도",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Swiss voices (the village is hypothetical; the shrinking of Swiss glaciers is real and measured every year):</p>
      ${say(M.REPORT, "보도 듣기", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>${p.name}</b>(${p.name === 'first play' ? 'blue' : 'red'}, 그림에서): ${p.listen}. 메모 예: ${p.notes.map(de).join(', ')}.</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${de("Das Eis können wir nicht auf den Berg zurückbringen. Aber wir können entscheiden, wie wir ohne es leben.")} The tone is not despair but resolve: the loss accepted, the response chosen.</p>
      <p>Two things to expect from Swiss speakers: the written standard has no ${de('ß')} (${de("Grossvater")}, not ${de("Großvater")}), and Swiss Standard German has its own words (${de("das Velo")} for the bicycle). The grandfather’s words come as reported speech, ${de("der Gletscher sei unser Wasserspeicher")}: the Konjunktiv I (${de('sei')}) marks what someone else said.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "두 번 듣기, 두 가지 메모",
  },
  {
    kicker: '6.2 · article and chart', title: "기사와 도표", sub: "자전거 고속도로를 말과 숫자로",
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
    fig: "노선이 닿지 않은 구역",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "두 자료 연결하기", sub: "기사 속 주장, 차트 속 숫자",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${de("Laut dem Artikel und der Grafik …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="de">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone: ${de("In den Stadtteilen mit Radschnellweg fahren mehr als doppelt so viele Menschen Rad, aber in der Südstadt hat sich fast nichts verändert: Deshalb sind die Leute dort unzufrieden.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${de("Der Radschnellweg hat die Luft verbessert")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: "각 주장과 이어진 숫자",
  },
  {
    kicker: '6.4 · words in context', title: "모르는 단어", sub: "문장과 단어의 부분이 그 뜻을 정하게 하기",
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
    fig: "단어 주변의 단서",
  },
  {
    kicker: '6.5 · real conditions', title: "일어날 수 있는 일: wenn + 현재", sub: "그리고 동사가 가는 곳",
    body: `
      <p class="lede">논증은 조건 위에서 움직입니다. 이것을 하면 저것이 따릅니다. 독일어에서는 조건이 동사의 위치도 옮기며, 그림은 두 가지 이동을 모두 보여 줍니다.</p>
      <p>평범한 두 문장에서 시작합니다. ${de(R.plainDe)} ${de('wenn')}로 이으면:</p>
      <p>${de(R.de)}(${R.en})</p>
      <ul>
        <li><b>wenn절에서는 동사가 끝으로 갑니다</b>(파랑). ${de("wenn es morgen regnet")}. ${de("Wenn")}은 ${de("weil, dass, obwohl")}처럼 종속 접속사입니다.</li>
        <li><b>그러면 wenn절 전체가 문장의 첫 번째 요소로 셈</b>하므로, 주절은 동사(빨강)로 시작하여 동사가 두 번째에 옵니다. ${de("…, sagen wir den Ausflug ab")}이고, ${de("…, wir sagen den Ausflug ab")}은 안 됩니다.</li>
        <li>분리 접두사는 끝에 남습니다. ${de('absagen')} → ${de("sagen … ab")}.</li>
      </ul>
      <p>일어날 수 있는 실제 조건은 양쪽 모두 현재형을 씁니다(또는 ${de('werden')}를 쓴 미래형, 또는 명령문). ${de("Wenn die Stadt mehr Radwege baut, fahren mehr Menschen Rad.")} ${de("Wenn du Müll im Wald siehst, nimm ihn mit.")} 에세이에서는 실제 조건이 옹호할 수 있는 예측을 만듭니다.</p>
    `,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 50 }, lit: 'wenn', look: {}, scene: 'real',
    fig: "두 절이 하나가 됩니다",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "만약 그렇다면: 접속법 2식", sub: "hätte, wäre, würde",
    body: `
      <p class="lede">지금은 사실이 아니거나 가능성이 낮은 <b>가정</b> 조건은 접속법 2식을 씁니다. ${de('hätte')}, ${de('wäre')}, 또는 ${de('würde')} + 부정사입니다.</p>
      <p>레버는 한 문장을 실제에서 가정으로 뒤집습니다. 조건절의 동사가 바뀌고, 결과절에서는 ${de('würden')}가 두 번째 자리를 차지하며 부정사(빨강)는 맨 끝으로 갑니다.</p>
      <table class="data"><tr><td lang="de">${H.realDe}</td><td>${H.realEn}</td></tr><tr><td lang="de">${H.hypoDe}</td><td>${H.hypoEn}</td></tr></table>
      <p>사실은 바뀌지 않았고, 바뀐 것은 그것을 보는 화자의 관점입니다. 알아 둘 형태는 다음과 같습니다.</p>
      <table class="data"><tr><th></th>${M.KII.map(v => `<th lang="de">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="de">${p}</td>${M.KII.map(v => `<td lang="de">${v.forms[r]}</td>`).join('')}</tr>`).join('')}</table>
      <p>${de("würde sein")}나 ${de("würde haben")} 대신 ${de('wäre')}와 ${de('hätte')}을 쓰고, 다른 대부분의 동사에는 ${de('würde')} + 부정사를 씁니다. 화법 조동사에는 고유한 형태가 있습니다. ${M.MODALS.map(([a, b]) => `${de(a)} → ${de(b)}`).join(', ')}.</p>
      <p>일어나지 않은 과거에 대한 조건: ${de('hätte')} 또는 ${de('wäre')} + 과거분사입니다. ${de(M.PAST.de)}(${M.PAST.en})</p>
      <p>에세이에서 접속법 2식은 제안하고 그것을 공손하게 말하는 자연스러운 방법입니다. ${de("Es wäre sinnvoll, …")}, ${de("Die Regierung sollte …")}, ${de("Man könnte …")}.</p>
    `,
    cam: { target: [ST.hypo - 0.5, 0.6, 0.4], az: 0, el: 40, dist: 82 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "레버 하나: 현실 또는 가정",
  },
  {
    kicker: '6.7 · the genitive in formal writing', title: "속격", sub: "wegen des Regens, trotz der Kosten",
    body: `
      <p class="lede">독일어에는 격이 네 가지 있고, 속격은 듣기보다 읽을 일이 훨씬 많은 격입니다. 격식체 글과 에세이는 몇몇 전치사 뒤에서 속격을 기대합니다.</p>
      <p>일상 대화에서 많은 독일인은 ${de("wegen dem Regen")}(3격)라고 말합니다. 글에서는 ${de("wegen des Regens")}, 즉 속격입니다. 그림은 구마다 말에서 글로 뒤집어 보이며, 관사 타일(빨강)이 격을 나타냅니다.</p>
      <table class="data">${M.GEN.map(g => `<tr><td lang="de">${g.prep} ${g.dat.join(' ')}</td><td lang="de">${g.prep} ${g.gen.join(' ')}</td><td>${g.en}</td></tr>`).join('')}</table>
      <p>속격 관사:</p>
      <table class="data">${M.ARTICLES.map(([g, e, r]) => `<tr><td>${g}</td><td lang="de">${e}</td><td>${r}</td></tr>`).join('')}</table>
      <ul>
        <li>속격을 취하는 전치사: ${de('wegen')}(~ 때문에), ${de('trotz')}(~에도 불구하고), ${de('während')}(~ 동안), ${de('statt')}(~ 대신), ${de("innerhalb, außerhalb")}(~ 안에, ~ 밖에), ${de('aufgrund')}(~에 근거하여).</li>
        <li>속격은 소유도 나타냅니다. ${de("die Ufer des Rheins")}(라인강의 강둑), ${de("die Zukunft der Städte")}.</li>
        <li>남성과 중성 명사는 ${de('-s')}를 붙입니다(s, ß, z 뒤에서는 ${de('-es')}, 예: ${de("des Flusses")}).</li>
      </ul>
      <p>에세이에서는 올바른 속격(${de("trotz der hohen Kosten")}) 한두 개가 언어 구사력 항목이 찾는 다양한 구조를 보여 줍니다.</p>
    `,
    cam: { target: [ST.gen, 0.6, 0.4], az: 0, el: 42, dist: 30 }, lit: 'genitive', look: {}, scene: 'gen',
    fig: "말로는 여격, 글로는 속격",
  },
  {
    kicker: '6.8 · cohesive devices', title: "접속어와 동사", sub: "세 종류, 세 가지 어순",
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
    fig: "접속어가 동사를 옮깁니다",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "문제와 세 자료", sub: "Hörtext, Artikel, Infografik",
    body: `
      <p class="lede">논증 에세이(시험의 15%, 10점, 55분)는 질문 하나와 서로 다른 견해를 가진 세 자료를 줍니다. 그중 하나는 두 번 들려주는 오디오입니다. 입장을 정하고 세 자료를 모두 써서 옹호합니다.</p>
      <p>CED의 형식으로 Atlas를 위해 쓴 전체 연습 문제입니다(시험 구간과 그 숫자는 가상입니다. 아우토반의 많은 구간에 일반 속도 제한이 없고 권장 속도 130 km/h만 있는 것은 사실입니다).</p>
      <p lang="de">${M.INSTR} <b>${M.PROMPT}</b></p>
      <p><b lang="de">${M.SOURCES[0].de}</b>, ${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, "Quellenmaterial 1 듣기", 'report', M.LANG, 2)}
      <p><b lang="de">${M.SOURCES[1].de}</b>, ${M.SOURCES[1].name}:</p>
      <blockquote lang="de">${M.ESSAY_ARTICLE}</blockquote>
      <p><b lang="de">${M.SOURCES[2].de}</b>, ${M.SOURCES[2].name}:</p>
      ${chart}
      <p>입장을 정하기 전에 세 자료를 모두 읽고 각각의 용도를 적어 두세요. 오디오는 목소리(통근자, 경찰, 자동차 클럽)를, 기사는 반대 의견을, 도표는 두 쪽을 모두 검증하는 숫자를 줍니다.</p>
    `,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "펼쳐 놓은 세 자료",
  },
  {
    kicker: '6.10 · claims and evidence', title: "주장을 자료에 연결하기", sub: "모든 자료를 쓰고, 모든 주장을 뒷받침하기",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="de">${c.de}</td><td>${c.srcs.map(x => `Quelle ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in German: ${de("laut Quelle 3 …")} or ${de("laut der Infografik …")}; ${de("wie der Artikel (Quelle 2) betont, …")}; ${de("im Hörtext berichtet die Polizei, dass …")}; a short quotation in ${de('„…“')}, or a paraphrase. The CED allows citing by title, author or source number.</p>
      <p>Then turn the claims into a position: ${de(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "각 주장과 이어진 근거",
  },
  {
    kicker: '6.11 · organizing the essay', title: "문단별로 본 에세이", sub: "완성된 최종 원고의 예",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="de">${p.de}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${de("wenn der Staat gleichzeitig …")}), which the scoring notes allow; every body paragraph opens with its claim (${de("Erstens, Zweitens")}) and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${de("Es stimmt zwar, dass … Trotzdem …")}); the conclusion ends on a Konjunktiv II (${de("Wenn der Staat … investieren würde, müsste niemand …")}). It also reports speech in the Konjunktiv I (${de("er komme kaum später an")}), as German newspapers do.</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "펼쳐 놓은 다섯 문단",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "에세이는 어떻게 채점되는가", sub: `다섯 항목, ${M.TOTAL}점`,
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
    fig: "다섯 항목, 10점",
  },
  {
    kicker: "시험 · 논증 에세이", title: "55분", sub: "카운트다운, 두 번 듣기, 계획, 쓰기, 고쳐 쓰기",
    body: `
      <p class="lede">시험에서 에세이 시간은 ${M.MINUTES}분입니다. 오디오가 나오기 전에 ${M.COUNTDOWN}분 카운트다운이 나타나며, 안내문은 독일어로 기다리는 동안 안내문과 문제와 글 자료를 읽으라고 합니다(${de("Lesen Sie die Anweisungen, das Aufsatzthema und die schriftlichen Quellenmaterialien, während Sie auf den Beginn des Hörtextes warten.")}).</p>
      <p>그림은 시계가 제안된 계획을 따라 걷는 모습을 보여 줍니다(시간 배분은 Atlas의 것이고, 카운트다운만 College Board의 것입니다).</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min}분</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>카운트다운 동안 글 자료마다 활용할 수 있는 사실 하나와 반박해야 할 사실 하나를 표시하세요.</li>
        <li>두 번 듣는 기회를 보도 쪽에서 한 것처럼 쓰세요. 먼저 큰 줄거리, 그다음 세부 내용과 화자의 태도입니다.</li>
        <li>쓰기 전에 종이에 계획하세요. 한 문장의 입장, 세 가지 주장, 각각의 자료, 하나의 양보입니다.</li>
        <li>처음부터 독일어로 쓰세요. 영어에서 번역하면 시간이 들고 영어 어순이 남아서 동사가 엉뚱한 자리에 가게 됩니다.</li>
      </ul>
    `,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "계획을 따라 움직이는 시계",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const NAME = { Switzerland: "스위스(die Schweiz)", Austria: "오스트리아(Österreich)", Germany: "독일(Deutschland)", France: "프랑스(Frankreich)", Netherlands: "네덜란드(die Niederlande)" };
export const PLATES = {
  land: { text: "종이 부조로 만든 중부와 서부 유럽.", facts: () => [["라인강 유역 나라들", `${M.COUNTRIES}`]] },
  rhine: { text: "스위스 알프스의 발원지에서 보덴호를 지나 프랑스와 독일의 국경을 따라 흐르다가 독일과 네덜란드를 가로질러 북해로 가는 라인강.", facts: s => [["현재 위치", M.STOPS[M.stopNow(M.U(s, 'map'))].de]] },
  ...Object.fromEntries(["스위스", "오스트리아", "독일", "프랑스", "네덜란드"].map(c => [`c${c}`, { text: `${NAME[c]}: 라인강 유역의 나라.`, facts: () => [['stops', M.STOPS.filter(s => s.has.includes(c)).map(s => s.de).join(', ')]] }])),
  ...Object.fromEntries(M.STOPS.map((s, i) => [`s${i}`, { text: `${s.de} (${s.en}): ${s.what}.`, facts: () => [["밝혀진 나라", s.has.length ? s.has.join(', ') : "리히텐슈타인은 지도 타일에 올리기에는 너무 작습니다"]] }])),
  plays: { text: "시간 띠를 따라 두 번 재생되는 녹음: 첫 번째 듣기(파란색)는 요지, 두 번째 듣기(빨간색)는 세부 내용과 태도.", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "두 번째 듣기" : 'first play']]; } },
  radio: { text: "오디오 보도: 여름 물을 빙하에서 얻던 산골 마을(Atlas를 위해 씀, 스위스 사람들의 목소리).", facts: () => [['lines', `${M.REPORT.length}`]] },
  shares: { text: "구역마다 자전거 이용 비율, 자전거 고속도로 전(종이)과 후(파랑)(가상).", facts: () => M.SHARE.map(r => [r.area, `${r.before}% → ${r.after}%`]) },
  left: { text: "쥐트슈타트: 노선이 닿지 않아 변화가 거의 없습니다. 기사의 불만을 숫자로 나타냈습니다.", facts: () => { const r = M.SHARE.find(x => !x.route); return [[r.area, `${r.before}% → ${r.after}%`]]; } },
  route: { text: "자전거 고속도로: 폭이 넓고 신호등이 거의 없으며 북쪽 구역에서 중앙역까지 이어집니다.", facts: () => [['length', "12 km"]] },
  ties: { text: "기사의 각 주장이 그것을 뒷받침하는 차트의 행과 이어짐.", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "모르는 단어(빨간색)와 그 단서(파란색): 얼마나 오래 가는지, 무엇을 일으키는지.", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? `${M.CONTEXT.parts.join(' + ')}: ${M.CONTEXT.en}` : '…']]; } },
  wenn: { text: "실제 조건. wenn절에서는 동사가 끝으로 가고, 이 절이 첫 자리를 채우므로 주절은 동사로 시작합니다.", facts: () => [['', M.REAL.de], ['', M.REAL.en]] },
  hyposi: { text: "같은 문장의 실제와 가정. 조건절에는 hätten, 결과절에는 두 번째 자리에 würden, 부정사는 맨 끝입니다.", facts: s => { const h = M.hypoU(M.U(s, 'hypo')).go > 0.5; return [['now', h ? M.HYPO.hypoDe : M.HYPO.realDe]]; } },
  lever: { text: "화자의 선택: 조건을 가능한 것으로 볼 것인가, 그렇지 않은 것으로 볼 것인가.", facts: () => [['real', "wenn + 현재"], ['hypothetical', "wenn + 접속법 2식"]] },
  genitive: { text: "글에서 속격을 취하는 전치사. 관사가 격을 나타냅니다.", facts: s => { const g = M.GEN[M.turn(s, 'gen', M.GEN.length).k]; return [['spoken', `${g.prep} ${g.dat.join(' ')}`], ['written', `${g.prep} ${g.gen.join(' ')}`]]; } },
  connector: { text: "두 문장, 각각 접속어 하나를 바꿈. Deshalb은 첫 자리를 차지하므로 동사가 그 뒤에 오고, weil은 종속절을 시작하므로 동사가 맨 끝에 갑니다.", facts: () => M.CONN.map(c => [`${c.from} → ${c.to}`, c.rule]) },
  prompt: { text: "에세이 문제: 이에 대해 입장을 정하세요.", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "세 자료: 음성 보도(두 번 들려줌), 의견 기사, 차트.", facts: () => M.SOURCES.map(s => [s.de, s.name]) },
  claimties: { text: "세 주장, 각각 그것을 뒷받침하는 자료와 이어짐. 모든 자료를 적어도 한 번 사용.", facts: () => M.CLAIMS.map(c => [c.de, c.srcs.join(' + ')]) },
  paras: { text: "에세이의 다섯 문단, 순서대로.", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `채점 지침의 다섯 항목, 모두 ${M.TOTAL}점.`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `${M.MINUTES}분: ${M.COUNTDOWN}분 카운트다운, 그다음 제안된 계획.`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "시계의 현재 위치.", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
