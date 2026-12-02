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
    kicker: "第5章", title: "比喩表現", sub: "言葉の選び方・イメージ・比較・象徴",
    body: `
      <p class="lede">書き手が何かをたった一度だけ、あるいはただ平易にだけ言うことは、めったにありません。意味を2つ運ぶ語を選び、あるものを別のものの隣に置いて特徴を移し、ひとつの物に考えを集めさせて、やがてそれらを表すものにします。</p>
      <p>図は、この章の核心にある動きを見せます。Shakespeare は、恋人(<b>主題</b>、赤)を “a summer’s day”(<b>比較対象</b>、青)の隣に置きます。特徴は夏の日から1つずつ離れていきます。あるものは移り(${list(go(T18))}個)、あるものは残ります(${list(stay(T18))}個)。ソネットの要点は、残るもののほうにあります。比較を読むとは、どの特徴が移り、それはなぜかを問うことです。</p>
      <p>この章は、最小の単位から最大の単位へと進みます。字義的な意味と比喩的な意味。複数の意味をもつ語。指示対象(referent)とあいまいさ。反復と音。描写的な語とイメージ。直喩・隠喩と文脈の役割。誇張・控えめな表現・擬人法。拡張された隠喩とコンシート(conceit)。引喩(allusion)。象徴とモチーフ。そして最後に、エッセイで比較について書く方法です。例は、試験の文章と同じく、詩・短編小説・長編小説から取っています。</p>
      <p>AP 試験では、言葉の選び方・イメージ・象徴についての問題が選択問題の10〜13%、比較についての問題がさらに10〜13%を占め、合わせて20〜26%になります。Poetry Analysis(詩の分析)のエッセイは、ほかのどの章よりもこの章に頼ります。技法の名前を、名前のためだけに答えさせる問題は出ません。問われるのは、その言葉が何をしているかです。</p>`,
    cam: { target: [ST.meta, 3.2, 0], az: -6, el: 10, dist: 60 }, lit: 'traits', look: {}, scene: 'meta',
    fig: "特徴は、あるものから別のものへ移る",
  },
  {
    kicker: "5.A", title: "字義的と比喩的", sub: "言葉が、言っていることだけを意味しえないとき",
    body: `
      <p class="lede">A <b>literal</b> meaning is what the words say at face value. A <b>figurative</b> meaning is what they stand for beyond it. Most figurative language announces itself the same way: taken literally, the words stop making sense.</p>
      ${poem(M.HOPE, "Emily Dickinson, “Hope is the thing with feathers” (Poems, Second Series, 1891), 1–8行目")}
      <p>Read line 1 literally and you have a bird. Line 2 breaks the literal reading: no bird “perches in the soul”. The song has no words, and it never stops. Each line of context pushes the reading further from a bird and toward a feeling, as the pointer swings in the figure. By line 8, the “little bird” that “kept so many warm” is plainly hope, which comforts people in hard times (“the gale”, “the storm”).</p>
      <p>The skill is to <b>distinguish</b> the two, not to throw the literal away. The bird still matters: hope is small, light, easily overlooked, and yet it sings in a storm. The figurative meaning is built out of the literal one.</p>
      <p>On the exam the stem reads “In context, the phrase … most nearly suggests” or “The phrase … can best be understood as”. Two traps: the <b>too-literal</b> choice (the speaker hears a real bird) and the choice that is figurative but <b>unsupported</b> (hope as a trap or a burden). The key is the reading the surrounding lines allow.</p>
      ${essay("Dickinson は希望を鳥にして、小さくありながら打ち負かされないものにする。“little bird” は “sweetest in the gale” に歌うので、希望は最も必要とされるときにこそ最も強い。")}`,
    cam: { target: [ST.lit - 2.8, 2.6, 0], az: -6, el: 10, dist: 54 }, lit: 'figurative', look: {}, scene: 'lit',
    fig: "文脈が読みを振り動かす",
  },
  {
    kicker: "5.A", title: "複数の意味をもつ語", sub: "字義的意味(denotation)、含意(connotation)、その間のニュアンス",
    body: `
      <p class="lede">A word’s <b>denotation</b> is its dictionary meaning. Its <b>connotations</b> are the associations it brings with it. Words with several meanings, or strong connotations, “add nuance or complexity” to a text.</p>
      ${poem(M.LONDON.slice(0, 4), "William Blake, “London” (Songs of Experience, 1794; modernized spelling), 1–4行目")}
      <p>“Chartered” denotes something granted a charter: a city’s rights, a company’s license. Charters were documents of liberty. Blake turns the word against itself. If a street is chartered, someone owns it, maps it, hires it out; and in line 2 even the river is chartered, as if nature itself had been bought. In the figure the denotation sits at the core and the connotations ring outward one at a time: ${list(M.CONN.rings)}.</p>
      <p>Line 3 doubles a word too. Blake’s own engraved plate reads “And mark in every face I meet”, a verb (I notice) beside the noun “Marks” in line 4; this edition prints “A mark”. Either way, seeing and scarring become the same act.</p>
      <p>Connotation is the difference between near-synonyms. Scrooge is “covetous”, not “thrifty”: the same habit, judged. When a question asks why a writer chose a word, compare it with the plainer word the writer did not choose.</p>
      <p>Exam stems: “The word … in line 1 most nearly means” (choose the meaning that fits this context, not the most common one) and “The repetition of ‘chartered’ chiefly emphasizes”. A trap: the choice that gives the word’s modern or everyday sense.</p>
      ${essay("Blake は Thames 川さえ “chartered” と呼ぶことで、ロンドンでは自然ですら所有を免れないことを示唆する。かつて自由を意味した語が、今は支配を意味している。")}`,
    cam: { target: [ST.conn - 1.2, 2.0, 0.6], az: -4, el: 34, dist: 58 }, lit: 'rings', look: {}, scene: 'conn',
    fig: "1つの語、意味の輪",
  },
  {
    kicker: "5.B", title: "指示対象とあいまいさ", sub: "“it” が指し戻すものと、開いたままの読み",
    body: `
      <p class="lede">An <b>antecedent</b> is a word, phrase or clause that comes before its <b>referent</b>, the pronoun or noun that points back to it. When a referent could point to more than one antecedent, it is <b>ambiguous</b>, and that changes the interpretation.</p>
      ${prose(M.YGB.filter(Boolean).join(' ').replace('a pink ribbon. “My', 'a pink ribbon.</p><p style="margin: 0 0 .5em">“My'), "Nathaniel Hawthorne, “Young Goodman Brown” (1835; Mosses from an Old Manse, 1846)")}
      <p>“The young man seized it”: “it” has one antecedent, “something”, and the next clause names it, a pink ribbon. Then “My Faith is gone!” Faith is his wife’s name, and faith is what a Puritan would fear to lose. The sentence means both: he believes his wife has joined the witches, and with her he loses his belief that anyone is good (“There is no good on earth”). The figure sends the phrase to one antecedent, then the other, then both.</p>
      <p><b>Ambiguity</b> more broadly “allows for different readings and understandings of a text by different readers”. Hawthorne builds it in on purpose. Near the end he asks: “Had Goodman Brown fallen asleep in the forest and only dreamed a wild dream of a witch-meeting? Be it so if you will.” Frost’s speaker says he “shall be telling this with a sigh”: of regret, of contentment, or of a man who knows his story is a little untrue.</p>
      <p>On the exam: “The pronoun ‘it’ in line 6 refers to” (trap: the nearest noun, not the right one). For ambiguity, a good answer does not pick one reading and discard the other; it explains what holding both does.</p>
      ${essay("“Faith” は妻と信仰の両方を指すので、Brown の叫びは個人的な喪失と精神的な喪失を融合させる。1人への信頼を失うことが、すべての人への信頼を失うことになる。")}`,
    cam: { target: [ST.fork - 1.8, 2.8, 0], az: -6, el: 10, dist: 54 }, lit: 'refer', look: {}, scene: 'fork',
    fig: "1つの句、2つの先行詞",
  },
  {
    kicker: "5.B", title: "反復と音", sub: "こだまによる強調:繰り返される語、頭韻",
    body: `
      <p class="lede">Words or phrases “may be repeated to emphasize ideas or associations”. <b>Alliteration</b>, the same first sound in nearby words, ties those words together and stresses what they share.</p>
      ${poem(M.LONDON, "William Blake, “London” (1794), 1–8行目")}
      <p>The figure counts them off the lines. “Every” comes ${M.N_EVERY} times in eight lines: every face, every cry, every man, every voice, every ban. Repetition turns one sight into a whole city; no one escapes. Then the m- sounds, ${M.N_M} of them: “mark … meet … Marks … marks … man … mind-forged manacles”. Alliteration links the marks on faces to the “manacles” the speaker hears, and “mind-forged” says who made the chains: the people’s own minds.</p>
      <p>Prose repeats, too. Dickens opens a novel with a chain of paired clauses:</p>
      ${prose(M.CITIES, "Charles Dickens, A Tale of Two Cities (1859), 冒頭")}
      <p>Each pair repeats a frame (“it was the … of …”) and reverses its content, so the repetition itself argues that the age was both at once.</p>
      <p>You will not be asked to label meter or rhyme schemes. You may be asked what a repetition or a sound pattern does: “The repetition of ‘every’ in lines 5–7 chiefly serves to”. The answer names an effect (universality, insistence, a growing intensity), not the device.</p>
      ${essay("2連目を通して繰り返される Blake の “every” は、苦しみを普遍的なものにする。そして “mind-forged manacles” の頭韻は、彼が目にする印を、人々自身以外のだれも作らなかった鎖に結びつける。")}`,
    cam: { target: [ST.echo - 1.8, 2.4, 0], az: -6, el: 10, dist: 46 }, lit: 'every', look: {}, scene: 'echo',
    fig: "こだまを数える",
  },
  {
    kicker: "5.D", title: "描写的な語と感覚的なイメージ", sub: "形容詞と副詞。感覚に訴えるイメージ",
    body: `
      <p class="lede">Descriptive words, such as adjectives and adverbs, qualify the things they describe and shape how a reader meets them. They also build <b>sensory imagery</b>: language that reaches sight, sound, touch, taste or smell.</p>
      ${prose(M.CAROL, "Charles Dickens, A Christmas Carol (1843), Stave One")}
      <p>Seven descriptive words pile on Scrooge before a single action: “squeezing, wrenching, grasping, scraping, clutching, covetous, old”. Five of them are verbs turned into adjectives, so even at rest he is gripping something. The narrator’s judgment arrives through the modifiers.</p>
      ${poem(M.OWEN, "Wilfred Owen, “Dulce et Decorum Est” (Poems, 1920), 1–14行目")}
      <p>Owen’s images in the figure fall into bins: ${S('sight')} of sight, ${S('sound')} of sound, ${S('body')} of touch and the body. The body wins: “Bent double”, “Knock-kneed”, “limped on, blood-shod”. The soldiers are experienced through aching, failing bodies, and sight comes last and dim, “through the misty panes”.</p>
      <p>An image “can be literal or it can be a form of a comparison”. “Bent double” is literal; “like old beggars under sacks” is an image and a simile at once, and it ages young men into beggars.</p>
      <p>Exam stems: “The imagery in lines 1–8 chiefly emphasizes”, “The descriptive details … serve primarily to”. Distractors name a sense the lines do not use, or an effect (heroism, excitement) the details work against.</p>
      ${essay("Owen のイメージはまず身体的(“Knock-kneed”、“blood-shod”、“lame”)で、読者は何かを見る前に、行軍を疲労として感じる。題名が約束する栄光は、決して現れない。")}`,
    cam: { target: [ST.senses - 1.9, 2.6, 0], az: -6, el: 10, dist: 50 }, lit: 'bins', look: {}, scene: 'senses',
    fig: "感覚ごとのイメージ",
  },
  {
    kicker: "5.D", title: "パターンとしてのイメージ", sub: "たくさんのイメージ、1つの考え",
    body: `
      <p class="lede">A collection of images, <b>imagery</b>, can emphasize an idea in part of a text or all through it. One image is a detail; a pattern of them is an argument.</p>
      ${poem(M.AUTUMN, "John Keats, “To Autumn” (1820), 1–11行目")}
      <p>Almost every line adds weight. Autumn and the sun “load and bless” the vines; the apples “bend” the trees; fruit is filled “to the core”; the gourd swells, the hazel shells are plumped, flowers keep budding “more, / And still more”. The figure drops each image of plenty into one vessel, the stanza, until the last one, “o’er-brimm’d”, sits above the rim.</p>
      <p>The pattern has a turn inside it. Fullness is ripeness, and ripeness is the point just before decay. The bees “think warm days will never cease”, which tells us they will. Keats’s later stanzas move from plenty toward ending: the “soft-dying day”, the “stubble-plains”, the “gathering swallows”. Read the pattern and you see the poem’s shape: it celebrates autumn because it is the end.</p>
      <p>On the exam, a pattern question looks like “The images in lines 3–8 have in common” or “Throughout the passage, the imagery of … suggests”. Find what the images share, then ask what changes in the pattern, and where.</p>
      ${essay("Keats は第1連を、実が重く垂れ、曲がり、ふくらみ、“o’er-brimm’d” になるという満ちたイメージで埋める。だから豊かさそのものが警告になる。季節は満ちて、あとは空になるしかないところまで来ている。")}`,
    cam: { target: [ST.pattern - 3.5, 2.6, 0], az: -6, el: 12, dist: 46 }, lit: 'fullness', look: {}, scene: 'pattern',
    fig: "縁を越えるまで満たされる",
  },
  {
    kicker: "6.A", title: "直喩", sub: "主題、比較対象、そして移るもの",
    body: `
      <p class="lede">A <b>simile</b> uses “like” or “as” to liken two things, in order to transfer the traits or qualities of one to the other. The thing being described is the <b>main subject</b>; the thing it is compared to is the <b>comparison subject</b>.</p>
      ${poem(M.BURNS, "Robert Burns, “A Red, Red Rose” (1794), 1–12行目")}
      <p>Main subject: “my Luve”. Comparison subject: “a red, red rose, / That’s newly sprung in June”. In the figure the rose offers its traits: ${list(go(TB))} cross to the beloved; ${list(stay(TB))} stay behind. Nothing in the song asks for thorns. And the poem itself rules out wilting: the speaker will love “Till a’ the seas gang dry”.</p>
      <p>The second simile adds what the rose cannot: “like the melodie / That’s sweetly play’d in tune”. A rose is seen; a melody is heard, and it is in tune, in harmony. Two comparison subjects make the love both beautiful and harmonious.</p>
      <p>The function “relies on the selection of the objects being compared as well as the traits”. Owen’s soldiers, “like old beggars under sacks”, could have been compared to anything; he chose the poorest, most bent figures he could find. The choice is the meaning.</p>
      <p>Exam stems: “The simile in lines 1–2 serves to”, “The comparison of … to … emphasizes”. Wrong answers transfer the wrong trait (the rose’s fragility) or describe the comparison subject instead of the main subject.</p>
      ${essay("Burns は恋を “newly sprung in June” のバラになぞらえて、バラのみずみずしさと色を与え、そして海よりも長く続くと誓うことで、バラの短い命を退ける。")}`,
    cam: { target: [ST.meta, 3.2, 0], az: 6, el: 8, dist: 54 }, lit: 'comp', look: { sim: 1 }, scene: 'meta',
    fig: "直喩:バラから移る特徴",
  },
  {
    kicker: "6.B", title: "隠喩", sub: "“like” のない比較と、それが選ぶ特徴",
    body: `
      <p class="lede">A <b>metaphor</b> implies a likeness between two usually unrelated things to reveal or stress something about one of them, “though the differences between the two may also be revealing”. Like a simile, it has a main subject and a comparison subject.</p>
      ${poem(M.S18, "William Shakespeare, Sonnet 18 (1609)")}
      <p>Main subject: “thee”. Comparison subject: “a summer’s day”. Readers bring what they already know of summer: warmth, beauty, ease. Shakespeare lets only some of it across. The beloved is “more lovely and more temperate”, and fair. Then he lists what stays behind: “Rough winds”, a “lease” “all too short”, a sun “too hot” or “dimm’d”, and above all fading. The figure plays that sorting.</p>
      <p>A metaphor focuses not on the objects but on “the particular traits” of them. Here the differences are the argument: the beloved has a summer that will not end, “thy eternal summer shall not fade”, because the poem itself preserves it (“So long lives this, and this gives life to thee”). The sonnet starts by comparing a person to summer and ends by claiming that poetry beats time.</p>
      <p>Exam stems: “The speaker’s comparison in line 1 is primarily developed by”, “In lines 9–12 the speaker suggests that the beloved differs from a summer’s day in that”. A trap: assuming every trait of the comparison subject transfers.</p>
      ${essay("Shakespeare は恋人を夏の日になぞらえるが、それは比較が抱えきれないものを示すためだ。夏は風が強く、短く、色あせる。しかし恋人の “eternal summer” は続く。ソネットがそれを保つからだ。")}`,
    cam: { target: [ST.meta, 3.4, 0], az: -10, el: 12, dist: 51 }, lit: 'main', look: {}, scene: 'meta',
    fig: "移るもの、残るもの",
  },
  {
    kicker: "6.B", title: "文脈が決める", sub: "比較が何を移すかは、その周囲によって決まる",
    body: `
      <p class="lede">The same comparison can carry different traits. What is happening in the text determines what transfers, and a comparison can carry a perspective as well as a meaning.</p>
      <p>Take a sentence written for Atlas: “He was a lion.” Said of a soldier at the gate, it means courage. Said of a guest at a buffet, it means greed. The comparison subject is the same; the context chooses the trait.</p>
      ${poem(M.HUGHES, "Langston Hughes, “Mother to Son” (The Crisis, 1922), 1–13行目")}
      <p>A crystal stair could be fragile, clear as glass, smooth and polished, grand and costly. The lines that follow decide which. “Tacks”, “splinters”, “boards torn up”, “no carpet”: every detail is a stair that is rough, cheap and unfinished. So the traits that matter are smoothness and grandeur, the stair of a wealthy house, and the metaphor is negative: life “ain’t been” that. In the figure the context lines light first, and only those two traits pass through them.</p>
      <p>The perspective comes with it. The mother does not complain about the stair; she keeps “a’climbin’ on”, “reachin’ landin’s”, “turnin’ corners”. The metaphor carries her attitude: hard-won endurance, offered to her son as an example.</p>
      <p>On the exam, the right answer for a comparison is the one the passage around it supports. Before choosing, reread two lines before and after.</p>
      ${essay("Hughes は人生を、それが何でないかで定義する。“crystal stair” と、続くびょう、とげ、欠けたカーペットが、欠けている特徴を明らかにする。母の人生には、富が買うなめらかさがまったくなかった。それでも彼女は登ってきた。")}`,
    cam: { target: [ST.ctx - 1.8, 2.8, 0], az: -6, el: 10, dist: 60 }, lit: 'gate', look: {}, scene: 'ctx',
    fig: "文脈が一部の特徴を通す",
  },
  {
    kicker: "5.B", title: "誇張と控えめな表現", sub: "特徴を、事実より大きく、あるいは小さくすること",
    body: `
      <p class="lede"><b>Hyperbole</b> exaggerates; <b>understatement</b> minimizes. Either one focuses attention on the trait it distorts and conveys a perspective on it.</p>
      ${poem(M.BURNS.slice(5, 14), "Robert Burns, “A Red, Red Rose” (1794), 5–12行目", 5)}
      <p>No love lasts until the seas run dry or the rocks melt in the sun. Burns knows it, and so does the reader. The exaggeration is not a lie but a measure: it says how the love feels from inside, larger than any natural limit. In the figure the red column grows far past the plain fact.</p>
      ${poem(M.S130.slice(0, 1), "William Shakespeare, Sonnet 130 (1609), 1行目")}
      ${poem(M.S130.slice(1), "同じソネット、11–14行目", M.S130_AT[1])}
      <p>Shakespeare goes the other way. Poets of his day compared their mistresses’ eyes to suns and their walk to a goddess’s. Sonnet 130 shrinks every trait to its plain size: her eyes are “nothing like the sun”, and “when she walks, treads on the ground”. The understatement mocks the inflated conventions, “false compare”, and in the couplet turns into a stronger compliment: a real woman, loved as she is, is “as rare” as any of those goddesses.</p>
      <p>Exam stems: “The hyperbole in lines 7–10 chiefly serves to”, “The speaker’s understatement in line 12 suggests”. The trap is reading the distortion literally (the speaker expects the seas to dry) or missing the tone it sets (sincere, ironic, mocking).</p>
      ${essay("Burns は恋を、不可能なこと “Till a’ the seas gang dry” で測り、Shakespeare は、あるがままの事実、“treads on the ground” の女性で測る。一方は感情の深さを示すために誇張し、もう一方は、本物の恋に誇張はいらないと示すために控えめに言う。")}`,
    cam: { target: [ST.scale, 2.4, 0], az: -6, el: 8, dist: 38 }, lit: 'hyper', look: {}, scene: 'scale',
    fig: "現実より大きく、そして小さく",
  },
  {
    kicker: "6.C", title: "擬人法", sub: "ものに人の特徴を、人にものの特徴を",
    body: `
      <p class="lede"><b>Personification</b> is a comparison that gives a human trait to a nonhuman object, entity or idea, and so characterizes it.</p>
      ${poem(M.CHARIOT, "Emily Dickinson, “Because I could not stop for Death” (“The Chariot”, Poems, 1890), 1–8行目")}
      <p>Death is “kindly”, he “stopped for me”, “knew no haste”, and the speaker puts away her work “For his civility”. In the figure each human quality lands on Death, and a gentleman caller takes shape around him. Personification here does more than decorate: it makes the most feared thing courteous and patient, a suitor taking a lady for a drive, and so lets the poem treat dying calmly, even strangely pleasantly. That calm is the poem’s unsettling tone.</p>
      <p>Keats does the same for a season: in the second stanza of “To Autumn” Autumn sits “careless on a granary floor, / Thy hair soft-lifted by the winnowing wind”, a harvest worker resting.</p>
      <p>The reverse move also characterizes. When a writer gives a person the qualities of a nonhuman object, the narrator or speaker “communicates an attitude about that person”. Dickens’s Scrooge is “Hard and sharp as flint, from which no steel had ever struck out generous fire; secret, and self-contained, and solitary as an oyster.” The figure gives him a stone shell. Flint will make a spark only when struck; Scrooge never has. The narrator’s scorn is in the stone.</p>
      <p>Exam stems: “The personification of death in lines 1–4 primarily serves to”, “The comparison of Scrooge to flint suggests the narrator regards him as”. A trap: calling the effect “frightening” when the human traits given are kind.</p>
      ${essay("Dickinson は Death を、“kindly stopped” する礼儀正しい御者にして、恐怖を礼儀に置き換える。だから話し手の墓への旅は、終わりというより、断る暇のなかったドライブのように感じられる。")}`,
    cam: { target: [ST.pers - 0.6, 3.0, 0], az: -6, el: 8, dist: 52 }, lit: 'death', look: {}, scene: 'pers',
    fig: "紳士になった Death",
  },
  {
    kicker: "6.B", title: "拡張された隠喩とコンシート", sub: "1つの比較が、詩全体で展開される",
    body: `
      <p class="lede">An <b>extended metaphor</b> is a comparison of main subject and comparison subject that persists through part or all of a text and grows through added details, similes and images. Its meaning, too, depends on context. A <b>conceit</b> is an extended metaphor, usually in poetry, that develops a complex comparison in a surprising or paradoxical way, often between the natural world and an individual.</p>
      ${poem(M.DONNE.slice(30), "John Donne, “A Valediction: forbidding mourning” (1633; Grierson’s old-spelling text), 25–36行目", 25)}
      <p>A man about to travel tells his wife not to weep. Their two souls, he argues, are like a pair of drawing compasses: two legs, one instrument. Donne then works the comparison out detail by detail, as the figure does. She is the “fixt foot” in the center; when he roams, her leg “leanes, and hearkens after it”, and stands upright again “as that comes home”. Her steadiness keeps his path true, “Thy firmnes makes my circle just”, and a compass circle ends where it began, as he will return to her.</p>
      <p>The surprise is the point. A compass is cold, mathematical, a tool; love poems compare women to roses. Donne’s choice says their love is not of the senses (“Dull sublunary lovers love / (Whose soule is sense)”) but of the mind, precise and unbreakable. Earlier the poem compares their souls to gold “to ayery thinnesse beate”: separation stretches their love without breaking it. Hughes’s crystal stair is an extended metaphor too: tacks, landings and corners all extend it.</p>
      <p>The exam does not ask you to label a conceit. It asks how a comparison develops: “The comparison in lines 25–36 is extended primarily through”, “The image of the circle in line 35 suggests”.</p>
      ${essay("Donne はコンパスを3つの連にわたって展開し、すべての動きを約束に変える。彼女の固定された脚は彼の脚を追って傾き、彼女の揺るぎなさは彼の円を “just” にし、円が出発点に戻ることが、彼が彼女のもとへ戻ることになる。")}`,
    cam: { target: [ST.chain - 1.2, 4.0, 0], az: -8, el: 20, dist: 61 }, lit: 'compass', look: {}, scene: 'chain',
    fig: "1つのコンパスとしての2つの魂",
  },
  {
    kicker: "6.D", title: "引喩(allusion)", sub: "テキストの外への言及と、それが呼び戻すもの",
    body: `
      <p class="lede">An <b>allusion</b> refers to something outside the text: a literary work, including myths and sacred texts; a painting or a piece of music; or a person, place or event. Because writer and reader share knowledge of it, the allusion brings emotional or intellectual associations with it.</p>
      ${poem(M.NIGHT1, "John Keats, “Ode to a Nightingale” (1820), 1–4行目")}
      ${poem(M.NIGHT7, "同じ詩、61–67行目", 61)}
      <p>“Lethe-wards” points to Greek myth: Lethe is the river of forgetting in the underworld. In one word, the speaker’s numbness becomes a drift toward oblivion and death. “The sad heart of Ruth” points to the Book of Ruth: a Moabite widow who left her own people to follow her mother-in-law to Bethlehem and gleaned grain in the fields of Bethlehem. Keats never retells the story; the allusion brings back exile, homesickness and loyalty in a line (“corn”, in British use, is grain). In the figure, each phrase opens a thread to its source, and the associations travel back.</p>
      <p>Titles allude, too. Owen’s “Dulce et Decorum Est” quotes the Roman poet Horace: “it is sweet and fitting to die for one’s country”. The poem ends by calling that line “The old Lie”.</p>
      <p>On the exam, you will not need to know an obscure source; the passage or a footnote will give what you need. The question is what the reference does: “The reference to Ruth in lines 65–67 serves primarily to”. Distractors summarize the source instead of saying what it adds to the poem.</p>
      ${essay("Keats はナイチンゲールの歌を、“the alien corn” の中で “sick for home” な Ruth の耳に置く。だから鳥の永遠の声は、時代を超えて亡命者たちに聞かれ、話し手自身の憧れは、長い人間の悲しみに加わる。")}`,
    cam: { target: [ST.allu - 0.8, 2.8, -0.8], az: -8, el: 14, dist: 56 }, lit: 'thread', look: {}, scene: 'allu',
    fig: "テキストの外への糸",
  },
  {
    kicker: "5.C", title: "記号", sub: "ある観念を表すようになる物",
    body: `
      <p class="lede">When a material object comes to represent an idea, it becomes a <b>symbol</b>. A symbol can mean different things to different readers and in different contexts.</p>
      <p>Some symbols are <b>conventional</b>: readers bring associations before they start (a dove for peace, dawn for a new beginning, a rose for love). Others are <b>contextual</b>: they come to mean something only through their use in one text.</p>
      <p>The scarlet letter is both. It begins as the Puritans’ conventional sign of sin, an A on Hester Prynne’s breast. Hawthorne then lets it gather meanings, as the figure stacks them chapter by chapter:</p>
      <ul>${M.LETTER.map(l => `<li>第${l.ch}章:“${l.words}”</li>`).join('')}</ul>
      <p>By the last chapter, the letter has “ceased to be a stigma” and become “a type of something to be sorrowed over, and looked upon with awe, yet with reverence too.” The object never changes; what the town sees in it does. And how characters read a symbol shows their attitudes: the townspeople who “refused to interpret the scarlet A by its original signification” have softened toward Hester.</p>
      <p>Fitzgerald’s green light is purely contextual. Nick first sees “${M.GATSBY[0].words}”. By chapter ${M.GATSBY[1].ch}, with Daisy beside him, “${M.GATSBY[1].words}” In the last chapter: “${M.GATSBY[2].words}” A light on a dock becomes a dream, shrinks back to a light, and grows into the future itself.</p>
      <p>Settings can be symbols too: see Chapter 2, Setting. On the exam: “The scarlet letter functions in the passage primarily as” (the answer is tied to this passage, not to the whole novel unless given).</p>
      ${essay("Hawthorne は文字を同じままにして、読み手を変える。Hester の恥を示した A は “Able” を、最後には敬意を表すようになる。だから象徴は、彼女の変化よりも、町の人々の心変わりを記録している。")}`,
    cam: { target: [ST.sym, 3.6, 0.6], az: -6, el: 12, dist: 44 }, lit: 'meanings', look: {}, scene: 'sym',
    fig: "意味を集める象徴",
  },
  {
    kicker: "5.C", title: "モチーフと象徴的な登場人物", sub: "繰り返し現れる物。ある観念を表す登場人物",
    body: `
      <p class="lede">A <b>motif</b> is a unified pattern of recurring objects or images that emphasizes a significant idea in large parts of, or all through, a text. Where a symbol is one object meaning more, a motif is an object coming back.</p>
      <p>In “Young Goodman Brown” the pink ribbons of Faith’s cap recur ${M.RIBBONS.length} times. The figure runs down the story’s ${M.YGB_PARAS.length} paragraphs (each bar one paragraph, as long as the real one) and pulls out each ribbon where it falls:</p>
      <ul>${M.RIBBONS.map(r => `<li>“${r.words}”: ${r.means}</li>`).join('')}</ul>
      <p>Pink is a color of youth and innocence, and the ribbons are what Brown sees of his wife as he leaves. When one flutters down in the forest, the innocence he trusted seems to fall with it; when he returns and sees them again, he can no longer believe in what they meant. The motif tracks the loss.</p>
      <p>When a character comes to represent an idea, that character becomes <b>symbolic</b>; some symbolic characters are so common they are archetypal. Faith is named for what she represents (“Faith, as the wife was aptly named”), so losing her and losing faith are one event. The exam will not ask you to identify or label archetypes.</p>
      <p>Motif questions often span a whole passage: “The recurring references to … serve to”, “Over the course of the passage, the image of … changes from … to”. Track each recurrence and what has changed around it.</p>
      ${essay("Hawthorne は、別れのとき、森の中、そして帰宅のときに Faith のピンクのリボンに戻ってくる。だから同じ小さな物が、Brown の転落の各段階を示す。信頼、疑い、絶望、そして取り返しのつかない冷たさである。")}`,
    cam: { target: [ST.motif, 5.2, 0], az: -4, el: 8, dist: 58 }, lit: 'ribbons', look: {}, scene: 'motif',
    fig: "繰り返し現れるリボン",
  },
  {
    kicker: "6.B", title: "比較について書く", sub: "技法の名前だけでなく、特徴を挙げる",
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
      ${essay("Shakespeare は、自分を秋に、次に黄昏に、そして死にゆく火にたとえる。それぞれが前より短い期間なので、話し手に残された時間は、詩が進むにつれて縮むように見え、対句の “love that well” という願いは、四行連ごとに切実さを増す。")}
      <p>The strong sentence earns evidence-and-commentary credit on the Poetry Analysis rubric because its commentary explains how the choices build meaning. A thesis that also names the complexity (the comparisons console as they warn) reaches toward the sophistication point.</p>`,
    cam: { target: [ST.s73 - 2.2, 3.0, 0], az: -6, el: 8, dist: 55 }, lit: 'images', look: {}, scene: 's73',
    fig: "3つの終わり、それぞれ前より早く",
  },
];

const ech = s => M.echoU(M.U(s, 'echo'));
export const PLATES = {
  comp: { text: "比較対象:主題がなぞらえられるもの。その特徴が差し出され、どれが移るかはテキストが決める。", facts: () => [["Sonnet 18", M.META.s18.comp], ["Burns", M.META.burns.comp]] },
  main: { text: "主題:比較が描写するもの。テキストが送る特徴だけを受け取る。", facts: () => [["Sonnet 18", M.META.s18.main], ["Burns", M.META.burns.main]] },
  traits: { text: "それぞれの特徴が順に比較対象を離れる。赤は主題に移り、青は試みて戻る。", facts: () => [["Sonnet 18、移ったもの", go(T18).join(', ')], ["Sonnet 18、残ったもの", stay(T18).join(', ')]] },
  hopeText: { text: "Dickinson の詩:1行目が句で、2–4行目(光るにつれて青くなる)が、本物の鳥という読みを排除する文脈。", facts: () => [['lines', `${M.HOPE.filter(Boolean).length}`], ['published', '1891']] },
  literal: { text: "字義的な読み:羽をもつ本物の鳥。2行目がそれを壊す。魂にとまる鳥はいない。", facts: () => [['reading', M.LIT.literal]] },
  figurative: { text: "文脈が求める比喩的な読み:鳥の小ささ、歌、忍耐を与えられた希望。", facts: () => [['reading', M.LIT.figurative]] },
  londonText: { text: "Blake の第1連。“chartered” のある2行に印。", facts: () => [['published', "1794, Songs of Experience"]] },
  word: { text: "語そのもの。字義的意味(青)が中心にある。", facts: () => [['denotation', M.CONN.core]] },
  rings: { text: "詩がその語に与える含意が、1つずつ外側へ輪になって広がる。", facts: () => M.CONN.rings.map((r, i) => [`${i + 1}`, r]) },
  ygbText: { text: "Hawthorne の森の場面。行は Gutenberg の版のとおり。青:“it” とその先行詞。赤:“My Faith is gone!”", facts: () => [['story', '1835']] },
  wife: { text: "“My Faith” の先行詞の1つ:妻、Faith という名の。", facts: () => [['', "“Faith, as the wife was aptly named”"]] },
  belief: { text: "もう1つ:彼の信仰、世界に善があるという信念。", facts: () => [['', "“There is no good on earth”"]] },
  refer: { text: "それぞれの矢印は、語からそれが指すものへ戻る指示。", facts: s => [['now', M.forkStep(M.U(s, 'fork'))]] },
  londonLeaf: { text: "Blake の最初の2連。赤:“every” のある行。青:m で始まる語。", facts: () => [['“every”', `${M.N_EVERY} times`], ["m で始まる語", `${M.N_M}`]] },
  every: { text: "反復:行の中から “every” を1つずつ数え、トークン1つに対応させる。", facts: s => [['counted', `${Math.min(ech(s).every, M.N_EVERY)} of ${M.N_EVERY}`]] },
  mwords: { text: "頭韻:mark, meet, Marks, marks, man, mind-forged, manacles。", facts: s => [['counted', `${Math.min(ech(s).m, M.N_M)} of ${M.N_M}`]] },
  owenText: { text: "Owen の最初の2連。各行は、そのイメージが届く感覚の色で印をつけてある。", facts: () => [['lines', `${M.OWEN.filter(Boolean).length}`]] },
  bins: { text: "Owen が届く感覚、1行につきトークン1つ:何よりも身体。", facts: () => M.SENSES.map(k => [k, `${S(k)} lines`]) },
  autumnText: { text: "Keats の第1連。豊かさのイメージが器を満たすごとに印をつける。", facts: () => [["豊かさのイメージ", `${M.AUTUMN.length}行中${M.FULL.length}行`]] },
  fullness: { text: "パターン:どのイメージも1つの考え、満ちていることに加わり、最後の1つが縁の上に座る。“o’er-brimm’d”。", facts: () => [['images', `${M.FULL.length}`]] },
  hughesText: { text: "Hughes の最初の13行。赤:隠喩。青:それを決める文脈の行。", facts: () => [['published', "The Crisis, December 1922"]] },
  stair: { text: "比較対象:crystal stair、大邸宅の階段。", facts: () => [['offers', M.CTX.traits.map(t => t[0]).join('; ')]] },
  gate: { text: "文脈:びょう、とげ、はがされた板、カーペットなし。対比される特徴だけを通す。", facts: () => [["通す", go(M.CTX.traits).join('; ')], ["締め出す", stay(M.CTX.traits).join('; ')]] },
  life: { text: "主題 “life for me” は、crystal stair では “ain’t been”:それらの特徴を欠いている。", facts: () => [['attitude', "不平ではなく、忍耐"]] },
  ctraits: { text: "階段の特徴が1つずつ送られる。どれが届くかは文脈が決める。", facts: () => [['arrive', go(M.CTX.traits).join('; ')]] },
  plain: { text: "ありのままの事実、本来の大きさ:各柱の横の薄い輪郭。", facts: () => [['size', '1×']] },
  hyper: { text: "誇張法:Burns の愛を、海が干上がり岩が溶けることと比べて測る。", facts: s => [['size', `${(1 + (M.SCALE.up - 1) * M.scaleW(M.U(s, 'scale'))).toFixed(1)}×`]] },
  under: { text: "控えめな表現:Shakespeare の恋人は、だれとも同じように “treads on the ground”。", facts: s => [['size', `${(1 + (M.SCALE.down - 1) * M.scaleW(M.U(s, 'scale'))).toFixed(2)}×`]] },
  death: { text: "人間でない観念の Death が、人間の性質が降りるたびに紳士の姿になる。", facts: () => [['qualities', M.DEATH.join('; ')]] },
  human: { text: "Dickinson が Death に与える人間の性質。", facts: () => M.DEATH.map((d, i) => [`${i + 1}`, d]) },
  scrooge: { text: "逆:石と貝の性質を与えられた人、そしてそれにともなう語り手の姿勢。", facts: () => [['qualities', M.SCROOGE.join('; ')]] },
  donneText: { text: "Donne の詩全体。コンパスの3つの連が順に光る。", facts: s => [['now', M.chainStep(M.U(s, 'chain'))]] },
  compass: { text: "コンシート:赤は彼女の魂、固定された脚。青は彼の魂、さまよう脚。1つの関節:1つの愛。", facts: s => [['now', M.chainStep(M.U(s, 'chain'))]] },
  circle: { text: "彼の脚が描く円。彼女の揺るぎなさのおかげで “just”、出発点で終わる。", facts: s => [['drawn', `${Math.round(100 * M.chainU(M.U(s, 'chain')).turn)}%`]] },
  keatsText: { text: "Keats の冒頭と第7連。引喩の行は、糸が開くにつれて光る。", facts: () => M.ALLU.map(a => [a.words, M.SOURCES[a.src]]) },
  sources: { text: "引喩が指せるもの:神話や聖典、芸術と音楽、人物・場所・出来事。", facts: () => M.ALLU.map(a => [M.SOURCES[a.src], a.words]) },
  thread: { text: "引喩:句から出典への糸と、戻ってくる連想。", facts: () => M.ALLU.map(a => [a.words, a.brings.join(', ')]) },
  letter: { text: "緋文字の A:第1章から最終章まで、同じ物。", facts: () => [['novel', "1850, 24章"]] },
  meanings: { text: "小説が進むにつれて、その文字が何と呼ばれるか。意味1つにつき1枚の札。", facts: s => M.LETTER.slice(0, M.symN(M.U(s, 'sym'))).map(l => [`ch. ${l.ch}`, `“${l.words}”`]) },
  novel: { text: "小説の章。赤い目盛りは、文字が意味を得る場所。", facts: s => [['chapter', `${Math.floor(M.symCh(M.U(s, 'sym')))} of ${M.CHAPTERS}`]] },
  story: { text: "物語全体。1段落につき1本のバーで、実際の段落と同じ長さ。", facts: s => [['paragraph', `${Math.round(M.motifP(M.U(s, 'motif'))) + 1} of ${M.YGB_PARAS.length}`]] },
  ribbons: { text: "モチーフ:リボンが繰り返し現れるたびに、その周りで何が起きているか。", facts: s => M.RIBBONS.slice(0, M.motifN(M.U(s, 'motif'))).map(r => [`¶ ${r.p + 1}`, r.means]) },
  faith: { text: "Faith:妻であり、Brown が失おうとしているものにちなんで名づけられた象徴的な登場人物。", facts: () => [['', "“Faith, as the wife was aptly named”"]] },
  s73Text: { text: "Sonnet 73:3つの四行連、それぞれが1つの比較(青)、そして対句(赤)。", facts: () => [['quatrains', `${M.S73_IMG.length}`]] },
  images: { text: "3つの比較対象。それぞれ前より短い期間で、最後の部分が赤。", facts: () => M.S73_IMG.map(c => [c.comp, `${c.lines[0] + 1}–${c.lines[3] + 1}行目`]) },
  speaker: { text: "主題である話し手:どの比較も、終わりが近いという同じ特徴を彼に落とす。", facts: () => [['couplet', "“love that well”"]] },
};
