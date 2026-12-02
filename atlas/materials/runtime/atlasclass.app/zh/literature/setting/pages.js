// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Every passage is public domain, copied from the Project Gutenberg
// text named in the comment beside it (dashes printed “--” there are set as em dashes; small capitals as capitals).
import * as M from './model.js';
import { ST } from './world.js';

// a prose passage (paragraphs) or a poem (lines; '' starts a new stanza), with its source line
const prose = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
// a model sentence for an essay
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const W = M.WEIGHT, rng = ([a, b]) => `${a}–${b}%`;

export const PAGES = [
  {
    kicker: "第 2 章", title: "环境", sub: "时间、地点及其所承载的价值",
    body: `
      <p class="lede">Setting is the when and the where of a story: the year, the season, the hour, the country, the house, the room. It is also the world the characters have to live inside: its rules, its weather, its moods, and the values people attach to it.</p>
      <p>The figure shows why that matters. Emily Brontë’s <i>Wuthering Heights</i> (1847) is built on two houses four miles apart across the moor. The Heights stands on a hilltop in the wind; Thrushcross Grange is a lit drawing-room, “carpeted with crimson”. Catherine runs from one to the other as “a wild, hatless little savage”; after ${M.GRANGE_WEEKS} weeks at the Grange she comes home “a very dignified person”, and her brother tells her, “you look like a lady now.” Each house stands for a way of living, and moving between them changes her.</p>
      <p>This chapter covers setting in order: time and place; the social, cultural and historical situation; mood and atmosphere; the environment as evidence about a character; a change of setting as a sign of a shift; contrasted settings and a conflict of values; how characters act in and describe their surroundings; then settings that become symbols, setting in poetry and in drama, and how to turn all of it into a claim.</p>
      <p>The skills are three: identify and describe specific textual details that convey or reveal a setting; explain the function of setting in a narrative; describe the relationship between a character and a setting.</p>
      <p>On the exam, setting questions are only ${rng(W.setting)} of the ${M.EXAM.mcq} multiple-choice questions (narration is ${rng(W.narration)}, character ${rng(W.character)}). But setting is some of the best evidence you have in the essays. A room, a season or a landscape is often how a passage shows what a character feels, and an essay that explains how a place works will usually say more than one that only lists what is in it.</p>`,
    cam: { target: [ST.contrast, 1.8, 0], az: -4, el: 18, dist: 68 }, lit: 'cathy', look: {}, scene: 'contrast',
    fig: "两座房子，两种生活方式",
  },
  {
    kicker: "2.A", title: "时间与地点", sub: "时代、季节、钟点；城市、街道、房间",
    body: `
      <p class="lede">Setting includes the time and place during which the events of a text occur. Read both at every scale: the era and the hour, the city and the room.</p>
      ${''}${prose([
        "North Richmond Street, being blind, was a quiet street except at the hour when the Christian Brothers’ School set the boys free. An uninhabited house of two storeys stood at the blind end, detached from its neighbours in a square ground. The other houses of the street, conscious of decent lives within them, gazed at one another with brown imperturbable faces.",
        "The former tenant of our house, a priest, had died in the back drawing-room. Air, musty from having been long enclosed, hung in all the rooms, and the waste room behind the kitchen was littered with old useless papers.",
        "When the short days of winter came dusk fell before we had well eaten our dinners. When we met in the street the houses had grown sombre. The space of sky above us was the colour of ever-changing violet and towards it the lamps of the street lifted their feeble lanterns."],
        "James Joyce, “Araby”, <i>Dubliners</i> (1914)")}
      <p>Sort the details by scale, as the figure does. <b>Place</b>: Dublin; North Richmond Street; “our house”; the back drawing-room where the priest died. <b>Time</b>: the 1890s (the story’s bazaar and its Dublin); winter; dusk, which comes “before we had well eaten our dinners”.</p>
      <p>Then ask what each detail is doing. A “blind” street is a dead end. The house at its end is empty. Air in the boy’s house is “musty from having been long enclosed”. The lamps are “feeble”. Every detail of place and time is closed in, dim or used up. That is the world the boy will try to escape on his trip to the bazaar.</p>
      <p>Exam questions on this skill ask you to identify the details that convey a setting: “The details in the first paragraph primarily establish the setting as”. The trap answers are too literal (“a quiet residential street”, which is true but says nothing) or go past the text (“a haunted house”). The best answer names a quality the details share.</p>
      ${essay("Joyce opens on a “blind” street of “brown imperturbable faces,” a dead end that predicts the boy’s own blocked hopes before he has any.")}`,
    cam: { target: [ST.nest, 1.8, 0], az: -10, el: 26, dist: 46 }, lit: 'place', look: {}, scene: 'nest',
    fig: "何地何时，逐级放大",
  },
  {
    kicker: "2.A", title: "社会、文化和历史情境", sub: "谁住在哪里，他们如何看待彼此",
    body: `
      <p class="lede">Setting also includes the social, cultural and historical situation in which the events occur: class, religion, custom, the time in history, and what people of that place and time take for granted.</p>
      ${''}${prose([
        "That really was extravagant, for the little cottages were in a lane to themselves at the very bottom of a steep rise that led up to the house. A broad road ran between. True, they were far too near. They were the greatest possible eyesore, and they had no right to be in that neighbourhood at all. They were little mean dwellings painted a chocolate brown. In the garden patches there was nothing but cabbage stalks, sick hens and tomato cans. The very smoke coming out of their chimneys was poverty-stricken. Little rags and shreds of smoke, so unlike the great silvery plumes that uncurled from the Sheridans’ chimneys."],
        "Katherine Mansfield, “The Garden Party”, <i>The Garden Party, and Other Stories</i> (1922)")}
      <p>The Sheridans are giving a garden party when they learn that a carter from the cottages below has been killed. Laura wants to stop the party; the family does not. This paragraph maps the class line onto the ground. The house is at the top of “a steep rise”; the cottages are “at the very bottom”; a broad road runs between. Even the smoke is sorted by class: “rags and shreds” against “great silvery plumes”.</p>
      <p>Notice whose judgment this is. “They had no right to be in that neighbourhood at all” is not Mansfield speaking. The narration takes on the family’s voice and attitudes, and the exaggeration (smoke that is “poverty-stricken”) lets the reader hear how unfair they are. A setting can carry a class’s view of the world, and the author can hold that view up for us to judge.</p>
      <p>Cultural and historical setting works the same way in “Araby”. A boy in a Catholic Dublin of priests, the Christian Brothers’ School and <i>The Devout Communicant</i> will describe his first love in the language of worship. Knowing the period helps, but the passage itself gives you the evidence you need.</p>
      <p>On the exam, a question may ask what the description “reveals about the values of” a group. The trap is to take the family’s judgment as the author’s, or as the plain truth.</p>
      ${essay("By letting the Sheridans’ own voice call the cottages “the greatest possible eyesore,” Mansfield turns a description of a neighbourhood into an exposure of the class that looks down on it.")}`,
    cam: { target: [ST.slope + 0.8, 2.8, 0], az: -8, el: 16, dist: 66 }, lit: 'lane', look: { walk: 0 }, scene: 'slope',
    fig: "上坡，下巷",
  },
  {
    kicker: "2.B", title: "情绪与氛围", sub: "逐个短语构建出一种感觉的用词",
    body: `
      <p class="lede">A setting may help establish the mood and atmosphere of a narrative. <b>Mood</b> is the feeling a text creates in the reader; <b>atmosphere</b> is the feeling that hangs over a place. (<b>Tone</b> is different: the narrator’s or author’s attitude.)</p>
      ${''}${prose([
        "During the whole of a dull, dark, and soundless day in the autumn of the year, when the clouds hung oppressively low in the heavens, I had been passing alone, on horseback, through a singularly dreary tract of country; and at length found myself, as the shades of the evening drew on, within view of the melancholy House of Usher. I know not how it was—but, with the first glimpse of the building, a sense of insufferable gloom pervaded my spirit."],
        "Edgar Allan Poe, “The Fall of the House of Usher” (1839)")}
      <p>The first sentence is one long one, and nothing in it is neutral. The day is “dull, dark, and soundless”; the clouds hang “oppressively low”; the country is “singularly dreary”; evening’s “shades” draw on; the house is “melancholy”. The figure carries each marked phrase into the scene: the sky dims, the clouds come down, the ground darkens, the sun sinks, the windows open like eyes. Then the second sentence names the effect on the narrator: “insufferable gloom”.</p>
      ${''}<p>Poe meant it to work this way. In an 1842 review of Hawthorne he argued that a writer should choose every incident and word to build toward “a certain unique or single effect”. The opening of “Usher” is that method at work.</p>
      <p>How it is tested: “The description of the landscape in the first sentence primarily serves to” (answer: establish a mood of gloom that anticipates the story’s horror). Traps: an answer about <i>tone</i> when the stem asks about mood; one that is too strong (“terror”) or too weak (“a calm autumn evening”); one that is true of the story but not of these lines (“the narrator’s friendship with Usher”).</p>
      ${essay("Poe builds the House of Usher out of adjectives before he builds it out of stone: by the time the narrator sees the house, the “dull, dark, and soundless” day has already taught the reader to dread it.")}`,
    cam: { target: [ST.usher - 1.6, 2.8, 0], az: -6, el: 10, dist: 60 }, lit: 'words', look: {}, scene: 'usher',
    fig: "使场景变暗的词",
  },
  {
    kicker: "2.B", title: "光线、天气与钟点", sub: "会行动的场景",
    body: `
      <p class="lede">光线、天气和一天中的时间，是场景的活动部件。有些作家走得更远，让地方本身行动起来。</p>
      ${''}${prose([
        "A Saturday afternoon in November was approaching the time of twilight, and the vast tract of unenclosed wild known as Egdon Heath embrowned itself moment by moment. Overhead the hollow stretch of whitish cloud shutting out the sky was as a tent which had the whole heath for its floor.",
        "The heaven being spread with this pallid screen and the earth with the darkest vegetation, their meeting-line at the horizon was clearly marked. In such contrast the heath wore the appearance of an instalment of night which had taken up its place before its astronomical hour was come: darkness had to a great extent arrived hereon, while day stood distinct in the sky. Looking upwards, a furze-cutter would have been inclined to continue work; looking down, he would have decided to finish his faggot and go home. The distant rims of the world and of the firmament seemed to be a division in time no less than a division in matter. The face of the heath by its mere complexion added half an hour to evening; it could in like manner retard the dawn, sadden noon, anticipate the frowning of storms scarcely generated, and intensify the opacity of a moonless midnight to a cause of shaking and dread."],
        "Thomas Hardy，<i>The Return of the Native</i> (1878)，第一卷（Book First），第 I 章")}
      <p>荒原是这些动词的主语。它“embrowned itself”；它“added half an hour to evening”；它能“retard the dawn, sadden noon”。Hardy 把一片风景变成近似一个人物的东西，对时间和感受有支配的力量。图中的曲线画出了他的“half an hour”：荒原上的光沿着与天空中的光同样的曲线下落，早了 ${M.HEATH.lead} 分钟。（这是 Hardy 那句话的图示，不是测量。）</p>
      <p>第一章里根本没有人物，只有荒原和一个想象中的割荆豆人。所以当小说里的人物到来时，读者已经知道他们将生活在怎样一种力量之下：古老、黑暗、冷漠，并且比他们强大。</p>
      <p>在考试选文里要找作为施动者的场景：拟人（荒原“wore the appearance”，天空“stood distinct”）、赋予天气或房间的行动动词，以及光线的对比。一道题可能会问某种对比“emphasizes”什么（这里是：荒原与夜晚的亲缘关系）。</p>
      ${essay("Hardy gives Egdon Heath the verbs a character would have, so that before any person appears the heath has already “added half an hour to evening” and claimed the story for the dark.")}`,
    cam: { target: [ST.heath - 0.7, 2.8, 0], az: -4, el: 12, dist: 46 }, lit: 'light', look: {}, scene: 'heath',
    fig: "荒原先黑下来",
  },
  {
    kicker: "2.C", title: "作为人物证据的环境", sub: "一个房间对其中的人说明了什么",
    body: `
      <p class="lede">The environment a character inhabits provides information about that character: who chose the room, what it allows, what it forbids.</p>
      ${''}${prose([
        "It is a big, airy room, the whole floor nearly, with windows that look all ways, and air and sunshine galore. It was nursery first and then playground and gymnasium, I should judge; for the windows are barred for little children, and there are rings and things in the walls.",
        "The paint and paper look as if a boys’ school had used it. It is stripped off—the paper—in great patches all around the head of my bed, about as far as I can reach, and in a great place on the other side of the room low down. I never saw a worse paper in my life."],
        "Charlotte Perkins Gilman, “The Yellow Wallpaper” (1892)")}
      <p>The narrator has been brought to a rented country house for the summer to recover from what her husband calls “temporary nervous depression”. Her husband, John, is a physician, and he chose this room for her. She explains every detail cheerfully, but the details argue with her explanation. Barred windows, rings in the walls, paper torn away “about as far as I can reach”, and later “this great immovable bed—it is nailed down, I believe”. The figure carries each thing to her: a room for a child, for someone who must not get out, in which someone has struggled before.</p>
      <p>This is the gap the exam likes. The narrator reads the room one way and the reader reads it another, and the difference is evidence about her situation: she is being treated as a child, and she cannot yet see it. The function of the setting here is to show what the character cannot say.</p>
      <p>Stems: “The details of the room chiefly serve to”, “The narrator’s explanation of the bars suggests”. Trap: accepting the narrator’s account (“a cheerful room chosen for her health”) as the passage’s meaning.</p>
      ${essay("The nursery’s bars and rings are explained away by the narrator as relics of “little children,” but Gilman lets the reader see what she cannot: that the room was chosen to manage a woman as if she were one.")}`,
    cam: { target: [ST.room, 2.0, 0], az: 14, el: 16, dist: 40 }, lit: 'things', look: {}, scene: 'room',
    fig: "作为证据的房间",
  },
  {
    kicker: "2.B", title: "场景的变化标志着转变", sub: "走下山坡，离开光亮",
    body: `
      <p class="lede">When a setting changes, it may suggest other movements, changes or shifts in the narrative: a turn in the plot, a change in a character, a new understanding.</p>
      ${''}${prose([
        "It was just growing dusky as Laura shut their garden gates. A big dog ran by like a shadow. The road gleamed white, and down below in the hollow the little cottages were in deep shade. How quiet it seemed after the afternoon. Here she was going down the hill to somewhere where a man lay dead, and she couldn’t realize it. Why couldn’t she? She stopped a minute. And it seemed to her that kisses, voices, tinkling spoons, laughter, the smell of crushed grass were somehow inside her. She had no room for anything else.",
        "Now the broad road was crossed. The lane began, smoky and dark. Women in shawls and men’s tweed caps hurried by. Men hung over the palings; the children played in the doorways. A low hum came from the mean little cottages. In some of them there was a flicker of light, and a shadow, crab-like, moved across the window. Laura bent her head and hurried on. She wished now she had put on a coat. How her frock shone!"],
        "Katherine Mansfield, “The Garden Party” (1922)")}
      <p>The party is over, and Laura is sent down with a basket of leftovers for the dead man’s family. Everything changes at once: the light (“just growing dusky”), the ground (down the hill, across the road, into the lane), the sounds (“How quiet it seemed”), and Laura herself. At the top she is full of the party; in the lane she is suddenly ashamed of her own dress. The figure walks her down the same rise as on the page about social setting, from the garden to the house where the man lies dead.</p>
      <p>Changes of setting often mark the structure of a story: the move to a new place is where something turns. In “Araby” the boy reaches the bazaar too late; the hall is dark, with “a silence like that which pervades a church after a service”, and in that darkness he understands himself: “Gazing up into the darkness I saw myself as a creature driven and derided by vanity”.</p>
      <p>On the exam: “The shift from the garden to the lane marks a change from” (answer: Laura’s sheltered pleasure to an uneasy awareness of her privilege). Trap: an answer that treats the shift as only a change of location.</p>
      ${essay("As Laura crosses the broad road, the light fails and her frock begins to shine: Mansfield lets the change of setting do the work of a change of mind.")}`,
    cam: { target: [ST.slope + 1.2, 2.6, 0], az: 6, el: 14, dist: 64 }, lit: 'laura', look: { walk: 1 }, scene: 'slope',
    fig: "黄昏时走下山坡",
  },
  {
    kicker: "2.B", title: "相互对照的场景，相互冲突的价值观", sub: "Heights 与 Grange",
    body: `
      <p class="lede">Settings may be contrasted to establish a conflict of values or ideas associated with those settings.</p>
      ${''}${prose([
        "Wuthering Heights is the name of Mr. Heathcliff’s dwelling. “Wuthering” being a significant provincial adjective, descriptive of the atmospheric tumult to which its station is exposed in stormy weather. Pure, bracing ventilation they must have up there at all times, indeed: one may guess the power of the north wind, blowing over the edge, by the excessive slant of a few stunted firs at the end of the house; and by a range of gaunt thorns all stretching their limbs one way, as if craving alms of the sun."],
        "Emily Brontë，<i>Wuthering Heights</i> (1847)，第 I 章：Lockwood 描述 Heights")}
      ${prose([
        "… we saw—ah! it was beautiful—a splendid place carpeted with crimson, and crimson-covered chairs and tables, and a pure white ceiling bordered by gold, a shower of glass-drops hanging in silver chains from the centre, and shimmering with little soft tapers."],
        "第 VI 章：Heathcliff 描述从窗外望进 Grange")}
      <p>The Heights is exposed: wind, stunted firs, thorns “craving alms of the sun”. The Grange is enclosed and rich: crimson, white, gold, glass, candles. The novel attaches a set of values to each, and the figure writes them underneath: storm, height and wildness; shelter, wealth and manners.</p>
      <p>Catherine’s choice is a choice between the houses. In Chapter IX she says, “My love for Linton is like the foliage in the woods: time will change it, I’m well aware, as winter changes the trees. My love for Heathcliff resembles the eternal rocks beneath: a source of little visible delight, but necessary.” Even her images are settings.</p>
      <p>Be careful with contrasts on the exam. The novel does not simply prefer one house. Through the window Heathcliff sees the Linton children quarrelling over a dog, and despises them; the Grange is beautiful and also soft. A good answer says what the contrast <i>sets in tension</i>, not which side wins. Trap answers choose a side, or describe the two places without naming the values.</p>
      ${essay("Brontë makes the two houses carry the novel’s argument: the wind-bent Heights and the candle-lit Grange are not just places Catherine lives but two ways of being that she cannot hold together.")}`,
    cam: { target: [ST.contrast, 2.0, 0], az: 10, el: 12, dist: 64 }, lit: 'heights', look: {}, scene: 'contrast',
    fig: "风暴对庇护",
  },
  {
    kicker: "2.C", title: "人物如何与周围环境互动", sub: "一个人物在一个地方做什么",
    body: `
      <p class="lede">The way characters interact with their surroundings provides insights about those characters and the settings they inhabit.</p>
      ${''}${prose([
        "She crept out along the swaying oak limb at last, and took the daring step across into the old pine-tree. The way was harder than she thought; she must reach far and hold fast, the sharp dry twigs caught and held her and scratched her like angry talons, the pitch made her thin little fingers clumsy and stiff as she went round and round the tree’s great stem, higher and higher upward.",
        "Yes, there was the sea with the dawning sun making a golden dazzle over it, and toward that glorious east flew two hawks with slow-moving pinions."],
        "Sarah Orne Jewett, “A White Heron” (1886)")}
      <p>Sylvia, nine years old, has come from “a crowded manufacturing town” to her grandmother’s farm, and “it seemed as if she never had been alive at all before she came to live at the farm.” A young hunter offers money for the white heron’s nest; to find it she climbs the great pine at dawn. The figure traces her climb: up the oak, across, and round and round the pine to the top.</p>
      <p>What she does in the place shows who she is: daring, determined, at home in the woods in a way she never was among people (back in town, her family said she was “Afraid of folks”). And the place answers her. The narrator imagines that “the tree stood still and held away the winds that June morning” and that “The old pine must have loved his new dependent.” At the top, the world opens: the sea, the hawks, “a vast and awesome world”. What the climb gives her is the reason, at the end, that she will not betray the heron.</p>
      <p>Exam stems: “Sylvia’s climb is presented chiefly as”, “The comparison of the twigs to ‘angry talons’ suggests”. Traps: reading the climb as only danger, or only play, when the passage holds struggle and reward together.</p>
      ${essay("Jewett measures Sylvia by her climb: the twigs that scratch “like angry talons” and the sea that rewards her at the top show a child whose courage belongs to the woods, not to the town she came from.")}`,
    cam: { target: [ST.tree + 0.6, 4.6, 0], az: -10, el: 10, dist: 60 }, lit: 'sylvia', look: {}, scene: 'tree',
    fig: "攀爬",
  },
  {
    kicker: "2.C", title: "描写一个地方，揭示一种态度", sub: "一座城市，两位说话人；诗歌中的场景",
    body: `
      <p class="lede">The way characters behave in or describe their surroundings reveals an attitude about those surroundings, and shapes how readers interpret them. In a poem, the setting is where the speaker stands, and when.</p>
      ${''}${poem([
        "Earth has not any thing to shew more fair:", "Dull would he be of soul who could pass by", "A sight so touching in its majesty:", "This City now doth like a garment wear", "The beauty of the morning; silent, bare,", "Ships, towers, domes, theatres, and temples lie", "Open unto the fields, and to the sky;", "All bright and glittering in the smokeless air.", "Never did sun more beautifully steep", "In his first splendor valley, rock, or hill;", "Ne’er saw I, never felt, a calm so deep!", "The river glideth at his own sweet will:", "Dear God! the very houses seem asleep;", "And all that mighty heart is lying still!"],
        "William Wordsworth, “Composed upon Westminster Bridge”, <i>Poems, in Two Volumes</i> (1807)")}
      ${''}${poem([
        "I wander through each chartered street,", "Near where the chartered Thames does flow,", "A mark in every face I meet,", "Marks of weakness, marks of woe.", '', "In every cry of every man,", "In every infant’s cry of fear,", "In every voice, in every ban,", "The mind-forged manacles I hear:"],
        "William Blake，“London”，<i>Songs of Experience</i> (1794)，第 1–8 行")}
      <p>Same city, opposite attitudes. Wordsworth’s speaker stands on a bridge, above and outside the city, at dawn, before anyone is up: London is “silent, bare”, “the very houses seem asleep”, and its beauty makes him exclaim “Dear God!” Blake’s speaker walks “through” the streets at midnight among the people, and everything he meets is marked: the streets and even the river are “chartered” (owned, mapped, licensed), and every voice carries “mind-forged manacles”.</p>
      <p>The speakers’ places produce their views. From the bridge at dawn the city is a view; in the streets it is people. The figure swaps them: Wordsworth’s blue cone of sight over an empty city, then Blake’s red one over a crowd whose faces carry marks.</p>
      <p>Exam stems: “The speaker’s attitude toward the city is best described as” (Wordsworth: reverent awe; Blake: anguished indignation). Traps: answers that confuse the city with the attitude, or that miss the bitterness in a repeated official word like “chartered”.</p>
      ${essay("Where Wordsworth sees London only after its people have vanished, as a sleeping “mighty heart,” Blake will not look at the city without its people, and finds in every face the marks its owners have left.")}`,
    cam: { target: [ST.city, 2.4, 0], az: -6, el: 16, dist: 54 }, lit: 'wordsworth', look: {}, scene: 'city',
    fig: "黎明的桥上，午夜的街头",
  },
  {
    kicker: "2.B", title: "场景何时成为象征", sub: "处处是雾，雾的中心是法院",
    body: `
      <p class="lede">A setting may become symbolic when it is, or comes to be, associated with abstractions such as emotions, ideologies and beliefs.</p>
      ${''}${prose([
        "Fog everywhere. Fog up the river, where it flows among green aits and meadows; fog down the river, where it rolls defiled among the tiers of shipping and the waterside pollutions of a great (and dirty) city. Fog on the Essex marshes, fog on the Kentish heights. Fog creeping into the cabooses of collier-brigs; fog lying out on the yards and hovering in the rigging of great ships; fog drooping on the gunwales of barges and small boats.",
        "The raw afternoon is rawest, and the dense fog is densest, and the muddy streets are muddiest near that leaden-headed old obstruction, appropriate ornament for the threshold of a leaden-headed old corporation, Temple Bar. And hard by Temple Bar, in Lincoln’s Inn Hall, at the very heart of the fog, sits the Lord High Chancellor in his High Court of Chancery."],
        "Charles Dickens, <i>Bleak House</i> (1853), Chapter I")}
      <p>The fog is real London weather. But Dickens attaches it, step by step, to an institution. It is everywhere (the repeated “Fog” opening phrase after phrase); it is “densest” near Temple Bar; and “at the very heart of the fog” sits the Chancellor. The novel’s lawsuit, Jarndyce and Jarndyce, has gone on so long that no one alive understands it. By the end of the chapter the fog means the court: confusion, delay, an obscurity that reaches into every life. The figure thickens the fog toward the court until it reads as what it stands for.</p>
      <p>How to tell a symbol from a description: the text links the concrete thing to an abstraction, often more than once (here, by placement, by repetition, and by the next paragraph’s “Never can there come fog too thick … to assort with the groping and floundering condition which this High Court of Chancery … holds this day”).</p>
      <p>Exam stems: “The fog in the passage functions chiefly as a symbol of”. Traps: too literal (“the air pollution of Victorian London”, which is true but not the function) or a symbol not supported by these lines.</p>
      ${essay("Dickens lets the fog spread through a whole paragraph of London before he places the Lord Chancellor “at the very heart of the fog,” so that the weather becomes the court’s confusion made visible.")}`,
    cam: { target: [ST.fog, 1.2, 0], az: -4, el: 36, dist: 54 }, lit: 'chancery', look: {}, scene: 'fog',
    fig: "雾的中心",
  },
  {
    kicker: "2.B", title: "承载古老含义的场景", sub: "树林、冬天、道路、花园、风暴",
    body: `
      <p class="lede">Over time, some settings have developed associations so strong that they almost universally symbolize particular concepts: a garden for innocence or paradise, a storm for turmoil, a road or journey for a life, winter for age and death, spring for renewal, the city against the country for ambition against simplicity.</p>
      ${''}${poem([
        "Whose woods these are I think I know.", "His house is in the village though;", "He will not see me stopping here", "To watch his woods fill up with snow.", '', "My little horse must think it queer", "To stop without a farmhouse near", "Between the woods and frozen lake", "The darkest evening of the year.", '', "He gives his harness bells a shake", "To ask if there is some mistake.", "The only other sound’s the sweep", "Of easy wind and downy flake.", '', "The woods are lovely, dark and deep,", "But I have promises to keep,", "And miles to go before I sleep,", "And miles to go before I sleep."],
        "Robert Frost, “Stopping by Woods on a Snowy Evening”, <i>New Hampshire</i> (1923)")}
      <p>Frost’s setting borrows old meanings: dark woods (the unknown, rest, perhaps death), snow and “the darkest evening of the year” (stillness, the year’s end), the road (duty, the journey of life). The poem works because the reader feels those associations without being told. But it uses them on its own terms: the woods are “lovely”, the speaker is drawn to them, and he does not go in. The repeated last line turns “sleep” from bedtime toward something larger.</p>
      <p>Thomas Hardy does the same with winter in “The Darkling Thrush” (dated December 1900): “The land’s sharp features seemed to be / The Century’s corpse outleant”. A winter landscape at the end of a century is made a corpse.</p>
      <p>Two cautions. First, the exam does not ask you to label archetypes; it asks what a setting does in this text. Second, don’t impose a meaning the passage resists. A storm is usually turmoil, but if a character feels free in it, say that.</p>
      ${essay("Frost lets the snowy woods carry their old pull toward rest and darkness, then sets against it the plain fact of “promises,” so that the poem’s quiet setting becomes a choice between stopping and going on.")}`,
    cam: { target: [ST.woods, 2.0, 0], az: -8, el: 16, dist: 52 }, lit: 'dark', look: {}, scene: 'woods',
    fig: "树林与道路之间",
  },
  {
    kicker: "2.A", title: "戏剧中的场景：舞台说明", sub: "Trifles 与没有人看一眼的厨房",
    body: `
      <p class="lede">在戏剧中，场景写在舞台说明里，也写在人物对这个地方所说的话里。要像读对白一样仔细地读舞台说明：它们是剧作家自己的描述。</p>
      ${''}${prose([
        "SCENE: <i>The kitchen … the now abandoned farmhouse of</i> JOHN WRIGHT, <i>a gloomy kitchen, and left without having been put in order—unwashed pans under the sink, a loaf of bread outside the bread-box, a dish-towel on the table—other signs of incompleted work. At the rear the outer door opens and the</i> SHERIFF <i>comes in followed by the</i> COUNTY ATTORNEY <i>and</i> HALE. … <i>all are much bundled up and go at once to the stove. They are followed by the two women … The women have come in slowly, and stand close together near the door.</i>"],
        "Susan Glaspell, <i>Trifles</i> (first performed 1916)")}
      <p>John Wright 被发现在床上被勒死；他的妻子 Minnie 因这桩谋杀被扣押。男人们在屋里搜查动机，什么也没找到。女人们在厨房里等着，却把一切都找到了。场景就是案情。厨房里的“signs of incompleted work”是被打断的活计，女人们把它们当作证据来读。男人们则把它们当作标题所说的“trifles”打发掉。</p>
      <p>就连舞台调度（blocking）也是场景：男人们径直走向炉子，女人们待在门边，挤在一起，在一间不属于她们的屋子里局促不安。后来 Mrs Hale 在一句对白里解释了这个地方：</p>
      ${prose(["I’ve never liked this place. Maybe because it’s down in a hollow and you don’t see the road. I dunno what it is, but it’s a lonesome place and always was."], "<i>Trifles</i>")}
      <p>这一句话就道出了整段历史：一座与道路隔绝的农场，一位孤独的妻子，一个躲着不来的邻居。在考试中，戏剧属于选择题里较长的小说与戏剧部分，题干可能会问某个舞台说明“emphasizes”或“suggests”什么。陷阱：把舞台说明只当作摆设。</p>
      ${essay("Glaspell’s opening direction lists the unwashed pans and the loaf outside its box as “signs of incompleted work,” and the play shows that only the women in the doorway know how to read them.")}`,
    cam: { target: [ST.stage, 2.0, 0], az: -6, el: 14, dist: 42 }, lit: 'disorder', look: {}, scene: 'stage',
    fig: "作为证据的厨房",
  },
  {
    kicker: "2.C", title: "把场景变成分论点", sub: "细节、功能、阐释",
    body: `
      <p class="lede">An essay about setting moves in three steps: a detail, what it does, and what that shows about the character or the meaning. The claim is the third step.</p>
      ${''}${prose(["He never turned his face to mine, or answered, except in monosyllables, the questions I put, or such slight pleasantries as I ventured. He seemed a part of the mute melancholy landscape, an incarnation of its frozen woe, with all that was warm and sentient in him fast bound below the surface; but there was nothing unfriendly in his silence. I simply felt that he lived in a depth of moral isolation too remote for casual access, and I had the sense that his loneliness was not merely the result of his personal plight, tragic as I guessed that to be, but had in it, as Harmon Gow had hinted, the profound accumulated cold of many Starkfield winters."],
        "Edith Wharton，<i>Ethan Frome</i> (1911)，序章：叙述者与 Ethan 一起乘车穿过雪地")}
      <p>The figure gathers three details from the leaf: “a part of the mute melancholy landscape”, “fast bound below the surface”, “the profound accumulated cold of many Starkfield winters”. Their function: the narrator cannot describe the man without describing the land, so the landscape becomes Ethan’s inner life. The claim follows: Ethan’s silence is not unkindness (“there was nothing unfriendly in his silence”) but the winter itself, years of it, pressed into a person.</p>
      <ul>
        <li><b>Summary, not a claim:</b> “The story is set in a cold, snowy New England town.”</li>
        <li><b>A claim:</b> “Wharton fuses Ethan with the frozen landscape, so that his silence reads as the ‘accumulated cold of many Starkfield winters’ rather than as coldness of heart.”</li>
      </ul>
      <p>The essays are scored out of ${M.EXAM.points}: a thesis (1 point), evidence and commentary (up to 4), and sophistication (1). Commentary is where setting essays win or lose: don’t list what is in the room; explain how each detail works and connect it to the claim. Sophistication can come from a tension, such as a setting that both shapes the character and mirrors him, or from noticing who is describing it (here, an outsider who “guessed” at Ethan’s tragedy).</p>
      ${essay("In the Prologue, Wharton’s narrator cannot see Ethan Frome apart from the land: “a part of the mute melancholy landscape,” with everything warm in him “fast bound below the surface.” The winter is not around Ethan; it is in him.")}`,
    cam: { target: [ST.claim - 1.4, 2.2, 0], az: -4, el: 10, dist: 60 }, lit: 'claim', look: {}, scene: 'claim',
    fig: "细节、功能、分论点",
  },
];

const cityNow = s => M.U(s, 'city') < 0.5 ? "Wordsworth，黎明" : "Blake，午夜";
export const PLATES = {
  moor: { text: "两座房子之间的荒原：Catherine 和 Heathcliff 小时候光着脚在上面奔跑。", facts: () => [['between', "Heights 与 Grange"]] },
  heights: { text: "Lockwood 初次看到的 Wuthering Heights：一座为天气而建的房子，它的冷杉被北风吹弯，窗户狭窄，墙角用“defended with large jutting stones”。", facts: () => [['values', "风暴、高处、狂野"], ['who', "Heathcliff，Earnshaw 一家"]] },
  wind: { text: "“the power of the north wind, blowing over the edge”：给这座房子命名的天气（“wuthering”）。", facts: () => [["由以下显示", "冷杉的倾斜，荆棘"]] },
  grange: { text: "透过窗子看到的 Thrushcross Grange：深红、白色、金色、玻璃坠子和柔和的蜡烛。庇护和财富，也有软弱。", facts: () => [['values', "庇护、财富、礼仪"], ['who', "Linton 一家"]] },
  cathy: { text: `Catherine 离开了 Heights，在 Grange 住了 ${M.GRANGE_WEEKS} 周之后，回来时成了另一个女孩。场景的变化改变了她。`, facts: s => { const u = M.U(s, 'contrast'); return [['now', u < 0.4 ? "“a wild, hatless little savage”" : u < 0.6 ? "在 Grange" : "“a very dignified person”"]]; } },
  place: { text: "每一个尺度上的地点，从城市到神父去世的那个房间。", facts: () => M.PLACES.map((p, i) => [['city', 'street', 'house', 'room'][i], p]) },
  time: { text: "每一个尺度上的时间：时代、季节、钟点。", facts: () => [['period', M.TIMES[0]], ['season', M.TIMES[1]], ['hour', M.TIMES[2]]] },
  rise: { text: "房子与小巷之间的那道坡：画在地面上的阶级界线。", facts: () => [['top', "Sheridan 家的花园"], ['between', "“A broad road”"], ['bottom', "小巷"]] },
  sheridans: { text: "Sheridan 家的房子，带着为聚会搭的大帐篷：Laura 从小生活的世界。", facts: () => [["他们的炊烟", "“great silvery plumes”"]] },
  lane: { text: `小巷：${M.COTTAGES} 间“in a lane to themselves”的小屋，先是通过这家人的眼睛看到（“the greatest possible eyesore”）。`, facts: () => [["他们的炊烟", "“little rags and shreds”"], ["谁住在那里", "洗衣妇、扫烟囱的、一个补鞋匠"]] },
  smoke: { text: "就连炊烟也按阶级分了类。夸张是这家人的，Mansfield 让读者听出来。", facts: () => [['house', 'plumes'], ['cottages', "rags and shreds"]] },
  laura: { text: "Laura，在顶上的花园里，或者在讲转变的那一页上，黄昏时提着篮子走下去，送给死者的家人。", facts: () => [["最高点", "她心中的聚会"], ["在小巷里", "“How her frock shone!”"]] },
  usherleaf: { text: "“Usher”的开头，逐行照印刷版排列。红色：构建场景的短语。蓝色：点明叙述者感受的短语。", facts: () => [['marked', `${M.USHER_PHRASES.length} + 1`]] },
  domain: { text: "这些词构建的场景：天空、云、大地、光线和房子，各被一个短语变暗。", facts: s => { const k = Math.min(Math.floor(M.usherU(M.U(s, 'usher')).go), M.USHER_MARKS); return [["上工中", k ? `“${M.USHER_PHRASES[k - 1].words}”` : "暂无"]]; } },
  narrator: { text: "骑在马上的叙述者。场景的情绪成了他的情绪：“a sense of insufferable gloom pervaded my spirit.”", facts: () => [['mood', 'gloom']] },
  words: { text: "每个被标出的短语，从书页带进它所变暗的场景。", facts: () => M.USHER_PHRASES.map(p => [p.to, `“${p.words}”`]) },
  heath: { text: "Egdon Heath，“the darkest vegetation”：它比天空先黑下来。", facts: s => [["此刻的光线", `${Math.round(100 * M.heathB(M.heathT(M.U(s, 'heath'))))}%`]] },
  heavens: { text: "“the hollow stretch of whitish cloud shutting out the sky was as a tent which had the whole heath for its floor”.", facts: s => [["此刻的光线", `${Math.round(100 * M.skyB(M.heathT(M.U(s, 'heath'))))}%`]] },
  light: { text: `荒原（红色）和天空（蓝色）上的光线，同样的下降相隔 ${M.HEATH.lead} 分钟：是 Hardy 的“added half an hour to evening”的图示，不是测量。`, facts: () => [["荒原领先", `${M.HEATH.lead} minutes`]] },
  nursery: { text: "John 选的那座房子顶层的房间：“It was nursery first and then playground and gymnasium”。", facts: () => [["选举产生者", "她的丈夫，一位医生"]] },
  things: { text: "房间里有什么，以及每样东西告诉读者叙述者没有说出的什么。", facts: () => M.ROOM.map(r => [r.what, r.says]) },
  her: { text: "叙述者：她兴高采烈地解释这个房间；房间讲的却是另一个故事。", facts: () => [["她说", "“a big, airy room”"], ["读者看到", "一个用来禁闭的房间"]] },
  woods: { text: "农场周围的树林，Sylvia 在那里感到最有生气。", facts: () => [['before', "“a crowded manufacturing town”"]] },
  pine: { text: "那棵大松树，“the last of its generation”，是“for sea and shore miles and miles away”的地标。", facts: () => [["攀爬", "“like a great main-mast to the voyaging earth”"]] },
  oak: { text: "松树旁边的白橡树：它上面的树枝是她的桥。", facts: () => [['first', "爬上橡树"], ['then', "“the daring step across”"]] },
  world: { text: "这次攀爬给她的东西：黎明的大海、两只鹰、西边的林地和白色的村庄。", facts: () => [["她的回报", "“a vast and awesome world”"]] },
  sylvia: { text: "九岁的 Sylvia。她的攀爬显示出她的大胆和她与树林的联系，而那棵树似乎在回应她。", facts: s => [['climbed', `${Math.round(100 * M.treeU(M.U(s, 'tree')).climb)}%`]] },
  london: { text: "一座伦敦，两首诗：说话人所见，取决于他们站在哪里、何时。", facts: s => [['now', cityNow(s)]] },
  wordsworth: { text: `Wordsworth 的说话人在黎明站在 Westminster Bridge 上（${M.POEM_YEARS.wordsworth}）：在城市之上，在人们醒来之前。他的态度：敬畏。`, facts: () => [['sees', "“silent, bare”"], ['feels', "“a calm so deep”"]] },
  blake: { text: `Blake 的说话人在午夜走在街上（${M.POEM_YEARS.blake}）：在人群之中，每张脸都带着印记。他的态度：痛苦与愤慨。`, facts: () => [['sees', "“Marks of weakness, marks of woe”"], ['hears', "“mind-forged manacles”"]] },
  map: { text: "伦敦与河口：河流、沼泽、高地、船只，雾所到之处。", facts: () => [["雾", 'everywhere']] },
  chancery: { text: "Lincoln’s Inn Hall 的 High Court of Chancery，“at the very heart of the fog”：雾成了法院的象征。", facts: () => [["的象征", "混乱、拖延、晦暗"], ["案子", "Jarndyce and Jarndyce"]] },
  fogs: { text: "“Fog everywhere”：在 Temple Bar 和法院附近最浓。", facts: s => [['now', M.fogU(M.U(s, 'fog')).sym > 0.5 ? "一个象征" : 'weather']] },
  snowfield: { text: "地上和空中的雪：“easy wind and downy flake”。", facts: () => [["夜晚", "“The darkest evening of the year”"]] },
  dark: { text: "树林，“lovely, dark and deep”：对安息和未知的古老牵引。", facts: () => [['association', "神秘、安息、死亡"]] },
  road: { text: "继续向前的路：“miles to go before I sleep”。", facts: () => [['association', "责任，人生的旅程"]] },
  rider: { text: "说话人和他的小马，停在树林与结冰的湖之间。", facts: s => [['now', M.woodsU(M.U(s, 'woods')).leave > 0.05 ? "继续前行" : 'stopping']] },
  set: { text: "开场舞台说明中所描述的舞台：一间阴郁的农舍厨房，一个炉子，后面有一扇外门。", facts: () => [['whose', "John 和 Minnie Wright 的"]] },
  disorder: { text: "“signs of incompleted work”：女人们把它们当作证据来读；男人们则称之为 trifles。", facts: () => [["水槽下面", "没洗的锅"], ["桌子上", "一个放在盒子外面的面包；一条擦碗布"]] },
  men: { text: "郡治安官、县检察官和 Hale：他们“at once to the stove”，并在屋里搜查动机。", facts: () => [['find', 'nothing']] },
  women: { text: "Mrs Peters 和 Mrs Hale：她们“stand close together near the door”，却找到了一切。", facts: () => [["Mrs Hale", "“it’s a lonesome place and always was”"]] },
  fromeleaf: { text: "Ethan Frome 中的选文，逐行照印刷版排列；三条红线承载着细节。", facts: () => M.FROME_MARKS.map((m, i) => [`${i + 1}`, `“${m.words}”`]) },
  details: { text: 'Step 1: the details, quoted exactly.', facts: () => [['count', `${M.CLAIM_MARKS}`]] },
  function: { text: 'Step 2: what the details do together: the narrator cannot describe the man without describing the land.', facts: () => [['function', "风景即内心生活"]] },
  claim: { text: 'Step 3: the claim, a defensible interpretation: Ethan’s silence is the winter’s, not unkindness.', facts: () => [["评分为", "论点 1 分，证据与评述 4 分，深度（sophistication）1 分"]] },
};
