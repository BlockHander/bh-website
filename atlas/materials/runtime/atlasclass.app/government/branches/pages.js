// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, HX, SX } from './world.js';

const n = x => x.toLocaleString('en-US');
const pc = (x, d = 0) => `${(100 * x).toFixed(d)}%`;
const B = M.BILLS, V0 = M.VOTES[0], V1 = M.VOTES[1];
const H = M.HOUSE, S = M.SENATE, D = M.DISTRICTS;
const q = (text, by) => `<blockquote>“${text}”${by ? ` (${by})` : ''}</blockquote>`;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Interactions among branches of government', sub: 'Congress, the president, the courts and the bureaucracy',
    body: `
      <p class="lede">The Constitution gives each branch its own powers and makes each depend on the others to use them.</p>
      <p>The figure is Congress at work: the ${H.seats} seats of the House and the ${S.seats} of the Senate, voting on a bill (the votes are hypothetical). Each member’s seat rises red for yea or turns gray for nay as the roll is called. The tally boards show the bar each vote must clear.</p>
      <p>In the House the bill needs a majority: ${V0.house} yeas pass it. In the Senate ${V0.senate} yeas are a majority too, but short of the ${S.cloture} needed to end debate. A determined minority of senators can stop it.</p>
      <p>That is the chapter in miniature: power is shared, and each institution’s rules decide what the others can do. It covers Congress (2.1–2.3), the presidency (2.4–2.7), the courts (2.8–2.11) and the bureaucracy (2.12–2.14), then how the four make policy together (2.15). This is the largest unit of the AP exam: 25–36% of the score.</p>`,
    cam: { target: [ST.ch - 0.6, 1.0, -2.0], az: 0, el: 32, dist: 56 }, lit: 'house', look: {}, scene: 'ch',
    fig: 'Congress votes',
  },
  {
    kicker: '2.1', title: 'Congress: the Senate and the House', sub: 'two chambers, built to differ',
    body: `
      <p class="lede">Congress is <b>bicameral</b>: the Senate represents the states equally, the House represents the people.</p>
      <p>Both rest on <b>republicanism</b>: the people’s will reaches government through the debates and votes of their elected representatives.</p>
      <ul>
        <li><b>The House of Representatives</b>: ${H.seats} members, seats divided among the states by population after each census. Two-year terms; at least ${H.age} years old and ${H.cit} years a citizen. After the 2020 census each member represents ${n(H.perSeat)} people on average.</li>
        <li><b>The Senate</b>: two senators per state, ${S.seats} in all. Six-year terms, staggered so that a third are elected every two years; at least ${S.age} and ${S.cit} years a citizen. Chosen by state legislatures until the Seventeenth Amendment (1913) made them popularly elected.</li>
      </ul>
      <p>Each chamber has powers of its own. The <b>House</b> originates revenue bills and impeaches (charges) officials by a majority vote. The <b>Senate</b> tries impeachments (two-thirds to convict), gives <b>advice and consent</b> to the president’s appointments (a majority) and to treaties (two-thirds of senators present; the president then ratifies).</p>
      <p>Size and term shape behavior. Debate in the ${H.seats}-member House is more formal, run on strict rules and majority control; in the ${S.seats}-member Senate it is looser, and each senator has more power to delay. Every House seat is elected every two years; only a third of the Senate is, which makes the Senate a <b>continuous</b> body. The two-party system shapes both.</p>
      <p>The <b>enumerated powers</b> of Article I, Section 8, with the <b>implied powers</b> of the necessary and proper clause (<i>McCulloch v. Maryland</i>, Chapter 1), let Congress pass a budget, tax, borrow and coin money; declare war and fund the armed forces; set the rules of naturalization; regulate interstate commerce; create the federal courts below the Supreme Court and their jurisdiction; and oversee the executive branch and its agencies.</p>`,
    cam: { target: [SX, 1.0, -1.6], az: 4, el: 28, dist: 30 }, lit: 'senate', look: {}, scene: 'ch',
    fig: 'The Senate',
  },
  {
    kicker: '2.2', title: 'Committees and leaders', sub: 'where bills are written, and where most die',
    body: `
      <p class="lede">The two chambers differ by design, and the difference shapes how a bill becomes law.</p>
      <p>Leaders run each chamber. The <b>Speaker</b>, elected by a majority of the House, presides over its legislative work, with majority and minority leaders and whips. In the Senate the vice president presides but votes only to break a tie; the <b>majority leader</b> sets the floor schedule.</p>
      <p>Both chambers refer bills to <b>committees</b>, which hold hearings, debate, and <b>mark up</b> bills with revisions and additions. The majority party holds every committee chair and a majority of the seats on almost every committee (the ethics committees are split evenly). The kinds: <b>standing</b> (permanent, by subject, such as Appropriations), <b>select</b> (temporary, often investigative), <b>joint</b> (members of both chambers) and <b>conference</b> (to reconcile the House and Senate versions of a bill).</p>
      <p>Committees are where most bills die. In the 118th Congress (2023–24), ${n(B[0].n)} bills were introduced; committees reported ${n(B[1].n)}; ${n(B[2].n)} passed the chamber they began in; and ${n(B[3].n)} public laws were enacted: ${pc(M.lawShare, 1)} of the bills introduced. (Counts from the Congressional Record’s résumé of activity. A bill can skip a stage, so these are counts, not one group of bills followed through.)</p>`,
    cam: { target: [ST.bill - 0.4, 1.6, 0.3], az: -4, el: 26, dist: 52 }, lit: 'reported', look: {}, scene: 'bill',
    fig: 'Few bills become law',
  },
  {
    kicker: '2.2', title: 'The path of a bill', sub: 'Rules Committee, filibuster and cloture',
    body: `
      <p class="lede">A bill must pass both chambers in identical words; each chamber’s rules decide how hard that is.</p>
      <p><b>In the House</b>, a bill reported by committee usually goes to the <b>Rules Committee</b>, which writes a rule for floor debate: how long, and whether amendments are allowed (a closed rule allows none). The majority controls Rules, so it controls the floor. To speed debate the House can sit as the <b>Committee of the Whole</b>. All revenue bills must start in the House. A <b>discharge petition</b> signed by ${M.majority(H.seats)} members, a majority, can force a bill out of a committee that is sitting on it; it is rarely done.</p>
      <p><b>In the Senate</b>, debate is unlimited. A senator can hold the floor to delay a vote: a <b>filibuster</b>. Ending debate takes <b>cloture</b>, which under Senate Rule XXII needs three-fifths of the senators: ${S.cloture} of ${S.seats}. In the figure, ${V0.senate} senators would pass the bill but cannot bring it to a vote.</p>
      <p>Bills usually reach the Senate floor by <b>unanimous consent</b>: agreements to skip the rules that any one senator can block. A <b>hold</b> is a senator’s notice that he or she will object, which delays a bill or nomination.</p>
      <p>The 60-vote threshold no longer applies to nominations. In November 2013 the Senate lowered cloture on nominations, except to the Supreme Court, to a simple majority; in April 2017 it did the same for Supreme Court nominations. Budget <b>reconciliation</b> bills have limited debate, so they cannot be filibustered.</p>
      <p>When the chambers pass different versions, a <b>conference committee</b> (or an exchange of amendments) settles one text. Then it goes to the president.</p>`,
    cam: { target: [SX + 0.4, 1.4, -2.2], az: 8, el: 20, dist: 30 }, lit: 'stally', look: {}, scene: 'ch',
    fig: 'A majority, but no cloture',
  },
  {
    kicker: '2.2', title: 'The power of the purse', sub: 'mandatory and discretionary spending',
    body: `
      <p class="lede">No money may be spent unless Congress appropriates it; but most spending is not voted on each year.</p>
      <p>In fiscal year 2024 the federal government spent $${M.OUTLAYS.total} trillion (Congressional Budget Office):</p>
      <ul>
        <li><b>Mandatory spending</b>, $${M.OUTLAYS.mandatory} trillion (${pc(M.share('mandatory'))}): entitlements such as Social Security, Medicare and Medicaid, paid automatically to everyone eligible under existing law. Changing it takes a new law.</li>
        <li><b>Discretionary spending</b>, $${M.OUTLAYS.discretionary} trillion (${pc(M.share('discretionary'))}): defense, education, research and the rest, set every year in ${M.APPROP.bills} regular appropriations bills.</li>
        <li><b>Net interest</b> on the debt, $${M.OUTLAYS.interest.toFixed(2)} trillion (${pc(M.share('interest'))}).</li>
      </ul>
      <p>As entitlement costs grow, the room for discretionary spending shrinks, unless taxes rise or the deficit grows. The figure rebuilds the red discretionary stack, as Congress must each year. If appropriations lapse, unfunded agencies shut down; Congress often passes a <b>continuing resolution</b> to keep them funded at current levels.</p>
      <p>Members use the purse for their districts. <b>Pork barrel</b> spending (through <b>earmarks</b>) directs money to projects back home; <b>logrolling</b> is trading votes: I support your bill if you support mine.</p>`,
    cam: { target: [ST.budget, 2.0, 0], az: -8, el: 14, dist: 40 }, lit: 'disc', look: {}, scene: 'budget',
    fig: 'Federal outlays, 2024',
  },
  {
    kicker: '2.3', title: 'Congressional behavior', sub: 'roles, parties and the lines of districts',
    body: `
      <p class="lede">How members vote depends on whom they think they represent, on party, and on the districts that elect them.</p>
      <p>Three models of representation: a <b>delegate</b> votes as constituents want; a <b>trustee</b> uses his or her own judgment of the public good; a <b>politico</b> moves between the two, depending on the issue and how much voters care.</p>
      <p>Party now predicts most votes. Rising <b>polarization</b> leaves few members in the middle and makes compromise harder, so <b>gridlock</b> is common, especially in <b>divided government</b>, when one party holds the presidency and the other at least one chamber. Divided government sharpens partisanship: members vote against the president’s initiatives and nominees, especially a <b>lame duck</b>’s (one whose term is ending).</p>
      <p>House districts are redrawn after each census, usually by state legislatures. Drawing them for partisan advantage is <b>gerrymandering</b>. The figure (hypothetical) has 50 voters, ${pc(M.RED.filter(Boolean).length / 50)} red, and five seats:</p>
      <ul>
        <li>Compact districts give red ${M.seatsRed(0)} seats of 5.</li>
        <li><b>Cracking</b> splits red voters across every district, a minority in each: red wins ${M.seatsRed(1)}.</li>
        <li><b>Packing</b> crowds blue voters into two districts they win overwhelmingly, wasting their votes: red wins ${M.seatsRed(2)} with ${pc(M.RED.filter(Boolean).length / 50)} of the votes.</li>
      </ul>
      <p>Safe, one-party districts make members answer to primary voters, which adds to polarization.</p>`,
    cam: { target: [ST.dist, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'lines', look: {}, scene: 'dist',
    fig: 'Same votes, different seats',
  },
  {
    kicker: '2.3', title: 'Redistricting in court', sub: '<i>Baker v. Carr</i> (1962) and <i>Shaw v. Reno</i> (1993)',
    body: `
      <p class="lede">The Court has ruled that districts must hold equal numbers of people and may not be drawn mainly by race.</p>
      <p><b><i>Baker v. Carr</i> (1962).</b> Tennessee had not redrawn its legislature’s districts since 1901, though people had moved to its cities, so a rural vote counted for far more than an urban one. Earlier courts called this a <b>political question</b> for legislatures. The Court held, 6–2, that the claim was <b>justiciable</b>: courts may hear challenges to apportionment under the Fourteenth Amendment’s Equal Protection Clause.</p>
      <p>Its successors set the rule of <b>one person, one vote</b>: House districts within a state must be equal in population (<i>Wesberry v. Sanders</i>, 1964), and so must state legislative districts (<i>Reynolds v. Sims</i>, 1964). In the figure, a plinth’s height is the weight of one vote: in a ${D[3][4].size}-voter district a vote counts ${M.weight(3, 4).toFixed(1)} times as much as in an equal district of 10, and ${(D[3][0].size / D[3][4].size).toFixed(1)} times one in the ${D[3][0].size}-voter district.</p>
      <p><b><i>Shaw v. Reno</i> (1993).</b> North Carolina drew a second majority-Black congressional district, the 12th, a long thin band along an interstate. The Court held, 5–4, that a district so irregular it can be explained only by race is subject to <b>strict scrutiny</b> under the Equal Protection Clause. The last plan in the figure draws equal districts, but one snakes to collect the red group: ${D[5][0].red} of its ${D[5][0].size} voters.</p>
      <p>Partisan gerrymanders are another matter: in <i>Rucho v. Common Cause</i> (2019) the Court held, 5–4, that claims of partisan gerrymandering are political questions beyond the federal courts.</p>`,
    cam: { target: [ST.dist, 0.6, 0.4], az: 6, el: 30, dist: 34 }, lit: 'seats', look: { legal: 1 }, scene: 'dist',
    fig: 'Equal and unequal districts',
  },
  {
    kicker: '2.4', title: 'The president’s roles and powers', sub: 'formal and informal powers; the veto',
    body: `
      <p class="lede">Article II vests “the executive Power” in a president, and lists only a few powers; the rest grew in practice.</p>
      <p>Presidents pursue a policy agenda with help from the vice president, the Cabinet and the <b>Executive Office of the President</b>.</p>
      <p><b>Formal powers</b> come from the Constitution: commander in chief of the armed forces; the <b>veto</b>; pardons; making treaties (with two-thirds of the Senate); appointing ambassadors, judges and officers (with Senate consent); receiving ambassadors; reporting on the State of the Union.</p>
      <p><b>Informal powers</b> are not written down: <b>executive orders</b> managing the executive branch (implied by the vested executive power or delegated by Congress), <b>executive agreements</b> with other countries (foreign policy without a treaty), <b>signing statements</b> that say how the president reads a law, and persuasion: bargaining with Congress and appeals to the public.</p>
      <p>The figure follows a bill to the president’s desk. Under Article I, Section 7 the president has ${M.DESK.days} days, Sundays excepted, to act:</p>
      <ul>
        <li>Sign it, and it is law.</li>
        <li><b>Veto</b> it: return it to Congress with objections. Congress may override (2.5).</li>
        <li>Do nothing while Congress is in session: after ${M.DESK.days} days it becomes law without a signature.</li>
        <li>Do nothing when Congress has adjourned and so prevents its return: the bill dies. That is a <b>pocket veto</b>, and it cannot be overridden.</li>
      </ul>`,
    cam: { target: [ST.desk, 1.2, 0], az: 0, el: 20, dist: 38 }, lit: 'calendar', look: {}, scene: 'desk',
    fig: 'Four endings for a bill',
  },
  {
    kicker: '2.5', title: 'Checks on the presidency', sub: 'overrides, confirmation, impeachment',
    body: `
      <p class="lede">Congress can undo a veto, refuse a nominee or treaty, deny funds and, in the end, remove a president.</p>
      <p>To <b>override</b> a veto, each chamber must repass the bill by two-thirds of those present and voting: ${M.OVR.house} representatives and ${M.OVR.senate} senators when all vote. In the figure (hypothetical), the House clears the bar with ${V1.house}, but ${V1.senate} senators fall short, so the veto stands. Overrides are rare: fewer than one veto in twenty since 1789 has been overridden.</p>
      <ul>
        <li><b>Senate confirmation</b> of Cabinet members, ambassadors, some Executive Office posts and federal judges: a check that can bring conflict over whom the president picks. A president’s longest-lasting influence is life-tenured judges.</li>
        <li>The Senate ratifies or rejects treaties.</li>
        <li>Congress controls appropriations, and investigates the executive through oversight hearings.</li>
        <li>The <b>War Powers Resolution</b> (1973) requires the president to notify Congress within 48 hours of sending forces into hostilities, and to withdraw them within 60 days (plus 30 to withdraw) without Congress’s approval.</li>
        <li><b>Impeachment</b>: the House impeaches by majority; the Senate convicts and removes by two-thirds of those present. Through 2021 the House impeached three presidents (Andrew Johnson, Bill Clinton, Donald Trump twice); the Senate convicted none. Richard Nixon resigned in 1974 before the House voted.</li>
      </ul>
      <p>When the president’s agenda conflicts with Congress’s, presidents turn to executive orders and directives to the bureaucracy. The courts check those too: they can rule an executive action unconstitutional or beyond the law.</p>`,
    cam: { target: [ST.ch - 0.6, 1.0, -2.0], az: 0, el: 30, dist: 56 }, lit: 'stally', look: { ovr: 1 }, scene: 'ch',
    fig: 'An override falls short',
  },
  {
    kicker: '2.6', title: 'The expansion of presidential power', sub: 'Federalist No. 70 and the unilateral routes',
    body: `
      <p class="lede">Hamilton argued for a single, energetic executive; presidents since have stretched that energy.</p>
      ${q('Energy in the Executive is a leading character in the definition of good government.', 'Federalist No. 70')}
      ${q('It is essential to the protection of the community against foreign attacks; it is not less essential to the steady administration of the laws; to the protection of property against those irregular and high-handed combinations which sometimes interrupt the ordinary course of justice; to the security of liberty against the enterprises and assaults of ambition, of faction, and of anarchy.', 'Federalist No. 70')}
      ${q('The ingredients which constitute energy in the Executive are, first, unity; secondly, duration; thirdly, an adequate provision for its support; fourthly, competent powers.', 'Federalist No. 70')}
      <p>Hamilton’s case: one person acts with “decision, activity, secrecy, and despatch,” and one person can be held responsible, where a council would “conceal faults and destroy responsibility.” Anti-Federalists feared a single executive would become a king.</p>
      <p>Presidents have expanded the office through routes that need no vote of Congress. The figure compares a <b>treaty</b>, which waits at the gate for ${M.TREATY} senators, with an <b>executive agreement</b> and an <b>executive order</b>, which go straight through. Executive agreements now far outnumber treaties. Presidents also claim broad war powers and use signing statements.</p>
      <p>The limits remain: courts can strike down orders; Congress can override them by law or refuse funds; the next president can revoke them. The <b>Twenty-Second Amendment</b> (${M.AMEND22.year}) limits a president to ${M.AMEND22.terms} elected terms, and at most ${M.AMEND22.years} years in office: a sign of concern about the office’s growth. The debate goes on between a limited view (William Howard Taft: the president may use only powers the Constitution or a law grants, expressly or by fair implication) and an expansive one (Theodore Roosevelt: the president may do anything the public good requires that the law does not forbid).</p>`,
    cam: { target: [ST.routes, 0.6, 0.3], az: 0, el: 38, dist: 46 }, lit: 'direct', look: {}, scene: 'routes',
    fig: 'Through the Senate, or around it',
  },
  {
    kicker: '2.7', title: 'Presidential communication', sub: 'the bully pulpit',
    body: `
      <p class="lede">Presidents lead by persuading the public, which in turn presses Congress.</p>
      <p>Theodore Roosevelt called the office a <b>bully pulpit</b>: a platform from which the president can speak to the whole country at once. Going over Congress’s head to the public, so that voters call and write to their members, is <b>going public</b>. In the figure the president’s message spreads through the public, and the pressure flows on to Congress.</p>
      <p>The Constitution requires one message: the president “shall from time to time give to the Congress Information of the State of the Union.” The annual <b>State of the Union</b> address now sets out the president’s agenda before Congress and a national audience.</p>
      <p>Technology changed the pulpit: radio (Franklin Roosevelt’s fireside chats), then television, then the internet and social media, which let a president respond to events within minutes and reach supporters directly, without the press deciding what is reported. The State of the Union and the bully pulpit are tools of <b>agenda setting</b>: they tell the public which issues matter most.</p>`,
    cam: { target: [ST.pulpit, 1.0, 0], az: 0, el: 32, dist: 40 }, lit: 'public', look: {}, scene: 'pulpit',
    fig: 'Going public',
  },
  {
    kicker: '2.8', title: 'The judicial branch', sub: 'Federalist No. 78 and <i>Marbury v. Madison</i> (1803)',
    body: `
      <p class="lede">Federal judges serve during good behavior and decide whether laws conform to the Constitution: <b>judicial review</b>.</p>
      <p>Article III creates one Supreme Court and the lower courts Congress chooses to establish; judges “hold their Offices during good Behaviour,” in effect for life. In Federalist No. 78 Hamilton defended both:</p>
      ${q('Whoever attentively considers the different departments of power must perceive, that, in a government in which they are separated from each other, the judiciary, from the nature of its functions, will always be the least dangerous to the political rights of the Constitution; because it will be least in a capacity to annoy or injure them.', 'Federalist No. 78')}
      ${q('It may truly be said to have neither FORCE nor WILL, but merely judgment.', 'Federalist No. 78')}
      <p>The courts must therefore hold acts contrary to the Constitution void: “No legislative act, therefore, contrary to the Constitution, can be valid.” Independence, through permanent tenure, lets judges do it.</p>
      <p><b><i>Marbury v. Madison</i> (1803).</b> William Marbury’s commission as a justice of the peace was never delivered, and he asked the Supreme Court to order it. Chief Justice John Marshall held that Marbury had a right to it, but that Section 13 of the Judiciary Act of 1789, which let him sue in the Supreme Court first, unconstitutionally enlarged the Court’s original jurisdiction. The Court struck it down: the first use of judicial review against an act of Congress.</p>
      ${q('It is emphatically the province and duty of the judicial department to say what the law is.', '<i>Marbury v. Madison</i>')}`,
    cam: { target: [ST.review, 1.1, 0], az: 24, el: 16, dist: 36 }, lit: 'gauge', look: {}, scene: 'review',
    fig: 'Judicial review',
  },
  {
    kicker: '2.9', title: 'The role of the judicial branch', sub: 'the courts and the role of precedent',
    body: `
      <p class="lede">Courts decide cases by following precedent; new justices can change which precedents stand.</p>
      <p>The federal courts form a pyramid (uscourts.gov): ${M.COURTS.district} <b>district courts</b> try cases (original jurisdiction); ${M.COURTS.appeals} <b>courts of appeals</b>, ${M.COURTS.regional} regional circuits and the Federal Circuit, hear appeals; the <b>Supreme Court</b> has original jurisdiction in a few cases (such as disputes between states) and appellate jurisdiction over the rest.</p>
      <p>Most cases reach the Court by a petition for a <b>writ of certiorari</b>. The justices receive thousands of petitions a year and grant few, recently about 60 cases a term; by the <b>rule of four</b>, four justices’ votes grant review.</p>
      <p>Under <b>stare decisis</b> (“let the decision stand”) courts follow <b>precedent</b>, earlier rulings in cases with similar facts, which makes the law predictable and grounds rulings in law rather than preference. As presidents’ appointments change the Court’s ideological makeup, it sets new precedents or rejects old ones: <i>Brown v. Board of Education</i> (1954) rejected <i>Plessy v. Ferguson</i>; <i>Dobbs v. Jackson</i> (2022) overruled <i>Roe v. Wade</i>; <i>Loper Bright</i> (2024) overruled <i>Chevron</i> (2.13).</p>
`,
    cam: { target: [ST.courts, 1.0, 0.2], az: -4, el: 26, dist: 38 }, lit: 'district', look: {}, scene: 'courts',
    fig: 'The federal courts',
  },
  {
    kicker: '2.10', title: 'The Court in action', sub: 'life tenure, opinions and controversy',
    body: `
      <p class="lede">Life tenure lets the Court rule against the political mood of the day, and that independence feeds debate about its power.</p>
      <p>The figure follows one case up the pyramid. At the top, ${M.COURTS.cert} justices vote to hear it, then all ${M.COURTS.justices} decide (a hypothetical ${M.DECISION.majority}–${M.DECISION.dissent}).</p>
      <ul>
        <li>The <b>majority opinion</b> states the holding and its reasoning: it binds as precedent.</li>
        <li>A <b>concurring opinion</b> agrees with the result for other or further reasons.</li>
        <li>A <b>dissenting opinion</b> disagrees; it may persuade a later Court.</li>
      </ul>
      <p>Justices never face voters, so the Court can deliver controversial or unpopular decisions: ending school segregation in <i>Brown v. Board of Education</i> (1954), or overruling <i>Roe v. Wade</i> in <i>Dobbs</i> (2022). Supporters see independence protecting rights from majorities; critics see unelected judges overriding elected branches. Either way the debate is about the Court’s power.</p>
      <p>Because justices serve for life, the Court’s balance changes only as seats open. Each appointment can shift its rulings for decades, which is why nominations draw fierce fights.</p>`,
    cam: { target: [ST.courts, 1.2, -1.0], az: 0, el: 28, dist: 30 }, lit: 'justices', look: {}, scene: 'courts',
    fig: 'Four to hear it, a majority to decide',
  },
  {
    kicker: '2.11', title: 'Checks on the judicial branch', sub: 'appointments, laws, amendments, enforcement',
    body: `
      <p class="lede">Judicial review invites debate about how far the courts should go, and the other branches can limit them.</p>
      <p><b>Judicial activism</b> holds that judicial review lets courts overturn precedent and strike down legislative or executive acts. <b>Judicial restraint</b> holds that review should stay within existing constitutional and case precedent, deferring to the elected branches. Either label can fit rulings of any ideology.</p>
      <p>The other branches shape the courts through who sits on them, what they may hear, and whether rulings are carried out:</p>
      <ul>
        <li><b>Appointment and confirmation.</b> The president nominates; the Senate confirms by majority. Since 2017 that includes ending debate on Supreme Court nominees.</li>
        <li><b>Legislation.</b> When the Court interprets a statute, Congress can change the statute. After <i>Ledbetter v. Goodyear</i> (2007) limited pay-discrimination claims, Congress passed the Lilly Ledbetter Fair Pay Act (2009).</li>
        <li><b>Constitutional amendments</b> can reverse a constitutional ruling (the Sixteenth Amendment allowed the income tax the Court had struck down in 1895).</li>
        <li><b>Jurisdiction and structure.</b> Congress can pass laws removing the Court’s appellate jurisdiction over kinds of cases; it sets the number of justices (nine since 1869; Franklin Roosevelt’s 1937 plan to add more failed) and creates the lower courts.</li>
        <li><b>Impeachment</b> of judges by the House and removal by the Senate: rare.</li>
        <li><b>Enforcement.</b> The courts depend on the executive to carry out their rulings; Federalist No. 78 says the judiciary “must ultimately depend upon the aid of the executive arm even for the efficacy of its judgments.” The president or states may delay carrying out a decision.</li>
      </ul>
      <p>The lit arrows are the checks on the courts. The others in the figure run among Congress, the president, the courts and the bureaucracy.</p>`,
    cam: { target: [ST.checks, 0.6, -0.8], az: 0, el: 46, dist: 48 }, lit: 'oncourt', look: { chk: 3 }, scene: 'checks',
    fig: 'Checks on the courts',
  },
  {
    kicker: '2.12', title: 'The bureaucracy', sub: 'agencies, the civil service and iron triangles',
    body: `
      <p class="lede">The federal bureaucracy carries out the laws: it writes and enforces regulations, issues fines and testifies before Congress.</p>
      <p>It is made of ${M.DEPTS} cabinet <b>departments</b> (State, Defense, Treasury and the rest), <b>independent regulatory agencies</b> (such as the Securities and Exchange Commission), <b>government corporations</b> (such as the Postal Service) and other agencies.</p>
      <p>Most employees are hired by merit, not by party. The <b>Pendleton Act</b> (1883), passed after a disappointed office-seeker assassinated President Garfield, began replacing the <b>spoils system</b> (jobs as rewards for party loyalty) with a <b>civil service</b> chosen by examination. The <b>merit system</b> hires and promotes for professionalism, specialization and neutrality, not political <b>patronage</b>.</p>
      <p>Policy is often made in an <b>iron triangle</b>: a congressional committee, an agency and an interest group that serve one another. The committee gives the agency funding and authority; the agency writes rules the interest group likes; the group gives members campaign support. Each red flow in the figure has a blue flow back. For farm policy, the triangle is the agriculture committees, the Department of Agriculture and farm groups.</p>
      <p>An <b>issue network</b> (the gray ring) is looser: a temporary coalition of experts, advocates, journalists and officials that forms to promote a common issue.</p>`,
    cam: { target: [ST.tri, 0.4, 0.4], az: 0, el: 40, dist: 40 }, lit: 'flows', look: {}, scene: 'tri',
    fig: 'An iron triangle',
  },
  {
    kicker: '2.13', title: 'Discretionary and rulemaking authority', sub: 'from a statute’s words to a rule; <i>Loper Bright</i> (2024)',
    body: `
      <p class="lede">Congress writes broad laws and leaves the details to agencies: <b>discretionary authority</b>.</p>
      <p>A statute may tell an agency to set “safe” limits or “reasonable” rates. The agency turns that into <b>regulations</b> with the force of law. Under the Administrative Procedure Act (1946), most rules follow <b>notice and comment</b>, as in the figure:</p>
      <ol>
        <li>Congress passes a statute delegating authority.</li>
        <li>The agency drafts a rule.</li>
        <li>It publishes the proposed rule in the <b>Federal Register</b>.</li>
        <li>Anyone may comment: businesses, interest groups, citizens.</li>
        <li>The agency issues a final rule, answering significant comments.</li>
        <li>Those affected may challenge it in court.</li>
      </ol>
      <p>Agencies that use delegated discretion this way include the Departments of Homeland Security, Transportation, Veterans Affairs and Education, the Environmental Protection Agency (air-quality standards under the Clean Air Act), the Federal Election Commission and the Securities and Exchange Commission.</p>
      <p>For forty years courts deferred to an agency’s reasonable reading of an ambiguous statute (<i>Chevron v. NRDC</i>, 1984). In <i>Loper Bright Enterprises v. Raimondo</i> (2024) the Court overruled <i>Chevron</i>: judges must use their own independent judgment to decide whether an agency acted within its statutory authority, though they may weigh the agency’s view. Agencies’ rules now face closer review in court.</p>`,
    cam: { target: [ST.rules, 0.6, 0.2], az: 0, el: 28, dist: 48 }, lit: 'court2', look: {}, scene: 'rules',
    fig: 'Notice and comment',
  },
  {
    kicker: '2.14', title: 'Holding the bureaucracy accountable', sub: 'oversight, the purse and the president',
    body: `
      <p class="lede">Unelected officials answer to Congress, the president and the courts.</p>
      <p><b>Congress</b>:</p>
      <ul>
        <li><b>Oversight</b>, to make sure laws are carried out as intended: review, monitoring and supervision of agencies, and investigations and committee hearings where officials testify. Oversight also checks the president’s use of executive power.</li>
        <li><b>The power of the purse</b>: appropriations can grow, cut or forbid an agency’s spending.</li>
        <li>New legislation can rewrite an agency’s authority; the Senate confirms its top officials; the Congressional Review Act (1996) lets Congress overturn a new rule by joint resolution.</li>
      </ul>
      <p><b>The president</b> appoints agency heads, can remove many of them, directs agencies by executive order, and proposes their budgets through the Office of Management and Budget; a president’s ideology and influence shape how agencies pursue the administration’s goals.</p>
      <p><b>Compliance monitoring</b> checks that funds are used properly and regulations followed; it can also slow the carrying out of a policy.</p>
      <p><b>The courts</b> hear challenges to rules and enforcement actions, and since <i>Loper Bright</i> decide statutes’ meaning for themselves.</p>
      <p>The checks can pull against each other. A president may push an agency to act while a committee resists, and the agency, answering to both, may favor whichever controls its budget.</p>`,
    cam: { target: [ST.checks, 0.6, 0.6], az: 0, el: 48, dist: 48 }, lit: 'onbureau', look: { chk: 4 }, scene: 'checks',
    fig: 'Accountability',
  },
  {
    kicker: '2.15', title: 'Policy and the branches of government', sub: 'how the four make policy together',
    body: `
      <p class="lede">No branch makes policy alone: each step can be blocked, reshaped or delayed by another.</p>
      <p>A policy idea must pass both chambers (2.1–2.3), survive the president’s veto (2.4–2.5), be carried out by agencies with discretion of their own (2.12–2.14), and withstand review in court (2.8–2.11). The figure shows every check at once; the lit arrows are the checks on Congress.</p>
      <p>Sharing powers among the branches gives interest groups, states and citizens <b>multiple access points</b> to influence policy (lobbying Congress, petitioning an agency, suing in court) and constrains what any one of them can do. Holding the bureaucracy accountable is hard for the same reason: Congress, the president and the courts each pull it toward their own goals.</p>
      <p>The structure produces predictable effects:</p>
      <ul>
        <li><b>Divided government</b> makes gridlock more likely: fewer major laws, longer fights over nominations and budgets. It can also force compromise.</li>
        <li>When Congress cannot act, presidents turn to executive orders and agencies to rules, which the next president or a court can undo.</li>
        <li>Different terms give different horizons: the House faces voters every 2 years, the president every 4 (at most twice), a senator every 6, and judges never.</li>
        <li>Courts settle conflicts between the branches, but only in cases brought to them.</li>
      </ul>
      <p>On the exam, explain an interaction as a cause and its effect: name the power, the branch that holds it, and how it limits the other.</p>`,
    cam: { target: [ST.checks, 0.6, 0], az: 0, el: 52, dist: 52 }, lit: 'oncong', look: { chk: 2 }, scene: 'checks',
    fig: 'Every check at once',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const u = (s, k) => M.uOf(s, k);
const roll = (s, k, m) => { const t = M.tally(k, m, u(s, 'ch')); return [['yeas', `${t.yea}`], ['nays', `${t.nay}`]]; };
const plan = s => { const a = M.distAt(u(s, 'dist'), 0), b = M.distAt(u(s, 'dist'), 1); return [a, b]; };
const desk = s => M.deskAt(u(s, 'desk'));
export const PLATES = {
  house: { text: `The House: ${H.seats} members, seats apportioned among the states by population after each census. Two-year terms; every member faces the voters every other November. Seats rise red for yea, gray for nay, as the roll is called.`, facts: s => [['members', `${H.seats}`], ['majority (all voting)', `${M.majority(H.seats)}`], ['average district', `${n(H.perSeat)} people`], ...roll(s, 0, 0)] },
  senate: { text: `The Senate: two senators per state, six-year terms, a third elected every two years. Unlimited debate: ending it takes cloture, three-fifths of the senators.`, facts: s => [['senators', `${S.seats}`], ['majority', `${M.majority(S.seats)}`], ['cloture', `${S.cloture}`], ...roll(s, 1, 0)] },
  htally: { text: 'The House’s yeas (red) and nays (gray) against the line the vote must reach: a majority for a bill, two-thirds to override a veto.', facts: () => [['majority', `${M.majority(H.seats)}`], ['two-thirds', `${M.OVR.house}`], ['hypothetical votes', `${V0.house} on the bill, ${V1.house} to override`]] },
  stally: { text: 'The Senate’s yeas and nays. On the bill, a majority is not enough: without 60 votes for cloture, a filibuster stops it. To override a veto, 67.', facts: () => [['majority', `${M.majority(S.seats)}`], ['cloture', `${S.cloture}`], ['two-thirds', `${M.OVR.senate}`], ['hypothetical votes', `${V0.senate} on the bill, ${V1.senate} to override`]] },
  introduced: { text: 'Every bill introduced in the 118th Congress (2023–24), a block per hundred. Any member may introduce a bill; most are never acted on.', facts: () => [['bills', n(B[0].n)], ['blocks', `${M.BLOCKS[0]}`]] },
  reported: { text: 'Bills reported by a committee: sent to the floor after hearings and markup. Committees are where most bills die.', facts: () => [['reported', n(B[1].n)], ['of those introduced', pc(B[1].n / B[0].n, 1)]] },
  passed: { text: 'Bills passed by the chamber where they began. Each must then pass the other chamber in the same words.', facts: () => [['passed', n(B[2].n)], ['of those introduced', pc(B[2].n / B[0].n, 1)]] },
  law: { text: 'Public laws enacted by the 118th Congress: signed by the president, or passed over a veto.', facts: () => [['public laws', n(B[3].n)], ['of bills introduced', pc(M.lawShare, 1)]] },
  path: { text: 'Introduction, committee, the floor of each chamber, a conference if the versions differ, then the president.', facts: () => B.map(b => [b.name, n(b.n)]) },
  mand: { text: 'Mandatory spending: paid to everyone eligible under existing law, without an annual vote. The largest parts are Social Security, Medicare and Medicaid.', facts: () => [['fiscal 2024', `$${M.OUTLAYS.mandatory} trillion`], ['share', pc(M.share('mandatory'))]] },
  disc: { text: `Discretionary spending: set each year in ${M.APPROP.bills} regular appropriations bills. Rebuilt in the figure as Congress must rebuild it every year.`, facts: () => [['fiscal 2024', `$${M.OUTLAYS.discretionary} trillion`], ['share', pc(M.share('discretionary'))]] },
  interest: { text: 'Net interest on the federal debt: owed whatever Congress decides.', facts: () => [['fiscal 2024', `$${M.OUTLAYS.interest.toFixed(3)} trillion`], ['share', pc(M.share('interest'))]] },
  voters: { text: 'Fifty voters (hypothetical). On the gerrymandering page red and blue are two parties; on the court page red is a minority group.', facts: () => [['red party', `${M.RED.filter(Boolean).length} of 50`], ['minority group', `${M.MINOR.filter(Boolean).length} of 50`]] },
  seats: { text: 'Each district’s floor: tinted by the party that wins it; on the court page, raised by how much one vote there weighs.', facts: s => { const [a, b] = plan(s); return [['partisan plan', `${M.PLANS[a.v < 0.5 ? a.p : a.q].name}`], ['red seats', `${M.seatsRed(a.v < 0.5 ? a.p : a.q)} of 5`], ['court plan', `${M.PLANS[b.v < 0.5 ? b.p : b.q].name}`]]; } },
  lines: { text: 'The district lines, redrawn by the state after each census. The same voters elect different members when the lines move.', facts: () => M.PLANS.slice(0, 3).map((p, k) => [p.name, `red ${M.seatsRed(k)}, blue ${5 - M.seatsRed(k)}`]) },
  congress: { text: 'Congress presents the bill, passed by both chambers in identical form. When it adjourns, a bill it cannot receive back dies unsigned.', facts: s => [['now', desk(s).k === 3 ? 'adjourned' : 'in session']] },
  desk: { text: 'The president: sign, veto, or let the days run.', facts: s => [['ending', M.CASES[desk(s).k].name]] },
  calendar: { text: `Ten days, Sundays excepted. If the president does nothing, the bill becomes law, unless Congress has adjourned: then it is a pocket veto.`, facts: s => [['ending', M.CASES[desk(s).k].name]] },
  lawpile: { text: 'Enacted: numbered as a public law and added to the statutes.', facts: () => [['118th Congress', `${n(B[3].n)} public laws`]] },
  dbill: { text: 'The enrolled bill: the same words passed by both chambers.', facts: s => [['ending', M.CASES[desk(s).k].name]] },
  returns: { text: 'A signed bill (or one left ten days in session) goes to the statute book; a vetoed bill goes back to the chamber where it began.', facts: () => [['override', `two-thirds of each chamber`]] },
  pres: { text: 'The president: commander in chief, chief diplomat, chief executive. Article II lists the powers briefly; practice has filled them out.', facts: () => [['term', '4 years'], ['limit', `${M.AMEND22.terms} elected terms (22nd Amendment, ${M.AMEND22.year})`]] },
  treaty: { text: `A treaty takes effect only when two-thirds of the senators present consent: ${M.TREATY} of 100 when all vote.`, facts: s => { const w = consent(u(s, 'routes')); return [['senators needed', `${M.TREATY}`], ['consenting now', `${w}`]]; } },
  direct: { text: 'Executive agreements (with other countries) and executive orders (to the executive branch) need no vote of Congress. Courts, Congress and the next president can still undo them.', facts: () => [['vote of Congress', 'none']] },
  ends: { text: 'In force: binding until revoked, overridden or struck down.', facts: () => [] },
  podium: { text: 'The bully pulpit: the president speaks to the country directly, in speeches, addresses and posts.', facts: () => [['required', 'State of the Union information (Art. II, §3)']] },
  waves: { text: 'The message spreading through the public.', facts: s => [['reached', `${Math.round(100 * M.smooth(M.PUBLIC.ring[0], M.PUBLIC.ring[1], u(s, 'pulpit')))}% of the way`]] },
  public: { text: 'The public hears the president and presses its members of Congress: going public.', facts: () => [] },
  congress2: { text: 'Congress feels the pressure from constituents: calls, letters, polls, votes.', facts: () => [] },
  gauge: { text: 'The Constitution, against which the courts measure every law. Federalist No. 78: “No legislative act, therefore, contrary to the Constitution, can be valid.”', facts: () => [['established', 'Marbury v. Madison, 1803']] },
  belt: { text: 'Acts of Congress (and, under the Supremacy Clause, state laws) passing review.', facts: () => [] },
  laws: { text: 'Acts under review. The red one, Section 13 of the Judiciary Act of 1789, tried to enlarge the Supreme Court’s original jurisdiction beyond Article III: void.', facts: s => { const r = M.reviewAt(u(s, 'review')); return [['now', M.LAWS[r.k].name], ['result', M.LAWS[r.k].fits ? 'constitutional' : 'void']]; } },
  district: { text: `${M.COURTS.district} district courts: the trial courts, with original jurisdiction over most federal cases. One judge, often a jury.`, facts: () => [['district courts', `${M.COURTS.district}`]] },
  appeals: { text: `${M.COURTS.appeals} courts of appeals: ${M.COURTS.regional} regional circuits and the Federal Circuit. Panels of judges review the trial record; no juries, no new evidence.`, facts: () => [['courts of appeals', `${M.COURTS.appeals}`]] },
  justices: { text: 'The Supreme Court: nine justices. Four votes grant certiorari; a majority decides.', facts: s => [['justices', `${M.COURTS.justices}`], ['to grant review', `${M.COURTS.cert}`], ['decision shown', `${M.DECISION.majority}–${M.DECISION.dissent} (hypothetical)`], ['moment', u(s, 'courts') < M.CASE.vote[0] ? 'certiorari' : 'decision']] },
  case: { text: 'A case: tried in a district court, appealed to its circuit, then a petition for certiorari to the Supreme Court.', facts: () => [] },
  committee: { text: 'A congressional committee (or subcommittee) with jurisdiction over the policy: it authorizes and funds the agency.', facts: () => [['example', 'the agriculture committees']] },
  agency: { text: 'The agency that carries out the policy and writes its rules.', facts: () => [['example', 'Department of Agriculture']] },
  group: { text: 'The interest group whose members the policy affects.', facts: () => [['example', 'farm groups']] },
  flows: { text: 'Funding and authority, information, favorable rules, expertise, campaign support, friendly laws: each side gets what it needs from the others, and outsiders are shut out.', facts: () => [] },
  network: { text: 'An issue network: a wider, looser web of people interested in a policy, often in disagreement.', facts: () => [] },
  statute: { text: 'The statute: Congress delegates authority in broad terms.', facts: () => [] },
  draft: { text: 'The agency drafts a rule to carry the statute out.', facts: () => [] },
  register: { text: 'The proposed rule is published in the Federal Register for anyone to read.', facts: () => [] },
  comments: { text: 'Public comment: anyone may comment, and the agency must consider the significant comments.', facts: s => [['comments drawn', `${Math.floor(M.smooth(M.RULE[3][0], M.RULE[3][1], u(s, 'rules')) * M.COMMENTS)}`]] },
  final: { text: 'The final rule, with the agency’s answers to the comments: binding law.', facts: () => [] },
  court2: { text: 'Court review. Since Loper Bright (2024), judges decide for themselves whether the rule is within the authority the statute gave; they no longer defer to an agency’s reasonable reading of an ambiguous statute (Chevron, 1984, overruled).', facts: () => [['Chevron', 'overruled, June 28, 2024']] },
  doc: { text: 'The rule, from broad statutory words to binding detail.', facts: () => [] },
  congress3: { text: 'Congress: makes the laws, controls the purse, oversees the executive.', facts: () => [] },
  president3: { text: 'The president: executes the laws, commands the military, nominates officers and judges.', facts: () => [] },
  courts3: { text: 'The courts: decide cases, and with them what the laws and the Constitution mean.', facts: () => [] },
  bureau: { text: `The bureaucracy: ${M.DEPTS} executive departments and many agencies, carrying out the laws.`, facts: () => [] },
  onpres: { text: 'Checks on the president: Congress overrides vetoes, impeaches, confirms appointees, consents to treaties and controls funds; courts rule actions unlawful.', facts: () => [['override', `${M.OVR.house} House, ${M.OVR.senate} Senate`]] },
  oncong: { text: 'Checks on Congress: the president’s veto and agenda; the courts’ judicial review.', facts: () => [] },
  oncourt: { text: 'Checks on the courts: the president nominates; the Senate confirms; Congress sets jurisdiction, can impeach judges and propose amendments.', facts: () => [] },
  onbureau: { text: 'Accountability of the bureaucracy: congressional oversight and funding; the president’s appointments, removals and orders; the courts’ review of rules.', facts: () => [] },
};
// how many senators have consented so far in the treaty route (mirrors world.js)
function consent(u) { return Math.round(M.TREATY * M.smooth(0.2, 0.6, u)) * (u < 0.92 ? 1 : 0); }
