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
    kicker: "अध्याय 2", title: "परिवेश", sub: "परिवेश, समय, जगह और उनके मूल्य",
    body: `
      <p class="lede">Setting is the when and the where of a story: the year, the season, the hour, the country, the house, the room. It is also the world the characters have to live inside: its rules, its weather, its moods, and the values people attach to it.</p>
      <p>The figure shows why that matters. Emily Brontë’s <i>Wuthering Heights</i> (1847) is built on two houses four miles apart across the moor. The Heights stands on a hilltop in the wind; Thrushcross Grange is a lit drawing-room, “carpeted with crimson”. Catherine runs from one to the other as “a wild, hatless little savage”; after ${M.GRANGE_WEEKS} weeks at the Grange she comes home “a very dignified person”, and her brother tells her, “you look like a lady now.” Each house stands for a way of living, and moving between them changes her.</p>
      <p>This chapter covers setting in order: time and place; the social, cultural and historical situation; mood and atmosphere; the environment as evidence about a character; a change of setting as a sign of a shift; contrasted settings and a conflict of values; how characters act in and describe their surroundings; then settings that become symbols, setting in poetry and in drama, and how to turn all of it into a claim.</p>
      <p>The skills are three: identify and describe specific textual details that convey or reveal a setting; explain the function of setting in a narrative; describe the relationship between a character and a setting.</p>
      <p>On the exam, setting questions are only ${rng(W.setting)} of the ${M.EXAM.mcq} multiple-choice questions (narration is ${rng(W.narration)}, character ${rng(W.character)}). But setting is some of the best evidence you have in the essays. A room, a season or a landscape is often how a passage shows what a character feels, and an essay that explains how a place works will usually say more than one that only lists what is in it.</p>`,
    cam: { target: [ST.contrast, 1.8, 0], az: -4, el: 18, dist: 68 }, lit: 'cathy', look: {}, scene: 'contrast',
    fig: "दो घर, जीने के दो ढंग",
  },
  {
    kicker: "2.A", title: "समय और स्थान", sub: "युग, मौसम, घड़ी; शहर, गली, कमरा",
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
    fig: "कहाँ और कब, ज़ूम करते हुए",
  },
  {
    kicker: "2.A", title: "सामाजिक, सांस्कृतिक और ऐतिहासिक स्थिति", sub: "कौन कहाँ रहता है, और वे एक-दूसरे के बारे में क्या सोचते हैं",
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
    fig: "टीले के ऊपर, गली के नीचे",
  },
  {
    kicker: "2.B", title: "मनोदशा और वातावरण", sub: "शब्द-चयन जो पदबंध-दर-पदबंध एक भावना रचता है",
    body: `
      <p class="lede">A setting may help establish the mood and atmosphere of a narrative. <b>Mood</b> is the feeling a text creates in the reader; <b>atmosphere</b> is the feeling that hangs over a place. (<b>Tone</b> is different: the narrator’s or author’s attitude.)</p>
      ${''}${prose([
        "During the whole of a dull, dark, and soundless day in the autumn of the year, when the clouds hung oppressively low in the heavens, I had been passing alone, on horseback, through a singularly dreary tract of country; and at length found myself, as the shades of the evening drew on, within view of the melancholy House of Usher. I know not how it was—but, with the first glimpse of the building, a sense of insufferable gloom pervaded my spirit."],
        "Edgar Allan Poe, “The Fall of the House of Usher” (1839)")}
      <p>The first sentence is one long one, and nothing in it is neutral. The day is “dull, dark, and soundless”; the clouds hang “oppressively low”; the country is “singularly dreary”; evening’s “shades” draw on; the house is “melancholy”. The figure carries each marked phrase into the scene: the sky dims, the clouds come down, the ground darkens, the sun sinks, the windows open like eyes. Then the second sentence names the effect on the narrator: “insufferable gloom”.</p>
      ${''}<p>Poe meant it to work this way. In an 1842 review of Hawthorne he argued that a writer should choose every incident and word to build toward “a certain unique or single effect”. The opening of “Usher” is that method at work.</p>
      <p>How it is tested: “The description of the landscape in the first sentence primarily serves to” (answer: establish a mood of gloom that anticipates the story’s horror). Traps: an answer about <i>tone</i> when the stem asks about mood; one that is too strong (“terror”) or too weak (“a calm autumn evening”); one that is true of the story but not of these lines (“the narrator’s friendship with Usher”).</p>
      ${essay("पो घर को पत्थर से पहले विशेषणों से खड़ा करते हैं: कथावाचक के घर देखने तक “dull, dark, and soundless” दिन पाठक को उससे डरना सिखा चुका होता है।")}`,
    cam: { target: [ST.usher - 1.6, 2.8, 0], az: -6, el: 10, dist: 60 }, lit: 'words', look: {}, scene: 'usher',
    fig: "दृश्य को गहरा करने वाले शब्द",
  },
  {
    kicker: "2.B", title: "रोशनी, मौसम और समय", sub: "ऐसा परिवेश जो खुद कार्य करता है",
    body: `
      <p class="lede">रोशनी, मौसम और दिन का समय परिवेश के चलते-फिरते हिस्से हैं। कुछ लेखक इससे भी आगे जाते हैं और स्थान को ही कर्ता बना देते हैं।</p>
      ${''}${prose([
        "A Saturday afternoon in November was approaching the time of twilight, and the vast tract of unenclosed wild known as Egdon Heath embrowned itself moment by moment. Overhead the hollow stretch of whitish cloud shutting out the sky was as a tent which had the whole heath for its floor.",
        "The heaven being spread with this pallid screen and the earth with the darkest vegetation, their meeting-line at the horizon was clearly marked. In such contrast the heath wore the appearance of an instalment of night which had taken up its place before its astronomical hour was come: darkness had to a great extent arrived hereon, while day stood distinct in the sky. Looking upwards, a furze-cutter would have been inclined to continue work; looking down, he would have decided to finish his faggot and go home. The distant rims of the world and of the firmament seemed to be a division in time no less than a division in matter. The face of the heath by its mere complexion added half an hour to evening; it could in like manner retard the dawn, sadden noon, anticipate the frowning of storms scarcely generated, and intensify the opacity of a moonless midnight to a cause of shaking and dread."],
        "Thomas Hardy, <i>The Return of the Native</i> (1878), Book First, Chapter I")}
      <p>क्रियाओं का कर्ता हीथ (heath) है। वह “embrowned itself” करता है; “added half an hour to evening”; वह “retard the dawn, sadden noon” कर सकता है। हार्डी (Hardy) एक भूदृश्य को लगभग पात्र बना देते हैं, जिसके पास समय और भावना पर अधिकार है। आकृति का ग्राफ़ उनका “half an hour” खींचता है: हीथ पर रोशनी उसी वक्र पर गिरती है जिस पर आसमान की रोशनी, पर ${M.HEATH.lead} मिनट पहले। (यह हार्डी के वाक्य का चित्र है, कोई माप नहीं।)</p>
      <p>पहले अध्याय में कोई पात्र है ही नहीं, केवल हीथ और एक कल्पित झाड़ी-काटने वाला है। इसलिए जब उपन्यास के लोग आते हैं, पाठक पहले से जानता है कि वे किस शक्ति के नीचे जिएँगे: पुरानी, अँधेरी, उदासीन और उनसे ज़्यादा ताकतवर।</p>
      <p>परीक्षा के अंशों में परिवेश को कर्ता के रूप में खोजिए: मानवीकरण (personification) (हीथ ने “wore the appearance”, आसमान “stood distinct”), मौसम या कमरों को दी गई क्रियाएँ, और रोशनी के विरोधाभास। कोई प्रश्न पूछ सकता है कि कोई विरोधाभास किस पर “emphasizes” करता है (यहाँ: हीथ का रात से नाता)।</p>
      ${essay("हार्डी एग्डन हीथ को वे क्रियाएँ देते हैं जो किसी पात्र की होतीं, ताकि कोई भी व्यक्ति आने से पहले हीथ पहले ही “added half an hour to evening” कर चुका हो और कहानी पर अँधेरे का दावा जता चुका हो।")}`,
    cam: { target: [ST.heath - 0.7, 2.8, 0], az: -4, el: 12, dist: 46 }, lit: 'light', look: {}, scene: 'heath',
    fig: "हीथ पहले अँधेरा होता है",
  },
  {
    kicker: "2.C", title: "पात्र के बारे में प्रमाण के रूप में परिवेश", sub: "कमरा उसमें रहने वाले के बारे में क्या कहता है",
    body: `
      <p class="lede">The environment a character inhabits provides information about that character: who chose the room, what it allows, what it forbids.</p>
      ${''}${prose([
        "It is a big, airy room, the whole floor nearly, with windows that look all ways, and air and sunshine galore. It was nursery first and then playground and gymnasium, I should judge; for the windows are barred for little children, and there are rings and things in the walls.",
        "The paint and paper look as if a boys’ school had used it. It is stripped off—the paper—in great patches all around the head of my bed, about as far as I can reach, and in a great place on the other side of the room low down. I never saw a worse paper in my life."],
        "Charlotte Perkins Gilman, “The Yellow Wallpaper” (1892)")}
      <p>The narrator has been brought to a rented country house for the summer to recover from what her husband calls “temporary nervous depression”. Her husband, John, is a physician, and he chose this room for her. She explains every detail cheerfully, but the details argue with her explanation. Barred windows, rings in the walls, paper torn away “about as far as I can reach”, and later “this great immovable bed—it is nailed down, I believe”. The figure carries each thing to her: a room for a child, for someone who must not get out, in which someone has struggled before.</p>
      <p>This is the gap the exam likes. The narrator reads the room one way and the reader reads it another, and the difference is evidence about her situation: she is being treated as a child, and she cannot yet see it. The function of the setting here is to show what the character cannot say.</p>
      <p>Stems: “The details of the room chiefly serve to”, “The narrator’s explanation of the bars suggests”. Trap: accepting the narrator’s account (“a cheerful room chosen for her health”) as the passage’s meaning.</p>
      ${essay("कथावाचिका सलाखों और छल्लों को “little children” के पुराने अवशेष कहकर टाल देती है, पर गिलमैन (Gilman) पाठक को वह दिखा देती हैं जो वह नहीं देख पाती: कमरा इसलिए चुना गया था कि एक स्त्री को बच्चे की तरह सँभाला जा सके।")}`,
    cam: { target: [ST.room, 2.0, 0], az: 14, el: 16, dist: 40 }, lit: 'things', look: {}, scene: 'room',
    fig: "प्रमाण के रूप में कमरा",
  },
  {
    kicker: "2.B", title: "परिवेश का बदलना बदलाव का संकेत है", sub: "पहाड़ी से नीचे, रोशनी से बाहर",
    body: `
      <p class="lede">When a setting changes, it may suggest other movements, changes or shifts in the narrative: a turn in the plot, a change in a character, a new understanding.</p>
      ${''}${prose([
        "It was just growing dusky as Laura shut their garden gates. A big dog ran by like a shadow. The road gleamed white, and down below in the hollow the little cottages were in deep shade. How quiet it seemed after the afternoon. Here she was going down the hill to somewhere where a man lay dead, and she couldn’t realize it. Why couldn’t she? She stopped a minute. And it seemed to her that kisses, voices, tinkling spoons, laughter, the smell of crushed grass were somehow inside her. She had no room for anything else.",
        "Now the broad road was crossed. The lane began, smoky and dark. Women in shawls and men’s tweed caps hurried by. Men hung over the palings; the children played in the doorways. A low hum came from the mean little cottages. In some of them there was a flicker of light, and a shadow, crab-like, moved across the window. Laura bent her head and hurried on. She wished now she had put on a coat. How her frock shone!"],
        "Katherine Mansfield, “The Garden Party” (1922)")}
      <p>The party is over, and Laura is sent down with a basket of leftovers for the dead man’s family. Everything changes at once: the light (“just growing dusky”), the ground (down the hill, across the road, into the lane), the sounds (“How quiet it seemed”), and Laura herself. At the top she is full of the party; in the lane she is suddenly ashamed of her own dress. The figure walks her down the same rise as on the page about social setting, from the garden to the house where the man lies dead.</p>
      <p>Changes of setting often mark the structure of a story: the move to a new place is where something turns. In “Araby” the boy reaches the bazaar too late; the hall is dark, with “a silence like that which pervades a church after a service”, and in that darkness he understands himself: “Gazing up into the darkness I saw myself as a creature driven and derided by vanity”.</p>
      <p>On the exam: “The shift from the garden to the lane marks a change from” (answer: Laura’s sheltered pleasure to an uneasy awareness of her privilege). Trap: an answer that treats the shift as only a change of location.</p>
      ${essay("जैसे ही लौरा चौड़ी सड़क पार करती है, रोशनी मंद पड़ती है और उसकी पोशाक चमकने लगती है: मैन्सफ़ील्ड (Mansfield) परिवेश के बदलाव से ही मन का बदलाव करवा लेती हैं।")}`,
    cam: { target: [ST.slope + 1.2, 2.6, 0], az: 6, el: 14, dist: 64 }, lit: 'laura', look: { walk: 1 }, scene: 'slope',
    fig: "शाम के झुटपुटे में पहाड़ी से नीचे",
  },
  {
    kicker: "2.B", title: "विरोधी परिवेश, टकराते मूल्य", sub: "हाइट्स और ग्रेंज",
    body: `
      <p class="lede">Settings may be contrasted to establish a conflict of values or ideas associated with those settings.</p>
      ${''}${prose([
        "Wuthering Heights is the name of Mr. Heathcliff’s dwelling. “Wuthering” being a significant provincial adjective, descriptive of the atmospheric tumult to which its station is exposed in stormy weather. Pure, bracing ventilation they must have up there at all times, indeed: one may guess the power of the north wind, blowing over the edge, by the excessive slant of a few stunted firs at the end of the house; and by a range of gaunt thorns all stretching their limbs one way, as if craving alms of the sun."],
        "एमिली ब्रॉन्टे (Emily Brontë), <i>Wuthering Heights</i> (1847), अध्याय I: लॉकवुड हाइट्स का वर्णन करता है")}
      ${prose([
        "… we saw—ah! it was beautiful—a splendid place carpeted with crimson, and crimson-covered chairs and tables, and a pure white ceiling bordered by gold, a shower of glass-drops hanging in silver chains from the centre, and shimmering with little soft tapers."],
        "अध्याय VI: हीथक्लिफ़ ग्रेंज की खिड़की से झाँकने का वर्णन करता है")}
      <p>The Heights is exposed: wind, stunted firs, thorns “craving alms of the sun”. The Grange is enclosed and rich: crimson, white, gold, glass, candles. The novel attaches a set of values to each, and the figure writes them underneath: storm, height and wildness; shelter, wealth and manners.</p>
      <p>Catherine’s choice is a choice between the houses. In Chapter IX she says, “My love for Linton is like the foliage in the woods: time will change it, I’m well aware, as winter changes the trees. My love for Heathcliff resembles the eternal rocks beneath: a source of little visible delight, but necessary.” Even her images are settings.</p>
      <p>Be careful with contrasts on the exam. The novel does not simply prefer one house. Through the window Heathcliff sees the Linton children quarrelling over a dog, and despises them; the Grange is beautiful and also soft. A good answer says what the contrast <i>sets in tension</i>, not which side wins. Trap answers choose a side, or describe the two places without naming the values.</p>
      ${essay("ब्रॉन्टे दोनों घरों से उपन्यास का तर्क उठवाती हैं: हवा से झुका हाइट्स और मोमबत्तियों से जगमगाता ग्रेंज केवल वे जगहें नहीं जहाँ कैथरीन रहती है, बल्कि जीने के दो तरीके हैं जिन्हें वह एक साथ नहीं रख पाती।")}`,
    cam: { target: [ST.contrast, 2.0, 0], az: 10, el: 12, dist: 64 }, lit: 'heights', look: {}, scene: 'contrast',
    fig: "तूफ़ान बनाम आश्रय",
  },
  {
    kicker: "2.C", title: "पात्र अपने परिवेश से कैसे बरतते हैं", sub: "पात्र किसी जगह में क्या करता है",
    body: `
      <p class="lede">The way characters interact with their surroundings provides insights about those characters and the settings they inhabit.</p>
      ${''}${prose([
        "She crept out along the swaying oak limb at last, and took the daring step across into the old pine-tree. The way was harder than she thought; she must reach far and hold fast, the sharp dry twigs caught and held her and scratched her like angry talons, the pitch made her thin little fingers clumsy and stiff as she went round and round the tree’s great stem, higher and higher upward.",
        "Yes, there was the sea with the dawning sun making a golden dazzle over it, and toward that glorious east flew two hawks with slow-moving pinions."],
        "Sarah Orne Jewett, “A White Heron” (1886)")}
      <p>Sylvia, nine years old, has come from “a crowded manufacturing town” to her grandmother’s farm, and “it seemed as if she never had been alive at all before she came to live at the farm.” A young hunter offers money for the white heron’s nest; to find it she climbs the great pine at dawn. The figure traces her climb: up the oak, across, and round and round the pine to the top.</p>
      <p>What she does in the place shows who she is: daring, determined, at home in the woods in a way she never was among people (back in town, her family said she was “Afraid of folks”). And the place answers her. The narrator imagines that “the tree stood still and held away the winds that June morning” and that “The old pine must have loved his new dependent.” At the top, the world opens: the sea, the hawks, “a vast and awesome world”. What the climb gives her is the reason, at the end, that she will not betray the heron.</p>
      <p>Exam stems: “Sylvia’s climb is presented chiefly as”, “The comparison of the twigs to ‘angry talons’ suggests”. Traps: reading the climb as only danger, or only play, when the passage holds struggle and reward together.</p>
      ${essay("जेवेट (Jewett) सिल्विया को उसकी चढ़ाई से आँकती हैं: “angry talons” जैसे खरोंचते टहनियाँ और शिखर पर पुरस्कार देता समुद्र एक ऐसी बच्ची दिखाते हैं जिसका साहस जंगल का है, उस शहर का नहीं जहाँ से वह आई।")}`,
    cam: { target: [ST.tree + 0.6, 4.6, 0], az: -10, el: 10, dist: 60 }, lit: 'sylvia', look: {}, scene: 'tree',
    fig: "चढ़ाई",
  },
  {
    kicker: "2.C", title: "किसी जगह का वर्णन दृष्टिकोण प्रकट करता है", sub: "एक शहर, दो वक्ता; कविता में परिवेश",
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
      ${essay("वर्ड्सवर्थ लंदन को तभी देखते हैं जब उसके लोग ग़ायब हो चुके हैं, एक सोते हुए “mighty heart” के रूप में; ब्लेक शहर को उसके लोगों के बिना देखते ही नहीं, और हर चेहरे में उसके मालिकों के छोड़े निशान पाते हैं।")}`,
    cam: { target: [ST.city, 2.4, 0], az: -6, el: 16, dist: 54 }, lit: 'wordsworth', look: {}, scene: 'city',
    fig: "पुल पर भोर, गली में आधी रात",
  },
  {
    kicker: "2.B", title: "जब परिवेश प्रतीकात्मक बन जाता है", sub: "हर तरफ़ कोहरा, और उसके केंद्र में अदालत",
    body: `
      <p class="lede">A setting may become symbolic when it is, or comes to be, associated with abstractions such as emotions, ideologies and beliefs.</p>
      ${''}${prose([
        "Fog everywhere. Fog up the river, where it flows among green aits and meadows; fog down the river, where it rolls defiled among the tiers of shipping and the waterside pollutions of a great (and dirty) city. Fog on the Essex marshes, fog on the Kentish heights. Fog creeping into the cabooses of collier-brigs; fog lying out on the yards and hovering in the rigging of great ships; fog drooping on the gunwales of barges and small boats.",
        "The raw afternoon is rawest, and the dense fog is densest, and the muddy streets are muddiest near that leaden-headed old obstruction, appropriate ornament for the threshold of a leaden-headed old corporation, Temple Bar. And hard by Temple Bar, in Lincoln’s Inn Hall, at the very heart of the fog, sits the Lord High Chancellor in his High Court of Chancery."],
        "Charles Dickens, <i>Bleak House</i> (1853), Chapter I")}
      <p>The fog is real London weather. But Dickens attaches it, step by step, to an institution. It is everywhere (the repeated “Fog” opening phrase after phrase); it is “densest” near Temple Bar; and “at the very heart of the fog” sits the Chancellor. The novel’s lawsuit, Jarndyce and Jarndyce, has gone on so long that no one alive understands it. By the end of the chapter the fog means the court: confusion, delay, an obscurity that reaches into every life. The figure thickens the fog toward the court until it reads as what it stands for.</p>
      <p>How to tell a symbol from a description: the text links the concrete thing to an abstraction, often more than once (here, by placement, by repetition, and by the next paragraph’s “Never can there come fog too thick … to assort with the groping and floundering condition which this High Court of Chancery … holds this day”).</p>
      <p>Exam stems: “The fog in the passage functions chiefly as a symbol of”. Traps: too literal (“the air pollution of Victorian London”, which is true but not the function) or a symbol not supported by these lines.</p>
      ${essay("डिकेंस कोहरे को लंदन के पूरे अनुच्छेद में फैलने देते हैं, फिर लॉर्ड चांसलर को “at the very heart of the fog,” बैठाते हैं, ताकि मौसम अदालत की उलझन का दृश्य रूप बन जाए।")}`,
    cam: { target: [ST.fog, 1.2, 0], az: -4, el: 36, dist: 54 }, lit: 'chancery', look: {}, scene: 'fog',
    fig: "कोहरे के केंद्र में",
  },
  {
    kicker: "2.B", title: "जिन परिवेशों में पुराने अर्थ बसे हैं", sub: "जंगल, सर्दी, सड़कें, बगीचे, तूफ़ान",
    body: `
      <p class="lede">Over time, some settings have developed associations so strong that they almost universally symbolize particular concepts: a garden for innocence or paradise, a storm for turmoil, a road or journey for a life, winter for age and death, spring for renewal, the city against the country for ambition against simplicity.</p>
      ${''}${poem([
        "Whose woods these are I think I know.", "His house is in the village though;", "He will not see me stopping here", "To watch his woods fill up with snow.", '', "My little horse must think it queer", "To stop without a farmhouse near", "Between the woods and frozen lake", "The darkest evening of the year.", '', "He gives his harness bells a shake", "To ask if there is some mistake.", "The only other sound’s the sweep", "Of easy wind and downy flake.", '', "The woods are lovely, dark and deep,", "But I have promises to keep,", "And miles to go before I sleep,", "And miles to go before I sleep."],
        "Robert Frost, “Stopping by Woods on a Snowy Evening”, <i>New Hampshire</i> (1923)")}
      <p>Frost’s setting borrows old meanings: dark woods (the unknown, rest, perhaps death), snow and “the darkest evening of the year” (stillness, the year’s end), the road (duty, the journey of life). The poem works because the reader feels those associations without being told. But it uses them on its own terms: the woods are “lovely”, the speaker is drawn to them, and he does not go in. The repeated last line turns “sleep” from bedtime toward something larger.</p>
      <p>Thomas Hardy does the same with winter in “The Darkling Thrush” (dated December 1900): “The land’s sharp features seemed to be / The Century’s corpse outleant”. A winter landscape at the end of a century is made a corpse.</p>
      <p>Two cautions. First, the exam does not ask you to label archetypes; it asks what a setting does in this text. Second, don’t impose a meaning the passage resists. A storm is usually turmoil, but if a character feels free in it, say that.</p>
      ${essay("फ़्रॉस्ट बर्फ़ीले जंगलों को उनका पुराना विश्राम और अँधेरे की ओर खिंचाव ढोने देते हैं, फिर उसके सामने “promises,” का सादा तथ्य रख देते हैं, जिससे कविता का शांत परिवेश रुकने और आगे बढ़ने के बीच का चुनाव बन जाता है।")}`,
    cam: { target: [ST.woods, 2.0, 0], az: -8, el: 16, dist: 52 }, lit: 'dark', look: {}, scene: 'woods',
    fig: "जंगल और सड़क के बीच",
  },
  {
    kicker: "2.A", title: "नाटक में परिवेश: मंच-निर्देश", sub: "Trifles और वह रसोई जिसे कोई नहीं देखता",
    body: `
      <p class="lede">नाटक में परिवेश मंच-निर्देशों में और पात्र उस जगह के बारे में जो कहते हैं उसमें लिखा होता है। निर्देशों को संवादों जितने ध्यान से पढ़िए: वे नाटककार का अपना वर्णन हैं।</p>
      ${''}${prose([
        "SCENE: <i>The kitchen … the now abandoned farmhouse of</i> JOHN WRIGHT, <i>a gloomy kitchen, and left without having been put in order—unwashed pans under the sink, a loaf of bread outside the bread-box, a dish-towel on the table—other signs of incompleted work. At the rear the outer door opens and the</i> SHERIFF <i>comes in followed by the</i> COUNTY ATTORNEY <i>and</i> HALE. … <i>all are much bundled up and go at once to the stove. They are followed by the two women … The women have come in slowly, and stand close together near the door.</i>"],
        "Susan Glaspell, <i>Trifles</i> (first performed 1916)")}
      <p>जॉन राइट अपने बिस्तर में गला घोंटा हुआ मिला है; उसकी पत्नी मिनी हत्या के आरोप में हिरासत में है। पुरुष घर में मकसद खोजते हैं और कुछ नहीं पाते। रसोई में इंतज़ार करती स्त्रियाँ सब कुछ पा लेती हैं। परिवेश ही मामला है। रसोई के “signs of incompleted work” अधूरे छूटे काम हैं, और स्त्रियाँ उन्हें प्रमाण की तरह पढ़ती हैं। पुरुष उन्हें शीर्षक के “trifles” कहकर खारिज कर देते हैं।</p>
      <p>मंच पर पात्रों की स्थिति (blocking) भी परिवेश है: पुरुष सीधे चूल्हे के पास जाते हैं, और स्त्रियाँ दरवाज़े के पास साथ-साथ रुकी रहती हैं, एक ऐसे कमरे में असहज जो उनका नहीं है। आगे मिसेज़ हेल एक संवाद में उस जगह को समझाती हैं:</p>
      ${prose(["I’ve never liked this place. Maybe because it’s down in a hollow and you don’t see the road. I dunno what it is, but it’s a lonesome place and always was."], "<i>Trifles</i>")}
      <p>उस एक टिप्पणी में पूरा इतिहास है: सड़क से कटा हुआ खेत, एक अकेली पत्नी, और एक पड़ोसन जो दूर रही। परीक्षा में, बहुविकल्पी प्रश्नों के कथा-साहित्य और नाटक वाले लंबे हिस्से में नाटक आता है, और कोई प्रश्न पूछ सकता है कि कोई मंच-निर्देश क्या “emphasizes” या “suggests” करता है। जाल: मंच-निर्देशों को केवल साज-सज्जा मान लेना।</p>
      ${essay("ग्लैस्पेल (Glaspell) का शुरुआती निर्देश बिना धुले बर्तनों और डिब्बे के बाहर पड़ी रोटी को “signs of incompleted work,” गिनाता है, और नाटक दिखाता है कि दरवाज़े पर खड़ी केवल स्त्रियाँ जानती हैं उन्हें कैसे पढ़ना है।")}`,
    cam: { target: [ST.stage, 2.0, 0], az: -6, el: 14, dist: 42 }, lit: 'disorder', look: {}, scene: 'stage',
    fig: "प्रमाण के रूप में रसोई",
  },
  {
    kicker: "2.C", title: "परिवेश को दावे में बदलना", sub: "ब्योरा, कार्य, व्याख्या",
    body: `
      <p class="lede">An essay about setting moves in three steps: a detail, what it does, and what that shows about the character or the meaning. The claim is the third step.</p>
      ${''}${prose(["He never turned his face to mine, or answered, except in monosyllables, the questions I put, or such slight pleasantries as I ventured. He seemed a part of the mute melancholy landscape, an incarnation of its frozen woe, with all that was warm and sentient in him fast bound below the surface; but there was nothing unfriendly in his silence. I simply felt that he lived in a depth of moral isolation too remote for casual access, and I had the sense that his loneliness was not merely the result of his personal plight, tragic as I guessed that to be, but had in it, as Harmon Gow had hinted, the profound accumulated cold of many Starkfield winters."],
        "एडिथ वार्टन (Edith Wharton), <i>Ethan Frome</i> (1911), प्रस्तावना: कथावाचक बर्फ़ में एथन के साथ सवारी करता है")}
      <p>The figure gathers three details from the leaf: “a part of the mute melancholy landscape”, “fast bound below the surface”, “the profound accumulated cold of many Starkfield winters”. Their function: the narrator cannot describe the man without describing the land, so the landscape becomes Ethan’s inner life. The claim follows: Ethan’s silence is not unkindness (“there was nothing unfriendly in his silence”) but the winter itself, years of it, pressed into a person.</p>
      <ul>
        <li><b>Summary, not a claim:</b> “The story is set in a cold, snowy New England town.”</li>
        <li><b>A claim:</b> “Wharton fuses Ethan with the frozen landscape, so that his silence reads as the ‘accumulated cold of many Starkfield winters’ rather than as coldness of heart.”</li>
      </ul>
      <p>The essays are scored out of ${M.EXAM.points}: a thesis (1 point), evidence and commentary (up to 4), and sophistication (1). Commentary is where setting essays win or lose: don’t list what is in the room; explain how each detail works and connect it to the claim. Sophistication can come from a tension, such as a setting that both shapes the character and mirrors him, or from noticing who is describing it (here, an outsider who “guessed” at Ethan’s tragedy).</p>
      ${essay("प्रस्तावना में वार्टन का कथावाचक एथन फ़्रोम को भूमि से अलग देख ही नहीं पाता: “a part of the mute melancholy landscape,” और उसके भीतर जो कुछ गर्म है वह “fast bound below the surface.” सर्दी एथन के चारों ओर नहीं है; वह उसके भीतर है।")}`,
    cam: { target: [ST.claim - 1.4, 2.2, 0], az: -4, el: 10, dist: 60 }, lit: 'claim', look: {}, scene: 'claim',
    fig: "ब्योरा, कार्य, दावा",
  },
];

const cityNow = s => M.U(s, 'city') < 0.5 ? "वर्ड्सवर्थ, भोर" : "ब्लेक, आधी रात";
export const PLATES = {
  moor: { text: "दोनों घरों के बीच का दलदली मैदान: कैथरीन और हीथक्लिफ़ बचपन में उसे नंगे पैर दौड़कर पार करते हैं।", facts: () => [['between', "हाइट्स और ग्रेंज"]] },
  heights: { text: "वदरिंग हाइट्स, जैसा लॉकवुड उसे पहली बार देखता है: मौसम के लिए बना घर, उत्तरी हवा से झुके देवदार, तंग खिड़कियाँ, और कोने “defended with large jutting stones”।", facts: () => [['values', "तूफ़ान, ऊँचाई, जंगलीपन"], ['who', "हीथक्लिफ़, अर्नशॉ परिवार"]] },
  wind: { text: "“the power of the north wind, blowing over the edge”: वह मौसम जो घर को नाम देता है (“wuthering”)।", facts: () => [["जिससे दिखता है", "देवदारों का झुकाव, काँटे"]] },
  grange: { text: "खिड़की से दिखता थ्रशक्रॉस ग्रेंज: गहरा लाल, सफ़ेद, सुनहरा, शीशे की बूँदें और कोमल मोमबत्तियाँ। आश्रय और संपन्नता, और कोमलता भी।", facts: () => [['values', "आश्रय, संपन्नता, शिष्टाचार"], ['who', "लिंटन परिवार"]] },
  cathy: { text: `कैथरीन हाइट्स छोड़ती है और ग्रेंज में ${M.GRANGE_WEEKS} सप्ताह बिताकर एक दूसरी लड़की बनकर लौटती है। परिवेश का बदलना उसे बदल देता है।`, facts: s => { const u = M.U(s, 'contrast'); return [['now', u < 0.4 ? "“a wild, hatless little savage”" : u < 0.6 ? "ग्रेंज में" : "“a very dignified person”"]]; } },
  place: { text: "हर पैमाने पर स्थान, शहर से लेकर उस कमरे तक जहाँ पादरी की मृत्यु हुई।", facts: () => M.PLACES.map((p, i) => [['city', 'street', 'house', 'room'][i], p]) },
  time: { text: "हर पैमाने पर समय: युग, मौसम, घंटा।", facts: () => [['period', M.TIMES[0]], ['season', M.TIMES[1]], ['hour', M.TIMES[2]]] },
  rise: { text: "घर और गली के बीच की ढलान: वर्ग-रेखा, ज़मीन पर खिंची हुई।", facts: () => [['top', "शेरिडन परिवार का बगीचा"], ['between', "“A broad road”"], ['bottom', "गली"]] },
  sheridans: { text: "शेरिडन परिवार का घर, पार्टी के तंबू के साथ: वह दुनिया जिसमें लौरा पली है।", facts: () => [["उनका धुआँ", "“great silvery plumes”"]] },
  lane: { text: `गली: “in a lane to themselves” ${M.COTTAGES} झोपड़ियाँ, जो पहले परिवार की नज़र से दिखती हैं (“the greatest possible eyesore”)।`, facts: () => [["उनका धुआँ", "“little rags and shreds”"], ["वहाँ कौन रहता है", "धोबिनें, चिमनी-सफ़ाई वाले, एक मोची"]] },
  smoke: { text: "धुआँ तक वर्ग के हिसाब से छाँटा गया है। यह अतिशयोक्ति परिवार की है, और मैन्सफ़ील्ड पाठक को उसे सुनने देती हैं।", facts: () => [['house', 'plumes'], ['cottages', "rags and shreds"]] },
  laura: { text: "लौरा, ऊपर बगीचे में, या बदलाव वाले पृष्ठ पर, शाम के झुटपुटे में मृत आदमी के परिवार के लिए टोकरी लिए नीचे उतरती हुई।", facts: () => [["शीर्ष पर", "उसके भीतर पार्टी"], ["गली में", "“How her frock shone!”"]] },
  usherleaf: { text: "“Usher” की शुरुआत, पंक्ति-दर-पंक्ति जैसी छपी है। लाल: दृश्य रचने वाले वाक्यांश। नीला: वह वाक्यांश जो कथावाचक की भावना को नाम देता है।", facts: () => [['marked', `${M.USHER_PHRASES.length} + 1`]] },
  domain: { text: "शब्दों से बना दृश्य: आसमान, बादल, ज़मीन, रोशनी और घर, हर एक एक वाक्यांश से गहरा किया हुआ।", facts: s => { const k = Math.min(Math.floor(M.usherU(M.U(s, 'usher')).go), M.USHER_MARKS); return [["काम पर", k ? `“${M.USHER_PHRASES[k - 1].words}”` : "अभी कोई नहीं"]]; } },
  narrator: { text: "घोड़े पर कथावाचक। दृश्य की मनोदशा उसकी बन जाती है: “a sense of insufferable gloom pervaded my spirit.”", facts: () => [['mood', 'gloom']] },
  words: { text: "हर चिह्नित वाक्यांश पन्ने से उस दृश्य में उतारा गया जिसे वह गहरा करता है।", facts: () => M.USHER_PHRASES.map(p => [p.to, `“${p.words}”`]) },
  heath: { text: "एग्डन हीथ, “the darkest vegetation”: वह आसमान से पहले काला पड़ता है।", facts: s => [["अभी की रोशनी", `${Math.round(100 * M.heathB(M.heathT(M.U(s, 'heath'))))}%`]] },
  heavens: { text: "“the hollow stretch of whitish cloud shutting out the sky was as a tent which had the whole heath for its floor”।", facts: s => [["अभी की रोशनी", `${Math.round(100 * M.skyB(M.heathT(M.U(s, 'heath'))))}%`]] },
  light: { text: `हीथ पर रोशनी (लाल) और आसमान में (नीली), वही गिरावट ${M.HEATH.lead} मिनट के अंतर से: हार्डी के “added half an hour to evening” का चित्र, कोई माप नहीं।`, facts: () => [["हीथ आगे", `${M.HEATH.lead} minutes`]] },
  nursery: { text: "घर के ऊपरी हिस्से का कमरा जो जॉन ने चुना: “It was nursery first and then playground and gymnasium”।", facts: () => [["द्वारा चुने गए", "उसका पति, एक चिकित्सक"]] },
  things: { text: "कमरे में क्या है, और हर चीज़ पाठक को वह क्या बताती है जो कथावाचिका नहीं कहती।", facts: () => M.ROOM.map(r => [r.what, r.says]) },
  her: { text: "कथावाचिका: वह कमरे को खुशी से समझाती है; कमरा कोई और कहानी कहता है।", facts: () => [["वह कहती है", "“a big, airy room”"], ["पाठक देखता है", "कैद के लिए बना कमरा"]] },
  woods: { text: "खेत के आसपास के जंगल, जहाँ सिल्विया सबसे ज़्यादा जीवंत महसूस करती है।", facts: () => [['before', "“a crowded manufacturing town”"]] },
  pine: { text: "विशाल चीड़, “the last of its generation”, एक निशान “for sea and shore miles and miles away”।", facts: () => [["चढ़ाई", "“like a great main-mast to the voyaging earth”"]] },
  oak: { text: "चीड़ के बगल का सफ़ेद बलूत: उसकी ऊपरी डाल उसका पुल है।", facts: () => [['first', "बलूत पर ऊपर"], ['then', "“the daring step across”"]] },
  world: { text: "चढ़ाई उसे क्या देती है: भोर का समुद्र, दो बाज़, पश्चिम में जंगल और सफ़ेद गाँव।", facts: () => [["उसका पुरस्कार", "“a vast and awesome world”"]] },
  sylvia: { text: "सिल्विया, नौ साल की। उसकी चढ़ाई उसका साहस और जंगल से उसका नाता दिखाती है, और पेड़ मानो उसे उत्तर देता है।", facts: s => [['climbed', `${Math.round(100 * M.treeU(M.U(s, 'tree')).climb)}%`]] },
  london: { text: "एक लंदन, दो कविताएँ: वक्ता क्या देखते हैं, यह इस पर निर्भर है कि वे कहाँ और कब खड़े हैं।", facts: s => [['now', cityNow(s)]] },
  wordsworth: { text: `वर्ड्सवर्थ का वक्ता भोर में वेस्टमिंस्टर ब्रिज पर (${M.POEM_YEARS.wordsworth}): शहर के ऊपर, उसके लोगों के जागने से पहले। उसका दृष्टिकोण: श्रद्धापूर्ण विस्मय।`, facts: () => [['sees', "“silent, bare”"], ['feels', "“a calm so deep”"]] },
  blake: { text: `ब्लेक का वक्ता आधी रात को गलियों में (${M.POEM_YEARS.blake}): लोगों के बीच, हर चेहरे पर निशान। उसका दृष्टिकोण: व्यथा और आक्रोश।`, facts: () => [['sees', "“Marks of weakness, marks of woe”"], ['hears', "“mind-forged manacles”"]] },
  map: { text: "लंदन और मुहाना: नदी, दलदल, ऊँचाइयाँ, जहाज़, हर जगह जहाँ कोहरा पहुँचता है।", facts: () => [["कोहरा", 'everywhere']] },
  chancery: { text: "लिंकन्स इन हॉल में हाई कोर्ट ऑफ़ चांसरी, “at the very heart of the fog”: कोहरा अदालत का प्रतीक बन जाता है।", facts: () => [["का प्रतीक", "उलझन, देरी, धुंधलापन"], ["मुकदमा", "Jarndyce and Jarndyce"]] },
  fogs: { text: "“Fog everywhere”: टेंपल बार और अदालत के पास सबसे घना।", facts: s => [['now', M.fogU(M.U(s, 'fog')).sym > 0.5 ? "एक प्रतीक" : 'weather']] },
  snowfield: { text: "ज़मीन और हवा में बर्फ़: “easy wind and downy flake”।", facts: () => [["शाम", "“The darkest evening of the year”"]] },
  dark: { text: "जंगल, “lovely, dark and deep”: आराम और अनजान की ओर पुराना खिंचाव।", facts: () => [['association', "रहस्य, आराम, मृत्यु"]] },
  road: { text: "आगे का रास्ता: “miles to go before I sleep”।", facts: () => [['association', "कर्तव्य, जीवन की यात्रा"]] },
  rider: { text: "वक्ता और उसका छोटा घोड़ा, जंगल और जमी हुई झील के बीच रुके हुए।", facts: s => [['now', M.woodsU(M.U(s, 'woods')).leave > 0.05 ? "आगे बढ़ना" : 'stopping']] },
  set: { text: "मंच जैसा शुरुआती निर्देश उसे बताता है: एक उदास फार्महाउस रसोई, एक चूल्हा, पीछे की ओर बाहरी दरवाज़ा।", facts: () => [['whose', "John और Minnie Wright का"]] },
  disorder: { text: "“signs of incompleted work”: औरतें उन्हें सबूत की तरह पढ़ती हैं; पुरुष उन्हें मामूली बातें (trifles) कहते हैं।", facts: () => [["सिंक के नीचे", "बिना धुले बर्तन"], ["मेज़ पर", "डिब्बे से बाहर रखी रोटी; एक बर्तन पोंछने का कपड़ा"]] },
  men: { text: "Sheriff, County Attorney और Hale: वे “at once to the stove” जाते हैं और मकसद की तलाश में घर छानते हैं।", facts: () => [['find', 'nothing']] },
  women: { text: "Mrs Peters और Mrs Hale: वे “stand close together near the door” और उन्हें सब कुछ मिल जाता है।", facts: () => [["Mrs Hale", "“it’s a lonesome place and always was”"]] },
  fromeleaf: { text: "Ethan Frome का अंश, पंक्ति दर पंक्ति जैसा छपा है; तीन लाल पंक्तियों में ब्योरे हैं।", facts: () => M.FROME_MARKS.map((m, i) => [`${i + 1}`, `“${m.words}”`]) },
  details: { text: 'Step 1: the details, quoted exactly.', facts: () => [['count', `${M.CLAIM_MARKS}`]] },
  function: { text: 'Step 2: what the details do together: the narrator cannot describe the man without describing the land.', facts: () => [['function', "भूदृश्य के रूप में भीतरी जीवन"]] },
  claim: { text: 'Step 3: the claim, a defensible interpretation: Ethan’s silence is the winter’s, not unkindness.', facts: () => [["अंक मिलते हैं", "thesis 1, साक्ष्य और टिप्पणी (commentary) 4, परिष्कार (sophistication) 1"]] },
};
