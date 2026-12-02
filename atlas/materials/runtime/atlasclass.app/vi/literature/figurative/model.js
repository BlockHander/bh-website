// Figurative language: every passage the pages quote and the figure draws (the leaves' bars are these lines, as
// long as the real ones), the traits each comparison carries, and the clock of every scene. Passages are public
// domain, copied from the Project Gutenberg texts named beside each (spelling as there; Gutenberg's -- set as —),
// and Hughes's 1922 poem from poets.org. Each scene reads one clock (seconds); with reduced motion each holds its
// own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { meta: 24, lit: 16, conn: 16, fork: 18, echo: 20, senses: 21, pattern: 18, ctx: 18, scale: 12, pers: 20, chain: 24, allu: 20, sym: 20, motif: 20, s73: 18 };
export const STILL = { meta: 19, lit: 12, conn: 12.5, fork: 14, echo: 16.5, senses: 18.5, pattern: 15.5, ctx: 15, scale: 4.5, pers: 8, chain: 14, allu: 15, sym: 17, motif: 17, s73: 15.5 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a phase that rises over [a, b] and drops back over the run's last tenth, so every loop closes
export const held = (u, a, b) => smooth(a, b, u) * (1 - smooth(0.9, 0.99, u));

// ---------- the passages ('' is a stanza break) ----------
// https://www.gutenberg.org/ebooks/12242 (Poems, Second Series, 1891)
export const HOPE = ["Hope is the thing with feathers", "That perches in the soul,", "And sings the tune without the words,", "And never stops at all,", '',
  "And sweetest in the gale is heard;", "And sore must be the storm", "That could abash the little bird", "That kept so many warm."];
// same book, Poems, First Series (1890), “The Chariot”
export const CHARIOT = ["Because I could not stop for Death,", "He kindly stopped for me;", "The carriage held but just ourselves", "And Immortality.", '',
  "We slowly drove, he knew no haste,", "And I had put away", "My labor, and my leisure too,", "For his civility."];
// https://www.gutenberg.org/ebooks/1934 (Songs of Innocence and of Experience, 1794; modernized spelling)
export const LONDON = ["I wander through each chartered street,", "Near where the chartered Thames does flow,", "A mark in every face I meet,", "Marks of weakness, marks of woe.", '',
  "In every cry of every man,", "In every infant’s cry of fear,", "In every voice, in every ban,", "The mind-forged manacles I hear:"];
// https://www.gutenberg.org/ebooks/1034 (Poems, 1920)
export const OWEN = ["Bent double, like old beggars under sacks,", "Knock-kneed, coughing like hags, we cursed through sludge,", "Till on the haunting flares we turned our backs,", "And towards our distant rest began to trudge.",
  "Men marched asleep. Many had lost their boots,", "But limped on, blood-shod. All went lame, all blind;", "Drunk with fatigue; deaf even to the hoots", "Of gas-shells dropping softly behind.", '',
  "Gas! GAS! Quick, boys!—An ecstasy of fumbling", "Fitting the clumsy helmets just in time,", "But someone still was yelling out and stumbling", "And flound’ring like a man in fire or lime.—",
  "Dim through the misty panes and thick green light,", "As under a green sea, I saw him drowning."];
// https://www.gutenberg.org/ebooks/23684 (Poems Published in 1820)
export const AUTUMN = ["Season of mists and mellow fruitfulness,", "Close bosom-friend of the maturing sun;", "Conspiring with him how to load and bless", "With fruit the vines that round the thatch-eves run;",
  "To bend with apples the moss’d cottage-trees,", "And fill all fruit with ripeness to the core;", "To swell the gourd, and plump the hazel shells", "With a sweet kernel; to set budding more,",
  "And still more, later flowers for the bees,", "Until they think warm days will never cease,", "For Summer has o’er-brimm’d their clammy cells."];
export const NIGHT1 = ["My heart aches, and a drowsy numbness pains", "My sense, as though of hemlock I had drunk,", "Or emptied some dull opiate to the drains", "One minute past, and Lethe-wards had sunk:"];
export const NIGHT7 = ["Thou wast not born for death, immortal Bird!", "No hungry generations tread thee down;", "The voice I hear this passing night was heard", "In ancient days by emperor and clown:",
  "Perhaps the self-same song that found a path", "Through the sad heart of Ruth, when, sick for home,", "She stood in tears amid the alien corn;"];
// https://www.gutenberg.org/ebooks/1279 (Poems and Songs of Robert Burns; the song 1794)
export const BURNS = ["O my Luve’s like a red, red rose,", "That’s newly sprung in June:", "O my Luve’s like the melodie,", "That’s sweetly play’d in tune.", '',
  "As fair art thou, my bonie lass,", "So deep in luve am I;", "And I will luve thee still, my dear,", "Till a’ the seas gang dry.", '',
  "Till a’ the seas gang dry, my dear,", "And the rocks melt wi’ the sun;", "And I will luve thee still, my dear,", "While the sands o’ life shall run."];
// https://www.gutenberg.org/ebooks/1041 (Shakespeare’s Sonnets, 1609)
export const S18 = ["Shall I compare thee to a summer’s day?", "Thou art more lovely and more temperate:", "Rough winds do shake the darling buds of May,", "And summer’s lease hath all too short a date:",
  "Sometime too hot the eye of heaven shines,", "And often is his gold complexion dimm’d,", "And every fair from fair sometime declines,", "By chance, or nature’s changing course untrimm’d:",
  "But thy eternal summer shall not fade,", "Nor lose possession of that fair thou ow’st,", "Nor shall death brag thou wander’st in his shade,", "When in eternal lines to time thou grow’st,",
  "So long as men can breathe, or eyes can see,", "So long lives this, and this gives life to thee."];
export const S73 = ["That time of year thou mayst in me behold", "When yellow leaves, or none, or few, do hang", "Upon those boughs which shake against the cold,", "Bare ruin’d choirs, where late the sweet birds sang.",
  "In me thou see’st the twilight of such day", "As after sunset fadeth in the west;", "Which by and by black night doth take away,", "Death’s second self, that seals up all in rest.",
  "In me thou see’st the glowing of such fire,", "That on the ashes of his youth doth lie,", "As the death-bed, whereon it must expire,", "Consum’d with that which it was nourish’d by.",
  "This thou perceiv’st, which makes thy love more strong,", "To love that well, which thou must leave ere long."];
export const S130 = ["My mistress’ eyes are nothing like the sun;", "I grant I never saw a goddess go;", "My mistress, when she walks, treads on the ground:", "And yet by heaven, I think my love as rare,", "As any she belied with false compare."];
export const S130_AT = [1, 11, 12, 13, 14];      // their line numbers in the sonnet
// https://www.gutenberg.org/ebooks/48688 (Grierson’s edition, old spelling; the poem 1633)
export const DONNE = ["As virtuous men passe mildly away,", "And whisper to their soules, to goe,", "Whilst some of their sad friends doe say,", "The breath goes now, and some say, no:", '',
  "So let us melt, and make no noise,", "No teare-floods, nor sigh-tempests move,", "T’were prophanation of our joyes", "To tell the layetie our love.", '',
  "Moving of th’earth brings harmes and feares,", "Men reckon what it did and meant,", "But trepidation of the spheares,", "Though greater farre, is innocent.", '',
  "Dull sublunary lovers love", "(Whose soule is sense) cannot admit", "Absence, because it doth remove", "Those things which elemented it.", '',
  "But we by a love, so much refin’d,", "That our selves know not what it is,", "Inter-assured of the mind,", "Care lesse, eyes, lips, and hands to misse.", '',
  "Our two soules therefore, which are one,", "Though I must goe, endure not yet", "A breach, but an expansion,", "Like gold to ayery thinnesse beate.", '',
  "If they be two, they are two so", "As stiffe twin compasses are two,", "Thy soule the fixt foot, makes no show", "To move, but doth, if the’other doe.", '',
  "And though it in the center sit,", "Yet when the other far doth rome,", "It leanes, and hearkens after it,", "And growes erect, as that comes home.", '',
  "Such wilt thou be to mee, who must", "Like th’other foot, obliquely runne;", "Thy firmnes makes my circle just,", "And makes me end, where I begunne."];
// https://poets.org/poem/mother-son (The Crisis, December 1922)
export const HUGHES = ["Well, son, I’ll tell you:", "Life for me ain’t been no crystal stair.", "It’s had tacks in it,", "And splinters,", "And boards torn up,", "And places with no carpet on the floor—", 'Bare;',
  "But all the time", "I’se been a’climbin’ on,", "And reachin’ landin’s,", "And turnin’ corners,", "And sometimes goin’ in the dark,", "Where there ain’t been no light."];
// https://www.gutenberg.org/ebooks/29345 (Mountain Interval, 1916)
export const FROST = ["I shall be telling this with a sigh", "Somewhere ages and ages hence:", "Two roads diverged in a wood, and I—", "I took the one less traveled by,", "And that has made all the difference."];
// https://www.gutenberg.org/ebooks/512 (Mosses from an Old Manse, 1846; the story 1835): the lines as Gutenberg wraps them
export const YGB = ["The cry of grief, rage, and terror was yet piercing the night, when the", "unhappy husband held his breath for a response. There was a scream,", "drowned immediately in a louder murmur of voices, fading into far-off",
  "laughter, as the dark cloud swept away, leaving the clear and silent", "sky above Goodman Brown. But something fluttered lightly down through", "the air and caught on the branch of a tree. The young man seized it,", "and beheld a pink ribbon.", '',
  "“My Faith is gone!” cried he, after one stupefied moment. “There is no", "good on earth; and sin is but a name. Come, devil; for to thee is this", "world given.”"];
// the story's 73 paragraphs, by length in characters (the same Gutenberg text), and those that mention the ribbons
export const YGB_PARAS = [349, 346, 312, 104, 113, 227, 408, 575, 187, 255, 147, 160, 1007, 145, 210, 203, 325, 655, 283, 378, 414, 203, 145, 176, 183, 265, 301, 91, 429, 41, 116, 426, 94, 350, 121, 424, 117,
  699, 265, 189, 786, 1044, 435, 165, 564, 98, 1178, 204, 443, 155, 785, 64, 220, 1214, 775, 53, 1481, 91, 1060, 99, 873, 163, 151, 1338, 160, 429, 77, 721, 82, 334, 1114, 95, 1234];
export const RIBBONS = [
  { p: 0, words: "những dải ruy băng hồng trên mũ của cô", means: "Faith ở nhà: một người vợ trẻ" },
  { p: 3, words: "said Faith, với những dải ruy băng hồng", means: "“God bless you!”" },
  { p: 5, words: "dù có những dải ruy băng hồng", means: "u sầu, khi anh rời đi" },
  { p: 48, words: "and beheld a pink ribbon", means: "“My Faith is gone!”" },
  { p: 70, words: "Faith, với những dải ruy băng hồng", means: "vui vẻ; anh đi qua mà không chào" },
];
// https://www.gutenberg.org/ebooks/46 (A Christmas Carol, 1843)
export const CAROL = "Oh! But he was a tight-fisted hand at the grind-stone, Scrooge! a squeezing, wrenching, grasping, scraping, clutching, covetous, old sinner! Hard and sharp as flint, from which no steel had ever struck out generous fire; secret, and self-contained, and solitary as an oyster.";
// https://www.gutenberg.org/ebooks/98 (A Tale of Two Cities, 1859)
export const CITIES = "It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness, it was the epoch of belief, it was the epoch of incredulity, it was the season of Light, it was the season of Darkness, it was the spring of hope, it was the winter of despair, we had everything before us, we had nothing before us …";
// https://www.gutenberg.org/ebooks/25344 (The Scarlet Letter, 1850): what the letter is called as the novel goes on
export const LETTER = [
  { ch: 2, words: "fantastic flourishes of gold-thread", means: "fantastic flourishes of gold-thread" },
  { ch: 12, words: "một vật trang trí", means: "Angel" },
  { ch: 13, words: "Her breast, with its badge of shame", means: 'shame' },
  { ch: 13, words: "They said that it meant Able", means: "Able" },
  { ch: 24, words: "looked upon with awe, yet with reverence too", means: 'reverence' },
];
export const CHAPTERS = 24;
// https://www.gutenberg.org/ebooks/64317 (The Great Gatsby, 1925)
export const GATSBY = [
  { ch: 1, words: "a single green light, minute and far away, that might have been the end of a dock" },
  { ch: 5, words: "Now it was again a green light on a dock. His count of enchanted objects had diminished by one." },
  { ch: 9, words: "Gatsby believed in the green light, the orgiastic future that year by year recedes before us." },
];

// ---------- 5.A the literal and the figurative: context swings the reading ----------
export const LIT = { line: 0, cues: [1, 2, 3], literal: "một con chim", figurative: "hy vọng, một cảm xúc" };
export const litU = u => ({ mark: held(u, 0.04, 0.14), cue: LIT.cues.map((_, i) => held(u, 0.2 + 0.15 * i, 0.3 + 0.15 * i)), swing: held(u, 0.2, 0.68) });

// ---------- 5.A one word, many meanings ----------
export const CONN = { word: 'chartered', lines: [0, 1], core: "được cấp hiến chương (charter): quyền được pháp luật trao", rings: ["được cấp phép, đặc quyền của một số ít người", "bị sở hữu và cho thuê để kiếm lời", "được vẽ bản đồ và vạch ranh giới", "đến cả dòng sông"] };
export const connU = u => CONN.rings.map((_, i) => held(u, 0.12 + 0.17 * i, 0.24 + 0.17 * i));

// ---------- 5.B a referent with two antecedents ----------
export const FORK = { line: 8, it: 5, a: "Faith, vợ anh", b: "niềm tin (faith): đức tin của anh vào điều thiện" };
export const forkU = u => ({ it: held(u, 0.02, 0.12) * (1 - smooth(0.2, 0.26, u)), a: smooth(0.24, 0.42, u) * (1 - smooth(0.46, 0.52, u)) + smooth(0.72, 0.84, u) * (1 - smooth(0.9, 0.99, u)), b: smooth(0.5, 0.66, u) * (1 - smooth(0.9, 0.99, u)) });
export const forkStep = u => u < 0.22 ? "“seized it”: một tiền ngữ, “something”" : u < 0.48 ? "“My Faith”: vợ anh?" : u < 0.72 ? "… hay đức tin của anh?" : "cả hai cùng lúc";

// ---------- 5.B repetition and alliteration, counted from the lines themselves ----------
const at = (lines, re) => lines.flatMap((l, i) => (l.match(re) || []).map(() => i));
export const EVERY = at(LONDON, /\bevery\b/gi), MWORDS = at(LONDON, /\bm[a-z-]*/gi);
export const N_EVERY = EVERY.length, N_M = MWORDS.length;
export const echoU = u => ({ every: Math.floor(smooth(0.04, 0.44, u) * (N_EVERY + 0.999)), m: Math.floor(smooth(0.5, 0.86, u) * (N_M + 0.999)), out: smooth(0.92, 1, u) });

// ---------- 5.D the senses in Owen’s first two stanzas (the leaf’s line indices, stanza break included) ----------
export const SENSES = ['sight', 'sound', 'body'];
export const OWEN_SENSE = { 0: 'body', 1: 'sound', 2: 'sight', 3: 'body', 4: 'body', 5: 'body', 6: 'sound', 7: 'sound', 9: 'sound', 10: 'body', 11: 'sound', 12: 'body', 13: 'sight', 14: 'sight' };
export const SENSE_LINES = Object.keys(OWEN_SENSE).map(Number);
export const senseN = s => SENSE_LINES.filter(i => OWEN_SENSE[i] === s).length;
export const sensesU = u => smooth(0.03, 0.82, u) * SENSE_LINES.length;

// ---------- 5.D one pattern of images: fullness ----------
export const FULL = [0, 2, 3, 4, 5, 6, 7, 8, 10];        // lines of the first stanza with an image of ripeness or plenty
export const patternU = u => smooth(0.04, 0.8, u) * FULL.length;

// ---------- 6.A, 6.B a comparison: traits carry from the comparison subject to the main subject, or stay ----------
export const META = {
  s18: { main: 'thee', comp: "a summer’s day", traits: [['lovely', 1], ['temperate', 1], ['fair', 1], ["rough winds", 0], ["too short a lease", 0], ["too hot", 0], ['fades', 0]] },
  burns: { main: "my Luve", comp: "a red, red rose", traits: [["red: passion", 1], ["newly sprung: fresh", 1], ['beautiful', 1], ['thorns', 0], ["rễ trong đất", 0], ["héo vào tháng Bảy", 0]] },
};
export const TRAIT_MAX = Math.max(...Object.values(META).map(m => m.traits.length));
// trait i leaves at 0.08 + 0.1 i and lands 0.14 later
export const traitU = (u, i) => smooth(0.08 + 0.1 * i, 0.22 + 0.1 * i, u);
export const traitOut = u => smooth(0.92, 1, u);

// ---------- 6.B context decides: Hughes’s crystal stair ----------
export const CTX = { comp: "một cầu thang pha lê", main: "cuộc đời đối với tôi", lines: [2, 3, 4, 5], traits: [["nhẵn, bóng loáng", 1], ["lộng lẫy, đắt tiền", 1], ['fragile', 0], ["trong như thủy tinh", 0]] };
export const ctxU = u => ({ lines: CTX.lines.map((_, i) => held(u, 0.04 + 0.07 * i, 0.1 + 0.07 * i)), t: CTX.traits.map((_, i) => smooth(0.4 + 0.1 * i, 0.52 + 0.1 * i, u)), out: smooth(0.92, 1, u) });

// ---------- 5.B hyperbole and understatement: a trait made larger or smaller than the plain fact ----------
export const SCALE = { up: 3.2, down: 0.28 };
export const scaleW = u => Math.sin(Math.PI * smooth(0.06, 0.94, u)) ** 2;     // 0 → 1 → 0, closing on itself

// ---------- 6.C personification, and its reverse ----------
export const DEATH = ['kindly', "stopped for me", "knew no haste", 'civility'];
export const SCROOGE = ['flint', 'oyster'];
export const persU = u => ({ d: DEATH.map((_, i) => smooth(0.05 + 0.08 * i, 0.13 + 0.08 * i, u)), s: SCROOGE.map((_, i) => smooth(0.52 + 0.12 * i, 0.62 + 0.12 * i, u)), out: smooth(0.92, 1, u) });

// ---------- 6.B the conceit: Donne’s compass (leaf line indices, stanza breaks counted) ----------
export const COMPASS = [
  { lines: [30, 31, 32, 33], words: "stiffe twin compasses", u: 0.06 },
  { lines: [35, 36, 37, 38], words: "It leanes, and hearkens after it", u: 0.3 },
  { lines: [40, 41, 42, 43], words: "Thy firmnes makes my circle just", u: 0.58 },
];
export const chainU = u => ({ open: smooth(0.06, 0.26, u) * (1 - smooth(0.82, 0.96, u)), turn: smooth(0.3, 0.8, u), stage: COMPASS.filter(c => u >= c.u).length - 1 });
export const chainStep = u => u < 0.28 ? "hai tâm hồn: hai chân của cùng một chiếc compa" : u < 0.56 ? "chân cố định nghiêng theo chân đang lang thang" : u < 0.82 ? "sự vững vàng của nàng làm vòng tròn của chàng chính xác" : "chàng kết thúc ở nơi chàng bắt đầu";

// ---------- 6.D allusion: a word that opens onto something outside the text ----------
export const SOURCES = ['myth', 'scripture', "nghệ thuật và âm nhạc", 'history'];
export const ALLU = [
  { leaf: 3, src: 0, words: 'Lethe-wards', brings: ["dòng sông của sự lãng quên", "âm phủ"] },
  { leaf: 10, src: 1, words: "trái tim buồn của Ruth", brings: ['exile', 'homesickness', 'loyalty'] },
];
export const alluU = u => ALLU.map((_, i) => ({ thread: i ? held(u, 0.48, 0.58) : smooth(0.06, 0.16, u) * (1 - smooth(0.44, 0.5, u)), back: smooth(0.18 + 0.42 * i, 0.4 + 0.42 * i, u) * (1 - smooth(0.92, 1, u)) }));

// ---------- 5.C the symbol: a label stack that grows chapter by chapter ----------
export const symCh = u => 1 + smooth(0.04, 0.84, u) * (CHAPTERS - 1);
export const symN = u => LETTER.filter(l => l.ch <= symCh(u)).length;

// ---------- 5.C the motif: the ribbons recurring through the story ----------
export const motifP = u => smooth(0.04, 0.86, u) * (YGB_PARAS.length - 1);
export const motifN = u => RIBBONS.filter(r => r.p <= motifP(u)).length;

// ---------- 6.B three comparisons in one sonnet, each a shorter span ----------
export const S73_IMG = [
  { lines: [0, 1, 2, 3], comp: "mùa thu: sự kết thúc của một năm", span: 1 },
  { lines: [4, 5, 6, 7], comp: "hoàng hôn: sự kết thúc của một ngày", span: 0.55 },
  { lines: [8, 9, 10, 11], comp: "than hồng: sự kết thúc của một ngọn lửa", span: 0.25 },
];
export const s73U = u => ({ img: S73_IMG.map((_, i) => smooth(0.05 + 0.24 * i, 0.22 + 0.24 * i, u)), couplet: smooth(0.78, 0.86, u), out: smooth(0.93, 1, u) });

