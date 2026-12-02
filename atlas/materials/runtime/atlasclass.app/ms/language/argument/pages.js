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
const rubric = `<table class="data"><tr><th>baris</th><th>apa yang dinilai</th><th>mata</th></tr>${M.ROWS.map(r => `<tr><td>${r.key}</td><td>${r.name}</td><td>0–${r.max}</td></tr>`).join('')}<tr><td></td><td>jumlah</td><td>${M.MAX}</td></tr></table>`;
const bands = `<table class="data"><tr><th>mata</th><th>bukti</th><th>ulasan</th></tr>${M.BANDS.map(b => `<tr><td>${b.pts}</td><td>${b.evidence}</td><td>${b.commentary}</td></tr>`).join('')}</table>`;
const planTable = `<table class="data"><tr><th>minit</th><th>buat</th></tr><tr><td>0–1</td><td>${M.planStep(0.5)}</td></tr><tr><td>1–2</td><td>${M.planStep(1.5)}</td></tr><tr><td>2–4</td><td>${M.planStep(3)}</td></tr><tr><td>4–${P[0].min}</td><td>${M.planStep(4.5)}</td></tr><tr><td>${P[0].min}–${P[0].min + P[1].min}</td><td>${M.planStep(20)}</td></tr><tr><td>${P[0].min + P[1].min}–${M.PLAN_MIN}</td><td>${M.planStep(38)}</td></tr></table>`;

export const PAGES = [
  {
    kicker: "Bab 7", title: "Esei hujahan", sub: "Soalan 3: satu pendirian, dipertahankan",
    body: `
      <p class="lede">Esei terakhir dalam peperiksaan memberi anda satu idea dan bertanya pendapat anda. Tiada sumber, tiada petikan: buktinya datang daripada apa yang anda tahu.</p>
      <p>Rajah ialah keseluruhan bab dalam satu gambar. Hujah ialah bangunan di atas tapak gesaan. <b>Tesis</b> ialah bumbungnya: pendirian anda. Ia bertumpu pada tiang, iaitu <b>tuntutan</b>, satu untuk setiap perenggan isi. Setiap tiang berdiri di atas tapak <b>bukti</b>. Apabila hujah balas menolak bangunan itu, sangkalan menahannya, dan ia berdiri lebih kukuh selepas diuji.</p>
      <p>Soalan 3 ialah satu daripada ${E.essays} esei dalam Bahagian II, yang berlangsung 2 jam 15 minit (${E.minutes} minit, termasuk tempoh membaca ${E.reading} minit) dan bernilai ${E.share}% daripada skor anda. Kira-kira ${E.per} minit setiap esei ialah cadangan masa. Setiap esei dinilai daripada ${E.points} dalam tiga baris:</p>
      ${rubric}
      <p>Bab ini mengikut esei menurut susunan anda menulisnya: gesaan, istilahnya, satu pendirian, bukti, satu rancangan, perenggan, hujah balas, kemudian setiap baris rubrik dengan contoh, dan satu esei penuh yang dinilai baris demi baris.</p>`,
    cam: { target: [ST.building - 3, 4.0, 0], az: -10, el: 10, dist: 62 }, lit: 'thesis', look: {}, scene: 'building',
    fig: "Hujah, dibina",
  },
  {
    kicker: "S3 · gesaan", title: "Gesaan dan ayat tetapnya", sub: "satu idea, kemudian satu ayat yang tidak pernah berubah",
    body: `
      <p class="lede">Setiap gesaan Soalan 3 mempunyai bentuk yang sama: satu pengenalan, kemudian ayat tugasan yang sama dengan subjek baharu di dalamnya.</p>
      <p>Pengenalan itu boleh berupa petikan dengan sebaris tentang penulisnya, satu konsep, atau latar belakang sesuatu isu. Contoh CED memetik juruterbang Anne Morrow Lindbergh dan bertanya tentang nilai meneroka perkara yang tidak diketahui. Kemudian datang <b>ayat tetap</b>, ayat yang sama setiap tahun:</p>
      ${bq(`${M.STABLE} [specific subject from the introduction].`, "Ayat tetap gesaan CED, Soalan 3")}
      <p>Bahagian dalam kurungan ialah <b>subjek khusus</b>. Itulah yang mesti diambil pendirian oleh tesis anda. Rajah menyelitkan tiga subjek tulisan Atlas ke dalam slot yang sama: ${M.PROMPTS.map(p => `<i>${p.subject}</i>`).join('; ')}.</p>
      <p>Kata kerja tugasan ialah <i>argue your position</i>, yang ditakrifkan oleh CED sebagai “Formulate a claim and support it with evidence.” Bukan menganalisis, bukan merumus. Anda tidak diminta menerangkan petikan atau pandangan penulisnya. Anda boleh bersetuju, tidak bersetuju, atau mengambil pendirian tengah yang dihadkan, tetapi ia mestilah pendirian <i>anda</i>, yang dipertahankan.</p>
      <p>Soalan ini menilai empat perkara: tesis dengan pendirian yang boleh dipertahankan, bukti untuk garis penaakulan anda, ulasan yang menerangkan bagaimana bukti menyokongnya, dan kefahaman tentang situasi retorik. Tatabahasa dan tanda baca dikira hanya apabila kesalahan menghalang makna.</p>`,
    cam: { target: [ST.prompt, 4.6, 0], az: -6, el: 6, dist: 52 }, lit: 'slot', look: {}, scene: 'prompt',
    fig: "Satu ayat, subjek baharu",
  },
  {
    kicker: "S3 · membaca gesaan", title: "Membaca idea dalam gesaan", sub: "subjek, istilahnya dan hadnya",
    body: `
      <p class="lede">Spend your first minute on the subject, not on the quotation’s author. Mark its key terms: the words your position has to define.</p>
      <p>Take an Atlas prompt built on a line from Thoreau:</p>
      ${bq(PROMPT_T, "gesaan Atlas; petikan itu daripada Walden, “Where I Lived, and What I Lived For”")}
      <p>The subject is <i>${M.PROMPTS[0].subject}</i>. Its key terms are <i>value</i> and <i>simplifying</i>. The figure lifts each one and opens it into the questions it raises:</p>
      <ul>
        <li><b>value</b>: ${M.OPEN.value.join(' ')} Value for the person simplifying, or for the people who depend on them?</li>
        <li><b>simplifying</b>: ${M.OPEN.simplifying.join(' ')} Cutting possessions, commitments, choices, distractions?</li>
      </ul>
      <p>Your answers to those questions are your position. A writer who decides that simplifying is valuable when it is chosen, and cuts what is habit rather than duty, already has a thesis and its limits.</p>
      <p>Then think about the <b>rhetorical situation</b>: you are writing for an educated reader who does not yet agree with you and who knows nothing about your life. That reader needs your terms defined and your evidence spelled out. Definition is itself a method of development: it relates the characteristics of an idea, often with examples.</p>`,
    cam: { target: [ST.terms, 3.2, 0], az: -4, el: 10, dist: 46 }, lit: 'terms', look: {}, scene: 'terms',
    fig: "Buka istilah utama",
  },
  {
    kicker: "S3 · baris rubrik A", title: "Pendirian yang boleh dipertahankan", sub: "satu pihak, dinyatakan supaya memerlukan pembelaan",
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
    fig: "Hanya pendirian yang kekal tegak",
  },
  {
    kicker: "S3 · mencari bukti", title: "Dari mana bukti datang", sub: "bacaan, sejarah, peristiwa semasa, pemerhatian, pengalaman",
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
    kicker: "S3 · bukti khusus", title: "Yang khusus mengatasi yang umum", sub: "satu tapak yang bertahan, dan satu yang retak",
    body: `
      <p class="lede">The rubric’s dividing line between a weak and a strong essay is the word <i>specific</i>.</p>
      <p>The figure puts the same claim on two footings under the same load, the reader’s doubt. One holds; one is hollow and cracks.</p>
      <table class="data cols"><tr><th>general (hollow)</th><th>specific (solid)</th></tr><tr><td>${M.SPEC.general}.</td><td>${M.SPEC.specific}.</td></tr></table>
      <p><b>General evidence</b> (“many people”, “throughout history”, “society today”) cannot be checked, so it cannot persuade. Row B’s 1-point band “tend[s] to focus on summary of evidence rather than specific details.” <b>Specific evidence</b> names a person, a place, a date, a number, a moment, a quoted phrase. The 3- and 4-point bands “focus on the importance of specific details to build an argument.”</p>
      <p>The Walden detail is real. Thoreau wrote that near the end of his first summer at the pond he was “seized and put into jail, because, as I have elsewhere related, I did not pay a tax to, or recognize the authority of, the state which buys and sells men, women, and children, like cattle at the door of its senate-house.”<!-- https://www.gutenberg.org/cache/epub/205/pg205.txt (Walden, “The Village”) --></p>
      <p>To make evidence specific, ask four questions: who exactly? when? what happened, in one concrete detail? what number or words? One specific example, explained, outweighs three general ones listed. Accuracy matters too: a wrong date or a misattributed quotation weakens the footing you meant to build.</p>`,
    cam: { target: [ST.footing, 3.4, 0], az: -6, el: 10, dist: 42 }, lit: 'hollow', look: {}, scene: 'footing',
    fig: "Beban yang sama, dua tapak",
  },
  {
    kicker: "S3 · perancangan", title: "Lima minit perancangan", sub: "satu garis penaakulan sebelum anda menulis",
    body: `
      <p class="lede">The recommended ${E.per} minutes split roughly into ${P.map(p => `${p.min} to ${p.name}`).join(', ')}. The five minutes of planning decide the score more than any others.</p>
      ${planTable}
      <p>The plan is a <b>line of reasoning</b>: claims in an order that builds toward the thesis. Writers “may express a claim and then develop a line of reasoning to justify the claim”, and “the sequence of paragraphs in a text reveals the argument’s line of reasoning”. Order claims so each one depends on, or goes further than, the one before: from a case that sets up the idea, to one that tests it, to one that extends it. The figure lays the thesis bar, three claim stones joined by the line, and one evidence chip under each.</p>
      <p>Choose a <b>method of development</b> that suits the thesis: cause-effect (simplifying causes …), comparison-contrast (Thoreau’s simplicity against Franklin’s), definition (what counts as simplifying), narration (one experience, reflected on).</p>
      <p>A line of reasoning with a flaw, such as a claim that does not follow or evidence that proves something else, “may render an argument specious or illogical”. Five minutes of planning is where that gets caught. Before you write, read your three claims in order: do they add up to the thesis, and does each have evidence?</p>`,
    cam: { target: [ST.plan + 1, 2.8, 0], az: -8, el: 16, dist: 54 }, lit: 'plan', look: {}, scene: 'plan',
    fig: "Empat puluh minit, lima untuk merancang",
  },
  {
    kicker: "S3 · perenggan isi", title: "Perenggan isi", sub: "tuntutan, bukti khusus, ulasan",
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
    fig: "Ulasan menyambung keduanya",
  },
  {
    kicker: "S3 · hujah balas", title: "Hujah balas dan sangkalan", sub: "mengakui, menyangkal, menolak",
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
    fig: "Ditolak, dan ditahan",
  },
  {
    kicker: "S3 · menghadkan tesis", title: "Tesis yang dihadkan", sub: "bumbung dipangkas supaya muat dengan tiangnya",
    body: `
      <p class="lede">An absolute claim promises more than any forty-minute essay can hold up. Qualifying it makes it stronger, not weaker.</p>
      <p>The figure gives the roof an overhang (“always”, “everyone”) wider than its columns. It sags at the ends, where no evidence holds it. Trimmed with modifiers, it fits.</p>
      <table class="data"><tr><th>absolute</th><td>${M.QUAL.absolute}</td></tr><tr><th>qualified</th><td>${M.QUAL.qualified}</td></tr></table>
      <p>“Because arguments are usually part of ongoing discourse, effective arguments often avoid expressing claims, reasoning, and evidence in absolute terms”. Writers “use words, phrases, and clauses as <b>modifiers</b> to qualify or limit the scope of an argument”: <i>most</i>, <i>often</i>, <i>usually</i>, <i>for students</i>, <i>when …</i>, <i>unless …</i>, <i>only if …</i>.</p>
      <p>Qualify by scope (who, when, under what conditions), not by hedging every sentence. <i>Perhaps it may sometimes be possible</i> is not a qualification; it is a retreat. The qualified thesis above still takes a side and still needs a defense: it is a defensible position, and it tells the reader exactly where the essay’s claims will go.</p>
      <p>A thesis also stays open to revision. “Consideration and use of new evidence may require revision of the thesis statement and/or changes to the line of reasoning”. If your best evidence turns out to support a narrower claim, narrow the thesis to match, and leave yourself room in the introduction to do it.</p>`,
    cam: { target: [ST.trim, 4.2, 0], az: -6, el: 8, dist: 48 }, lit: 'qthesis', look: {}, scene: 'trim',
    fig: "Dipangkas supaya muat",
  },
  {
    kicker: "S3 · baris rubrik B", title: "Bukti dan ulasan, 0 hingga 4", sub: "lima jalur",
    body: `
      <p class="lede">Baris B bernilai empat daripada enam mata, dan ia membaca keseluruhan esei: bukti, ulasan, dan sama ada keduanya membina garis penaakulan.</p>
      ${bands}
      <p>Rajah melukis setiap jalur sebagai bangunan. Tanpa bukti, tesis terbaring di atas tanah. Dengan bukti umum, tapaknya berongga dan batangnya tunggul. Pada 2 mata, satu tuntutan dibuat dengan baik dan yang lain tidak, maka bumbung senget. Pada 3, setiap tapak padu tetapi ulasan satu tuntutan kurang. Pada 4, setiap tiang sampai ke atas.</p>
      <p>Peraturan penilaian menyatakan apa yang membezakan jalur-jalur itu:</p>
      <ul>
        <li><b>2 mata</b>: campuran bukti khusus dan generalisasi luas; penerangan yang simplistik, tidak tepat atau berulang; satu perkara dibuat dengan baik tetapi tidak beberapa; hubungan antara tuntutan tidak diterangkan, sehingga “a line of reasoning is not clearly established.”</li>
        <li><b>3 mata</b>: bukti menyokong tuntutan secara seragam, dan hujah disusun sebagai garis penaakulan yang mengandungi beberapa tuntutan sokongan, tetapi ulasan mungkin gagal menyepadukan sesetengah bukti atau gagal menyokong tuntutan utama.</li>
        <li><b>4 mata</b>: sama seperti itu, dengan bukti setiap tuntutan “clearly explained.”</li>
      </ul>
      <p>Satu lagi peraturan: tulisan yang kesalahan tatabahasa atau mekaniknya mengganggu komunikasi tidak boleh memperoleh mata keempat.</p>`,
    cam: { target: [ST.bands, 2.0, 0], az: -4, el: 12, dist: 78 }, lit: 'marker', look: {}, scene: 'bands',
    fig: "Baris B, jalur demi jalur",
  },
  {
    kicker: "S3 · baris rubrik B", title: "Satu perenggan, dari 1 hingga 4", sub: "perenggan contoh diperbaiki langkah demi langkah",
    body: `
      <p class="lede">Baris B menilai keseluruhan esei, bukan satu perenggan. Tetapi langkah yang menaikkan skor berlaku perenggan demi perenggan. Berikut satu perenggan isi tulisan Atlas untuk satu gesaan Atlas, disemak tiga kali.</p>
      ${bq(PROMPT_E, "gesaan Atlas; petikan itu daripada “Self-Reliance”")}
      <p>Tesis: <i>Changing your mind is a strength when you stay consistent about how you decide, not about what you decided.</i></p>
      ${bq("Many inventors changed their ideas and became successful. People in history were not always consistent. This shows that consistency is not always good.", "seperti jalur 1 mata: bukti umum, ringkasan")}
      ${bq("The Wright brothers changed their minds. In 1901 their glider did not fly the way they expected, so they built a wind tunnel. This shows that changing your mind can lead to success. Many scientists also change their theories.", "seperti jalur 2 mata: sedikit bukti khusus, penerangan simplistik, satu generalisasi")}
      ${bq("The Wright brothers succeeded by abandoning their own conclusions. When their 1901 glider lifted far less than the published tables predicted, they built a wind tunnel that fall and tested about two hundred wing shapes. On December 17, 1903, they flew. Their inconsistency led to success.", "seperti jalur 3 mata: bukti khusus; ulasan nipis")}
      ${bq("The Wright brothers succeeded by abandoning their own conclusions. When their 1901 glider lifted far less than the published tables predicted, they built a wind tunnel that fall and tested about two hundred wing shapes. On December 17, 1903, they flew. What carried them was not loyalty to a plan but loyalty to a method: they were consistent about testing and inconsistent about results. Emerson’s “foolish” consistency is the second kind, holding a conclusion after the evidence has turned against it. The useful kind is a commitment to how you decide, which is why stubbornness is not the same as principle.", "seperti jalur 4 mata: bukti khusus, diterangkan secara konsisten, dikaitkan dengan garis penaakulan")}
      <p>Setiap semakan melakukan satu perkara: menggantikan yang umum dengan yang khusus, kemudian membuang ringkasan, kemudian menerangkan apa yang dibuktikan oleh bukti dan bagaimana ia memajukan tesis.</p>`,
    cam: { target: [ST.bands + 9.15, 2.0, 0], az: -10, el: 12, dist: 40 }, lit: 'band4', look: {}, scene: 'bands',
    fig: "Disemak untuk mencapai skor",
  },
  {
    kicker: "S3 · baris rubrik C", title: "Kecanggihan", sub: "kerumitan, konteks, dan gaya yang berfungsi",
    body: `
      <p class="lede">Baris C bernilai satu mata: “Demonstrates sophistication of thought and/or a complex understanding of the rhetorical situation.” Ini mata yang paling sukar dalam rubrik, dan peraturan penilaian menyenaraikan empat cara untuk memperolehnya.</p>
      <ol>${M.ROUTES.map(r => `<li>${r}</li>`).join('')}</ol>
      <p>Rajah menunjukkan dua yang pertama. Tapak hujah meluas menjadi <b>konteks yang lebih luas</b>, dan pendirian lain timbul di sekelilingnya. Kemudian dua tarikan bertindak pada bumbung dari arah bertentangan, dan ia menahan kedua-duanya: satu <b>ketegangan</b>, diteroka dan bukan diabaikan.</p>
      <p>Apa yang <i>tidak</i> memperoleh mata itu, mengikut contoh peraturan itu sendiri:</p>
      <ul>
        <li>generalisasi menyeluruh yang dikemukakan sebagai konteks: “In a world where …”, “Since the beginning of time …”;</li>
        <li>hanya mengisyaratkan hujah lain: “While some may argue that …”, “Some people say …”;</li>
        <li>ayat atau perbendaharaan kata yang rumit tetapi tidak menambah baik hujah.</li>
      </ul>
      <p>Dan mata itu “awarded only if the sophistication of thought or complex understanding is part of the student’s argument, not merely a phrase or reference.” Satu ayat bijak dalam kesimpulan tidak mencukupi. Rancang untuknya: pilih tesis yang mempunyai ketegangan sebenar (kesederhanaan membebaskan kita, namun sesetengah tanggungjawab tidak boleh dibuang), biarkan setiap perenggan isi mengujinya, dan akhiri dengan implikasi hujah itu melangkaui gesaan, atau di mana ia tidak lagi benar.</p>`,
    cam: { target: [ST.context, 2.4, 0], az: -6, el: 18, dist: 52 }, lit: 'context', look: {}, scene: 'context',
    fig: "Hujah dalam konteksnya",
  },
  {
    kicker: "S3 · pengenalan dan kesimpulan", title: "Pengenalan dan kesimpulan", sub: "masuk dan keluar, dalam masa terhad",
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
    fig: "Masuk, melalui, dan keluar",
  },
  {
    kicker: "S3 · esei contoh", title: "Satu esei contoh yang penuh", sub: "tentang “Simplify, simplify” oleh Thoreau",
    body: `
      <p class="lede">An Atlas-written essay of the kind a strong student can write in forty minutes, on the prompt from this chapter.</p>
      ${bq(PROMPT_T, "gesaan (tulisan Atlas)")}
      <blockquote>
        <p>Thoreau went to Walden Pond to front what he called “only the essential facts of life,” and the advice he brought back, “Simplify, simplify,” sounds like a call to own less and do less. But the people who have simplified well did not end up with emptier lives; they ended up with fuller attention. Simplifying is worth it only when what we cut makes room for something that matters more, a test that many of our simplifications fail.</p>
        <p>Thoreau’s own experiment shows that simplicity was a means, not an end. He lived at the pond, by his own count, “two years and two months,” and then returned to town. Even in the woods he could not escape obligation: near the end of his first summer he was jailed for refusing to pay a tax to a state that, he wrote, “buys and sells men, women, and children.” Clearing away a hundred small details did not free him from the one large one; it let him see it. A man who needs little cannot easily be threatened with losing it, so his simple life made his refusal possible.</p>
        <p>Benjamin Franklin simplified the other way, by adding rather than removing, and his example shows that the test is purpose, not quantity. In his <i>Autobiography</i> he describes “a little book” with a page for each of thirteen virtues, ruled in red ink into a column for each day, and he gave “a week’s strict attention” to one virtue at a time. That is more detail, not less. Yet it simplified his days, because it turned a vague ambition, to be good, into one task a week. What makes an act simplifying is not how much it removes but whether it points attention at what matters.</p>
        <p>The same test explains why so many modern simplifications fail. Last spring I deleted every app on my phone except messages and a calendar, and for two weeks I felt lighter. Then I noticed I was spending the saved hours on the same feeds in a browser. I had cut the icons, not the habit, and nothing had filled the space. When I later quit one of my two clubs to take a weekend job my family needed, the cut held, because it had a purpose. Some will say that calm is valuable for its own sake. There is truth in that: rest is something that matters. But rest is exactly what a good cut makes room for, so the objection passes the test rather than escaping it.</p>
        <p>“Simplify, simplify” is half of an instruction. The other half, which Thoreau’s life supplies and his slogan leaves out, is <i>for the sake of what?</i> The question matters more now that simplicity is sold to us as another app or a tidier planner. Each promises less; the honest test is whether it gives us more of what we would choose to attend to.</p>
      </blockquote>
      <p>Its quotations are verbatim: Walden’s opening chapter, “Economy,” gives the two years and two months, and “The Village” the jailing; Franklin’s book of virtues and its weekly plan are in his <i>Autobiography</i>.<!-- https://www.gutenberg.org/cache/epub/205/pg205.txt · https://www.gutenberg.org/cache/epub/20203/pg20203.txt --></p>`,
    cam: { target: [ST.essay + 0.5, 2.6, 0], az: 10, el: 14, dist: 48 }, lit: 'body', look: {}, scene: 'essay',
    fig: "Satu esei penuh",
  },
  {
    kicker: "S3 · menilai contoh", title: "Contoh itu, dinilai baris demi baris", sub: "tesis, bukti dan ulasan, kecanggihan (sophistication)",
    body: `
      <p class="lede">Esei contoh itu memperoleh ${M.SAMPLE_TOTAL} daripada ${M.MAX}. Rajah menambah mata-matanya satu baris demi satu baris.</p>
      <p><b>Baris A, ${M.SAMPLE.A} daripada ${row('A').max}.</b> Ayat terakhir pengenalan mengambil pendirian yang boleh dipertahankan dan dihadkan: memudahkan hidup berbaloi <i>only when</i> apa yang dibuang memberi ruang kepada sesuatu yang lebih penting. Ia bukan ulangan gesaan, bukan kedua-dua pihak, dan bukan fakta yang jelas. Pembaca yang munasabah boleh tidak bersetuju.</p>
      <p><b>Baris B, ${M.SAMPLE.B} daripada ${row('B').max}.</b> Setiap tuntutan mempunyai bukti khusus: dua tahun dua bulan Thoreau dan malamnya dalam penjara (sejarah dan bacaan), buku tiga belas kebajikan Franklin (bacaan), aplikasi yang dipadam dan kelab yang ditinggalkan (pengalaman peribadi). Ulasannya menerangkan secara konsisten apa yang dibuktikan oleh setiap contoh (“a man who needs little cannot easily be threatened with losing it”; “not how much it removes but whether it points attention at what matters”). Tuntutan-tuntutan itu membentuk garis penaakulan: kesederhanaan sebagai cara (Thoreau), ujiannya ialah tujuan (Franklin), ujian itu menerangkan kegagalan (pengalaman). Setiap perenggan bermula dengan mengaitkan kembali kepada perenggan sebelumnya.</p>
      <p><b>Baris C, ${M.SAMPLE.C} daripada ${row('C').max}.</b> Esei itu meneroka satu ketegangan sepanjang esei dan bukan sekali sahaja: Thoreau dan Franklin memudahkan hidup ke arah yang bertentangan, dan esei menyelesaikannya dengan satu ujian. Ia mengakui dan menyangkal bantahan sebenar (ketenangan demi ketenangan itu sendiri) dan bukan sekadar mengisyaratkannya. Dan kesimpulan meletakkan hujah dalam konteks yang lebih luas, kesederhanaan yang dijual sebagai produk, iaitu satu implikasi, bukan generalisasi menyeluruh. Kecanggihan itu ialah sebahagian daripada hujah, bukan satu frasa.</p>
      <p>Apa yang akan menyebabkan mata hilang: buang ulasan perenggan Franklin dan Baris B jatuh kepada 3; gantikan tesis dengan “Simplifying has pros and cons” dan Baris A ialah 0, walaupun Baris B tetap dinilai; buang pengakuan dan perbezaan Franklin dan Baris C tidak mungkin diperoleh.</p>`,
    cam: { target: [ST.score, 3.0, 0], az: -6, el: 10, dist: 40 }, lit: 'rowB', look: {}, scene: 'score',
    fig: "Enam daripada enam, baris demi baris",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const bandFacts = b => () => [['points', `${b.pts} daripada 4`], ['evidence', b.evidence], ['commentary', b.commentary]];
const BP = Object.fromEntries(M.BANDS.map((b, i) => [`band${i}`, { text: `Baris B pada ${b.pts}: ${b.pts === 0 ? "tesis terbaring di atas tanah; tiada apa yang menopangnya" : b.pts === 1 ? "tapak berongga, batang tunggul: bukti umum, dirumuskan" : b.pts === 2 ? "satu tuntutan dibuat dengan baik, yang lain tidak: bumbung senget" : b.pts === 3 ? "tapak padu di mana-mana, ulasan satu tuntutan pendek" : "setiap tuntutan atas bukti khusus, setiap tiang sampai ke atas"}.`, facts: bandFacts(b) }]));
const rowFacts = k => s => { const n = M.scoreN(M.U(s, 'score')), r = row(k); const before = k === 'A' ? 0 : k === 'B' ? M.SAMPLE.A : M.SAMPLE.A + M.SAMPLE.B; return [['row', `${r.key}: ${r.name}`], ['skills', r.skills], ["contoh memperoleh", `${Math.min(Math.max(n - before, 0), M.SAMPLE[k])} of ${r.max}`]]; };
export const PLATES = {
  ground: { text: "Gesaan: subjek khususnya ialah tapak yang menanggung seluruh hujah. Bina di luar subjek itu dan esei tidak menjawab gesaan.", facts: () => [["ayat tetap", `${M.STABLE} …`]] },
  evidence: { text: "Bukti: tapaknya. Fakta, contoh, butiran, pengalaman yang khusus, masing-masing di bawah satu tuntutan.", facts: () => [['kinds', "bacaan, sejarah, peristiwa semasa, pemerhatian, pengalaman"]] },
  claims: { text: "Tuntutan: tiang-tiangnya, satu bagi setiap perenggan isi. Setiap satu ialah sebab mengapa tesis itu benar, dan setiap satu memerlukan buktinya sendiri.", facts: () => [['typical', 'three']] },
  thesis: { text: "Tesis: bumbungnya, pendirian yang dipertahankan oleh seluruh esei. Baris A hanya meminta ia boleh dipertahankan dan menjawab gesaan.", facts: () => [["Baris A", `0–${row('A').max}`]] },
  counter: { text: "Hujah balas: kes terkuat terhadap tesis, menolaknya dari satu sisi.", facts: s => [['now', M.windStep(M.U(s, 'building'))]] },
  rebuttal: { text: "Sangkalan: ia mengakui apa yang benar dalam bantahan dan menjawab selebihnya, menahan tesis.", facts: () => [['moves', "mengakui · menyangkal · menolak"]] },
  sheet: { text: "Gesaan: satu pengenalan, kemudian satu ayat tugasan.", facts: () => [['task', "argue your position: satu tuntutan, disokong dengan bukti"]] },
  pintro: { text: "Pengenalan berubah setiap tahun: petikan dan penulisnya, satu konsep, atau latar belakang sesuatu isu.", facts: s => [['now', M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].kind]] },
  stable: { text: "Ayat tetap, sama dalam setiap gesaan Soalan 3.", facts: () => [['text', `${M.STABLE} [specific subject].`]] },
  slot: { text: "Subjek khusus: bahagian dalam kurungan, dan apa yang mesti diambil pendirian oleh tesis.", facts: s => [['now', M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].subject]] },
  subject: { text: "Subjek, perkataan demi perkataan. Kebanyakan perkataannya tidak perlu ditakrifkan.", facts: () => [['subject', M.WORDS.join(' ')]] },
  terms: { text: "Istilah utama: perkataan yang maknanya ditentukan oleh pendirian anda.", facts: () => Object.keys(M.OPEN).map(k => [k, M.OPEN[k].join(' ')]) },
  questions: { text: "Soalan yang ditimbulkan oleh istilah utama. Jawapan anda menjadi tesis dan hadnya.", facts: () => Object.values(M.OPEN).flat().map(q => ['', q]) },
  claimsA: { text: "Tuntutan di atas buktinya, bersedia menyokong tesis, jika ada.", facts: () => [['claims', '3']] },
  candidate: { text: "Tesis yang sedang dicuba. Hanya pendirian yang boleh dipertahankan kekal di atas tiang.", facts: s => { const t = M.THESES[M.turn(s, 'roofs', M.THESES.length).k]; return [['thesis', `“${t.text}”`], ["Baris A", t.verdict]]; } },
  drawers: { text: "Lima laci bukti. Soalan 3 tiada sumber: laci-laci ini milik anda.", facts: s => { const sc = M.SOURCES[M.turn(s, 'sources', M.SOURCES.length).k]; return [['drawer', sc.name], ['example', sc.ex]]; } },
  pile: { text: "Bukti anda, dikumpul sebelum menulis: cukup untuk tiga tuntutan, daripada lebih satu jenis.", facts: s => [['gathered', `${Math.min(M.turn(s, 'sources', M.SOURCES.length).k + 1, M.SOURCES.length)} of ${M.SOURCES.length}`]] },
  solid: { text: "Bukti khusus: boleh disemak, maka ia bertahan.", facts: () => [['example', M.SPEC.specific]] },
  hollow: { text: "Bukti umum: tidak boleh disemak, maka di bawah keraguan pembaca ia retak.", facts: () => [['example', M.SPEC.general]] },
  claimL: { text: "Satu tuntutan di atas bukti khusus.", facts: () => [['holds', 'yes']] },
  claimR: { text: "Tuntutan yang sama di atas bukti umum.", facts: s => [['holds', M.footU(M.U(s, 'footing')).crack > 0.5 ? "tidak: ia tenggelam" : "belum dibebani"]] },
  load: { text: "Keraguan pembaca: beban yang mesti ditanggung oleh setiap tuntutan. Pembaca AP berpendidikan, adil dan belum yakin.", facts: () => [['reader', "ragu-ragu, bukan bermusuhan"]] },
  clock: { text: `Kira-kira ${E.per} minit setiap esei, dibahagi lebih kurang ${P.map(p => `${p.min} ${p.name}`).join(' · ')}.`, facts: s => { const m = M.planMin(M.U(s, 'plan')); return [['minute', `${m.toFixed(1)} of ${M.PLAN_MIN}`], ['now', M.planStep(m)]]; } },
  plan: { text: "Rancangan: satu tesis, tiga tuntutan dalam susunan yang membina, satu bukti di bawah setiap satu.", facts: () => [['time', `${P[0].min} minutes`]] },
  draft: { text: "Esei, ditulis daripada rancangan: pengenalan, tiga perenggan isi, kesimpulan; kemudian baca semula.", facts: () => [['paragraphs', `${M.PARTS.length}`]] },
  evid: { text: "Bukti perenggan: satu contoh khusus.", facts: () => [['example', M.SPEC.specific]] },
  claim: { text: "Tuntutan: ayat pertama perenggan, satu sebab mengapa tesis itu benar.", facts: () => [['not', "fakta, topik, atau rumusan"]] },
  commentary: { text: "Ulasan: bagaimana dan mengapa bukti membuktikan tuntutan, dan apa yang tuntutan itu tambahkan kepada tesis.", facts: s => [['now', M.colStep(M.U(s, 'column'))]] },
  share: { text: "Bahagian perenggan daripada tesis: apa yang dipikulnya setelah ulasannya ada.", facts: () => [["dibawa oleh", "ulasan"]] },
  nocomment: { text: "Bukti dan tuntutan tanpa ulasan di antaranya: pembaca dibiarkan membuat kaitan sendiri, dan biasanya tidak berbuat demikian.", facts: () => [["Baris B", "rumusan, bukan penerangan"]] },
  claimsQ: { text: "Tuntutan: apa yang sebenarnya boleh disokong oleh bukti.", facts: () => [['claims', '3']] },
  qthesis: { text: "Tesis, seluas tuntutannya: dihadkan dengan pengubah suai skop dan syarat.", facts: () => [['qualified', M.QUAL.qualified]] },
  overhang: { text: "Pelampauan: perkataan mutlak yang menjanjikan lebih daripada yang dipegang oleh bukti.", facts: () => [['absolute', M.QUAL.absolute]] },
  marker: { text: "Jalur yang sedang dibaca. Baris B menilai keseluruhan esei, dari 0 hingga 4.", facts: s => { const b = M.BANDS[M.turn(s, 'bands', M.BANDS.length).k]; return [['points', `${b.pts}`], ['evidence', b.evidence], ['commentary', b.commentary]]; } },
  ...BP,
  context: { text: "Konteks yang lebih luas: apa yang disiratkan oleh hujah melangkaui gesaan, dan di mana hadnya.", facts: () => [["Baris C", `0–${row('C').max}`]] },
  yours: { text: "Hujah anda: tesis di atas tuntutannya, kini satu suara di antara yang lain.", facts: () => [['claims', '3']] },
  others: { text: 'Other positions: “effectively entering into an ongoing conversation about a subject means engaging the positions that have already been considered and argued about”.', facts: () => [['engage', "mengakui, menyangkal, menolak"]] },
  tension: { text: "Satu ketegangan: dua perkara yang kedua-duanya benar, saling menarik, diteroka sepanjang esei dan bukan disebut sekali.", facts: () => [['example', "kesederhanaan membebaskan kita; sesetengah tanggungjawab tidak boleh dibuang"]] },
  intro: { text: "Pengenalan: bingkaikan idea dalam istilah anda sendiri, kemudian nyatakan tesis.", facts: () => [['length', "dua hingga empat ayat"]] },
  body: { text: "Perenggan isi: tuntutan, bukti khusus, ulasan, masing-masing membina atas yang sebelumnya.", facts: () => [['count', "biasanya 3"]] },
  conclusion: { text: "Kesimpulan: tesis, diperluas, dan mengapa ia penting melangkaui gesaan.", facts: () => [['answers', "so what?"]] },
  links: { text: "Garis penaakulan: peralihan yang menunjukkan bagaimana setiap tuntutan menyusul daripada yang sebelumnya.", facts: () => [['examples', "even so · the same is true · more telling still"]] },
  rowA: { text: "Baris A: tesis yang menjawab gesaan dengan pendirian yang boleh dipertahankan.", facts: rowFacts('A') },
  rowB: { text: "Baris B: bukti khusus untuk setiap tuntutan, diterangkan secara konsisten, dalam garis penaakulan.", facts: rowFacts('B') },
  rowC: { text: "Baris C: kecanggihan (sophistication) pemikiran atau kefahaman yang kompleks tentang situasi retorik.", facts: rowFacts('C') },
};
