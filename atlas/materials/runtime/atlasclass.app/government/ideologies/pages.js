// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const f1 = x => x.toFixed(1), pc = x => `${x.toFixed(1)}%`;
const T = M.TRUE_P, E = M.MOE, PS = M.PHAT.sample, PB = M.PHAT.bias;
const miss = PS.findIndex(p => Math.abs(p - T) > E);
const trust = y => M.TRUST.find(([x]) => Math.floor(x) === y)[1];
const W = M.WORD, R = M.ROUNDS;
const moeRow = `<table class="data"><tr><th>sample size <i>n</i></th>${M.MOEN.marks.map(n => `<td>${n.toLocaleString('en-US')}</td>`).join('')}</tr><tr><th>margin of error</th>${M.MOEN.marks.map(n => `<td>±${f1(M.moe(n))}</td>`).join('')}</tr></table>`;
const splitTable = `<table class="data"><tr><th></th>${['national', 'states', 'private'].map(h => `<th>${h}</th>`).join('')}</tr>${M.SPLIT.map(s => `<tr><th>${s.name}</th>${s.n.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
// Adam Smith, The Wealth of Nations (1776), quoted from the Project Gutenberg text (ebook 3300)
const SMITH1 = 'It is not from the benevolence of the butcher, the brewer, or the baker that we expect our dinner, but from their regard to their own interest.';
const SMITH2 = 'he intends only his own gain; and he is in this, as in many other cases, led by an invisible hand to promote an end which was no part of his intention.';

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'American political ideologies and beliefs', sub: 'what Americans believe, how they come to believe it, and how we know',
    body: `
      <p class="lede">Public opinion is what the public thinks about government and politics. Political ideology is a consistent set of beliefs about what government should do.</p>
      <p>No one can ask every voter, so opinion is measured by asking a few. The figure is a hypothetical electorate of ${M.N_POP.toLocaleString('en-US')} voters, one ball each; the red ones approve of the president’s job performance, ${pc(T)} in all. A pollster picks ${M.POLL.n} of them at random, sorts them in the tray, and reports the share who approve.</p>
      <p>Each sample lands a little off the truth, by chance alone. Drawn again and again, the estimates pile up around ${pc(T)}, and ${M.HITS.sample} of the ${M.POLL.k} land within ±${f1(E)} points of it, the band shaded blue. That ±${f1(E)} is the poll’s <b>margin of error</b>.</p>
      <p>The chapter starts with the values most Americans share (4.1), and the economic ideas of Adam Smith behind one of them. It follows how people come by their beliefs (4.2 to 4.4), how polls measure opinion and how to judge them (4.5, 4.6), and how liberal, conservative and libertarian ideologies shape the parties and their economic and social policy (4.7 to 4.10).</p>`,
    cam: { target: [ST.sample - 1.5, -0.4, 0], az: -6, el: 20, dist: 41 }, lit: 'estimates', look: {}, scene: 'sample',
    fig: 'A random sample, and its margin of error',
  },
  {
    kicker: '4.1', title: 'American attitudes about government', sub: 'shared core values, read in different ways',
    body: `
      <p class="lede">Most Americans share a set of <b>core values</b>. They disagree about what those values ask of government.</p>
      <p>The AP framework names four:</p>
      <ul>
        <li><b>Individualism</b>: each person can shape their life and destiny through the choices they make.</li>
        <li><b>Equality of opportunity</b>: all people are given an equal chance to compete. It is not equality of <i>outcome</i>: the race starts fair; it need not end in a tie.</li>
        <li><b>Free enterprise</b>: the pursuit of self-interest, competition, efficient allocation of resources, and limited government regulation of the market, as Adam Smith argued in <i>The Wealth of Nations</i> (next page).</li>
        <li><b>Rule of law</b>: every person, even those in power, must follow and is accountable to the same laws. In <i>United States v. Nixon</i> (1974) the Supreme Court unanimously ordered the president to hand over the Watergate tapes.</li>
      </ul>
      <p>These values rest on the idea of <b>limited government</b> built into the Constitution (Chapter 1): government’s powers are listed, divided and checked.</p>
      <p>Different <b>interpretations</b> of the same value lead to different views of government. To one citizen, equality of opportunity means government should fund schools and job training so that everyone starts on equal footing; to another, it means government should only remove legal barriers and then step aside. Both claim the same value. Exam questions often describe such a scenario and ask which value it reflects.</p>`,
    cam: { target: [ST.values, 0.2, 0], az: -10, el: 10, dist: 37 }, lit: 'free', look: {}, scene: 'values',
    fig: 'Four core values',
  },
  {
    kicker: '4.1', title: 'Adam Smith and free enterprise', sub: 'self-interest and competition, guided by an invisible hand',
    body: `
      <p class="lede">In <i>The Wealth of Nations</i> (1776), the Scottish philosopher Adam Smith argued that free markets, not government direction, make a nation rich.</p>
      <p>Exchange runs on <b>self-interest</b>. From Book I, Chapter II:</p>
      <blockquote>“${SMITH1}”</blockquote>
      <p><b>Competition</b> keeps self-interest honest. In the figure (hypothetical prices) Bakery A tries $${M.MKT.pHigh.toFixed(2)} a loaf while Bakery B charges $${M.MKT.pB.toFixed(2)}. Buyers go to B. To win them back, A must cut its price to $${M.MKT.pB.toFixed(2)}. No official set the price: each baker, seeking profit, ends up serving the buyers well. Labor, flour and ovens flow to whoever uses them best: an <b>efficient allocation of resources</b>.</p>
      <p>From Book IV, Chapter II, on a merchant investing his capital: “${SMITH2}”</p>
      <p>Smith did not want no government. In Book IV, Chapter IX he gave the sovereign three duties: defense against other nations, “an exact administration of justice” (courts and the rule of law), and certain public works and institutions no private person would build. Beyond those, he argued for <b>limited government regulation of the market</b>.</p>
      <p>Smith’s principles define <b>free enterprise</b>, one of the core values. Conservatives and libertarians lean most on them; liberals accept markets but favor more regulation to correct their failures (4.9).</p>`,
    cam: { target: [ST.market, -0.4, 0], az: -6, el: 18, dist: 38 }, lit: 'bakeryA', look: {}, scene: 'market',
    fig: 'Competition sets the price',
  },
  {
    kicker: '4.2', title: 'Political socialization', sub: 'how people come by their political beliefs',
    body: `
      <p class="lede"><b>Political socialization</b> is the process by which individuals develop political beliefs, values, opinions and behaviors.</p>
      <p>No one is born with an ideology. It is learned from the <b>agents of socialization</b> around a person, the rings in the figure:</p>
      <ul>
        <li><b>Family</b>: first and usually strongest, especially for party identification. Children often grow up to share their parents’ party.</li>
        <li><b>Schools</b>: civics, the Pledge, student government, and the habit of rules and elections.</li>
        <li><b>Peers</b>: friends and co-workers, more important in adolescence and adulthood.</li>
        <li><b>Media</b>: news, entertainment and social media; a person increasingly chooses sources that match their views.</li>
        <li><b>Social environments</b>, including civic and religious organizations: churches, scouts, unions, clubs.</li>
      </ul>
      <p>The figure follows one person from age ${M.SOC.a0} to ${M.SOC.a1}. The size of each blue message is how strongly that agent speaks at that age: family loudest early, peers and media later, and a burst at 20 from a major <b>event</b> (4.4).</p>
      <p>Socialization also works at the scale of a country. U.S. political culture is defined by its democratic ideals, principles and core values, and through <b>globalization</b> (trade, travel, migration, the internet) it has both influenced and been influenced by the values of other countries.</p>`,
    cam: { target: [ST.social, -1.4, 0], az: -4, el: 34, dist: 38 }, lit: 'person', look: {}, scene: 'social',
    fig: 'The agents of socialization',
  },
  {
    kicker: '4.3', title: 'Changes in ideology', sub: 'generational and life-cycle effects',
    body: `
      <p class="lede">Two social factors shape how a person’s ideology develops: when they were born, and where they are in life.</p>
      <ul>
        <li><b>Generational effects</b>: experiences shared by people of a common age. Events met while young can mark a whole generation for life. Americans who came of age in the Great Depression and the New Deal leaned Democratic for decades after.</li>
        <li><b>Life-cycle effects</b>: experiences a person meets at different stages of life: a first job, paying taxes, buying a home, raising children, retiring on Social Security and Medicare. Concerns shift with the stage, whatever the generation.</li>
      </ul>
      <p>The figure is hypothetical. The share calling themselves conservative rises gently with age for everyone: a life-cycle effect. In ${M.COH.event} a major event strikes. For those born in ${M.COH.A}, aged ${M.COH.event - M.COH.A}, it is a brief dip and their views recover. For those born in ${M.COH.B}, aged ${M.COH.event - M.COH.B}, it leaves the red curve ${M.COH.shift} points lower for the rest of their lives: a generational effect.</p>
      <p>To tell the two apart, compare cohorts at the <i>same age</i>. If a group differs only while young and converges later, that is the life cycle. If one generation stays different at every age, that is a generational effect. Exam data questions often show this kind of graph: describe the trend, then say which effect it illustrates.</p>`,
    cam: { target: [ST.cohort, 0, 0], az: -4, el: 4, dist: 29 }, lit: 'cohortB', look: {}, scene: 'cohort',
    fig: 'Two cohorts growing older',
  },
  {
    kicker: '4.4', title: 'Political events and ideology', sub: 'war, scandal, attack and crisis',
    body: `
      <p class="lede">Major political events influence individual political attitudes, which is political socialization at work; socialization, in turn, shapes ideology.</p>
      <p>The figure is real. Since 1958 surveys have asked Americans how often they trust the government in Washington to do what is right. The red line is the share saying “just about always” or “most of the time”.</p>
      <ul>
        <li>${trust(1958)}% in ${M.TRUST_FIRST.year}, ${M.TRUST_PEAK.v}% in ${M.TRUST_PEAK.year}. Then the Vietnam War, urban unrest and <b>Watergate</b>: ${trust(1974)}% in 1974, ${trust(1980)}% in 1980.</li>
        <li>A partial recovery to ${trust(1984)}% in 1984 and ${trust(2000)}% in 2000.</li>
        <li>After the <b>September 11 attacks</b>, a rally around the flag: Gallup found ${M.GALLUP_2001.v}% in ${M.GALLUP_2001.when}, and the 2002 election survey ${trust(2002)}%.</li>
        <li>Down through the Iraq War and the 2008 <b>financial crisis</b>: ${trust(2008)}% in 2008. Since 2012 it has stayed near 20%; ${M.TRUST_LAST.v}% in ${M.TRUST_LAST.when}.</li>
      </ul>
      <p>Events reach people unevenly. A generation that came of age during Watergate learned distrust early (a generational effect, 4.3). A scandal or a war can also move whole parties: Vietnam split the Democrats in 1968.</p>
      <p>Mind the data’s limits. The readings come from different organizations: the American National Election Studies to 2012 and Pew Research Center after, which has surveyed online since 2020. Sources: Pew Research Center, “Public Trust in Government: 1958–2025” (December 2025).</p>`,
    cam: { target: [ST.trust, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'trustline', look: {}, scene: 'trust',
    fig: 'Trust in government since 1958',
  },
  {
    kicker: '4.5', title: 'Measuring public opinion', sub: 'scientific polls',
    body: `
      <p class="lede">A <b>scientific poll</b> asks a carefully chosen sample a carefully worded question and reports what it can support.</p>
      <p>The AP framework names four kinds:</p>
      <ul>
        <li><b>Opinion polls</b> measure opinion on issues: approval of the president, support for a bill.</li>
        <li><b>Benchmark polls</b> create a baseline view of a candidate, usually at the start of a campaign.</li>
        <li><b>Tracking polls</b> follow how views of a candidate change during a campaign, asking a fresh sample every few days.</li>
        <li><b>Exit polls</b> question voters as they leave the polling place, to learn why they voted as they did. (Entrance polls do the same as voters arrive, as at the Iowa caucuses.)</li>
      </ul>
      <p>The heart of it is the <b>random sample</b>: every member of the population has an equal chance to be chosen, so the sample is <b>representative</b>. A <b>mass survey</b> of about 1,000 randomly chosen adults can describe a nation of more than 250 million adults. A <b>focus group</b>, a dozen people talking with a moderator, shows why people think as they do, but is too small and too hand-picked to measure how many do.</p>
      <p>Even a perfect random sample misses by a little: <b>sampling error</b>. The figure draws ${M.POLL.k} random samples of ${M.POLL.n}; they range from ${pc(Math.min(...PS))} to ${pc(Math.max(...PS))} around the true ${pc(T)}. Sample ${miss + 1} (${pc(PS[miss])}) lands outside the band: about 1 sample in 20 does.</p>`,
    cam: { target: [ST.sample - 1.4, -0.4, 0], az: 14, el: 16, dist: 46 }, lit: 'draw', look: {}, scene: 'sample',
    fig: 'Each sample misses a little',
  },
  {
    kicker: '4.5', title: 'The margin of error', sub: 'how far a random sample is likely to miss',
    body: `
      <p class="lede">The <b>margin of error</b> says how far a poll’s result is likely to be from the truth because of sampling alone.</p>
      <p>Pollsters report a 95% margin: in 95 samples out of 100 the result lands within it. For a percentage from a random sample of <i>n</i> people, the largest it can be is</p>
      <div class="eq">margin of error = ±1.96 × √(0.25 / <i>n</i>) ≈ ±1 / √<i>n</i></div>
      ${moeRow}
      <p>A national poll of 1,000 reports ±${f1(M.moe(1000))} points. Bigger samples help, but slowly: to halve the margin, quadruple the sample. In the figure, as the sample tower grows from ${M.MOEN.lo} to ${M.MOEN.hi.toLocaleString('en-US')} respondents, the interval around a ${M.MOEN.phat}% result shrinks from ±${f1(M.moe(M.MOEN.lo))} to ±${f1(M.moe(M.MOEN.hi))}. The size of the population hardly matters: 1,000 people describe a city or a country about equally well.</p>
      <p>Read results with it. If a poll of 1,000 has Candidate A at 48% and B at 46%, the 2-point lead is smaller than the margin: the race is a <b>statistical tie</b>, too close to call. (The margin on a <i>gap</i> between two candidates is even larger than on either share.)</p>
      <p>The margin of error covers sampling error only. It says nothing about a biased sample, a slanted question or untruthful answers: the next two pages.</p>`,
    cam: { target: [ST.moe - 1.4, 0, 0], az: -6, el: 6, dist: 43 }, lit: 'interval', look: {}, scene: 'moe',
    fig: 'Quadruple the sample, halve the margin',
  },
  {
    kicker: '4.6', title: 'Evaluating poll data: who was asked', sub: 'biased samples',
    body: `
      <p class="lede">A poll is only as good as its sample. A sample that systematically leaves some people out is <b>biased</b>, and no sample size fixes it.</p>
      <p>The figure is the same hypothetical electorate, polled the cheap way: an <b>opt-in</b> online poll that only some people see and answer, the blue strip. Those voters approve less: ${pc(M.OPTIN_P)} against ${pc(T)} overall. Twenty opt-in samples of ${M.POLL.n} cluster tightly around ${pc(M.OPTIN_P)}. All ${M.POLL.k} miss the true value by far more than the margin of error, and ${M.HITS.bias} land in the band. Precise, and wrong.</p>
      <p>The classic case is 1936. The <i>Literary Digest</i> mailed about 10 million ballots, drawn largely from lists of car owners, telephone subscribers and its own readers, and got about 2.4 million back. It predicted that Alf Landon would beat Franklin Roosevelt. Roosevelt won 60.8% of the popular vote and 46 of 48 states. The sample was huge, but its lists leaned to better-off Americans in the Depression, and those who chose to answer were not typical.</p>
      <p>Watch for:</p>
      <ul>
        <li><b>Self-selected samples</b>: call-in, website and social-media polls hear only those who choose to answer, usually the most motivated.</li>
        <li><b>Nonresponse</b>: if the people who refuse differ from those who answer, a random sample becomes a biased one. Good pollsters weight their results to match the population’s known makeup.</li>
        <li><b>Who is the population?</b> All adults, registered voters and likely voters can give different answers.</li>
      </ul>`,
    cam: { target: [ST.bias - 2.0, -0.6, 0], az: 4, el: 22, dist: 39 }, lit: 'reach', look: {}, scene: 'bias',
    fig: 'An opt-in poll misses',
  },
  {
    kicker: '4.5–4.6', title: 'Evaluating poll data: what was asked, and what was claimed', sub: 'wording, reliability and veracity',
    body: `
      <p class="lede">Polling is more precise with <b>neutral framing</b>: specific, unbiased wording. Small changes of words can move large numbers of answers.</p>
      <p>The General Social Survey has long asked half its sample about spending on “welfare” and half about “assistance to the poor”. Far more say too little is spent on assistance to the poor. In the figure (hypothetical counts), ${W.yesA} of ${W.n} say too little to the first wording and ${W.yesB} to the second, the same people moving between the towers. A <b>leading question</b> (“Don’t you agree that…?”) or one-sided information does the same on purpose; a <b>push poll</b> is campaign advertising disguised as a poll.</p>
      <p>Judge a poll’s claims by:</p>
      <ul>
        <li><b>Reliability</b>: would the same method give consistent results? Check other polls of the same question.</li>
        <li><b>Veracity</b>: are respondents telling the truth? People over-report socially approved acts such as voting.</li>
        <li><b>Accurate reporting</b>: does the headline follow from the data, with its margin of error and sample stated?</li>
      </ul>
      <p>Polls matter because opinion is a source of political influence: candidates use them to plan, members of Congress to judge an issue’s support. They can also mislead. In 1980 polls showed a close race; Ronald Reagan beat Jimmy Carter by about 10 points. In 2016 national polls came near Hillary Clinton’s 2-point popular-vote win, but state polls in Michigan, Pennsylvania and Wisconsin missed Donald Trump’s narrow victories there, and with them the Electoral College.</p>`,
    cam: { target: [ST.wording, 0, 0], az: -6, el: 12, dist: 28 }, lit: 'card', look: {}, scene: 'wording',
    fig: 'Same people, different words',
  },
  {
    kicker: '4.7', title: 'Ideologies of political parties', sub: 'liberal, conservative and libertarian',
    body: `
      <p class="lede">A <b>political ideology</b> answers one question many times over: how much should government do, and where?</p>
      <p>Two dimensions sort most Americans. Across the floor, government’s role in the <b>economy</b>; front to back, its role in <b>personal and social life</b>.</p>
      <ul>
        <li><b>Liberals</b> favor more government action in the economy (regulation, social programs, taxes on high earners) to promote equality, and less government regulation of personal behavior.</li>
        <li><b>Conservatives</b> favor less government in the economy (lower taxes, fewer regulations, free markets) and more support for traditional values and social order.</li>
        <li><b>Libertarians</b> favor little government in either: free markets and maximum personal liberty, government limited to protecting property and individual rights.</li>
      </ul>
      <p>The <b>Democratic Party’s</b> platforms generally align more closely with liberal positions, the <b>Republican Party’s</b> with conservative positions. Libertarians have their own minor party, though many vote Republican. Party platforms shape policy debates: they set out the issues and solutions each party will push.</p>
      <p>In the figure each issue lifts the voters who say yes. “${M.ISSUES[0].q}” lifts the left side, “${M.ISSUES[1].q}” the back, “${M.ISSUES[2].q}” the right. Liberals and libertarians agree on some social questions, conservatives and libertarians on many economic ones. The map is stylized; real voters are less tidy, and many are moderates with no consistent ideology.</p>`,
    cam: { target: [ST.ideo - 0.4, -1.0, 0.3], az: -8, el: 38, dist: 34 }, lit: 'dem', look: {}, scene: 'ideo',
    fig: 'Two dimensions of ideology',
  },
  {
    kicker: '4.8', title: 'Ideology and policymaking', sub: 'who takes part, and liberty against order',
    body: `
      <p class="lede">Because the U.S. is a democracy with a diverse society, public policy at any time reflects the attitudes and beliefs of the citizens who <b>choose to participate</b>.</p>
      <p>In the figure (hypothetical), younger citizens lean liberal and older ones conservative. Older Americans turn out at much higher rates, so the electorate, the upper shelf, leans more conservative than the whole citizenry. Policy, the red pointer, follows the voters. As youth turnout swings between ${Math.round(100 * M.TO.youngLo)}% and ${Math.round(100 * M.TO.youngHi)}%, the pointer moves. Groups that vote get policies; programs for older Americans such as Social Security are hard to cut partly for that reason.</p>
      <p>A second dynamic runs through American policy: balancing <b>individual liberty</b> against government efforts to promote <b>stability and order</b>.</p>
      <ul>
        <li>After the September 11 attacks, the <b>USA PATRIOT Act</b> (2001) widened government surveillance powers in the name of security. The <b>USA FREEDOM Act</b> (2015) ended the National Security Agency’s bulk collection of Americans’ phone records, shifting the balance back toward liberty.</li>
        <li>The <b>Personal Responsibility and Work Opportunity Reconciliation Act</b> (1996) replaced the welfare entitlement with block grants to the states and work requirements: passed by a Republican Congress, signed by a Democratic president.</li>
        <li>Debates over the DREAM Act, an official national language, and multiculturalism versus assimilation turn on what holds a diverse society together.</li>
      </ul>
      <p>Policy changes over time as these values are weighed differently, and as different citizens take part.</p>`,
    cam: { target: [ST.turnout - 1.2, 0.4, 0], az: -6, el: 12, dist: 42 }, lit: 'policy', look: {}, scene: 'turnout',
    fig: 'Policy follows the voters',
  },
  {
    kicker: '4.9', title: 'Ideology and economic policy', sub: 'regulation, and Keynesian against supply-side fiscal policy',
    body: `
      <p class="lede">Ideologies differ over government’s role in <b>regulating the marketplace</b>: liberals favor more regulation, conservatives fewer, libertarians little or none beyond protecting property rights and voluntary trade.</p>
      <p>The minimum wage is the usual example. Liberals tend to favor raising it to lift low-wage workers; conservatives and libertarians tend to oppose it as a cost that leads employers to hire fewer people. So with the estate (inheritance) tax: liberals defend it as limiting inherited inequality; conservatives call it a “death tax” on saving and family businesses.</p>
      <p><b>Fiscal policy</b>, taxing and spending, is made by Congress and the president. Two positions:</p>
      <ul>
        <li><b>Keynesian</b> (after John Maynard Keynes): in a slump, government should raise spending or cut taxes to boost demand, even by borrowing. Each dollar spent becomes someone’s income, part of which is spent again. In the figure (hypothetical), ${f1(R[0])} of spending becomes ${R.slice(1).map(f1).join(', then ')}: the rounds shrink but add up, toward ${M.FIS.inject} × ${M.MULT} = ${M.FIS.inject * M.MULT}. The 2009 American Recovery and Reinvestment Act, spending and tax cuts estimated at $787 billion when passed (the Congressional Budget Office later put it at about $830 billion), was Keynesian. Liberals usually favor this approach.</li>
        <li><b>Supply-side</b>: cut tax rates, especially on income and investment, and regulations, so people work, save and invest more; the economy’s capacity grows (the red stack). Supporters argue growth can replace much of the lost revenue. Ronald Reagan’s Economic Recovery Tax Act of 1981 cut the top income tax rate from 70% to 50%. Conservatives usually favor this approach.</li>
      </ul>
      <p>Both are fiscal policy: the difference is whether to work through <i>demand</i> or through <i>incentives to produce</i>.</p>`,
    cam: { target: [ST.fiscal, -1.0, 0.3], az: -4, el: 28, dist: 50 }, lit: 'supply', look: {}, scene: 'fiscal',
    fig: 'Two theories of fiscal policy',
  },
  {
    kicker: '4.9', title: 'Monetary policy and the Fed', sub: 'interest rates, set by an independent agency',
    body: `
      <p class="lede"><b>Monetary policy</b> is action by the Federal Reserve to influence interest rates, which affect broader economic conditions.</p>
      <p>The <b>Federal Reserve</b> (the Fed) is the nation’s central bank, created by Congress in the Federal Reserve Act of 1913. It is an <b>independent agency</b>: its seven governors are appointed by the president and confirmed by the Senate to 14-year terms, and its decisions do not need the approval of Congress or the president. By law it seeks <b>maximum employment</b> and <b>stable prices</b> (the statute adds moderate long-term interest rates).</p>
      <p>Its Federal Open Market Committee sets a target for the <b>federal funds rate</b>, the rate banks charge one another overnight; other interest rates follow it.</p>
      <ul>
        <li><b>Lower the target</b> (in a recession): loans for homes, cars and machines get cheaper, borrowing and spending rise, and so does employment. In the figure (hypothetical), the target falls from ${M.FED.hi}% to ${M.FED.lo}% and loans flow faster.</li>
        <li><b>Raise the target</b> (when inflation is too high): borrowing slows, and so do spending and prices.</li>
      </ul>
      <p>Today the Fed steers rates mainly by the interest it pays on banks’ reserves, with open market operations (buying and selling government bonds) and the discount rate. Reserve requirements, a tool in older textbooks, have been 0% since March 2020.</p>
      <p>Keep the two apart on the exam: <b>fiscal</b> policy is Congress and the president, taxing and spending; <b>monetary</b> policy is the Fed, interest rates. Insulating the Fed from elections lets it make unpopular choices, such as raising rates before an election, but critics ask whether unelected officials should hold so much power.</p>`,
    cam: { target: [ST.fed, -0.6, 0], az: -4, el: 12, dist: 38 }, lit: 'rate', look: {}, scene: 'fed',
    fig: 'The Fed moves rates; borrowing follows',
  },
  {
    kicker: '4.10', title: 'Ideology and social policy', sub: 'which government, if any, should act?',
    body: `
      <p class="lede">On social issues such as education and public health, ideologies differ over how much government should act, and <i>which</i> government.</p>
      <ul>
        <li><b>Liberal</b> ideologies generally favor more national government involvement, with less left to the states: national standards and national funding.</li>
        <li><b>Conservative</b> ideologies generally favor less national involvement, with more left to the states, which are closer to the people and can try different approaches.</li>
        <li><b>Libertarian</b> ideologies generally favor little national or state involvement, except to protect private property or individual liberty.</li>
      </ul>
      <p>The figure divides ${M.LV.tokens} shares of responsibility for education and public health among the three views (a stylized split):</p>
      ${splitTable}
      <p>Policy trends reflect which perspective is winning in the parties. The No Child Left Behind Act (2002) expanded the federal role in schools with national testing rules; the Every Student Succeeds Act (2015) returned much of that authority to the states. The Affordable Care Act (2010) widened the national role in health insurance.</p>
      <p>Courts often decide which level acts. <i>Zelman v. Simmons-Harris</i> (2002) upheld Cleveland’s school vouchers, usable at religious schools. <i>Obergefell v. Hodges</i> (2015) replaced differing state marriage laws with a national right to same-sex marriage. <b>Privacy and individual liberty</b>: <i>Roe v. Wade</i> (1973) read a right to privacy into the Fourteenth Amendment’s liberty to protect abortion, and <i>Planned Parenthood v. Casey</i> (1992) kept its core. Both were overruled by <i>Dobbs v. Jackson Women’s Health Organization</i> (2022), which returned abortion policy to the states and their elected representatives.</p>`,
    cam: { target: [ST.levels, -0.8, 0.4], az: -4, el: 18, dist: 38 }, lit: 'tokens', look: {}, scene: 'levels',
    fig: 'National, state, or neither',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const pollFacts = key => s => { const { k } = M.pollAt(M.clk(s, key)), p = M.PHAT[key][k]; return [['sample', `${k + 1} of ${M.POLL.k}`], ['n', `${M.POLL.n}`], ['p̂', pc(p)], ['interval', `${f1(p - E)} to ${f1(p + E)}%`], ['true share', pc(T)]]; };
const mkt = s => M.mktAt(M.clk(s, 'market'));
const socW = (key) => s => { const age = M.socAge(M.clk(s, 'social')); return [['age', `${Math.round(age)}`], ['influence now', `${Math.round(100 * M.weight(key, age))}%`]]; };
const yr = s => M.cohYear(M.clk(s, 'cohort'));
const ideoFacts = g => () => { const v = M.VOTERS.filter(x => x.g === g || (g === 'mod' && x.g === 'com')); return [['voters', `${v.length}`], ...M.ISSUES.map((I, k) => [I.q, `${Math.round(100 * v.filter(x => M.yes(x, k)).length / v.length)}% yes`])]; };
const fis = s => M.fisAt(M.clk(s, 'fiscal'));
const rate = s => M.fedRate(M.clk(s, 'fed'));
const lv = s => M.SPLIT[M.lvAt(M.clk(s, 'levels')).k];
export const PLATES = {
  electorate: { text: `A hypothetical electorate of ${M.N_POP.toLocaleString('en-US')} voters, one ball each (in a real poll, each would stand for many thousands). Red approve. Approval runs higher on the left than on the right.`, facts: () => [['voters', M.N_POP.toLocaleString('en-US')], ['approve', pc(T)]] },
  draw: { text: `A simple random sample: ${M.POLL.n} voters, every voter equally likely to be picked each time. Sorted in the tray, approvers first, so the red part’s width is the sample’s share.`, facts: pollFacts('sample') },
  estimates: { text: `Each sample’s estimate, one dot per sample. The blue band is the true share ± the margin of error; about 95% of random samples land in it.`, facts: () => [['samples', `${M.POLL.k}`], ['in the band', `${M.HITS.sample}`], ['margin', `±${f1(E)} points`]] },
  optin_pop: { text: 'The same electorate. Approval is lower among the voters on the right, who are the ones an opt-in poll hears from.', facts: () => [['approve, all', pc(T)], ['approve, reached', pc(M.OPTIN_P)]] },
  reach: { text: `The voters an opt-in online poll reaches: the ${M.POP.reach} right-hand columns. Everyone else has no chance of being asked.`, facts: () => [['reached', `${M.POP.reach * M.POP.rows} of ${M.N_POP}`], ['their approval', pc(M.OPTIN_P)]] },
  optin_draw: { text: `${M.POLL.n} answers, all from the reached columns. A large sample from the wrong place.`, facts: pollFacts('bias') },
  optin_est: { text: 'The opt-in estimates cluster tightly, far from the truth: bias. Their spread is small, so the margin of error looks reassuring, but it measures only chance, not who was left out.', facts: () => [['average estimate', pc(PB.reduce((a, b) => a + b) / PB.length)], ['truth', pc(T)], ['in the band', `${M.HITS.bias} of ${M.POLL.k}`]] },
  roof: { text: 'Views of the role of government rest on shared core values; different readings of the same values lead to different views.', facts: () => [['core values', M.VALUES.map(v => v.name).join(', ')]] },
  ...Object.fromEntries(M.VALUES.map(v => [v.key, { text: `${v.name}: ${v.def}.`, facts: () => [] }])),
  bakeryA: { text: 'Bakery A, in its own interest, tries a higher price. Buyers leave for B, so A cuts its price to match: competition, not an order from government, sets the price.', facts: s => [['A’s price', `$${mkt(s).pA.toFixed(2)}`], ['buyers at A', `${Math.round(mkt(s).nA)}`]] },
  bakeryB: { text: 'Bakery B sells at the going price. Its competition is what disciplines A.', facts: s => [['B’s price', `$${mkt(s).pB.toFixed(2)}`], ['buyers at B', `${M.MKT.buyers - Math.round(mkt(s).nA)}`]] },
  buyers: { text: 'Each buyer, in their own interest, goes where bread is cheaper. Together they move the bakers more surely than a rule would.', facts: s => [['at A', `${Math.round(mkt(s).nA)}`], ['at B', `${M.MKT.buyers - Math.round(mkt(s).nA)}`]] },
  person: { text: 'One person growing up. The messages that reach them are the raw material of their political beliefs.', facts: s => [['age', `${Math.round(M.socAge(M.clk(s, 'social')))}`]] },
  family: { text: 'Family: the first agent of socialization and usually the strongest, especially for party identification.', facts: socW('family') },
  school: { text: 'School: civics classes, the Pledge, elections for class officers; strongest in the school years.', facts: socW('school') },
  peers: { text: 'Peers: friends and co-workers, rising in adolescence and adulthood.', facts: socW('peers') },
  civic: { text: 'Social environments, including civic and religious organizations: congregations, scouts, unions, clubs.', facts: socW('civic') },
  media: { text: 'Media: news, entertainment and social media, chosen more and more to match one’s views.', facts: socW('media') },
  events: { text: 'Major events and the wider world: a war, an attack, a scandal; and through globalization, the values of other countries.', facts: socW('events') },
  cohortA: { text: `The generation born in ${M.COH.A} (hypothetical). The event comes when they are ${M.COH.event - M.COH.A}: their views dip and recover. Their slow rise with age is a life-cycle effect.`, facts: s => { const a = Math.min(yr(s) - M.COH.A, 80); return [['age', `${Math.round(a)}`], ['conservative', pc(M.cohA(a))]]; } },
  cohortB: { text: `The generation born in ${M.COH.B} (hypothetical). The event comes when they are ${M.COH.event - M.COH.B} and leaves them ${M.COH.shift} points lower for life: a generational effect.`, facts: s => { const a = yr(s) - M.COH.B; return a < 18 ? [['age', `${Math.round(a)}`]] : [['age', `${Math.round(a)}`], ['conservative', pc(M.cohB(a))], ['born ' + M.COH.A + ' at that age', pc(M.cohA(a))]]; } },
  trustline: { text: 'Share trusting the government in Washington to do what is right just about always or most of the time. American National Election Studies 1958–2012; Pew Research Center 2013–2025.', facts: s => { const x = M.trustX(M.clk(s, 'trust')); return [['year', `${Math.floor(x)}`], ['trust', `${Math.round(M.trustAt(x))}%`], ['peak', `${M.TRUST_PEAK.v}% in ${M.TRUST_PEAK.year}`], ['latest', `${M.TRUST_LAST.v}%, ${M.TRUST_LAST.when}`]]; } },
  flags: { text: 'Events that moved trust: the Vietnam War, Watergate, the September 11 attacks, the 2008 financial crisis.', facts: () => M.EVENTS.map(e => [e.name, `${Math.floor(e.x)}`]) },
  gallup: { text: 'A rally around the flag: weeks after the September 11 attacks, trust jumped to its highest level in decades.', facts: () => [['Gallup', `${M.GALLUP_2001.v}%, ${M.GALLUP_2001.when}`], ['NES, 2000', `${trust(2000)}%`], ['NES, 2002', `${trust(2002)}%`]] },
  moecurve: { text: 'The 95% margin of error of a percentage from a random sample, at its largest (a 50–50 split): 1.96·√(0.25/n), close to 1/√n.', facts: s => { const n = M.moeN(M.clk(s, 'moe')); return [['n', n.toLocaleString('en-US')], ['margin', `±${f1(M.moe(n))} points`]]; } },
  tower: { text: 'The sample, one slab per 100 respondents.', facts: s => [['respondents', M.moeN(M.clk(s, 'moe')).toLocaleString('en-US')]] },
  interval: { text: `A hypothetical result of ${M.MOEN.phat}%, plus and minus the margin of error: the range the true value probably lies in.`, facts: s => { const e = M.moe(M.moeN(M.clk(s, 'moe'))); return [['interval', `${f1(M.MOEN.phat - e)}% to ${f1(M.MOEN.phat + e)}%`]]; } },
  card: { text: 'Two wordings of one spending question. Specific, neutral wording makes a poll more precise; loaded words move answers.', facts: s => [['now asking', M.wordAt(M.clk(s, 'wording')) < 0.5 ? '“assistance to the poor”' : '“welfare”']] },
  toolittle: { text: 'Those who say too little is spent.', facts: s => [['too little', `${M.wordAt(M.clk(s, 'wording')) < 0.5 ? W.yesA : W.yesB} of ${W.n}`]] },
  other: { text: 'Those who say about right, or too much.', facts: s => [['other', `${W.n - (M.wordAt(M.clk(s, 'wording')) < 0.5 ? W.yesA : W.yesB)} of ${W.n}`]] },
  liberal: { text: 'Liberals: more government in the economy, less in personal life.', facts: ideoFacts('lib') },
  conservative: { text: 'Conservatives: less government in the economy, more support for traditional values and order.', facts: ideoFacts('con') },
  libertarian: { text: 'Libertarians: little government in the economy or in personal life.', facts: ideoFacts('lbt') },
  moderate: { text: 'Moderates, near the center on both, and those who want more government in both (sometimes called communitarians or populists).', facts: ideoFacts('mod') },
  dem: { text: 'Democratic Party platforms generally align more closely with liberal positions.', facts: () => [] },
  rep: { text: 'Republican Party platforms generally align more closely with conservative positions.', facts: () => [] },
  young: { text: 'Citizens under 30 (hypothetical), leaning liberal. Their turnout swings; when they stay home, policy moves away from them.', facts: s => [['turnout', `${Math.round(100 * M.youngTurnout(M.clk(s, 'turnout')))}%`]] },
  old: { text: 'Citizens 65 and over (hypothetical), leaning conservative, voting at a steady high rate.', facts: () => [['turnout', `${Math.round(100 * M.TO.old)}%`]] },
  policy: { text: 'Policy follows the average position of those who vote, not of all citizens.', facts: s => [['policy', M.policyAt(M.youngTurnout(M.clk(s, 'turnout'))).toFixed(2)], ['all citizens', M.ALL_MEAN.toFixed(2)], ['scale', '−1 liberal … 1 conservative']] },
  keynes: { text: `Keynesian fiscal policy: government spending (or tax cuts for consumers) starts rounds of spending. With ${M.FIS.mpc * 100}% of each round re-spent, the rounds add up to ${M.MULT} times the first.`, facts: s => { const a = fis(s); return [['round', `${a.lap + 1}`], ['this round', f1(R[a.lap])], ['total so far', f1(M.spentBy(a.t))], ['in the end', `${M.FIS.inject * M.MULT}`]]; } },
  supply: { text: 'Supply-side fiscal policy: lower tax rates leave more to save and invest; new capital raises what the economy can produce.', facts: s => [['rounds of investment', `${Math.min(Math.floor(fis(s).t + 0.001), M.FIS.laps)}`]] },
  fomc: { text: 'The Federal Reserve, an independent agency. Its Federal Open Market Committee sets the target for the federal funds rate, seeking maximum employment and stable prices.', facts: () => [['created', 'Federal Reserve Act, 1913'], ['governors', '7, for 14-year terms']] },
  rate: { text: 'The target rate (hypothetical values). Lowered to fight a recession, raised to fight inflation.', facts: s => [['target', `${rate(s).toFixed(2)}%`]] },
  bank: { text: 'Banks borrow and lend at rates that follow the Fed’s target.', facts: s => [['target', `${rate(s).toFixed(2)}%`]] },
  economy: { text: 'Households and firms borrow to buy homes, cars and equipment. Cheaper credit, more borrowing and spending.', facts: s => [['borrowing', `${Math.round(100 * M.flow(rate(s)))}% of its fastest`]] },
  loans: { text: 'Loans flowing out: thick when rates are low, thin when they are high.', facts: s => [['borrowing', `${Math.round(100 * M.flow(rate(s)))}% of its fastest`]] },
  national: { text: 'The national government: Congress, the president, federal agencies such as the Department of Education.', facts: s => [['shares now', `${lv(s).n[0]} of ${M.LV.tokens}`]] },
  states: { text: 'The 50 states, which run most schools and public-health departments.', facts: s => [['shares now', `${lv(s).n[1]} of ${M.LV.tokens}`]] },
  private: { text: 'Individuals, families and markets: left to private choice, with government protecting property and liberty.', facts: s => [['shares now', `${lv(s).n[2]} of ${M.LV.tokens}`]] },
  tokens: { text: 'Shares of responsibility for education and public health, moved as the view changes (a stylized split).', facts: s => [['view', lv(s).name], ['national · states · private', lv(s).n.join(' · ')]] },
};
