// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Quotations are verbatim from Project Gutenberg texts fetched for
// this chapter (URL beside each); prompts, theses, paragraphs and the sample essay are written for Atlas.
import * as M from './model.js';
import { ST } from './world.js';

const bq = (t, who) => `<blockquote>${t}${who ? `<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span>` : ''}</blockquote>`;
const row = k => M.ROWS.find(r => r.key === k);
const E = M.EXAM, P = M.PLAN;
// https://www.gutenberg.org/cache/epub/205/pg205.txt (Walden, “Where I Lived, and What I Lived For”)
const THOREAU = "“Our life is frittered away by detail. … Simplify, simplify.”";
// https://www.gutenberg.org/cache/epub/2944/pg2944.txt (Essays, First Series, “Self-Reliance”)
const EMERSON = "“A foolish consistency is the hobgoblin of little minds.”";
const PROMPT_T = `<i>Walden</i> (1854) में Henry David Thoreau लिखते हैं, ${THOREAU} ${M.STABLE} ${M.PROMPTS[0].subject}।`;
const PROMPT_E = `“Self-Reliance” (1841) में Ralph Waldo Emerson लिखते हैं, ${EMERSON} ${M.STABLE} संगति (consistency) के मूल्य के बारे में।`;
const rubric = `<table class="data"><tr><th>पंक्ति</th><th>क्या आँका जाता है</th><th>अंक</th></tr>${M.ROWS.map(r => `<tr><td>${r.key}</td><td>${r.name}</td><td>0–${r.max}</td></tr>`).join('')}<tr><td></td><td>कुल</td><td>${M.MAX}</td></tr></table>`;
const bands = `<table class="data"><tr><th>अंक</th><th>प्रमाण</th><th>टिप्पणी</th></tr>${M.BANDS.map(b => `<tr><td>${b.pts}</td><td>${b.evidence}</td><td>${b.commentary}</td></tr>`).join('')}</table>`;
const planTable = `<table class="data"><tr><th>मिनट</th><th>करें</th></tr><tr><td>0–1</td><td>${M.planStep(0.5)}</td></tr><tr><td>1–2</td><td>${M.planStep(1.5)}</td></tr><tr><td>2–4</td><td>${M.planStep(3)}</td></tr><tr><td>4–${P[0].min}</td><td>${M.planStep(4.5)}</td></tr><tr><td>${P[0].min}–${P[0].min + P[1].min}</td><td>${M.planStep(20)}</td></tr><tr><td>${P[0].min + P[1].min}–${M.PLAN_MIN}</td><td>${M.planStep(38)}</td></tr></table>`;

export const PAGES = [
  {
    kicker: "अध्याय 7", title: "तर्क निबंध", sub: "प्रश्न 3: एक स्थिति, जिसका बचाव किया गया",
    body: `
      <p class="lede">परीक्षा का आख़िरी निबंध आपको एक विचार देता है और पूछता है कि आप उसके बारे में क्या सोचते हैं। कोई स्रोत नहीं, कोई गद्यांश नहीं: प्रमाण आपकी अपनी जानकारी से आता है।</p>
      <p>आकृति पूरे अध्याय को एक चित्र में समेटती है। तर्क प्रॉम्प्ट की ज़मीन पर खड़ी एक इमारत है। <b>थीसिस (thesis)</b> छत है: आपकी स्थिति। वह स्तंभों पर टिकी है, यानी <b>दावों (claims)</b> पर, हर मुख्य अनुच्छेद के लिए एक। हर स्तंभ <b>प्रमाण (evidence)</b> की नींव पर खड़ा है। जब कोई प्रतितर्क इमारत को धकेलता है, तो एक खंडन उसे थाम लेता है, और वह इस परीक्षा से और मज़बूत होकर खड़ी रहती है।</p>
      <p>प्रश्न 3 खंड II के ${E.essays} निबंधों में से एक है। खंड II 2 घंटे 15 मिनट का है (${E.minutes} मिनट, जिसमें ${E.reading} मिनट का पढ़ने का समय शामिल है) और आपके स्कोर का ${E.share}% है। हर निबंध पर लगभग ${E.per} मिनट लगाने की सलाह दी जाती है। हर निबंध तीन पंक्तियों पर ${E.points} में से आँका जाता है:</p>
      ${rubric}
      <p>यह अध्याय निबंध को उसी क्रम में चलता है जिसमें आप उसे लिखते हैं: प्रॉम्प्ट, उसके मुख्य शब्द, एक स्थिति, प्रमाण, एक योजना, अनुच्छेद, प्रतितर्क, फिर नमूने के साथ रूब्रिक की हर पंक्ति, और अंत में पूरा निबंध पंक्ति-दर-पंक्ति आँका हुआ।</p>`,
    cam: { target: [ST.building - 3, 4.0, 0], az: -10, el: 10, dist: 62 }, lit: 'thesis', look: {}, scene: 'building',
    fig: "एक तर्क, बनाते हुए",
  },
  {
    kicker: "Q3 · प्रॉम्प्ट", title: "प्रॉम्प्ट और उसके स्थिर शब्द", sub: "एक विचार, फिर एक वाक्य जो कभी नहीं बदलता",
    body: `
      <p class="lede">प्रश्न 3 का हर प्रॉम्प्ट एक ही ढाँचे का होता है: पहले एक भूमिका, फिर वही कार्य-वाक्य जिसमें विषय नया होता है।</p>
      <p>भूमिका कोई उद्धरण हो सकती है जिसके साथ उसके लेखक के बारे में एक पंक्ति हो, या कोई अवधारणा, या किसी मुद्दे की पृष्ठभूमि। CED का नमूना विमान-चालक Anne Morrow Lindbergh को उद्धृत करता है और अज्ञात की खोज के मूल्य के बारे में पूछता है। फिर आते हैं <b>स्थिर शब्द (stable wording)</b>, वह वाक्य जो हर साल एक जैसा रहता है:</p>
      ${bq(`${M.STABLE} [भूमिका से लिया गया विशिष्ट विषय]।`, "CED के स्थिर प्रॉम्प्ट शब्द, प्रश्न 3")}
      <p>कोष्ठक वाला हिस्सा <b>विशिष्ट विषय</b> है। आपकी थीसिस को इसी पर स्थिति लेनी है। आकृति Atlas के लिखे तीन विषयों को इसी खाने में खिसकाकर बैठाती है: ${M.PROMPTS.map(p => `<i>${p.subject}</i>`).join('; ')}।</p>
      <p>कार्य-क्रिया है <i>argue your position</i> (अपनी स्थिति का तर्क दें), जिसे CED इस तरह परिभाषित करता है: “Formulate a claim and support it with evidence.” विश्लेषण नहीं, सार नहीं। आपसे उद्धरण या लेखक का मत समझाने को नहीं कहा जाता। आप सहमत हो सकते हैं, असहमत हो सकते हैं, या शर्तों के साथ बीच की कोई स्थिति ले सकते हैं, पर वह <i>आपकी</i> स्थिति होनी चाहिए, जिसका आप बचाव करें।</p>
      <p>यह प्रश्न चार बातें परखता है: बचाव-योग्य स्थिति वाली थीसिस, आपके तर्क-क्रम (line of reasoning) के लिए प्रमाण, यह समझाने वाली टिप्पणी (commentary) कि प्रमाण उसे कैसे सिद्ध करता है, और रेटोरिकल परिस्थिति की समझ। व्याकरण और विराम-चिह्न तभी गिने जाते हैं जब त्रुटियाँ अर्थ में बाधा डालें।</p>`,
    cam: { target: [ST.prompt, 4.6, 0], az: -6, el: 6, dist: 52 }, lit: 'slot', look: {}, scene: 'prompt',
    fig: "एक वाक्य, एक नया विषय",
  },
  {
    kicker: "Q3 · प्रॉम्प्ट पढ़ना", title: "प्रॉम्प्ट के विचार को पढ़ना", sub: "विषय, उसके शब्द और उसकी सीमाएँ",
    body: `
      <p class="lede">Spend your first minute on the subject, not on the quotation’s author. Mark its key terms: the words your position has to define.</p>
      <p>Take an Atlas prompt built on a line from Thoreau:</p>
      ${bq(PROMPT_T, "एक Atlas प्रॉम्प्ट; उद्धरण Walden के “Where I Lived, and What I Lived For” से है")}
      <p>The subject is <i>${M.PROMPTS[0].subject}</i>. Its key terms are <i>value</i> and <i>simplifying</i>. The figure lifts each one and opens it into the questions it raises:</p>
      <ul>
        <li><b>value</b>: ${M.OPEN.value.join(' ')} Value for the person simplifying, or for the people who depend on them?</li>
        <li><b>simplifying</b>: ${M.OPEN.simplifying.join(' ')} Cutting possessions, commitments, choices, distractions?</li>
      </ul>
      <p>Your answers to those questions are your position. A writer who decides that simplifying is valuable when it is chosen, and cuts what is habit rather than duty, already has a thesis and its limits.</p>
      <p>Then think about the <b>rhetorical situation</b>: you are writing for an educated reader who does not yet agree with you and who knows nothing about your life. That reader needs your terms defined and your evidence spelled out. Definition is itself a method of development: it relates the characteristics of an idea, often with examples.</p>`,
    cam: { target: [ST.terms, 3.2, 0], az: -4, el: 10, dist: 46 }, lit: 'terms', look: {}, scene: 'terms',
    fig: "मुख्य शब्द खोलें",
  },
  {
    kicker: "Q3 · रूब्रिक पंक्ति A", title: "एक बचाव-योग्य स्थिति", sub: "एक पक्ष, इस तरह कहा गया कि उसे बचाव चाहिए",
    body: `
      <p class="lede">Row A is one point: “Responds to the prompt with a thesis that presents a defensible position.” Three common tries miss it.</p>
      <p>The figure drops four Atlas-written theses on the same columns:</p>
      <table class="data"><tr><th>thesis</th><th>Row A</th></tr>${M.THESES.map(t => `<tr><td>“${t.text}”</td><td>${t.verdict}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Restating the prompt</b> falls straight through: it says what the prompt says and takes no position.</li>
        <li><b>“Both sides”</b> splits down the middle. The decision rules say the thesis must clearly take a position “rather than just stating that there are pros/cons.”</li>
        <li><b>An obvious fact</b> needs no columns: it states something no one disputes. Effective claims “require a defense, rather than simply stating an obvious, known fact”.</li>
      </ul>
      <p>A <b>defensible position</b> is one a reasonable reader could argue against, and one you can support. It can be qualified: “worth it only when …” is still a position. A qualified thesis is not “both sides”: it takes one side and states where that side stops.</p>
      <p>Scoring notes: the thesis may be more than one sentence if they are close together, and it may be anywhere in the essay, though the introduction is the safe place. It may preview the line of reasoning, but it does not have to. And a thesis that meets the criteria earns the point even if the rest of the essay does not support it well.</p>`,
    cam: { target: [ST.roofs, 4.4, 0], az: -8, el: 8, dist: 46 }, lit: 'candidate', look: {}, scene: 'roofs',
    fig: "केवल एक स्थिति टिकती है",
  },
  {
    kicker: "Q3 · प्रमाण खोजना", title: "प्रमाण कहाँ से आता है", sub: "पढ़ाई, इतिहास, समसामयिक घटनाएँ, अवलोकन, अनुभव",
    body: `
      <p class="lede">Question 3 gives you no sources. Your evidence is whatever you know, and the CED counts all of it.</p>
      <p>“Types of evidence may include facts, anecdotes, analogies, statistics, examples, details, illustrations, expert opinions, personal observations, personal experiences, testimonies, or experiments”. For an essay written in forty minutes, open five drawers. The figure opens them in turn, with one example each for the Thoreau prompt:</p>
      <table class="data"><tr><th>drawer</th><th>for “${M.PROMPTS[0].subject}”</th></tr>${M.SOURCES.map(s => `<tr><td>${s.name}</td><td>${s.ex}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Reading</b>: books and essays from class, including the course’s nonfiction. Name the author and title.</li>
        <li><b>History</b>: events, people and dates you know accurately.</li>
        <li><b>Current events</b>: a recent law, a court decision, a news story, with enough detail to show you know it.</li>
        <li><b>Observation</b>: what you have seen happen to others, described exactly.</li>
        <li><b>Personal experience</b>: one moment, told briefly, with the detail that proves the point. Developed as narration, it gives details about a real experience and reflects on its significance.</li>
      </ul>
      <p>Choose evidence on purpose: to illustrate, clarify, exemplify or amplify a point. Evidence is <b>sufficient</b> when its quantity and quality give apt support. Mixing kinds helps: a historical case and a personal one show the claim holds in more than one place. Never invent a statistic or a study: a reader who doubts one fact doubts the rest.</p>`,
    cam: { target: [ST.sources - 0.5, 2.4, 0], az: -6, el: 14, dist: 54 }, lit: 'drawers', look: {}, scene: 'sources',
    fig: "प्रमाण के पाँच खाने",
  },
  {
    kicker: "Q3 · विशिष्ट प्रमाण", title: "विशिष्ट सामान्य से बेहतर है", sub: "एक नींव जो टिकती है, और एक जो दरकती है",
    body: `
      <p class="lede">The rubric’s dividing line between a weak and a strong essay is the word <i>specific</i>.</p>
      <p>The figure puts the same claim on two footings under the same load, the reader’s doubt. One holds; one is hollow and cracks.</p>
      <table class="data cols"><tr><th>general (hollow)</th><th>specific (solid)</th></tr><tr><td>${M.SPEC.general}.</td><td>${M.SPEC.specific}.</td></tr></table>
      <p><b>General evidence</b> (“many people”, “throughout history”, “society today”) cannot be checked, so it cannot persuade. Row B’s 1-point band “tend[s] to focus on summary of evidence rather than specific details.” <b>Specific evidence</b> names a person, a place, a date, a number, a moment, a quoted phrase. The 3- and 4-point bands “focus on the importance of specific details to build an argument.”</p>
      <p>The Walden detail is real. Thoreau wrote that near the end of his first summer at the pond he was “seized and put into jail, because, as I have elsewhere related, I did not pay a tax to, or recognize the authority of, the state which buys and sells men, women, and children, like cattle at the door of its senate-house.”<!-- https://www.gutenberg.org/cache/epub/205/pg205.txt (Walden, “The Village”) --></p>
      <p>To make evidence specific, ask four questions: who exactly? when? what happened, in one concrete detail? what number or words? One specific example, explained, outweighs three general ones listed. Accuracy matters too: a wrong date or a misattributed quotation weakens the footing you meant to build.</p>`,
    cam: { target: [ST.footing, 3.4, 0], az: -6, el: 10, dist: 42 }, lit: 'hollow', look: {}, scene: 'footing',
    fig: "एक जैसा भार, दो नींवें",
  },
  {
    kicker: "Q3 · योजना", title: "योजना के पाँच मिनट", sub: "लिखने से पहले एक तर्क-क्रम",
    body: `
      <p class="lede">The recommended ${E.per} minutes split roughly into ${P.map(p => `${p.min} to ${p.name}`).join(', ')}. The five minutes of planning decide the score more than any others.</p>
      ${planTable}
      <p>The plan is a <b>line of reasoning</b>: claims in an order that builds toward the thesis. Writers “may express a claim and then develop a line of reasoning to justify the claim”, and “the sequence of paragraphs in a text reveals the argument’s line of reasoning”. Order claims so each one depends on, or goes further than, the one before: from a case that sets up the idea, to one that tests it, to one that extends it. The figure lays the thesis bar, three claim stones joined by the line, and one evidence chip under each.</p>
      <p>Choose a <b>method of development</b> that suits the thesis: cause-effect (simplifying causes …), comparison-contrast (Thoreau’s simplicity against Franklin’s), definition (what counts as simplifying), narration (one experience, reflected on).</p>
      <p>A line of reasoning with a flaw, such as a claim that does not follow or evidence that proves something else, “may render an argument specious or illogical”. Five minutes of planning is where that gets caught. Before you write, read your three claims in order: do they add up to the thesis, and does each have evidence?</p>`,
    cam: { target: [ST.plan + 1, 2.8, 0], az: -8, el: 16, dist: 54 }, lit: 'plan', look: {}, scene: 'plan',
    fig: "चालीस मिनट, पाँच योजना के लिए",
  },
  {
    kicker: "Q3 · एक मुख्य अनुच्छेद", title: "मुख्य अनुच्छेद", sub: "दावा, विशिष्ट प्रमाण, टिप्पणी",
    body: `
      <p class="lede">“The body paragraphs of a written argument make claims, support them with evidence, and provide commentary that explains how the paragraph contributes to the reasoning of the argument”.</p>
      <p>The figure builds one paragraph as one column: a footing of specific evidence, a claim above it, and the <b>commentary</b> (red) that rises to join them. Until the shaft reaches the claim, the paragraph carries nothing. Beside it stands the paragraph most students write under time: evidence and a claim, with nothing between them.</p>
      <ol>
        <li><b>Claim</b>: one sentence, a reason the thesis is true. Not a fact, not a topic.</li>
        <li><b>Evidence</b>: the specific example, introduced in a sentence or two.</li>
        <li><b>Commentary</b>: two or more sentences on how and why this evidence proves the claim, and what the claim adds to the thesis.</li>
      </ol>
      <p>Commentary “explains the significance and relevance of evidence in relation to the line of reasoning”; it “establish[es] a logical relationship between the evidence and the claim it supports”. Useful openings: <i>This matters because …</i>, <i>What the example shows is not … but …</i>, <i>If that is true, then …</i>.</p>
      <p>Commentary is not summary. “Thoreau went to jail for not paying a tax” retells the evidence. “His simple life made the refusal possible: a man who needs little cannot easily be threatened with losing it” explains it. Aim for at least as many sentences of commentary as of evidence.</p>`,
    cam: { target: [ST.column - 0.8, 3.6, 0], az: -6, el: 8, dist: 42 }, lit: 'commentary', look: {}, scene: 'column',
    fig: "टिप्पणी दोनों को जोड़ती है",
  },
  {
    kicker: "Q3 · प्रतितर्क", title: "प्रतितर्क और खंडन", sub: "स्वीकार करें, खंडन करें, निराकरण करें",
    body: `
      <p class="lede">A thesis that survives the strongest objection is more convincing than one that never meets it. “Writers enhance their credibility when they refute, rebut, or concede opposing arguments and contradictory evidence”.</p>
      <p>The figure sends a <b>counterargument</b> (blue) against the building. It leans; a buttress, the rebuttal, slides in, and it stands. Three moves answer an objection:</p>
      <ul>
        <li><b>Concede</b>: accept all or part of the competing claim as correct, agree it holds “under a different set of circumstances,” or acknowledge the limits of your own argument.</li>
        <li><b>Rebut</b>: “offer a contrasting perspective on an argument and its evidence or provide alternative evidence” to show that all or part of it is invalid.</li>
        <li><b>Refute</b>: “demonstrate, using evidence, that all or a portion of a competing position or claim is invalid”.</li>
      </ul>
      <p>A strong pattern concedes what is true, then rebuts the rest: <i>Some will say simplicity is valuable for its own sake, that calm needs no further purpose. There is truth in this: rest is itself something that matters. But rest is exactly what a good cut makes room for, so the objection passes the test rather than escaping it.</i></p>
      <p>Transitions announce the turn: <i>Some argue …</i>, <i>Granted, …</i>, <i>It is true that …, but …</i>. Not every argument has to address a counterargument, and no row requires one. But a one-line “Some people may disagree” that is never answered earns nothing: Row C’s decision rules name it.</p>`,
    cam: { target: [ST.building - 5, 4.2, 0], az: 14, el: 8, dist: 66 }, lit: 'rebuttal', look: {}, scene: 'building',
    fig: "धकेला गया, और थामा गया",
  },
  {
    kicker: "Q3 · थीसिस को सीमित करना", title: "शर्तों के साथ थीसिस", sub: "स्तंभों के नाप की छँटी हुई छत",
    body: `
      <p class="lede">An absolute claim promises more than any forty-minute essay can hold up. Qualifying it makes it stronger, not weaker.</p>
      <p>The figure gives the roof an overhang (“always”, “everyone”) wider than its columns. It sags at the ends, where no evidence holds it. Trimmed with modifiers, it fits.</p>
      <table class="data"><tr><th>absolute</th><td>${M.QUAL.absolute}</td></tr><tr><th>qualified</th><td>${M.QUAL.qualified}</td></tr></table>
      <p>“Because arguments are usually part of ongoing discourse, effective arguments often avoid expressing claims, reasoning, and evidence in absolute terms”. Writers “use words, phrases, and clauses as <b>modifiers</b> to qualify or limit the scope of an argument”: <i>most</i>, <i>often</i>, <i>usually</i>, <i>for students</i>, <i>when …</i>, <i>unless …</i>, <i>only if …</i>.</p>
      <p>Qualify by scope (who, when, under what conditions), not by hedging every sentence. <i>Perhaps it may sometimes be possible</i> is not a qualification; it is a retreat. The qualified thesis above still takes a side and still needs a defense: it is a defensible position, and it tells the reader exactly where the essay’s claims will go.</p>
      <p>A thesis also stays open to revision. “Consideration and use of new evidence may require revision of the thesis statement and/or changes to the line of reasoning”. If your best evidence turns out to support a narrower claim, narrow the thesis to match, and leave yourself room in the introduction to do it.</p>`,
    cam: { target: [ST.trim, 4.2, 0], az: -6, el: 8, dist: 48 }, lit: 'qthesis', look: {}, scene: 'trim',
    fig: "नाप के अनुसार छाँटी गई",
  },
  {
    kicker: "Q3 · रूब्रिक पंक्ति B", title: "प्रमाण और टिप्पणी, 0 से 4", sub: "पाँच बैंड",
    body: `
      <p class="lede">पंक्ति B छह में से चार अंक की है, और वह पूरे निबंध को पढ़ती है: प्रमाण, टिप्पणी, और क्या वे मिलकर तर्क-क्रम (line of reasoning) बनाते हैं।</p>
      ${bands}
      <p>आकृति हर बैंड को एक इमारत के रूप में बनाती है। प्रमाण न हो तो थीसिस ज़मीन पर पड़ी रहती है। सामान्य प्रमाण हो तो नींवें खोखली और शाफ़्ट ठूँठ होते हैं। 2 अंक पर एक दावा अच्छी तरह बना है और बाकी नहीं, इसलिए छत झुक जाती है। 3 पर हर नींव ठोस है पर एक दावे की टिप्पणी कमज़ोर पड़ती है। 4 पर हर स्तंभ ऊपर तक पहुँचता है।</p>
      <p>निर्णय-नियम बताते हैं कि बैंडों को क्या अलग करता है:</p>
      <ul>
        <li><b>2 अंक</b>: विशिष्ट प्रमाण और मोटी सामान्य बातों का मिश्रण; ऐसी व्याख्याएँ जो सतही, गलत या दोहराव वाली हैं; एक बात अच्छी तरह कही गई पर कई नहीं; दावों के बीच के संबंध समझाए नहीं गए, इसलिए “a line of reasoning is not clearly established.”</li>
        <li><b>3 अंक</b>: प्रमाण सभी दावों का एकसमान समर्थन करता है, और तर्क कई समर्थक दावों के तर्क-क्रम के रूप में संगठित है, पर टिप्पणी कुछ प्रमाण को जोड़ने में या किसी मुख्य दावे का समर्थन करने में चूक सकती है।</li>
        <li><b>4 अंक</b>: वही, पर हर दावे का प्रमाण “clearly explained” है।</li>
      </ul>
      <p>एक और नियम: जिस लेखन की व्याकरणिक या यांत्रिक त्रुटियाँ संप्रेषण में बाधा डालती हैं, वह चौथा अंक नहीं पा सकता।</p>`,
    cam: { target: [ST.bands, 2.0, 0], az: -4, el: 12, dist: 78 }, lit: 'marker', look: {}, scene: 'bands',
    fig: "पंक्ति B, बैंड-दर-बैंड",
  },
  {
    kicker: "Q3 · रूब्रिक पंक्ति B", title: "एक अनुच्छेद, 1 से 4 तक", sub: "एक नमूना अनुच्छेद जो कदम-दर-कदम सुधरता है",
    body: `
      <p class="lede">पंक्ति B पूरे निबंध को आँकती है, किसी एक अनुच्छेद को नहीं। पर स्कोर बढ़ाने वाले कदम अनुच्छेद-दर-अनुच्छेद होते हैं। यहाँ Atlas के एक प्रॉम्प्ट पर Atlas का लिखा एक मुख्य अनुच्छेद है, तीन बार संशोधित।</p>
      ${bq(PROMPT_E, "एक Atlas प्रॉम्प्ट; उद्धरण “Self-Reliance” से है")}
      <p>थीसिस: <i>Changing your mind is a strength when you stay consistent about how you decide, not about what you decided.</i></p>
      ${bq("Many inventors changed their ideas and became successful. People in history were not always consistent. This shows that consistency is not always good.", "1 अंक वाले बैंड जैसा: सामान्य प्रमाण, सार")}
      ${bq("The Wright brothers changed their minds. In 1901 their glider did not fly the way they expected, so they built a wind tunnel. This shows that changing your mind can lead to success. Many scientists also change their theories.", "2 अंक वाले बैंड जैसा: कुछ विशिष्ट प्रमाण, एक सतही व्याख्या, एक सामान्य बात")}
      ${bq("The Wright brothers succeeded by abandoning their own conclusions. When their 1901 glider lifted far less than the published tables predicted, they built a wind tunnel that fall and tested about two hundred wing shapes. On December 17, 1903, they flew. Their inconsistency led to success.", "3 अंक वाले बैंड जैसा: विशिष्ट प्रमाण; टिप्पणी पतली")}
      ${bq("The Wright brothers succeeded by abandoning their own conclusions. When their 1901 glider lifted far less than the published tables predicted, they built a wind tunnel that fall and tested about two hundred wing shapes. On December 17, 1903, they flew. What carried them was not loyalty to a plan but loyalty to a method: they were consistent about testing and inconsistent about results. Emerson’s “foolish” consistency is the second kind, holding a conclusion after the evidence has turned against it. The useful kind is a commitment to how you decide, which is why stubbornness is not the same as principle.", "4 अंक वाले बैंड जैसा: विशिष्ट प्रमाण, लगातार समझाया गया, तर्क-क्रम से जुड़ा हुआ")}
      <p>हर संशोधन एक काम करता है: सामान्य की जगह विशिष्ट रखना, फिर सार को काटना, फिर यह समझाना कि प्रमाण क्या सिद्ध करता है और थीसिस को कैसे आगे बढ़ाता है।</p>`,
    cam: { target: [ST.bands + 9.15, 2.0, 0], az: -10, el: 12, dist: 40 }, lit: 'band4', look: {}, scene: 'bands',
    fig: "ऊपर तक पहुँचने के लिए संशोधित",
  },
  {
    kicker: "Q3 · रूब्रिक पंक्ति C", title: "Sophistication", sub: "जटिलता, संदर्भ, और ऐसी शैली जो काम करती है",
    body: `
      <p class="lede">पंक्ति C एक अंक की है: “Demonstrates sophistication of thought and/or a complex understanding of the rhetorical situation.” यह रूब्रिक का सबसे कठिन अंक है, और निर्णय-नियम इसे पाने के चार तरीके गिनाते हैं।</p>
      <ol>${M.ROUTES.map(r => `<li>${r}</li>`).join('')}</ol>
      <p>आकृति पहले दो दिखाती है। तर्क की ज़मीन एक <b>व्यापक संदर्भ</b> में फैलती है, और उसके चारों ओर दूसरी स्थितियाँ उठती हैं। फिर दो खिंचाव छत पर विपरीत दिशाओं से लगते हैं, और वह दोनों को थामे रहती है: एक <b>तनाव (tension)</b>, जिसे अनदेखा नहीं, बल्कि खँगाला गया।</p>
      <p>नियमों के अपने उदाहरणों के अनुसार, ये अंक <i>नहीं</i> दिलाते:</p>
      <ul>
        <li>संदर्भ के रूप में दी गई बड़ी-बड़ी सामान्य बातें: “In a world where …”, “Since the beginning of time …”;</li>
        <li>दूसरे तर्कों का केवल संकेत: “While some may argue that …”, “Some people say …”;</li>
        <li>जटिल वाक्य या शब्दावली जो तर्क को बेहतर नहीं बनाती।</li>
      </ul>
      <p>और यह अंक “awarded only if the sophistication of thought or complex understanding is part of the student’s argument, not merely a phrase or reference.” उपसंहार में एक चतुर वाक्य काफ़ी नहीं है। इसकी योजना बनाइए: ऐसी थीसिस चुनिए जिसमें सचमुच का तनाव हो (सरलता हमें मुक्त करती है, फिर भी कुछ कर्तव्य काटे नहीं जा सकते), हर मुख्य अनुच्छेद को उसे परखने दीजिए, और उस पर समाप्त कीजिए जो तर्क प्रॉम्प्ट से आगे सुझाता है, या जहाँ वह सच नहीं रह जाता।</p>`,
    cam: { target: [ST.context, 2.4, 0], az: -6, el: 18, dist: 52 }, lit: 'context', look: {}, scene: 'context',
    fig: "तर्क अपने संदर्भ में",
  },
  {
    kicker: "Q3 · भूमिका और उपसंहार", title: "भूमिका और उपसंहार", sub: "समय के दबाव में अंदर आना और बाहर निकलना",
    body: `
      <p class="lede">Under time, the introduction’s job is to put the thesis where the reader sees it; the conclusion’s is to say why it matters. Neither needs more than a few sentences.</p>
      <p>An <b>introduction</b> “introduces the subject … to the audience” and “may present the argument’s thesis,” orienting the reader with “quotations, intriguing statements, anecdotes, questions, statistics, data, contextualized information, or a scenario”. For Question 3: one or two sentences that frame the prompt’s idea in your own terms (not a restatement), then the thesis.</p>
      <p>A <b>conclusion</b> “brings the argument to a unified end” and may explain “the significance of the argument within a broader context,” make connections, call the audience to act, propose a solution, explain implications, or connect to the introduction. Summary alone wastes it. The question to answer is <i>so what?</i></p>
      <p>The figure lays the essay out as five sheets: a short introduction carrying the thesis (red), three body paragraphs joined by the line of reasoning, and a conclusion that returns to the thesis and points outward (blue).</p>
      <ul>
        <li>Skip the dictionary definition and “Since the dawn of time.”</li>
        <li>If time runs short, write a one-sentence conclusion rather than leave the last body paragraph unfinished: Row B rewards evidence and commentary, not length of conclusion.</li>
        <li>Transitions between paragraphs show how each claim follows from the last: <i>Even so</i>, <i>The same is true</i>, <i>More telling still</i>.</li>
      </ul>`,
    cam: { target: [ST.essay + 0.5, 2.8, 0], az: -8, el: 10, dist: 46 }, lit: 'intro', look: {}, scene: 'essay',
    fig: "अंदर, बीच में, और बाहर",
  },
  {
    kicker: "Q3 · एक नमूना निबंध", title: "एक पूरा नमूना निबंध", sub: "Thoreau के “Simplify, simplify” पर",
    body: `
      <p class="lede">An Atlas-written essay of the kind a strong student can write in forty minutes, on the prompt from this chapter.</p>
      ${bq(PROMPT_T, "प्रॉम्प्ट (Atlas का लिखा)")}
      <blockquote>
        <p>Thoreau went to Walden Pond to front what he called “only the essential facts of life,” and the advice he brought back, “Simplify, simplify,” sounds like a call to own less and do less. But the people who have simplified well did not end up with emptier lives; they ended up with fuller attention. Simplifying is worth it only when what we cut makes room for something that matters more, a test that many of our simplifications fail.</p>
        <p>Thoreau’s own experiment shows that simplicity was a means, not an end. He lived at the pond, by his own count, “two years and two months,” and then returned to town. Even in the woods he could not escape obligation: near the end of his first summer he was jailed for refusing to pay a tax to a state that, he wrote, “buys and sells men, women, and children.” Clearing away a hundred small details did not free him from the one large one; it let him see it. A man who needs little cannot easily be threatened with losing it, so his simple life made his refusal possible.</p>
        <p>Benjamin Franklin simplified the other way, by adding rather than removing, and his example shows that the test is purpose, not quantity. In his <i>Autobiography</i> he describes “a little book” with a page for each of thirteen virtues, ruled in red ink into a column for each day, and he gave “a week’s strict attention” to one virtue at a time. That is more detail, not less. Yet it simplified his days, because it turned a vague ambition, to be good, into one task a week. What makes an act simplifying is not how much it removes but whether it points attention at what matters.</p>
        <p>The same test explains why so many modern simplifications fail. Last spring I deleted every app on my phone except messages and a calendar, and for two weeks I felt lighter. Then I noticed I was spending the saved hours on the same feeds in a browser. I had cut the icons, not the habit, and nothing had filled the space. When I later quit one of my two clubs to take a weekend job my family needed, the cut held, because it had a purpose. Some will say that calm is valuable for its own sake. There is truth in that: rest is something that matters. But rest is exactly what a good cut makes room for, so the objection passes the test rather than escaping it.</p>
        <p>“Simplify, simplify” is half of an instruction. The other half, which Thoreau’s life supplies and his slogan leaves out, is <i>for the sake of what?</i> The question matters more now that simplicity is sold to us as another app or a tidier planner. Each promises less; the honest test is whether it gives us more of what we would choose to attend to.</p>
      </blockquote>
      <p>Its quotations are verbatim: Walden’s opening chapter, “Economy,” gives the two years and two months, and “The Village” the jailing; Franklin’s book of virtues and its weekly plan are in his <i>Autobiography</i>.<!-- https://www.gutenberg.org/cache/epub/205/pg205.txt · https://www.gutenberg.org/cache/epub/20203/pg20203.txt --></p>`,
    cam: { target: [ST.essay + 0.5, 2.6, 0], az: 10, el: 14, dist: 48 }, lit: 'body', look: {}, scene: 'essay',
    fig: "एक पूरा निबंध",
  },
  {
    kicker: "Q3 · नमूने का अंकन", title: "नमूना, पंक्ति-दर-पंक्ति आँका गया", sub: "थीसिस, प्रमाण और टिप्पणी, परिष्कृत विचार",
    body: `
      <p class="lede">नमूना ${M.MAX} में से ${M.SAMPLE_TOTAL} अंक पाता है। आकृति एक-एक पंक्ति करके उसके अंक जोड़ती है।</p>
      <p><b>पंक्ति A, ${row('A').max} में से ${M.SAMPLE.A}।</b> भूमिका का आख़िरी वाक्य एक बचाव-योग्य, शर्तों वाली स्थिति लेता है: सरल बनाना तभी सार्थक है <i>only when</i> जो काटा जाए वह किसी अधिक मायने रखने वाली चीज़ के लिए जगह बनाए। यह दोहराव नहीं है, “दोनों पक्ष” नहीं है, और स्पष्ट तथ्य भी नहीं है। कोई समझदार पाठक असहमत हो सकता है।</p>
      <p><b>पंक्ति B, ${row('B').max} में से ${M.SAMPLE.B}।</b> हर दावे के पास विशिष्ट प्रमाण है: Thoreau के दो साल और दो महीने और जेल में उनकी रात (इतिहास और पढ़ाई), Franklin की तेरह गुणों वाली किताब (पढ़ाई), हटाए गए ऐप और छोड़ा गया क्लब (व्यक्तिगत अनुभव)। टिप्पणी लगातार समझाती है कि हर उदाहरण क्या सिद्ध करता है (“a man who needs little cannot easily be threatened with losing it”; “not how much it removes but whether it points attention at what matters”)। दावे एक तर्क-क्रम बनाते हैं: सरलता एक साधन के रूप में (Thoreau), कसौटी उद्देश्य है (Franklin), कसौटी विफलताओं को समझाती है (अनुभव)। हर अनुच्छेद पिछले से जुड़कर शुरू होता है।</p>
      <p><b>पंक्ति C, ${row('C').max} में से ${M.SAMPLE.C}।</b> निबंध एक तनाव को एक बार नहीं, पूरे समय खँगालता है: Thoreau और Franklin उल्टी दिशाओं में सरल करते हैं, और निबंध दोनों को एक ही कसौटी से सुलझाता है। वह एक वास्तविक आपत्ति (अपने आप में शांति) को केवल संकेत करने के बजाय स्वीकार करता और उसका खंडन करता है। और उपसंहार तर्क को एक व्यापक संदर्भ में रखता है, उत्पाद के रूप में बिकती सरलता, जो एक निहितार्थ है, कोई बड़ी-बड़ी सामान्य बात नहीं। परिष्कृत विचार तर्क का हिस्सा है, कोई एक वाक्यांश नहीं।</p>
      <p>अंक किस बात से कटेंगे: Franklin वाले अनुच्छेद की टिप्पणी हटाइए और पंक्ति B 3 पर गिर जाती है; थीसिस की जगह “Simplifying has pros and cons” रखिए तो पंक्ति A 0 हो जाती है, हालाँकि पंक्ति B फिर भी आँकी जाती है; स्वीकार करना और Franklin का विरोधाभास हटा दीजिए और पंक्ति C की संभावना कम है।</p>`,
    cam: { target: [ST.score, 3.0, 0], az: -6, el: 10, dist: 40 }, lit: 'rowB', look: {}, scene: 'score',
    fig: "छह में से छह, पंक्ति-दर-पंक्ति",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const bandFacts = b => () => [['points', `4 में से ${b.pts}`], ['evidence', b.evidence], ['commentary', b.commentary]];
const BP = Object.fromEntries(M.BANDS.map((b, i) => [`band${i}`, { text: `${b.pts} पर पंक्ति B: ${b.pts === 0 ? "थीसिस ज़मीन पर पड़ी है; कुछ उसे थामता नहीं" : b.pts === 1 ? "खोखली नींवें, ठूँठ शाफ़्ट: सामान्य प्रमाण, सार के रूप में" : b.pts === 2 ? "एक दावा अच्छी तरह बना, बाकी नहीं: छत झुकती है" : b.pts === 3 ? "हर जगह ठोस नींवें, एक दावे की टिप्पणी छोटी" : "हर दावा विशिष्ट प्रमाण पर, हर स्तंभ ऊपर तक पहुँचता है"}।`, facts: bandFacts(b) }]));
const rowFacts = k => s => { const n = M.scoreN(M.U(s, 'score')), r = row(k); const before = k === 'A' ? 0 : k === 'B' ? M.SAMPLE.A : M.SAMPLE.A + M.SAMPLE.B; return [['row', `${r.key}: ${r.name}`], ['skills', r.skills], ["नमूना पाता है", `${Math.min(Math.max(n - before, 0), M.SAMPLE[k])} of ${r.max}`]]; };
export const PLATES = {
  ground: { text: "प्रॉम्प्ट: उसका विशिष्ट विषय वह ज़मीन है जिस पर पूरा तर्क खड़ा है। उससे हटकर बनाएँगे तो निबंध प्रॉम्प्ट का उत्तर नहीं देगा।", facts: () => [["स्थिर शब्द", `${M.STABLE} …`]] },
  evidence: { text: "प्रमाण: नींवें। विशिष्ट तथ्य, उदाहरण, ब्योरे, अनुभव, हर एक किसी दावे के नीचे।", facts: () => [['kinds', "पढ़ाई, इतिहास, समसामयिक घटनाएँ, अवलोकन, अनुभव"]] },
  claims: { text: "दावे: स्तंभ, हर मुख्य अनुच्छेद के लिए एक। हर एक थीसिस के सही होने का एक कारण है, और हर एक को अपना प्रमाण चाहिए।", facts: () => [['typical', 'three']] },
  thesis: { text: "थीसिस: छत, वह स्थिति जिसका पूरा निबंध बचाव करता है। पंक्ति A बस इतना माँगती है कि वह बचाव-योग्य हो और प्रॉम्प्ट का उत्तर दे।", facts: () => [["पंक्ति A", `0–${row('A').max}`]] },
  counter: { text: "एक प्रतितर्क: थीसिस के विरुद्ध सबसे मज़बूत पक्ष, जो एक ओर से उस पर ज़ोर डालता है।", facts: s => [['now', M.windStep(M.U(s, 'building'))]] },
  rebuttal: { text: "खंडन: वह आपत्ति में जो सच है उसे स्वीकार करता है और बाकी का उत्तर देता है, थीसिस को थामते हुए।", facts: () => [['moves', "स्वीकार · खंडन · निराकरण"]] },
  sheet: { text: "प्रॉम्प्ट: एक भूमिका, फिर एक कार्य-वाक्य।", facts: () => [['task', "argue your position: एक दावा, प्रमाण से समर्थित"]] },
  pintro: { text: "भूमिका हर साल बदलती है: एक उद्धरण और उसका लेखक, एक अवधारणा, या किसी मुद्दे की पृष्ठभूमि।", facts: s => [['now', M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].kind]] },
  stable: { text: "स्थिर शब्द, प्रश्न 3 के हर प्रॉम्प्ट में एक जैसे।", facts: () => [['text', `${M.STABLE} [विशिष्ट विषय]।`]] },
  slot: { text: "विशिष्ट विषय: कोष्ठक वाला हिस्सा, और वह जिस पर थीसिस को स्थिति लेनी है।", facts: s => [['now', M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].subject]] },
  subject: { text: "विषय, शब्द-दर-शब्द। इसके अधिकांश शब्दों को परिभाषा की ज़रूरत नहीं।", facts: () => [['subject', M.WORDS.join(' ')]] },
  terms: { text: "मुख्य शब्द: वे शब्द जिनका अर्थ आपकी स्थिति तय करती है।", facts: () => Object.keys(M.OPEN).map(k => [k, M.OPEN[k].join(' ')]) },
  questions: { text: "वे प्रश्न जो एक मुख्य शब्द खड़े करता है। आपके उत्तर ही थीसिस और उसकी सीमाएँ बनते हैं।", facts: () => Object.values(M.OPEN).flat().map(q => ['', q]) },
  claimsA: { text: "दावे अपने प्रमाण पर, थीसिस को थामने के लिए तैयार, यदि कोई है।", facts: () => [['claims', '3']] },
  candidate: { text: "आज़माई जा रही थीसिस। केवल एक बचाव-योग्य स्थिति स्तंभों पर टिकी रहती है।", facts: s => { const t = M.THESES[M.turn(s, 'roofs', M.THESES.length).k]; return [['thesis', `“${t.text}”`], ["पंक्ति A", t.verdict]]; } },
  drawers: { text: "प्रमाण के पाँच खाने। प्रश्न 3 में कोई स्रोत नहीं होता: ये आपके अपने हैं।", facts: s => { const sc = M.SOURCES[M.turn(s, 'sources', M.SOURCES.length).k]; return [['drawer', sc.name], ['example', sc.ex]]; } },
  pile: { text: "लिखने से पहले जुटाया गया आपका प्रमाण: तीन दावों के लिए पर्याप्त, एक से अधिक प्रकार का।", facts: s => [['gathered', `${Math.min(M.turn(s, 'sources', M.SOURCES.length).k + 1, M.SOURCES.length)} of ${M.SOURCES.length}`]] },
  solid: { text: "विशिष्ट प्रमाण: उसे जाँचा जा सकता है, इसलिए वह टिकता है।", facts: () => [['example', M.SPEC.specific]] },
  hollow: { text: "सामान्य प्रमाण: उसे जाँचा नहीं जा सकता, इसलिए पाठक के संदेह में वह दरक जाता है।", facts: () => [['example', M.SPEC.general]] },
  claimL: { text: "विशिष्ट प्रमाण पर टिका एक दावा।", facts: () => [['holds', 'yes']] },
  claimR: { text: "वही दावा सामान्य प्रमाण पर।", facts: s => [['holds', M.footU(M.U(s, 'footing')).crack > 0.5 ? "नहीं: वह डूब जाता है" : "अभी भार नहीं पड़ा"]] },
  load: { text: "पाठक का संदेह: वह भार जो हर दावे को उठाना है। AP का पाठक शिक्षित, निष्पक्ष और अविश्वासी है।", facts: () => [['reader', "संशयी, शत्रु नहीं"]] },
  clock: { text: `हर निबंध पर लगभग ${E.per} मिनट, मोटे तौर पर इस तरह बँटे: ${P.map(p => `${p.min} ${p.name}`).join(' · ')}।`, facts: s => { const m = M.planMin(M.U(s, 'plan')); return [['minute', `${m.toFixed(1)} of ${M.PLAN_MIN}`], ['now', M.planStep(m)]]; } },
  plan: { text: "योजना: एक थीसिस, आगे बढ़ते क्रम में तीन दावे, हर एक के नीचे प्रमाण का एक अंश।", facts: () => [['time', `${P[0].min} minutes`]] },
  draft: { text: "योजना से लिखा गया निबंध: भूमिका, तीन मुख्य अनुच्छेद, उपसंहार; फिर दोबारा पढ़ना।", facts: () => [['paragraphs', `${M.PARTS.length}`]] },
  evid: { text: "अनुच्छेद का प्रमाण: एक विशिष्ट उदाहरण।", facts: () => [['example', M.SPEC.specific]] },
  claim: { text: "दावा: अनुच्छेद का पहला वाक्य, थीसिस के सही होने का एक कारण।", facts: () => [['not', "एक तथ्य, एक विषय, या एक सार"]] },
  commentary: { text: "टिप्पणी: प्रमाण दावे को कैसे और क्यों सिद्ध करता है, और दावा थीसिस में क्या जोड़ता है।", facts: s => [['now', M.colStep(M.U(s, 'column'))]] },
  share: { text: "थीसिस में अनुच्छेद का हिस्सा: टिप्पणी जुड़ जाने पर वह क्या उठाता है।", facts: () => [["किसके द्वारा ले जाया गया ", "टिप्पणी"]] },
  nocomment: { text: "प्रमाण और एक दावा, बीच में कोई टिप्पणी नहीं: संबंध जोड़ना पाठक पर छूट जाता है, और वह प्रायः नहीं जोड़ता।", facts: () => [["पंक्ति B", "सार, व्याख्या नहीं"]] },
  claimsQ: { text: "दावे: जो प्रमाण वास्तव में समर्थन कर सकता है।", facts: () => [['claims', '3']] },
  qthesis: { text: "थीसिस, अपने दावों जितनी चौड़ी: दायरे और शर्त के संशोधकों से सीमित।", facts: () => [['qualified', M.QUAL.qualified]] },
  overhang: { text: "अति: निरपेक्ष शब्द जो प्रमाण से अधिक का वादा करते हैं।", facts: () => [['absolute', M.QUAL.absolute]] },
  marker: { text: "जो बैंड पढ़ा जा रहा है। पंक्ति B पूरे निबंध को 0 से 4 तक आँकती है।", facts: s => { const b = M.BANDS[M.turn(s, 'bands', M.BANDS.length).k]; return [['points', `${b.pts}`], ['evidence', b.evidence], ['commentary', b.commentary]]; } },
  ...BP,
  context: { text: "व्यापक संदर्भ: तर्क प्रॉम्प्ट से आगे क्या निहित करता है, और उसकी सीमाएँ कहाँ हैं।", facts: () => [["पंक्ति C", `0–${row('C').max}`]] },
  yours: { text: "आपका तर्क: अपने दावों पर टिकी थीसिस, अब दूसरों के बीच एक आवाज़।", facts: () => [['claims', '3']] },
  others: { text: 'Other positions: “effectively entering into an ongoing conversation about a subject means engaging the positions that have already been considered and argued about”.', facts: () => [['engage', "स्वीकार करें, खंडन करें, निराकरण करें"]] },
  tension: { text: "एक तनाव: दो बातें जो दोनों सच हैं, एक-दूसरे के विरुद्ध खिंचती हुई, जिन्हें निबंध भर खँगाला गया, केवल एक बार नाम नहीं लिया गया।", facts: () => [['example', "सरलता हमें मुक्त करती है; कुछ कर्तव्य काटे नहीं जा सकते"]] },
  intro: { text: "भूमिका: विचार को अपने शब्दों में रखिए, फिर थीसिस कहिए।", facts: () => [['length', "दो से चार वाक्य"]] },
  body: { text: "मुख्य अनुच्छेद: दावा, विशिष्ट प्रमाण, टिप्पणी, हर एक पिछले पर बनता हुआ।", facts: () => [['count', "3, सामान्यतः"]] },
  conclusion: { text: "उपसंहार: थीसिस, विस्तार के साथ, और प्रॉम्प्ट से आगे वह क्यों मायने रखती है।", facts: () => [['answers', "तो क्या?"]] },
  links: { text: "तर्क-क्रम: संक्रमण जो दिखाते हैं कि हर दावा पिछले से कैसे निकलता है।", facts: () => [['examples', "even so · the same is true · more telling still"]] },
  rowA: { text: "पंक्ति A: ऐसी थीसिस जो प्रॉम्प्ट का उत्तर बचाव-योग्य स्थिति से देती है।", facts: rowFacts('A') },
  rowB: { text: "पंक्ति B: हर दावे के लिए विशिष्ट प्रमाण, लगातार समझाया गया, एक तर्क-क्रम में।", facts: rowFacts('B') },
  rowC: { text: "पंक्ति C: विचार का परिष्कार या रेटोरिकल परिस्थिति की जटिल समझ।", facts: rowFacts('C') },
};
