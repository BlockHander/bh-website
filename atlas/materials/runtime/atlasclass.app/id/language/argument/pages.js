// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Quotations are verbatim from Project Gutenberg texts fetched for
// this chapter (URL beside each); prompts, theses, paragraphs and the sample essay are written for Atlas.
import * as M from './model.js';
import { ST } from './world.js';

const bq = (t, who) => `<blockquote>${t}${who ? `<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span>` : ''}</blockquote>`;
const row = k => M.ROWS.find(r => r.key === k);
const E = M.EXAM, P = M.PLAN;
// https://www.gutenberg.org/cache/epub/205/pg205.txt (Walden, “Where I Lived, and What I Lived For”)
const THOREAU = "“Our life is frittered away by detail. … Simplify, simplify.”";
// https://www.gutenberg.org/cache/epub/2944/pg2944.txt (Essays, First Series, “Self-Reliance”)
const EMERSON = "“A foolish consistency is the hobgoblin of little minds.”";
const PROMPT_T = `In <i>Walden</i> (1854), Henry David Thoreau writes, ${THOREAU} ${M.STABLE} ${M.PROMPTS[0].subject}.`;
const PROMPT_E = `In “Self-Reliance” (1841), Ralph Waldo Emerson writes, ${EMERSON} ${M.STABLE} the value of consistency.`;
const rubric = `<table class="data"><tr><th>baris</th><th>yang dinilai</th><th>poin</th></tr>${M.ROWS.map(r => `<tr><td>${r.key}</td><td>${r.name}</td><td>0–${r.max}</td></tr>`).join('')}<tr><td></td><td>total</td><td>${M.MAX}</td></tr></table>`;
const bands = `<table class="data"><tr><th>poin</th><th>bukti</th><th>komentar</th></tr>${M.BANDS.map(b => `<tr><td>${b.pts}</td><td>${b.evidence}</td><td>${b.commentary}</td></tr>`).join('')}</table>`;
const planTable = `<table class="data"><tr><th>menit</th><th>lakukan</th></tr><tr><td>0–1</td><td>${M.planStep(0.5)}</td></tr><tr><td>1–2</td><td>${M.planStep(1.5)}</td></tr><tr><td>2–4</td><td>${M.planStep(3)}</td></tr><tr><td>4–${P[0].min}</td><td>${M.planStep(4.5)}</td></tr><tr><td>${P[0].min}–${P[0].min + P[1].min}</td><td>${M.planStep(20)}</td></tr><tr><td>${P[0].min + P[1].min}–${M.PLAN_MIN}</td><td>${M.planStep(38)}</td></tr></table>`;

export const PAGES = [
  {
    kicker: "Bab 7", title: "Esai argumentasi", sub: "Soal 3: sebuah posisi, dipertahankan",
    body: `
      <p class="lede">Esai terakhir pada ujian memberimu sebuah gagasan dan menanyakan pendapatmu. Tanpa sumber, tanpa bacaan: buktinya datang dari apa yang kamu ketahui.</p>
      <p>Gambar ini adalah seluruh bab dalam satu pemandangan. Sebuah argumen adalah bangunan di atas tanah prompt. <b>Tesis</b> adalah atapnya: posisimu. Atap itu bertumpu pada kolom-kolom, yaitu <b>klaim</b>, satu untuk setiap paragraf isi. Setiap kolom berdiri di atas fondasi <b>bukti</b>. Ketika sebuah kontraargumen menekan bangunan, sebuah sanggahan menopangnya, dan bangunan itu berdiri lebih kuat setelah diuji.</p>
      <p>Soal 3 adalah satu dari ${E.essays} esai di Section II, yang berlangsung 2 jam 15 menit (${E.minutes} menit, termasuk waktu membaca ${E.reading} menit) dan bernilai ${E.share}% dari skormu. Disarankan sekitar ${E.per} menit untuk setiap esai. Setiap esai dinilai dari ${E.points} pada tiga baris:</p>
      ${rubric}
      <p>Bab ini mengikuti esai menurut urutan kamu menulisnya: prompt, istilah-istilahnya, sebuah posisi, bukti, sebuah rencana, paragraf-paragrafnya, kontraargumen, lalu setiap baris rubrik dengan contohnya, dan sebuah esai utuh yang dinilai baris demi baris.</p>
    `,
    cam: { target: [ST.building - 3, 4.0, 0], az: -10, el: 10, dist: 62 }, lit: 'thesis', look: {}, scene: 'building',
    fig: "Sebuah argumen, dibangun",
  },
  {
    kicker: "Q3 · prompt", title: "Prompt dan rumusan tetapnya", sub: "sebuah gagasan, lalu satu kalimat yang tidak pernah berubah",
    body: `
      <p class="lede">Setiap prompt Soal 3 memiliki bentuk yang sama: sebuah pendahuluan, lalu kalimat tugas yang sama dengan subjek baru di dalamnya.</p>
      <p>Pendahuluan itu bisa berupa kutipan dengan satu baris tentang penulisnya, sebuah konsep, atau latar belakang suatu isu. Contoh dari CED mengutip penerbang Anne Morrow Lindbergh dan bertanya tentang nilai menjelajahi hal yang tak diketahui. Lalu datang <b>rumusan tetap</b>, kalimat yang sama setiap tahun:</p>
      ${bq(`${M.STABLE} [specific subject from the introduction].`, "Rumusan prompt tetap CED, Soal 3")}
      <p>Bagian dalam kurung adalah <b>subjek spesifik</b>. Itulah yang harus kamu ambil posisinya dalam tesis. Gambar ini menyelipkan tiga subjek buatan Atlas ke tempat yang sama: ${M.PROMPTS.map(p => `<i>${p.subject}</i>`).join('; ')}.</p>
      <p>Kata kerja tugasnya adalah <i>argue your position</i>, yang oleh CED didefinisikan sebagai “Formulate a claim and support it with evidence.” Bukan menganalisis, bukan merangkum. Kamu tidak diminta menjelaskan kutipan atau pandangan penulisnya. Kamu boleh setuju, tidak setuju, atau mengambil posisi tengah yang dikualifikasi, tetapi itu harus posisi <i>milikmu</i>, yang dipertahankan.</p>
      <p>Soal ini menilai empat hal: tesis dengan posisi yang dapat dipertahankan, bukti untuk line of reasoning (alur penalaran) kamu, commentary (komentar) yang menjelaskan bagaimana bukti mendukungnya, dan pemahaman tentang situasi retoris. Tata bahasa dan tanda baca dihitung hanya jika kesalahannya menghalangi makna.</p>
    `,
    cam: { target: [ST.prompt, 4.6, 0], az: -6, el: 6, dist: 52 }, lit: 'slot', look: {}, scene: 'prompt',
    fig: "Satu kalimat, subjek baru",
  },
  {
    kicker: "Q3 · membaca prompt", title: "Membaca gagasan dalam prompt", sub: "subjek, istilah-istilahnya, dan batas-batasnya",
    body: `
      <p class="lede">Spend your first minute on the subject, not on the quotation’s author. Mark its key terms: the words your position has to define.</p>
      <p>Take an Atlas prompt built on a line from Thoreau:</p>
      ${bq(PROMPT_T, "sebuah prompt Atlas; kutipannya dari Walden, “Where I Lived, and What I Lived For”")}
      <p>The subject is <i>${M.PROMPTS[0].subject}</i>. Its key terms are <i>value</i> and <i>simplifying</i>. The figure lifts each one and opens it into the questions it raises:</p>
      <ul>
        <li><b>value</b>: ${M.OPEN.value.join(' ')} Value for the person simplifying, or for the people who depend on them?</li>
        <li><b>simplifying</b>: ${M.OPEN.simplifying.join(' ')} Cutting possessions, commitments, choices, distractions?</li>
      </ul>
      <p>Your answers to those questions are your position. A writer who decides that simplifying is valuable when it is chosen, and cuts what is habit rather than duty, already has a thesis and its limits.</p>
      <p>Then think about the <b>rhetorical situation</b>: you are writing for an educated reader who does not yet agree with you and who knows nothing about your life. That reader needs your terms defined and your evidence spelled out. Definition is itself a method of development: it relates the characteristics of an idea, often with examples.</p>`,
    cam: { target: [ST.terms, 3.2, 0], az: -4, el: 10, dist: 46 }, lit: 'terms', look: {}, scene: 'terms',
    fig: "Membuka istilah-istilah kunci",
  },
  {
    kicker: "Q3 · baris rubrik A", title: "Posisi yang dapat dipertahankan", sub: "satu sisi, dinyatakan sehingga perlu dibela",
    body: `
      <p class="lede">Row A is one point: “Responds to the prompt with a thesis that presents a defensible position.” Three common tries miss it.</p>
      <p>The figure drops four Atlas-written theses on the same columns:</p>
      <table class="data"><tr><th>thesis</th><th>Row A</th></tr>${M.THESES.map(t => `<tr><td>“${t.text}”</td><td>${t.verdict}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Restating the prompt</b> falls straight through: it says what the prompt says and takes no position.</li>
        <li><b>“Both sides”</b> splits down the middle. The decision rules say the thesis must clearly take a position “rather than just stating that there are pros/cons.”</li>
        <li><b>An obvious fact</b> needs no columns: it states something no one disputes. Effective claims “require a defense, rather than simply stating an obvious, known fact”.</li>
      </ul>
      <p>A <b>defensible position</b> is one a reasonable reader could argue against, and one you can support. It can be qualified: “worth it only when …” is still a position. A qualified thesis is not “both sides”: it takes one side and states where that side stops.</p>
      <p>Scoring notes: the thesis may be more than one sentence if they are close together, and it may be anywhere in the essay, though the introduction is the safe place. It may preview the line of reasoning, but it does not have to. And a thesis that meets the criteria earns the point even if the rest of the essay does not support it well.</p>`,
    cam: { target: [ST.roofs, 4.4, 0], az: -8, el: 8, dist: 46 }, lit: 'candidate', look: {}, scene: 'roofs',
    fig: "Hanya posisi yang tetap berdiri",
  },
  {
    kicker: "Q3 · mencari bukti", title: "Dari mana bukti datang", sub: "bacaan, sejarah, peristiwa terkini, pengamatan, pengalaman",
    body: `
      <p class="lede">Question 3 gives you no sources. Your evidence is whatever you know, and the CED counts all of it.</p>
      <p>“Types of evidence may include facts, anecdotes, analogies, statistics, examples, details, illustrations, expert opinions, personal observations, personal experiences, testimonies, or experiments”. For an essay written in forty minutes, open five drawers. The figure opens them in turn, with one example each for the Thoreau prompt:</p>
      <table class="data"><tr><th>drawer</th><th>for “${M.PROMPTS[0].subject}”</th></tr>${M.SOURCES.map(s => `<tr><td>${s.name}</td><td>${s.ex}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Reading</b>: books and essays from class, including the course’s nonfiction. Name the author and title.</li>
        <li><b>History</b>: events, people and dates you know accurately.</li>
        <li><b>Current events</b>: a recent law, a court decision, a news story, with enough detail to show you know it.</li>
        <li><b>Observation</b>: what you have seen happen to others, described exactly.</li>
        <li><b>Personal experience</b>: one moment, told briefly, with the detail that proves the point. Developed as narration, it gives details about a real experience and reflects on its significance.</li>
      </ul>
      <p>Choose evidence on purpose: to illustrate, clarify, exemplify or amplify a point. Evidence is <b>sufficient</b> when its quantity and quality give apt support. Mixing kinds helps: a historical case and a personal one show the claim holds in more than one place. Never invent a statistic or a study: a reader who doubts one fact doubts the rest.</p>`,
    cam: { target: [ST.sources - 0.5, 2.4, 0], az: -6, el: 14, dist: 54 }, lit: 'drawers', look: {}, scene: 'sources',
    fig: "Lima laci bukti",
  },
  {
    kicker: "Q3 · bukti spesifik", title: "Yang spesifik mengalahkan yang umum", sub: "satu fondasi yang kuat, dan satu yang retak",
    body: `
      <p class="lede">The rubric’s dividing line between a weak and a strong essay is the word <i>specific</i>.</p>
      <p>The figure puts the same claim on two footings under the same load, the reader’s doubt. One holds; one is hollow and cracks.</p>
      <table class="data cols"><tr><th>general (hollow)</th><th>specific (solid)</th></tr><tr><td>${M.SPEC.general}.</td><td>${M.SPEC.specific}.</td></tr></table>
      <p><b>General evidence</b> (“many people”, “throughout history”, “society today”) cannot be checked, so it cannot persuade. Row B’s 1-point band “tend[s] to focus on summary of evidence rather than specific details.” <b>Specific evidence</b> names a person, a place, a date, a number, a moment, a quoted phrase. The 3- and 4-point bands “focus on the importance of specific details to build an argument.”</p>
      <p>The Walden detail is real. Thoreau wrote that near the end of his first summer at the pond he was “seized and put into jail, because, as I have elsewhere related, I did not pay a tax to, or recognize the authority of, the state which buys and sells men, women, and children, like cattle at the door of its senate-house.”<!-- https://www.gutenberg.org/cache/epub/205/pg205.txt (Walden, “The Village”) --></p>
      <p>To make evidence specific, ask four questions: who exactly? when? what happened, in one concrete detail? what number or words? One specific example, explained, outweighs three general ones listed. Accuracy matters too: a wrong date or a misattributed quotation weakens the footing you meant to build.</p>`,
    cam: { target: [ST.footing, 3.4, 0], az: -6, el: 10, dist: 42 }, lit: 'hollow', look: {}, scene: 'footing',
    fig: "Beban yang sama, dua fondasi",
  },
  {
    kicker: "Q3 · perencanaan", title: "Lima menit perencanaan", sub: "sebuah alur penalaran sebelum kamu menulis",
    body: `
      <p class="lede">The recommended ${E.per} minutes split roughly into ${P.map(p => `${p.min} to ${p.name}`).join(', ')}. The five minutes of planning decide the score more than any others.</p>
      ${planTable}
      <p>The plan is a <b>line of reasoning</b>: claims in an order that builds toward the thesis. Writers “may express a claim and then develop a line of reasoning to justify the claim”, and “the sequence of paragraphs in a text reveals the argument’s line of reasoning”. Order claims so each one depends on, or goes further than, the one before: from a case that sets up the idea, to one that tests it, to one that extends it. The figure lays the thesis bar, three claim stones joined by the line, and one evidence chip under each.</p>
      <p>Choose a <b>method of development</b> that suits the thesis: cause-effect (simplifying causes …), comparison-contrast (Thoreau’s simplicity against Franklin’s), definition (what counts as simplifying), narration (one experience, reflected on).</p>
      <p>A line of reasoning with a flaw, such as a claim that does not follow or evidence that proves something else, “may render an argument specious or illogical”. Five minutes of planning is where that gets caught. Before you write, read your three claims in order: do they add up to the thesis, and does each have evidence?</p>`,
    cam: { target: [ST.plan + 1, 2.8, 0], az: -8, el: 16, dist: 54 }, lit: 'plan', look: {}, scene: 'plan',
    fig: "Empat puluh menit, lima untuk merencanakan",
  },
  {
    kicker: "Q3 · paragraf isi", title: "Paragraf isi", sub: "klaim, bukti spesifik, komentar",
    body: `
      <p class="lede">“The body paragraphs of a written argument make claims, support them with evidence, and provide commentary that explains how the paragraph contributes to the reasoning of the argument”.</p>
      <p>The figure builds one paragraph as one column: a footing of specific evidence, a claim above it, and the <b>commentary</b> (red) that rises to join them. Until the shaft reaches the claim, the paragraph carries nothing. Beside it stands the paragraph most students write under time: evidence and a claim, with nothing between them.</p>
      <ol>
        <li><b>Claim</b>: one sentence, a reason the thesis is true. Not a fact, not a topic.</li>
        <li><b>Evidence</b>: the specific example, introduced in a sentence or two.</li>
        <li><b>Commentary</b>: two or more sentences on how and why this evidence proves the claim, and what the claim adds to the thesis.</li>
      </ol>
      <p>Commentary “explains the significance and relevance of evidence in relation to the line of reasoning”; it “establish[es] a logical relationship between the evidence and the claim it supports”. Useful openings: <i>This matters because …</i>, <i>What the example shows is not … but …</i>, <i>If that is true, then …</i>.</p>
      <p>Commentary is not summary. “Thoreau went to jail for not paying a tax” retells the evidence. “His simple life made the refusal possible: a man who needs little cannot easily be threatened with losing it” explains it. Aim for at least as many sentences of commentary as of evidence.</p>`,
    cam: { target: [ST.column - 0.8, 3.6, 0], az: -6, el: 8, dist: 42 }, lit: 'commentary', look: {}, scene: 'column',
    fig: "Komentar menghubungkan keduanya",
  },
  {
    kicker: "Q3 · kontraargumen", title: "Kontraargumen dan sanggahan", sub: "mengakui, menyanggah, membantah",
    body: `
      <p class="lede">A thesis that survives the strongest objection is more convincing than one that never meets it. “Writers enhance their credibility when they refute, rebut, or concede opposing arguments and contradictory evidence”.</p>
      <p>The figure sends a <b>counterargument</b> (blue) against the building. It leans; a buttress, the rebuttal, slides in, and it stands. Three moves answer an objection:</p>
      <ul>
        <li><b>Concede</b>: accept all or part of the competing claim as correct, agree it holds “under a different set of circumstances,” or acknowledge the limits of your own argument.</li>
        <li><b>Rebut</b>: “offer a contrasting perspective on an argument and its evidence or provide alternative evidence” to show that all or part of it is invalid.</li>
        <li><b>Refute</b>: “demonstrate, using evidence, that all or a portion of a competing position or claim is invalid”.</li>
      </ul>
      <p>A strong pattern concedes what is true, then rebuts the rest: <i>Some will say simplicity is valuable for its own sake, that calm needs no further purpose. There is truth in this: rest is itself something that matters. But rest is exactly what a good cut makes room for, so the objection passes the test rather than escaping it.</i></p>
      <p>Transitions announce the turn: <i>Some argue …</i>, <i>Granted, …</i>, <i>It is true that …, but …</i>. Not every argument has to address a counterargument, and no row requires one. But a one-line “Some people may disagree” that is never answered earns nothing: Row C’s decision rules name it.</p>`,
    cam: { target: [ST.building - 5, 4.2, 0], az: 14, el: 8, dist: 66 }, lit: 'rebuttal', look: {}, scene: 'building',
    fig: "Ditekan, lalu ditopang",
  },
  {
    kicker: "Q3 · mengualifikasi tesis", title: "Tesis yang dikualifikasi", sub: "atap yang dipangkas agar pas dengan kolom-kolomnya",
    body: `
      <p class="lede">An absolute claim promises more than any forty-minute essay can hold up. Qualifying it makes it stronger, not weaker.</p>
      <p>The figure gives the roof an overhang (“always”, “everyone”) wider than its columns. It sags at the ends, where no evidence holds it. Trimmed with modifiers, it fits.</p>
      <table class="data"><tr><th>absolute</th><td>${M.QUAL.absolute}</td></tr><tr><th>qualified</th><td>${M.QUAL.qualified}</td></tr></table>
      <p>“Because arguments are usually part of ongoing discourse, effective arguments often avoid expressing claims, reasoning, and evidence in absolute terms”. Writers “use words, phrases, and clauses as <b>modifiers</b> to qualify or limit the scope of an argument”: <i>most</i>, <i>often</i>, <i>usually</i>, <i>for students</i>, <i>when …</i>, <i>unless …</i>, <i>only if …</i>.</p>
      <p>Qualify by scope (who, when, under what conditions), not by hedging every sentence. <i>Perhaps it may sometimes be possible</i> is not a qualification; it is a retreat. The qualified thesis above still takes a side and still needs a defense: it is a defensible position, and it tells the reader exactly where the essay’s claims will go.</p>
      <p>A thesis also stays open to revision. “Consideration and use of new evidence may require revision of the thesis statement and/or changes to the line of reasoning”. If your best evidence turns out to support a narrower claim, narrow the thesis to match, and leave yourself room in the introduction to do it.</p>`,
    cam: { target: [ST.trim, 4.2, 0], az: -6, el: 8, dist: 48 }, lit: 'qthesis', look: {}, scene: 'trim',
    fig: "Dipangkas agar pas",
  },
  {
    kicker: "Q3 · baris rubrik B", title: "Bukti dan komentar, 0 sampai 4", sub: "lima tingkat",
    body: `
      <p class="lede">Baris B bernilai empat dari enam poin, dan ia membaca seluruh esai: bukti, commentary (komentar), dan apakah keduanya membangun line of reasoning (alur penalaran).</p>
      ${bands}
      <p>Gambar ini menggambar setiap tingkat sebagai sebuah bangunan. Tanpa bukti, tesis tergeletak di tanah. Dengan bukti yang umum, fondasinya berongga dan porosnya hanya tunggul. Pada 2 poin, satu klaim dibuat dengan baik dan yang lain tidak, sehingga atapnya miring. Pada 3, setiap fondasi padat tetapi komentar satu klaim kurang. Pada 4, setiap kolom sampai ke atas.</p>
      <p>Aturan penilaian menyebutkan apa yang membedakan tingkat-tingkat itu:</p>
      <ul>
        <li><b>2 poin</b>: campuran bukti spesifik dan generalisasi yang luas; penjelasan yang terlalu sederhana, tidak akurat, atau berulang; satu poin dibuat dengan baik tetapi tidak beberapa; hubungan antarklaim tidak dijelaskan, sehingga “a line of reasoning is not clearly established.”</li>
        <li><b>3 poin</b>: bukti secara seragam mendukung klaim-klaimnya, dan argumen disusun sebagai alur penalaran dari beberapa klaim pendukung, tetapi komentarnya mungkin gagal memadukan sebagian bukti atau gagal mendukung klaim kunci.</li>
        <li><b>4 poin</b>: sama, dengan bukti setiap klaim “clearly explained.”</li>
      </ul>
      <p>Satu aturan lagi: tulisan yang kesalahan tata bahasa atau mekaniknya mengganggu komunikasi tidak dapat memperoleh poin keempat.</p>
    `,
    cam: { target: [ST.bands, 2.0, 0], az: -4, el: 12, dist: 78 }, lit: 'marker', look: {}, scene: 'bands',
    fig: "Baris B, tingkat demi tingkat",
  },
  {
    kicker: "Q3 · baris rubrik B", title: "Satu paragraf, dari 1 sampai 4", sub: "sebuah paragraf contoh yang diperbaiki langkah demi langkah",
    body: `
      <p class="lede">Baris B menilai seluruh esai, bukan satu paragraf. Tetapi langkah-langkah yang menaikkan skor terjadi paragraf demi paragraf. Berikut satu paragraf isi buatan Atlas untuk sebuah prompt Atlas, direvisi tiga kali.</p>
      ${bq(PROMPT_E, "sebuah prompt Atlas; kutipannya dari “Self-Reliance”")}
      <p>Tesis: <i>Changing your mind is a strength when you stay consistent about how you decide, not about what you decided.</i></p>
      ${bq("Many inventors changed their ideas and became successful. People in history were not always consistent. This shows that consistency is not always good.", "seperti tingkat 1 poin: bukti umum, ringkasan")}
      ${bq("The Wright brothers changed their minds. In 1901 their glider did not fly the way they expected, so they built a wind tunnel. This shows that changing your mind can lead to success. Many scientists also change their theories.", "seperti tingkat 2 poin: sebagian bukti spesifik, penjelasan yang terlalu sederhana, satu generalisasi")}
      ${bq("The Wright brothers succeeded by abandoning their own conclusions. When their 1901 glider lifted far less than the published tables predicted, they built a wind tunnel that fall and tested about two hundred wing shapes. On December 17, 1903, they flew. Their inconsistency led to success.", "seperti tingkat 3 poin: bukti spesifik; komentar tipis")}
      ${bq("The Wright brothers succeeded by abandoning their own conclusions. When their 1901 glider lifted far less than the published tables predicted, they built a wind tunnel that fall and tested about two hundred wing shapes. On December 17, 1903, they flew. What carried them was not loyalty to a plan but loyalty to a method: they were consistent about testing and inconsistent about results. Emerson’s “foolish” consistency is the second kind, holding a conclusion after the evidence has turned against it. The useful kind is a commitment to how you decide, which is why stubbornness is not the same as principle.", "seperti tingkat 4 poin: bukti spesifik, dijelaskan secara konsisten, terikat pada alur penalaran")}
      <p>Setiap revisi melakukan satu hal: mengganti yang umum dengan yang spesifik, lalu memangkas ringkasan, lalu menjelaskan apa yang dibuktikan oleh bukti dan bagaimana ia mendorong tesis maju.</p>
    `,
    cam: { target: [ST.bands + 9.15, 2.0, 0], az: -10, el: 12, dist: 40 }, lit: 'band4', look: {}, scene: 'bands',
    fig: "Direvisi hingga mencapai",
  },
  {
    kicker: "Q3 · baris rubrik C", title: "Sofistikasi", sub: "kompleksitas, konteks, dan gaya yang bekerja",
    body: `
      <p class="lede">Baris C bernilai satu poin: “Demonstrates sophistication of thought and/or a complex understanding of the rhetorical situation.” Sophistication di sini berarti kecanggihan pemikiran. Ini poin tersulit pada rubrik, dan aturan penilaian mencantumkan empat cara untuk memperolehnya.</p>
      <ol>${M.ROUTES.map(r => `<li>${r}</li>`).join('')}</ol>
      <p>Gambar ini menunjukkan dua yang pertama. Dasar argumen melebar menjadi <b>konteks yang lebih luas</b>, dan posisi-posisi lain naik di sekelilingnya. Lalu dua tarikan bekerja pada atap dari arah yang berlawanan, dan atap itu menahan keduanya: sebuah <b>ketegangan</b>, yang dijelajahi, bukan diabaikan.</p>
      <p>Yang <i>tidak</i> memperoleh poin ini, menurut contoh dalam aturannya sendiri:</p>
      <ul>
        <li>generalisasi yang luas dan disajikan sebagai konteks: “In a world where …”, “Since the beginning of time …”;</li>
        <li>hanya mengisyaratkan argumen lain: “While some may argue that …”, “Some people say …”;</li>
        <li>kalimat atau kosakata rumit yang tidak memperkuat argumen.</li>
      </ul>
      <p>Dan poin itu “awarded only if the sophistication of thought or complex understanding is part of the student’s argument, not merely a phrase or reference.” Satu kalimat cerdas di penutup tidak cukup. Rencanakan: pilih tesis yang memiliki ketegangan nyata di dalamnya (kesederhanaan membebaskan kita, namun beberapa kewajiban tidak dapat dipangkas), biarkan setiap paragraf isi mengujinya, dan akhiri dengan apa yang diimplikasikan argumen di luar prompt, atau di mana ia tidak lagi benar.</p>
    `,
    cam: { target: [ST.context, 2.4, 0], az: -6, el: 18, dist: 52 }, lit: 'context', look: {}, scene: 'context',
    fig: "Argumen dalam konteksnya",
  },
  {
    kicker: "Q3 · pendahuluan dan penutup", title: "Pendahuluan dan penutup", sub: "masuk dan keluar, di bawah tekanan waktu",
    body: `
      <p class="lede">Under time, the introduction’s job is to put the thesis where the reader sees it; the conclusion’s is to say why it matters. Neither needs more than a few sentences.</p>
      <p>An <b>introduction</b> “introduces the subject … to the audience” and “may present the argument’s thesis,” orienting the reader with “quotations, intriguing statements, anecdotes, questions, statistics, data, contextualized information, or a scenario”. For Question 3: one or two sentences that frame the prompt’s idea in your own terms (not a restatement), then the thesis.</p>
      <p>A <b>conclusion</b> “brings the argument to a unified end” and may explain “the significance of the argument within a broader context,” make connections, call the audience to act, propose a solution, explain implications, or connect to the introduction. Summary alone wastes it. The question to answer is <i>so what?</i></p>
      <p>The figure lays the essay out as five sheets: a short introduction carrying the thesis (red), three body paragraphs joined by the line of reasoning, and a conclusion that returns to the thesis and points outward (blue).</p>
      <ul>
        <li>Skip the dictionary definition and “Since the dawn of time.”</li>
        <li>If time runs short, write a one-sentence conclusion rather than leave the last body paragraph unfinished: Row B rewards evidence and commentary, not length of conclusion.</li>
        <li>Transitions between paragraphs show how each claim follows from the last: <i>Even so</i>, <i>The same is true</i>, <i>More telling still</i>.</li>
      </ul>`,
    cam: { target: [ST.essay + 0.5, 2.8, 0], az: -8, el: 10, dist: 46 }, lit: 'intro', look: {}, scene: 'essay',
    fig: "Masuk, melewati, dan keluar",
  },
  {
    kicker: "Q3 · esai contoh", title: "Sebuah esai contoh utuh", sub: "tentang “Simplify, simplify” karya Thoreau",
    body: `
      <p class="lede">An Atlas-written essay of the kind a strong student can write in forty minutes, on the prompt from this chapter.</p>
      ${bq(PROMPT_T, "prompt (buatan Atlas)")}
      <blockquote>
        <p>Thoreau went to Walden Pond to front what he called “only the essential facts of life,” and the advice he brought back, “Simplify, simplify,” sounds like a call to own less and do less. But the people who have simplified well did not end up with emptier lives; they ended up with fuller attention. Simplifying is worth it only when what we cut makes room for something that matters more, a test that many of our simplifications fail.</p>
        <p>Thoreau’s own experiment shows that simplicity was a means, not an end. He lived at the pond, by his own count, “two years and two months,” and then returned to town. Even in the woods he could not escape obligation: near the end of his first summer he was jailed for refusing to pay a tax to a state that, he wrote, “buys and sells men, women, and children.” Clearing away a hundred small details did not free him from the one large one; it let him see it. A man who needs little cannot easily be threatened with losing it, so his simple life made his refusal possible.</p>
        <p>Benjamin Franklin simplified the other way, by adding rather than removing, and his example shows that the test is purpose, not quantity. In his <i>Autobiography</i> he describes “a little book” with a page for each of thirteen virtues, ruled in red ink into a column for each day, and he gave “a week’s strict attention” to one virtue at a time. That is more detail, not less. Yet it simplified his days, because it turned a vague ambition, to be good, into one task a week. What makes an act simplifying is not how much it removes but whether it points attention at what matters.</p>
        <p>The same test explains why so many modern simplifications fail. Last spring I deleted every app on my phone except messages and a calendar, and for two weeks I felt lighter. Then I noticed I was spending the saved hours on the same feeds in a browser. I had cut the icons, not the habit, and nothing had filled the space. When I later quit one of my two clubs to take a weekend job my family needed, the cut held, because it had a purpose. Some will say that calm is valuable for its own sake. There is truth in that: rest is something that matters. But rest is exactly what a good cut makes room for, so the objection passes the test rather than escaping it.</p>
        <p>“Simplify, simplify” is half of an instruction. The other half, which Thoreau’s life supplies and his slogan leaves out, is <i>for the sake of what?</i> The question matters more now that simplicity is sold to us as another app or a tidier planner. Each promises less; the honest test is whether it gives us more of what we would choose to attend to.</p>
      </blockquote>
      <p>Its quotations are verbatim: Walden’s opening chapter, “Economy,” gives the two years and two months, and “The Village” the jailing; Franklin’s book of virtues and its weekly plan are in his <i>Autobiography</i>.<!-- https://www.gutenberg.org/cache/epub/205/pg205.txt · https://www.gutenberg.org/cache/epub/20203/pg20203.txt --></p>`,
    cam: { target: [ST.essay + 0.5, 2.6, 0], az: 10, el: 14, dist: 48 }, lit: 'body', look: {}, scene: 'essay',
    fig: "Satu esai utuh",
  },
  {
    kicker: "Q3 · menilai esai contoh", title: "Esai contoh, dinilai baris demi baris", sub: "tesis, bukti dan komentar, sophistication (kecanggihan)",
    body: `
      <p class="lede">Esai contoh ini memperoleh ${M.SAMPLE_TOTAL} dari ${M.MAX}. Gambar ini menambahkan poinnya satu baris demi satu baris.</p>
      <p><b>Baris A, ${M.SAMPLE.A} dari ${row('A').max}.</b> Kalimat terakhir pendahuluan mengambil posisi yang dapat dipertahankan dan dikualifikasi: menyederhanakan itu layak <i>only when</i> apa yang dipangkas memberi ruang bagi sesuatu yang lebih penting. Ini bukan pengulangan, bukan dua sisi, dan bukan fakta yang sudah jelas. Pembaca yang masuk akal bisa tidak setuju.</p>
      <p><b>Baris B, ${M.SAMPLE.B} dari ${row('B').max}.</b> Setiap klaim memiliki bukti spesifik: dua tahun dua bulan Thoreau dan malamnya di penjara (sejarah dan bacaan), buku tiga belas kebajikan Franklin (bacaan), aplikasi yang dihapus dan klub yang ditinggalkan (pengalaman pribadi). Komentarnya secara konsisten menjelaskan apa yang dibuktikan setiap contoh (“a man who needs little cannot easily be threatened with losing it”; “not how much it removes but whether it points attention at what matters”). Klaim-klaimnya membentuk alur penalaran: kesederhanaan sebagai sarana (Thoreau), ujiannya adalah tujuan (Franklin), ujian itu menjelaskan kegagalan (pengalaman). Setiap paragraf dibuka dengan mengaitkan kembali ke paragraf sebelumnya.</p>
      <p><b>Baris C, ${M.SAMPLE.C} dari ${row('C').max}.</b> Esai ini menjelajahi sebuah ketegangan di sepanjang esai, bukan hanya sekali: Thoreau dan Franklin menyederhanakan ke arah yang berlawanan, dan esai menyelesaikannya dengan satu ujian. Esai ini mengakui dan menyanggah keberatan yang nyata (ketenangan demi dirinya sendiri) alih-alih hanya mengisyaratkannya. Dan penutupnya menempatkan argumen dalam konteks yang lebih luas, yaitu kesederhanaan yang dijual sebagai produk, yang merupakan sebuah implikasi, bukan generalisasi yang luas. Sophistication (kecanggihan) itu bagian dari argumen, bukan satu frasa.</p>
      <p>Yang akan mengurangi poin: hapus komentar pada paragraf Franklin dan Baris B turun menjadi 3; ganti tesis dengan “Simplifying has pros and cons” dan Baris A bernilai 0, meski Baris B tetap dinilai; hapus pengakuan dan kontras dengan Franklin, dan Baris C kecil kemungkinannya.</p>
    `,
    cam: { target: [ST.score, 3.0, 0], az: -6, el: 10, dist: 40 }, lit: 'rowB', look: {}, scene: 'score',
    fig: "Enam dari enam, baris demi baris",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const bandFacts = b => () => [['points', `${b.pts} dari 4`], ['evidence', b.evidence], ['commentary', b.commentary]];
const BP = Object.fromEntries(M.BANDS.map((b, i) => [`band${i}`, { text: `Baris B pada ${b.pts}: ${b.pts === 0 ? "tesis tergeletak di tanah; tidak ada yang menopangnya" : b.pts === 1 ? "fondasi berongga, poros tunggul: bukti umum, diringkas" : b.pts === 2 ? "satu klaim dibuat dengan baik, yang lain tidak: atapnya miring" : b.pts === 3 ? "fondasi padat di mana-mana, komentar satu klaim kurang" : "setiap klaim di atas bukti spesifik, setiap kolom sampai ke atas"}.`, facts: bandFacts(b) }]));
const rowFacts = k => s => { const n = M.scoreN(M.U(s, 'score')), r = row(k); const before = k === 'A' ? 0 : k === 'B' ? M.SAMPLE.A : M.SAMPLE.A + M.SAMPLE.B; return [['row', `${r.key}: ${r.name}`], ['skills', r.skills], ["esai contoh memperoleh", `${Math.min(Math.max(n - before, 0), M.SAMPLE[k])} of ${r.max}`]]; };
export const PLATES = {
  ground: { text: "Prompt: subjek spesifiknya adalah dasar tempat seluruh argumen berdiri. Membangun di luarnya, dan esai tidak menanggapi prompt.", facts: () => [["rumusan tetap", `${M.STABLE} …`]] },
  evidence: { text: "Bukti: fondasinya. Fakta, contoh, detail, dan pengalaman yang spesifik, masing-masing di bawah sebuah klaim.", facts: () => [['kinds', "bacaan, sejarah, peristiwa terkini, pengamatan, pengalaman"]] },
  claims: { text: "Klaim: kolom-kolomnya, satu per paragraf isi. Masing-masing adalah alasan mengapa tesis benar, dan masing-masing membutuhkan buktinya sendiri.", facts: () => [['typical', 'three']] },
  thesis: { text: "Tesis: atapnya, posisi yang dipertahankan seluruh esai. Baris A hanya meminta agar tesis dapat dipertahankan dan menanggapi prompt.", facts: () => [["Baris A", `0–${row('A').max}`]] },
  counter: { text: "Sebuah kontraargumen: kasus terkuat melawan tesis, menekannya dari satu sisi.", facts: s => [['now', M.windStep(M.U(s, 'building'))]] },
  rebuttal: { text: "Sanggahan: ia mengakui apa yang benar dalam keberatan dan menjawab sisanya, menopang tesis.", facts: () => [['moves', "concede · rebut · refute"]] },
  sheet: { text: "Prompt: sebuah pendahuluan, lalu satu kalimat tugas.", facts: () => [['task', "argue your position: klaim, didukung dengan bukti"]] },
  pintro: { text: "Pendahuluan berubah setiap tahun: sebuah kutipan dan penulisnya, sebuah konsep, atau latar belakang suatu isu.", facts: s => [['now', M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].kind]] },
  stable: { text: "Rumusan tetap, sama di setiap prompt Soal 3.", facts: () => [['text', `${M.STABLE} [specific subject].`]] },
  slot: { text: "Subjek spesifik: bagian dalam kurung, dan hal yang harus diambil posisinya oleh tesis.", facts: s => [['now', M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].subject]] },
  subject: { text: "Subjek, kata demi kata. Kebanyakan katanya tidak perlu didefinisikan.", facts: () => [['subject', M.WORDS.join(' ')]] },
  terms: { text: "Istilah kunci: kata-kata yang maknanya ditentukan oleh posisimu.", facts: () => Object.keys(M.OPEN).map(k => [k, M.OPEN[k].join(' ')]) },
  questions: { text: "Pertanyaan yang dimunculkan sebuah istilah kunci. Jawabanmu menjadi tesis dan batas-batasnya.", facts: () => Object.values(M.OPEN).flat().map(q => ['', q]) },
  claimsA: { text: "Klaim di atas buktinya, siap menopang tesis, jika ada.", facts: () => [['claims', '3']] },
  candidate: { text: "Tesis yang sedang dicoba. Hanya posisi yang dapat dipertahankan yang tetap di atas kolom.", facts: s => { const t = M.THESES[M.turn(s, 'roofs', M.THESES.length).k]; return [['thesis', `“${t.text}”`], ["Baris A", t.verdict]]; } },
  drawers: { text: "Lima laci bukti. Soal 3 tidak punya sumber: ini milikmu.", facts: s => { const sc = M.SOURCES[M.turn(s, 'sources', M.SOURCES.length).k]; return [['drawer', sc.name], ['example', sc.ex]]; } },
  pile: { text: "Buktimu, dikumpulkan sebelum kamu menulis: cukup untuk tiga klaim, dari lebih dari satu jenis.", facts: s => [['gathered', `${Math.min(M.turn(s, 'sources', M.SOURCES.length).k + 1, M.SOURCES.length)} of ${M.SOURCES.length}`]] },
  solid: { text: "Bukti spesifik: bisa diperiksa, sehingga kuat.", facts: () => [['example', M.SPEC.specific]] },
  hollow: { text: "Bukti umum: tidak bisa diperiksa, sehingga retak di bawah keraguan pembaca.", facts: () => [['example', M.SPEC.general]] },
  claimL: { text: "Sebuah klaim di atas bukti spesifik.", facts: () => [['holds', 'yes']] },
  claimR: { text: "Klaim yang sama di atas bukti umum.", facts: s => [['holds', M.footU(M.U(s, 'footing')).crack > 0.5 ? "tidak: ia tenggelam" : "belum dibebani"]] },
  load: { text: "Keraguan pembaca: beban yang harus ditanggung setiap klaim. Pembaca AP itu terdidik, adil, dan belum yakin.", facts: () => [['reader', "skeptis, bukan memusuhi"]] },
  clock: { text: `Sekitar ${E.per} menit per esai, dibagi kira-kira ${P.map(p => `${p.min} ${p.name}`).join(' · ')}.`, facts: s => { const m = M.planMin(M.U(s, 'plan')); return [['minute', `${m.toFixed(1)} of ${M.PLAN_MIN}`], ['now', M.planStep(m)]]; } },
  plan: { text: "Rencana: sebuah tesis, tiga klaim dalam urutan yang membangun, satu bukti di bawah masing-masing.", facts: () => [['time', `${P[0].min} minutes`]] },
  draft: { text: "Esai, ditulis dari rencana: pendahuluan, tiga paragraf isi, penutup; lalu dibaca ulang.", facts: () => [['paragraphs', `${M.PARTS.length}`]] },
  evid: { text: "Bukti paragraf: satu contoh spesifik.", facts: () => [['example', M.SPEC.specific]] },
  claim: { text: "Klaim: kalimat pertama paragraf, satu alasan mengapa tesis benar.", facts: () => [['not', "sebuah fakta, sebuah topik, atau sebuah ringkasan"]] },
  commentary: { text: "Komentar: bagaimana dan mengapa bukti membuktikan klaim, dan apa yang ditambahkan klaim pada tesis.", facts: s => [['now', M.colStep(M.U(s, 'column'))]] },
  share: { text: "Bagian paragraf dari tesis: apa yang dipikulnya setelah komentarnya terpasang.", facts: () => [["dibawa oleh", "komentar"]] },
  nocomment: { text: "Bukti dan klaim tanpa komentar di antaranya: pembaca dibiarkan membuat hubungannya sendiri, dan biasanya tidak melakukannya.", facts: () => [["Baris B", "ringkasan, bukan penjelasan"]] },
  claimsQ: { text: "Klaim: apa yang sungguh dapat didukung oleh bukti.", facts: () => [['claims', '3']] },
  qthesis: { text: "Tesis, selebar klaim-klaimnya: dikualifikasi dengan pewatas cakupan dan kondisi.", facts: () => [['qualified', M.QUAL.qualified]] },
  overhang: { text: "Kelewat batas: kata-kata mutlak yang menjanjikan lebih banyak daripada yang ditopang bukti.", facts: () => [['absolute', M.QUAL.absolute]] },
  marker: { text: "Tingkat yang sedang dibaca. Baris B menilai seluruh esai, dari 0 sampai 4.", facts: s => { const b = M.BANDS[M.turn(s, 'bands', M.BANDS.length).k]; return [['points', `${b.pts}`], ['evidence', b.evidence], ['commentary', b.commentary]]; } },
  ...BP,
  context: { text: "Konteks yang lebih luas: apa yang diimplikasikan argumen di luar prompt, dan di mana batas-batasnya.", facts: () => [["Baris C", `0–${row('C').max}`]] },
  yours: { text: "Argumenmu: tesis di atas klaim-klaimnya, kini menjadi satu suara di antara suara-suara lain.", facts: () => [['claims', '3']] },
  others: { text: 'Other positions: “effectively entering into an ongoing conversation about a subject means engaging the positions that have already been considered and argued about”.', facts: () => [['engage', "mengakui, menyanggah, membantah"]] },
  tension: { text: "Sebuah ketegangan: dua hal yang sama-sama benar, saling menarik, dijelajahi di sepanjang esai, bukan disebut sekali saja.", facts: () => [['example', "kesederhanaan membebaskan kita; beberapa kewajiban tidak dapat dipangkas"]] },
  intro: { text: "Pendahuluan: bingkai gagasan itu dengan istilahmu sendiri, lalu nyatakan tesis.", facts: () => [['length', "dua sampai empat kalimat"]] },
  body: { text: "Paragraf isi: klaim, bukti spesifik, komentar, masing-masing membangun di atas yang sebelumnya.", facts: () => [['count', "3, biasanya"]] },
  conclusion: { text: "Penutup: tesis, diperluas, dan mengapa ia penting di luar prompt.", facts: () => [['answers', "so what?"]] },
  links: { text: "Alur penalaran: transisi yang menunjukkan bagaimana setiap klaim mengikuti klaim sebelumnya.", facts: () => [['examples', "even so · the same is true · more telling still"]] },
  rowA: { text: "Baris A: tesis yang menanggapi prompt dengan posisi yang dapat dipertahankan.", facts: rowFacts('A') },
  rowB: { text: "Baris B: bukti spesifik untuk setiap klaim, dijelaskan secara konsisten, dalam sebuah alur penalaran.", facts: rowFacts('B') },
  rowC: { text: "Baris C: sophistication (kecanggihan) pemikiran atau pemahaman yang kompleks tentang situasi retoris.", facts: rowFacts('C') },
};
