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
    kicker: "Chương 2", title: "Bối cảnh", sub: "thời gian, nơi chốn và những giá trị chúng mang theo",
    body: `
      <p class="lede">Setting is the when and the where of a story: the year, the season, the hour, the country, the house, the room. It is also the world the characters have to live inside: its rules, its weather, its moods, and the values people attach to it.</p>
      <p>The figure shows why that matters. Emily Brontë’s <i>Wuthering Heights</i> (1847) is built on two houses four miles apart across the moor. The Heights stands on a hilltop in the wind; Thrushcross Grange is a lit drawing-room, “carpeted with crimson”. Catherine runs from one to the other as “a wild, hatless little savage”; after ${M.GRANGE_WEEKS} weeks at the Grange she comes home “a very dignified person”, and her brother tells her, “you look like a lady now.” Each house stands for a way of living, and moving between them changes her.</p>
      <p>This chapter covers setting in order: time and place; the social, cultural and historical situation; mood and atmosphere; the environment as evidence about a character; a change of setting as a sign of a shift; contrasted settings and a conflict of values; how characters act in and describe their surroundings; then settings that become symbols, setting in poetry and in drama, and how to turn all of it into a claim.</p>
      <p>The skills are three: identify and describe specific textual details that convey or reveal a setting; explain the function of setting in a narrative; describe the relationship between a character and a setting.</p>
      <p>On the exam, setting questions are only ${rng(W.setting)} of the ${M.EXAM.mcq} multiple-choice questions (narration is ${rng(W.narration)}, character ${rng(W.character)}). But setting is some of the best evidence you have in the essays. A room, a season or a landscape is often how a passage shows what a character feels, and an essay that explains how a place works will usually say more than one that only lists what is in it.</p>`,
    cam: { target: [ST.contrast, 1.8, 0], az: -4, el: 18, dist: 68 }, lit: 'cathy', look: {}, scene: 'contrast',
    fig: "Hai ngôi nhà, hai cách sống",
  },
  {
    kicker: "2.A", title: "Thời gian và nơi chốn", sub: "thời đại, mùa, giờ; thành phố, con phố, căn phòng",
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
    fig: "Ở đâu và khi nào, phóng to dần",
  },
  {
    kicker: "2.A", title: "Hoàn cảnh xã hội, văn hóa và lịch sử", sub: "ai sống ở đâu, và họ nghĩ gì về nhau",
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
    fig: "Lên dốc, xuống hẻm",
  },
  {
    kicker: "2.B", title: "Tâm trạng và bầu không khí", sub: "cách dùng từ tạo nên một cảm giác, cụm từ này nối cụm từ khác",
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
    fig: "Những từ làm tối một khung cảnh",
  },
  {
    kicker: "2.B", title: "Ánh sáng, thời tiết và giờ giấc", sub: "một bối cảnh biết hành động",
    body: `
<p class="lede">Ánh sáng, thời tiết và giờ trong ngày là những bộ phận chuyển động của một bối cảnh. Một số nhà văn đi xa hơn và khiến chính nơi chốn hành động.</p>
${''}${prose([
        "A Saturday afternoon in November was approaching the time of twilight, and the vast tract of unenclosed wild known as Egdon Heath embrowned itself moment by moment. Overhead the hollow stretch of whitish cloud shutting out the sky was as a tent which had the whole heath for its floor.",
        "The heaven being spread with this pallid screen and the earth with the darkest vegetation, their meeting-line at the horizon was clearly marked. In such contrast the heath wore the appearance of an instalment of night which had taken up its place before its astronomical hour was come: darkness had to a great extent arrived hereon, while day stood distinct in the sky. Looking upwards, a furze-cutter would have been inclined to continue work; looking down, he would have decided to finish his faggot and go home. The distant rims of the world and of the firmament seemed to be a division in time no less than a division in matter. The face of the heath by its mere complexion added half an hour to evening; it could in like manner retard the dawn, sadden noon, anticipate the frowning of storms scarcely generated, and intensify the opacity of a moonless midnight to a cause of shaking and dread."],
        "Thomas Hardy, <i>The Return of the Native</i> (1878), Book First, Chapter I")}
<p>Đồng hoang là chủ ngữ của các động từ. Nó “embrowned itself”; nó “added half an hour to evening”; nó có thể “retard the dawn, sadden noon”. Hardy biến một phong cảnh thành thứ gần như một nhân vật, có quyền năng đối với thời gian và cảm xúc. Đồ thị trong hình vẽ “half an hour” của ông: ánh sáng trên đồng hoang giảm theo cùng đường cong với ánh sáng trên trời, sớm hơn ${M.HEATH.lead} phút. (Đó là một bức tranh về câu của Hardy, không phải một phép đo.)</p>
<p>Chương đầu hoàn toàn không có nhân vật, chỉ có đồng hoang và một người cắt kim tước tưởng tượng. Vì vậy khi con người của tiểu thuyết xuất hiện, người đọc đã biết thế lực mà họ sẽ sống dưới nó: cổ xưa, tối tăm, vô cảm, và mạnh hơn họ.</p>
<p>Hãy tìm bối cảnh như một tác nhân trong các đoạn thi: nhân hóa (đồng hoang “wore the appearance”, bầu trời “stood distinct”), động từ hành động gán cho thời tiết hay căn phòng, và những tương phản ánh sáng. Một câu hỏi có thể hỏi một sự tương phản “emphasizes” điều gì (ở đây: mối thân thuộc của đồng hoang với bóng đêm).</p>
${essay("Hardy gives Egdon Heath the verbs a character would have, so that before any person appears the heath has already “added half an hour to evening” and claimed the story for the dark.")}`,
    cam: { target: [ST.heath - 0.7, 2.8, 0], az: -4, el: 12, dist: 46 }, lit: 'light', look: {}, scene: 'heath',
    fig: "Đồng hoang tối trước",
  },
  {
    kicker: "2.C", title: "Môi trường như bằng chứng về một nhân vật", sub: "một căn phòng nói gì về người ở trong đó",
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
    fig: "Một căn phòng như bằng chứng",
  },
  {
    kicker: "2.B", title: "Thay đổi bối cảnh báo hiệu một chuyển biến", sub: "xuống đồi, ra khỏi ánh sáng",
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
    fig: "Xuống đồi lúc chạng vạng",
  },
  {
    kicker: "2.B", title: "Các bối cảnh tương phản, các giá trị xung đột", sub: "the Heights và the Grange",
    body: `
      <p class="lede">Settings may be contrasted to establish a conflict of values or ideas associated with those settings.</p>
      ${''}${prose([
        "Wuthering Heights is the name of Mr. Heathcliff’s dwelling. “Wuthering” being a significant provincial adjective, descriptive of the atmospheric tumult to which its station is exposed in stormy weather. Pure, bracing ventilation they must have up there at all times, indeed: one may guess the power of the north wind, blowing over the edge, by the excessive slant of a few stunted firs at the end of the house; and by a range of gaunt thorns all stretching their limbs one way, as if craving alms of the sun."],
        "Emily Brontë, <i>Wuthering Heights</i> (1847), Chương I: Lockwood tả Heights")}
      ${prose([
        "… we saw—ah! it was beautiful—a splendid place carpeted with crimson, and crimson-covered chairs and tables, and a pure white ceiling bordered by gold, a shower of glass-drops hanging in silver chains from the centre, and shimmering with little soft tapers."],
        "Chương VI: Heathcliff tả cảnh nhìn vào qua cửa sổ Grange")}
      <p>The Heights is exposed: wind, stunted firs, thorns “craving alms of the sun”. The Grange is enclosed and rich: crimson, white, gold, glass, candles. The novel attaches a set of values to each, and the figure writes them underneath: storm, height and wildness; shelter, wealth and manners.</p>
      <p>Catherine’s choice is a choice between the houses. In Chapter IX she says, “My love for Linton is like the foliage in the woods: time will change it, I’m well aware, as winter changes the trees. My love for Heathcliff resembles the eternal rocks beneath: a source of little visible delight, but necessary.” Even her images are settings.</p>
      <p>Be careful with contrasts on the exam. The novel does not simply prefer one house. Through the window Heathcliff sees the Linton children quarrelling over a dog, and despises them; the Grange is beautiful and also soft. A good answer says what the contrast <i>sets in tension</i>, not which side wins. Trap answers choose a side, or describe the two places without naming the values.</p>
      ${essay("Brontë makes the two houses carry the novel’s argument: the wind-bent Heights and the candle-lit Grange are not just places Catherine lives but two ways of being that she cannot hold together.")}`,
    cam: { target: [ST.contrast, 2.0, 0], az: 10, el: 12, dist: 64 }, lit: 'heights', look: {}, scene: 'contrast',
    fig: "Bão tố đối lại nơi trú ẩn",
  },
  {
    kicker: "2.C", title: "Cách nhân vật tương tác với môi trường xung quanh", sub: "điều một nhân vật làm ở một nơi",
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
    fig: "Cuộc leo",
  },
  {
    kicker: "2.C", title: "Mô tả một nơi bộc lộ một thái độ", sub: "một thành phố, hai người nói; bối cảnh trong thơ",
    body: `
      <p class="lede">The way characters behave in or describe their surroundings reveals an attitude about those surroundings, and shapes how readers interpret them. In a poem, the setting is where the speaker stands, and when.</p>
      ${''}${poem([
        "Earth has not any thing to shew more fair:", "Dull would he be of soul who could pass by", "A sight so touching in its majesty:", "This City now doth like a garment wear", "The beauty of the morning; silent, bare,", "Ships, towers, domes, theatres, and temples lie", "Open unto the fields, and to the sky;", "All bright and glittering in the smokeless air.", "Never did sun more beautifully steep", "In his first splendor valley, rock, or hill;", "Ne’er saw I, never felt, a calm so deep!", "The river glideth at his own sweet will:", "Dear God! the very houses seem asleep;", "And all that mighty heart is lying still!"],
        "William Wordsworth, “Composed upon Westminster Bridge”, <i>Poems, in Two Volumes</i> (1807)")}
      ${''}${poem([
        "I wander through each chartered street,", "Near where the chartered Thames does flow,", "A mark in every face I meet,", "Marks of weakness, marks of woe.", '', "In every cry of every man,", "In every infant’s cry of fear,", "In every voice, in every ban,", "The mind-forged manacles I hear:"],
        "William Blake, “London”, <i>Songs of Experience</i> (1794), dòng 1–8")}
      <p>Same city, opposite attitudes. Wordsworth’s speaker stands on a bridge, above and outside the city, at dawn, before anyone is up: London is “silent, bare”, “the very houses seem asleep”, and its beauty makes him exclaim “Dear God!” Blake’s speaker walks “through” the streets at midnight among the people, and everything he meets is marked: the streets and even the river are “chartered” (owned, mapped, licensed), and every voice carries “mind-forged manacles”.</p>
      <p>The speakers’ places produce their views. From the bridge at dawn the city is a view; in the streets it is people. The figure swaps them: Wordsworth’s blue cone of sight over an empty city, then Blake’s red one over a crowd whose faces carry marks.</p>
      <p>Exam stems: “The speaker’s attitude toward the city is best described as” (Wordsworth: reverent awe; Blake: anguished indignation). Traps: answers that confuse the city with the attitude, or that miss the bitterness in a repeated official word like “chartered”.</p>
      ${essay("Where Wordsworth sees London only after its people have vanished, as a sleeping “mighty heart,” Blake will not look at the city without its people, and finds in every face the marks its owners have left.")}`,
    cam: { target: [ST.city, 2.4, 0], az: -6, el: 16, dist: 54 }, lit: 'wordsworth', look: {}, scene: 'city',
    fig: "Bình minh trên cầu, nửa đêm trên phố",
  },
  {
    kicker: "2.B", title: "Khi một bối cảnh trở thành biểu tượng", sub: "sương mù khắp nơi, và ở trung tâm của nó, tòa án",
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
    fig: "Ở trung tâm của sương mù",
  },
  {
    kicker: "2.B", title: "Những bối cảnh mang ý nghĩa cũ", sub: "rừng, mùa đông, đường, vườn, bão",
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
    fig: "Giữa khu rừng và con đường",
  },
  {
    kicker: "2.A", title: "Bối cảnh trong kịch: chỉ dẫn sân khấu", sub: "Trifles và căn bếp không ai nhìn",
    body: `
<p class="lede">Trong một vở kịch, bối cảnh được viết vào chỉ dẫn sân khấu và vào lời nhân vật nói về nơi chốn. Hãy đọc chỉ dẫn kỹ như đối thoại: đó là lời mô tả của chính nhà viết kịch.</p>
${''}${prose([
        "SCENE: <i>The kitchen … the now abandoned farmhouse of</i> JOHN WRIGHT, <i>a gloomy kitchen, and left without having been put in order—unwashed pans under the sink, a loaf of bread outside the bread-box, a dish-towel on the table—other signs of incompleted work. At the rear the outer door opens and the</i> SHERIFF <i>comes in followed by the</i> COUNTY ATTORNEY <i>and</i> HALE. … <i>all are much bundled up and go at once to the stove. They are followed by the two women … The women have come in slowly, and stand close together near the door.</i>"],
        "Susan Glaspell, <i>Trifles</i> (first performed 1916)")}
<p>John Wright bị phát hiện chết vì bị bóp cổ trên giường; vợ ông, Minnie, bị giam vì tội giết người. Những người đàn ông lục soát ngôi nhà tìm động cơ và không thấy gì. Những người phụ nữ, đợi trong bếp, tìm thấy tất cả. Bối cảnh chính là vụ án. Những “signs of incompleted work” của căn bếp là những việc làm dở, và các bà đọc chúng như bằng chứng. Đàn ông gạt chúng đi như “trifles” trong nhan đề.</p>
<p>Ngay cả cách bố trí diễn viên cũng là bối cảnh: đàn ông đi thẳng đến cái bếp, còn phụ nữ ở lại gần cửa, sát nhau, bất an trong một căn phòng không phải của họ. Sau đó Mrs Hale giải thích nơi này trong một câu thoại:</p>
${prose(["I’ve never liked this place. Maybe because it’s down in a hollow and you don’t see the road. I dunno what it is, but it’s a lonesome place and always was."], "<i>Trifles</i>")}
<p>Lời nhận xét đó cho cả lịch sử: một trang trại cắt khỏi con đường, một người vợ cô đơn, và một người hàng xóm tránh xa. Trong kỳ thi, kịch nằm trong phần tiểu thuyết dài và kịch của phần trắc nghiệm, và một câu hỏi có thể hỏi một chỉ dẫn sân khấu “emphasizes” hay “suggests” điều gì. Cái bẫy: coi chỉ dẫn sân khấu chỉ là đồ trang trí.</p>
${essay("Glaspell’s opening direction lists the unwashed pans and the loaf outside its box as “signs of incompleted work,” and the play shows that only the women in the doorway know how to read them.")}`,
    cam: { target: [ST.stage, 2.0, 0], az: -6, el: 14, dist: 42 }, lit: 'disorder', look: {}, scene: 'stage',
    fig: "Một căn bếp như bằng chứng",
  },
  {
    kicker: "2.C", title: "Biến bối cảnh thành luận cứ", sub: "chi tiết, chức năng, cách diễn giải",
    body: `
      <p class="lede">An essay about setting moves in three steps: a detail, what it does, and what that shows about the character or the meaning. The claim is the third step.</p>
      ${''}${prose(["He never turned his face to mine, or answered, except in monosyllables, the questions I put, or such slight pleasantries as I ventured. He seemed a part of the mute melancholy landscape, an incarnation of its frozen woe, with all that was warm and sentient in him fast bound below the surface; but there was nothing unfriendly in his silence. I simply felt that he lived in a depth of moral isolation too remote for casual access, and I had the sense that his loneliness was not merely the result of his personal plight, tragic as I guessed that to be, but had in it, as Harmon Gow had hinted, the profound accumulated cold of many Starkfield winters."],
        "Edith Wharton, <i>Ethan Frome</i> (1911), Lời mở đầu: người kể chuyện cùng Ethan đi trong tuyết")}
      <p>The figure gathers three details from the leaf: “a part of the mute melancholy landscape”, “fast bound below the surface”, “the profound accumulated cold of many Starkfield winters”. Their function: the narrator cannot describe the man without describing the land, so the landscape becomes Ethan’s inner life. The claim follows: Ethan’s silence is not unkindness (“there was nothing unfriendly in his silence”) but the winter itself, years of it, pressed into a person.</p>
      <ul>
        <li><b>Summary, not a claim:</b> “The story is set in a cold, snowy New England town.”</li>
        <li><b>A claim:</b> “Wharton fuses Ethan with the frozen landscape, so that his silence reads as the ‘accumulated cold of many Starkfield winters’ rather than as coldness of heart.”</li>
      </ul>
      <p>The essays are scored out of ${M.EXAM.points}: a thesis (1 point), evidence and commentary (up to 4), and sophistication (1). Commentary is where setting essays win or lose: don’t list what is in the room; explain how each detail works and connect it to the claim. Sophistication can come from a tension, such as a setting that both shapes the character and mirrors him, or from noticing who is describing it (here, an outsider who “guessed” at Ethan’s tragedy).</p>
      ${essay("In the Prologue, Wharton’s narrator cannot see Ethan Frome apart from the land: “a part of the mute melancholy landscape,” with everything warm in him “fast bound below the surface.” The winter is not around Ethan; it is in him.")}`,
    cam: { target: [ST.claim - 1.4, 2.2, 0], az: -4, el: 10, dist: 60 }, lit: 'claim', look: {}, scene: 'claim',
    fig: "Chi tiết, chức năng, luận cứ",
  },
];

const cityNow = s => M.U(s, 'city') < 0.5 ? "Wordsworth, bình minh" : "Blake, nửa đêm";
export const PLATES = {
  moor: { text: "Đồng hoang giữa hai ngôi nhà: Catherine và Heathcliff chạy qua nó chân trần khi còn nhỏ.", facts: () => [['between', "the Heights và the Grange"]] },
  heights: { text: "Wuthering Heights, như Lockwood thấy lần đầu: một ngôi nhà xây cho thời tiết, những cây linh sam bị gió bắc uốn cong, cửa sổ hẹp và các góc “defended with large jutting stones”.", facts: () => [['values', "bão tố, độ cao, sự hoang dã"], ['who', "Heathcliff, nhà Earnshaw"]] },
  wind: { text: "“the power of the north wind, blowing over the edge”: thời tiết đặt tên cho ngôi nhà (“wuthering”).", facts: () => [["được thể hiện bởi", "độ nghiêng của những cây linh sam, bụi gai"]] },
  grange: { text: "Thrushcross Grange qua cửa sổ: đỏ thắm, trắng, vàng, những giọt thủy tinh và nến mềm. Nơi trú ẩn và sự giàu có, và cả sự yếu mềm.", facts: () => [['values', "nơi trú ẩn, sự giàu có, cách cư xử"], ['who', "nhà Linton"]] },
  cathy: { text: `Catherine rời Heights và, sau ${M.GRANGE_WEEKS} tuần ở Grange, trở về như một cô gái khác. Thay đổi bối cảnh thay đổi cô.`, facts: s => { const u = M.U(s, 'contrast'); return [['now', u < 0.4 ? "“a wild, hatless little savage”" : u < 0.6 ? "ở Grange" : "“a very dignified person”"]]; } },
  place: { text: "Nơi chốn ở mọi quy mô, từ thành phố đến căn phòng nơi vị linh mục qua đời.", facts: () => M.PLACES.map((p, i) => [['city', 'street', 'house', 'room'][i], p]) },
  time: { text: "Thời gian ở mọi quy mô: thời kỳ, mùa, giờ.", facts: () => [['period', M.TIMES[0]], ['season', M.TIMES[1]], ['hour', M.TIMES[2]]] },
  rise: { text: "Dốc giữa ngôi nhà và con hẻm: ranh giới giai cấp vẽ lên mặt đất.", facts: () => [['top', "khu vườn nhà Sheridan"], ['between', "“A broad road”"], ['bottom', "con hẻm"]] },
  sheridans: { text: "Ngôi nhà nhà Sheridan, với chiếc lều cho bữa tiệc: thế giới nơi Laura lớn lên.", facts: () => [["khói của họ", "“great silvery plumes”"]] },
  lane: { text: `Con hẻm: ${M.COTTAGES} căn nhà tranh “in a lane to themselves”, được thấy đầu tiên qua mắt gia đình (“the greatest possible eyesore”).`, facts: () => [["khói của họ", "“little rags and shreds”"], ["ai sống ở đó", "thợ giặt, thợ quét ống khói, một thợ đóng giày"]] },
  smoke: { text: "Ngay cả khói cũng được xếp theo giai cấp. Sự phóng đại là của gia đình, và Mansfield để người đọc nghe thấy.", facts: () => [['house', 'plumes'], ['cottages', "rags and shreds"]] },
  laura: { text: "Laura, ở trên đỉnh trong vườn, hoặc ở trang về sự chuyển dịch, đi xuống lúc chạng vạng với giỏ đồ cho gia đình người đã chết.", facts: () => [["ở điểm cao nhất", "bữa tiệc trong lòng cô"], ["trong hẻm", "“How her frock shone!”"]] },
  usherleaf: { text: "Phần mở đầu của “Usher”, từng dòng như đã in. Đỏ: các cụm từ dựng nên cảnh. Xanh: cụm từ gọi tên cảm xúc của người kể chuyện.", facts: () => [['marked', `${M.USHER_PHRASES.length} + 1`]] },
  domain: { text: "Cảnh mà các từ dựng nên: bầu trời, mây, mặt đất, ánh sáng và ngôi nhà, mỗi thứ được một cụm từ làm tối đi.", facts: s => { const k = Math.min(Math.floor(M.usherU(M.U(s, 'usher')).go), M.USHER_MARKS); return [["đang làm việc", k ? `“${M.USHER_PHRASES[k - 1].words}”` : "chưa có"]]; } },
  narrator: { text: "Người kể chuyện trên lưng ngựa. Tâm trạng của cảnh trở thành tâm trạng của anh: “a sense of insufferable gloom pervaded my spirit.”", facts: () => [['mood', 'gloom']] },
  words: { text: "Mỗi cụm từ được đánh dấu được đưa từ trang sách vào cảnh mà nó làm tối.", facts: () => M.USHER_PHRASES.map(p => [p.to, `“${p.words}”`]) },
  heath: { text: "Egdon Heath, “the darkest vegetation”: nó tối trước bầu trời.", facts: s => [["ánh sáng bây giờ", `${Math.round(100 * M.heathB(M.heathT(M.U(s, 'heath'))))}%`]] },
  heavens: { text: "“the hollow stretch of whitish cloud shutting out the sky was as a tent which had the whole heath for its floor”.", facts: s => [["ánh sáng bây giờ", `${Math.round(100 * M.skyB(M.heathT(M.U(s, 'heath'))))}%`]] },
  light: { text: `Ánh sáng trên đồng hoang (đỏ) và trên trời (xanh), cùng một đường giảm cách nhau ${M.HEATH.lead} phút: một bức tranh về “added half an hour to evening” của Hardy, không phải một phép đo.`, facts: () => [["đồng hoang đi trước", `${M.HEATH.lead} minutes`]] },
  nursery: { text: "Căn phòng ở đỉnh nhà mà John chọn: “It was nursery first and then playground and gymnasium”.", facts: () => [["được chọn bởi", "chồng cô, một bác sĩ"]] },
  things: { text: "Những gì có trong phòng, và mỗi thứ nói với người đọc điều mà người kể chuyện không nói.", facts: () => M.ROOM.map(r => [r.what, r.says]) },
  her: { text: "Người kể chuyện: cô giải thích căn phòng một cách vui vẻ; căn phòng kể một câu chuyện khác.", facts: () => [["cô nói", "“a big, airy room”"], ["bạn đọc thấy", "một căn phòng để giam giữ"]] },
  woods: { text: "Khu rừng quanh trang trại, nơi Sylvia thấy mình sống động nhất.", facts: () => [['before', "“a crowded manufacturing town”"]] },
  pine: { text: "Cây thông lớn, “the last of its generation”, một cột mốc “for sea and shore miles and miles away”.", facts: () => [["cuộc leo", "“like a great main-mast to the voyaging earth”"]] },
  oak: { text: "Cây sồi trắng cạnh cây thông: cành trên của nó là cây cầu của cô.", facts: () => [['first', "lên cây sồi"], ['then', "“the daring step across”"]] },
  world: { text: "Điều cuộc leo cho cô: biển lúc bình minh, hai con diều hâu, những khu rừng và những ngôi làng trắng về phía tây.", facts: () => [["phần thưởng của cô", "“a vast and awesome world”"]] },
  sylvia: { text: "Sylvia, chín tuổi. Cuộc leo cho thấy sự táo bạo và mối gắn bó với rừng của cô, và cái cây như đáp lại cô.", facts: s => [['climbed', `${Math.round(100 * M.treeU(M.U(s, 'tree')).climb)}%`]] },
  london: { text: "Một London, hai bài thơ: điều những người nói thấy tùy thuộc họ đứng ở đâu và khi nào.", facts: s => [['now', cityNow(s)]] },
  wordsworth: { text: `Người nói của Wordsworth trên cầu Westminster lúc bình minh (${M.POEM_YEARS.wordsworth}): ở trên thành phố, trước khi dân thức dậy. Thái độ của ông: kính sợ trang nghiêm.`, facts: () => [['sees', "“silent, bare”"], ['feels', "“a calm so deep”"]] },
  blake: { text: `Người nói của Blake trên phố lúc nửa đêm (${M.POEM_YEARS.blake}): giữa mọi người, mỗi gương mặt đều bị đánh dấu. Thái độ của ông: đau đớn và phẫn nộ.`, facts: () => [['sees', "“Marks of weakness, marks of woe”"], ['hears', "“mind-forged manacles”"]] },
  map: { text: "London và cửa sông: dòng sông, đầm lầy, các đồi cao, tàu bè, mọi nơi sương mù chạm tới.", facts: () => [["sương mù", 'everywhere']] },
  chancery: { text: "Đại Pháp viện ở Lincoln’s Inn Hall, “at the very heart of the fog”: sương mù dần tượng trưng cho tòa án.", facts: () => [["biểu tượng của", "sự rối ren, trì hoãn, mờ mịt"], ["vụ kiện", "Jarndyce and Jarndyce"]] },
  fogs: { text: "“Fog everywhere”: dày nhất gần Temple Bar và tòa án.", facts: s => [['now', M.fogU(M.U(s, 'fog')).sym > 0.5 ? "một biểu tượng" : 'weather']] },
  snowfield: { text: "Tuyết trên mặt đất và trong không khí: “easy wind and downy flake”.", facts: () => [["buổi tối", "“The darkest evening of the year”"]] },
  dark: { text: "Khu rừng, “lovely, dark and deep”: sức hút cũ về sự nghỉ ngơi và cái chưa biết.", facts: () => [['association', "bí ẩn, nghỉ ngơi, cái chết"]] },
  road: { text: "Con đường phía trước: “miles to go before I sleep”.", facts: () => [['association', "bổn phận, hành trình đời người"]] },
  rider: { text: "Người nói và con ngựa nhỏ của ông, dừng giữa khu rừng và mặt hồ đóng băng.", facts: s => [['now', M.woodsU(M.U(s, 'woods')).leave > 0.05 ? "đi tiếp" : 'stopping']] },
  set: { text: "Sân khấu như chỉ dẫn mở đầu mô tả: một căn bếp trang trại u ám, một cái bếp lò, một cửa ngoài ở phía sau.", facts: () => [['whose', "của John và Minnie Wright"]] },
  disorder: { text: "Những “signs of incompleted work”: các bà đọc chúng như bằng chứng; đàn ông gọi chúng là chuyện vặt (trifles).", facts: () => [["dưới bồn rửa", "những cái chảo chưa rửa"], ["trên bàn", "một ổ bánh mì bên ngoài hộp; một cái khăn lau chén"]] },
  men: { text: "Cảnh sát trưởng, Biện lý quận và Hale: họ đi “at once to the stove” và lục soát ngôi nhà tìm động cơ.", facts: () => [['find', 'nothing']] },
  women: { text: "Mrs Peters và Mrs Hale: họ “stand close together near the door”, và họ tìm thấy tất cả.", facts: () => [["Mrs Hale", "“it’s a lonesome place and always was”"]] },
  fromeleaf: { text: "Đoạn trích từ Ethan Frome, từng dòng như đã in; ba dòng đỏ chứa các chi tiết.", facts: () => M.FROME_MARKS.map((m, i) => [`${i + 1}`, `“${m.words}”`]) },
  details: { text: 'Step 1: the details, quoted exactly.', facts: () => [['count', `${M.CLAIM_MARKS}`]] },
  function: { text: 'Step 2: what the details do together: the narrator cannot describe the man without describing the land.', facts: () => [['function', "phong cảnh như đời sống nội tâm"]] },
  claim: { text: 'Step 3: the claim, a defensible interpretation: Ethan’s silence is the winter’s, not unkindness.', facts: () => [["được chấm theo", "luận điểm 1, dẫn chứng và bình luận 4, sự tinh tế 1"]] },
};
