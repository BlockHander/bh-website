// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Steps and counts come from model.js. Every quotation is verbatim from the public-domain text fetched
// from the URL in the comment beside it; drafts and examples marked as written for Atlas are ours.
import * as M from './model.js';
import { ST } from './world.js';

// a passage set off from the text, with its source
const q = (t, who) => `<blockquote style="margin: 14px 0; border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.45 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></blockquote>`;
// an Atlas-written example, set off the same way but marked as ours
const ex = (t, who = 'written for Atlas') => q(t, who);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const C = M.COMPONENTS, CX = M.CONTEXTS;

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Rhetorical situation', sub: 'writer, audience, exigence, purpose',
    body: `
      <p class="lede">No one writes into a vacuum. Something happens, someone decides to answer it, and they shape what they say for the particular people who will read or hear it.</p>
      <p>The figure is that idea as a paper diorama. A red spark, the <b>exigence</b>, sets it off. The <b>writer</b> at the desk produces a <b>message</b>, a sheet that travels toward a ring, the <b>purpose</b>, and on to an <b>audience</b> of pawns, who turn to face it. All of it stands on a floor: the <b>context</b>, the time, place and occasion.</p>
      <p>AP English Language calls this whole arrangement the <b>rhetorical situation</b>, and the course is built on one enduring understanding about it: individuals write within a particular situation and make strategic writing choices based on that situation.</p>
      <p>This chapter takes each component apart, then turns to the two things the exam asks you to do with them. As a reader, you identify the situation and explain how an argument shows an understanding of its audience’s beliefs, values or needs. As a writer, you write introductions and conclusions that fit the situation and make choices that show you understand your own audience.</p>
      <p>On the exam, rhetorical situation reading and writing questions are each 11–14% of the multiple-choice section, and both the rhetorical analysis and the argument essay ask you to demonstrate an understanding of the rhetorical situation.</p>`,
    cam: { target: [ST.stage, 2.4, 0], az: -8, el: 14, dist: 46 }, lit: 'message', look: {}, scene: 'stage',
    fig: 'A rhetorical situation',
  },
  {
    kicker: '1.A · the six components', title: 'The rhetorical situation', sub: 'exigence, writer, message, purpose, audience, context',
    body: `
      <p class="lede">The rhetorical situation of a text collectively refers to six things: the exigence, the purpose, the audience, the writer, the context and the message.</p>
      ${tbl(['component', 'ask'], C.map(c => [`<b>${c.name}</b>`, c.q]))}
      <p>Take one real case. In August 1862, sixteen months into the Civil War, Horace Greeley, editor of the <i>New York Tribune</i>, printed an open letter to President Lincoln demanding that he act against slavery. Lincoln answered in public:</p>
      ${q('I have just read yours of the 19th instant, addressed to myself through the “New York Tribune.” … As to the policy I “seem to be pursuing,” as you say, I have not meant to leave any one in doubt. I would save the Union. I would save it in the shortest way under the Constitution.', 'Abraham Lincoln, letter to Horace Greeley, August 22, 1862')}
      ${tbl(['', 'in this letter'], [['exigence', 'Greeley’s public letter accusing him of an unclear policy'], ['writer', 'the president, writing to an old friend and critic'], ['message', 'his one aim is to save the Union'], ['purpose', 'to end doubt about his policy, publicly'], ['audience', 'Greeley, and the newspaper readers watching'], ['context', 'August 1862, the war going badly; a reply in print']])}
      <p>The components depend on each other. Because Greeley wrote <i>through</i> a newspaper, Lincoln’s real audience was the public too, and a public audience shaped what a president could say. That is what “strategic writing choices based on that situation” means.</p>`,
    // Lincoln text: https://www.gutenberg.org/cache/epub/14721/pg14721.txt (Speeches & Letters of Abraham Lincoln, 1832-1865)
    cam: { target: [ST.stage, 2.2, 0], az: 10, el: 18, dist: 44 }, lit: 'audience', look: {}, scene: 'stage',
    fig: 'Six components, one situation',
  },
  {
    kicker: '1.A · exigence', title: 'Exigence', sub: 'what prompts a text',
    body: `
      <p class="lede">The <b>exigence</b> is the part of a rhetorical situation that inspires, stimulates, provokes or prompts a writer to create a text.</p>
      <p>It is usually specific: an event, a crisis, a decision, another text, an invitation to speak. In the figure an event sends out rings. They reach everyone, but only the writer answers, and a text rises from the desk.</p>
      <p>On April 2, 1917, Woodrow Wilson opened his speech to a special session of Congress by naming his exigence:</p>
      ${q('I have called the Congress into extraordinary session because there are serious, very serious, choices of policy to be made, and made immediately, which it was neither right nor constitutionally permissible that I should assume the responsibility of making. On the 3rd of February last, I officially laid before you the extraordinary announcement of the Imperial German government that on and after the 1st day of February it was its purpose to put aside all restraints of law or of humanity and use its submarines to sink every vessel that sought to approach either the ports of Great Britain and Ireland or the western coasts of Europe …', 'Woodrow Wilson, address to Congress, April 2, 1917')}
      <p>The exigence is Germany’s unrestricted submarine warfare, and the decision it forced. It is not the same as the subject (war with Germany) or the purpose (to ask Congress to declare war).</p>
      <ul>
        <li><b>Exigence</b> answers <i>why now?</i> It comes before the text.</li>
        <li><b>Purpose</b> answers <i>what for?</i> It is what the text hopes to bring about.</li>
        <li><b>Context</b> answers <i>when, where, on what occasion?</i> It surrounds the text.</li>
      </ul>
      <p>An exigence question on the exam often has a distractor that is true of the period but not what prompted <i>this</i> text. Look for the cause the writer reacts to, often named in the headnote or the first lines.</p>`,
    // Wilson: https://millercenter.org/the-presidency/presidential-speeches/april-2-1917-address-congress-requesting-declaration-war
    cam: { target: [ST.spark - 1.5, 1.4, 0], az: -10, el: 26, dist: 42 }, lit: 'event', look: {}, scene: 'spark',
    fig: 'An event that asks for an answer',
  },
  {
    kicker: '1.A · purpose and message', title: 'Purpose and message', sub: 'what the writer hopes to accomplish, and what the text says',
    body: `
      <p class="lede">The <b>purpose</b> of a text is what the writer hopes to accomplish with it. Writers may have more than one purpose in a text. The <b>message</b> is the main idea the text conveys.</p>
      <p>State a purpose as a verb: to inform, to explain, to persuade, to refute, to defend, to rally, to console, to move an audience to act. The figure aims one message at three rings; each one it reaches stays lit, because one text can do several things.</p>
      <p>Lincoln’s reply to Greeley gives its message in one sentence:</p>
      ${q('My paramount object in this struggle is to save the Union, and not either to save or to destroy slavery. If I could save the Union without freeing any slave, I would do it; if I could save it by freeing all the slaves, I would do it; and if I could save it by freeing some and leaving others alone, I would also do that.', 'Abraham Lincoln, letter to Horace Greeley, August 22, 1862')}
      <p>And it closes by naming two purposes, an official one and a personal one:</p>
      ${q('I have here stated my purpose according to my views of official duty, and I intend no modification of my oft-expressed personal wish that all men everywhere could be free.', 'the same letter')}
      <p>Read the context and the layers show. Lincoln had already read a draft of an emancipation proclamation to his cabinet that July; he issued the preliminary proclamation a month after this letter, in September. One purpose was to answer Greeley. Another, many historians argue, was to prepare the public: if freeing the enslaved would save the Union, he had just said he would do it.</p>
      <p>A strong purpose statement on the exam names the action, the audience and the effect: “to reassure anxious depositors that reopened banks are safe,” not “to talk about banks.”</p>`,
    // Lincoln text: https://www.gutenberg.org/cache/epub/14721/pg14721.txt
    cam: { target: [ST.aim, 1.6, 0], az: -12, el: 16, dist: 42 }, lit: 'aims', look: {}, scene: 'aim',
    fig: 'One message, more than one aim',
  },
  {
    kicker: '1.A · audience', title: 'Audience', sub: 'shared and individual beliefs, values, needs and backgrounds',
    body: `
      <p class="lede">An <b>audience</b> of a text has shared as well as individual beliefs, values, needs and backgrounds.</p>
      <p>The figure gives each pawn a badge for what it values. Some badges are shared across the room (blue); others belong to one person or one group (grey). A writer can count on the shared ones and has to manage the rest.</p>
      <p>John F. Kennedy’s inaugural address (January 20, 1961) had an enormous audience, and he divided it aloud, group by group:</p>
      ${q('To those old allies whose cultural and spiritual origins we share, we pledge the loyalty of faithful friends. … To those new states whom we welcome to the ranks of the free, we pledge our word that one form of colonial control shall not have passed away merely to be replaced by a far more iron tyranny. … Finally, to those nations who would make themselves our adversary, we offer not a pledge but a request: that both sides begin anew the quest for peace …', 'John F. Kennedy, inaugural address, January 20, 1961')}
      <p>Each group gets what it needs: allies, loyalty; newly independent nations, a promise against a new “tyranny”; adversaries, a request rather than a pledge. Underneath runs what they were all assumed to share: the wish to survive the nuclear age.</p>
      <ul>
        <li>The <b>intended audience</b> is who the writer addresses or has in mind; a text may have a primary audience and others listening in.</li>
        <li>The audience in a headnote (“delivered to the graduating class of a women’s college”) is evidence. So are pronouns: <i>we</i>, <i>you</i>, “my fellow citizens.”</li>
        <li>Ask what this audience already believes, what it values, what it needs, and what background it brings to the subject.</li>
      </ul>`,
    // Kennedy: https://millercenter.org/the-presidency/presidential-speeches/january-20-1961-inaugural-address
    cam: { target: [ST.crowd, 0.8, 0.6], az: -6, el: 22, dist: 35 }, lit: 'values', look: { appeal: 0 }, scene: 'crowd',
    fig: 'An audience, with its values',
  },
  {
    kicker: '1.A · context', title: 'Context', sub: 'time, place and occasion',
    body: `
      <p class="lede">Writers create texts within a particular <b>context</b> that includes the time, place and occasion.</p>
      ${tbl(['', 'time', 'place', 'occasion'], CX.map(c => [c.who, c.time, c.place, c.occasion]))}
      <p>The figure carries one message across those three contexts, and it changes shape in each. The same president, eight days apart, sounds different. At the Capitol, inaugurated in the depth of the Depression, Franklin Roosevelt spoke to the ceremony:</p>
      ${q('This is a day of national consecration. And I am certain that on this day my fellow Americans expect that on my induction into the Presidency I will address them with a candor and a decision which the present situation of our people impels.', 'Franklin D. Roosevelt, first inaugural address, March 4, 1933')}
      <p>On the radio, after closing every bank in the country, he spoke to families at home:</p>
      ${q('First of all let me state the simple fact that when you deposit money in a bank the bank does not put the money into a safe deposit vault.', 'Franklin D. Roosevelt, fireside chat, March 12, 1933')}
      <p>The occasion sets expectations. An inauguration calls for solemn, national language (“consecration”); a radio talk to worried depositors calls for plain explanation (“the simple fact”). Each kind of text also has <b>conventions</b>: a letter has a greeting, a speech can address its hearers directly, an editorial takes a side. Context includes what was happening then: the bank runs, the war, the debate the text joins.</p>`,
    // inaugural: https://millercenter.org/the-presidency/presidential-speeches/march-4-1933-first-inaugural-address
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    cam: { target: [ST.context, 0.4, 0], az: -4, el: 24, dist: 41 }, lit: 'now', look: {}, scene: 'context',
    fig: 'The same kind of message, three contexts',
  },
  {
    kicker: '1.A · the writer', title: 'The writer', sub: 'position, relationship and credibility',
    body: `
      <p class="lede">The <b>writer</b> is the person who creates the text, and the writer’s position (role, experience, relationship to the audience) shapes how the audience hears it.</p>
      <p>Writers’ choices of syntax and diction influence how the audience perceives them and may influence how far the audience accepts the argument. In the figure, the writer stands on blocks of standing; the audience’s trust is the bar at the right. A loaded word lands and knocks the top block askew.</p>
      <p>Dwight Eisenhower opened his farewell address with his standing:</p>
      ${q('Three days from now, after half a century in the service of our country, I shall lay down the responsibilities of office as, in traditional and solemn ceremony, the authority of the Presidency is vested in my successor.', 'Dwight D. Eisenhower, farewell address, January 17, 1961')}
      <p>That standing is the point of the speech. The general who commanded the Allied invasion of Europe then warned against “the acquisition of unwarranted influence, whether sought or unsought, by the military-industrial complex.” From a critic of the military that would be expected; from him it was news. He leans on it again near the end: “As one who has witnessed the horror and the lingering sadness of war …”</p>
      <ul>
        <li><b>Credibility</b> is how far this audience trusts this writer on this subject. It can come from experience, office or expertise, from shared values, or from fairness to the other side.</li>
        <li>Word choice may reflect a writer’s <b>bias</b> and may affect credibility with a particular audience: a sneering label can please readers who agree and lose the ones the writer needs.</li>
        <li>The writer and the voice of the text can differ. A satirist may write as a speaker he despises (see the page on reading questions).</li>
      </ul>`,
    // Eisenhower: https://millercenter.org/the-presidency/presidential-speeches/january-17-1961-farewell-address
    cam: { target: [ST.writer + 1.2, 1.6, 0], az: -10, el: 14, dist: 35 }, lit: 'standing', look: {}, scene: 'writer',
    fig: 'Standing, and what a word does to it',
  },
  {
    kicker: '1.B · beliefs, values, needs', title: 'Writing to an audience’s values', sub: 'how an argument shows it understands its audience',
    body: `
      <p class="lede">Writers’ perceptions of an audience’s values, beliefs, needs and background guide the choices they make. To achieve a purpose, writers make choices in an attempt to relate to an intended audience’s emotions and values.</p>
      <p>The figure passes a message across the room carrying one value (blue). Those who hold it turn toward it; the rest turn away. The exam asks you to explain how an argument does that: which belief, value or need it reaches for, and with what choice.</p>
      <p>In 1792 Mary Wollstonecraft dedicated <i>A Vindication of the Rights of Woman</i> to Talleyrand, a French statesman whose recent report on national education gave girls far less schooling than boys:</p>
      ${q('Having read with great pleasure a pamphlet, which you have lately published, on National Education, I dedicate this volume to you, the first dedication that I have ever written, to induce you to read it with attention; and, because I think that you will understand me, which I do not suppose many pert witlings will, who may ridicule the arguments they are unable to answer.', 'Mary Wollstonecraft, dedication of A Vindication of the Rights of Woman, 1792')}
      <p>She appeals to what he values: his own pamphlet, his reason, his place above “pert witlings.” Later she asks him to “weigh” her argument and insists “I plead for my sex, not for myself,” answering the suspicion that she writes from self-interest.</p>
      <p>Arguments seek to persuade or motivate action through <b>appeals</b>, the modes of persuasion:</p>
      <ul>
        <li>to the audience’s trust in the writer (<b>ethos</b>): her disinterested motive;</li>
        <li>to its reason (<b>logos</b>): his own principles of education, carried to their end;</li>
        <li>to its emotions and values (<b>pathos</b>): “the firm tone of humanity.”</li>
      </ul>
      <p>On the exam, a good answer connects a choice to the audience: not “she uses flattery,” but “she praises his pamphlet so that rejecting her argument would mean rejecting his own principles.”</p>`,
    // Wollstonecraft: https://www.gutenberg.org/cache/epub/3420/pg3420.txt
    cam: { target: [ST.crowd, 0.8, 1.0], az: 8, el: 18, dist: 35 }, lit: 'appeal', look: { appeal: 1 }, scene: 'crowd',
    fig: 'An appeal meets its value',
  },
  {
    kicker: '1.B · comparisons and word choice', title: 'Comparisons, diction and bias', sub: 'relating to the audience, or losing it',
    body: `
      <p class="lede">Writers may make <b>comparisons</b> (similes, metaphors, analogies, anecdotes) in an attempt to relate to an audience. Effective comparisons must be shared and understood by the audience to advance the writer’s purpose.</p>
      <p>The figure lays a comparison like a plank from writer to audience. With nothing on the audience’s side to rest on, it falls; on shared experience (the blue pier) it holds, and the message crosses.</p>
      <p>Roosevelt’s fireside chat ended a bank panic with images every listener owned:</p>
      ${q('I can assure you that it is safer to keep your money in a reopened bank than under the mattress.', 'Franklin D. Roosevelt, fireside chat, March 12, 1933')}
      <p>Everyone knew the mattress. A comparison to a bond market would have been true and useless to most of them. In 1895 Booker T. Washington built his address at the Atlanta Exposition on an anecdote his listeners could picture:</p>
      ${q('A ship lost at sea for many days suddenly sighted a friendly vessel. From the mast of the unfortunate vessel was seen a signal, “Water, water; we die of thirst!” The answer from the friendly vessel at once came back, “Cast down your bucket where you are.”', 'Booker T. Washington, address at the Atlanta Exposition, September 18, 1895')}
      <p>Word choice works the same way. Writers’ choices of diction and syntax influence how the audience perceives them, and word choice may reflect biases and affect credibility with a particular audience. Roosevelt calls panic withdrawals “hoarding” and says it “has become an exceedingly unfashionable pastime”: a light, slightly mocking phrase that shames the behavior without insulting the listeners.</p>`,
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    // Washington: https://www.gutenberg.org/cache/epub/2376/pg2376.txt (Up From Slavery, chapter XIV)
    cam: { target: [ST.bridge, 1.8, 0], az: -10, el: 14, dist: 40 }, lit: 'plank', look: {}, scene: 'bridge',
    fig: 'A comparison needs a pier',
  },
  {
    kicker: '1.B · one message, two audiences', title: 'One message, two audiences', sub: 'evidence, organization and language chosen for the reader',
    body: `
      <p class="lede">Because audiences are unique and dynamic, writers must consider the perspectives, contexts and needs of the intended audience when making choices of evidence, organization and language.</p>
      <p>Roosevelt named his two audiences in his first sentence, and chose the larger one:</p>
      ${q('I want to talk for a few minutes with the people of the United States about banking—with the comparatively few who understand the mechanics of banking but more particularly with the overwhelming majority who use banks for the making of deposits and the drawing of checks.', 'Franklin D. Roosevelt, fireside chat, March 12, 1933')}
      <p>The figure splits one claim (red) into two versions and sends each to its room. Here is one claim written for Atlas twice:</p>
      ${ex('Our district should start high school at 8:30 instead of 7:25. Pushing the first bell back an hour would cost about $40,000 a year in bus contracts; the attendance and grade gains in districts that made the change suggest the cost would be repaid.', 'for the school board (written for Atlas)')}
      ${ex('What if first period started after the sun came up? An 8:30 start means an extra hour of sleep on school nights, and that hour would show up in how you feel, and in your grades, by spring.', 'for students (written for Atlas)')}
      ${tbl(['', 'school board', 'students'], [['evidence', 'cost, results in other districts', 'their own sleep and mornings'], ['organization', 'claim first, then cost and payoff', 'question first, then the change'], ['language', 'formal, third person', 'direct, second person']])}
      <p>The claim never changes; everything around it does. Showing that you see why (what each audience needs to be persuaded) is the core of the skill, as a reader and as a writer.</p>`,
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    cam: { target: [ST.two, 1.2, 0], az: -4, el: 16, dist: 41 }, lit: 'versions', look: {}, scene: 'two',
    fig: 'One claim, two versions',
  },
  {
    kicker: '1.A · reading questions', title: 'Reading questions on the situation', sub: 'how the exam asks about writer, audience, exigence and purpose',
    body: `
      <p class="lede">Every reading set opens with a headnote: “The following passage is excerpted from …”. It names the writer, the date, often the audience and occasion. Read it as part of the passage.</p>
      <p>Situation questions take a few stable forms:</p>
      <ul>
        <li>Which of the following best describes the writer’s <b>exigence</b>?</li>
        <li>The writer’s <b>primary purpose</b> in the passage is to …</li>
        <li>The <b>audience</b> of the passage is most likely …</li>
        <li>The writer refers to X most likely in order to … (a choice explained by the audience)</li>
        <li>The writer’s attitude toward the audience is best described as …</li>
      </ul>
      <p>The right answer fits the <i>whole</i> passage. The wrong ones fail in familiar ways: too narrow (true of one paragraph), too broad (true of any text), true but not what prompted this one, the wrong audience, or an extreme word the passage never supports.</p>
      <p>Purpose questions are hardest when the voice is not the writer’s. Jonathan Swift’s <i>A Modest Proposal</i> (1729) opens in the voice of a sober reformer:</p>
      ${q('It is a melancholy object to those, who walk through this great town, or travel in the country, when they see the streets, the roads, and cabbin-doors crowded with beggars of the female sex, followed by three, four, or six children, all in rags, and importuning every passenger for an alms.', 'Jonathan Swift, A Modest Proposal, 1729')}
      <p>The speaker’s purpose is to propose that the poor sell their infants as food. Swift’s purpose is the opposite: to shock his readers into seeing how the powerful already treat the Irish poor. When a question asks for the writer’s purpose, it means Swift’s.</p>`,
    // Swift: https://www.gutenberg.org/cache/epub/1080/pg1080.txt
    cam: { target: [ST.stage + 0.5, 2.4, 0], az: -18, el: 10, dist: 46 }, lit: 'purpose', look: {}, scene: 'stage',
    fig: 'Six questions to ask of every passage',
  },
  {
    kicker: '2.A · introductions', title: 'Writing an introduction', sub: 'orient, engage, focus',
    body: `
      <p class="lede">The <b>introduction</b> of an argument introduces the subject and/or writer of the argument to the audience. An introduction may present the argument’s thesis.</p>
      <p>An introduction may orient, engage and/or focus the audience by presenting quotations, intriguing statements, anecdotes, questions, statistics, data, contextualized information or a scenario. In the figure the reader steps onto the introduction, past three steps (orient, engage, focus) and the thesis, before the body begins.</p>
      <p>Henry David Thoreau opens “Civil Disobedience” (1849) with a quotation, then pushes it further than its owners meant:</p>
      ${q('I heartily accept the motto,—“That government is best which governs least;” and I should like to see it acted up to more rapidly and systematically. Carried out, it finally amounts to this, which also I believe—“That government is best which governs not at all;” …', 'Henry David Thoreau, Civil Disobedience, 1849')}
      <p>The familiar motto orients readers who know it; the twist (“not at all”) engages them; the rest of his opening focuses on the case at hand, the Mexican War.</p>
      <p>On the exam, an essay introduction is short: two to four sentences that situate the subject and end on a defensible thesis. In a rhetorical analysis it situates the text:</p>
      ${ex('Days after ordering every bank in the country closed, Franklin Roosevelt went on the radio to explain why it was safe to put money back. Speaking to “the overwhelming majority who use banks” rather than to bankers, he trades financial terms for plain facts and household images, so that by the end the panic itself, not the banks, seems the thing to fear.', 'a student introduction (written for Atlas)')}
      <p>Skip openings that could begin any essay (“Throughout history, people have …”). Ask what this audience needs first: background, a reason to care, or the claim itself, and whether the thesis works better up front or held for the end.</p>`,
    // Thoreau: https://www.gutenberg.org/cache/epub/71/pg71.txt
    cam: { target: [ST.frame - 3, 1.0, 0], az: -16, el: 18, dist: 32 }, lit: 'intro', look: {}, scene: 'frame',
    fig: 'Led in: orient, engage, focus',
  },
  {
    kicker: '2.A · conclusions', title: 'Writing a conclusion', sub: 'a unified end',
    body: `
      <p class="lede">The <b>conclusion</b> of an argument brings the argument to a unified end. A conclusion may present the argument’s thesis.</p>
      <p>It may engage and/or focus the audience by explaining the significance of the argument within a broader context, making connections, calling the audience to act, suggesting a change in behavior or attitude, proposing a solution, leaving the audience with a compelling image, explaining implications, summarizing the argument or connecting to the introduction. In the figure, once the reader arrives, an arc ties the end back to the start and an arrow points beyond the essay.</p>
      <p>Three endings, three choices from that list:</p>
      ${q('And so, my fellow Americans: ask not what your country can do for you—ask what you can do for your country.', 'John F. Kennedy, inaugural address, 1961: a call to act')}
      ${q('It is your problem no less than it is mine. Together we cannot fail.', 'Franklin D. Roosevelt, fireside chat, 1933: a change in attitude, shared')}
      ${q('To such a task we can dedicate our lives and our fortunes, everything that we are and everything that we have, with the pride of those who know that the day has come when America is privileged to spend her blood and her might for the principles that gave her birth and happiness and the peace which she has treasured. God helping her, she can do no other.', 'Woodrow Wilson, war message, 1917: significance in the largest context')}
      <p>On the exam, a conclusion that only repeats the thesis earns nothing extra. One that explains the implications or limits of the argument by situating it within a broader context is one of the ways the argument rubric’s row C names for showing sophistication. A conclusion for the school-start essay might return to the 7:25 bus stop in the dark from its introduction, now at sunrise.</p>`,
    // Kennedy: https://millercenter.org/the-presidency/presidential-speeches/january-20-1961-inaugural-address
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    // Wilson: https://millercenter.org/the-presidency/presidential-speeches/april-2-1917-address-congress-requesting-declaration-war
    cam: { target: [ST.frame + 1, 1.6, 0], az: 12, el: 18, dist: 38 }, lit: 'outro', look: {}, scene: 'frame',
    fig: 'Led out, and back to the start',
  },
  {
    kicker: '2.B · writing for an audience', title: 'Demonstrating an understanding of audience', sub: 'common ground, objections and register',
    body: `
      <p class="lede">Now turn it around: you are the writer, and your choices must show that you understand your audience’s beliefs, values or needs.</p>
      <p>Before you write, ask: who is the audience, what do they already know, what do they value, what will make them doubt me, and how do I want them to see me? The figure shows three answers at work.</p>
      <ul>
        <li><b>Common ground.</b> Start from a value you share with skeptics (the blue floor under both sides): “We all want students to be safe on the way to school.” A reader who agrees with your premise is halfway to your claim.</li>
        <li><b>Anticipate objections.</b> Name the strongest reason a reader might reject you, and answer it before they raise it (the blue blocks stopping the red arrows). A <b>concession</b> grants what is true in it; a <b>rebuttal</b> shows why it does not decide the question.</li>
        <li><b>Register and diction.</b> Choose a level of formality and words that build credibility with this reader. Avoid slang where it would undercut a serious point; don’t define terms the audience already uses, and do define ones it doesn’t.</li>
        <li><b>Evidence they trust.</b> Budget figures for a board, a teacher’s observation for parents, an experience students recognize for students.</li>
      </ul>
      ${ex('Some parents worry that a later start would push sports and jobs into the evening. That cost is real: practices would end about an hour later. But the districts that changed kept their athletic seasons by moving practices, not canceling them, and an athlete who sleeps eight hours plays better than one who sleeps six.', 'an objection anticipated, conceded and answered (written for Atlas)')}
      <p>On the argument and synthesis essays, this is also how you show complexity: an essay that sees what a thoughtful opponent would say and answers it reads as an argument made to real people.</p>`,
    cam: { target: [ST.objection, 1.2, 0], az: -12, el: 18, dist: 34 }, lit: 'answer', look: {}, scene: 'objection',
    fig: 'Objections, answered before they land',
  },
  {
    kicker: '2.B · writing questions', title: 'Writing questions on the situation', sub: 'which choice best fits this purpose and this audience',
    body: `
      <p class="lede">Writing questions give you a draft with numbered sentences and ask you to revise it. The situation questions all ask one thing: which choice does what the writer wants, for this audience?</p>
      <p>Their stems name the goal. Typical forms:</p>
      <ul>
        <li>Which of the following sentences, if placed before sentence 1, would both capture the audience’s interest and provide the most effective introduction to the topic?</li>
        <li>The writer wants to appeal to an audience of [parents, city officials, scientists]. Which version of sentence 4 best achieves this purpose?</li>
        <li>Which choice most effectively concludes the paragraph by emphasizing the significance of the argument?</li>
        <li>The writer wants to address a likely objection from readers who … Which sentence best accomplishes this goal?</li>
      </ul>
      <p>Work them like this. First, underline the goal in the stem: the audience and the job. Second, read the sentences around the gap. Third, test each choice against <i>both</i> parts of the goal: in the figure, four sentences try the gap, and only one fits it. Distractors are usually good sentences that do the wrong job: interesting but off topic, accurate but dry, persuasive to the wrong audience, or a restatement where the stem asks for significance.</p>
      ${ex('(1) Our city spends $2.1 million a year cleaning up litter. (2) A ten-cent deposit on bottles and cans would cut that cost. (3) Michigan, which pays a ten-cent deposit, has one of the highest container return rates in the country. (4) ______', 'a student draft (written for Atlas)')}
      <p>If the writer wants to end by appealing to city council members worried about the budget, the best sentence 4 returns to the city’s money (“every container returned is one the city does not pay to pick up”), not to the beauty of the parks, however true that is.</p>`,
    cam: { target: [ST.fit, 0.4, 0.6], az: -6, el: 26, dist: 30 }, lit: 'cands', look: {}, scene: 'fit',
    fig: 'Four choices, one gap',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const comp = k => C.find(c => c.key === k);
const plate = k => ({ text: `${comp(k).name}: ${comp(k).text}.`, facts: () => [['ask', comp(k).q]] });
export const PLATES = {
  exigence: plate('exigence'), writer: plate('writer'), message: plate('message'), purpose: plate('purpose'), audience: plate('audience'), context: plate('context'),
  world: { text: 'The world around the writer, where events happen to everyone.', facts: () => [['in the figure', 'the floor the rings spread across']] },
  event: { text: 'The exigence: what inspires, stimulates, provokes or prompts a writer to create a text.', facts: () => [['examples', 'an event, a crisis, a decision, another text, an invitation'], ['asks', 'why now?']] },
  writer2: { text: 'The writer, who answers the exigence with a text.', facts: () => [['in the figure', 'a sheet rises when the ring arrives']] },
  text: { text: 'The text: what the writer makes in response to the exigence.', facts: s => [['now', M.frac(M.clk(s, 'spark') / M.RING_P) < M.WRITER_D / M.RING_R ? 'not yet prompted' : 'being written']] },
  others: { text: 'Bystanders. The same event reaches them, but they do not answer it: exigence belongs to a situation, not just to an event.', facts: () => [['bystanders', '6']] },
  floor2: { text: 'The situation: a writer, a message, and what the writer wants it to do.', facts: () => [['aims', `${M.AIMS.length}`]] },
  writer4: { text: 'The writer, who decides what the text is for.', facts: () => [['purpose', 'what the writer hopes to accomplish']] },
  aims: { text: 'Purposes: a text may have more than one. Each ring the message reaches stays lit for the rest of the loop.', facts: s => { const a = M.AIMS[M.turn(s, 'aim', M.AIMS.length).k]; return [['now', a.name], ['that is', a.verb]]; } },
  message2: { text: 'The message: the main idea the text conveys. The red strip is its claim.', facts: () => [['one message', 'several purposes']] },
  floor3: { text: 'The room the audience gathers in.', facts: () => [['groups', `${M.GROUPS.length}`]] },
  audience2: { text: 'An audience: shared as well as individual beliefs, values, needs and backgrounds.', facts: () => [['people', `${M.CROWD_N}`], ['groups', `${M.GROUPS.length}`]] },
  values: { text: 'Each badge is a value a person holds. Blue: the value this message appeals to. Grey: others.', facts: () => [['hold the blue value', `${M.SHARE} of ${M.CROWD_N}`]] },
  appeal: { text: 'An appeal: a choice that reaches for a belief, value or need the audience holds. Those who hold it turn toward it.', facts: () => [['modes of persuasion', 'ethos, logos, pathos']] },
  occasion: { text: 'Three contexts: a time, a place and an occasion each.', facts: () => CX.map(c => [c.who.split(' ').pop(), `${c.time}, ${c.occasion}`]) },
  now: { text: 'The current context, in red: the situation the message is in now.', facts: s => { const c = CX[M.ctxAt(s).k]; return [['time', c.time], ['place', c.place], ['occasion', c.occasion], ['form', c.form]]; } },
  listeners: { text: 'The audience each context brings: a crowd at the Capitol, families at the radio, newspaper readers.', facts: () => [['per context', '3 in the figure']] },
  message3: { text: 'The message, reshaped by each context: formal, plain, brief.', facts: s => [['now', CX[M.ctxAt(s).k].form]] },
  floor4: { text: 'A writer and an audience.', facts: () => [['audience', '8 in the figure']] },
  standing: { text: 'The writer’s standing, built from experience, role and a stake shared with the audience.', facts: () => M.STANDING.map((n, i) => [`block ${i + 1}`, n]) },
  writer3: { text: 'The writer, perceived through what the audience knows of them and what the text shows.', facts: s => [['now', M.writerStep(M.U(s, 'writer'))]] },
  bias: { text: 'A loaded word: word choice that reveals a bias can cost credibility with the readers the writer most needs.', facts: () => [['example', 'a sneering label for the other side']] },
  audience3: { text: 'The audience, deciding how far to trust this writer on this subject.', facts: () => [['they weigh', 'standing, fairness, word choice']] },
  cred: { text: 'Credibility: how far this audience trusts this writer. It rises with standing and drops with the loaded word.', facts: s => { const p = M.writerU(M.U(s, 'writer')); return [['credibility', `${Math.round(100 * Math.max(0, (smoothIn(M.U(s, 'writer')) - 0.55 * p.tip) * (1 - p.out)))}%`]]; } },
  banks: { text: 'Writer and audience, with a gap between what one knows and the other.', facts: () => [['the bridge', 'a comparison']] },
  pier: { text: 'Shared ground: what the audience already knows or has lived. A comparison has to rest on it.', facts: () => [['example', 'a mattress, a ship at sea']] },
  plank: { text: 'A comparison: a simile, metaphor, analogy or anecdote, laid from the writer’s idea to the audience’s experience.', facts: s => [['now', M.BRIDGES[M.bridgeAt(s).k].name], ['holds', M.BRIDGES[M.bridgeAt(s).k].holds ? 'yes' : 'no']] },
  message4: { text: 'The message, crossing on a comparison that holds.', facts: () => [['crosses', 'only on shared ground']] },
  floor5: { text: 'Two rooms, two audiences.', facts: () => M.AUDS.map(a => [a.name, a.wants]) },
  claim: { text: 'The claim: the same position in both versions.', facts: () => [['changes', 'never']] },
  versions: { text: 'Two versions: evidence, organization and language chosen for each audience around one claim.', facts: () => M.AUDS.map(a => [a.name, `${a.register}; ${a.wants}`]) },
  board: { text: 'The school board: the version it gets leads with the claim, then cost and results.', facts: () => [['register', M.AUDS[0].register]] },
  students: { text: 'Students: the version they get starts with a question about their own mornings.', facts: () => [['register', M.AUDS[1].register]] },
  intro: { text: 'The introduction: orients, engages and focuses the audience, with a quotation, an intriguing statement, an anecdote, a question, a statistic, context or a scenario.', facts: () => [['steps', M.INTRO.join(', ')]] },
  thesis: { text: 'The thesis. Here it closes the introduction; an argument may hold it for the conclusion instead.', facts: () => [['where', 'introduction or conclusion']] },
  body: { text: 'The body: the line of reasoning, one paragraph at a time (Chapter 3).', facts: () => [['paragraphs', `${M.BODY_N} in the figure`]] },
  outro: { text: 'The conclusion: a unified end that explains significance, makes connections, calls to action, leaves an image, or ties back to the introduction.', facts: s => [['now', M.frameStep(M.U(s, 'frame')) || 'starting again']] },
  reader: { text: 'The reader, led in by the introduction and out by the conclusion.', facts: s => [['now', M.frameStep(M.U(s, 'frame')) || 'starting again']] },
  ground: { text: 'Common ground: a value the writer shares with skeptical readers, under both sides of the argument.', facts: () => [['example', 'we all want students safe on the way to school']] },
  argument: { text: 'The writer’s argument: its claims, standing.', facts: () => [['claims', '3']] },
  skeptics: { text: 'Skeptical readers: the part of the audience the argument most needs to win.', facts: () => [['objections', `${M.OBJ.n}`]] },
  objectionA: { text: 'An objection: a reader’s reason to doubt the argument.', facts: s => [['now', M.OBJECTIONS[M.objAt(s).k]]] },
  answer: { text: 'An answer, given before the objection lands: a concession of what is true in it, and a rebuttal.', facts: s => [['now', M.ANSWERS[M.objAt(s).k]]] },
  draft: { text: 'A draft, sentence by sentence, with one place to fill.', facts: () => [['sentences', '4, one missing']] },
  gap: { text: 'The gap: what fits is decided by the stem’s purpose and audience, not by which sentence is best in general.', facts: () => [['test', 'both parts of the goal']] },
  cands: { text: 'Four choices. One fits the purpose and audience; the others are good sentences doing the wrong job.', facts: s => { const i = [0, 1, 3, 2][M.fitAt(s).k]; return [['trying', `(${M.CANDS[i]})`], ['fits', i === M.FIT_KEY ? 'yes' : 'no']]; } },
};
function smoothIn(u) { return M.smooth(0.04, 0.42, u); }
