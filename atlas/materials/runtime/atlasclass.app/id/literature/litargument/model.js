// Literary argument: every number the pages quote and the figure draws, and the passages the leaves are cut from (so a
// leaf's bars are as long as the real lines). Exam facts are the CED's (AP English Literature and Composition, effective
// Fall 2024: Exam Overview, the free-response descriptions and the scoring guidelines). The 40-minute plan is a
// suggestion, and the pages say so. Each scene reads one clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { arch: 16, claim: 16, defend: 20, para: 18, loop: 20, thesis: 12, path: 18, embed: 18, cohere: 16, clock: 20, prompt: 15, whole: 16, rubric: 24 };
export const STILL = { arch: 11, claim: 13, defend: 17.5, para: 15, loop: 15, thesis: 9, path: 15, embed: 10, cohere: 11, clock: 14, prompt: 12, whole: 12, rubric: 21 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);

// ---------- the exam (CED, Exam Overview and Section I/II) ----------
export const EXAM = { mcq: 55, mcqMin: 60, mcqW: 45, frq: 3, frqMin: 120, frqW: 55, per: 40, lan: [10, 13], points: 6, choices: 4 };
export const LEN = { poem: [100, 400], prose: [600, 800], works: 40 };
// the three rows of every essay's analytic rubric
export const ROWS = [
  { key: 'thesis', name: "Tesis", max: 1, skills: '7.B' },
  { key: 'ec', name: "Bukti dan komentar", max: 4, skills: "7.A, 7.C, 7.D, 7.E" },
  { key: 'soph', name: "Sofistikasi", max: 1, skills: "7.C, 7.D, 7.E" },
];
export const MAX = ROWS.reduce((a, r) => a + r.max, 0);   // 6
// Row B, level by level: what the evidence is and what the commentary does (Q3's wording; Q1 and Q2 add the techniques)
export const EC = [
  { n: 0, ev: "mengulang tesis, mengulang informasi yang diberikan, atau tidak relevan", com: '' },
  { n: 1, ev: "sebagian besar umum", com: "meringkas bukti tetapi tidak menjelaskan bagaimana bukti itu mendukung argumen" },
  { n: 2, ev: "sebagian bukti yang spesifik dan relevan", com: "menjelaskan bagaimana sebagian bukti berkaitan dengan argumen, tetapi tidak ada alur penalaran yang terbentuk, atau alurnya cacat" },
  { n: 3, ev: "bukti spesifik untuk semua klaim dalam alur penalaran", com: "menjelaskan bagaimana sebagian bukti mendukung alur penalaran" },
  { n: 4, ev: "bukti spesifik untuk semua klaim dalam alur penalaran", com: "secara konsisten menjelaskan bagaimana bukti mendukung alur penalaran" },
];
export const SOPH = ["mengidentifikasi dan menjelajahi kompleksitas atau ketegangan", "menempatkan tafsiran dalam konteks yang lebih luas", "memperhitungkan tafsiran alternatif", "gaya yang secara konsisten hidup dan meyakinkan"];
// the rubric figure scores three sample essays (written for Atlas): [thesis, evidence and commentary, sophistication]
export const ESSAYS = [{ name: "Esai A", s: [0, 1, 0] }, { name: "Esai B", s: [1, 2, 0] }, { name: "Esai C", s: [1, 4, 1] }];
export const total = e => e.s.reduce((a, b) => a + b, 0);
export const ESSAY_RUN = RUN.rubric / ESSAYS.length;
export const essayAt = s => { const c = clk(s, 'rubric') % RUN.rubric, k = Math.floor(c / ESSAY_RUN); return { k, u: (c - k * ESSAY_RUN) / ESSAY_RUN }; };
// how many points of each row are lit at u in an essay's turn: the reader scores thesis, then the four levels, then sophistication
export const scored = (e, u) => { const t = smooth(0.08, 0.72, u) * 6; return [Math.min(e.s[0], t >= 0.5 ? 1 : 0), Math.min(e.s[1], Math.max(0, Math.floor(t - 0.5))), Math.min(e.s[2], t >= 5.5 ? 1 : 0)]; };

// ---------- a 40-minute essay (a suggested split; the exam only recommends 40 minutes each) ----------
export const CLOCK = [
  { key: 'read', name: "baca dan beri anotasi", min: 8 },
  { key: 'plan', name: "tesis dan rencana", min: 5 },
  { key: 'write', name: 'write', min: 24 },
  { key: 'revise', name: "baca ulang dan revisi", min: 3 },
];
export const CLOCK_MIN = CLOCK.reduce((a, c) => a + c.min, 0);   // 40
export const clockMin = u => CLOCK_MIN * smooth(0.04, 0.9, u);
export const phaseAt = m => { let t = 0; for (let i = 0; i < CLOCK.length; i++) { t += CLOCK[i].min; if (m < t) return i; } return CLOCK.length - 1; };

// ---------- passages: each line exactly as printed (curly apostrophes); '' is a stanza or paragraph break ----------
// Emily Dickinson, Poems (1890), “The Chariot”: Project Gutenberg #12242
export const CHARIOT = ["Because I could not stop for Death,", "He kindly stopped for me;", "The carriage held but just ourselves", "And Immortality.", '',
  "We slowly drove, he knew no haste,", "And I had put away", "My labor, and my leisure too,", "For his civility.", '',
  "We passed the school where children played,", "Their lessons scarcely done;", "We passed the fields of gazing grain,", "We passed the setting sun.", '',
  "We paused before a house that seemed", "A swelling of the ground;", "The roof was scarcely visible,", "The cornice but a mound.", '',
  "Since then ’t is centuries; but each", "Feels shorter than the day", "I first surmised the horses’ heads", "Were toward eternity."];
// the lines the claim is built from (indices into CHARIOT)
export const CHARIOT_EV = [1, 5, 8, 16];
// Shakespeare, Sonnets (1609), 130 and 73: Project Gutenberg #1041
export const S130 = ["My mistress’ eyes are nothing like the sun;", "Coral is far more red, than her lips red:", "If snow be white, why then her breasts are dun;", "If hairs be wires, black wires grow on her head.",
  "I have seen roses damask’d, red and white,", "But no such roses see I in her cheeks;", "And in some perfumes is there more delight", "Than in the breath that from my mistress reeks.",
  "I love to hear her speak, yet well I know", "That music hath a far more pleasing sound:", "I grant I never saw a goddess go;", "My mistress, when she walks, treads on the ground:",
  "And yet by heaven, I think my love as rare,", "As any she belied with false compare."];
export const S73 = ["That time of year thou mayst in me behold", "When yellow leaves, or none, or few, do hang", "Upon those boughs which shake against the cold,", "Bare ruin’d choirs, where late the sweet birds sang.",
  "In me thou see’st the twilight of such day", "As after sunset fadeth in the west;", "Which by and by black night doth take away,", "Death’s second self, that seals up all in rest.",
  "In me thou see’st the glowing of such fire,", "That on the ashes of his youth doth lie,", "As the death-bed, whereon it must expire,", "Consum’d with that which it was nourish’d by.",
  "This thou perceiv’st, which makes thy love more strong,", "To love that well, which thou must leave ere long."];
export const words = lines => lines.join(' ').split(/\s+/).filter(Boolean).length;
// James Joyce, “Araby”, Dubliners (1914): Project Gutenberg #2814
export const ARABY = ["Her image accompanied me even in places the most hostile to romance. On Saturday evenings when my aunt went marketing I had to go to carry some of the parcels. We walked through the flaring streets, jostled by drunken men and bargaining women, amid the curses of labourers, the shrill litanies of shop-boys who stood on guard by the barrels of pigs’ cheeks, the nasal chanting of street-singers, who sang a <i>come-all-you</i> about O’Donovan Rossa, or a ballad about the troubles in our native land. These noises converged in a single sensation of life for me: I imagined that I bore my chalice safely through a throng of foes. Her name sprang to my lips at moments in strange prayers and praises which I myself did not understand."];
// Kate Chopin, “The Story of an Hour” (1894): the Kate Chopin International Society text, katechopin.org/story-hour/
export const HOUR = ["When she abandoned herself a little whispered word escaped her slightly parted lips. She said it over and over under her breath: “free, free, free!” The vacant stare and the look of terror that had followed it went from her eyes.",
  "She knew that she would weep again when she saw the kind, tender hands folded in death; the face that had never looked save with love upon her, fixed and gray and dead. But she saw beyond that bitter moment a long procession of years to come that would belong to her absolutely.",
  "And yet she had loved him—sometimes. Often she had not. What did it matter!"];
export const HOUR_END = "When the doctors came they said she had died of heart disease—of joy that kills.";
// James Joyce, “Eveline”, Dubliners (1914): Project Gutenberg #2814
export const EVELINE = ["She sat at the window watching the evening invade the avenue. Her head was leaned against the window curtains and in her nostrils was the odour of dusty cretonne. She was tired.",
  "Few people passed. The man out of the last house passed on his way home; she heard his footsteps clacking along the concrete pavement and afterwards crunching on the cinder path before the new red houses. One time there used to be a field there in which they used to play every evening with other people’s children. Then a man from Belfast bought the field and built houses in it—not like their little brown houses but bright brick houses with shining roofs."];

// a prose paragraph broken into leaf lines of about n characters ('' between paragraphs); tags don't count
export function wrap(paras, n = 56) {
  const out = [];
  paras.forEach((p, k) => {
    if (k) out.push('');
    let line = '';
    for (const w of p.replace(/<[^>]+>/g, '').split(' ')) { if (line && (line + ' ' + w).length > n) { out.push(line); line = w; } else line = line ? `${line} ${w}` : w; }
    if (line) out.push(line);
  });
  return out;
}
// the leaf line on which a phrase begins (-1 if it is not there)
export const lineOf = (lines, phrase) => { const at = lines.join(' ').indexOf(phrase); if (at < 0) return -1; let t = 0; for (let i = 0; i < lines.length; i++) { t += lines[i].length + 1; if (t > at) return i; } return -1; };

// ---------- the paragraph (written for Atlas, on “Araby”): each sentence's role and length ----------
export const PARA = [
  { role: 'claim', t: "In “Araby,” the boy turns an ordinary errand into a sacred quest, and the gap between the two is the story’s first hint that his love is a fantasy." },
  { role: 'evidence', t: "Carrying his aunt’s parcels through “the flaring streets,” he imagines that he bears his “chalice safely through a throng of foes.”" },
  { role: 'commentary', t: "The chalice, a vessel from the Mass, makes the girl an object of worship, and the market’s “curses” and “litanies” become the trials of a knight." },
  { role: 'commentary', t: "Because the vision is his alone, nothing in the street confirms it; Joyce lets the boy’s grand words outrun what is actually happening." },
  { role: 'evidence', t: "Even her name comes to him in “strange prayers and praises” that he himself “did not understand.”" },
  { role: 'commentary', t: "A devotion he cannot explain is one he has invented, so the paragraph prepares for the ending, where he sees himself as “driven and derided by vanity.”" },
];

// ---------- 7.B four statements tested against Sonnet 130 ----------
export const STATEMENTS = [
  { key: 'fact', t: "The poem is a sonnet of fourteen lines.", verdict: "benar, tetapi tak ada yang diperdebatkan" },
  { key: 'taste', t: "This is the best love poem in English.", verdict: "selera: tak ada baris yang dapat mengujinya" },
  { key: 'wrong', t: "The speaker finds his mistress ugly and wants to leave her.", verdict: "kuplet membantahnya" },
  { key: 'claim', t: "By refusing the usual comparisons, the speaker makes a truer compliment than the poets he mocks.", verdict: "dapat dipertahankan: baris 1–12 dan kuplet mendukungnya" },
];
export const STATE_RUN = RUN.defend / STATEMENTS.length;
export const stateAt = s => { const c = clk(s, 'defend') % RUN.defend, k = Math.floor(c / STATE_RUN); return { k, u: (c - k * STATE_RUN) / STATE_RUN }; };

// ---------- 7.D the recursive loop: a first reading, evidence that resists it, a revised one ----------
export const READINGS = ["Louise does not mourn her husband: she is glad he is dead.", "Louise grieves him and still feels free: the hour lets her have both."];
export const loopU = u => ({ up: smooth(0.04, 0.34, u), test: smooth(0.4, 0.56, u), turn: smooth(0.56, 0.68, u), back: smooth(0.7, 0.9, u), out: smooth(0.94, 1, u) });

// ---------- 7.B a device-list thesis against one that previews a line of reasoning (Hamlet) ----------
export const THESES = {
  list: { t: "Shakespeare uses imagery, diction and tone to show Hamlet’s feelings.", legs: ['imagery', 'diction', 'tone'] },
  line: { t: "Hamlet’s disgust with the world begins as grief for his father but hardens, in the image of an “unweeded garden,” into a judgment that everything living is corrupt.", legs: ["duka: “weary, stale, flat”", "dunia sebagai kebun yang menghasilkan biji", "penilaian atas seluruh alam"] },
};

// ---------- 7.C a line of reasoning through “Young Goodman Brown” ----------
export const PATH = [
  { at: "awal", ev: "pita merah muda", claim: "Faith is both a wife and a belief, and Brown leaves both at the door." },
  { at: "hutan", ev: "“My Faith is gone!”", claim: "Losing the ribbon, he decides that all goodness was false." },
  { at: "akhir", ev: "“his dying hour was gloom”", claim: "Whether or not the meeting was a dream, his distrust ruins the life that follows." },
];
export const THESIS_YGB = "Hawthorne suggests that a faith which cannot survive the sight of sin was never strong enough to save Brown.";

// ---------- 7.D six purposes of evidence (LAN-1.H), cycling in the embed scene ----------
export const USES = [
  { key: 'illustrate', how: "menunjukkan klaim bekerja dalam satu momen" },
  { key: 'clarify', how: "membuat klaim yang samar menjadi tepat" },
  { key: 'exemplify', how: "memberi satu contoh dari sebuah pola" },
  { key: 'associate', how: "menghubungkan dua bagian teks" },
  { key: 'amplify', how: "menambah bobot atau intensitas pada sebuah poin" },
  { key: 'qualify', how: "membatasi atau memperumit sebuah klaim" },
];
export const USE_RUN = RUN.embed / USES.length;
export const useAt = s => Math.floor((clk(s, 'embed') % RUN.embed) / USE_RUN);

// ---------- 7.E coordination and subordination; three transitions between paragraphs ----------
export const COORD = ["I was benevolent and good;", "misery made me a fiend."];
export const SUBORD = { main: "Victor menolaknya", sub: "Although the creature asks only for justice," };
export const TRANS = ["Yet", "As a result,"];
export const PUNCT = [
  { mark: ';', name: "titik koma", does: "menggabungkan dua gagasan lengkap yang seimbang" },
  { mark: ':', name: "titik dua", does: "menunjuk ke depan: yang mengikutinya menjelaskan atau mendaftar" },
  { mark: '—', name: "tanda pisah", does: "menandai sisipan atau pergantian arah yang tajam" },
];

// ---------- the essay prompts (stable wording, CED): fixed parts, and the parts that change each year ----------
export const PROMPT = [
  { fixed: false, t: "[pengarang, teks, tahun]" }, { fixed: true, t: "In this passage," }, { fixed: false, t: "[apa yang dibahas bagian teks]" },
  { fixed: true, t: "Read the passage carefully. Then, in a well-written essay, analyze how", fig: "Read … analyze how" }, { fixed: false, t: '[author]' },
  { fixed: true, t: "uses literary elements and techniques to" }, { fixed: false, t: "[menyampaikan/menggambarkan/mengembangkan aspek yang kompleks]" },
];

// ---------- Q3: the work as a whole (Frankenstein, 1818) ----------
export const WHOLE = [
  { at: 0.12, name: "penciptaan", ev: "“breathless horror and disgust”" },
  { at: 0.5, name: "permohonan si makhluk", ev: "“misery made me a fiend”" },
  { at: 0.9, name: "pengejaran ke utara", ev: "pencipta dan ciptaan, masing-masing sendirian" },
];
export const wholeU = u => ({ walk: smooth(0.04, 0.4, u), tie: smooth(0.46, 0.8, u), out: smooth(0.92, 1, u) });

// ---------- the opener: the argument as architecture ----------
export const archU = u => ({ ev: smooth(0.02, 0.22, u), pillars: smooth(0.22, 0.32, u), mortar: smooth(0.32, 0.44, u), slab: smooth(0.44, 0.56, u), out: smooth(0.94, 1, u) });
export const WOBBLE = 4;   // wobbles of the bare pillar per run; divides RUN.arch
