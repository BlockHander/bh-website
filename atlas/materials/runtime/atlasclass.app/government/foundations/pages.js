// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the document's own words.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
// a quotation from a required document, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const S = M.STATES, NH = M.NINTH, F = M.FAC, FN = M.FAC_N;
const SMALL = F.small[0] / FN.small, LARGE = F.large[0] / FN.large;
const ratTable = `<table class="data"><tr><th></th><th>state</th><th>ratified</th></tr>${S.map((s, i) => `<tr><td>${i + 1}</td><td>${s.name}</td><td>${M.dateStr(s.date)}</td></tr>`).join('')}</table>`;
const seats = `<table class="data"><tr>${S.slice().sort((a, b) => b.seats - a.seats).slice(0, 4).map(s => `<th>${s.ab}</th>`).join('')}<th>…</th><th>DE</th><th>RI</th></tr><tr>${S.slice().sort((a, b) => b.seats - a.seats).slice(0, 4).map(s => `<td>${s.seats}</td>`).join('')}<td></td><td>1</td><td>1</td></tr></table>`;
const ck = k => M.CHECKS.find(c => c.key === k);

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Foundations of American democracy', sub: 'the Constitution and federalism',
    body: `
      <p class="lede">The Constitution had to solve two problems at once: make a national government strong enough to govern, and keep it from becoming strong enough to threaten the people’s rights.</p>
      <p>The figure shows its answer in miniature. Power is split among three branches, each standing on the same base, the Constitution. Then each branch is given ways to stop the others: a veto, an override, a confirmation vote, judicial review, impeachment. Watch one check travel at a time.</p>
      <p>This chapter follows the argument in order: the ideas behind American democracy (the Declaration, the Gettysburg Address), the kinds of democracy the framers weighed, the failure of the Articles of Confederation, the compromises and the fight over ratification, the principles built into the Constitution, and <b>federalism</b>: how power is shared between the national government and the states, and how the Supreme Court has drawn that line.</p>
      <p>The AP exam gives this unit 15–22% of its weight. It expects you to know the required documents (Declaration of Independence, Gettysburg Address, Articles of Confederation, Constitution, Federalist 10, 39 and 51, Brutus No. 1; the Emancipation Proclamation, also listed for this unit, is in Chapter 3) and two required cases (<i>McCulloch v. Maryland</i>, <i>United States v. Lopez</i>), and to apply them to scenarios you have not seen.</p>`,
    cam: { target: [ST.checks - 0.4, 3.4, 0], az: -10, el: 12, dist: 54 }, lit: 'check', look: {}, scene: 'checks',
    fig: 'Power divided, and checked',
  },
  {
    kicker: '1.1', title: 'Ideals of democracy', sub: 'natural rights, consent, and the right to alter government',
    body: `
      <p class="lede">The Declaration of Independence (1776) states the ideas American government rests on, in one long sentence.</p>
      ${q('We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable Rights, that among these are Life, Liberty and the pursuit of Happiness.–That to secure these rights, Governments are instituted among Men, deriving their just powers from the consent of the governed, –That whenever any Form of Government becomes destructive of these ends, it is the Right of the People to alter or to abolish it …', 'Declaration of Independence')}
      <ul>
        <li><b>Natural rights</b>: rights people have by birth, not by permission of a government (life, liberty, property in John Locke; the pursuit of happiness in the Declaration).</li>
        <li><b>Social contract</b>: people agree to give up some freedom to a government in exchange for the protection of their rights.</li>
        <li><b>Popular sovereignty</b>: government’s authority comes from the people, the consent of the governed.</li>
      </ul>
      <p>The figure runs the contract as a loop. Each citizen’s consent (blue) rises and the government (red) forms from it. When it turns on the rights it was made to protect, the people take their consent back, and it falls: the Declaration’s justification for independence.</p>`,
    cam: { target: [ST.contract, 2.6, 0], az: -8, el: 12, dist: 38 }, lit: 'consent', look: {}, scene: 'contract',
    fig: 'Government by consent',
  },
  {
    kicker: '1.1', title: 'Of the people, by the people, for the people', sub: 'the Gettysburg Address; republicanism and limited government',
    body: `
      <p class="lede">Lincoln’s Gettysburg Address (November 19, 1863) reads the Civil War as a test of the Declaration’s ideals.</p>
      ${q('Four score and seven years ago our fathers brought forth on this continent, a new nation, conceived in Liberty, and dedicated to the proposition that all men are created equal.', 'Gettysburg Address, opening')}
      ${q('… that this nation, under God, shall have a new birth of freedom—and that government of the people, by the people, for the people, shall not perish from the earth.', 'Gettysburg Address, close')}
      <p>‘Four score and seven years’ (87) before 1863 is 1776: Lincoln dates the nation from the Declaration, not from the Constitution, and makes equality its founding proposition. ‘Of the people, by the people, for the people’ is popular sovereignty in one line.</p>
      <p>The exam names four ideals: natural rights, the social contract, popular sovereignty, and one more:</p>
      <ul>
        <li><b>Limited government</b>: government’s power cannot be absolute; it has only the powers the people grant it, and must follow the law itself (the rule of law).</li>
        <li>Four principles secure it: separation of powers, checks and balances, federalism and <b>republicanism</b> (the people rule through representatives they elect, not directly).</li>
      </ul>
      <p>On the exam, connect a passage to the ideal it shows: consent of the governed and ‘of the people’ to popular sovereignty; ‘unalienable rights’ to natural rights.</p>`,
    cam: { target: [ST.contract + 0.5, 3.2, 0], az: 8, el: 8, dist: 34 }, lit: 'gov', look: {}, scene: 'contract',
    fig: 'Power from the people',
  },
  {
    kicker: '1.2', title: 'Types of democracy', sub: 'participatory, pluralist and elite',
    body: `
      <p class="lede">Three models describe who really shapes policy in a representative democracy. American government shows all three, and they pull against each other.</p>
      <ul>
        <li><b>Participatory democracy</b> stresses broad participation by citizens in politics and civil society. In the figure, influence (red) travels to policy from every citizen. Today: state ballot initiatives and referendums, in which voters make law directly.</li>
        <li><b>Pluralist democracy</b> stresses group-based activism: citizens join groups that compete to influence policy. Influence travels from the groups. Today: interest groups lobbying Congress; the First Amendment’s rights to assemble and petition protect it.</li>
        <li><b>Elite democracy</b> stresses limited participation: a small, better-educated or wealthier few hold the influence. Only the four on the dais send it. In the Constitution: the Electoral College, and senators chosen by state legislatures until the Seventeenth Amendment (1913) made them ‘elected by the people’.</li>
      </ul>
      <p>The Constitution was written to allow all three, and the balance has shifted: the vote has widened, primaries have opened party nominations to voters, and interest groups have multiplied.</p>
      <p>Exam questions describe a scenario (a ballot measure, a coalition of advocacy groups, a policy shaped by experts) and ask which model it shows.</p>`,
    cam: { target: [ST.models, 2.6, 0], az: -4, el: 16, dist: 62 }, lit: 'plur', look: {}, scene: 'models',
    fig: 'Who sends influence to policy',
  },
  {
    kicker: '1.3', title: 'Government power and individual rights', sub: 'Federalist 10 and Brutus No. 1',
    body: `
      <p class="lede">How large can a republic be and still protect rights? Madison said the larger the better; Brutus said a republic the size of the United States could not survive.</p>
      ${q('By a faction, I understand a number of citizens, whether amounting to a majority or a minority of the whole, who are united and actuated by some common impulse of passion, or of interest …', 'Federalist No. 10 (Madison)')}
      <p>Madison (<b>Federalist No. 10</b>): the causes of faction lie in human nature, ‘the most common and durable source of factions has been the various and unequal distribution of property.’ To remove the causes you would have to destroy liberty, so ‘relief is only to be sought in the means of controlling its EFFECTS.’ His remedy is a large republic:</p>
      ${q('Extend the sphere, and you take in a greater variety of parties and interests; you make it less probable that a majority of the whole will have a common motive to invade the rights of other citizens …', 'Federalist No. 10')}
      <p>In the figure (an illustration with made-up numbers), one faction of ${F.small[0]} people is ${pc(SMALL)} of a small republic of ${FN.small}: a majority that could oppress the rest. Extend the sphere to ${FN.large} people in ${F.large.length} factions and the same ${F.large[0]} are ${pc(LARGE)}.</p>
      <p><b>Brutus No. 1</b>, an Anti-Federalist, argued the opposite: ‘In a republic, the manners, sentiments, and interests of the people should be similar,’ and ‘a free republic cannot succeed over a country of such immense extent.’ He warned that the necessary and proper clause and the supremacy clause would let the national government swallow the states. He preferred power kept in the smaller, closer state governments.</p>`,
    cam: { target: [ST.fac - 0.4, 1.8, 0], az: -4, el: 22, dist: 48 }, lit: 'faction', look: {}, scene: 'fac',
    fig: 'Extend the sphere',
  },
  {
    kicker: '1.4', title: 'Challenges of the Articles of Confederation', sub: 'a firm league of friendship, and too weak to govern',
    body: `
      <p class="lede">The first national government, under the Articles of Confederation (in force from March 1, 1781), was built to avoid a strong central power. It avoided it too well.</p>
      ${q('Each state retains its sovereignty, freedom, and independence, and every power, jurisdiction, and right, which is not by this Confederation expressly delegated to the United States, in Congress assembled.', 'Articles of Confederation, Article II')}
      <p>The states were bound only in ‘a firm league of friendship’. The national government was one house of Congress, with one vote per state. It could not:</p>
      <ul>
        <li><b>tax</b>: it could only ask the states for money, and they often did not pay;</li>
        <li><b>regulate commerce</b> between the states, which taxed each other’s goods;</li>
        <li>keep the <b>exclusive power to coin money</b>: states issued their own currency;</li>
        <li>enforce its laws: there was <b>no executive</b> and <b>no national court system</b>;</li>
        <li>act easily: major laws needed <b>9 of the 13 states</b>, and amending the Articles needed <b>all 13</b>.</li>
      </ul>
      <p>The figure replays a real failure. In 1781 Congress asked for the power to collect a 5 percent duty on imports. As a change to the Articles it needed every state. Rhode Island refused on November 1, 1782 (Virginia then withdrew its approval, and Georgia never answered), and one state was enough to sink it. The figure simplifies: twelve agree, one refuses.</p>
      <p><b>Shays’ Rebellion</b> (1786–87): indebted farmers in western Massachusetts, facing heavy state taxes and the loss of their farms, closed courts and in January 1787 marched on the federal arsenal at Springfield. Congress had no army or money to respond; the state put it down with a privately funded militia. To many leaders it proved that the national government was too weak, and it helped bring delegates to Philadelphia in May 1787.</p>`,
    cam: { target: [ST.articles, 1.8, 0], az: -4, el: 30, dist: 42 }, lit: 'votes', look: {}, scene: 'articles',
    fig: 'Twelve of thirteen is not enough',
  },
  {
    kicker: '1.5', title: 'The Constitutional Convention', sub: 'the compromises that made it possible',
    body: `
      <p class="lede">The delegates who met in Philadelphia from May to September 1787 replaced the Articles rather than revising them. Agreement came through compromises.</p>
      <p><b>Representation.</b> The Virginia Plan gave large states more seats in both houses of a two-house legislature, by population; the New Jersey Plan kept one house with one vote per state. The <b>Great (Connecticut) Compromise</b> took both: a House of Representatives by population and a Senate with two senators per state. In the figure, the first House’s ${M.HOUSE0} seats as the Constitution set them out (blue) and the ${M.SENATE0} senators (red):</p>
      ${seats}
      <p><b>The Three-Fifths Compromise.</b> Southern delegates wanted enslaved people counted for representation; northern delegates did not. Seats and direct taxes would be apportioned by adding to the free population ‘three fifths of all other Persons’ (Article I, Section 2). The convention also barred Congress from banning the importation of enslaved people before 1808 (Article I, Section 9).</p>
      <p><b>The Electoral College.</b> Rather than election by Congress or by a national popular vote, each state appoints electors equal to its senators plus representatives, who choose the president.</p>
      <p><b>Amendment.</b> The framers made the Constitution changeable, but only with broad agreement (Article V, page 1.6).</p>`,
    cam: { target: [ST.compromise, 2.0, 0], az: -14, el: 14, dist: 42 }, lit: 'senate', look: {}, scene: 'compromise',
    fig: 'Two houses, two rules',
  },
  {
    kicker: '1.5', title: 'Ratification of the U.S. Constitution', sub: 'Federalists, Anti-Federalists, and nine states',
    body: `
      <p class="lede">Article VII set its own rule: ‘The Ratification of the Conventions of nine States, shall be sufficient for the Establishment of this Constitution between the States so ratifying the Same.’</p>
      <p>Nine, not thirteen: the Articles’ unanimity rule was simply set aside, and the people were asked through special conventions rather than state legislatures.</p>
      <p><b>Federalists</b> (Hamilton, Madison, Jay, writing as ‘Publius’ in the Federalist Papers) argued for the Constitution. <b>Anti-Federalists</b> (Brutus, Patrick Henry) feared a distant national government with no bill of rights. The contests were close in big states: Massachusetts ${S[5].vote}, Virginia ${S[9].vote}, New York ${S[10].vote}.</p>
      ${ratTable}
      <p>${NH.name} was ninth, on ${M.dateStr(NH.date)}, which established the Constitution. Virginia and New York, too large to leave out, followed within weeks. The new government began in 1789. North Carolina and Rhode Island joined only after it was running, and Rhode Island by ${S[12].vote}.</p>
      <p>Several states ratified on the understanding that amendments would follow. Madison proposed them in the First Congress; ten were ratified on December 15, 1791: the <b>Bill of Rights</b>, the Anti-Federalists’ lasting victory.</p>
      <p>The compromises left some questions open. The old argument over national power, state power and individual rights continues in debates such as government surveillance after the 9/11 attacks and the national government’s role in public schools.</p>`,
    cam: { target: [ST.ratify - 0.6, 1.2, 0], az: -3, el: 4, dist: 50 }, lit: 'ratified', look: {}, scene: 'ratify',
    fig: 'Nine to make it law',
  },
  {
    kicker: '1.6', title: 'Principles of American government', sub: 'separation of powers, checks and balances, Federalist 51',
    body: `
      <p class="lede"><b>Separation of powers</b> gives making, carrying out and judging the law to three different branches. <b>Checks and balances</b> give each branch ways to limit the others.</p>
      ${q('If men were angels, no government would be necessary. If angels were to govern men, neither external nor internal controls on government would be necessary. In framing a government which is to be administered by men over men, the great difficulty lies in this: you must first enable the government to control the governed; and in the next place oblige it to control itself.', 'Federalist No. 51 (Madison)')}
      <p>His method: ‘Ambition must be made to counteract ambition.’ Give each branch the means and the motive to resist the others. The figure sends the checks across one at a time:</p>
      <ul>${M.CHECKS.map(c => `<li><b>${c.name}</b>: ${c.text} <i>Needs</i>: ${c.vote}.</li>`).join('')}</ul>
      <p>Others: the Senate approves treaties by two-thirds; Congress controls spending (the power of the purse) and declares war, while the president is commander in chief.</p>
      <p>Federalist 51 adds federalism to the design: ‘the power surrendered by the people is first divided between two distinct governments, and then the portion allotted to each subdivided among distinct and separate departments. Hence a double security arises to the rights of the people.’</p>`,
    cam: { target: [ST.checks - 0.8, 3.6, 0], az: 12, el: 14, dist: 54 }, lit: 'check', look: {}, scene: 'checks',
    fig: 'Ambition against ambition',
  },
  {
    kicker: '1.5', title: 'Amending the Constitution', sub: 'Article V: two ways to propose, two ways to ratify',
    body: `
      <p class="lede">Article V makes change possible, but only with supermajorities at two stages: proposal at the national level, ratification by the states.</p>
      ${q('The Congress, whenever two thirds of both Houses shall deem it necessary, shall propose Amendments to this Constitution, or, on the Application of the Legislatures of two thirds of the several States, shall call a Convention for proposing Amendments, which … shall be valid … when ratified by the Legislatures of three fourths of the several States, or by Conventions in three fourths thereof …', 'Constitution, Article V')}
      <table class="data"><tr><th>stage</th><th>path</th><th>threshold</th></tr>
        <tr><td>propose</td><td>Congress</td><td>two-thirds of both houses</td></tr>
        <tr><td>propose</td><td>national convention</td><td>called on application of two-thirds of state legislatures</td></tr>
        <tr><td>ratify</td><td>state legislatures</td><td>three-fourths of the states</td></tr>
        <tr><td>ratify</td><td>state conventions</td><td>three-fourths of the states</td></tr></table>
      <p>With ${M.AMEND.states} states, three-fourths is ${M.NEED_STATES}: in the figure an amendment proposed by Congress goes to the state legislatures and needs ${M.NEED_STATES} of the ${M.AMEND.states} squares. Thirteen states can block any amendment.</p>
      <p>All ${M.AMEND.ratified} amendments were proposed by Congress; a national convention has never been called. All but one were ratified by state legislatures; the Twenty-first (1933, ending Prohibition) went to state conventions.</p>
      <p>The process is <b>federal</b> by design: the states, not the national population, ratify. It is also why so few amendments exist.</p>`,
    cam: { target: [ST.amend + 0.2, 2.4, 0], az: -4, el: 8, dist: 56 }, lit: 'states50', look: {}, scene: 'amend',
    fig: 'Two-thirds, then three-fourths',
  },
  {
    kicker: '1.7', title: 'The states and the federal government', sub: 'exclusive, reserved and concurrent powers; Federalist 39',
    body: `
      <p class="lede"><b>Federalism</b> divides power between a national government and state governments, each with its own powers over the same people.</p>
      <ul>
        <li><b>Exclusive</b> (delegated, or enumerated) powers belong to the national government alone: coin money, declare war, make treaties, regulate interstate and foreign commerce.</li>
        <li><b>Reserved</b> powers stay with the states, by the Tenth Amendment: ‘The powers not delegated to the United States by the Constitution, nor prohibited by it to the States, are reserved to the States respectively, or to the people.’ Elections, local governments, commerce within a state, and the <b>police powers</b> over health, safety, morals and education.</li>
        <li><b>Concurrent</b> powers are held by both: to tax, borrow, make and enforce laws, set up courts. In the figure they span both levels.</li>
      </ul>
      <p>Madison’s <b>Federalist No. 39</b> answered the charge that the Constitution created a ‘consolidated’ national government:</p>
      ${q('The proposed Constitution, therefore, is, in strictness, neither a national nor a federal Constitution, but a composition of both.', 'Federalist No. 39 (Madison)')}
      <p>National, because it acts directly on individuals and the House represents the people; federal, because the states ratified it, the Senate represents them, and its jurisdiction ‘extends to certain enumerated objects only, and leaves to the several States a residuary and inviolable sovereignty over all other objects.’</p>`,
    cam: { target: [ST.levels, 2.6, 0], az: -14, el: 16, dist: 46 }, lit: 'powers', look: {}, scene: 'levels',
    fig: 'Where each power sits',
  },
  {
    kicker: '1.7', title: 'Money and mandates', sub: 'fiscal federalism: grants, conditions and mandates',
    body: `
      <p class="lede">The national government raises most of the tax money. <b>Fiscal federalism</b> uses that money (grants-in-aid) and requirements (mandates) to steer what states do.</p>
      <ul>
        <li><b>Revenue sharing</b> gives money with almost no restrictions on its use; it is the least used form (the program of 1972–86 ended).</li>
        <li><b>Categorical grants</b> pay for a narrow purpose, with conditions (strings) on how the money is spent. Most federal aid comes this way. Strings give Washington control.</li>
        <li><b>Block grants</b> pay for a broad area (community development, social services) and let the state decide how. States prefer them. Welfare reform in 1996 turned the main cash-assistance program into a block grant, TANF.</li>
        <li><b>Mandates</b> are requirements. A funded mandate comes with money; an <b>unfunded mandate</b> does not, so the state pays to comply. The Americans with Disabilities Act (1990) is a standard example. Congress limited new ones with the Unfunded Mandates Reform Act of 1995.</li>
      </ul>
      <p>Conditions can reach beyond the grant’s purpose. The National Minimum Drinking Age Act (1984) withheld part of a state’s federal highway money unless it set the drinking age at 21. In <i>South Dakota v. Dole</i> (1987, 7–2) the Court upheld it: losing 5 percent of the funds was encouragement, not coercion. In <i>NFIB v. Sebelius</i> (2012) it found the line crossed: threatening all of a state’s existing Medicaid money to force the Affordable Care Act’s Medicaid expansion was coercive.</p>
      <p>In the figure: five coins each on its own string (categorical), one large sum on a loose one (block), and an order with no money (unfunded mandate).</p>`,
    cam: { target: [ST.grants, 3.2, 0], az: -6, el: 8, dist: 42 }, lit: 'strings', look: {}, scene: 'grants',
    fig: 'Money with strings',
  },
  {
    kicker: '1.8', title: 'McCulloch v. Maryland (1819)', sub: 'implied powers and national supremacy',
    body: `
      <p class="lede">The Constitution lists Congress’s powers, then adds one that stretches them: the <b>necessary and proper</b> (elastic) clause.</p>
      ${q('To make all Laws which shall be necessary and proper for carrying into Execution the foregoing Powers, and all other Powers vested by this Constitution in the Government of the United States, or in any Department or Officer thereof.', 'Article I, Section 8, clause 18')}
      <p><b>Facts.</b> Congress chartered the Second Bank of the United States in 1816. Maryland taxed the notes of the bank’s Baltimore branch; its cashier, James McCulloch, refused to pay.</p>
      <p><b>Holding</b> (unanimous, Chief Justice Marshall): (1) Congress could create the bank. No clause mentions a bank, but it is a means to carry out enumerated powers (taxing, borrowing, regulating commerce, raising armies): an <b>implied power</b>. ‘Let the end be legitimate, let it be within the scope of the constitution, and all means which are appropriate, which are plainly adapted to that end, which are not prohibited, but consist with the letter and spirit of the constitution, are constitutional.’ (2) Maryland could not tax it. By the <b>supremacy clause</b> (Article VI), the Constitution and federal laws ‘shall be the supreme Law of the Land’, and ‘the power to tax involves the power to destroy’.</p>
      <p>In the figure: the bank rests on the enumerated pillars; Maryland’s tax is turned back at the supremacy clause.</p>
      <p><b>Why it matters:</b> a broad reading of national power, and national law above state law. Federalists’ answer to Brutus’s fear, settled by the Court.</p>`,
    cam: { target: [ST.implied + 1.4, 2.8, 0], az: -8, el: 10, dist: 52 }, lit: 'bank', look: {}, scene: 'implied',
    fig: 'An implied power, and supremacy',
  },
  {
    kicker: '1.8', title: 'The commerce clause and United States v. Lopez', sub: 'how far the national power reaches',
    body: `
      <p class="lede">Congress may ‘regulate Commerce with foreign Nations, and among the several States, and with the Indian Tribes’ (Article I, Section 8). From the 1930s the Court read ‘among the several States’ so broadly that it reached almost any activity.</p>
      <p><b><i>United States v. Lopez</i></b> (1995, 5–4, Chief Justice Rehnquist). A Texas high school senior carried a handgun to school and was charged under the federal Gun-Free School Zones Act of 1990. Held: the act exceeded the commerce power. Carrying a gun near a school is not economic activity that, through repetition, substantially affects interstate commerce; it is a matter for the states’ police powers. For the first time since the 1930s, the Court struck down a federal law as beyond the commerce clause, a sign of renewed limits on federal power.</p>
      <p>Compare <i>Gonzales v. Raich</i> (2005, 6–3): the Controlled Substances Act could ban marijuana grown at home for medical use under California law, because growing it is part of a class of economic activity, a national market, that Congress may regulate. The figure tests both laws on the clause: one has the economic link (the peg) and stands; one does not and falls.</p>
      <p>Two amendments frame these fights. The <b>Tenth</b> reserves undelegated powers to the states (the basis for limits such as <i>Printz v. United States</i>, 1997: Congress cannot order state officers to run federal background checks). The <b>Fourteenth</b> (1868) binds the states: ‘nor shall any State deprive any person of life, liberty, or property, without due process of law; nor deny to any person within its jurisdiction the equal protection of the laws’, and through it federal courts apply most of the Bill of Rights to the states (Chapter 3).</p>`,
    cam: { target: [ST.commerce, 3.4, 0], az: -6, el: 8, dist: 30 }, lit: 'law', look: {}, scene: 'commerce',
    fig: 'Does it rest on commerce?',
  },
  {
    kicker: '1.9', title: 'Federalism in action', sub: 'from layer cake to marble cake, and back toward the states',
    body: `
      <p class="lede">The balance between the levels has moved with the times, and federalism gives every policy fight several places to be won.</p>
      <p><b>Dual federalism</b> (a layer cake): each level supreme in its own sphere, the layers kept apart, the pattern through much of the 1800s. <b>Cooperative federalism</b> (a marble cake): the levels mixed in the same programs, national money and rules running through state administration, from the New Deal of the 1930s and the Great Society of the 1960s. The figure mixes one into the other and back.</p>
      <p><b>Devolution</b> returns responsibility to the states: block grants, the 1996 welfare reform, and decisions such as <i>Lopez</i>.</p>
      <p>Federalism in practice:</p>
      <ul>
        <li><b>Multiple access points.</b> A group that loses in Congress can try a state legislature, a governor, a state court or a ballot measure.</li>
        <li><b>States as laboratories</b>: policies differ, and successful ones spread. Many states have legalized marijuana, while it remains a controlled substance under federal law; <i>Raich</i> means federal law still applies there.</li>
        <li><b>Shared crises.</b> Disaster response, pandemics and highway systems need both levels: who leads and who pays is a federalism question.</li>
      </ul>
      <p>Exam questions give a scenario and ask which level acts, under which clause or amendment, and whether the federal law would survive a challenge like <i>Lopez</i>.</p>`,
    cam: { target: [ST.cake, 2.6, 0], az: -12, el: 18, dist: 26 }, lit: 'cake', look: {}, scene: 'cake',
    fig: 'Layer cake, marble cake',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const chk = s => M.CHECKS[M.checkAt(s).k];
const facW = s => M.facW(M.U(s, 'fac'));
const art = s => M.U(s, 'articles');
const rat = s => M.ratCount(M.U(s, 'ratify'));
export const PLATES = {
  charter: { text: 'The Constitution: every branch exists because it grants the power, and only as far as it grants it.', facts: () => [['signed', 'September 17, 1787'], ['in effect', `${M.dateStr(NH.date)} (ninth state)`]] },
  congress: { text: 'Article I: Congress makes the laws. Two houses, each a check on the other: a bill must pass both.', facts: () => [['House', 'by population; two-year terms'], ['Senate', 'two per state; six-year terms']] },
  pres: { text: 'Article II: the president executes the laws, commands the armed forces, makes treaties and nominates judges, each with a check attached.', facts: () => [['checks Congress', 'veto'], ['checked by', 'override, impeachment, Senate approval']] },
  court: { text: 'Article III: the federal courts decide cases under the Constitution and federal law. Judges serve during good behavior, so they are insulated from the other branches.', facts: () => [['checks', 'judicial review (Marbury v. Madison, 1803)'], ['checked by', 'appointment, confirmation, impeachment']] },
  check: { text: 'The check now traveling from one branch to another.', facts: s => { const c = chk(s); return [['check', c.name], ['needs', c.vote], ['', c.text]]; } },
  people: { text: 'The people: in the Declaration’s words, ‘endowed by their Creator with certain unalienable Rights’.', facts: () => [['rights', 'life, liberty, the pursuit of happiness']] },
  consent: { text: 'Consent of the governed: the source of government’s ‘just powers’, given, and in the figure taken back.', facts: s => [['now', M.contractStep(M.U(s, 'contract'))]] },
  gov: { text: 'Government, instituted to secure rights. When it becomes destructive of those ends, the Declaration says, the people may alter or abolish it.', facts: s => [['now', M.contractStep(M.U(s, 'contract'))]] },
  part: { text: 'Participatory democracy: broad participation in politics and civil society; influence comes from everyone.', facts: () => [['examples', 'ballot initiatives, referendums, town meetings']] },
  plur: { text: 'Pluralist democracy: group-based activism; groups compete, and policy is the result of their contest.', facts: () => [['examples', 'interest groups, lobbying, coalitions']] },
  elite: { text: 'Elite democracy: limited participation; a better-educated, wealthier few hold the influence.', facts: () => [['examples', 'Electoral College; senators chosen by legislatures before 1913']] },
  republic: { text: 'The republic: its extent grows from small to large. An illustration of Madison’s argument with invented counts.', facts: s => { const sz = M.facSizes(facW(s)); return [['people', `${sz.reduce((a, b) => a + b)}`], ['factions', `${sz.filter(n => n > 0).length}`]]; } },
  faction: { text: 'One faction, the same 22 people throughout: a majority in the small republic, a small minority in the large.', facts: s => [['its share', pc(M.facShare(facW(s)))], ['a majority?', M.facShare(facW(s)) > 0.5 ? 'yes' : 'no']] },
  others: { text: 'The other factions: in a large republic, many interests, none able to command a majority alone.', facts: s => { const sz = M.facSizes(facW(s)); return [['other factions', `${sz.filter(n => n > 0).length - 1}`]]; } },
  share: { text: 'The faction’s share of everyone, against the 50% a majority needs.', facts: s => [['share', pc(M.facShare(facW(s)))], ['small republic', pc(SMALL)], ['large republic', pc(LARGE)]] },
  states13: { text: 'Thirteen states, each sovereign. The Articles were ‘a firm league of friendship’, not a government over individuals.', facts: () => [['major laws', `${M.ART.laws} of 13 states`], ['amendments', 'all 13']] },
  confed: { text: 'The Confederation Congress: one house, one vote per state. It could not tax, regulate commerce between the states, or enforce its laws.', facts: () => [['executive', 'none'], ['national courts', 'none'], ['in force', 'March 1, 1781']] },
  votes: { text: 'An amendment to the Articles (here, the 1781 import duty, simplified): twelve agree, Rhode Island refuses, and it fails.', facts: s => [['voted', `${M.artVoted(art(s))} of 13`], ['agree', `${M.artYes(art(s))}`], ['needed', `${M.ART.need}`]] },
  house: { text: 'The House, by population: the first House’s seats as Article I, Section 2 set them, until the first census.', facts: () => [['seats', `${M.HOUSE0}`], ['most', 'Virginia, 10'], ['fewest', 'Delaware and Rhode Island, 1']] },
  senate: { text: 'The Senate: two per state, so small states equal large ones here. The Great (Connecticut) Compromise.', facts: () => [['senators', `${M.SENATE0}`], ['chosen by', 'state legislatures until the Seventeenth Amendment (1913)']] },
  row13: { text: 'The thirteen states, north to south.', facts: () => [['states', '13']] },
  ratified: { text: 'Each state block drops in on the day its convention ratified. Red: the nine that established it; blue: the four after.', facts: s => { const k = rat(s); return k ? [['ratified', `${k} of 13`], ['latest', `${S[k - 1].name}, ${M.dateStr(S[k - 1].date)}`], ...(S[k - 1].vote ? [['vote', S[k - 1].vote]] : [])] : [['ratified', '0 of 13']]; } },
  nine: { text: 'Article VII: nine state conventions were enough to establish the Constitution among the states that ratified.', facts: () => [['ninth', `${NH.name}, ${M.dateStr(NH.date)}`], ['vote', NH.vote]] },
  propose: { text: 'Stage one: proposal, by two-thirds of both houses of Congress, or by a convention called on the application of two-thirds of state legislatures (never used).', facts: () => [['Congress', 'two-thirds of each house'], ['convention', 'never called']] },
  ratify3: { text: 'Stage two: ratification by three-fourths of the states, through their legislatures or special conventions. Congress chooses which.', facts: () => [['states needed', `${M.NEED_STATES} of ${M.AMEND.states}`], ['by conventions', 'once: the Twenty-first']] },
  paths: { text: 'Four routes through Article V. Every one of the 27 amendments came through Congress.', facts: () => [['amendments', `${M.AMEND.ratified}`]] },
  states50: { text: 'Fifty states; three-fourths of them must ratify. Thirteen can block.', facts: s => [['ratified', `${M.amendU(M.U(s, 'amend')).states}`], ['needed', `${M.NEED_STATES}`]] },
  national: { text: 'The national government: the powers the Constitution delegates, listed (enumerated) or implied by the necessary and proper clause.', facts: () => [['exclusive', M.POWERS.exclusive.join('; ')]] },
  statelvl: { text: 'The states: every power not delegated nor prohibited to them (Tenth Amendment), including the police powers.', facts: () => [['reserved', M.POWERS.reserved.join('; ')]] },
  powers: { text: 'Each power where it sits: exclusive (red, national), reserved (blue, states), concurrent (red and blue, both).', facts: () => [['concurrent', M.POWERS.concurrent.join('; ')]] },
  treasury: { text: 'The national government, which collects most tax revenue and passes part of it to the states.', facts: () => [['tools', 'grants-in-aid, mandates']] },
  three: { text: 'Three states, each on the receiving end of one tool.', facts: s => [['now', M.GRANTS[M.grantAt(s).k].name]] },
  money: { text: 'Grants-in-aid: money from the national government to the states.', facts: () => [['categorical', 'narrow purpose, tight conditions'], ['block', 'broad purpose, state discretion']] },
  strings: { text: 'The conditions: many strings on a categorical grant, one loose one on a block grant, and an unfunded mandate that is all condition and no money.', facts: s => { const g = M.GRANTS[M.grantAt(s).k]; return [['now', g.name], ['', g.text]]; } },
  enumerated: { text: 'Enumerated powers in Article I, Section 8, on which Marshall rested the bank.', facts: () => [['pillars', M.MCC.pillars.join('; ')]] },
  bank: { text: 'The Second Bank of the United States: no clause names it, but it is a necessary and proper means to enumerated ends, an implied power.', facts: () => [['case', 'McCulloch v. Maryland (1819)'], ['vote', M.MCC.vote], ['opinion', 'Chief Justice Marshall']] },
  maryland: { text: 'Maryland, which taxed the bank. A state may not tax an instrument of the national government.', facts: () => [['held', '‘the power to tax involves the power to destroy’']] },
  supremacy: { text: 'Article VI: the Constitution, federal laws and treaties are ‘the supreme Law of the Land’; state law yields where they conflict.', facts: () => [['used in', 'McCulloch, to strike down Maryland’s tax']] },
  commerceclause: { text: 'The commerce clause: Congress may regulate commerce among the states. Its reach decides how much a federal law may touch.', facts: () => [['text', 'Article I, Section 8, clause 3']] },
  law: { text: 'A federal law tested on the commerce clause. A law regulating economic activity that substantially affects interstate commerce stands; one that does not falls.', facts: s => { const c = M.COM[M.comAt(s).k]; return [['law', c.name], ['case', `${c.case} (${c.year})`], ['vote', c.vote], ['held', c.holds ? 'within the commerce power' : 'beyond the commerce power'], ['why', c.why]]; } },
  cake: { text: 'Red national, blue state: separate layers in dual federalism, marbled together in cooperative federalism.', facts: s => [['now', M.cakeW(M.U(s, 'cake')) < 0.5 ? 'dual (layer cake)' : 'cooperative (marble cake)']] },
  plate: { text: 'One Constitution under both levels.', facts: () => [['framework', 'the Constitution']] },
};
