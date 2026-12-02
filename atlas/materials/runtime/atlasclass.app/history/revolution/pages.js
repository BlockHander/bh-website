// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. One page per topic of Period 3 in the AP U.S. History CED; every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const head = (...c) => `<tr>${c.map(x => `<th>${x}</th>`).join('')}</tr>`;
const yrOf = y => Math.floor(y);
const pct = x => `${Math.round(x * 100)}%`;
const [debt0, debt1] = M.SYW.debt;

export const PAGES = [
  {
    kicker: 'Period 3', title: 'Revolution and the Constitution', sub: '1754–1800',
    body: `
      <p class="lede">In 1754 Britain’s mainland colonies were separate provinces that could not agree to defend themselves together. By 1800 they were one republic under a written constitution, choosing its president through rival political parties.</p>
      <p>The figure is Benjamin Franklin’s woodcut “<b>Join, or Die</b>,” printed in his <i>${M.SNAKE.paper}</i> on ${M.SNAKE.date}, as delegates met at the Albany Congress. Each piece of the snake is a colony (New England counted as one); folk belief held that a cut snake could rejoin if it did so before sunset. In 1754 the colonies did not join. Over the next forty-six years, under pressure from war, taxes and their own ideas, they did.</p>
      <table class="data">${head('years', 'what happened')}${M.ARC.map(([a, b]) => row(a, b)).join('')}</table>
      <p><b>The context.</b> Three larger forces shaped the period. Empires competed for North America: Britain, France and Spain, and the American Indian nations that traded and fought with them. The <b>Enlightenment</b>, in Britain, France and the colonies alike, taught that government rests on reason, natural rights and the consent of the governed. And the colonies had grown rich, populous and used to running their own affairs through elected assemblies, while Britain mostly left them alone (“salutary neglect”).</p>
      <p>The period has three big stories, the AP course’s three key concepts:</p>
      <p><b>Independence.</b> Britain’s attempts to tighten control after the Seven Years’ War, and the colonists’ resolve to govern themselves, led to the Revolutionary War (3.2–3.5).</p>
      <p><b>New governments.</b> The Revolution’s democratic and republican ideals inspired new state constitutions, the Articles of Confederation and then the Constitution, and they raised questions about slavery and women’s place that the founders did not settle (3.6–3.11).</p>
      <p><b>Conflict over land and trade.</b> Migration across the Appalachians, competition with Native nations, and the British and Spanish still on the new nation’s borders shaped its first policies (3.10, 3.12).</p>`,
    cam: { target: [ST.snake, 0, 0.4], az: 0, el: 52, dist: 40 }, lit: 'snake', look: {}, scene: 'snake',
    fig: '“Join, or Die,” 1754',
  },
  {
    kicker: '3.2', title: 'The Seven Years’ War', sub: 'the French and Indian War, 1754–1763',
    body: `
      <p class="lede">Britain, France and their Native allies fought for the interior of North America. Britain won almost all of it east of the Mississippi, at a cost that changed how it governed its colonies.</p>
      <p><b>Causes.</b> The British colonies’ population was growing fast and pushing west. Virginians of the Ohio Company, granted 200,000 acres by the Crown, claimed the Ohio Valley, which France also claimed and was fortifying (Fort Duquesne, 1754). The French, few in number, depended on trade and alliances with Native nations, who feared the land-hungry British settlers more than the French traders. In ${yrOf(M.SYW_EVENTS[0][0])} Virginia militia under the young <b>George Washington</b> clashed with the French at Jumonville Glen and surrendered at Fort Necessity: the war began in America two years before it was declared in Europe.</p>
      <p><b>The Albany Plan.</b> Seven colonies met at Albany in 1754 to secure the Iroquois alliance and plan defense. Franklin’s <b>Albany Plan of Union</b>, a common council under a Crown-appointed president, was rejected by every colonial assembly and by Britain: the colonies would not give up their autonomy.</p>
      <p><b>The war.</b> France won early (Braddock’s defeat, 1755). Then William Pitt poured British money and soldiers into America: Louisbourg and Fort Duquesne fell in 1758, Quebec in 1759, Montreal in 1760. Most Native nations fought with France; the Iroquois Confederacy stayed largely neutral until it joined Britain late in the war.</p>
      <table class="data">${head('', '1754', 'after the war')}
        ${row('France', 'Canada, the Great Lakes, Louisiana', 'none on the mainland')}
        ${row('Britain', '13 colonies, Nova Scotia, Hudson’s Bay', 'all of Canada and the land east of the Mississippi, Florida')}
        ${row('Spain', 'Florida, Mexico, the Southwest', 'Louisiana west of the river, New Orleans (1762); loses Florida')}</table>
      <p><b>Effects.</b> The <b>Treaty of Paris (1763)</b> drove France from the continent. Britain’s national debt nearly doubled, from about £${debt0} million to about £${debt1} million, and it chose to keep some ${M.fmt(M.SYW.troops)} troops in North America: the colonies, it reasoned, should help pay (3.3). British officers had come to scorn colonial militia; colonists resented British arrogance.</p>
      <p>Native nations lost the balance of power that rivalry between two empires had given them. When the British cut back the gifts that sealed alliances, <b>Pontiac’s War</b> (1763) struck forts across the Great Lakes. The Crown answered with the <b>Proclamation of 1763</b>, forbidding settlement west of the Appalachian divide (the black line). Colonists, and land speculators such as Washington, resented it and largely ignored it. Native nations kept trading with Europeans while resisting settlers on their lands.</p>`,
    cam: { target: [ST.na + 4.8, 0, -3.0], az: 0, el: 60, dist: 50 }, lit: 'britain', look: { syw: 1 }, scene: 'syw',
    fig: 'North America, 1754 and 1763',
  },
  {
    kicker: '3.3', title: 'Taxation Without Representation', sub: 'the imperial crisis, 1763–1775',
    body: `
      <p class="lede">To pay for the war and the army, Parliament taxed the colonists directly. The colonists answered that only their own elected assemblies could tax them, and they learned to resist together.</p>
      <p><b>The argument.</b> Colonists claimed the rights of British subjects: no taxation without representation, trial by jury. Since they elected no members of Parliament, Parliament could not tax them. The British answer was <b>virtual representation</b>: Parliament represented every subject of the empire, whether or not he voted for it.</p>
      <table class="data">${head('year', 'the act or the answer', '')}${M.ACTS.map(a => row(yrOf(a.y), `<b>${a.name}</b>`, a.note)).join('')}</table>
      <p><b>The pattern.</b> Prime Minister George Grenville’s Sugar and Stamp Acts (with a Currency Act and a Quartering Act) were met by petitions, the intercolonial <b>Stamp Act Congress</b>, boycotts and the crowds of the <b>Sons of Liberty</b>. Parliament repealed the Stamp Act but declared its full authority. Charles Townshend’s duties brought John Dickinson’s <i>Letters from a Farmer in Pennsylvania</i> (Parliament might regulate trade but not tax for revenue), a second boycott, and troops to Boston. In 1770 Lord North repealed every Townshend duty but the one on tea, kept to assert Parliament’s right. The Tea Act of 1773 made East India Company tea cheaper even with the tax; Bostonians destroyed it rather than concede the principle. The Coercive (“Intolerable”) Acts that punished Boston brought the colonies together in the <b>First Continental Congress</b>.</p>
      <p><b>Who resisted.</b> Leaders such as Samuel Adams, Patrick Henry and <b>Benjamin Franklin</b> (who argued the colonial case in London) gave the movement its arguments. Laborers, artisans and sailors filled the crowds. Women made the boycotts work: the <b>Daughters of Liberty</b> spun homespun, households gave up tea, and 51 women of Edenton, North Carolina, pledged to boycott British goods. When war came, men and women supplied the Patriot cause with money, food, cloth and labor in the face of shortages and occupation.</p>`,
    cam: { target: [ST.tax + 0.8, 0.6, 2.8], az: 0, el: 58, dist: 71 }, lit: 'stamp', look: {}, scene: 'tax',
    fig: 'Acts and answers, 1763–1775',
  },
  {
    kicker: '3.4', title: 'Philosophical Foundations of the American Revolution', sub: 'rights, republics and Common Sense',
    body: `
      <p class="lede">The Revolution’s arguments drew on the rights of Englishmen, the Enlightenment and Protestant religion. In 1776 two documents turned resistance into independence and a republic.</p>
      <p><b>The sources.</b> The British constitutional tradition (Magna Carta, the English Bill of Rights of 1689, the common law) gave colonists rights they believed Parliament was violating. <b>John Locke</b> (<i>Two Treatises of Government</i>, 1689) taught that people have <b>natural rights</b> to life, liberty and property; that government is a contract resting on the consent of the governed; and that a government that violates those rights may be overthrown. Montesquieu (<i>The Spirit of the Laws</i>, 1748) argued for separating powers. <b>Republicanism</b>, from ancient Rome and British opposition writers, held that liberty depends on virtuous citizens and is always threatened by corruption, standing armies and concentrated power.</p>
      <p>Enlightenment ideas led many Americans to value individual talent over hereditary privilege. Religion, renewed by the Great Awakening, strengthened their sense of themselves as a people blessed with liberty, and taught many to question authority.</p>
      <p><b><i>Common Sense</i></b>, by Thomas Paine, a recent English immigrant, appeared on ${M.PRESS.cs.date}: ${M.PRESS.cs.pages} pages in plain language. It attacked not just the king but monarchy and hereditary rule themselves, and called for independence and a republic. Paine claimed ${M.fmt(M.PRESS.cs.claim)} copies sold in ${M.PRESS.cs.claimMonths} months; some historians think ${M.fmt(M.PRESS.cs.low)} is a more likely upper limit. Either way it was the most widely read pamphlet of the Revolution.</p>
      <p><b>The Declaration of Independence.</b> Congress voted for independence on ${M.DECL.lee} and adopted Thomas Jefferson’s Declaration, revised by a committee and by Congress, on ${M.DECL.adopted}. Its preamble states the theory:</p>
      <blockquote>“We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable Rights, that among these are Life, Liberty and the pursuit of Happiness.”</blockquote>
      <p>Then it lists the grievances against George III (${M.DECL.grievances} of them) as evidence of tyranny, and declares the colonies free and independent states. John Dunlap printed about ${M.PRESS.dunlap.printed} broadsides of it that night (the blue sheet); ${M.PRESS.dunlap.survive} are known to survive. Congress cut Jefferson’s passage blaming the king for the slave trade.</p>
      <p>The ideas of <i>Common Sense</i> and the Declaration outlasted 1776: abolitionists, women’s rights reformers and Lincoln all appealed to “all men are created equal.”</p>`,
    cam: { target: [ST.press + 0.1, 1.8, 0.3], az: 22, el: 14, dist: 22 }, lit: 'pamphlets', look: {}, scene: 'press',
    fig: 'Printing Common Sense',
  },
  {
    kicker: '3.5', title: 'The American Revolution', sub: 'why the Patriots won, 1775–1783',
    body: `
      <p class="lede">Britain had the stronger navy, a professional army, more money, Loyalists and most Native nations on its side. The Patriots won because they did not have to: they only had to avoid losing until Britain gave up.</p>
      <p>The map runs the war from Lexington to Yorktown: red is ground the Patriots hold, blue what the British hold. British armies took cities (Boston, New York, Philadelphia, Charleston) but could not hold the countryside.</p>
      <table class="data">${head('phase', 'what happened')}
        ${row('the North, 1775–1777', 'Lexington and Concord; Bunker Hill; Boston evacuated (March 1776); New York lost (August–September 1776); Trenton and Princeton revive the cause')}
        ${row('the turning point, 1777–1778', 'Howe takes Philadelphia; Burgoyne surrenders at <b>Saratoga</b> (October 17, 1777); France allies with the United States (February 6, 1778); winter at <b>Valley Forge</b>')}
        ${row('the South, 1778–1781', 'Savannah and Charleston fall; Camden; Patriot victories at Kings Mountain and Cowpens; Greene wears Cornwallis down')}
        ${row('Yorktown, 1781', 'de Grasse’s French fleet holds the Chesapeake; Washington and Rochambeau trap Cornwallis, who surrenders about ${M.fmt(M.WAR.yorktown.surrendered)} men on October 19')}</table>
      <p><b>Why the Patriots won.</b></p>
      <p><i>Militias and the Continental Army.</i> Local militias controlled the countryside and harassed British columns; the Continental Army gave the cause a standing force. At Valley Forge almost ${M.fmt(M.WAR.valley.died)} of some ${M.fmt(M.WAR.valley.of)} soldiers died, but Baron von Steuben drilled the survivors into a professional army.</p>
      <p><i>Washington’s leadership.</i> He kept the army in being, avoided battles that could destroy it, and struck when the odds favored him.</p>
      <p><i>Commitment and resilience.</i> Patriots kept fighting through defeats, inflation of the paper Continental dollar, and occupation.</p>
      <p><i>European allies.</i> After Saratoga, France sent money, soldiers and a navy; Spain joined the war against Britain in 1779, as France’s ally; Dutch bankers lent money. Volunteers such as Lafayette helped. The war became a world war Britain could not afford.</p>
      <p><b>Who fought for Britain.</b> Perhaps a fifth of white colonists were <b>Loyalists</b>; ${M.fmt(M.WAR.loyalists[0])} to ${M.fmt(M.WAR.loyalists[1])} left the country. Lord Dunmore’s Proclamation (1775) and the Philipsburg Proclamation (1779) offered freedom to enslaved people who escaped Patriot masters, and thousands did. Most Native nations sided with Britain, the stronger check on settlers; the Oneida and Tuscarora fought with the Patriots.</p>
      <p><b>The Treaty of Paris (1783)</b> recognized independence, with borders at the Mississippi, the Great Lakes and Spanish Florida. Native nations were not party to it.</p>`,
    cam: { target: [ST.east + 0.8, 0, -0.2], az: 0, el: 60, dist: 64 }, lit: 'armies', look: { war: 1 }, scene: 'war',
    fig: 'The war, 1775–1781',
  },
  {
    kicker: '3.6', title: 'The Influence of Revolutionary Ideals', sub: 'slavery, democracy, women, and the world',
    body: `
      <p class="lede">If all men are created equal, what of the enslaved, the poor and women? The Revolution made Americans newly aware of inequality, and some acted on it.</p>
      <p><b>Slavery.</b> Enslaved people petitioned for freedom in the language of natural rights (Prince Hall and seven other free Black men to the Massachusetts legislature, 1777) and sued for it in court. Quakers such as Anthony Benezet had long condemned slavery. In the North, where slavery was a small part of the economy, states began to end it (the map):</p>
      <table class="data">${head('state', 'year', 'how')}${M.ABOLITION.map(([s, d, h]) => row(s, yrOf(d), h)).join('')}</table>
      <p>“Gradual” abolition freed only children born after the law, and only once they reached adulthood; New York freed its last slaves in ${M.ABOL.ny}. In the upper South, Virginia (1782) made it easier for owners to free slaves, and the free Black population grew. In the lower South slavery stayed and spread. The <b>Northwest Ordinance</b> (1787) barred slavery north of the Ohio River.</p>
      <p><b>Democracy.</b> Some new state constitutions lowered property requirements for voting, and Pennsylvania’s gave power to a single elected assembly. Virginia’s Statute for Religious Freedom (1786) separated church and state.</p>
      <p><b>Women.</b> Abigail Adams asked her husband in 1776 to “remember the ladies” in the new laws. Women had run farms and shops, boycotted, and followed the armies. The answer was <b>republican motherhood</b>: women would raise virtuous citizens and teach republican values in the family, which justified more education for women and gave them a new importance in political culture, though not the vote. Judith Sargent Murray argued for the equality of the sexes (1790). New Jersey’s constitution of 1776 let property-holding women and free Black men vote until 1807.</p>
      <p><b>The world.</b> The Declaration’s ideals reverberated abroad:</p>
      <table class="data">${head('where', 'when', '')}${M.GLOBAL.map(([w, y, t]) => row(w, y, t)).join('')}</table>`,
    cam: { target: [ST.east + 4.2, 0, -3.2], az: 0, el: 58, dist: 44 }, lit: 'free', look: { abol: 1 }, scene: 'abol',
    fig: 'Slavery ended in the North',
  },
  {
    kicker: '3.7', title: 'The Articles of Confederation', sub: 'state constitutions and a league of states, 1776–1787',
    body: `
      <p class="lede">Having fought a king and a distant Parliament, Americans built governments that kept power close to home: strong state legislatures and a weak national Congress.</p>
      <p><b>State constitutions</b> were written documents, most with a bill of rights (Virginia’s, by George Mason, 1776). Fearing executives, they gave most power to elected legislatures and kept governors weak; most kept property qualifications for voting and office. Massachusetts’s constitution of 1780, written by a convention and approved by the voters, with a stronger governor, became a model.</p>
      <p><b>The Articles of Confederation</b>, adopted by Congress in ${yrOf(M.ARTICLES.adopted)} and in force from ${yrOf(M.ARTICLES.ratified)}, made “a firm league of friendship” of sovereign states. Maryland held out until the states with western land claims ceded them to Congress.</p>
      <table class="data">${head('Congress could', 'Congress could not')}
        ${row('make war and peace, treaties, alliances', 'tax: it could only request money from the states')}
        ${row('borrow and print money', 'regulate trade between states or with other nations')}
        ${row('run the post office and Indian affairs', 'enforce its laws: there was no executive and no national court')}
        ${row('pass major measures with ${M.ARTICLES.major} of ${M.ARTICLES.states} states', 'amend the Articles without all ${M.ARTICLES.amend}')}</table>
      <p>In the figure each state casts one vote, whatever its size. The ${M.IMPOST.year} impost, a ${M.IMPOST.rate}% duty on imports to pay Congress’s debts, won twelve states; Rhode Island alone refused (${M.IMPOST.refusedYear}), and it failed.</p>
      <p><b>The West: its success.</b> The <b>Land Ordinance of 1785</b> surveyed the Northwest into townships ${M.LAND.township} miles square, each of ${M.LAND.sections} sections of ${M.LAND.acres} acres, with section ${M.LAND.school} reserved for schools. The <b>Northwest Ordinance</b> (${M.NWO.date}) set how territories become states: a governor and judges appointed by Congress, an elected assembly at ${M.fmt(M.NWO.assembly)} free adult men, statehood on equal terms at ${M.fmt(M.NWO.statehood)} inhabitants, ${M.NWO.states[0]} to ${M.NWO.states[1]} states in all. It protected private property and trial by jury, encouraged public education, and banned slavery in the territory.</p>
      <p><b>The failures.</b> Without the power to tax, Congress could not pay its debts or its soldiers. Britain closed its West Indies to American ships and kept forts on American soil; Spain closed the Mississippi to American trade (1784); states taxed one another’s goods. Then came internal unrest: in <b>Shays’ Rebellion</b> (1786–87), indebted farmers in western Massachusetts, many of them veterans, closed the courts to stop foreclosures, and marched on the federal arsenal at ${M.SHAYS.place} (${M.SHAYS.armory}). Militia paid for by Boston merchants scattered them. Many leaders concluded that the nation needed a stronger central government; a meeting at Annapolis (1786) called for a convention.</p>`,
    cam: { target: [ST.art - 1.4, 0.4, 0.4], az: 0, el: 40, dist: 50 }, lit: 'states13', look: {}, scene: 'art',
    fig: 'A league of equal states',
  },
  {
    kicker: '3.8', title: 'The Constitutional Convention and Debates over Ratification', sub: 'Philadelphia, 1787, and the fight over the result',
    body: `
      <p class="lede">Called to revise the Articles, the Philadelphia Convention wrote a new constitution instead, built from compromises, and then had to persuade the states to accept it.</p>
      <p><b>The Convention</b> sat from ${M.CONVENTION.opened} to ${M.CONVENTION.signed}: ${M.CONVENTION.delegates} delegates from twelve states (Rhode Island sent none), with Washington presiding and James Madison taking notes. ${M.CONVENTION.signers} signed.</p>
      <table class="data">${head('plan', 'representation', 'for')}
        ${row('Virginia Plan (Madison)', 'two houses, both by population; a national veto on state laws', 'large states')}
        ${row('New Jersey Plan (William Paterson)', 'one house, one vote per state; the Articles with taxing and trade powers', 'small states')}
        ${row('<b>Great Compromise</b> (Roger Sherman; ${M.CONVENTION.compromise})', 'a House by population, a Senate with two members per state', 'adopted')}</table>
      <p><b>Slavery</b> divided the delegates too. Under the <b>three-fifths clause</b> three-fifths of enslaved people were counted for representation and direct taxes, giving slaveholding states more seats (3.9). Congress could not ban the international slave trade before ${M.CONVENTION.slaveTrade}, and a fugitive slave clause required that people escaping to another state be returned. The words “slave” and “slavery” appear nowhere in the text. Until a census, the House was allotted ${M.sum(M.HOUSE_1787)} seats: Virginia ${M.HOUSE_1787.VA}, Delaware and Rhode Island ${M.HOUSE_1787.DE} each.</p>
      <p><b>Ratification</b> needed ${M.RAT.needed} state conventions. <b>Federalists</b> argued that only a stronger union could pay debts, defend the country and keep order. Alexander Hamilton, Madison and John Jay wrote the ${M.FEDERALIST.essays} essays of <i>The Federalist</i> (1787–88). In No. 10 Madison argued that a large republic protects liberty better than a small one: “Extend the sphere, and you take in a greater variety of parties and interests,” so no one faction can dominate.</p>
      <p><b>Anti-Federalists</b>, among them Patrick Henry and George Mason, feared a “consolidated” government far from the people, run by a wealthy few, with a strong executive, a standing army and no <b>bill of rights</b>.</p>
      <table class="data">${head('state', 'date', 'vote')}${M.RATIFY.map(([s, , a, b], k) => row(s, M.RATIFY_DAY[k], `${a}–${b}`)).join('')}</table>
      <p>The map raises each state as it ratifies, higher for a wider margin. Close votes in Massachusetts, Virginia and New York were won by promising amendments. North Carolina’s first convention (1788) refused to ratify, and Rhode Island’s voters rejected it in a referendum; both joined once Congress had proposed a Bill of Rights. Madison drafted it in the First Congress; it was proposed on ${M.RAT.billProposed} and ratified on ${M.RAT.billRatified}.</p>`,
    cam: { target: [ST.east + 0.4, 0, -0.6], az: 0, el: 58, dist: 64 }, lit: 'yes', look: { ratify: 1 }, scene: 'ratify',
    fig: 'Ratification, state by state',
  },
  {
    kicker: '3.9', title: 'The Constitution', sub: 'federalism and the separation of powers',
    body: `
      <p class="lede">The Constitution created a limited but energetic national government: power divided between the nation and the states, and within the nation among three branches that check one another.</p>
      <p><b>Federalism.</b> Congress has the powers listed in Article I: to tax, borrow, regulate commerce between the states and with other nations, coin money, declare war, raise armies, and make all laws “necessary and proper” to carry these out. The Constitution and federal laws are the “supreme Law of the Land” (Article VI). The states keep the rest, as the Tenth Amendment says.</p>
      <p><b>Separation of powers.</b> Congress makes laws (Article I), the President executes them (Article II), the courts judge cases under them (Article III). Each branch can check the others, as the arrows show in turn:</p>
      <table class="data">${head('check', '')}${M.CHECKS.map(([, t]) => row('', t)).join('')}</table>
      <p><b>Limits on popular power.</b> Only the House was elected directly by the voters. State legislatures chose senators (until 1913); electors chose the President; judges were appointed for life. Amendments need two-thirds of both houses and three-fourths of the states.</p>
      <p><b>The House in the figure</b> is the one the 1790 census produced: one member per ${M.fmt(M.RATIO)} people, ${M.HOUSE_1792} seats, beside a Senate of ${M.SENATE_1792}. Blue blocks are seats a state had only because three-fifths of its enslaved people were counted: ${M.EXTRA_ALL} in all. Virginia, with ${M.fmt(M.CENSUS_1790.VA[1])} enslaved people among ${M.fmt(M.CENSUS_1790.VA[0])}, won ${M.SEATS.VA} seats; counting free people only, it would have had ${M.SEATS_FREE.VA}.</p>
      <table class="data">${head('', 'the Articles', 'the Constitution')}
        ${row('legislature', 'one house, one vote per state', 'House by population, Senate equal')}
        ${row('executive', 'none', 'a President')}
        ${row('courts', 'none', 'a Supreme Court and lower courts')}
        ${row('taxes, trade', 'Congress could only ask', 'Congress taxes and regulates commerce')}
        ${row('amendment', 'all 13 states', 'three-fourths of the states')}</table>
      <p><b>The Bill of Rights</b> (1791): freedom of religion, speech, press, assembly and petition (I); to keep and bear arms (II); against quartering troops (III) and unreasonable searches (IV); due process, no double jeopardy or forced self-incrimination (V); a speedy jury trial and counsel (VI); civil juries (VII); no cruel and unusual punishment (VIII); rights not listed are kept by the people (IX), powers not delegated by the states or the people (X).</p>`,
    cam: { target: [ST.con - 0.4, 1.6, 0.7], az: 0, el: 22, dist: 38 }, lit: 'checks', look: {}, scene: 'con',
    fig: 'Three branches, two houses, the states',
  },
  {
    kicker: '3.10', title: 'Shaping a New Republic', sub: 'Washington, Adams and the first parties, 1789–1800',
    body: `
      <p class="lede">Washington and Adams put the Constitution to work, setting precedents still followed. Fights over the economy, the states and foreign policy split their supporters into the first parties.</p>
      <p><b>Institutions.</b> Washington took office in New York on April 30, 1789, and gathered department heads into a cabinet: Thomas Jefferson (State), Alexander Hamilton (Treasury), Henry Knox (War), Edmund Randolph (Attorney General). The <b>Judiciary Act of 1789</b> created a Supreme Court of ${M.CON.justices} and the lower federal courts. Washington left after two terms, a precedent kept until 1940.</p>
      <p><b>Hamilton’s plan.</b> The <i>Report on the Public Credit</i> (January 1790) proposed to pay the nation’s debts in full and to have the federal government <b>assume</b> the states’ war debts, binding wealthy creditors to the new government. States that had paid their debts, like Virginia, objected; a bargain moved the capital to the Potomac, and Congress assumed up to $${M.DEBT.assumed} million. Then the <b>Bank of the United States</b> (${M.BANK.chartered}; $${M.BANK.capital} million, a fifth of it public). Jefferson called it unconstitutional, a <b>strict construction</b>; Hamilton answered that the “necessary and proper” clause implied the power, a <b>loose construction</b>, and Washington signed. The <i>Report on Manufactures</i> (1791) urged tariffs and subsidies for industry, which Congress mostly passed over. Revenue came from the tariff and, from ${M.WHISKEY.excise}, an excise on whiskey: in ${M.WHISKEY.rising} western Pennsylvania farmers rose in the <b>Whiskey Rebellion</b>, and Washington led about ${M.fmt(M.WHISKEY.militia)} militia west. The rebels melted away; federal authority held.</p>
      <table class="data">${head('', 'Federalists', 'Democratic-Republicans')}
        ${row('leaders', 'Hamilton, Adams', 'Jefferson, Madison')}
        ${row('government', 'strong national government; loose construction', 'states’ rights; strict construction')}
        ${row('economy', 'commerce, banks, manufacturing', 'farmers, an agrarian republic')}
        ${row('abroad', 'Britain', 'France')}
        ${row('strength', 'New England, merchants', 'the South and West')}</table>
      <p><b>Foreign affairs.</b> When revolutionary France and Britain went to war (1793), Washington proclaimed <b>neutrality</b>. Britain seized American ships and sailors; <b>Jay’s Treaty</b> (${M.NEUTRAL.jay}) got British troops out of the Northwest forts but not an end to seizures, and Republicans denounced it. <b>Pinckney’s Treaty</b> (${M.NEUTRAL.pinckney}) won from Spain the use of the Mississippi and New Orleans. In his <b>Farewell Address</b> (${M.NEUTRAL.farewell}) Washington warned against parties and sectional division: “It is our true policy to steer clear of permanent alliances with any portion of the foreign world.”</p>
      <p><b>Adams.</b> French demands for bribes (the <b>XYZ Affair</b>, ${M.NEUTRAL.xyz}–98) led to an undeclared naval war. Federalists passed the <b>Alien and Sedition Acts</b> (${M.NEUTRAL.alien}): residence for citizenship from ${M.NEUTRAL.naturalize[0]} to ${M.NEUTRAL.naturalize[1]} years, deportation of aliens, prison for “false, scandalous and malicious” writing against the government. Jefferson and Madison answered with the <b>Kentucky and Virginia Resolutions</b>: states could judge federal laws unconstitutional. In 1800 Jefferson and Aaron Burr tied with ${M.ELECTION_1800[0][1]} electoral votes to Adams’s ${M.ELECTION_1800[2][1]}; the House chose Jefferson on the ${M.HOUSE_BALLOTS}th ballot. Power passed peacefully between parties.</p>
      <p>The federal government’s relationship with Native nations stayed ambiguous: it made treaties with them as nations but claimed their land, which bred disputes over treaties and land seizures. In California, Spain extended its missions, worked by Native people (3.12).</p>`,
    cam: { target: [ST.debt + 0.4, 2.6, 0], az: 0, el: 10, dist: 33 }, lit: 'debts', look: {}, scene: 'debt',
    fig: 'Hamilton’s plan',
  },
  {
    kicker: '3.11', title: 'Developing an American Identity', sub: 'a national culture, with regional variations',
    body: `
      <p class="lede">Independent at last, Americans set out to show what made them a nation, in buildings, paintings, books and symbols, while their regions stayed very different.</p>
      <p><b>Architecture.</b> The <b>Federal style</b> borrowed from the republics of Greece and Rome: columns, pediments, symmetry. Jefferson modeled Virginia’s capitol (1785–88) on a Roman temple. The First Bank of the United States in ${M.BANKHALL.city}, finished in ${M.BANKHALL.done} (the figure), wore a marble portico of ${M.BANKHALL.columns} columns. Pierre L’Enfant planned a capital city on the Potomac (1791).</p>
      <p><b>Art.</b> Painters made the Revolution and its heroes national memory: Charles Willson Peale painted Washington again and again, and Franklin in ${M.PEALE}; John Trumbull, once Washington’s aide, painted the war; Gilbert Stuart’s portraits made Washington’s face the nation’s.</p>
      <p><b>Books and language.</b></p>
      <table class="data">${head('author', 'work', 'year')}${M.WORKS.map(([a, t, y, n]) => row(a, `<i>${t}</i>: ${n}`, y)).join('')}</table>
      <p>Noah Webster wanted Americans to spell and speak in their own way (“color,” not “colour”); his speller taught generations. Phillis Wheatley, enslaved in Boston, had published her <i>Poems</i> in London in 1773.</p>
      <p><b>Symbols.</b> The Great Seal (1782) carried <i>E pluribus unum</i>, “out of many, one.” The Fourth of July became a festival; Washington became the nation’s hero.</p>
      <p><b>Religion.</b> With established churches ending, Baptists and Methodists grew. Black Americans founded their own churches, among them Gowan Pamphlet’s Baptist church in Williamsburg and Richard Allen’s Bethel church in Philadelphia (1794).</p>
      <p><b>Regions.</b> The national culture sat on top of strong regional ones: New England’s towns and Congregational churches, the mixed peoples and commerce of the Middle States, the South’s plantations and slavery, and a backcountry of small farmers suspicious of the East. The new identity was also partial: it was built around free white men, and left women, enslaved people and Native Americans at its edges.</p>`,
    cam: { target: [ST.ident, 2.0, 0.6], az: 0, el: 14, dist: 30 }, lit: 'bankhall', look: {}, scene: 'ident',
    fig: 'The Federal style',
  },
  {
    kicker: '3.12', title: 'Movement in the Early Republic', sub: 'migration west and its conflicts, 1783–1800',
    body: `
      <p class="lede">Settlers poured across the Appalachians into land that Native nations held, Britain still garrisoned and Spain bordered. Competition for that land, and for the Mississippi, shaped the new nation’s first policies.</p>
      <p><b>Migration.</b> Settlers took the Wilderness Road through the Cumberland Gap into Kentucky, floated down the Ohio to Marietta and Cincinnati (both 1788), and pushed into Tennessee. Kentucky grew from ${M.fmt(M.POP_W.KY[0])} people in 1790 to ${M.fmt(M.POP_W.KY[1])} in 1800 and became a state in 1792; Tennessee followed in 1796, Vermont (not a western state) in 1791. The frontier cultures that had grown up in the colonial backcountry kept growing, Scots-Irish, German and English, distant from eastern governments and quick to resent them: the Whiskey Rebellion (3.10) was one result. Immigrants came too, among them refugees, white and Black, free and enslaved, from the revolution in Haiti.</p>
      <p><b>Native nations</b> weighed and reweighed their alliances with Britain, Spain, one another and the United States to keep their land. North of the Ohio a <b>Western Confederacy</b> led by Little Turtle (Miami) and Blue Jacket (Shawnee) routed U.S. armies in 1790 and 1791; St. Clair’s defeat was the worst loss the U.S. Army ever suffered to Native forces. British arms and forts on U.S. soil sustained the confederacy, which raised tensions with Britain. After Anthony Wayne’s victory at <b>Fallen Timbers</b> (1794), when the British would not help, the <b>Treaty of Greenville</b> (1795) ceded most of present-day Ohio. In the South, the Creeks (Treaty of New York, 1790) and Cherokees bargained with the United States and Spain.</p>
      <p><b>Diplomacy.</b> Jay’s Treaty got the British out of the Northwest forts (1796). <b>Pinckney’s Treaty</b> (1795) set the Spanish border at ${M.SPAIN_SOUTH}°N and opened the Mississippi and New Orleans to American goods, vital to western farmers.</p>
      <p><b>Spain in California.</b> From San Diego (${M.WEST.firstMission}) Spain founded a chain of missions (${M.WEST.missionsBy1800} by 1800, ${M.WEST.missionsAll} by ${M.WEST.lastMission}), many by Junípero Serra. Missions relied on the bonded labor of local Native peoples, whose numbers fell sharply; they offered soldiers and settlers chances to rise, and produced new cultural blends.</p>
      <p><b>Slavery’s regions.</b> Slavery expanded into the Deep South and the new West: Kentucky, Tennessee, and the Mississippi Territory (1798), where it was allowed. The cotton gin (1793) made upland cotton profitable. The enslaved population rose from ${M.fmt(M.ENSLAVED[1790])} in 1790 to ${M.fmt(M.ENSLAVED[1800])} in 1800. In the North, antislavery societies grew (the Pennsylvania Abolition Society, with Franklin its president, petitioned Congress in 1790). In 1800 Virginia hanged the enslaved blacksmith <b>Gabriel</b> and 25 followers for planning a rising at Richmond. Distinct regional attitudes toward slavery were forming.</p>`,
    cam: { target: [ST.na - 0.6, 0, -0.6], az: 0, el: 60, dist: 68 }, lit: 'settlers', look: { west: 1 }, scene: 'west',
    fig: 'The West, 1783–1800',
  },
  {
    kicker: '3.13', title: 'Continuity and Change in Period 3', sub: 'how independence changed American society, 1754–1800',
    body: `
      <p class="lede">In forty-six years the colonies became a nation, with a government of their own design. Much, though, did not change.</p>
      <p>The figure lays the period on one timeline: the two wars (red), the two frames of government (blue), and the population, which grew from about ${M.POPS[0][1]} million in ${M.POPS[0][0]} to ${M.POPS[M.POPS.length - 1][1]} million in ${M.POPS[M.POPS.length - 1][0]}, doubling about every 25 years.</p>
      <table class="data">${head('', 'what changed', 'what continued')}
        ${row('government', 'royal colonies became republics; written constitutions, a federal union, a Bill of Rights, political parties', 'elected assemblies and English law; property qualifications; leadership by an elite of planters, merchants and lawyers')}
        ${row('ideas', 'natural rights and republicanism became the nation’s creed', 'Protestant religion; suspicion of concentrated power')}
        ${row('economy', 'British mercantilism ended; Hamilton’s national finance and Bank', 'farming; trade with Britain; dependence on slave-grown exports')}
        ${row('slavery', 'abolished or ending in the North and the Northwest', 'kept and spreading in the South and the new Southwest')}
        ${row('women', 'republican motherhood: education, a civic role', 'no vote (outside New Jersey), few legal rights')}
        ${row('Native nations', 'France gone; the United States the main rival', 'alliances and resistance; steady loss of land')}
        ${row('the world', 'an independent nation with its own diplomacy', 'Britain and Spain on its borders; entanglement in Europe’s wars')}</table>
      <p><b>Arguing it.</b> A strong claim weighs both: the Revolution changed who governed and by what principles, more than it changed who was free. Evidence for change: the Declaration, state constitutions, the Northwest Ordinance, the Constitution and the peaceful transfer of power in 1800. Evidence for continuity: the three-fifths clause, property qualifications, the Treaty of Greenville, women’s exclusion from the vote.</p>
      <p><b>The election of 1800</b> closes the period. Jefferson’s Republicans replaced Adams’s Federalists without violence, which Jefferson called a “revolution” in principles. The questions the period left open (slavery, the West, the balance between nation and states) drove the next.</p>`,
    cam: { target: [ST.syn + 0.4, 2.0, 1.2], az: 0, el: 20, dist: 60 }, lit: 'popcurve', look: {}, scene: 'syn',
    fig: '1754–1800 on one line',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const year = (f, s) => M.monthOf(f(s.c));
export const PLATES = {
  gazette: { text: `Franklin printed “Join, or Die” in his newspaper on ${M.SNAKE.date}, beside news of French advances in the Ohio country. It was the first political cartoon printed in British America.`, facts: () => [['paper', M.SNAKE.paper], ['date', M.SNAKE.date]] },
  snake: { text: 'Eight pieces, one per colony or group of colonies, head to tail New England to South Carolina. The message: unite against France and its Native allies, or be destroyed one by one. Revived in 1765 and 1774 against Britain.', facts: s => [['pieces', `${M.SNAKE.parts.length}`], ['head', M.SNAKE.names[0]], ['tail', M.SNAKE.names[7]], ['now', M.snakeJoin(s.c) > 0.97 ? 'joined' : 'apart']] },
  na: { text: 'North America as hex tiles. Each tile is colored by who claimed it at the date in the readout.', facts: s => [['date', year(M.sywYear, s)]] },
  britain: { text: 'British North America. In 1754, thirteen colonies east of the Appalachians, Nova Scotia, Newfoundland and the Hudson’s Bay Company’s lands; by 1763, everything east of the Mississippi and all of Canada and Florida.', facts: s => [['date', year(M.sywYear, s)], ['national debt', `about £${debt0} → £${debt1} million`], ['troops kept after 1763', M.fmt(M.SYW.troops)]] },
  france: { text: 'New France: the St. Lawrence, the Great Lakes and the Mississippi, held by forts, traders and Native alliances more than by settlers. Gone from the mainland by 1763.', facts: s => [['date', year(M.sywYear, s)], ['Quebec falls', 'September 13, 1759'], ['Montreal falls', 'September 1760']] },
  spain: { text: 'Spain: Florida, Mexico and the Southwest. France gave it Louisiana west of the Mississippi and New Orleans (1762) for its losses as France’s ally; it gave Britain Florida (1763).', facts: () => [['Treaty of Fontainebleau', 'November 1762'], ['Treaty of Paris', 'February 10, 1763']] },
  proc: { text: 'The Proclamation Line, drawn along the Appalachian divide (October 7, 1763): no colonial settlement or land purchases west of it, to keep peace with Native nations. Widely ignored and resented.', facts: () => [['issued', 'October 7, 1763'], ['after', 'Pontiac’s War']] },
  campaigns: { text: 'British campaigns, each drawn as it marched or sailed: Braddock to defeat on the Monongahela (July 1755); Forbes to the forks of the Ohio (November 1758); Wolfe up the St. Lawrence to Quebec (June–September 1759); Amherst down the St. Lawrence from Oswego to Montreal (August–September 1760).', facts: s => { const y = M.sywYear(s.c), c = M.CAMPAIGNS.filter(x => y >= x.from).pop(); return [['date', year(M.sywYear, s)], ['latest campaign', c ? c.name : 'none yet']]; } },
  sywpins: { text: 'The war’s turning points in North America, each pin raised on its date.', facts: s => { const y = M.sywYear(s.c), e = M.at(M.SYW_EVENTS, y) || M.SYW_EVENTS[0]; return [['latest', e[1]], ['', e[4]]]; } },
  ...Object.fromEntries(M.ACTS.map(a => [a.key, { text: `${a.name} (${M.monthOf(a.y)}): ${a.note}.`, facts: () => [['date', M.monthOf(a.y)], ['by', a.kind === 'act' ? 'Parliament' : 'the colonists']] }])),
  taxline: { text: 'The years from the end of the Seven Years’ War to the first shots of the Revolution. Acts of Parliament stand behind the line, colonial answers in front.', facts: s => [['year', `${Math.floor(M.taxYear(s.c))}`]] },
  press: { text: 'A common press: the inked type (the forme) on the bed rolls in under the platen; a pull of the bar drives the screw down and prints one side of a sheet. A good crew printed a few hundred sheets an hour.', facts: s => [['now', `sheet ${M.pulls(s.c) % M.PRESS.pulls + 1} of ${M.PRESS.pulls}`]] },
  pamphlets: { text: `Common Sense, ${M.PRESS.cs.date}: monarchy is absurd, independence is common sense, and America should be a republic. Reprinted across the colonies and read aloud in taverns and camps.`, facts: () => [['pages', `${M.PRESS.cs.pages}`], ['Paine’s claim', `${M.fmt(M.PRESS.cs.claim)} in ${M.PRESS.cs.claimMonths} months`], ['skeptics’ upper limit', M.fmt(M.PRESS.cs.low)]] },
  books: { text: 'Locke: natural rights, government by consent, the right to resist tyranny. Montesquieu: liberty needs separate legislative, executive and judicial powers.', facts: () => M.PRESS.books.filter(b => b[0] !== 'Paine').map(([a, t, y]) => [a, `${t}, ${y}`]) },
  broadside: { text: `The Declaration as the public first read it: John Dunlap’s broadside, printed the night of July 4 and sent to the states and the army.`, facts: () => [['printed', `about ${M.PRESS.dunlap.printed}`], ['surviving', `${M.PRESS.dunlap.survive}`], ['grievances listed', `${M.DECL.grievances}`]] },
  east: { text: 'The Atlantic seaboard from Quebec to Florida.', facts: () => [] },
  patriots: { text: 'Ground the Patriots held: most of the country, most of the time. The British held cities and the coast; the militia held the countryside.', facts: s => [['date', year(M.warYear, s)]] },
  occupied: { text: 'Ground the British held: Canada and Florida throughout, and the cities and regions they occupied, each for a time.', facts: s => { const y = M.warYear(s.c); return [['date', M.monthOf(y)], ['occupied now', M.OCCUPIED.filter(o => y >= o[4] && y < o[5]).map(o => o[0]).join(', ') || 'none']]; } },
  armies: { text: 'The Continental Army: Washington’s main army, and from December 1780 Nathanael Greene’s in the South.', facts: s => [['date', year(M.warYear, s)], ['Valley Forge deaths', `almost ${M.fmt(M.WAR.valley.died)}`]] },
  redcoats: { text: 'British armies: Howe’s (then Clinton’s) main army from Boston to New York to Philadelphia and back; Burgoyne’s from Canada to Saratoga; Cornwallis’s through the Carolinas to Yorktown. With them, German auxiliaries (“Hessians”) and the Royal Navy.', facts: s => [['date', year(M.warYear, s)], ['surrendered at Yorktown', `about ${M.fmt(M.WAR.yorktown.surrendered)}`]] },
  french: { text: 'France’s army under Rochambeau (at Newport from July 1780) and its West Indies fleet under de Grasse, which beat off the British fleet at the Battle of the Capes (September 5, 1781) and sealed Cornwallis in.', facts: s => [['date', year(M.warYear, s)], ['alliance signed', 'February 6, 1778']] },
  battles: { text: 'The war’s battles, each pin raised on its date.', facts: s => { const y = M.warYear(s.c), b = M.at(M.BATTLES, y) || M.BATTLES[0]; return [['latest', b[1]], ['date', M.monthOf(b[0])]]; } },
  free: { text: 'Northern states that abolished slavery, or began to, after independence. Most chose gradual abolition: children born after the law were freed as adults.', facts: s => { const y = M.abolYear(s.c); return [['year', `${Math.floor(y)}`], ['states', M.ABOLITION.filter(r => y >= r[1]).map(r => r[0]).join(', ') || 'none yet']]; } },
  nwo: { text: `The Northwest Ordinance (${M.NWO.date}): “There shall be neither slavery nor involuntary servitude in the said territory,” except as punishment for crime.`, facts: () => [['passed', M.NWO.date]] },
  slave: { text: 'The states from Delaware south, and the new states and territories west of them, where slavery stayed legal and grew.', facts: () => [['enslaved, 1790', M.fmt(M.ENSLAVED[1790])], ['enslaved, 1800', M.fmt(M.ENSLAVED[1800])]] },
  yes: { text: 'States that ratified the Constitution, each raised on its convention’s date, higher for a wider margin.', facts: s => { const y = M.ratYear(s.c); return [['date', M.monthOf(y)], ['ratified', `${M.ratifiedBy(y)} of 13`], ['needed', `${M.RAT.needed}`]]; } },
  no: { text: 'North Carolina’s first convention (August 1788) adjourned without ratifying, demanding a bill of rights; Rhode Island’s voters rejected the Constitution in March 1788. Both joined once the Bill of Rights was proposed.', facts: () => [['North Carolina', M.RATIFY_DAY[11]], ['Rhode Island', M.RATIFY_DAY[12]]] },
  states13: { text: 'Under the Articles every state had one vote in Congress, whatever its size. Nine were needed for major measures, all thirteen to amend the Articles.', facts: s => { const v = M.artVote(s.c); return [['vote', v.half ? 'an amendment (the impost)' : 'a major measure'], ['yes', `${v.yes}`], ['needed', `${v.need}`]]; } },
  congress: { text: 'The Confederation Congress: a single house of state delegations. No President, no national courts, no power to tax or to regulate trade.', facts: () => [['in force', `${Math.floor(M.ARTICLES.ratified)}–1789`]] },
  township: { text: `A township of the Land Ordinance of 1785: ${M.LAND.township} miles on a side, ${M.LAND.sections} sections of one square mile (${M.LAND.acres} acres), numbered back and forth from the northeast corner. Section ${M.LAND.school} paid for schools.`, facts: () => [['sections', `${M.LAND.sections}`], ['acres each', `${M.LAND.acres}`], ['minimum price', `$${M.LAND.price} an acre`]] },
  shays: { text: 'Shays’ Rebellion: western Massachusetts farmers, squeezed by debts and taxes payable in hard money, closed the courts from August 1786 and attacked the Springfield arsenal in January 1787.', facts: () => [['leader', 'Daniel Shays, a Continental Army veteran'], ['arsenal attacked', M.SHAYS.armory]] },
  states: { text: 'The states: they keep every power not delegated to the nation (Tenth Amendment), and the nation may not take what the Constitution forbids it.', facts: () => [['states, 1792', `${Object.keys(M.SEATS).length}`]] },
  house: { text: `The House as apportioned after the 1790 census: one member for every ${M.fmt(M.RATIO)} free persons plus three-fifths of “all other Persons.” Blue: seats owed to counting enslaved people.`, facts: () => [['seats', `${M.HOUSE_1792}`], ['owed to the three-fifths count', `${M.EXTRA_ALL}`], ['Virginia', `${M.SEATS.VA} (${M.SEATS_FREE.VA} counting free people only)`]] },
  senate: { text: 'The Senate: two senators per state, chosen by the state legislatures until 1913. The small states’ price for the Great Compromise.', facts: () => [['senators, 1792', `${M.SENATE_1792}`]] },
  exec: { text: 'The President: chosen by electors, four-year terms; commander in chief; makes treaties and appointments with the Senate; can veto bills.', facts: () => [['first', 'George Washington, 1789']] },
  jud: { text: `The Supreme Court: ${M.CON.justices} justices under the Judiciary Act of 1789, appointed for life; it hears cases under the Constitution and federal law.`, facts: () => [['justices, 1789', `${M.CON.justices}`]] },
  checks: { text: 'Checks and balances: each branch can block the others, so no one branch can rule alone.', facts: s => [['now', M.CHECKS[M.checkAt(s.c)][1]]] },
  debts: { text: `The debts Hamilton proposed to fund in full: owed abroad, owed at home by the nation, and owed by the states (to be assumed). About $${M.DEBT_ALL} million.`, facts: () => [['foreign', `$${M.DEBT.foreign} million`], ['domestic', `$${M.DEBT.domestic} million`], ['state (estimated)', `$${M.DEBT.state} million`]] },
  assume: { text: 'Assumption: the federal government took over the states’ war debts, so creditors looked to it, not the states, for payment.', facts: () => [['assumed, up to', `$${M.DEBT.assumed} million`], ['bargain', 'the capital on the Potomac']] },
  bank: { text: 'The Bank of the United States: a private bank with a public stake, chartered for 20 years, holding the government’s money and lending to business.', facts: () => [['capital', `$${M.BANK.capital} million`], ['government’s share', `$${M.BANK.gov} million`], ['charter', `${M.BANK.years} years`]] },
  still: { text: `The excise of ${M.WHISKEY.excise} taxed distilled spirits. Western farmers turned grain into whiskey to get it to market, and resented paying it in cash.`, facts: () => [['tax passed', `${M.WHISKEY.excise}`], ['rising', `${M.WHISKEY.rising}`]] },
  militia: { text: `Washington called out militia from Pennsylvania, New Jersey, Maryland and Virginia, about ${M.fmt(M.WHISKEY.militia)} men, and rode with them. The rising collapsed before them.`, facts: () => [['men', `about ${M.fmt(M.WHISKEY.militia)}`]] },
  bankhall: { text: `The First Bank of the United States, Third Street, ${M.BANKHALL.city}, finished ${M.BANKHALL.done}: a marble temple front for a republic’s bank.`, facts: s => [['now', (M.at(M.BUILD, M.identU(s.c)) || M.BUILD[0])[1]], ['columns', `${M.BANKHALL.columns}`]] },
  books2: { text: 'A national literature: Crèvecoeur on the American as a “new man,” Webster’s American spelling, Brown’s American Gothic.', facts: () => M.WORKS.map(([a, t, y]) => [a, `${t}, ${y}`]) },
  portrait: { text: `Charles Willson Peale’s Franklin (${M.PEALE}), painted for the American Philosophical Society: the scientist with his lightning rod.`, facts: () => [['painted', `${M.PEALE}`]] },
  us: { text: 'The United States after 1783: the states raised; territories lower, Native-held, claimed by the United States; the Greenville cession filled in after 1795.', facts: s => { const y = M.westYear(s.c); return [['year', `${Math.floor(y)}`], ['states', `${13 + M.ADMITTED.filter(r => y >= r[1]).length}`]]; } },
  brit: { text: 'British Canada, and the forts Britain kept on American soil (Detroit, Niagara, Oswego, Michilimackinac) until Jay’s Treaty took effect in 1796.', facts: s => [['forts held', M.westYear(s.c) < M.WEST.jay ? 'yes' : 'given up (1796)']] },
  spainw: { text: 'Spanish Louisiana, Florida and New Spain. Spain closed the Mississippi to Americans in 1784 and claimed land north to about 32°28′; Pinckney’s Treaty (1795) set the line at 31° and opened the river.', facts: s => [['Mississippi', M.westYear(s.c) >= M.WEST.pinckney ? 'open to Americans' : 'closed']] },
  missions: { text: 'Spain’s missions in Alta California, a day’s ride apart along the coast. Native people were brought in to farm and build, under the friars and soldiers.', facts: s => { const y = M.westYear(s.c); return [['missions by now', `${M.MISSIONS.filter(m => m[1] <= y).length}`], ['first', `San Diego, ${M.WEST.firstMission}`]]; } },
  settlers: { text: 'Settlers crossing the mountains: the Wilderness Road to Kentucky, the Ohio River to Marietta and Cincinnati, the road to Nashville.', facts: s => { const y = M.westYear(s.c); return [['year', `${Math.floor(y)}`], ['Kentucky, 1790 → 1800', `${M.fmt(M.POP_W.KY[0])} → ${M.fmt(M.POP_W.KY[1])}`], ['Tennessee, 1790 → 1800', `${M.fmt(M.POP_W.TN[0])} → ${M.fmt(M.POP_W.TN[1])}`]]; } },
  westpins: { text: 'War and diplomacy in the West, each pin raised on its date.', facts: s => { const e = M.WEST_EVENTS.filter(x => M.westYear(s.c) >= x[0]).pop(); return e ? [['latest', e[1]], ['', e[4]]] : []; } },
  eras: { text: 'The period’s spans: the Seven Years’ War and the Revolutionary War (red); government under the Articles and then the Constitution (blue).', facts: () => M.SPANS.map(([a, b, n]) => [n, `${Math.floor(a)}–${Math.floor(b)}`]) },
  popcurve: { text: 'Population of the mainland colonies, then the United States: estimates to 1780, census counts in 1790 and 1800.', facts: s => [['year', `${Math.floor(M.synYear(s.c))}`], ['population', `about ${M.popAt(M.synYear(s.c)).toFixed(2)} million`], ...M.POPS.map(([y, p]) => [`${y}`, `${p} million`])] },
  events: { text: 'The period’s events, from the Albany Plan to Jefferson’s election.', facts: s => { const e = M.SYN_EVENTS.filter(x => M.synYear(s.c) >= x[0]).pop(); return [['latest', e ? e[1] : '']]; } },
};
