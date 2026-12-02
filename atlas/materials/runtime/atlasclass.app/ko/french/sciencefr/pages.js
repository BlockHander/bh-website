// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the interview, the instructions, the essay)
// is written for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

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
    kicker: "4장", title: "과학과 기술", sub: "문맥 속 단어, 연결된 자료, 그리고 에세이",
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
    fig: "하나의 입장 아래 세 개의 자료",
  },
  {
    kicker: '4.1 · words in context', title: "문맥으로 단어 알아내기", sub: "이웃 단어로 모르는 단어 읽어내기",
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
    fig: "이웃 단어가 그 단어를 알려 준다",
  },
  {
    kicker: '4.2 · word formation', title: "단어 분해하기", sub: "접두사, 어근, 어미",
    body: `
      <p class="lede">기술 분야 프랑스어는 한 번 배우면 어디서나 읽을 수 있는 부품으로 만들어져 있습니다.</p>
      <p>그림은 세 단어를 나눕니다. 접두사는 빨강, 어근은 파랑입니다.</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>이 단원의 읽기 자료에서 가장 많이 쓰이는 부품:</p>
      ${table(M.AFFIX, ['part', 'means', "예를 들면"])}
      <p>두 가지 참고. 부사 어미 ${fr('-ment')}는 여성형 형용사에 붙지만(${fr('lente')} → ${fr('lentement')}), 동사 어간에 붙은 ${fr('-ment')}는 명사를 만듭니다(${fr('développer')} → ${fr("le développement")}). 그리고 ${fr('réutilisable')}처럼 처음 보는 단어는 ${fr('ré-')}(다시) + ${fr('utilis-')}(사용) + ${fr('-able')}로 분해됩니다. 재사용 가능한. 앞 페이지의 문맥 단서와 함께라면 대부분의 새 단어는 스스로 뜻을 드러냅니다.</p>
    `,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: "접두사, 어근, 어미",
  },
  {
    kicker: '4.3 · cognates', title: "동족어와 faux amis", sub: "영어와 닮은 단어가 도움이 될 때와 속일 때",
    body: `
      <p class="lede">프랑스어와 영어는 수천 개의 단어를 공유하며, 대부분 라틴어와 1066년 이후 영국에서 쓰인 프랑스어를 통해 들어왔습니다. 대부분의 동족어는 도움이 되지만, ${fr("faux amis")}(가짜 친구)는 오해하게 만듭니다.</p>
      <p>그림에서 각 프랑스어 단어는 영어와 닮은 단어에 연결됩니다. 진짜 동족어는 파랑, 가짜는 빨강으로 바뀌며 실제 뜻이 표시됩니다.</p>
      ${table(M.COGNATES.map(c => [c.fr, c.looks, c.means]), ["프랑스", "닮은 영어 단어", 'means'])}
      <p>계속 나오는 faux amis:</p>
      ${table(M.FALSE)}
      <p>시험에서 오답 선택지는 흔히 faux ami입니다. 본문이 “현재”라는 뜻인데 ${fr('actuellement')}를 “actually”로 읽는 선택지가 그 예입니다. 동족어 때문에 문장이 이상해지면 다른 뜻을 시험해 보세요.</p>
    `,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "진짜와 가짜 닮은꼴",
  },
  {
    kicker: '4.4 · article and chart', title: "기사와 도표 연결하기", sub: "같은 사실을 말과 숫자로",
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
    fig: "문장과 연결된 막대",
  },
  {
    kicker: '4.5 · the interview', title: "인터뷰 듣기", sub: "질문과 답, 서로 이어서",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Belgian voices (the engineer and her network are hypothetical; the floods of July 2021 in the Vesdre valley are real):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "인터뷰 듣기", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (people warned too late, ${fr("quand l’eau était déjà dans la rue")}) explains the invention.</li>
        <li>The invention (${fr("des capteurs qui mesurent le niveau de l’eau")}) answers the problem.</li>
        <li>The cost question leads to the solution for small towns: ${fr("les communes les partagent")}.</li>
      </ul>
      <p>Belgian French you will hear: ${fr('septante')} (70) and ${fr('nonante')} (90) where France says ${fr('soixante-dix')} and ${fr('quatre-vingt-dix')}, and ${fr("un GSM")} for a cell phone (${fr("un portable")} in France, ${fr("un cellulaire")} in Québec, ${fr("un natel")} in Switzerland). The exam draws its audio from across the French-speaking world.</p>
      <p>Questions to expect: ${fr("Pourquoi l’ingénieure a-t-elle créé ce réseau ?")} (cause), ${fr("Comment résout-elle le problème du coût ?")} (connection), and one that goes beyond: ${fr("Quelle question serait appropriée pour continuer l’interview ?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "질문, 답, 질문, 답",
  },
  {
    kicker: '4.6 · instructional guidance', title: "지시와 조언", sub: "단계를 듣고, 단계를 말하기",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in a Québec voice:</p>
      ${listen(M.STEPS.map(s => ['A', s.fr]), { lang: M.STEPS_LANG, label: "지시 듣기", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.fr))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${fr("Que faut-il faire en premier ?")} or ${fr("Qu’est-ce que l’enregistrement conseille de NE PAS faire ?")} Listen for sequence words: ${fr('d’abord')}, ${fr('ensuite')}, ${fr('puis')}, ${fr('enfin')}, ${fr("avant de")}, ${fr("dès que")} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${fr("Je te conseille de…")}, ${fr("Il vaut mieux que…")} (+ subjunctive), ${fr("Tu devrais…")} (you should), ${fr("Si j’étais toi, …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "다섯 단계, 순서대로",
  },
  {
    kicker: '4.7 · the imperative', title: "명령법", sub: "tu, nous, vous, 긍정과 부정",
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
    fig: "명령 네 행",
  },
  {
    kicker: '4.8 · the subjunctive', title: "il faut que 뒤의 접속법", sub: "트리거가 절을 뒤집는다",
    body: `
      <p class="lede">어떤 동사와 표현은 스위치를 누릅니다. 그 뒤에 오는 절의 동사가 접속법이 됩니다.</p>
      <p>그림에는 레버가 네 개 있습니다. 세 개는 내려가고 절의 동사가 ${fr(M.CLAUSE.ind)}에서 ${fr(M.CLAUSE.subj)}로 바뀝니다(빨강). 네 번째는 꺼진 채로 동사는 직설법 그대로입니다(파랑).</p>
      ${table(M.TRIG.map(t => [`${t.fr} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li><b>트리거</b>: 이 단원에서는 필요(${fr("il faut que, il est nécessaire que")}), 권고와 요청(${fr("recommander, conseiller, demander que")}), 소망(${fr("vouloir, souhaiter, préférer que")}), 판단(${fr("il est important, il vaut mieux que")})입니다.</li>
        <li><b>주어가 둘.</b> 스위치는 절에 새 주어가 있을 때만 작동합니다. ${fr("Je veux que tu éteignes ton portable")} 하지만 ${fr("Je veux éteindre mon portable")}.</li>
        <li><b>사실은 직설법 그대로</b>: ${fr("il est vrai que")}, ${fr("je sais que")}. ${fr("espérer que")}도 마찬가지입니다. ${fr("J’espère que tu viens")}, 스페인어를 아는 사람에게는 함정입니다.</li>
      </ul>
      <p>만드는 법: 현재의 ${fr('ils')} 형태에서 <i>-ent</i>를 떼고 ${fr("-e, -es, -e, -ions, -iez, -ent")}를 붙입니다. 레버 옆의 표는 ${fr('éteindre')}로 한 사람씩 보여 줍니다. 어간 ${fr('éteign-')}는 모든 인칭에 나타나지만, -er 동사는 ${fr('nous')}와 ${fr('vous')}만 소리가 다릅니다(${fr("que nous parlions")}).</p>
      ${table(M.SUBJ_FORMS, ['infinitive', "ils, 현재", 'subjunctive'])}
      <p>완전히 외워 둘 불규칙 동사 일곱: ${M.SUBJ_IRREG.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join(', ')}.</p>
    `,
    cam: { target: [ST.subj + 4, 0.6, -0.2], az: 0, el: 40, dist: 70 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: "스위치를 누르면 법이 바뀐다",
  },
  {
    kicker: '4.9 · on and the passive', title: "on과 대명동사 수동", sub: "특정한 누군가가 아닌",
    body: `
      <p class="lede">과학·기술 분야의 프랑스어는 행위를 하는 사람을 생략하는 일이 많습니다. ${fr("On")}과 대명동사 수동이 그 방법입니다.</p>
      <p>${fr('se')}에서는 동사가 뒤따르는 명사에 일치합니다. 그림에서 명사(파랑)가 복수가 되면 동사(빨강)가 따라갑니다. ${M.SE.map(g => `${fr(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>${fr("On")}</b> + 3인칭 단수: 일반적인 사람들, 누군가, 또는 (말에서) 우리: ${fr("on dit que…")}(~라고들 한다…), ${fr("on a découvert…")}.</li>
        <li><b>대명동사 수동</b>: ${fr('se')} + 동사, 보통 일이 이루어지는 방식을 말할 때: ${fr("ça ne se fait pas")}(그렇게 하지 않는다), ${fr("ce mot s’écrit avec deux l")}.</li>
        <li><b>être를 쓰는 수동</b> + 일치하는 과거분사: ${fr("Le radium a été découvert par Marie et Pierre Curie.")}</li>
      </ul>
      <p>읽기 요령: 기사에서 ${fr("on a découvert")}, ${fr("on estime que")}, ${fr("il a été démontré que")}는 누가 했는지 밝히지 않고 발견되거나 믿어진 바를 전합니다. 누가 했는지 묻는 문제의 답이 본문에 없을 수도 있으며, 그 경우 정답은 그렇다고 말하는 선택지입니다.</p>
    `,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: "동사가 명사를 따른다",
  },
  {
    kicker: '4.10 · integrating sources', title: "세 자료 모두 쓰기", sub: "자신의 입장을 위한 근거, 출처와 함께",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources can earn 1 point, only all three earn 2.</p>
      <p>A practice prompt, with the exam’s stable wording: ${fr(`${M.ESSAY.stem} ${M.ESSAY.prompt}`)}</p>
      <p>Source 1, an audio report (Senegalese voices; written for Atlas):</p>
      ${listen(SOURCE1, { lang: 'fr-SN', label: "자료 1 듣기", kind: 'report', plays: M.ESSAY.plays })}
      <p>Source 2 is the article on the market in Thiès, and Source 3 the survey chart (both six pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${fr("La vendeuse affirme : « Le téléphone ne remplace pas la confiance, il l’accompagne » (Source 2).")}</li>
        <li><b>Paraphrase</b>: ${fr("Le reportage explique qu’une panne de réseau peut empêcher les commerçants de vendre (Source 1).")}</li>
        <li><b>Cite a number</b>: ${fr(`Selon l’enquête, ${pct(1)} % des clients paient encore en espèces (Source 3).`)}</li>
      </ul>
      <p>The CED allows citing by title, author or source number. Verbs that bring a source in: ${fr("selon, d’après, affirme, explique, souligne, montre")}. French quotation marks are ${fr('« … »')}, with spaces inside.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "모든 자료가 주장에 연결됨",
  },
  {
    kicker: '4.11 · organization', title: "에세이 구성하기", sub: "다섯 문단, 하나의 입장",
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
    fig: "문단별로 본 에세이",
  },
  {
    kicker: '4.12 · cohesive devices', title: "생각 연결하기", sub: "다음에 올 내용을 독자에게 알려 주는 전환 표현",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${fr(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Three notes. ${fr("Bien que")} always takes the subjunctive: ${fr("bien que le réseau soit lent")}; ${fr("même si")} never does: ${fr("même si le réseau est lent")}. The relative pronoun ${fr('dont')} replaces ${fr('de')} + a noun and joins two sentences into one: ${fr("C’est une application dont tout le monde parle")}. And variety counts: the rubric’s top organization score ‘effectively uses a variety of cohesive devices’, so an essay that says ${fr('aussi')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 48 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "하나의 연결어, 네 가지 방향",
  },
  {
    kicker: "시험 · 논증 에세이", title: "에세이는 어떻게 채점되는가", sub: "다섯 행, 열 점",
    body: `
      <p class="lede">Section I의 3번 문제: ${M.ESSAY.minutes}분, 시험의 ${M.ESSAY.weight}, 다섯 행으로 ${M.ESSAY.points}점 만점 채점.</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "최고 점수의 조건"])}
      <p>그림은 샘플 에세이 하나의 채점표를 채웁니다. ${M.ESSAY.points}점 중 ${M.SCORED.reduce((a, b) => a + b, 0)}점입니다. 분명한 입장을 취하고 세 자료를 모두 쓰고 주장을 설명했지만, 구성과 언어 통제에서 점수를 놓쳤습니다.</p>
      <p>시험 당일 과제가 진행되는 방식:</p>
      <ul>
        <li>문제는 항상 같은 말로 시작합니다. ${fr(M.ESSAY.stem)} 자료에는 ${fr("Source 1 : audio")}, ${fr("Source 2 : article")}, ${fr("Source 3 : infographie")}라는 이름이 붙어 있습니다.</li>
        <li>음성이 나오기 전 ${M.ESSAY.countdown}분의 카운트다운 동안 문제와 인쇄된 두 자료를 읽습니다.</li>
        <li>음성 자료는 ${M.ESSAY.plays}번 재생됩니다. 처음에는 요점을, 두 번째에는 세부 사항과 숫자를 메모하세요.</li>
        <li>A행에 대한 CED의 노트: 조건부 입장(‘경우에 따라…’)도 문제에 답하면 점수를 받습니다. 영어로 쓴 에세이는 점수가 없습니다.</li>
        <li>C행은 근거가 주장을 어떻게 뒷받침하는지 설명하는 것에 점수를 줍니다. 자료를 요약만 하는 에세이는 1점에 머뭅니다.</li>
      </ul>
    `,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "행별로 채워지는 채점 기준표",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: "Argumentative Essay의 세 자료: 두 번 듣는 음성 보도, 기사, 인포그래픽. B행: 자료 두 개면 1점, 세 개면 2점.", facts: s => [["주장에 연결됨", `3개 중 ${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length}개`]] },
  position: { text: "입장: 문제에 대한 하나의 분명한 답, 주장들이 떠받침(A행, 1점).", facts: () => [['here', M.POSITION]] },
  csentence: { text: "모르는 단어가 하나 있는 문장. 이웃 단어가 단서입니다. 주제, 문법, 측정 단위.", facts: () => [["영어로", M.CONTEXT.en]] },
  unknown: { text: `모르는 단어: la houle, ${M.CONTEXT.gloss}.`, facts: () => [["읽는 단서", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: "영어와 닮은 단어에 연결된 프랑스어 단어. 진짜 동족어(파랑)는 뜻이 같고, faux amis(빨강)는 다릅니다.", facts: () => M.COGNATES.map(c => [c.fr, c.means]) },
  article: { text: "Atlas가 직접 쓴 기사이며 판매자는 가상입니다. 2번째 문장이 도표가 재는 문장입니다.", facts: () => [["연결된 문장", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `설문(가상): ${M.SURVEY.place}. 복수 응답이 허용되었습니다.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: `연결: 기사의 “plus de deux clients sur trois”는 도표의 첫 번째 막대, ${pct(M.CHART_KEY)}%입니다.`, facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${pct(M.CHART_KEY)}%`]] },
  speakers: { text: "라디오 진행자와 엔지니어, Atlas가 쓴 글, 벨기에 사람들의 목소리.", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "인터뷰의 발언 순서. 질문은 파랑, 답은 종이색.", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "tu 명령으로 된 지시문, 순서대로. 부정 명령(빨강)은 같은 형태를 ne … jamais로 감쌉니다.", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: "명령법: 현재의 tu, nous, vous 형태에서 대명사를 뺀 것. -er 동사는 tu 형태의 s를 뗍니다.", facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: "트리거: 필요, 권고, 소망은 다음 절을 접속법으로 만들고, 사실의 진술은 그렇지 않습니다.", facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.fr, t.subj ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "트리거 뒤의 절. 동사만 법이 바뀌고 나머지는 그대로입니다.", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  forms: { text: "Éteindre의 현재 직설법과 접속법. 접속법의 어간은 ils 형태의 어간(éteign-)입니다.", facts: s => { const k = M.turn(s, 'subj', 6).k; return [[M.PERSONS[k], `${M.IND[k]} · que … ${M.SUBJ[k]}`]]; } },
  sesentence: { text: "대명동사 수동: 동사가 se 앞의 명사에 일치합니다.", facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: "다섯 문단으로 된 에세이: 입장이 담긴 서론, 자료를 쓰는 세 본론 문단, 결론.", facts: () => M.PARAS.map(p => [p.name, p.fr]) },
  connector: { text: "연결어는 다음 문장이 무엇을 할지 독자에게 알려 줍니다. 덧붙이기, 대조, 결론, 예시.", facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `Argumentative Essay의 채점 기준표: A행부터 E행까지, ${M.ESSAY.points}점.`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
