// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every passage comes from model.js (public domain, copied from the sources named there); every
// count the text quotes is computed there from the lines themselves.
import * as M from './model.js';
import { ST } from './world.js';

// a poem with numbered lines ('' starts a new stanza), and a prose passage, each with its source line
const PS = 'font: 16px/1.5 var(--serif); color: var(--strong)';
const src = s => `<p style="font: 12px var(--mono); color: var(--muted)">${s}</p>`;
const poem = (lines, from, start = 1) => {
  let gap = false;
  const li = lines.map(l => { if (!l) { gap = true; return ''; } const s = gap ? ' style="margin-top: .9em"' : ''; gap = false; return `<li${s}>${l}</li>`; }).join('');
  return `<ol class="passage"${start > 1 ? ` start="${start}"` : ''} style="${PS}; padding-left: 2.6em; margin: 8px 0 6px">${li}</ol>${src(from)}`;
};
const prose = (paras, from) => `<blockquote style="${PS}; border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${[].concat(paras).map(p => `<p style="margin: 0 0 .5em">${p}</p>`).join('')}</blockquote>${src(from)}`;
// an essay sentence, set off
const essay = t => `<p style="border-left: 2px solid var(--red); padding-left: 12px; font: 15px/1.45 var(--serif); color: var(--strong)">${t}</p>`;
const T18 = M.META.s18.traits, TB = M.META.burns.traits;
const go = ts => ts.filter(t => t[1]).map(t => t[0]), stay = ts => ts.filter(t => !t[1]).map(t => t[0]);
const list = xs => xs.length < 3 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;
const S = M.senseN;

export const PAGES = [
  {
    kicker: "5장", title: "비유적 표현", sub: "단어 선택, 이미지, 비교, 상징",
    body: `
      <p class="lede">작가는 한 가지를 한 번만, 또는 평이하게만 말하는 일이 드물다. 두 가지 뜻을 지닌 단어를 고르고, 한 사물을 다른 사물 곁에 놓아 그 특성이 옮겨 가게 하며, 한 대상에 생각이 쌓이게 하여 마침내 그 생각을 상징하게 한다.</p>
      <p>그림은 이 장의 핵심이 되는 움직임을 보여 준다. Shakespeare는 사랑하는 사람(<b>main subject</b>, 주된 대상, 빨강)을 “a summer’s day”(<b>comparison subject</b>, 비교 대상, 파랑) 곁에 놓는다. 특성이 여름날에서 하나씩 떠난다. 어떤 것은 건너가고(${list(go(T18))}), 어떤 것은 남으며(${list(stay(T18))}), 소네트의 요점은 남는 것에 있다. 비교를 읽는다는 것은 어떤 특성이 건너가는지, 그리고 왜 그런지를 묻는 일이다.</p>
      <p>이 장은 가장 작은 단위에서 가장 큰 단위로 나아간다. 문자 그대로의 의미와 비유적 의미, 둘 이상의 뜻을 가진 단어, 지시 대상과 모호성, 반복과 소리, 묘사어와 심상(imagery), 직유, 은유와 문맥의 역할, 과장법·절제된 표현(understatement)·의인법, 확장 은유와 conceit(기발한 비유), 인유(allusion), 상징과 모티프, 그리고 마지막으로 에세이에서 비교에 관해 쓰는 방법이다. 예시는 시험 지문처럼 시, 단편 소설, 장편 소설에서 가져왔다.</p>
      <p>AP 시험에서 단어 선택, 심상, 상징에 관한 문제는 객관식의 10–13%를 차지하고, 비교에 관한 문제가 또 10–13%로, 합쳐서 20–26%이다. Poetry Analysis 에세이는 다른 어느 장보다 이 장에 크게 기댄다. 문제는 기법의 이름을 대라고 하지 않는다. 그 말들이 무엇을 하는지를 묻는다.</p>
    `,
    cam: { target: [ST.meta, 3.2, 0], az: -6, el: 10, dist: 60 }, lit: 'traits', look: {}, scene: 'meta',
    fig: "특성은 한 대상에서 다른 대상으로 건너간다",
  },
  {
    kicker: "5.A", title: "문자 그대로와 비유", sub: "말이 말 그대로만을 뜻할 수 없을 때",
    body: `
      <p class="lede">A <b>literal</b> meaning is what the words say at face value. A <b>figurative</b> meaning is what they stand for beyond it. Most figurative language announces itself the same way: taken literally, the words stop making sense.</p>
      ${poem(M.HOPE, "Emily Dickinson, “Hope is the thing with feathers” (Poems, Second Series, 1891), 1–8행")}
      <p>Read line 1 literally and you have a bird. Line 2 breaks the literal reading: no bird “perches in the soul”. The song has no words, and it never stops. Each line of context pushes the reading further from a bird and toward a feeling, as the pointer swings in the figure. By line 8, the “little bird” that “kept so many warm” is plainly hope, which comforts people in hard times (“the gale”, “the storm”).</p>
      <p>The skill is to <b>distinguish</b> the two, not to throw the literal away. The bird still matters: hope is small, light, easily overlooked, and yet it sings in a storm. The figurative meaning is built out of the literal one.</p>
      <p>On the exam the stem reads “In context, the phrase … most nearly suggests” or “The phrase … can best be understood as”. Two traps: the <b>too-literal</b> choice (the speaker hears a real bird) and the choice that is figurative but <b>unsupported</b> (hope as a trap or a burden). The key is the reading the surrounding lines allow.</p>
      ${essay("Dickinson은 희망을 새로 만들어, 작지만 꺾이지 않는 것이 되게 한다. “little bird”는 “sweetest in the gale” 노래하므로, 희망은 가장 필요한 바로 그때 가장 강하다.")}`,
    cam: { target: [ST.lit - 2.8, 2.6, 0], az: -6, el: 10, dist: 54 }, lit: 'figurative', look: {}, scene: 'lit',
    fig: "문맥이 독해를 흔든다",
  },
  {
    kicker: "5.A", title: "둘 이상의 뜻을 가진 단어", sub: "denotation, connotation, 그리고 그 사이의 뉘앙스",
    body: `
      <p class="lede">A word’s <b>denotation</b> is its dictionary meaning. Its <b>connotations</b> are the associations it brings with it. Words with several meanings, or strong connotations, “add nuance or complexity” to a text.</p>
      ${poem(M.LONDON.slice(0, 4), "William Blake, “London” (Songs of Experience, 1794; modernized spelling), 1–4행")}
      <p>“Chartered” denotes something granted a charter: a city’s rights, a company’s license. Charters were documents of liberty. Blake turns the word against itself. If a street is chartered, someone owns it, maps it, hires it out; and in line 2 even the river is chartered, as if nature itself had been bought. In the figure the denotation sits at the core and the connotations ring outward one at a time: ${list(M.CONN.rings)}.</p>
      <p>Line 3 doubles a word too. Blake’s own engraved plate reads “And mark in every face I meet”, a verb (I notice) beside the noun “Marks” in line 4; this edition prints “A mark”. Either way, seeing and scarring become the same act.</p>
      <p>Connotation is the difference between near-synonyms. Scrooge is “covetous”, not “thrifty”: the same habit, judged. When a question asks why a writer chose a word, compare it with the plainer word the writer did not choose.</p>
      <p>Exam stems: “The word … in line 1 most nearly means” (choose the meaning that fits this context, not the most common one) and “The repetition of ‘chartered’ chiefly emphasizes”. A trap: the choice that gives the word’s modern or everyday sense.</p>
      ${essay("Blake는 Thames 강마저도 “chartered”라고 부름으로써, London의 어떤 것도, 자연조차도 소유에서 자유롭지 못하다고 암시한다. 한때 자유를 뜻하던 단어가 이제는 통제를 뜻한다.")}`,
    cam: { target: [ST.conn - 1.2, 2.0, 0.6], az: -4, el: 34, dist: 58 }, lit: 'rings', look: {}, scene: 'conn',
    fig: "한 단어, 의미의 고리들",
  },
  {
    kicker: "5.B", title: "지시 대상과 모호성", sub: "“it”이 가리키는 것, 그리고 열려 있는 독해",
    body: `
      <p class="lede">An <b>antecedent</b> is a word, phrase or clause that comes before its <b>referent</b>, the pronoun or noun that points back to it. When a referent could point to more than one antecedent, it is <b>ambiguous</b>, and that changes the interpretation.</p>
      ${prose(M.YGB.filter(Boolean).join(' ').replace('a pink ribbon. “My', 'a pink ribbon.</p><p style="margin: 0 0 .5em">“My'), "Nathaniel Hawthorne, “Young Goodman Brown” (1835; Mosses from an Old Manse, 1846)")}
      <p>“The young man seized it”: “it” has one antecedent, “something”, and the next clause names it, a pink ribbon. Then “My Faith is gone!” Faith is his wife’s name, and faith is what a Puritan would fear to lose. The sentence means both: he believes his wife has joined the witches, and with her he loses his belief that anyone is good (“There is no good on earth”). The figure sends the phrase to one antecedent, then the other, then both.</p>
      <p><b>Ambiguity</b> more broadly “allows for different readings and understandings of a text by different readers”. Hawthorne builds it in on purpose. Near the end he asks: “Had Goodman Brown fallen asleep in the forest and only dreamed a wild dream of a witch-meeting? Be it so if you will.” Frost’s speaker says he “shall be telling this with a sigh”: of regret, of contentment, or of a man who knows his story is a little untrue.</p>
      <p>On the exam: “The pronoun ‘it’ in line 6 refers to” (trap: the nearest noun, not the right one). For ambiguity, a good answer does not pick one reading and discard the other; it explains what holding both does.</p>
      ${essay("“Faith”가 그의 아내와 그의 믿음을 모두 가리키기 때문에, Brown의 외침은 사적인 상실과 영적인 상실을 하나로 녹여, 한 사람에 대한 신뢰를 잃는 일이 모든 사람에 대한 신뢰를 잃는 일이 되게 한다.")}`,
    cam: { target: [ST.fork - 1.8, 2.8, 0], az: -6, el: 10, dist: 54 }, lit: 'refer', look: {}, scene: 'fork',
    fig: "한 구절, 두 개의 선행사",
  },
  {
    kicker: "5.B", title: "반복과 소리", sub: "메아리로 강조하기: 반복되는 단어, 두운",
    body: `
      <p class="lede">Words or phrases “may be repeated to emphasize ideas or associations”. <b>Alliteration</b>, the same first sound in nearby words, ties those words together and stresses what they share.</p>
      ${poem(M.LONDON, "William Blake, “London” (1794), 1–8행")}
      <p>The figure counts them off the lines. “Every” comes ${M.N_EVERY} times in eight lines: every face, every cry, every man, every voice, every ban. Repetition turns one sight into a whole city; no one escapes. Then the m- sounds, ${M.N_M} of them: “mark … meet … Marks … marks … man … mind-forged manacles”. Alliteration links the marks on faces to the “manacles” the speaker hears, and “mind-forged” says who made the chains: the people’s own minds.</p>
      <p>Prose repeats, too. Dickens opens a novel with a chain of paired clauses:</p>
      ${prose(M.CITIES, "Charles Dickens, A Tale of Two Cities (1859), 첫 부분")}
      <p>Each pair repeats a frame (“it was the … of …”) and reverses its content, so the repetition itself argues that the age was both at once.</p>
      <p>You will not be asked to label meter or rhyme schemes. You may be asked what a repetition or a sound pattern does: “The repetition of ‘every’ in lines 5–7 chiefly serves to”. The answer names an effect (universality, insistence, a growing intensity), not the device.</p>
      ${essay("둘째 연 내내 반복되는 Blake의 “every”는 고통을 보편적인 것으로 만들고, “mind-forged manacles”의 두운은 그가 보는 흔적을 사람들 자신 말고는 아무도 만들지 않은 사슬과 묶는다.")}`,
    cam: { target: [ST.echo - 1.8, 2.4, 0], az: -6, el: 10, dist: 46 }, lit: 'every', look: {}, scene: 'echo',
    fig: "메아리 세기",
  },
  {
    kicker: "5.D", title: "묘사어와 감각적 심상", sub: "형용사와 부사, 감각에 호소하는 이미지",
    body: `
      <p class="lede">Descriptive words, such as adjectives and adverbs, qualify the things they describe and shape how a reader meets them. They also build <b>sensory imagery</b>: language that reaches sight, sound, touch, taste or smell.</p>
      ${prose(M.CAROL, "Charles Dickens, A Christmas Carol (1843), Stave One")}
      <p>Seven descriptive words pile on Scrooge before a single action: “squeezing, wrenching, grasping, scraping, clutching, covetous, old”. Five of them are verbs turned into adjectives, so even at rest he is gripping something. The narrator’s judgment arrives through the modifiers.</p>
      ${poem(M.OWEN, "Wilfred Owen, “Dulce et Decorum Est” (Poems, 1920), 1–14행")}
      <p>Owen’s images in the figure fall into bins: ${S('sight')} of sight, ${S('sound')} of sound, ${S('body')} of touch and the body. The body wins: “Bent double”, “Knock-kneed”, “limped on, blood-shod”. The soldiers are experienced through aching, failing bodies, and sight comes last and dim, “through the misty panes”.</p>
      <p>An image “can be literal or it can be a form of a comparison”. “Bent double” is literal; “like old beggars under sacks” is an image and a simile at once, and it ages young men into beggars.</p>
      <p>Exam stems: “The imagery in lines 1–8 chiefly emphasizes”, “The descriptive details … serve primarily to”. Distractors name a sense the lines do not use, or an effect (heroism, excitement) the details work against.</p>
      ${essay("Owen의 이미지는 무엇보다 몸에 관한 것(“Knock-kneed”, “blood-shod”, “lame”)이어서, 독자는 무엇이든 보기 전에 행군을 피로로 느끼게 되고, 제목이 약속하는 영광은 끝내 나타나지 않는다.")}`,
    cam: { target: [ST.senses - 1.9, 2.6, 0], az: -6, el: 10, dist: 50 }, lit: 'bins', look: {}, scene: 'senses',
    fig: "감각별로 본 이미지",
  },
  {
    kicker: "5.D", title: "패턴으로서의 심상", sub: "많은 이미지, 하나의 생각",
    body: `
      <p class="lede">A collection of images, <b>imagery</b>, can emphasize an idea in part of a text or all through it. One image is a detail; a pattern of them is an argument.</p>
      ${poem(M.AUTUMN, "John Keats, “To Autumn” (1820), 1–11행")}
      <p>Almost every line adds weight. Autumn and the sun “load and bless” the vines; the apples “bend” the trees; fruit is filled “to the core”; the gourd swells, the hazel shells are plumped, flowers keep budding “more, / And still more”. The figure drops each image of plenty into one vessel, the stanza, until the last one, “o’er-brimm’d”, sits above the rim.</p>
      <p>The pattern has a turn inside it. Fullness is ripeness, and ripeness is the point just before decay. The bees “think warm days will never cease”, which tells us they will. Keats’s later stanzas move from plenty toward ending: the “soft-dying day”, the “stubble-plains”, the “gathering swallows”. Read the pattern and you see the poem’s shape: it celebrates autumn because it is the end.</p>
      <p>On the exam, a pattern question looks like “The images in lines 3–8 have in common” or “Throughout the passage, the imagery of … suggests”. Find what the images share, then ask what changes in the pattern, and where.</p>
      ${essay("Keats는 첫 연을 가득 찬 이미지, 곧 열매가 얹히고, 휘고, 부풀고, “o’er-brimm’d”되는 모습으로 채워서 풍요 자체가 경고가 되게 한다. 계절은 비워지는 일만 남을 만큼 가득 찼다.")}`,
    cam: { target: [ST.pattern - 3.5, 2.6, 0], az: -6, el: 12, dist: 46 }, lit: 'fullness', look: {}, scene: 'pattern',
    fig: "가장자리를 넘도록 채워지다",
  },
  {
    kicker: "6.A", title: "직유", sub: "main subject, comparison subject, 그리고 옮겨 가는 것",
    body: `
      <p class="lede">A <b>simile</b> uses “like” or “as” to liken two things, in order to transfer the traits or qualities of one to the other. The thing being described is the <b>main subject</b>; the thing it is compared to is the <b>comparison subject</b>.</p>
      ${poem(M.BURNS, "Robert Burns, “A Red, Red Rose” (1794), 1–12행")}
      <p>Main subject: “my Luve”. Comparison subject: “a red, red rose, / That’s newly sprung in June”. In the figure the rose offers its traits: ${list(go(TB))} cross to the beloved; ${list(stay(TB))} stay behind. Nothing in the song asks for thorns. And the poem itself rules out wilting: the speaker will love “Till a’ the seas gang dry”.</p>
      <p>The second simile adds what the rose cannot: “like the melodie / That’s sweetly play’d in tune”. A rose is seen; a melody is heard, and it is in tune, in harmony. Two comparison subjects make the love both beautiful and harmonious.</p>
      <p>The function “relies on the selection of the objects being compared as well as the traits”. Owen’s soldiers, “like old beggars under sacks”, could have been compared to anything; he chose the poorest, most bent figures he could find. The choice is the meaning.</p>
      <p>Exam stems: “The simile in lines 1–2 serves to”, “The comparison of … to … emphasizes”. Wrong answers transfer the wrong trait (the rose’s fragility) or describe the comparison subject instead of the main subject.</p>
      ${essay("Burns는 자신의 사랑을 “newly sprung in June”한 장미에 견주어 장미의 신선함과 빛깔을 주고, 이어 사랑이 바다보다 오래가리라 맹세함으로써 장미의 짧은 삶을 거부한다.")}`,
    cam: { target: [ST.meta, 3.2, 0], az: 6, el: 8, dist: 54 }, lit: 'comp', look: { sim: 1 }, scene: 'meta',
    fig: "직유: 장미에서 온 특성들",
  },
  {
    kicker: "6.B", title: "은유", sub: "“like” 없는 비교, 그리고 그것이 고르는 특성",
    body: `
      <p class="lede">A <b>metaphor</b> implies a likeness between two usually unrelated things to reveal or stress something about one of them, “though the differences between the two may also be revealing”. Like a simile, it has a main subject and a comparison subject.</p>
      ${poem(M.S18, "William Shakespeare, Sonnet 18 (1609)")}
      <p>Main subject: “thee”. Comparison subject: “a summer’s day”. Readers bring what they already know of summer: warmth, beauty, ease. Shakespeare lets only some of it across. The beloved is “more lovely and more temperate”, and fair. Then he lists what stays behind: “Rough winds”, a “lease” “all too short”, a sun “too hot” or “dimm’d”, and above all fading. The figure plays that sorting.</p>
      <p>A metaphor focuses not on the objects but on “the particular traits” of them. Here the differences are the argument: the beloved has a summer that will not end, “thy eternal summer shall not fade”, because the poem itself preserves it (“So long lives this, and this gives life to thee”). The sonnet starts by comparing a person to summer and ends by claiming that poetry beats time.</p>
      <p>Exam stems: “The speaker’s comparison in line 1 is primarily developed by”, “In lines 9–12 the speaker suggests that the beloved differs from a summer’s day in that”. A trap: assuming every trait of the comparison subject transfers.</p>
      ${essay("Shakespeare는 사랑하는 이를 여름날에 견주는데, 그것은 그 비교가 담을 수 없는 것을 보여 주기 위해서일 뿐이다. 여름은 바람이 불고, 짧고, 시들지만, 사랑하는 이의 “eternal summer”는 소네트가 간직하기에 지속된다.")}`,
    cam: { target: [ST.meta, 3.4, 0], az: -10, el: 12, dist: 51 }, lit: 'main', look: {}, scene: 'meta',
    fig: "건너가는 것과 남는 것",
  },
  {
    kicker: "6.B", title: "문맥이 정한다", sub: "비교가 옮기는 것은 그 주변에 달려 있다",
    body: `
      <p class="lede">The same comparison can carry different traits. What is happening in the text determines what transfers, and a comparison can carry a perspective as well as a meaning.</p>
      <p>Take a sentence written for Atlas: “He was a lion.” Said of a soldier at the gate, it means courage. Said of a guest at a buffet, it means greed. The comparison subject is the same; the context chooses the trait.</p>
      ${poem(M.HUGHES, "Langston Hughes, “Mother to Son” (The Crisis, 1922), 1–13행")}
      <p>A crystal stair could be fragile, clear as glass, smooth and polished, grand and costly. The lines that follow decide which. “Tacks”, “splinters”, “boards torn up”, “no carpet”: every detail is a stair that is rough, cheap and unfinished. So the traits that matter are smoothness and grandeur, the stair of a wealthy house, and the metaphor is negative: life “ain’t been” that. In the figure the context lines light first, and only those two traits pass through them.</p>
      <p>The perspective comes with it. The mother does not complain about the stair; she keeps “a’climbin’ on”, “reachin’ landin’s”, “turnin’ corners”. The metaphor carries her attitude: hard-won endurance, offered to her son as an example.</p>
      <p>On the exam, the right answer for a comparison is the one the passage around it supports. Before choosing, reread two lines before and after.</p>
      ${essay("Hughes는 삶을 그것이 아닌 것, 곧 “crystal stair”로 정의하고, 이어지는 못, 가시, 없는 카펫이 빠진 특성을 분명히 한다. 어머니의 삶에는 부가 사 주는 매끄러움이 전혀 없었고, 그럼에도 그녀는 그 삶을 올라왔다.")}`,
    cam: { target: [ST.ctx - 1.8, 2.8, 0], az: -6, el: 10, dist: 60 }, lit: 'gate', look: {}, scene: 'ctx',
    fig: "문맥이 일부 특성만 통과시킨다",
  },
  {
    kicker: "5.B", title: "과장법과 절제된 표현", sub: "특성을 사실보다 더 크게 또는 더 작게 만들기",
    body: `
      <p class="lede"><b>Hyperbole</b> exaggerates; <b>understatement</b> minimizes. Either one focuses attention on the trait it distorts and conveys a perspective on it.</p>
      ${poem(M.BURNS.slice(5, 14), "Robert Burns, “A Red, Red Rose” (1794), 5–12행", 5)}
      <p>No love lasts until the seas run dry or the rocks melt in the sun. Burns knows it, and so does the reader. The exaggeration is not a lie but a measure: it says how the love feels from inside, larger than any natural limit. In the figure the red column grows far past the plain fact.</p>
      ${poem(M.S130.slice(0, 1), "William Shakespeare, Sonnet 130 (1609), 1행")}
      ${poem(M.S130.slice(1), "같은 소네트, 11–14행", M.S130_AT[1])}
      <p>Shakespeare goes the other way. Poets of his day compared their mistresses’ eyes to suns and their walk to a goddess’s. Sonnet 130 shrinks every trait to its plain size: her eyes are “nothing like the sun”, and “when she walks, treads on the ground”. The understatement mocks the inflated conventions, “false compare”, and in the couplet turns into a stronger compliment: a real woman, loved as she is, is “as rare” as any of those goddesses.</p>
      <p>Exam stems: “The hyperbole in lines 7–10 chiefly serves to”, “The speaker’s understatement in line 12 suggests”. The trap is reading the distortion literally (the speaker expects the seas to dry) or missing the tone it sets (sincere, ironic, mocking).</p>
      ${essay("Burns는 자신의 사랑을 불가능한 것, “Till a’ the seas gang dry”로 재고, Shakespeare는 평범한 사실, “treads on the ground”하는 여인으로 잰다. 하나는 감정의 깊이를 보이려 과장하고, 다른 하나는 진짜 사랑에는 과장이 필요 없음을 보이려 절제한다.")}`,
    cam: { target: [ST.scale, 2.4, 0], az: -6, el: 8, dist: 38 }, lit: 'hyper', look: {}, scene: 'scale',
    fig: "실제보다 크고, 작게",
  },
  {
    kicker: "6.C", title: "의인법", sub: "사물에 사람의 특성을, 사람에게 사물의 특성을",
    body: `
      <p class="lede"><b>Personification</b> is a comparison that gives a human trait to a nonhuman object, entity or idea, and so characterizes it.</p>
      ${poem(M.CHARIOT, "Emily Dickinson, “Because I could not stop for Death” (“The Chariot”, Poems, 1890), 1–8행")}
      <p>Death is “kindly”, he “stopped for me”, “knew no haste”, and the speaker puts away her work “For his civility”. In the figure each human quality lands on Death, and a gentleman caller takes shape around him. Personification here does more than decorate: it makes the most feared thing courteous and patient, a suitor taking a lady for a drive, and so lets the poem treat dying calmly, even strangely pleasantly. That calm is the poem’s unsettling tone.</p>
      <p>Keats does the same for a season: in the second stanza of “To Autumn” Autumn sits “careless on a granary floor, / Thy hair soft-lifted by the winnowing wind”, a harvest worker resting.</p>
      <p>The reverse move also characterizes. When a writer gives a person the qualities of a nonhuman object, the narrator or speaker “communicates an attitude about that person”. Dickens’s Scrooge is “Hard and sharp as flint, from which no steel had ever struck out generous fire; secret, and self-contained, and solitary as an oyster.” The figure gives him a stone shell. Flint will make a spark only when struck; Scrooge never has. The narrator’s scorn is in the stone.</p>
      <p>Exam stems: “The personification of death in lines 1–4 primarily serves to”, “The comparison of Scrooge to flint suggests the narrator regards him as”. A trap: calling the effect “frightening” when the human traits given are kind.</p>
      ${essay("Dickinson은 Death를 “kindly stopped”한 공손한 마부로 만들어 공포를 예의로 바꾸고, 화자가 무덤으로 가는 길이 끝이라기보다 거절할 겨를이 없었던 드라이브처럼 느껴지게 한다.")}`,
    cam: { target: [ST.pers - 0.6, 3.0, 0], az: -6, el: 8, dist: 52 }, lit: 'death', look: {}, scene: 'pers',
    fig: "신사가 된 Death",
  },
  {
    kicker: "6.B", title: "확장 은유와 conceit", sub: "하나의 비교, 시 전체로 전개되다",
    body: `
      <p class="lede">An <b>extended metaphor</b> is a comparison of main subject and comparison subject that persists through part or all of a text and grows through added details, similes and images. Its meaning, too, depends on context. A <b>conceit</b> is an extended metaphor, usually in poetry, that develops a complex comparison in a surprising or paradoxical way, often between the natural world and an individual.</p>
      ${poem(M.DONNE.slice(30), "John Donne, “A Valediction: forbidding mourning” (1633; Grierson’s old-spelling text), 25–36행", 25)}
      <p>A man about to travel tells his wife not to weep. Their two souls, he argues, are like a pair of drawing compasses: two legs, one instrument. Donne then works the comparison out detail by detail, as the figure does. She is the “fixt foot” in the center; when he roams, her leg “leanes, and hearkens after it”, and stands upright again “as that comes home”. Her steadiness keeps his path true, “Thy firmnes makes my circle just”, and a compass circle ends where it began, as he will return to her.</p>
      <p>The surprise is the point. A compass is cold, mathematical, a tool; love poems compare women to roses. Donne’s choice says their love is not of the senses (“Dull sublunary lovers love / (Whose soule is sense)”) but of the mind, precise and unbreakable. Earlier the poem compares their souls to gold “to ayery thinnesse beate”: separation stretches their love without breaking it. Hughes’s crystal stair is an extended metaphor too: tacks, landings and corners all extend it.</p>
      <p>The exam does not ask you to label a conceit. It asks how a comparison develops: “The comparison in lines 25–36 is extended primarily through”, “The image of the circle in line 35 suggests”.</p>
      ${essay("Donne는 컴퍼스를 세 연에 걸쳐 확장하여 모든 움직임이 약속이 되게 한다. 그녀의 고정된 다리가 그의 다리를 따라 기울고, 그녀의 확고함이 그의 원을 “just”하게 하며, 원이 출발점으로 돌아오는 것은 그가 그녀에게 돌아오는 것이 된다.")}`,
    cam: { target: [ST.chain - 1.2, 4.0, 0], az: -8, el: 20, dist: 61 }, lit: 'compass', look: {}, scene: 'chain',
    fig: "하나의 컴퍼스로서의 두 영혼",
  },
  {
    kicker: "6.D", title: "인유", sub: "텍스트 밖의 언급, 그리고 그것이 불러오는 것",
    body: `
      <p class="lede">An <b>allusion</b> refers to something outside the text: a literary work, including myths and sacred texts; a painting or a piece of music; or a person, place or event. Because writer and reader share knowledge of it, the allusion brings emotional or intellectual associations with it.</p>
      ${poem(M.NIGHT1, "John Keats, “Ode to a Nightingale” (1820), 1–4행")}
      ${poem(M.NIGHT7, "같은 시, 61–67행", 61)}
      <p>“Lethe-wards” points to Greek myth: Lethe is the river of forgetting in the underworld. In one word, the speaker’s numbness becomes a drift toward oblivion and death. “The sad heart of Ruth” points to the Book of Ruth: a Moabite widow who left her own people to follow her mother-in-law to Bethlehem and gleaned grain in the fields of Bethlehem. Keats never retells the story; the allusion brings back exile, homesickness and loyalty in a line (“corn”, in British use, is grain). In the figure, each phrase opens a thread to its source, and the associations travel back.</p>
      <p>Titles allude, too. Owen’s “Dulce et Decorum Est” quotes the Roman poet Horace: “it is sweet and fitting to die for one’s country”. The poem ends by calling that line “The old Lie”.</p>
      <p>On the exam, you will not need to know an obscure source; the passage or a footnote will give what you need. The question is what the reference does: “The reference to Ruth in lines 65–67 serves primarily to”. Distractors summarize the source instead of saying what it adds to the poem.</p>
      ${essay("Keats는 나이팅게일의 노래를 “alien corn” 사이에서 “sick for home”한 Ruth의 귀에 놓아, 새의 시간을 초월한 목소리가 세월을 건너 망명자들에게 들리게 하고, 화자 자신의 그리움이 오랜 인간의 슬픔에 합류하게 한다.")}`,
    cam: { target: [ST.allu - 0.8, 2.8, -0.8], az: -8, el: 14, dist: 56 }, lit: 'thread', look: {}, scene: 'allu',
    fig: "텍스트 밖으로 이어진 실",
  },
  {
    kicker: "5.C", title: "기호", sub: "어떤 관념을 상징하게 된 사물",
    body: `
      <p class="lede">When a material object comes to represent an idea, it becomes a <b>symbol</b>. A symbol can mean different things to different readers and in different contexts.</p>
      <p>Some symbols are <b>conventional</b>: readers bring associations before they start (a dove for peace, dawn for a new beginning, a rose for love). Others are <b>contextual</b>: they come to mean something only through their use in one text.</p>
      <p>The scarlet letter is both. It begins as the Puritans’ conventional sign of sin, an A on Hester Prynne’s breast. Hawthorne then lets it gather meanings, as the figure stacks them chapter by chapter:</p>
      <ul>${M.LETTER.map(l => `<li>${l.ch}장: “${l.words}”</li>`).join('')}</ul>
      <p>By the last chapter, the letter has “ceased to be a stigma” and become “a type of something to be sorrowed over, and looked upon with awe, yet with reverence too.” The object never changes; what the town sees in it does. And how characters read a symbol shows their attitudes: the townspeople who “refused to interpret the scarlet A by its original signification” have softened toward Hester.</p>
      <p>Fitzgerald’s green light is purely contextual. Nick first sees “${M.GATSBY[0].words}”. By chapter ${M.GATSBY[1].ch}, with Daisy beside him, “${M.GATSBY[1].words}” In the last chapter: “${M.GATSBY[2].words}” A light on a dock becomes a dream, shrinks back to a light, and grows into the future itself.</p>
      <p>Settings can be symbols too: see Chapter 2, Setting. On the exam: “The scarlet letter functions in the passage primarily as” (the answer is tied to this passage, not to the whole novel unless given).</p>
      ${essay("Hawthorne은 글자를 그대로 두고 그것을 읽는 사람들을 바꾼다. Hester의 수치를 표시하던 A는 “Able”을 거쳐 마침내 존경을 뜻하게 되며, 그래서 이 상징은 그녀의 변화보다 마을의 마음이 바뀐 것을 기록한다.")}`,
    cam: { target: [ST.sym, 3.6, 0.6], az: -6, el: 12, dist: 44 }, lit: 'meanings', look: {}, scene: 'sym',
    fig: "의미를 모으는 상징",
  },
  {
    kicker: "5.C", title: "모티프와 상징적 인물", sub: "되풀이되는 사물, 어떤 관념을 대표하는 인물",
    body: `
      <p class="lede">A <b>motif</b> is a unified pattern of recurring objects or images that emphasizes a significant idea in large parts of, or all through, a text. Where a symbol is one object meaning more, a motif is an object coming back.</p>
      <p>In “Young Goodman Brown” the pink ribbons of Faith’s cap recur ${M.RIBBONS.length} times. The figure runs down the story’s ${M.YGB_PARAS.length} paragraphs (each bar one paragraph, as long as the real one) and pulls out each ribbon where it falls:</p>
      <ul>${M.RIBBONS.map(r => `<li>“${r.words}”: ${r.means}</li>`).join('')}</ul>
      <p>Pink is a color of youth and innocence, and the ribbons are what Brown sees of his wife as he leaves. When one flutters down in the forest, the innocence he trusted seems to fall with it; when he returns and sees them again, he can no longer believe in what they meant. The motif tracks the loss.</p>
      <p>When a character comes to represent an idea, that character becomes <b>symbolic</b>; some symbolic characters are so common they are archetypal. Faith is named for what she represents (“Faith, as the wife was aptly named”), so losing her and losing faith are one event. The exam will not ask you to identify or label archetypes.</p>
      <p>Motif questions often span a whole passage: “The recurring references to … serve to”, “Over the course of the passage, the image of … changes from … to”. Track each recurrence and what has changed around it.</p>
      ${essay("Hawthorne은 작별할 때, 숲에서, 집에 돌아올 때 Faith의 분홍 리본으로 되돌아온다. 그래서 같은 작은 사물이 Brown의 몰락의 각 단계, 곧 신뢰, 의심, 절망, 그리고 되돌릴 수 없는 냉담함을 표시한다.")}`,
    cam: { target: [ST.motif, 5.2, 0], az: -4, el: 8, dist: 58 }, lit: 'ribbons', look: {}, scene: 'motif',
    fig: "되풀이되는 리본",
  },
  {
    kicker: "6.B", title: "비교에 관해 쓰기", sub: "기법의 이름만이 아니라 특성을 말하라",
    body: `
      <p class="lede">Multiple comparisons can combine and affect one another in complex ways. An essay that does justice to them names what each one transfers and how they build.</p>
      ${poem(M.S73, "William Shakespeare, Sonnet 73 (1609)")}
      <p>Three comparison subjects, one main subject (“me”): ${M.S73_IMG.map(c => c.comp).join('; ')}. Each is a shorter span than the last: a season, then the hour after sunset, then a fire burning on its own ashes. The figure lines them up and shows each one ending sooner; the speaker’s time is running out faster with every quatrain. And each adds a trait: autumn gives bareness and cold, twilight gives the coming of “black night”, “Death’s second self”, and the fire gives the strangest one, that the speaker is “Consum’d with that which it was nourish’d by”: life itself uses life up. The couplet turns to the listener: knowing this “makes thy love more strong”.</p>
      <p>How to write about a comparison:</p>
      <ul>
        <li><b>Name both subjects</b>: the main subject and the comparison subject.</li>
        <li><b>Name the traits that transfer</b>, and if it matters, the ones that do not.</li>
        <li><b>Say what the transfer does</b> for the text’s larger idea or the speaker’s attitude.</li>
        <li><b>For several comparisons, say how they relate</b>: they build, narrow, contrast, or one corrects another.</li>
      </ul>
      <p>Weak (names the device only): “Shakespeare uses metaphors of autumn, twilight and fire.”</p>
      ${essay("Shakespeare는 자신을 가을에, 다음에는 황혼에, 그다음에는 꺼져 가는 불에 견주며, 각각 앞보다 짧은 기간이어서 시가 진행될수록 화자에게 남은 시간이 줄어드는 듯하고, 대구의 “love that well”하라는 호소는 사행시마다 더 절박해진다.")}
      <p>The strong sentence earns evidence-and-commentary credit on the Poetry Analysis rubric because its commentary explains how the choices build meaning. A thesis that also names the complexity (the comparisons console as they warn) reaches toward the sophistication point.</p>`,
    cam: { target: [ST.s73 - 2.2, 3.0, 0], az: -6, el: 8, dist: 55 }, lit: 'images', look: {}, scene: 's73',
    fig: "세 가지 끝, 점점 더 일찍",
  },
];

const ech = s => M.echoU(M.U(s, 'echo'));
export const PLATES = {
  comp: { text: "Comparison subject: main subject가 견주어지는 대상. 그 특성은 제시되어 있고, 어떤 것이 건너가는지는 텍스트가 정한다.", facts: () => [["Sonnet 18", M.META.s18.comp], ["Burns", M.META.burns.comp]] },
  main: { text: "Main subject: 비교가 묘사하는 대상. 텍스트가 보내는 특성만 가져간다.", facts: () => [["Sonnet 18", M.META.s18.main], ["Burns", M.META.burns.main]] },
  traits: { text: "각 특성이 차례로 comparison subject를 떠난다. 빨강은 main subject로 건너가고, 파랑은 시도했다가 되돌아온다.", facts: () => [["Sonnet 18, 건너간 것", go(T18).join(', ')], ["Sonnet 18, 남은 것", stay(T18).join(', ')]] },
  hopeText: { text: "Dickinson의 시: 1행이 그 구절이고, 2–4행(불이 들어오면서 파랗게)이 문자 그대로의 새를 배제하는 문맥이다.", facts: () => [['lines', `${M.HOPE.filter(Boolean).length}`], ['published', '1891']] },
  literal: { text: "문자 그대로의 독해: 깃털 달린 진짜 새. 2행이 이를 깨뜨린다. 영혼에 앉는 새는 없다.", facts: () => [['reading', M.LIT.literal]] },
  figurative: { text: "문맥이 요구하는 비유적 독해: 새의 작음, 노래, 인내를 부여받은 희망.", facts: () => [['reading', M.LIT.figurative]] },
  londonText: { text: "Blake의 첫 연. “chartered”가 있는 두 줄이 표시되어 있다.", facts: () => [['published', "1794, Songs of Experience"]] },
  word: { text: "단어 자체와, 중심에 놓인 denotation(파랑).", facts: () => [['denotation', M.CONN.core]] },
  rings: { text: "시가 그 단어에 주는 connotation들이 하나씩 바깥으로 고리를 이룬다.", facts: () => M.CONN.rings.map((r, i) => [`${i + 1}`, r]) },
  ygbText: { text: "Gutenberg판에 인쇄된 대로의 Hawthorne의 숲 장면. 파랑: “it”과 그 antecedent. 빨강: “My Faith is gone!”", facts: () => [['story', '1835']] },
  wife: { text: "“My Faith”의 antecedent 하나: 그의 아내, 이름이 Faith.", facts: () => [['', "“Faith, as the wife was aptly named”"]] },
  belief: { text: "다른 하나: 그의 믿음, 세상에 선이 있다는 그의 신념.", facts: () => [['', "“There is no good on earth”"]] },
  refer: { text: "각 화살표는 단어에서 그것이 가리키는 것으로 되돌아가는 지시이다.", facts: s => [['now', M.forkStep(M.U(s, 'fork'))]] },
  londonLeaf: { text: "Blake의 첫 두 연. 빨강: “every”가 있는 줄. 파랑: m- 단어.", facts: () => [['“every”', `${M.N_EVERY} times`], ["m- 단어", `${M.N_M}`]] },
  every: { text: "반복: 줄에서 센 “every” 하나하나, 토큰 하나씩.", facts: s => [['counted', `${Math.min(ech(s).every, M.N_EVERY)} of ${M.N_EVERY}`]] },
  mwords: { text: "두운: mark, meet, Marks, marks, man, mind-forged, manacles.", facts: s => [['counted', `${Math.min(ech(s).m, M.N_M)} of ${M.N_M}`]] },
  owenText: { text: "Owen의 첫 두 연. 각 줄은 그 이미지가 닿는 감각의 색으로 표시되어 있다.", facts: () => [['lines', `${M.OWEN.filter(Boolean).length}`]] },
  bins: { text: "Owen이 닿는 감각, 줄마다 토큰 하나: 무엇보다 몸이다.", facts: () => M.SENSES.map(k => [k, `${S(k)} lines`]) },
  autumnText: { text: "Keats의 첫 연. 풍요의 이미지가 그릇을 채우는 대로 하나씩 표시되어 있다.", facts: () => [["풍요의 이미지", `${M.AUTUMN.length}개 행 중 ${M.FULL.length}개`]] },
  fullness: { text: "패턴: 모든 이미지가 하나의 생각, 곧 가득함에 더해지고, 마지막 이미지가 “o’er-brimm’d”로 가장자리 위에 얹힌다.", facts: () => [['images', `${M.FULL.length}`]] },
  hughesText: { text: "Hughes의 처음 열세 행. 빨강: 은유. 파랑: 그것을 결정하는 문맥 줄.", facts: () => [['published', "The Crisis, December 1922"]] },
  stair: { text: "Comparison subject: 수정 계단, 큰 저택의 계단.", facts: () => [['offers', M.CTX.traits.map(t => t[0]).join('; ')]] },
  gate: { text: "문맥: 못, 가시, 뜯겨 나간 널빤지, 카펫 없음. 그것은 자신과 대비되는 특성만 통과시킨다.", facts: () => [["통과시킴", go(M.CTX.traits).join('; ')], ["막음", stay(M.CTX.traits).join('; ')]] },
  life: { text: "Main subject, “life for me”는 crystal stair가 “ain’t been”이다. 그 특성들이 없다.", facts: () => [['attitude', "불평이 아닌 인내"]] },
  ctraits: { text: "계단의 특성이 하나씩 보내진다. 어느 것이 도착하는지는 문맥이 정한다.", facts: () => [['arrive', go(M.CTX.traits).join('; ')]] },
  plain: { text: "있는 그대로의 사실, 실제 크기: 각 기둥 옆의 흐릿한 윤곽.", facts: () => [['size', '1×']] },
  hyper: { text: "과장법: 바다가 마르고 바위가 녹을 때까지로 잰 Burns의 사랑.", facts: s => [['size', `${(1 + (M.SCALE.up - 1) * M.scaleW(M.U(s, 'scale'))).toFixed(1)}×`]] },
  under: { text: "절제된 표현: 누구와 다름없이 “treads on the ground”하는 Shakespeare의 연인.", facts: s => [['size', `${(1 + (M.SCALE.down - 1) * M.scaleW(M.U(s, 'scale'))).toFixed(2)}×`]] },
  death: { text: "Death, 사람이 아닌 관념이 사람의 성질이 하나씩 내려앉을 때마다 신사의 모습을 띤다.", facts: () => [['qualities', M.DEATH.join('; ')]] },
  human: { text: "Dickinson이 Death에게 주는 사람의 성질들.", facts: () => M.DEATH.map((d, i) => [`${i + 1}`, d]) },
  scrooge: { text: "그 반대: 사람에게 돌과 조개의 성질이 주어지고, 그와 함께 서술자의 태도가 따라온다.", facts: () => [['qualities', M.SCROOGE.join('; ')]] },
  donneText: { text: "Donne의 시 전체. 컴퍼스를 다룬 세 연에 차례로 불이 들어온다.", facts: s => [['now', M.chainStep(M.U(s, 'chain'))]] },
  compass: { text: "Conceit: 빨강은 그녀의 영혼, 고정된 다리. 파랑은 그의 영혼, 떠도는 다리. 하나의 이음매: 하나의 사랑.", facts: s => [['now', M.chainStep(M.U(s, 'chain'))]] },
  circle: { text: "그의 다리가 그리는 원은 그녀의 다리가 확고하기에 “just”하고, 시작한 곳에서 끝난다.", facts: s => [['drawn', `${Math.round(100 * M.chainU(M.U(s, 'chain')).turn)}%`]] },
  keatsText: { text: "Keats의 도입부와 일곱 번째 연. 인유(allusion)하는 줄은 실이 열릴 때 불이 들어온다.", facts: () => M.ALLU.map(a => [a.words, M.SOURCES[a.src]]) },
  sources: { text: "Allusion이 가리킬 수 있는 것: 신화와 성스러운 텍스트, 미술과 음악, 인물, 장소, 사건.", facts: () => M.ALLU.map(a => [M.SOURCES[a.src], a.words]) },
  thread: { text: "Allusion: 구절에서 그 출처로 이어지는 실, 그리고 되돌아오는 연상.", facts: () => M.ALLU.map(a => [a.words, a.brings.join(', ')]) },
  letter: { text: "주홍 글자 A: 첫 장부터 마지막 장까지의 같은 사물.", facts: () => [['novel', "1850, 24개 장"]] },
  meanings: { text: "소설이 진행되면서 그 글자가 불리는 이름, 의미마다 판 하나.", facts: s => M.LETTER.slice(0, M.symN(M.U(s, 'sym'))).map(l => [`ch. ${l.ch}`, `“${l.words}”`]) },
  novel: { text: "소설의 장들. 글자가 의미를 얻는 곳에 붉은 눈금.", facts: s => [['chapter', `${Math.floor(M.symCh(M.U(s, 'sym')))} of ${M.CHAPTERS}`]] },
  story: { text: "이야기 전체, 단락마다 막대 하나, 각각 실제 단락과 같은 길이.", facts: s => [['paragraph', `${Math.round(M.motifP(M.U(s, 'motif'))) + 1} of ${M.YGB_PARAS.length}`]] },
  ribbons: { text: "모티프: 리본이 되풀이될 때마다, 그리고 그 주변에서 일어나는 일.", facts: s => M.RIBBONS.slice(0, M.motifN(M.U(s, 'motif'))).map(r => [`¶ ${r.p + 1}`, r.means]) },
  faith: { text: "Faith: 아내이자, Brown이 잃게 될 것의 이름을 가진 상징적 인물.", facts: () => [['', "“Faith, as the wife was aptly named”"]] },
  s73Text: { text: "Sonnet 73: 사행시(quatrain) 셋, 각각 하나의 비교(파랑), 그리고 대구(빨강).", facts: () => [['quatrains', `${M.S73_IMG.length}`]] },
  images: { text: "세 개의 comparison subject, 각각 마지막 부분이 빨간, 점점 짧아지는 기간.", facts: () => M.S73_IMG.map(c => [c.comp, `${c.lines[0] + 1}–${c.lines[3] + 1}행`]) },
  speaker: { text: "Main subject인 화자: 각 비교가 같은 특성, 곧 끝에 가까움을 그에게 내려놓는다.", facts: () => [['couplet', "“love that well”"]] },
};
