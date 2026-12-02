// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = (v, n = 1) => `${v.toFixed(n)}%`;
const $ = v => `$${v.toLocaleString('en-US')}`;
const S = M.SMD, SH = M.SMD_SHARE.map(v => pc(100 * v, 0));
const seats = s => s.map((v, j) => `${S.parties[j]} ${v}`).join(', ');
const smdTable = `<table class="data"><tr><th></th>${S.votes.map((_, i) => `<th>district ${i + 1}</th>`).join('')}<th>all</th></tr>
  ${S.parties.map((p, j) => `<tr><th>party ${p}</th>${S.votes.map(d => `<td>${d[j]}%</td>`).join('')}<td>${SH[j]}</td></tr>`).join('')}
  <tr><th>winner</th>${M.SMD_WIN.map(w => `<td>${S.parties[w]}</td>`).join('')}<td></td></tr></table>`;
const ageTable = `<table class="data"><tr><th>age</th>${M.AGE.map(([g]) => `<th>${g}</th>`).join('')}</tr><tr><th>voted</th>${M.AGE.map(([, v]) => `<td>${v.toFixed(1)}%</td>`).join('')}</tr></table>`;
const big = M.UNITS.filter(u => u.n >= 28).map(u => `${u.s} ${u.n}`).join(', ');

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Political participation', sub: 'how citizens reach their government',
    body: `
      <p class="lede">Citizens shape what government does by voting, joining parties and groups, giving money, and following and making the news.</p>
      <p>The figure is the 2024 presidential election as the Constitution counts it. Each slab is one state’s electors, as many as it has members of Congress; the largest fall first (${big}). There are ${M.EV_TOTAL} in all, and a candidate needs a majority, <b>${M.EV_WIN}</b>. Donald Trump’s stack (red) passed the line and ended at ${M.EV_R}; Kamala Harris’s (blue) at ${M.EV_D}.</p>
      <p>Elections are one of four <b>linkage institutions</b>, the channels that connect people to the policymakers: elections, political parties, interest groups and the media.</p>
      <p>The chapter follows them in the order of the course: who may vote and why people vote as they do; who turns out; parties, how they change, and why third parties struggle; interest groups; how presidents and members of Congress are elected; campaigns and the money that pays for them; and the media, old and new.</p>`,
    cam: { target: [ST.ec, 3.2, 0], az: -14, el: 12, dist: 31 }, lit: 'stackR', look: {}, scene: 'ec',
    fig: '538 electors, 270 to win',
  },
  {
    kicker: '5.1', title: 'Voting rights', sub: 'amendments and laws that widened the electorate',
    body: `
      <p class="lede">The original Constitution left the qualifications for voting to the states. Amendments and federal laws since have forbidden one barrier after another.</p>
      <p>In 1789 most states limited the vote to white men who owned property or paid taxes. The figure climbs the steps that widened that electorate:</p>
      <ul>
        <li><b>14th Amendment</b> (1868): citizenship for “all persons born or naturalized in the United States”, including the formerly enslaved, and the “equal protection of the laws”. It names no voters, but later rulings used it against barriers to voting.</li>
        <li><b>15th Amendment</b> (1870): “The right of citizens of the United States to vote shall not be denied or abridged by the United States or by any State on account of race, color, or previous condition of servitude.” Southern states evaded it for nearly a century with poll taxes, literacy tests, white primaries and violence.</li>
        <li><b>17th Amendment</b> (1913): senators are “elected by the people thereof”, not chosen by state legislatures. It added no voters, but it gave voters a new office to choose.</li>
        <li><b>19th Amendment</b> (1920): the same words as the 15th, “on account of sex”: women’s suffrage nationwide.</li>
        <li><b>24th Amendment</b> (1964): no poll tax “or other tax” in federal elections. <i>Harper v. Virginia Board of Elections</i> (1966) struck poll taxes in state elections too.</li>
        <li><b>Voting Rights Act of 1965</b>: suspended literacy tests in the places it covered and sent federal examiners to register voters; its Section 5 made covered states, mostly in the South, get federal <b>preclearance</b> before changing voting rules.</li>
        <li><b>26th Amendment</b> (1971): citizens “eighteen years of age or older” may not be denied the vote “on account of age”.</li>
      </ul>
      <p>The Court has since narrowed the Voting Rights Act. <i>Shelby County v. Holder</i> (2013) struck down the formula that decided which places needed preclearance, so preclearance no longer operates. <i>Louisiana v. Callais</i> (2026) read Section 2, the ban on discriminatory voting rules nationwide, to be violated by a districting map only when the evidence supports a strong inference that the state intentionally drew its districts to give minority voters less opportunity. States still set most rules: registration deadlines, voter ID, early and mail voting.</p>`,
    cam: { target: [ST.steps, 1.8, 0], az: -10, el: 12, dist: 34 }, lit: 'newvoters', look: {}, scene: 'steps',
    fig: 'The electorate, step by step',
  },
  {
    kicker: '5.1', title: 'Models of voting behavior', sub: 'why people vote as they do',
    body: `
      <p class="lede">Political scientists explain a vote with a few simple models. The exam asks you to name the model a scenario describes.</p>
      <ul>
        <li><b>Rational-choice voting</b>: the voter weighs what each candidate would do for their own interests and votes for the best deal. A retiree votes for the candidate promising to protect Social Security benefits.</li>
        <li><b>Retrospective voting</b>: the voter looks back and judges the incumbent or the incumbent’s party on its record. Times are hard, so they vote the party in power out.</li>
        <li><b>Prospective voting</b>: the voter looks forward and judges what each candidate is likely to do, from their promises and plans.</li>
        <li><b>Straight-ticket voting</b> (party-line voting): the voter supports one party’s candidates for every office on the ballot. Party identification is the strongest single predictor of how Americans vote.</li>
      </ul>
      <p>The figure sends one ballot through each reason in turn: the vote counts the same whatever carried it.</p>
      <p>Other things weigh on the choice too: a voter’s ideology, the candidate’s characteristics (experience, character, appearance), the issues of the day, and demographics such as religion, race and region, which shape party identification in the first place.</p>`,
    cam: { target: [ST.models, 0, 0], az: -6, el: 6, dist: 38 }, lit: 'reasons', look: {}, scene: 'models',
    fig: 'One ballot, four reasons',
  },
  {
    kicker: '5.2', title: 'Voter turnout', sub: 'who votes, and when',
    body: `
      <p class="lede"><b>Turnout</b> is the share of those eligible who actually vote. In the United States it rises in presidential years and falls in midterms.</p>
      <p>The figure plots every federal general election from 1980 to 2024, as a share of the <b>voting-eligible population</b> (citizens 18 or older, less those barred by a felony conviction). From 1980 to 2024 presidential years averaged ${pc(M.VEP_PRES)} and midterms (red) ${pc(M.VEP_MID)}. Turnout was ${pc(M.VEP_2020)} in 2020, ${pc(M.VEP_2022)} in the 2022 midterm and ${pc(M.VEP_2024)} in 2024. (Source: University of Florida Election Lab.)</p>
      <p>Why turnout varies:</p>
      <ul>
        <li><b>Structural barriers and aids.</b> Most states require voters to register in advance, in person, online or automatically (North Dakota has no registration at all); elections fall on a working Tuesday; polling hours, voter ID, funding for polling places and workers, early voting, absentee and mail ballots, and same-day registration raise or lower the cost of voting.</li>
        <li><b>Type of election.</b> Midterms and local elections draw less attention, money and coverage than a presidential race.</li>
        <li><b>Political efficacy.</b> People who believe their vote matters vote more.</li>
        <li><b>Compulsory voting.</b> Some democracies require it: Australia has required voting in federal elections since 1924 and fines those who do not vote, and its 2025 turnout was about 91 percent.</li>
      </ul>`,
    cam: { target: [ST.turnout - 1.0, -0.2, 0], az: -6, el: 4, dist: 36 }, lit: 'turnbars', look: {}, scene: 'turnout',
    fig: 'Presidential years and midterms',
  },
  {
    kicker: '5.2', title: 'Who turns out', sub: 'age, education, income',
    body: `
      <p class="lede">Demographics predict turnout: older, more educated and wealthier citizens vote at higher rates.</p>
      <p>In the Census Bureau’s survey after the 2024 election, ${pc(M.CPS_REG)} of citizens 18 and over said they were registered and ${pc(M.CPS_ALL)} that they voted. By age:</p>
      ${ageTable}
      <p>The youngest citizens voted at ${pc(M.AGE[0][1])}; those 65 to 74 at ${pc(M.AGE[5][1])}. Age, education and income all rise with turnout because each brings more knowledge of politics, more stake in its outcomes, a settled address and more of the habits that make voting easy.</p>
      <p>Two cautions when reading turnout data. The survey is self-reported, and people overstate their voting, so it runs higher than counts of ballots cast. And a rate depends on its denominator: the voting-age population includes non-citizens; the voting-eligible population does not.</p>
      <p>Other factors: <b>party mobilization</b> and campaign contact; competitive races; and group identity, such as a candidate who shares the voter’s race, religion or region.</p>`,
    cam: { target: [ST.turnout + 11.2, -0.4, 0], az: 6, el: 4, dist: 28 }, lit: 'agebars', look: {}, scene: 'turnout',
    fig: 'Turnout by age, 2024',
  },
  {
    kicker: '5.3', title: 'Political parties', sub: 'a linkage institution',
    body: `
      <p class="lede"><b>Linkage institutions</b> are the channels through which people communicate their preferences to policymakers: elections, parties, interest groups and the media.</p>
      <p>In the figure, people’s demands and votes rise to the government through each pillar (red), and information about what government does comes back down (blue). A <b>political party</b> is a group that seeks to win elections and control government under one label. Parties link people to government by:</p>
      <ul>
        <li><b>mobilizing and educating voters</b>, registering supporters and getting them to the polls;</li>
        <li><b>writing a platform</b>, the party’s statement of its positions;</li>
        <li><b>recruiting and nominating candidates</b> and running campaigns for them;</li>
        <li><b>organizing government</b>: majority parties choose the leaders and committee chairs of Congress, and party members coordinate policy across branches;</li>
        <li><b>raising money</b> and supplying data and expertise.</li>
      </ul>
      <p>A party works at three levels: the <b>party in the electorate</b> (voters who identify with it), the <b>party organization</b> (national and state committees, staff, conventions) and the <b>party in government</b> (its officeholders).</p>`,
    cam: { target: [ST.link, 0.2, 0], az: -8, el: 8, dist: 37 }, lit: 'parties', look: {}, scene: 'link',
    fig: 'Four channels to government',
  },
  {
    kicker: '5.4', title: 'How parties change and adapt', sub: 'critical elections, realignment, dealignment',
    body: `
      <p class="lede">Parties survive by changing: their coalitions shift, their rules change, and they adopt new ways to reach voters.</p>
      <p>A <b>critical election</b> reshapes the parties’ coalitions for a generation, a <b>realignment</b>. Political scientists commonly date the party systems from 1800, 1828, 1860, 1896 and 1932. In the figure, at each critical election a few voters (red) cross to the other party. In 1932 the New Deal coalition of urban workers, union members, Catholics, Jews, Southern whites and, increasingly, Black voters made the Democrats the majority party for decades.</p>
      <p>Since about 1968 the pattern is <b>dealignment</b>: weaker attachments to either party. More voters call themselves independents (blue) and some split their tickets. In Gallup’s polling, ${M.GALLUP.ind}% of Americans called themselves independents in ${M.GALLUP.yr}, against ${M.GALLUP.dem}% Democrats and ${M.GALLUP.rep}% Republicans. Whether the decades since are a sixth party system is disputed.</p>
      <p>Coalitions also shift gradually. After the Civil Rights Act of 1964 the white South moved from the Democrats toward the Republicans over decades.</p>
      <p>Parties adapt their rules and tools: after 1968 the Democrats’ McGovern–Fraser reforms moved the choice of nominees from party leaders to primary voters; both parties now use voter data, micro-targeting and social media. Candidate-centered campaigns, funded by their own donors and outside groups, have weakened party control, and campaign finance law shapes parties too. Parties also adapt their policies and messages to win over demographic coalitions.</p>`,
    cam: { target: [ST.realign, 0.2, 0], az: -8, el: 16, dist: 32 }, lit: 'switchers', look: {}, scene: 'realign',
    fig: 'Voters re-sorting between the parties',
  },
  {
    kicker: '5.5', title: 'Third-party politics', sub: 'why two parties dominate',
    body: `
      <p class="lede">American elections use <b>single-member districts</b> won by a <b>plurality</b>: one seat per district, to whoever has the most votes. That rule favors two parties.</p>
      <p>The figure is a hypothetical state of five districts. Third party C wins about a fifth of the vote everywhere:</p>
      ${smdTable}
      <p>By district, C wins nothing: the seats go ${seats(M.SMD_SEATS)}. Shared out in <b>proportional representation</b>, as many democracies do, the same votes give ${seats(M.PR_SEATS)}. Because a vote for a third party rarely elects anyone, voters drift to the two major parties and ambitious politicians run as one of them: the tendency called <b>Duverger’s law</b>.</p>
      <p>Other barriers: state <b>ballot-access</b> rules (petition signatures), debate rules (the Commission on Presidential Debates set a 15 percent polling threshold in 2000), and winner-take-all electors. In 1992 Ross Perot won 19,741,065 popular votes and no electoral votes.</p>
      <p>Third parties still matter. They raise issues the major parties then adopt, and they can tip a close race as a <b>spoiler</b> by drawing votes from one major candidate. But that adoption is itself a barrier: once a major party takes up a third party’s issue, its voters have less reason to stay.</p>`,
    cam: { target: [ST.smd, 0, 0], az: -8, el: 10, dist: 36 }, lit: 'smdseats', look: {}, scene: 'smd',
    fig: 'A fifth of the votes, no seats',
  },
  {
    kicker: '5.6', title: 'Interest groups', sub: 'organized to influence policy',
    body: `
      <p class="lede">An <b>interest group</b> is an organization of people who share a goal and try to influence policy. Unlike a party, it does not run candidates or seek to govern.</p>
      <p>Groups influence policy by:</p>
      <ul>
        <li><b>lobbying</b>: meeting lawmakers and their staff, testifying at hearings, supplying research and draft bills;</li>
        <li><b>electioneering</b>: endorsing candidates and giving money through <b>political action committees</b> (PACs);</li>
        <li><b>grassroots mobilization</b>: asking members to call, write, march;</li>
        <li><b>litigation</b>: suing, and filing <b>amicus curiae</b> (“friend of the court”) briefs in others’ cases.</li>
      </ul>
      <p>The figure shows an <b>iron triangle</b>: a congressional committee, a bureaucratic agency and an interest group in one policy area, each giving the others what they need. The group gives the committee electoral support and lobbying information; the committee gives the agency funding and authority; the agency gives the group favorable rules. Stable triangles can make policy with little outside notice.</p>
      <p>Groups face the <b>free-rider problem</b>: people enjoy a group’s gains (a cleaner river, a tax break for their industry) whether or not they join. Groups answer with <b>selective incentives</b>, benefits only members get, like magazines, discounts and insurance. Resources are unequal: some groups, such as AARP, have huge memberships they can mobilize and large financial reserves; some have more direct and frequent access to policymakers; and groups with concentrated interests organize more easily than large diffuse publics.</p>`,
    cam: { target: [ST.groups - 4.6, 0, 0], az: -6, el: 6, dist: 32 }, lit: 'group', look: {}, scene: 'groups',
    fig: 'An iron triangle',
  },
  {
    kicker: '5.7', title: 'Groups influencing policy outcomes', sub: 'issue networks, movements, courts',
    body: `
      <p class="lede">Policy is shaped by many players at once, not only by iron triangles.</p>
      <p>An <b>issue network</b> (right in the figure) is a looser web of interest groups, think tanks, congressional staff, agency experts, scholars and journalists who share expertise in one policy area. Unlike an iron triangle, it is open: members come and go, and they often disagree.</p>
      <p>Different kinds of groups use different routes:</p>
      <ul>
        <li><b>Single-issue groups</b> focus on one policy (gun rights, abortion) and often rate or target candidates on it alone.</li>
        <li><b>Ideological groups</b> pursue a broad liberal or conservative agenda.</li>
        <li><b>Public interest groups</b> seek goods that benefit everyone, such as clean air or open government.</li>
        <li><b>Economic groups</b>, such as business associations, labor unions and professional groups, pursue their members’ material interests.</li>
      </ul>
      <p><b>Social movements</b> act when ordinary channels are closed. The civil rights movement used protest, boycotts and lawsuits to win the Civil Rights Act of 1964 and the Voting Rights Act of 1965. Groups also turn to the courts: the NAACP Legal Defense Fund brought <i>Brown v. Board of Education</i> (1954).</p>
      <p>Interest groups, professional organizations, social movements, the military and bureaucratic agencies all compete to shape policy, such as the federal budget, at different stages and to different degrees. Elections and parties drive the largest policy shifts, occasionally with a realignment of voters (5.4). Policy outcomes reflect who organizes, who has resources, and which branch a group can reach.</p>`,
    cam: { target: [ST.groups + 5.2, 0, 0], az: 6, el: 6, dist: 30 }, lit: 'network', look: {}, scene: 'groups',
    fig: 'An issue network',
  },
  {
    kicker: '5.8', title: 'Winning the nomination', sub: 'primaries, caucuses and conventions',
    body: `
      <p class="lede">Before the general election, each party chooses its nominee through a long state-by-state contest for convention delegates.</p>
      <ul>
        <li>In a <b>primary</b>, party voters cast ballots for the candidates; delegates are awarded by the result. A <b>closed primary</b> admits only registered party members; an <b>open primary</b> lets any voter choose either party’s ballot.</li>
        <li>In a <b>caucus</b>, party members meet in person, discuss and choose. Caucuses draw smaller, more committed and more ideological crowds.</li>
        <li>States have moved their contests earlier to gain influence, called <b>front-loading</b>, so the early states (traditionally Iowa and New Hampshire) and early momentum matter a great deal.</li>
        <li>At the <b>national convention</b> in summer the delegates formally nominate the candidate, approve the platform and launch the general-election campaign.</li>
        <li>A sitting president seeking a second term enjoys the <b>incumbency advantage</b>: name recognition, a record, the attention of the office, and usually no serious primary challenge.</li>
      </ul>
      <p>The rules changed after 1968, when the Democrats’ McGovern–Fraser Commission moved the choice from party leaders to voters; both parties now pick most delegates in primaries. The result is a more open, longer and costlier process, criticized for giving small, unrepresentative early electorates outsized power and for favoring candidates with money and name recognition.</p>
      <p>Then the general election is decided not by the national popular vote but by electors, state by state (next page).</p>`,
    cam: { target: [ST.ec, 4.0, 0], az: 14, el: 10, dist: 30 }, lit: 'rule', look: {}, scene: 'ec',
    fig: 'The goal: 270 electors',
  },
  {
    kicker: '5.8', title: 'The Electoral College', sub: '538 electors, 270 to win',
    body: `
      <p class="lede">Voters choose <b>electors</b>, and the electors choose the president. A candidate needs a majority of them.</p>
      <p>Each state has as many electors as it has members of Congress: ${M.HOUSE} House seats plus ${M.SENATE} senators, and the 23rd Amendment gives the District of Columbia ${M.DC_EV}, for <b>${M.EV_TOTAL}</b>. A majority is <b>${M.EV_WIN}</b>. The census reapportions House seats every ten years; the 2020 census set the numbers used in 2024 and 2028, from California’s ${M.EV.CA} down to ${M.EV.WY} for the smallest states.</p>
      <p>The Constitution lets each state choose how its electors are appointed (Article II). <b>Winner-take-all</b>: ${M.WTA} states and DC give all their electors to whoever wins the state’s popular vote, even by one vote. Maine and Nebraska give two to the statewide winner and one to the winner of each congressional district. In 2024 each split: Maine 3 to 1 for Harris, Nebraska 4 to 1 for Trump.</p>
      <p>Consequences the exam asks about:</p>
      <ul>
        <li>Campaigns concentrate on a few competitive <b>swing states</b> and ignore safe ones.</li>
        <li>A candidate can win the presidency while losing the national popular vote, as in 2000 and 2016.</li>
        <li>Small states are over-represented: every state starts with two electors for its senators.</li>
        <li>If no one wins a majority, the House chooses from the top three, each state delegation casting one vote (12th Amendment).</li>
      </ul>
      <p>Defenders say it protects federalism and small states; critics that it violates “one person, one vote”.</p>`,
    cam: { target: [ST.ec, 3.2, 0], az: -8, el: 10, dist: 31 }, lit: 'stackR', look: {}, scene: 'ec',
    fig: 'The 2024 electoral vote',
  },
  {
    kicker: '5.9', title: 'Congressional elections', sub: 'the incumbency advantage',
    body: `
      <p class="lede">Members of Congress who run again almost always win: the <b>incumbency advantage</b>.</p>
      <p>The figure shows the share of House members seeking re-election who won, 1980 to 2022 (Brookings, <i>Vital Statistics on Congress</i>). It averaged ${pc(M.INC_AVG)}, and its lowest was ${pc(M.INC_MIN.v)} in the wave election of ${M.INC_MIN.y}. In 2022, ${M.INC_2022.seek} incumbents sought re-election; ${M.INC_2022.primary} lost primaries, ${M.INC_2022.general} lost the general election and ${M.INC_2022.won} won.</p>
      <p>Why incumbents win:</p>
      <ul>
        <li><b>name recognition</b> and a record of service;</li>
        <li><b>casework</b> for constituents and <b>pork-barrel</b> projects for the district;</li>
        <li>the <b>franking privilege</b>, free official mail to constituents;</li>
        <li><b>fundraising</b>: donors and PACs give to likely winners, which scares off strong challengers;</li>
        <li><b>redistricting</b> that draws safe seats.</li>
      </ul>
      <p>The whole House is elected every two years; senators serve six-year terms, a third elected every two years, statewide, so Senate races are usually more competitive. In <b>midterm elections</b> the president’s party usually loses House seats, and turnout is lower and older.</p>`,
    cam: { target: [ST.house - 0.6, -0.2, 0], az: -6, el: 4, dist: 36 }, lit: 'incbars', look: {}, scene: 'house',
    fig: 'House incumbents re-elected',
  },
  {
    kicker: '5.10', title: 'Modern campaigns', sub: 'candidate-centered, data-driven, expensive',
    body: `
      <p class="lede">Modern campaigns are run by candidates and their professional staff more than by parties, and they never quite stop.</p>
      <ul>
        <li><b>Professional consultants</b> manage strategy, polling, advertising and fundraising.</li>
        <li><b>Polling and data</b>: campaigns combine voter files, consumer data and polls to <b>micro-target</b> messages and get-out-the-vote efforts at individual voters.</li>
        <li><b>Social media</b> lets candidates reach voters directly, raise small donations online, and bypass the press.</li>
        <li><b>Television and digital advertising</b> remain the largest costs, much of it in the few competitive states.</li>
        <li>The <b>permanent campaign</b>: officeholders keep raising money and seeking coverage between elections.</li>
      </ul>
      <p>Campaigns are long and expensive, so candidates spend much of their time raising money. In the figure, a campaign takes only limited contributions from individuals and PACs (blue), while other money goes around it, spent independently (red). The next page explains the rules.</p>
      <p>Critics say the cost advantages incumbents and the wealthy and keeps candidates focused on donors; defenders say spending informs voters and is protected speech.</p>`,
    cam: { target: [ST.money - 0.6, 0.6, 0], az: 6, el: 6, dist: 36 }, lit: 'campaign', look: {}, scene: 'money',
    fig: 'A campaign and its money',
  },
  {
    kicker: '5.11', title: 'Campaign finance', sub: 'Citizens United, PACs and super PACs',
    body: `
      <p class="lede">Campaign finance law limits what may be <b>contributed</b> to a candidate; the Court has protected what may be <b>spent independently</b> as speech.</p>
      <ul>
        <li><b>FECA</b> (1971, amended 1974) set contribution limits, disclosure and the Federal Election Commission. <i>Buckley v. Valeo</i> (1976) upheld contribution limits but struck down limits on spending: spending money on political speech is protected by the First Amendment.</li>
        <li>The <b>Bipartisan Campaign Reform Act</b> of 2002 (<b>McCain–Feingold</b>) banned <b>soft money</b> (unlimited donations) to national parties, limited “electioneering communications” by corporations and unions within 30 days of a primary or 60 days of a general election, and required candidates to say they approve their ads.</li>
        <li><b><i>Citizens United v. FEC</i></b> (2010, 5–4): the government may not ban independent political spending by corporations and unions. The Court struck BCRA’s ban on their electioneering communications but upheld its disclaimer and disclosure rules.</li>
        <li><b><i>SpeechNow.org v. FEC</i></b> (D.C. Circuit, 2010): if independent spending cannot corrupt, contributions to groups that only spend independently cannot be limited. These are <b>super PACs</b>: unlimited money in, unlimited spending, no coordination with candidates.</li>
      </ul>
      <p>For 2025–26 a person may give a candidate ${$(M.LIM.toCand)} per election and a PAC ${$(M.LIM.toPAC)} a year; a PAC may give a candidate ${$(M.LIM.pacToCand)} per election. Corporations and unions still may not give to candidates directly. In 2026 <i>NRSC v. FEC</i> struck down the limits on what parties may spend in coordination with their candidates.</p>
      <p>The debate: free speech against preventing corruption and its appearance, and the political equality of donors and non-donors.</p>`,
    cam: { target: [ST.money - 0.6, -0.1, 0], az: -6, el: 8, dist: 38 }, lit: 'superpac', look: {}, scene: 'money',
    fig: 'Limited money and unlimited money',
  },
  {
    kicker: '5.12', title: 'The media', sub: 'gatekeeper, scorekeeper, watchdog',
    body: `
      <p class="lede">The news media link people and government by choosing what to report and how. That choice is power.</p>
      <ul>
        <li>As <b>gatekeepers</b>, editors and producers decide which of countless events become news, which sets the public’s agenda: <b>agenda setting</b>. In the figure, only a few events (red) get through the gate.</li>
        <li>As <b>scorekeepers</b>, they track who is ahead. <b>Horse-race journalism</b> covers campaigns as a contest of polls, strategy and gaffes rather than of policy.</li>
        <li>As <b>watchdogs</b>, they investigate officials and expose wrongdoing.</li>
      </ul>
      <p>Coverage also <b>frames</b> an issue, choosing the angle that shapes how people judge it, and polls themselves become news. Reading a poll well means checking its sample, its wording, its margin of error, and whether it was a random sample of likely voters.</p>
      <p>Freedom of the press protects this role: the Court refused to stop publication of the Pentagon Papers in <i>New York Times Co. v. United States</i> (1971).</p>`,
    cam: { target: [ST.media - 5.0, 0.2, 0], az: -6, el: 8, dist: 27 }, lit: 'gate', look: {}, scene: 'media',
    fig: 'Gatekeepers',
  },
  {
    kicker: '5.13', title: 'Changing media', sub: 'many channels, chosen audiences',
    body: `
      <p class="lede">With cable, the internet and social media, people choose their news, and many choose sources that agree with them.</p>
      <ul>
        <li><b>Ideologically oriented programming</b>: cable channels, websites and podcasts aimed at liberal or conservative audiences.</li>
        <li><b>Social media</b> let anyone publish, and algorithms show users more of what they already engage with.</li>
        <li><b>Echo chambers</b>: in the figure, each cluster of users hears mostly from sources of one side. Selective exposure can deepen <b>polarization</b>.</li>
        <li><b>Credibility</b>: more sources mean more choice but also more misinformation, and trust in the mass media has fallen.</li>
        <li><b>Bias and ownership</b>: an ideologically diverse audience has fed debates over media bias, partisan news sites and who owns the outlets.</li>
        <li>Candidates and officials speak to voters directly, around the traditional gatekeepers.</li>
      </ul>
      <p>The exam asks you to explain how these changes affect linkage: more ways to participate and to be heard, but a public that shares fewer facts and trusts fewer institutions.</p>`,
    cam: { target: [ST.media + 5.0, 0.0, 0], az: 6, el: 10, dist: 27 }, lit: 'users', look: {}, scene: 'media',
    fig: 'Many sources, two chambers',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const tally = s => M.ecTally(M.clk(s, 'ec'));
const era = s => M.ERAS[M.realAt(M.clk(s, 'realign')).e];
export const PLATES = {
  stackR: { text: `The electors won by Donald Trump in 2024, one slab per state (and Maine’s 2nd district), largest first. The stack passes ${M.EV_WIN}, the majority of ${M.EV_TOTAL}.`, facts: s => [['now', `${tally(s).R}`], ['final', `${M.EV_R}`], ['needed', `${M.EV_WIN}`]] },
  stackD: { text: 'The electors won by Kamala Harris in 2024, one slab per state (DC, and Nebraska’s 2nd district).', facts: s => [['now', `${tally(s).D}`], ['final', `${M.EV_D}`]] },
  rule: { text: `A majority of the ${M.EV_TOTAL} electors: ${M.EV_WIN}. With no majority, the House picks the president, one vote per state delegation.`, facts: () => [['House seats', `${M.HOUSE}`], ['senators', `${M.SENATE}`], ['DC', `${M.DC_EV}`], ['total', `${M.EV_TOTAL}`]] },
  stairs: { text: 'Each step is an amendment or law that removed a barrier to voting. The heights show order, not numbers of voters.', facts: () => M.STEPS.map(p => [`${p.k}`, `${p.yr}: ${p.who}`]) },
  newvoters: { text: 'Voters added at each step; red the newest. Illustrative, not to scale.', facts: s => { const k = Math.min(Math.floor(M.stepAt(M.clk(s, 'steps'))), M.STEPS.length - 1); return [['step', `${M.STEPS[k].k}, ${M.STEPS[k].yr}`], ['', M.STEPS[k].who]]; } },
  voter: { text: 'A voter. Party identification, ideology, issues, candidates and demographics all feed the choice.', facts: () => [] },
  ballotbox: { text: 'Every ballot counts the same, whichever reasoning produced it.', facts: () => [] },
  reasons: { text: 'Four models of voting behavior: rational choice (self-interest), retrospective (judging the record), prospective (judging promises), straight-ticket (one party for every office).', facts: s => { const a = M.modAt(M.clk(s, 'models')); return [['now', M.MODELS[a.k].k], ['the question', M.MODELS[a.k].how]]; } },
  ballot: { text: 'One ballot, carried by one reason at a time.', facts: s => [['model', M.MODELS[M.modAt(M.clk(s, 'models')).k].k]] },
  turnbars: { text: 'Turnout of the voting-eligible population in each federal general election, 1980–2024 (University of Florida Election Lab). Gray: presidential years; red: midterms.', facts: s => { const e = M.VEP[Math.min(Math.floor(M.turnK(M.clk(s, 'turnout'))), M.VEP.length - 1)]; return [['year', `${e.y}`], ['turnout', pc(e.v)], ['type', e.pres ? 'presidential' : 'midterm']]; } },
  averages: { text: 'The average of each kind of election, 1980–2024. Midterms run about seventeen points lower.', facts: () => [['presidential', pc(M.VEP_PRES)], ['midterm', pc(M.VEP_MID)]] },
  agebars: { text: 'Citizens who reported voting in November 2024, by age (Census Bureau, Current Population Survey). Turnout rises with age.', facts: () => M.AGE.map(([g, v]) => [g, pc(v)]) },
  people: { text: 'The public: voters, party members, group members, audiences.', facts: () => [] },
  gov: { text: 'The policymakers: Congress, the president, the bureaucracy and the courts.', facts: () => [] },
  elections: { text: 'Elections choose who governs, and let voters reward or punish them.', facts: () => [] },
  parties: { text: 'Parties recruit and nominate candidates, write platforms, mobilize voters, and organize government.', facts: () => [] },
  igroups: { text: 'Interest groups press particular interests by lobbying, campaigning, mobilizing and suing.', facts: () => [] },
  media: { text: 'The media carry information both ways: what government does down to the public, what the public wants up to government.', facts: () => [] },
  platforms: { text: 'The two major parties of each era, with independents in the middle. The left platform carries the Jeffersonian line that became the Democrats.', facts: s => { const e = era(s); return [['party system', e.sys], ['from', `${e.yr}`], ['parties', `${e.a} · ${e.b}`]]; } },
  switchers: { text: 'Voters, illustrative. At each critical election some cross to the other party (red); in the last era some leave both (blue), dealignment.', facts: s => { const a = M.realAt(M.clk(s, 'realign')), sd = M.SIDES[a.e]; return [['left party', `${sd.filter(v => v === 0).length}`], ['right party', `${sd.filter(v => v === 1).length}`], ['independent', `${sd.filter(v => v === 2).length}`]]; } },
  timeline: { text: 'Critical elections, commonly dated 1800, 1828, 1860, 1896 and 1932; whether 1968 began a sixth system is disputed.', facts: () => M.ERAS.map(e => [`${e.yr}`, e.sys]) },
  now: { text: 'The election the figure is passing.', facts: s => [['year', `${era(s).yr}`]] },
  districts: { text: 'Five single-member districts in a hypothetical state, each won by a plurality.', facts: () => S.votes.map((d, i) => [`district ${i + 1}`, d.map((v, j) => `${S.parties[j]} ${v}`).join(' · ')]) },
  smdseats: { text: 'Winner take all, district by district: C wins about a fifth of the votes and no seats.', facts: () => [['votes', S.parties.map((p, j) => `${p} ${SH[j]}`).join(' · ')], ['seats', seats(M.SMD_SEATS)]] },
  prseats: { text: 'The same votes shared out in proportion to each party’s total (largest remainders).', facts: () => [['seats', seats(M.PR_SEATS)]] },
  triangle: { text: 'An iron triangle: a stable, mutually beneficial relationship among a committee, an agency and an interest group in one policy area.', facts: () => M.TRI_EDGES.map(([f, t, w]) => [`${M.TRI[f]} → ${M.TRI[t]}`, w]) },
  committee: { text: 'A congressional committee: writes the laws in its area, funds the agency, and oversees it.', facts: () => [] },
  agency: { text: 'A bureaucratic agency: carries out the law, writes regulations.', facts: () => [] },
  group: { text: 'An interest group: gives the committee electoral support and information; seeks favorable rules from the agency.', facts: () => [] },
  network: { text: 'An issue network: an open web of experts and advocates around one policy, including groups filing amicus briefs in court.', facts: () => M.NET.map(n => ['', n]) },
  incbars: { text: 'House members seeking re-election who won, 1980–2022 (Brookings, Vital Statistics on Congress, Table 2-7).', facts: s => { const e = M.INC[Math.min(Math.floor(M.incK(M.clk(s, 'house'))), M.INC.length - 1)]; return [['year', `${e.y}`], ['re-elected', pc(e.v)], ['average', pc(M.INC_AVG)], ['lowest', `${pc(M.INC_MIN.v)} (${M.INC_MIN.y})`]]; } },
  donors: { text: 'Individuals may give to candidates, PACs and super PACs. Corporations and unions may not give to candidates, but may give to super PACs and spend independently.', facts: () => [['to a candidate', `${$(M.LIM.toCand)} per election`], ['to a PAC', `${$(M.LIM.toPAC)} a year`], ['to a super PAC', 'no limit']] },
  pac: { text: 'A political action committee: pools limited contributions and gives limited amounts to candidates.', facts: () => [['in, per person', `${$(M.LIM.toPAC)} a year`], ['out, per candidate', `${$(M.LIM.pacToCand)} per election`]] },
  superpac: { text: 'An independent-expenditure-only committee (SpeechNow.org v. FEC, 2010, after Citizens United): unlimited contributions, including from corporations and unions; it must disclose donors and may not coordinate with candidates.', facts: () => [['in', 'unlimited'], ['out', 'unlimited, independent'], ['to candidates', 'none']] },
  campaign: { text: 'The candidate’s own committee: it takes only limited contributions, and controls how it spends them.', facts: () => [['from a person', `${$(M.LIM.toCand)} per election`], ['from a PAC', `${$(M.LIM.pacToCand)} per election`]] },
  ads: { text: 'Independent expenditures: ads for or against a candidate, paid for by a super PAC.', facts: () => [] },
  wall: { text: 'The coordination rule: spending is “independent” only if it is not coordinated with the candidate. Coordinated spending counts as a contribution and is limited.', facts: () => [] },
  coins: { text: 'Money in motion. Blue: limited contributions (hard money). Red: unlimited money for independent spending.', facts: () => [] },
  gate: { text: 'Gatekeepers: editors and producers choosing which events become news.', facts: () => [['events in', `${M.MEDIA.events}`], ['stories out', `${M.MEDIA.through}`]] },
  agenda: { text: 'The news agenda: what is covered becomes what the public thinks about (agenda setting).', facts: () => [] },
  events: { text: 'Events: far more than any outlet can cover.', facts: () => [] },
  sources: { text: 'Many sources, each with its own audience: cable, websites, podcasts, influencers.', facts: () => [] },
  users: { text: 'Users clustered by the sources they follow: echo chambers.', facts: () => [] },
};
