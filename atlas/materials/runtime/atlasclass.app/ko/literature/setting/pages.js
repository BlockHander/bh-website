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
    kicker: "2장", title: "배경", sub: "시간, 장소, 그리고 그것들이 담은 가치",
    body: `
      <p class="lede">Setting is the when and the where of a story: the year, the season, the hour, the country, the house, the room. It is also the world the characters have to live inside: its rules, its weather, its moods, and the values people attach to it.</p>
      <p>The figure shows why that matters. Emily Brontë’s <i>Wuthering Heights</i> (1847) is built on two houses four miles apart across the moor. The Heights stands on a hilltop in the wind; Thrushcross Grange is a lit drawing-room, “carpeted with crimson”. Catherine runs from one to the other as “a wild, hatless little savage”; after ${M.GRANGE_WEEKS} weeks at the Grange she comes home “a very dignified person”, and her brother tells her, “you look like a lady now.” Each house stands for a way of living, and moving between them changes her.</p>
      <p>This chapter covers setting in order: time and place; the social, cultural and historical situation; mood and atmosphere; the environment as evidence about a character; a change of setting as a sign of a shift; contrasted settings and a conflict of values; how characters act in and describe their surroundings; then settings that become symbols, setting in poetry and in drama, and how to turn all of it into a claim.</p>
      <p>The skills are three: identify and describe specific textual details that convey or reveal a setting; explain the function of setting in a narrative; describe the relationship between a character and a setting.</p>
      <p>On the exam, setting questions are only ${rng(W.setting)} of the ${M.EXAM.mcq} multiple-choice questions (narration is ${rng(W.narration)}, character ${rng(W.character)}). But setting is some of the best evidence you have in the essays. A room, a season or a landscape is often how a passage shows what a character feels, and an essay that explains how a place works will usually say more than one that only lists what is in it.</p>`,
    cam: { target: [ST.contrast, 1.8, 0], az: -4, el: 18, dist: 68 }, lit: 'cathy', look: {}, scene: 'contrast',
    fig: "두 집, 두 가지 삶의 방식",
  },
  {
    kicker: "2.A", title: "때와 곳", sub: "시대, 계절, 시각, 도시, 거리, 방",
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
    fig: "어디서 어떻게, 확대해 가며",
  },
  {
    kicker: "2.A", title: "사회적, 문화적, 역사적 상황", sub: "누가 어디에 살고, 서로를 어떻게 생각하는가",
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
    fig: "언덕 위, 골목 아래",
  },
  {
    kicker: "2.B", title: "분위기와 정조", sub: "구절마다 감정을 쌓아 가는 어휘",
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
    fig: "장면을 어둡게 만드는 단어",
  },
  {
    kicker: "2.B", title: "빛, 날씨, 시각", sub: "행동하는 배경",
    body: `
      <p class="lede">빛, 날씨, 하루의 때는 배경에서 움직이는 부분들입니다. 어떤 작가는 더 나아가 장소 자체가 행동하게 만듭니다.</p>
      ${''}${prose([
        "A Saturday afternoon in November was approaching the time of twilight, and the vast tract of unenclosed wild known as Egdon Heath embrowned itself moment by moment. Overhead the hollow stretch of whitish cloud shutting out the sky was as a tent which had the whole heath for its floor.",
        "The heaven being spread with this pallid screen and the earth with the darkest vegetation, their meeting-line at the horizon was clearly marked. In such contrast the heath wore the appearance of an instalment of night which had taken up its place before its astronomical hour was come: darkness had to a great extent arrived hereon, while day stood distinct in the sky. Looking upwards, a furze-cutter would have been inclined to continue work; looking down, he would have decided to finish his faggot and go home. The distant rims of the world and of the firmament seemed to be a division in time no less than a division in matter. The face of the heath by its mere complexion added half an hour to evening; it could in like manner retard the dawn, sadden noon, anticipate the frowning of storms scarcely generated, and intensify the opacity of a moonless midnight to a cause of shaking and dread."],
        "Thomas Hardy, <i>The Return of the Native</i> (1878), Book First, Chapter I")}
      <p>황야는 동사의 주어입니다. 그것은 “embrowned itself”하고, “added half an hour to evening”하며, “retard the dawn, sadden noon”할 수 있습니다. Hardy는 풍경을 시간과 감정에 대한 힘을 가진, 인물에 가까운 존재로 바꿉니다. 그림의 그래프는 그의 “half an hour”를 그립니다. 황야의 빛은 하늘의 빛과 같은 곡선을 따라 떨어지는데 ${M.HEATH.lead}분 먼저입니다. (Hardy의 문장을 그린 그림이지 측정이 아닙니다.)</p>
      <p>첫 장에는 인물이 전혀 없고 황야와 상상 속의 가시금작화 베는 사람만 있습니다. 그래서 소설의 사람들이 도착할 때 독자는 그들이 살아갈 힘을 이미 압니다. 오래되고, 어둡고, 무심하고, 그들보다 강한 힘입니다.</p>
      <p>시험 지문에서 행위자로서의 배경을 찾아보세요. 의인화(황야가 “wore the appearance”, 하늘이 “stood distinct”), 날씨나 방에 주어진 행동 동사, 빛의 대조. 문항은 대조가 무엇을 “emphasizes”하는지 물을 수 있습니다(여기서는 황야가 밤과 닮았다는 것).</p>
      ${essay("Hardy gives Egdon Heath the verbs a character would have, so that before any person appears the heath has already “added half an hour to evening” and claimed the story for the dark.")}`,
    cam: { target: [ST.heath - 0.7, 2.8, 0], az: -4, el: 12, dist: 46 }, lit: 'light', look: {}, scene: 'heath',
    fig: "황야가 먼저 어두워진다",
  },
  {
    kicker: "2.C", title: "인물에 대한 증거로서의 환경", sub: "방이 그 안의 사람에 대해 말해 주는 것",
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
    fig: "증거로서의 방",
  },
  {
    kicker: "2.B", title: "배경의 변화는 변화의 신호", sub: "언덕을 내려가, 빛에서 벗어남",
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
    fig: "해 질 녘 언덕을 내려가며",
  },
  {
    kicker: "2.B", title: "대조되는 배경, 충돌하는 가치", sub: "Heights와 Grange",
    body: `
      <p class="lede">Settings may be contrasted to establish a conflict of values or ideas associated with those settings.</p>
      ${''}${prose([
        "Wuthering Heights is the name of Mr. Heathcliff’s dwelling. “Wuthering” being a significant provincial adjective, descriptive of the atmospheric tumult to which its station is exposed in stormy weather. Pure, bracing ventilation they must have up there at all times, indeed: one may guess the power of the north wind, blowing over the edge, by the excessive slant of a few stunted firs at the end of the house; and by a range of gaunt thorns all stretching their limbs one way, as if craving alms of the sun."],
        "Emily Brontë, <i>Wuthering Heights</i> (1847), Chapter I: Lockwood가 Heights를 묘사함")}
      ${prose([
        "… we saw—ah! it was beautiful—a splendid place carpeted with crimson, and crimson-covered chairs and tables, and a pure white ceiling bordered by gold, a shower of glass-drops hanging in silver chains from the centre, and shimmering with little soft tapers."],
        "Chapter VI: Heathcliff가 Grange의 창으로 들여다보며 묘사함")}
      <p>The Heights is exposed: wind, stunted firs, thorns “craving alms of the sun”. The Grange is enclosed and rich: crimson, white, gold, glass, candles. The novel attaches a set of values to each, and the figure writes them underneath: storm, height and wildness; shelter, wealth and manners.</p>
      <p>Catherine’s choice is a choice between the houses. In Chapter IX she says, “My love for Linton is like the foliage in the woods: time will change it, I’m well aware, as winter changes the trees. My love for Heathcliff resembles the eternal rocks beneath: a source of little visible delight, but necessary.” Even her images are settings.</p>
      <p>Be careful with contrasts on the exam. The novel does not simply prefer one house. Through the window Heathcliff sees the Linton children quarrelling over a dog, and despises them; the Grange is beautiful and also soft. A good answer says what the contrast <i>sets in tension</i>, not which side wins. Trap answers choose a side, or describe the two places without naming the values.</p>
      ${essay("Brontë makes the two houses carry the novel’s argument: the wind-bent Heights and the candle-lit Grange are not just places Catherine lives but two ways of being that she cannot hold together.")}`,
    cam: { target: [ST.contrast, 2.0, 0], az: 10, el: 12, dist: 64 }, lit: 'heights', look: {}, scene: 'contrast',
    fig: "폭풍 대 피난처",
  },
  {
    kicker: "2.C", title: "인물이 주변 환경과 상호작용하는 방식", sub: "인물이 장소에서 하는 일",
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
    fig: "등반",
  },
  {
    kicker: "2.C", title: "장소를 묘사하는 방식이 태도를 드러낸다", sub: "하나의 도시, 두 화자, 시 속의 배경",
    body: `
      <p class="lede">The way characters behave in or describe their surroundings reveals an attitude about those surroundings, and shapes how readers interpret them. In a poem, the setting is where the speaker stands, and when.</p>
      ${''}${poem([
        "Earth has not any thing to shew more fair:", "Dull would he be of soul who could pass by", "A sight so touching in its majesty:", "This City now doth like a garment wear", "The beauty of the morning; silent, bare,", "Ships, towers, domes, theatres, and temples lie", "Open unto the fields, and to the sky;", "All bright and glittering in the smokeless air.", "Never did sun more beautifully steep", "In his first splendor valley, rock, or hill;", "Ne’er saw I, never felt, a calm so deep!", "The river glideth at his own sweet will:", "Dear God! the very houses seem asleep;", "And all that mighty heart is lying still!"],
        "William Wordsworth, “Composed upon Westminster Bridge”, <i>Poems, in Two Volumes</i> (1807)")}
      ${''}${poem([
        "I wander through each chartered street,", "Near where the chartered Thames does flow,", "A mark in every face I meet,", "Marks of weakness, marks of woe.", '', "In every cry of every man,", "In every infant’s cry of fear,", "In every voice, in every ban,", "The mind-forged manacles I hear:"],
        "William Blake, “London”, <i>Songs of Experience</i> (1794), lines 1–8")}
      <p>Same city, opposite attitudes. Wordsworth’s speaker stands on a bridge, above and outside the city, at dawn, before anyone is up: London is “silent, bare”, “the very houses seem asleep”, and its beauty makes him exclaim “Dear God!” Blake’s speaker walks “through” the streets at midnight among the people, and everything he meets is marked: the streets and even the river are “chartered” (owned, mapped, licensed), and every voice carries “mind-forged manacles”.</p>
      <p>The speakers’ places produce their views. From the bridge at dawn the city is a view; in the streets it is people. The figure swaps them: Wordsworth’s blue cone of sight over an empty city, then Blake’s red one over a crowd whose faces carry marks.</p>
      <p>Exam stems: “The speaker’s attitude toward the city is best described as” (Wordsworth: reverent awe; Blake: anguished indignation). Traps: answers that confuse the city with the attitude, or that miss the bitterness in a repeated official word like “chartered”.</p>
      ${essay("Where Wordsworth sees London only after its people have vanished, as a sleeping “mighty heart,” Blake will not look at the city without its people, and finds in every face the marks its owners have left.")}`,
    cam: { target: [ST.city, 2.4, 0], az: -6, el: 16, dist: 54 }, lit: 'wordsworth', look: {}, scene: 'city',
    fig: "다리 위의 새벽, 거리의 한밤",
  },
  {
    kicker: "2.B", title: "배경이 상징이 될 때", sub: "어디에나 안개, 그리고 그 한가운데 법원",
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
    fig: "안개의 한가운데",
  },
  {
    kicker: "2.B", title: "오래된 의미를 지닌 배경", sub: "숲, 겨울, 길, 정원, 폭풍",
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
    fig: "숲과 길 사이",
  },
  {
    kicker: "2.A", title: "희곡의 배경: 무대 지시문", sub: "Trifles와 아무도 보지 않는 부엌",
    body: `
      <p class="lede">희곡에서 배경은 무대 지시문과 인물이 그 장소에 대해 하는 말 속에 쓰여 있습니다. 지시문을 대사만큼 꼼꼼히 읽으세요. 그것은 극작가 본인의 묘사입니다.</p>
      ${''}${prose([
        "SCENE: <i>The kitchen … the now abandoned farmhouse of</i> JOHN WRIGHT, <i>a gloomy kitchen, and left without having been put in order—unwashed pans under the sink, a loaf of bread outside the bread-box, a dish-towel on the table—other signs of incompleted work. At the rear the outer door opens and the</i> SHERIFF <i>comes in followed by the</i> COUNTY ATTORNEY <i>and</i> HALE. … <i>all are much bundled up and go at once to the stove. They are followed by the two women … The women have come in slowly, and stand close together near the door.</i>"],
        "Susan Glaspell, <i>Trifles</i> (first performed 1916)")}
      <p>John Wright가 침대에서 목이 졸려 죽은 채 발견되고, 아내 Minnie가 살인 혐의로 붙잡혀 있습니다. 남자들은 동기를 찾아 집을 뒤지지만 아무것도 찾지 못합니다. 부엌에서 기다리는 여자들은 모든 것을 찾아냅니다. 배경이 곧 사건입니다. 부엌의 “signs of incompleted work”는 중단된 일들이고, 여자들은 그것을 증거로 읽습니다. 남자들은 그것을 제목의 “trifles”라며 무시합니다.</p>
      <p>무대 위의 동선조차 배경입니다. 남자들은 곧장 난로로 가고, 여자들은 자기들 것이 아닌 방에서 불안해하며 함께 문 곁에 머뭅니다. 나중에 Mrs Hale이 대사 한 줄로 그 장소를 설명합니다.</p>
      ${prose(["I’ve never liked this place. Maybe because it’s down in a hollow and you don’t see the road. I dunno what it is, but it’s a lonesome place and always was."], "<i>Trifles</i>")}
      <p>이 한마디가 전체 내력을 줍니다. 길에서 외떨어진 농장, 외로운 아내, 발길을 끊은 이웃. 시험에서 희곡은 선택형의 더 긴 소설과 희곡 몫에 들어가며, 문항은 무대 지시문이 무엇을 “emphasizes”하거나 “suggests”하는지 물을 수 있습니다. 함정: 무대 지시문을 단순한 가구로 취급하는 것.</p>
      ${essay("Glaspell’s opening direction lists the unwashed pans and the loaf outside its box as “signs of incompleted work,” and the play shows that only the women in the doorway know how to read them.")}`,
    cam: { target: [ST.stage, 2.0, 0], az: -6, el: 14, dist: 42 }, lit: 'disorder', look: {}, scene: 'stage',
    fig: "증거로서의 부엌",
  },
  {
    kicker: "2.C", title: "배경을 주장으로 바꾸기", sub: "세부 사항, 기능, 해석",
    body: `
      <p class="lede">An essay about setting moves in three steps: a detail, what it does, and what that shows about the character or the meaning. The claim is the third step.</p>
      ${''}${prose(["He never turned his face to mine, or answered, except in monosyllables, the questions I put, or such slight pleasantries as I ventured. He seemed a part of the mute melancholy landscape, an incarnation of its frozen woe, with all that was warm and sentient in him fast bound below the surface; but there was nothing unfriendly in his silence. I simply felt that he lived in a depth of moral isolation too remote for casual access, and I had the sense that his loneliness was not merely the result of his personal plight, tragic as I guessed that to be, but had in it, as Harmon Gow had hinted, the profound accumulated cold of many Starkfield winters."],
        "Edith Wharton, <i>Ethan Frome</i> (1911), the Prologue: 서술자가 눈 속에서 Ethan과 함께 마차를 탐")}
      <p>The figure gathers three details from the leaf: “a part of the mute melancholy landscape”, “fast bound below the surface”, “the profound accumulated cold of many Starkfield winters”. Their function: the narrator cannot describe the man without describing the land, so the landscape becomes Ethan’s inner life. The claim follows: Ethan’s silence is not unkindness (“there was nothing unfriendly in his silence”) but the winter itself, years of it, pressed into a person.</p>
      <ul>
        <li><b>Summary, not a claim:</b> “The story is set in a cold, snowy New England town.”</li>
        <li><b>A claim:</b> “Wharton fuses Ethan with the frozen landscape, so that his silence reads as the ‘accumulated cold of many Starkfield winters’ rather than as coldness of heart.”</li>
      </ul>
      <p>The essays are scored out of ${M.EXAM.points}: a thesis (1 point), evidence and commentary (up to 4), and sophistication (1). Commentary is where setting essays win or lose: don’t list what is in the room; explain how each detail works and connect it to the claim. Sophistication can come from a tension, such as a setting that both shapes the character and mirrors him, or from noticing who is describing it (here, an outsider who “guessed” at Ethan’s tragedy).</p>
      ${essay("In the Prologue, Wharton’s narrator cannot see Ethan Frome apart from the land: “a part of the mute melancholy landscape,” with everything warm in him “fast bound below the surface.” The winter is not around Ethan; it is in him.")}`,
    cam: { target: [ST.claim - 1.4, 2.2, 0], az: -4, el: 10, dist: 60 }, lit: 'claim', look: {}, scene: 'claim',
    fig: "세부 사항, 기능, 주장",
  },
];

const cityNow = s => M.U(s, 'city') < 0.5 ? "Wordsworth, 새벽" : "Blake, 한밤";
export const PLATES = {
  moor: { text: "두 집 사이의 황야: Catherine과 Heathcliff가 어린 시절 맨발로 가로지르던 곳.", facts: () => [['between', "Heights와 Grange"]] },
  heights: { text: "Lockwood가 처음 본 Wuthering Heights: 날씨를 위해 지은 집, 북풍에 휘어진 전나무, 좁은 창, “defended with large jutting stones”인 모서리.", facts: () => [['values', "폭풍, 높이, 거침"], ['who', "Heathcliff, Earnshaw 가문"]] },
  wind: { text: "“the power of the north wind, blowing over the edge”: 집에 이름을 준(“wuthering”) 날씨.", facts: () => [["보여 주는 것", "전나무의 기울기, 가시나무"]] },
  grange: { text: "창을 통해 본 Thrushcross Grange: 진홍색, 흰색, 금색, 유리 방울, 부드러운 양초. 피난처와 부, 그리고 또한 무름.", facts: () => [['values', "피난처, 부, 예절"], ['who', "Linton 가문"]] },
  cathy: { text: `Catherine은 Heights를 떠나 Grange에서 ${M.GRANGE_WEEKS}주를 지낸 뒤 다른 소녀가 되어 돌아옵니다. 배경의 변화가 그녀를 바꿉니다.`, facts: s => { const u = M.U(s, 'contrast'); return [['now', u < 0.4 ? "“a wild, hatless little savage”" : u < 0.6 ? "Grange에서" : "“a very dignified person”"]]; } },
  place: { text: "도시에서 신부가 죽은 방까지, 모든 규모의 장소.", facts: () => M.PLACES.map((p, i) => [['city', 'street', 'house', 'room'][i], p]) },
  time: { text: "모든 규모의 시간: 시대, 계절, 시각.", facts: () => [['period', M.TIMES[0]], ['season', M.TIMES[1]], ['hour', M.TIMES[2]]] },
  rise: { text: "집과 골목 사이의 언덕: 땅 위에 그어진 계급의 선.", facts: () => [['top', "Sheridan 가의 정원"], ['between', "“A broad road”"], ['bottom', "골목"]] },
  sheridans: { text: "파티를 위한 천막이 있는 Sheridan 가의 집: Laura가 자란 세계.", facts: () => [["그들의 연기", "“great silvery plumes”"]] },
  lane: { text: `골목: “in a lane to themselves”에 있는 오두막 ${M.COTTAGES}채, 가족의 눈으로 먼저 보임(“the greatest possible eyesore”).`, facts: () => [["그들의 연기", "“little rags and shreds”"], ["누가 사는가", "세탁부, 굴뚝 청소부, 구두 수선공"]] },
  smoke: { text: "연기조차 계급으로 나뉩니다. 과장은 가족의 것이고, Mansfield는 독자가 그것을 듣게 합니다.", facts: () => [['house', 'plumes'], ['cottages', "rags and shreds"]] },
  laura: { text: "꼭대기 정원에 있는, 또는 전환에 관한 쪽에서 죽은 남자의 가족에게 줄 바구니를 들고 해 질 녘 걸어 내려가는 Laura.", facts: () => [["최고점에서", "그녀 안의 파티"], ["골목에서", "“How her frock shone!”"]] },
  usherleaf: { text: "“Usher”의 도입부, 인쇄된 그대로 행 단위로. 빨간색: 장면을 만드는 구절. 파란색: 서술자의 감정에 이름을 붙이는 구절.", facts: () => [['marked', `${M.USHER_PHRASES.length} + 1`]] },
  domain: { text: "단어가 만드는 장면: 하늘, 구름, 땅, 빛, 집, 각각 구절 하나씩으로 어두워짐.", facts: s => { const k = Math.min(Math.floor(M.usherU(M.U(s, 'usher')).go), M.USHER_MARKS); return [["작업 중", k ? `“${M.USHER_PHRASES[k - 1].words}”` : "아직 없음"]]; } },
  narrator: { text: "말을 탄 서술자. 장면의 분위기가 그의 것이 됩니다. “a sense of insufferable gloom pervaded my spirit.”", facts: () => [['mood', 'gloom']] },
  words: { text: "표시된 구절 하나하나를 쪽에서 그것이 어둡게 하는 장면으로 옮김.", facts: () => M.USHER_PHRASES.map(p => [p.to, `“${p.words}”`]) },
  heath: { text: "Egdon Heath, “the darkest vegetation”: 하늘보다 먼저 어두워짐.", facts: s => [["지금의 빛", `${Math.round(100 * M.heathB(M.heathT(M.U(s, 'heath'))))}%`]] },
  heavens: { text: "“the hollow stretch of whitish cloud shutting out the sky was as a tent which had the whole heath for its floor”.", facts: s => [["지금의 빛", `${Math.round(100 * M.skyB(M.heathT(M.U(s, 'heath'))))}%`]] },
  light: { text: `황야의 빛(빨간색)과 하늘의 빛(파란색), 같은 하강이 ${M.HEATH.lead}분 차이로 일어남: Hardy의 “added half an hour to evening”을 그린 그림이며 측정이 아님.`, facts: () => [["황야가 앞서는 시간", `${M.HEATH.lead} minutes`]] },
  nursery: { text: "John이 고른 집 꼭대기의 방: “It was nursery first and then playground and gymnasium”.", facts: () => [["선출 주체", "그녀의 남편, 의사"]] },
  things: { text: "방 안에 있는 것, 그리고 서술자가 말하지 않는 것을 각각이 독자에게 말해 주는 방식.", facts: () => M.ROOM.map(r => [r.what, r.says]) },
  her: { text: "서술자: 그녀는 방을 명랑하게 설명하지만, 방은 다른 이야기를 합니다.", facts: () => [["그녀가 말하는 것", "“a big, airy room”"], ["독자가 보는 것", "가두기 위한 방"]] },
  woods: { text: "농장 주변의 숲, Sylvia가 가장 살아 있다고 느끼는 곳.", facts: () => [['before', "“a crowded manufacturing town”"]] },
  pine: { text: "큰 소나무, “the last of its generation”, “for sea and shore miles and miles away”의 이정표.", facts: () => [["등반", "“like a great main-mast to the voyaging earth”"]] },
  oak: { text: "소나무 옆의 흰 참나무: 그 위쪽 가지가 그녀의 다리가 됩니다.", facts: () => [['first', "참나무를 오름"], ['then', "“the daring step across”"]] },
  world: { text: "등반이 그녀에게 준 것: 새벽의 바다, 매 두 마리, 서쪽의 숲과 하얀 마을들.", facts: () => [["그녀의 보상", "“a vast and awesome world”"]] },
  sylvia: { text: "아홉 살의 Sylvia. 그녀의 등반은 대담함과 숲과의 유대를 보여 주며, 나무가 그녀에게 응답하는 듯합니다.", facts: s => [['climbed', `${Math.round(100 * M.treeU(M.U(s, 'tree')).climb)}%`]] },
  london: { text: "하나의 런던, 두 편의 시: 화자가 본 것은 그들이 어디에, 언제 서 있는가에 달려 있습니다.", facts: s => [['now', cityNow(s)]] },
  wordsworth: { text: `새벽의 Westminster Bridge 위에 선 Wordsworth의 화자(${M.POEM_YEARS.wordsworth}): 도시 위, 사람들이 깨기 전. 그의 태도: 경건한 경외.`, facts: () => [['sees', "“silent, bare”"], ['feels', "“a calm so deep”"]] },
  blake: { text: `한밤 거리에 선 Blake의 화자(${M.POEM_YEARS.blake}): 사람들 사이, 모든 얼굴에 표시가 있음. 그의 태도: 고통과 분노.`, facts: () => [['sees', "“Marks of weakness, marks of woe”"], ['hears', "“mind-forged manacles”"]] },
  map: { text: "런던과 강어귀: 강, 습지, 고지, 선박, 안개가 닿는 모든 곳.", facts: () => [["안개", 'everywhere']] },
  chancery: { text: "Lincoln’s Inn Hall의 High Court of Chancery, “at the very heart of the fog”: 안개가 법원을 상징하게 됩니다.", facts: () => [["의 상징", "혼란, 지연, 모호함"], ["소송", "Jarndyce and Jarndyce"]] },
  fogs: { text: "“Fog everywhere”: Temple Bar와 법원 근처에서 가장 짙음.", facts: s => [['now', M.fogU(M.U(s, 'fog')).sym > 0.5 ? "상징" : 'weather']] },
  snowfield: { text: "땅과 공중의 눈: “easy wind and downy flake”.", facts: () => [["저녁", "“The darkest evening of the year”"]] },
  dark: { text: "숲, “lovely, dark and deep”: 휴식과 미지로 향하는 오래된 끌림.", facts: () => [['association', "신비, 휴식, 죽음"]] },
  road: { text: "계속 가는 길: “miles to go before I sleep”.", facts: () => [['association', "의무, 삶의 여정"]] },
  rider: { text: "숲과 얼어붙은 호수 사이에 멈춰 선 화자와 그의 작은 말.", facts: s => [['now', M.woodsU(M.U(s, 'woods')).leave > 0.05 ? "계속 감" : 'stopping']] },
  set: { text: "도입부 지시문이 묘사한 무대: 음침한 농가 부엌, 난로, 뒤쪽의 바깥문.", facts: () => [['whose', "John과 Minnie Wright의 집"]] },
  disorder: { text: "“signs of incompleted work”: 여자들은 그것을 증거로 읽고, 남자들은 하찮은 것이라고 부릅니다.", facts: () => [["싱크대 아래", "씻지 않은 냄비"], ["탁자 위", "상자 밖에 놓인 빵 한 덩이, 행주"]] },
  men: { text: "Sheriff, County Attorney, Hale: 그들은 “at once to the stove” 가서 동기를 찾아 집을 뒤집니다.", facts: () => [['find', 'nothing']] },
  women: { text: "Mrs Peters와 Mrs Hale: 그들은 “stand close together near the door”하고, 모든 것을 찾아냅니다.", facts: () => [["Mrs Hale", "“it’s a lonesome place and always was”"]] },
  fromeleaf: { text: "Ethan Frome의 지문, 인쇄된 그대로 행 단위로. 빨간 세 행에 세부 사항이 있습니다.", facts: () => M.FROME_MARKS.map((m, i) => [`${i + 1}`, `“${m.words}”`]) },
  details: { text: 'Step 1: the details, quoted exactly.', facts: () => [['count', `${M.CLAIM_MARKS}`]] },
  function: { text: 'Step 2: what the details do together: the narrator cannot describe the man without describing the land.', facts: () => [['function', "내면의 삶으로서의 풍경"]] },
  claim: { text: 'Step 3: the claim, a defensible interpretation: Ethan’s silence is the winter’s, not unkindness.', facts: () => [["채점", "논지 1, 근거와 해설 4, 정교함 1"]] },
};
