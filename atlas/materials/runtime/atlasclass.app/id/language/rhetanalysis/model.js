// The rhetorical analysis essay: every number and every line of text the pages quote and the figure draws.
// The passage is the opening of Franklin D. Roosevelt's first inaugural address (March 4, 1933), a US government work,
// verbatim from the printed text in Inaugural Addresses of the Presidents (Senate Document 101-10) as the Avalon Project
// gives it: https://avalon.law.yale.edu/20th_century/froos1.asp (typewriter quotes and '--' set as ’ and —).
// The prompt, theses, paragraphs and the sample essay are written for Atlas and say so on the page.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { strip: 25, prompt: 16, situation: 16, thesis: 18, organize: 16, evidence: 14, chain: 16, bands: 20, tension: 16, essay: 18, score: 18, traps: 20 };
export const STILL = { strip: 12, prompt: 11, situation: 6, thesis: 15, organize: 5, evidence: 4.5, chain: 13, bands: 18, tension: 8, essay: 9, score: 16, traps: 6 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run split into n equal beats: which beat, and how far through it
export const beat = (s, key, n) => { const u = U(s, key) * n, k = Math.min(Math.floor(u), n - 1); return { k, u: u - k }; };

// ---------- the exam (CED pp. 107–111; scoring rubric effective Fall 2019) ----------
export const EXAM = { words: [600, 800], minutes: 40, section: "2 jam, 15 menit", reading: 15, weight: 55, points: 6 };
export const ROWS = [
  { key: 'A', name: "Tesis", max: 1 },
  { key: 'B', name: "Bukti dan komentar", max: 4 },
  { key: 'C', name: "Sofistikasi", max: 1 },
];
// one way to spend the recommended forty minutes (a suggestion, not a rule)
export const PACE = [["baca bacaan dua kali dan beri tanda", 12], ["rencana: tesis dan urutan klaim", 3], ['write', 25]];
export const PROMPT_STABLE ="Read the passage carefully. Write an essay that analyzes the rhetorical choices [the writer] makes to [develop/achieve/convey] [his/her] [argument . . . /purpose . . . /message . . .].";
export const PROMPT_TASKS = [
  "Jawab soal dengan sebuah tesis yang menganalisis pilihan retoris penulis.",
  "Pilih dan gunakan bukti untuk mendukung alur penalaranmu.",
  "Jelaskan bagaimana bukti mendukung alur penalaranmu.",
  "Tunjukkan pemahaman tentang situasi retoris.",
  "Gunakan tata bahasa dan tanda baca yang tepat dalam menyampaikan argumenmu.",
];

// ---------- the passage: 34 sentences in 9 paragraphs ----------
const P = [
  ["I am certain that my fellow Americans expect that on my induction into the Presidency I will address them with a candor and a decision which the present situation of our Nation impels.",
    "This is preeminently the time to speak the truth, the whole truth, frankly and boldly.",
    "Nor need we shrink from honestly facing conditions in our country today.",
    "This great Nation will endure as it has endured, will revive and will prosper.",
    "So, first of all, let me assert my firm belief that the only thing we have to fear is fear itself—nameless, unreasoning, unjustified terror which paralyzes needed efforts to convert retreat into advance.",
    "In every dark hour of our national life a leadership of frankness and vigor has met with that understanding and support of the people themselves which is essential to victory.",
    "I am convinced that you will again give that support to leadership in these critical days."],
  ["In such a spirit on my part and on yours we face our common difficulties.",
    "They concern, thank God, only material things.",
    "Values have shrunken to fantastic levels; taxes have risen; our ability to pay has fallen; government of all kinds is faced by serious curtailment of income; the means of exchange are frozen in the currents of trade; the withered leaves of industrial enterprise lie on every side; farmers find no markets for their produce; the savings of many years in thousands of families are gone."],
  ["More important, a host of unemployed citizens face the grim problem of existence, and an equally great number toil with little return.",
    "Only a foolish optimist can deny the dark realities of the moment."],
  ["Yet our distress comes from no failure of substance.",
    "We are stricken by no plague of locusts.",
    "Compared with the perils which our forefathers conquered because they believed and were not afraid, we have still much to be thankful for.",
    "Nature still offers her bounty and human efforts have multiplied it.",
    "Plenty is at our doorstep, but a generous use of it languishes in the very sight of the supply.",
    "Primarily this is because the rulers of the exchange of mankind’s goods have failed, through their own stubbornness and their own incompetence, have admitted their failure, and abdicated.",
    "Practices of the unscrupulous money changers stand indicted in the court of public opinion, rejected by the hearts and minds of men."],
  ["True they have tried, but their efforts have been cast in the pattern of an outworn tradition.",
    "Faced by failure of credit they have proposed only the lending of more money.",
    "Stripped of the lure of profit by which to induce our people to follow their false leadership, they have resorted to exhortations, pleading tearfully for restored confidence.",
    "They know only the rules of a generation of self-seekers.",
    "They have no vision, and when there is no vision the people perish."],
  ["The money changers have fled from their high seats in the temple of our civilization.",
    "We may now restore that temple to the ancient truths.",
    "The measure of the restoration lies in the extent to which we apply social values more noble than mere monetary profit."],
  ["Happiness lies not in the mere possession of money; it lies in the joy of achievement, in the thrill of creative effort.",
    "The joy and moral stimulation of work no longer must be forgotten in the mad chase of evanescent profits.",
    "These dark days will be worth all they cost us if they teach us that our true destiny is not to be ministered unto but to minister to ourselves and to our fellow men."],
  ["Recognition of the falsity of material wealth as the standard of success goes hand in hand with the abandonment of the false belief that public office and high political position are to be valued only by the standards of pride of place and personal profit; and there must be an end to a conduct in banking and in business which too often has given to a sacred trust the likeness of callous and selfish wrongdoing.",
    "Small wonder that confidence languishes, for it thrives only on honesty, on honor, on the sacredness of obligations, on faithful protection, on unselfish performance; without them it cannot live."],
  ["Restoration calls, however, not for changes in ethics alone.",
    "This Nation asks for action, and action now."],
];
// SENT[n - 1] = { n, p, text }: sentence n (from 1), in paragraph p (from 0)
export const SENT = P.flatMap((ss, p) => ss.map(text => ({ p, text }))).map((s, i) => ({ n: i + 1, ...s }));
export const sent = n => SENT[n - 1].text;
export const WORDS = SENT.reduce((a, s) => a + s.text.split(/\s+/).length, 0);   // 717
export const PARAS = P.length;
// later in the same address (same source), for context the excerpt prepares
export const LATER = { power: "broad Executive power to wage a war against the emergency", act: "We must act and act quickly." };
export const LOSSES = sent(10).split(';').length;   // the clauses of the catalog of losses: 8

// the passage as a page of text: rows of up to CPR characters, sentences running on, each paragraph on a new indented row.
// SEG: [{ n, row, c0, c1 }] the stretch of each row that sentence n covers, in characters
export const CPR = 92, INDENT = 5;
export const SEG = [];
{
  let row = -1, col = 0, para = -1;
  for (const s of SENT) {
    if (s.p !== para) { para = s.p; row++; col = INDENT; }
    let left = s.text.length + 1;
    while (left > 0) {
      const take = Math.min(left, CPR - col);
      SEG.push({ n: s.n, row, c0: col, c1: col + take - 1 });
      col += take; left -= take;
      if (col >= CPR) { row++; col = 0; }
    }
  }
}
export const NROWS = SEG[SEG.length - 1].row + 1;
export const segsOf = n => SEG.filter(g => g.n === n);

// ---------- the rhetorical situation (from the prompt's background line and the passage) ----------
export const SITUATION = {
  writer: "Franklin D. Roosevelt, seorang presiden baru, pada hari ia menjabat",
  audience: "Warga Amerika yang sudah lebih dari tiga tahun berada dalam Depresi Besar: kerumunan di Capitol dan pendengar lewat radio",
  exigence: "keruntuhan yang dirinci bacaan itu sendiri: tabungan lenyap, petani tanpa pasar, “a host of unemployed citizens”",
  purpose: "memulihkan kepercayaan bangsa dan memenangkan dukungannya untuk tindakan cepat",
  context: "Washington, 4 Maret 1933: pelantikan",
};
export const PURPOSE = "memulihkan keyakinan; memenangkan dukungan untuk tindakan";
export const AUDIENCE = "Warga Amerika pada masa Depresi";
// the prompt's background line (written for Atlas) and the four facts it hands the reader
export const BACKGROUND = "Pada 4 Maret 1933, lebih dari tiga tahun memasuki Depresi Besar, Franklin D. Roosevelt menyampaikan pidato pelantikan pertamanya sebagai presiden Amerika Serikat, kepada kerumunan di Capitol dan kepada pendengar di seluruh negeri lewat radio. Bagian di bawah ini adalah pembuka pidato itu.";
export const TASK = "Read the passage carefully. Write an essay that analyzes the rhetorical choices Roosevelt makes to convey his message about the crisis the nation faces.";
export const FACTS = [
  { key: 'writer', name: 'writer', val: "Roosevelt, presiden baru" },
  { key: 'when', name: "konteks", val: "4 Maret 1933" },
  { key: 'exig', name: 'exigence', val: "Depresi Besar" },
  { key: 'aud', name: "audiens", val: "bangsa, lewat radio" },
];

// ---------- five choices in the passage: what Roosevelt does, and why ----------
export const CHOICES = [
  { n: 5, name: "mendefinisikan ulang bahaya", quote: "the only thing we have to fear is fear itself", device: 'paradox', why: "menjadikan musuh sesuatu yang bisa dikalahkan oleh audiens sendiri" },
  { n: 10, name: "merinci kerugian", quote: "the savings of many years in thousands of families are gone", device: "daftar, asindeton", why: "menunjukkan ia tidak menyembunyikan apa pun, sehingga harapannya kredibel" },
  { n: 14, name: "menyingkirkan bencana alam", quote: "stricken by no plague of locusts", device: "alusi, negasi", why: "apa yang dirusak manusia, bisa diperbaiki manusia" },
  { n: 25, name: "menggambarkan para bankir sebagai penukar uang", quote: "The money changers have fled from their high seats in the temple", device: "alusi Alkitab, metafora", why: "mengubah pemulihan menjadi pemulihan moral" },
  { n: 34, name: "beralih ke tindakan", quote: "action, and action now", device: 'repetition', why: "meminta satu-satunya hal yang bisa diberikan para pendengar: dukungan" },
];

// the short quotation the evidence page embeds
export const EMBED = { quote: "stricken by no plague of locusts", n: 14 };
export const EMBED_WORDS = EMBED.quote.split(' ').length;   // 6

// ---------- the passage's movement, and two ways to organize an essay on it ----------
export const MOVES = [
  { a: 1, b: 7, name: "menenangkan" },
  { a: 8, b: 12, name: "mengakui kerugian" },
  { a: 13, b: 24, name: "menimpakan kesalahan" },
  { a: 25, b: 32, name: "mendefinisikan ulang keberhasilan" },
  { a: 33, b: 34, name: "menyerukan tindakan" },
];
// three body paragraphs: by movement each takes whole sections in order; by choice each gathers one choice from across the
// passage (diction of darkness: 6, 12, 30; biblical allusion: 14, 24, 25; material against moral: 9, 28)
export const BODIES = {
  movement: [{ name: "keterusterangan", s: [2, 10, 12] }, { name: "menyalahkan", s: [14, 18, 22] }, { name: "pemulihan", s: [25, 30, 34] }],
  choice: [{ name: "diksi muram", s: [6, 12, 30] }, { name: "alusi Alkitab", s: [14, 24, 25] }, { name: "materi dan moral", s: [9, 28, 32] }],
};
export const orgW = u => smooth(0.4, 0.55, u) * (1 - smooth(0.9, 1, u));   // 0 by movement → 1 by choice

// ---------- Row A: three candidate theses (written for Atlas) ----------
export const THESES = [
  { text: "Roosevelt uses many rhetorical choices to convey his message about the crisis.", ok: false, why: "mengulang soal" },
  { text: "Roosevelt says the economy is in bad shape, but he believes the nation will recover.", ok: false, why: "meringkas bacaan" },
  { text: "By admitting the nation’s losses before he blames the bankers for them, Roosevelt earns the trust of a frightened audience and prepares it to support swift action.", ok: true, why: "menganalisis pilihan dan tujuannya" },
];

// ---------- commentary: the four links ----------
export const CHAIN = [
  { key: 'cchoice', name: "pilihannya", ask: "Apa yang dilakukan penulis?", ex: "Roosevelt menyangkal bahwa bangsa ini “stricken by” sebuah “plague of locusts”" },
  { key: 'ceffect', name: "dampaknya", ask: "Apa yang dipikirkan atau dirasakan audiens karenanya?", ex: "yang menyingkirkan bencana kiriman alam" },
  { key: 'cpurpose', name: "tujuannya", ask: "Apa yang diberikannya bagi tujuan penulis?", ex: "sehingga krisis menjadi kegagalan manusia yang bisa diperbaiki dengan tindakan manusia" },
  { key: 'caudience', name: "audiensnya", ask: "Mengapa ini berhasil pada para pendengar ini?", ex: "harapan yang bisa dijadikan pijakan bertindak oleh pendengarnya yang takut dan marah" },
];

// ---------- Row B: one paragraph, improved band by band (written for Atlas) ----------
// blocks: what the paragraph is built of at each band, for the figure (r restate, s summary, q quotation, e explanation, p link to purpose, l line of reasoning)
export const BANDS = [
  { pts: 0, blocks: 'rr', text: "Roosevelt’s speech was about the Great Depression. He wanted people to feel better about the country. It was a very important speech in American history." },
  { pts: 1, blocks: 'sss', text: "Roosevelt talks about how bad things are. He lists a lot of problems, like taxes and farmers. He uses pathos to make the audience feel sad. This shows that things were bad in 1933." },
  { pts: 2, blocks: 'sqqe', text: "Roosevelt lists the nation’s losses: “taxes have risen,” “farmers find no markets for their produce,” and “the savings of many years in thousands of families are gone.” This list is pathos, because the audience has lived through these problems. It makes the speech emotional." },
  { pts: 3, blocks: 'sqqep', text: "Before he offers any hope, Roosevelt admits how bad things are. In one long sentence he piles up losses, from “taxes have risen” to “the savings of many years in thousands of families are gone.” Because his listeners have lived these losses, hearing the new president name them shows that he is not hiding the truth, which makes his claim that the nation “will revive” believable." },
  { pts: 4, blocks: 'sqqepl', text: "Roosevelt earns the right to reassure only by refusing to minimize. In one sentence of eight clauses joined by semicolons, he moves from the abstract (“Values have shrunken to fantastic levels”) to the personal (“the savings of many years in thousands of families are gone”), ending on the loss his listeners felt most directly. The catalog keeps the promise of his second sentence, to speak “frankly and boldly,” and that proven candor is what makes his assurance that the nation “will revive” believable. Having shown that he will not hide the damage, Roosevelt can ask the audience to trust his account of who caused it, which is where the speech turns next." },
];

// ---------- Row C: the tension the passage holds ----------
export const TENSION = { candor: "the dark realities of the moment", hope: "the only thing we have to fear is fear itself", hinge: "no failure of substance" };
export const tilt = u => 0.16 * Math.sin(2 * Math.PI * 2 * u) * (1 - smooth(0.5, 0.75, u));   // rocks twice, then settles level

// ---------- the sample essay (written for Atlas), its paragraphs and the sentences each quotes ----------
export const ESSAY = [
  { key: 'intro', s: [22], text: "When Franklin D. Roosevelt took office on March 4, 1933, he spoke to a nation that had watched its savings vanish and its jobs disappear for more than three years. He could not simply promise recovery: his listeners had heard promises before, and the passage itself mocks leaders who were “pleading tearfully for restored confidence.” In the opening of his first inaugural address, Roosevelt first admits the full scale of the nation’s losses and then moves their cause from nature to a few failed bankers, so that a frightened audience will see the crisis as a failure it can correct and will give him its support for “action, and action now.”" },
  { key: 'b1', s: [2, 5, 10, 12], text: "Roosevelt begins by promising candor, and he keeps the promise before he asks for anything. This is “the time to speak the truth, the whole truth,” he says, borrowing the words of a courtroom oath. He then proves it with one sentence that piles up eight losses, separated only by semicolons, moving from the abstract “Values have shrunken to fantastic levels” to the intimate “the savings of many years in thousands of families are gone.” The list offers no relief; it ends on the loss most listeners had felt at home. Even his famous reassurance that “the only thing we have to fear is fear itself” is offered as a “firm belief,” not a forecast, and he concedes at once that “only a foolish optimist can deny the dark realities of the moment.” By naming the worst himself, Roosevelt separates himself from the optimists who denied it, and that candor is what makes his promise that the nation “will revive and will prosper” believable." },
  { key: 'b2', s: [14, 17, 18, 19, 21, 22], text: "Having admitted the damage, Roosevelt turns to its cause, and he chooses his comparison carefully. “We are stricken by no plague of locusts,” he says; “Plenty is at our doorstep.” The biblical plague names exactly the kind of disaster the Depression was not: the land and its people are as productive as ever. The failure belongs instead to “the rulers of the exchange of mankind’s goods,” who failed “through their own stubbornness and their own incompetence.” This shift is the hinge of the passage. A disaster sent by nature can only be endured, but a failure of people can be corrected by other people. By putting the bankers on trial “in the court of public opinion” and listing what they did, proposing “only the lending of more money” and “pleading tearfully for restored confidence,” Roosevelt gives an angry audience someone to blame and, in the same move, a reason to hope." },
  { key: 'b3', s: [25, 26, 28, 30, 34], text: "Roosevelt then widens the blame into a moral lesson, again through the Bible. “The money changers have fled from their high seats in the temple of our civilization,” he declares, recalling the money changers driven from the temple in the Gospels. The allusion lets him describe recovery as restoration: “We may now restore that temple to the ancient truths.” For listeners who knew the story, an economic program becomes an act of cleansing in which they can take part. Even the “dark days” become useful; they “will be worth all they cost us” if they teach that happiness “lies not in the mere possession of money.” Only after recasting the crisis as a lesson does Roosevelt name what the lesson requires: “This Nation asks for action, and action now.” The short, repeated phrase ends the passage on the one thing his audience can supply, its support." },
  { key: 'concl', s: [12, 13, 25], text: "The opening of the address holds a tension every leader in a crisis faces: Roosevelt must be honest about how bad things are without feeding the fear he calls the real enemy. He resolves it by making the bad news carry good news. The losses are real, but they come from “no failure of substance”; the men who caused them have “fled”; what remains is a nation whose distress can be undone by action. The candor earns trust, and the blame turns that trust into hope. By the time Roosevelt asks for action, his audience has been prepared to give it." },
];
export const ESSAY_WORDS = ESSAY.reduce((a, p) => a + p.text.split(/\s+/).length, 0);
// how the sample scores, row by row, and why
export const SCORE = [
  { row: 'A', pts: 1, why: "tesis yang dapat dipertahankan tentang pilihan (mengakui, lalu memindahkan kesalahan) dan tujuannya" },
  { row: 'B', pts: 4, why: "bukti yang spesifik dan tersisip untuk setiap klaim; komentar tentang banyak pilihan, secara konsisten dikaitkan dengan tujuan" },
  { row: 'C', pts: 1, why: "menjelaskan ketegangan antara keterusterangan dan harapan, serta bagaimana pilihan-pilihan itu menyelesaikannya" },
];
export const TOTAL = SCORE.reduce((a, r) => a + r.pts, 0);

// ---------- common traps ----------
export const TRAPS = [
  { name: "melantur ke ringkasan", fix: "katakan apa yang dilakukan penulis, bukan apa yang dikatakan bacaan" },
  { name: "berburu perangkat retoris", fix: "nama sebuah perangkat tidak menghasilkan apa-apa; fungsinya yang menghasilkan" },
  { name: "dampak yang generik", fix: "“makes the reader think” cocok untuk teks apa saja; sebutkan audiens yang ini" },
  { name: "kutipan yang dijatuhkan begitu saja", fix: "sisipkan beberapa kata ke dalam kalimatmu sendiri" },
  { name: "esai tentang daya tarik retoris", fix: "ethos, pathos, logos bukan kerangka tulisan" },
];
