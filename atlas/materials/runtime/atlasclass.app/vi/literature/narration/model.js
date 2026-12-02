// Narration: every passage the pages quote and every number the figure draws. The passages are public domain, copied
// character for character from Project Gutenberg (the URL beside each); where a Gutenberg text writes -- for a dash or
// straight quotes, they are set as — and curly quotes, nothing else changed. Prose is wrapped at WRAP characters
// for the leaves, so each bar is as long as a line of it would be. Passages written for Atlas say so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { cones: 24, voice: 16, speaker: 20, distance: 16, stream: 18, dial: 16, diction: 16, syntax: 18, omit: 18, gap: 16, voices: 24, shift: 16 };
export const STILL = { cones: 21, voice: 9, speaker: 11.5, distance: 9, stream: 9, dial: 14, diction: 13, syntax: 15, omit: 11, gap: 13.5, voices: 13, shift: 14 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);

// prose as the lines of a page: greedy wrap at n characters
export const WRAP = 58;
export function wrap(paras, n = WRAP) {
  const out = [];
  paras.forEach((p, k) => {
    if (k) out.push('');
    let line = '';
    for (const w of p.replace(/<[^>]+>/g, '').split(' ')) { if (line && line.length + 1 + w.length > n) { out.push(line); line = w; } else line = line ? `${line} ${w}` : w; }
    out.push(line);
  });
  return out;
}
export const lens = lines => lines.map(l => l.length);
// the first line (of a wrapped passage or a poem) that holds a phrase; a phrase broken across two lines is found by
// its first word
export const lineOf = (lines, phrase) => { const i = lines.findIndex(l => l.includes(phrase)); return i >= 0 ? i : lines.findIndex(l => l.includes(phrase.split(' ')[0])); };

// ---------- the passages ----------
// https://www.gutenberg.org/cache/epub/2148/pg2148.txt (The Works of Edgar Allan Poe, vol. 2)
export const POE = { src: 'Edgar Allan Poe, “The Tell-Tale Heart” (1843)', paras: [
  "True!—nervous—very, very dreadfully nervous I had been and am; but why will you say that I am mad? The disease had sharpened my senses—not destroyed—not dulled them. Above all was the sense of hearing acute. I heard all things in the heaven and in the earth. I heard many things in hell. How, then, am I mad? Hearken! and observe how healthily—how calmly I can tell you the whole story.",
] };
export const POE2 = { src: 'Edgar Allan Poe, “The Tell-Tale Heart” (1843)', paras: [
  "Now this is the point. You fancy me mad. Madmen know nothing. But you should have seen me. You should have seen how wisely I proceeded—with what caution—with what foresight—with what dissimulation I went to work! I was never kinder to the old man than during the whole week before I killed him.",
] };
// https://www.gutenberg.org/cache/epub/2997/pg2997.txt (Time’s Laughingstocks, 1909; the poem dated 1902)
export const HARDY_MAN = { src: 'Thomas Hardy, “The Man He Killed” (1902)', lines: [
  "“Had he and I but met", "By some old ancient inn,", "We should have sat us down to wet", "Right many a nipperkin!",
  "“But ranged as infantry,", "And staring face to face,", "I shot at him as he at me,", "And killed him in his place.",
  "“I shot him dead because—", "Because he was my foe,", "Just so: my foe of course he was;", "That’s clear enough; although",
  "“He thought he’d ’list, perhaps,", "Off-hand like—just as I—", "Was out of work—had sold his traps—", "No other reason why.",
  "“Yes; quaint and curious war is!", "You shoot a fellow down", "You’d treat if met where any bar is,", "Or help to half-a-crown.”",
], stanza: 4 };
// https://www.gutenberg.org/cache/epub/12242/pg12242.txt (Poems, Third Series, 1896, as its editors printed it)
export const FLY = { src: 'Emily Dickinson, “I heard a fly buzz when I died” (Poems, Third Series, 1896)', lines: [
  "I heard a fly buzz when I died;", "The stillness round my form", "Was like the stillness in the air", "Between the heaves of storm.",
] };
// https://www.gutenberg.org/cache/epub/2814/pg2814.txt (Dubliners, 1914)
export const EVELINE = { src: 'James Joyce, “Eveline,” Dubliners (1914)', paras: [
  "She sat at the window watching the evening invade the avenue. Her head was leaned against the window curtains and in her nostrils was the odour of dusty cretonne. She was tired.",
  "Few people passed. The man out of the last house passed on his way home; she heard his footsteps clacking along the concrete pavement and afterwards crunching on the cinder path before the new red houses.",
] };
// https://www.gutenberg.org/cache/epub/11231/pg11231.txt
export const BARTLEBY = { src: 'Herman Melville, “Bartleby, the Scrivener” (1853)', paras: [
  "While of other law-copyists I might write the complete life, of Bartleby nothing of that sort can be done. I believe that no materials exist for a full and satisfactory biography of this man. It is an irreparable loss to literature. Bartleby was one of those beings of whom nothing is ascertainable, except from the original sources, and in his case those are very small. What my own astonished eyes saw of Bartleby, <i>that</i> is all I know of him, except, indeed, one vague report which will appear in the sequel.",
] };
// https://www.gutenberg.org/cache/epub/145/pg145.txt
export const MIDDLEMARCH = { src: 'George Eliot, Middlemarch (1871–72), chapter 1', paras: [
  "Her mind was theoretic, and yearned by its nature after some lofty conception of the world which might frankly include the parish of Tipton and her own rule of conduct there; she was enamoured of intensity and greatness, and rash in embracing whatever seemed to her to have those aspects; likely to seek martyrdom, to make retractations, and then to incur martyrdom after all in a quarter where she had not sought it.",
] };
// the same moment told three ways (written for Atlas)
export const THREE_WAYS = [
  { key: 'obs', name: "Quan sát", text: "The woman set the letter face down on the table. She looked at the window for a long time. Then she picked up her coat and went out, leaving the door open." },
  { key: 'lim', name: "Hạn chế", text: "The woman set the letter face down on the table. She could not read it again; she knew every word. She looked at the window and thought of the harbor, and the ship she had not taken." },
  { key: 'omni', name: "Toàn tri", text: "The woman set the letter face down on the table, not knowing that the man who wrote it was already sorry, or that her sister had read it first. Neither of them would speak of it for twenty years." },
];
// https://www.gutenberg.org/cache/epub/1260/pg1260.txt (chapter 38)
export const JANE = { src: 'Charlotte Brontë, Jane Eyre (1847), chapter 38', paras: [
  "Reader, I married him. A quiet wedding we had: he and I, the parson and clerk, were alone present.",
] };
// https://www.gutenberg.org/cache/epub/64317/pg64317.txt
export const GATSBY = { src: 'F. Scott Fitzgerald, The Great Gatsby (1925), chapter 1', paras: [
  "In my younger and more vulnerable years my father gave me some advice that I’ve been turning over in my mind ever since.",
  "“Whenever you feel like criticizing anyone,” he told me, “just remember that all the people in this world haven’t had the advantages that you’ve had.”",
] };
export const NICK = { src: 'F. Scott Fitzgerald, The Great Gatsby (1925), chapter 3', paras: [
  "Everyone suspects himself of at least one of the cardinal virtues, and this is mine: I am one of the few honest people that I have ever known.",
] };
// https://www.gutenberg.org/cache/epub/2814/pg2814.txt (“Araby”)
export const ARABY = { src: 'James Joyce, “Araby,” Dubliners (1914)', paras: [
  "Every morning I lay on the floor in the front parlour watching her door. The blind was pulled down to within an inch of the sash so that I could not be seen. When she came out on the doorstep my heart leaped. I ran to the hall, seized my books and followed her. I kept her brown figure always in my eye and, when we came near the point at which our ways diverged, I quickened my pace and passed her. This happened morning after morning. I had never spoken to her, except for a few casual words, and yet her name was like a summons to all my foolish blood.",
] };
export const ARABY_END = { src: 'James Joyce, “Araby,” Dubliners (1914), the last sentence', paras: [
  "Gazing up into the darkness I saw myself as a creature driven and derided by vanity; and my eyes burned with anguish and anger.",
] };
// https://www.gutenberg.org/cache/epub/71865/pg71865.txt
export const DALLOWAY = { src: 'Virginia Woolf, Mrs. Dalloway (1925)', paras: [
  "Mrs. Dalloway said she would buy the flowers herself.",
  "For Lucy had her work cut out for her. The doors would be taken off their hinges; Rumpelmayer’s men were coming. And then, thought Clarissa Dalloway, what a morning—fresh as if issued to children on a beach.",
  "What a lark! What a plunge! For so it had always seemed to her, when, with a little squeak of the hinges, which she could hear now, she had burst open the French windows and plunged at Bourton into the open air.",
] };
// https://www.gutenberg.org/cache/epub/158/pg158.txt (volume 3, chapter 7, after Box Hill)
export const EMMA = { src: 'Jane Austen, Emma (1815), volume 3, chapter 7', paras: [
  "She was vexed beyond what could have been expressed—almost beyond what she could conceal. Never had she felt so agitated, mortified, grieved, at any circumstance in her life. She was most forcibly struck. The truth of this representation there was no denying. She felt it at her heart. How could she have been so brutal, so cruel to Miss Bates!",
] };
// https://www.gutenberg.org/cache/epub/1342/pg1342.txt
export const PRIDE = { src: 'Jane Austen, Pride and Prejudice (1813), chapter 1', paras: [
  "It is a truth universally acknowledged, that a single man in possession of a good fortune must be in want of a wife.",
  "However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered as the rightful property of some one or other of their daughters.",
] };
// https://www.gutenberg.org/cache/epub/1952/pg1952.txt (Gutenberg’s text spells it “repellant”)
export const GILMAN = { src: 'Charlotte Perkins Gilman, “The Yellow Wall-Paper” (1892)', paras: [
  "The color is repellant, almost revolting; a smouldering, unclean yellow, strangely faded by the slow-turning sunlight.",
  "It is a dull yet lurid orange in some places, a sickly sulphur tint in others.",
] };
export const GILMAN_PLAIN = { src: 'the same wall described without a view (written for Atlas)', paras: ["The color is a pale yellow, faded in places by the afternoon sun."] };
// https://www.gutenberg.org/cache/epub/1023/pg1023.txt (chapter 1)
export const BLEAK = { src: 'Charles Dickens, Bleak House (1852–53), chapter 1', paras: [
  "Fog everywhere. Fog up the river, where it flows among green aits and meadows; fog down the river, where it rolls defiled among the tiers of shipping and the waterside pollutions of a great (and dirty) city. Fog on the Essex marshes, fog on the Kentish heights. Fog creeping into the cabooses of collier-brigs; fog lying out on the yards and hovering in the rigging of great ships; fog drooping on the gunwales of barges and small boats.",
] };
// https://www.gutenberg.org/cache/epub/4253/pg4253.txt (Dramatic Romances; the poem first printed 1842)
export const DUCHESS = { src: 'Robert Browning, “My Last Duchess” (1842)', lines: [
  "That’s my last Duchess painted on the wall,", "Looking as if she were alive. I call", "That piece a wonder, now: Fra Pandolf’s hands", "Worked busily a day, and there she stands.",
  "Will’t please you sit and look at her? I said", "“Fra Pandolf” by design, for never read", "Strangers like you that pictured countenance,", "The depth and passion of its earnest glance,",
  "But to myself they turned (since none puts by", "the curtain I have drawn for you, but I)", "And seemed as they would ask me, if they durst,", "How such a glance came there; so, not the first",
  "Are you to turn and ask thus. Sir, ’twas not", "Her husband’s presence only, called that spot", "Of joy into the Duchess’ cheek: perhaps", "Fra Pandolf chanced to say “Her mantle laps",
  "Over my lady’s wrist too much,” or “Paint", "Must never hope to reproduce the faint", "Half-flush that dies along her throat”; such stuff", "Was courtesy, she thought, and cause enough",
  "For calling up that spot of joy. She had", "A heart—how shall I say—too soon made glad,", "Too easily impressed; she liked whate’er", "She looked on, and her looks went everywhere.",
  "Sir, ’twas all one! My favour at her breast,", "The dropping of the daylight in the West,", "The bough of cherries some officious fool", "Broke in the orchard for her, the white mule",
  "She rode with round the terrace—all and each", "Would draw from her alike the approving speech,", "Or blush, at least. She thanked men—good! but thanked", "Somehow—I know not how—as if she ranked",
  "My gift of a nine-hundred-years-old name", "With anybody’s gift. Who’d stoop to blame", "This sort of trifling? Even had you skill", "In speech (which I have not) to make your will",
  "Quite clear to such an one, and say, “Just this", "Or that in you disgusts me; here you miss,", "Or there exceed the mark”—and if she let", "Herself be lessoned so, nor plainly set",
  "Her wits to yours, forsooth, and made excuse,", "E’en that would be some stooping; and I choose", "Never to stoop. Oh sir, she smiled, no doubt,", "Whene’er I passed her; but who passed without",
  "Much the same smile? This grew; I gave commands;", "Then all smiles stopped together. There she stands", "As if alive. Will’t please you rise? We’ll meet", "The company below, then. I repeat,",
  "The Count your master’s known munificence", "Is ample warrant that no just pretence", "Of mine for dowry will be disallowed;", "Though his fair daughter’s self, as I avowed",
  "At starting, is my object. Nay, we’ll go", "Together down, sir. Notice Neptune, though,", "Taming a sea-horse, thought a rarity,", "Which Claus of Innsbruck cast in bronze for me!",
] };
// https://www.gutenberg.org/cache/epub/3168/pg3168.txt (Poems of the Past and the Present, 1901; dated 1866)
export const RUINED = { src: 'Thomas Hardy, “The Ruined Maid” (1866; printed 1901)', lines: [
  "“O ’Melia, my dear, this does everything crown!", "Who could have supposed I should meet you in Town?", "And whence such fair garments, such prosperi-ty?”—", "“O didn’t you know I’d been ruined?” said she.",
  "—“You left us in tatters, without shoes or socks,", "Tired of digging potatoes, and spudding up docks;", "And now you’ve gay bracelets and bright feathers three!”—", "“Yes: that’s how we dress when we’re ruined,” said she.",
  "—“At home in the barton you said ‘thee’ and ‘thou,’", "And ‘thik oon,’ and ‘theäs oon,’ and ‘t’other’; but now", "Your talking quite fits ’ee for high compa-ny!”—", "“Some polish is gained with one’s ruin,” said she.",
  "—“Your hands were like paws then, your face blue and bleak,", "But now I’m bewitched by your delicate cheek,", "And your little gloves fit as on any la-dy!”—", "“We never do work when we’re ruined,” said she.",
  "—“You used to call home-life a hag-ridden dream,", "And you’d sigh, and you’d sock; but at present you seem", "To know not of megrims or melancho-ly!”—", "“True. There’s an advantage in ruin,” said she.",
  "—“I wish I had feathers, a fine sweeping gown,", "And a delicate face, and could strut about Town!”—", "“My dear—a raw country girl, such as you be,", "Isn’t equal to that. You ain’t ruined,” said she.",
], stanza: 4 };
// who speaks each line of “The Ruined Maid”: the friend from home asks three lines, ’Melia answers one; in the last
// stanza the friend has two
export const RUINED_WHO = RUINED.lines.map((_, i) => i >= 20 ? (i < 22 ? 'friend' : 'melia') : (i % 4 < 3 ? 'friend' : 'melia'));

// a poem's lines with a 0 at each stanza break, for a leaf
export const poemLens = ({ lines, stanza }) => lines.flatMap((l, i) => stanza && i && i % stanza === 0 ? [0, l.length] : [l.length]);
export const poemRow = ({ stanza }, i) => i + (stanza ? Math.floor(i / stanza) : 0);   // poem line i → its leaf row

// ---------- the opener, 4.A and 4.B: point of view as a cone of sight, knowledge as windows into heads ----------
// The modes in the order the opener cycles them; the 4.B third-person page cycles the last three (the range from
// outside observer to all-knowing).
export const MODES = [
  { key: 'fp', name: "Ngôi thứ nhất", who: "một nhân vật bên trong câu chuyện", sees: "những gì ở trước mặt nó", knows: "tâm trí của chính nó" },
  { key: 'obs', name: "Ngôi thứ ba, quan sát", who: "một người quan sát bên ngoài", sees: "cả cảnh", knows: "không có tâm trí của ai: chỉ những gì thấy và nghe được" },
  { key: 'lim', name: "Ngôi thứ ba, hạn chế", who: "bên ngoài, đi cùng một nhân vật", sees: "những gì nhân vật đó thấy", knows: "tâm trí của một nhân vật" },
  { key: 'omni', name: "Ngôi thứ ba, toàn tri", who: "bên ngoài và ở trên cao", sees: 'everything', knows: "mọi tâm trí, và những gì sắp đến" },
];
export const CAST = 5;   // the characters on the stage, the first of them the one a limited narrator rides with
// the weights of the modes at u through a cycle of the given keys: each held, then eased into the next
export function modeW(u, keys) {
  const n = keys.length, x = u * n, k = Math.floor(x) % n, t = smooth(0.8, 1, x - Math.floor(x)), w = Object.fromEntries(MODES.map(m => [m.key, 0]));
  w[keys[k]] += 1 - t; w[keys[(k + 1) % n]] += t;
  return w;
}
export const CYCLE_ALL = ['fp', 'obs', 'lim', 'omni'], CYCLE_3RD = ['obs', 'lim', 'omni'];

// ---------- 4.A the speaker of a poem: reading “The Man He Killed”, the eye stalls on each dash ----------
// each line takes one beat, plus one more for every dash in it
export const dashes = s => (s.match(/—/g) || []).length;
export const MAN_BEATS = HARDY_MAN.lines.map(l => 1 + dashes(l));
export const MAN_TOTAL = MAN_BEATS.reduce((a, b) => a + b, 0);
// the line being read at u, and how far through it
export function manAt(u) {
  let b = smooth(0.04, 0.9, u) * MAN_TOTAL;
  for (let i = 0; i < MAN_BEATS.length; i++) { if (b < MAN_BEATS[i] || i === MAN_BEATS.length - 1) return { i, t: Math.min(b / MAN_BEATS[i], 1) }; b -= MAN_BEATS[i]; }
}

// ---------- 4.A and 4.B narrative distance: a slider pulling the narrator away from the event ----------
export const DIST = [
  { at: 0, name: "khi nó xảy ra", ex: "một người kể chuyện bên trong khoảnh khắc" },
  { at: 0.45, name: "ngay sau đó", ex: "một cuốn nhật ký, một lá thư gửi về nhà" },
  { at: 1, name: "nhiều năm sau", ex: "Nick Carraway; người đàn ông kể “Araby”" },
];
export const distU = u => smooth(0.08, 0.42, u) * (1 - smooth(0.7, 0.96, u));   // 0 in the event → 1 years away
export const distName = d => d < 0.25 ? DIST[0].name : d < 0.7 ? DIST[1].name : DIST[2].name;
export const DETAILS = 14;   // the small details a close narrator gives; far away, only the shape and a judgment

// ---------- 4.B stream of consciousness: the thought runs on, out to memories and back ----------
export const STREAM = [
  { at: 0.12, text: "“What a lark! What a plunge!”" },
  { at: 0.38, text: "Bourton, năm mười tám tuổi" },
  { at: 0.64, text: "“Musing among the vegetables?”" },
  { at: 0.9, text: "Peter Walsh: vừa từ Ấn Độ về" },
];

// ---------- 4.C tone: marked words push a dial ----------
export const DIAL = ['solemn', 'neutral', 'amused', 'ironic', 'scornful'];   // left to right
export const TONE_WORDS = [
  { word: "truth universally acknowledged", at: 0.12, why: "lời khẳng định trang trọng của một triết gia" },
  { word: "must be in want of a wife", at: 0.55, why: "cái “want” là của những người hàng xóm, không phải của ông" },
  { word: "so well fixed in the minds", at: 0.68, why: "một “truth” chỉ là tin đồn" },
  { word: "rightful property", at: 0.74, why: "người giàu như một giải thưởng để giành lấy" },
];
export const DIAL_START = 0.5;   // before a word is read the needle rests at neutral
export const dialStep = u => Math.min(Math.floor(smooth(0.05, 0.8, u) * TONE_WORDS.length * 1.0001), TONE_WORDS.length);
export const dialAt = u => { const k = dialStep(u), a = k ? TONE_WORDS[k - 1].at : DIAL_START; return u > 0.92 ? DIAL_START + (a - DIAL_START) * (1 - smooth(0.92, 1, u)) : a; };
export const dialName = a => DIAL[Math.min(Math.round(a * (DIAL.length - 1)), DIAL.length - 1)];

// ---------- 4.C diction: the same wall, with and without a view ----------
export const DICTION = { gilman: ['repellant', "almost revolting", 'smouldering', 'unclean', "strangely faded", "sickly sulphur"], plain: ['pale', "faded in places"] };
export const tilesIn = (u, n) => Math.min(Math.floor(smooth(0.05, 0.75, u) * n * 1.0001), n) * (u < 0.94 ? 1 : 0);

// ---------- 4.C syntax: Bleak House’s opening, clause by clause ----------
// clauses: split at each period or semicolon; their length in words; which open on “fog”
export const CLAUSES = BLEAK.paras[0].split(/(?<=[.;])\s+/).map(c => ({ text: c, words: c.split(' ').length, fog: /^fog/i.test(c) }));
export const FOG_OPEN = CLAUSES.filter(c => c.fog).length;
export const FOG_ALL = (BLEAK.paras[0].match(/\bfog\b/gi) || []).length;
export const SENTENCES = BLEAK.paras[0].split(/(?<=\.)\s+/).length;
export const ASIDE = "(and dirty)";
export const clausesIn = u => Math.min(Math.floor(smooth(0.04, 0.7, u) * CLAUSES.length * 1.0001), CLAUSES.length);

// ---------- 4.C what is told and what is left out: “My Last Duchess” line by line ----------
// what the Duke spends each stretch of the poem on (lines, 1-based and inclusive)
export const DUKE = [
  { key: 'portrait', name: "bức chân dung, và ai được xem nó", from: 1, to: 12 },
  { key: 'smiles', name: "những cái đỏ mặt và nụ cười, cho đi quá dễ dàng", from: 13, to: 44 },
  { key: 'commands', name: "“I gave commands”", from: 45, to: 45 },
  { key: 'stands', name: "there she stands, as if alive", from: 46, to: 47 },
  { key: 'dowry', name: "cuộc hôn nhân mới và của hồi môn", from: 48, to: 53 },
  { key: 'neptune', name: "một tác phẩm nghệ thuật khác", from: 54, to: 56 },
];
export const DUKE_LINES = DUKE.map(d => d.to - d.from + 1);
export const dukeAt = u => { const ln = smooth(0.04, 0.8, u) * DUCHESS.lines.length; const k = DUKE.findIndex(d => ln < d.to); return { line: Math.min(Math.floor(ln) + 1, DUCHESS.lines.length), k: k < 0 ? DUKE.length - 1 : k }; };

// ---------- 4.D reliability: what the narrator says against what his telling shows ----------
// the marks of agitation in Poe’s opening paragraph, counted from the text itself
const P0 = POE.paras[0];
export const AGITATION = [
  { key: 'dash', name: "dấu gạch ngang", n: (P0.match(/—/g) || []).length },
  { key: 'bang', name: "dấu chấm than", n: (P0.match(/!/g) || []).length },
  { key: 'ask', name: "câu hỏi", n: (P0.match(/\?/g) || []).length },
];
export const AGIT_N = AGITATION.reduce((a, b) => a + b.n, 0);
export const CLAIM = "how calmly I can tell you the whole story";
export const agitIn = u => Math.min(Math.floor(smooth(0.06, 0.78, u) * AGIT_N * 1.0001), AGIT_N) * (u < 0.94 ? 1 : 0);

// ---------- 4.D two speakers: “The Ruined Maid”, line by line ----------
export const ruinAt = u => Math.min(Math.floor(smooth(0.03, 0.9, u) * RUINED.lines.length), RUINED.lines.length - 1);
export const RUIN_COUNT = { friend: RUINED_WHO.filter(w => w === 'friend').length, melia: RUINED_WHO.filter(w => w === 'melia').length };

// ---------- 4.C a narrator who changes: the boy then, the man now (an illustration, not a measurement) ----------
// x: how far through “Araby” (0 to 1); y: how enchanted the telling is with the girl and the bazaar (0 to 1)
export const BOY = x => x < 0.86 ? 0.35 + 0.55 * smooth(0, 0.5, x) : 0.9 - 0.8 * smooth(0.86, 1, x);
export const MAN = x => 0.3 - 0.12 * smooth(0.86, 1, x);
export const ARABY_MARKS = [
  { x: 0.18, text: "“my foolish blood”" },
  { x: 0.45, text: "“my body was like a harp”" },
  { x: 1, text: "“driven and derided by vanity”" },
];
export const shiftX = u => smooth(0.04, 0.82, u) * (u < 0.94 ? 1 : 1 - smooth(0.94, 1, u));
