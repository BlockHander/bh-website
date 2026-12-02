// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. One page per topic of the College Board's Period 9 (1980–present). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const [E80, E84] = M.ELECTIONS;
const mn = x => `${x.toFixed(1)} million`;
const n0 = x => Math.round(x).toLocaleString('en-US');
const bn = x => `$${n0(x)} billion`;
const tr = x => `$${(x / 1000).toFixed(2)} trillion`;
const debt = y => M.DEBT.find(d => d[0] === y)[1];
const at = (S, y) => S.find(d => d[0] === y)[1];
const F = y => M.FOREIGN.find(d => d[0] === y);
const H = y => M.HISPANIC.find(d => d[0] === y);
const seat = (st, k) => M.SEATS[st][k];
const ch = st => { const d = seat(st, 4) - seat(st, 0); return `${d > 0 ? '+' : '−'}${Math.abs(d)}`; };
const yearOf = c => Math.floor(c);
const month = t => { const y = Math.floor(t), m = Math.min(11, Math.floor((t - y) * 12)); return `${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m]} ${y}`; };
const day = d => { const [y, m, dd] = d.split('-').map(Number); return `${dd} ${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][m - 1]} ${y}`; };

export const PAGES = [
  {
    kicker: 'Period 9', title: 'Conservatism and a global age', sub: '1980–present',
    body: `
      <p class="lede">After 1980 a conservative movement won the White House and changed the terms of American politics; the Cold War ended; and a digital, global economy and new waves of immigration remade American work and society.</p>
      <p><b>The context.</b> By 1980 many Americans had lost faith in the federal government’s ability to solve problems. The Vietnam War, the Watergate scandal, the stagflation and oil shocks of the 1970s, and the Iran hostage crisis (1979–1981) all eroded trust. At the same time, a <b>New Right</b> had been organizing since Barry Goldwater’s campaign of 1964: free-market conservatives, anticommunists, and religious conservatives alarmed by the social changes of the 1960s and 1970s.</p>
      <p>The period’s three key concepts:</p>
      <table class="data">
        <tr><th></th><th>key concept</th><th>topics</th></tr>
        <tr><td>9.1</td><td>A newly ascendant conservative movement achieved several political and policy goals in the 1980s and continued to shape public debate.</td><td>9.2</td></tr>
        <tr><td>9.2</td><td>Technological, economic and demographic change: computers and the internet, a service economy, the Sun Belt’s rise, immigration from Latin America and Asia.</td><td>9.4, 9.5</td></tr>
        <tr><td>9.3</td><td>The end of the Cold War and new challenges forced the nation to redefine its foreign policy: interventions after 1991, and the war on terrorism after 11 September 2001.</td><td>9.3, 9.6</td></tr>
      </table>
      <p>It connects back to earlier periods: the Great Society (8.9) set up the programs conservatives would attack; détente (8.2) preceded the Cold War’s end; the immigration law of 1965 (8.9) opened the way for immigration from Asia and Latin America; the environmental laws of the 1970s framed later debates about climate.</p>
      <p>The figure is the world from ${M.COVER.from} to ${M.COVER.to}. The Soviet Union and its satellites in Eastern Europe (blue) sink away between 1989 and 1991, leaving the United States (red) the one superpower. Red links reach out from it as trade agreements, investment and the internet tie the world’s economies together.</p>`,
    cam: { target: [ST.cover, 0, 2.0], az: 0, el: 58, dist: 86 }, lit: 'bloc', look: {}, scene: 'cover',
    fig: 'The world, 1980–2020',
  },
  {
    kicker: '9.2', title: 'Reagan and conservatism', sub: 'the New Right in power, and the debates after',
    body: `
      <p class="lede">Ronald Reagan’s election in 1980 let conservatives cut taxes and continue deregulation, though much of the government they criticized stayed in place because voters wanted it.</p>
      <p><b>The New Right.</b> Its roots: William F. Buckley’s <i>National Review</i> (1955); Milton Friedman’s free-market economics; Phyllis Schlafly’s campaign that stopped the Equal Rights Amendment; the tax revolt of California’s Proposition 13 (1978); and the <b>Religious Right</b>, evangelical and other religious conservatives organized in groups such as Jerry Falwell’s <b>Moral Majority</b> (1979) and Focus on the Family (1977), who opposed abortion after <i>Roe v. Wade</i> and wanted traditional family values in public life.</p>
      <p><b>1980.</b> Reagan beat Jimmy Carter ${E80.ev[0]} electoral votes to ${E80.ev[1]}, carrying ${E80.states[0]} states; Republicans took the Senate. His coalition joined business conservatives, the Religious Right, white Southerners and the “Reagan Democrats”, blue-collar voters who had left the party of the New Deal. In his inaugural address he said that “${M.REAGAN.quote}.”</p>
      <p><b>Reaganomics.</b> <b>Supply-side economics</b> held that lower taxes would spur investment and growth. The Economic Recovery Tax Act of 1981 cut the top income-tax rate from ${M.topRate(1980)}% to ${M.topRate(1982)}%; the Tax Reform Act of 1986 brought it to ${M.topRate(1988)}%. Reagan continued the <b>deregulation</b> begun under Carter (airlines, trucking) and fired striking air-traffic controllers (PATCO, 1981), a blow to organized labor. With tax cuts and a defense buildup, the gross federal debt grew from ${tr(debt(1980))} (1980) to ${tr(debt(1989))} (1989).</p>
      <p><b>The limits.</b> Conservatives argued that liberal programs such as welfare failed to reduce poverty, but Social Security and Medicare remained popular and largely intact. Reagan moved the courts to the right: Sandra Day O’Connor (1981, the first woman justice), Antonin Scalia, Anthony Kennedy; William Rehnquist became chief justice. In ${E84.year} he won ${E84.states[0]} states and ${E84.ev[0]} electoral votes.</p>
      <p><b>After Reagan.</b> George H. W. Bush (1989–1993) agreed to a tax increase in 1990. Bill Clinton, a “New Democrat”, signed NAFTA and, after Newt Gingrich’s <b>Contract with America</b> gave Republicans the House in 1994 for the first time in forty years, a welfare reform (1996) that replaced AFDC with time-limited aid. Debates went on over free trade, the scope of the <b>social safety net</b> (health care, welfare), and reform of the financial system. So did intense debates over immigration, diversity and affirmative action, gender roles and family structures, and the AIDS crisis, which activists such as ACT UP (1987) pressed the government to confront.</p>
      <table class="data">
        <tr><th>law</th><th>top income-tax rate</th></tr>
        <tr><td>before 1981</td><td>${M.topRate(1980)}%</td></tr>
        <tr><td>Economic Recovery Tax Act, 1981</td><td>${M.topRate(1982)}% (from 1982)</td></tr>
        <tr><td>Tax Reform Act, 1986</td><td>${M.topRate(1988)}% (from 1988)</td></tr>
      </table>`,
    cam: { target: [ST.reagan - 3.2, 2.2, -3.2], az: 0, el: 36, dist: 62 }, lit: 'reaganStates', look: {}, scene: 'reagan',
    fig: 'The elections of 1980 and 1984; Reaganomics',
  },
  {
    kicker: '9.3', title: 'The end of the Cold War', sub: 'from the arms buildup to the Soviet Union’s collapse',
    body: `
      <p class="lede">Reagan opposed communism with speeches, diplomacy, limited military interventions and a buildup of nuclear and conventional arms; then, with Mikhail Gorbachev, he negotiated. Between 1989 and 1991 the Soviet bloc fell apart.</p>
      <p><b>Reagan’s Cold War.</b> He abandoned détente, called the Soviet Union an “evil empire” (1983) and proposed the <b>Strategic Defense Initiative</b> (SDI, “Star Wars”), a missile shield in space. Federal defense spending (in current dollars) rose from ${bn(M.DEFENSE.y1980)} a year (1980) to ${bn(M.DEFENSE.y1989)} (1989). The <b>Reagan Doctrine</b> aided anticommunist forces: the Afghan mujahideen against the Soviet occupation, the Contras against Nicaragua’s Sandinista government. US troops invaded Grenada (1983). In the <b>Iran–Contra affair</b> (revealed 1986), officials secretly sold arms to Iran and sent the profits to the Contras, defying Congress’s Boland Amendment.</p>
      <p><b>Gorbachev.</b> Leader from 1985, he tried to rescue a stagnant Soviet economy with <b>glasnost</b> (openness) and <b>perestroika</b> (restructuring). He and Reagan met at Geneva (1985), Reykjavík (1986) and Washington, where they signed the <b>INF Treaty</b> (1987), the first to eliminate a whole class of nuclear missiles. In Berlin in 1987 Reagan said: “Mr. Gorbachev, tear down this wall!”</p>
      <p><b>1989–1991.</b> Gorbachev would not use force to hold Eastern Europe. Poland’s Solidarity won elections; communist governments fell across the region; on ${day('1989-11-09')} East Germany opened the Berlin Wall. Germany reunified in 1990. The Soviet republics declared independence, and on ${day('1991-12-26')} the USSR dissolved into fifteen states. Historians weigh the causes: American military spending and pressure, Reagan’s diplomacy, and the political changes and economic problems inside the Soviet Union and Eastern Europe all mattered.</p>
      <table class="data">
        <tr><th>year</th><th>event</th></tr>
        ${M.COLD_DATES.map(([y, t]) => `<tr><td>${y}</td><td>${t}</td></tr>`).join('')}
      </table>
      <p><b>After the Cold War.</b> George H. W. Bush spoke of a “new world order”. The US invaded Panama (1989) and led a UN-backed coalition that drove Iraq out of Kuwait in the <b>Persian Gulf War</b> (1991). There were new peacekeeping and military missions in Somalia, Bosnia (the Dayton Accords, 1995) and Kosovo (1999); NATO took in former Warsaw Pact states; Clinton hosted the Israeli–Palestinian <b>Oslo Accords</b> (1993) and promoted trade through APEC. Americans continued to argue about when and how to use American power.</p>`,
    cam: { target: [ST.cold + 1.8, 0.4, 4.8], az: 0, el: 48, dist: 68 }, lit: 'free', look: {}, scene: 'cold',
    fig: 'The Soviet bloc breaks up, 1989–1991',
  },
  {
    kicker: '9.4', title: 'A changing economy', sub: 'computers, the internet, services and global trade',
    body: `
      <p class="lede">Digital technology raised productivity and drew the United States further into the world economy. Jobs moved from manufacturing to services, unions shrank, and wages for the working and middle classes stagnated while inequality grew.</p>
      <p><b>The digital revolution.</b> Computers left the military research labs and big firms for homes and offices: the Apple II (1977) and the IBM PC (1981), Microsoft’s software, then the internet, grown from the Defense Department’s ARPANET. Tim Berners-Lee’s World Wide Web (1991) and the first popular browsers (1993) opened it to everyone. E-commerce, search engines and, after 2007, smartphones and social media transformed daily life, gave people far more access to information, and created new social behaviors and networks. The <b>dot-com</b> boom ended in a crash in 2000.</p>
      <p><b>Globalization.</b> Digital communications let American firms trade, invest and produce around the world. The <b>North American Free Trade Agreement</b> (NAFTA, 1994) removed most trade barriers with Canada and Mexico; the World Trade Organization followed in 1995, and China joined it in 2001. Consumers gained cheaper goods; many factory towns lost their plants, and free trade stayed contested.</p>
      <p><b>Services up, manufacturing down.</b> Manufacturing employment peaked in ${M.MFG_JOBS.peakYear} at ${mn(M.MFG_JOBS.peak / 1000)} jobs and was down to ${mn(M.MFG_JOBS.y2010 / 1000)} by 2010, through automation and competition from imports. Service-providing jobs (health care, retail, finance, education, software) roughly doubled, from ${mn(M.SERV_N[0][1])} in 1980 to ${mn(M.SERV_N[M.SERV_N.length - 1][1])} in 2024. The industrial Northeast and Midwest became the <b>Rust Belt</b>.</p>
      <table class="data">
        <tr><th></th><th>1980s</th><th>2000</th><th>2024</th></tr>
        <tr><td>manufacturing, % of jobs</td><td>${at(M.MFG, 1980)} (1980)</td><td>${at(M.MFG, 2000)}</td><td>${at(M.MFG, 2024)}</td></tr>
        <tr><td>union members, % of workers</td><td>${at(M.UNION, 1983)} (1983)</td><td>${at(M.UNION, 2000)}</td><td>${at(M.UNION, 2024)}</td></tr>
        <tr><td>service-providing, % of jobs</td><td>${at(M.SERV, 1980)} (1980)</td><td>${at(M.SERV, 2000)}</td><td>${at(M.SERV, 2024)}</td></tr>
      </table>
      <p><b>Labor and wages.</b> Union membership fell by half, most of all in private industry, as unionized factory jobs disappeared and employers and laws grew less friendly to organizing. Real wages for working- and middle-class Americans stagnated, while incomes at the top rose fast: a widening gap between rich and poor. Many families kept up only by adding a second earner, often a woman, or by borrowing.</p>
      <p>The figure draws the two shares year by year (sources: the Bureau of Labor Statistics). To the left, a factory sinks with the number of manufacturing jobs and a tower rises with the service sector’s, a window for every three million.</p>`,
    cam: { target: [ST.econ - 2.4, 0.2, 0], az: 0, el: 18, dist: 58 }, lit: 'mfg', look: {}, scene: 'econ',
    fig: 'Manufacturing, services and unions, 1980–2024',
  },
  {
    kicker: '9.5', title: 'Migration and immigration in the 1990s and 2000s', sub: 'the Sun Belt, and newcomers from Latin America and Asia',
    body: `
      <p class="lede">Americans kept moving south and west, and the South and West gained political, economic and cultural weight. Immigration from Latin America and Asia rose dramatically, changing American culture and supplying an important labor force.</p>
      <p><b>The Sun Belt.</b> Jobs in defense, aerospace, energy and technology, air conditioning, lower costs and taxes, and retirees drew people to the South and Southwest: to Houston, Dallas, Atlanta, Phoenix, Las Vegas and Florida, and to California’s Silicon Valley. Atlanta and other Southern cities became centers of business and of popular culture, such as hip-hop. Seats in the House, and so electoral votes, follow population. After each census they moved:</p>
      <table class="data">
        <tr><th>House seats</th>${M.CENSUS.map(y => `<th>${y}</th>`).join('')}<th>change</th></tr>
        ${['TX', 'FL', 'CA', 'AZ', 'NY', 'PA', 'OH', 'IL', 'MI'].map(st => `<tr><td>${st}</td>${M.SEATS[st].map(v => `<td>${v}</td>`).join('')}<td>${ch(st)}</td></tr>`).join('')}
      </table>
      <p>Much of the Sun Belt voted Republican in this period, so its growth added to the political weight of the conservative movement.</p>
      <p><b>The new immigration.</b> The Immigration and Nationality Act of 1965 had ended the national-origins quotas. The foreign-born population grew from ${mn(F(1980)[1])} (${F(1980)[2]}% of Americans) in 1980 to ${mn(F(2000)[1])} (${F(2000)[2]}%) in 2000 and ${mn(F(2022)[1])} (${F(2022)[2]}%) in 2022. Most came from Latin America (Mexico above all, also Central America and the Caribbean) and from Asia (China, India, the Philippines, Vietnam, Korea). Hispanic Americans grew from ${mn(H(1980)[1])} (${H(1980)[2]}%) in 1980 to ${mn(H(2020)[1])} (${H(2020)[2]}%) in 2020; Asian Americans from about ${M.ASIAN[0][1]} million to ${M.ASIAN[1][1]} million (census categories differ).</p>
      <p><b>Laws and debates.</b> The <b>Immigration Reform and Control Act</b> (IRCA, ${M.IRCA.year}) gave legal status to about ${M.IRCA.legalized} million undocumented immigrants and, for the first time, penalized employers who hired workers without papers. The Immigration Act of 1990 raised the number of legal immigrants. California’s Proposition 187 (1994) tried to deny public services to undocumented immigrants and was blocked in court. Americans argued over border security, a path to citizenship, bilingual education and the cost and contribution of immigrants.</p>
      <p><b>Effects.</b> Immigrants worked in farming, construction, services and high technology. Spanish-language television (Univision), food, music and writing such as Amy Tan’s <i>The Joy Luck Club</i> (1989) entered the mainstream, and the stereotype of Asian Americans as a “model minority” hid the diversity of their communities.</p>`,
    cam: { target: [ST.mig - 1.0, 0.4, 0.4], az: 0, el: 52, dist: 56 }, lit: 'gain', look: {}, scene: 'mig',
    fig: 'House seats move to the Sun Belt',
  },
  {
    kicker: '9.6', title: 'Challenges of the 21st century', sub: 'terrorism, war, liberty, energy and a financial crisis',
    body: `
      <p class="lede">After the attacks of 11 September 2001, American foreign policy centered on fighting terrorism, with long and controversial wars in Afghanistan and Iraq. At home the country argued over security and civil liberties, oil and the climate, and how to recover from the worst financial crisis since the 1930s.</p>
      <p><b>9/11.</b> Nineteen hijackers of <b>al-Qaeda</b>, the network of Osama bin Laden, seized four airliners: two struck the World Trade Center in New York, one the Pentagon, and one crashed in Pennsylvania after its passengers fought back. ${n0(M.TERROR.dead911)} people were killed.</p>
      <p><b>The wars.</b> On ${day('2001-10-07')} the US attacked Afghanistan, whose Taliban government sheltered al-Qaeda. On ${day('2003-03-20')} it invaded Iraq, citing weapons of mass destruction that were never found; Saddam Hussein fell, but an insurgency and sectarian war followed. US forces in Iraq peaked at about ${n0(M.TERROR.iraqPeak)} during the 2007 “surge” and left in December 2011. Bin Laden was killed in Pakistan in May 2011. The war in Afghanistan, the longest in American history, reached about ${n0(M.TERROR.afgPeak)} troops in 2010–11 and ended with withdrawal in August 2021 as the Taliban retook the country. ${M.TERROR.iraqDead[0].toUpperCase() + M.TERROR.iraqDead.slice(1)} American service members died in Iraq and ${M.TERROR.afgDead} in Afghanistan, and far more Iraqis and Afghans.</p>
      <p><b>Security and liberty.</b> The <b>USA PATRIOT Act</b> (2001) widened government powers of surveillance; the Department of Homeland Security was created (2002). Indefinite detention at Guantánamo Bay, harsh interrogation methods and abuses at Abu Ghraib (2004), and mass surveillance by the National Security Agency raised questions about civil liberties and human rights, as did prejudice against Muslim and Arab Americans.</p>
      <p><b>Energy and environment.</b> Conflict in the oil-rich Middle East and evidence of climate change fed debates over dependence on fossil fuels and the effect of consumption on the environment: over drilling and fracking, fuel standards and renewable energy, and international agreements on emissions (Kyoto, 1997; Paris, 2015).</p>
      <p><b>The financial crisis.</b> A housing bubble built on risky “subprime” mortgages burst; Lehman Brothers failed in September 2008. Congress passed a ${bn(M.CRISIS.tarp)} bank rescue (TARP) and, in 2009, a ${bn(M.CRISIS.arra)} stimulus. The <b>Great Recession</b> ran from ${M.CRISIS.recession[0]} to ${M.CRISIS.recession[1]}; unemployment peaked at ${M.CRISIS.peak.toFixed(1)}% in ${M.CRISIS.peakMonth}. The Dodd–Frank Act (2010) tightened financial regulation. In 2020 the COVID-19 pandemic briefly sent unemployment up again.</p>
      <p>Despite these challenges the United States remained the world’s leading power, with its largest economy and military.</p>`,
    cam: { target: [ST.war + 1.2, 2.6, -3.0], az: 0, el: 32, dist: 68 }, lit: 'afghan', look: {}, scene: 'war',
    fig: 'The war on terrorism; the Great Recession',
  },
  {
    kicker: '9.7', title: 'Causation in Period 9', sub: 'what changed after 1980, and what caused it',
    body: `
      <p class="lede">The period’s skill is causation: explaining the causes and effects of change and weighing which mattered most. The College Board’s question for it: how significant were the effects of change after 1980 on American national identity?</p>
      <p>On the line, each event rises in its year (red politics, blue the world, gray the economy and society), and ink arcs join causes to their effects.</p>
      <table class="data">
        <tr><th>cause</th><th>effect</th></tr>
        <tr><td>loss of trust in government in the 1970s; the New Right’s organizing</td><td>Reagan’s election (1980); tax cuts and deregulation</td></tr>
        <tr><td>the arms buildup; Gorbachev’s reforms; Soviet economic failure; Eastern Europeans’ revolts</td><td>the end of the Cold War (1989–1991)</td></tr>
        <tr><td>the end of the Cold War</td><td>new interventions (Gulf War, Bosnia, Kosovo); debates over American power</td></tr>
        <tr><td>computers and the internet; free trade (NAFTA, the WTO)</td><td>a service economy; fewer factory and union jobs; stagnant wages, rising inequality</td></tr>
        <tr><td>the 1965 immigration law; jobs and the economies of Latin America and Asia</td><td>a more diverse nation; debates over immigration policy</td></tr>
        <tr><td>jobs and climate in the South and West</td><td>the Sun Belt’s growth and political weight</td></tr>
        <tr><td>the 9/11 attacks</td><td>wars in Afghanistan and Iraq; the Patriot Act and Homeland Security; debates over liberty</td></tr>
        <tr><td>the housing bubble and risky lending</td><td>the 2008 crisis and Great Recession; bank rescue, stimulus, Dodd–Frank</td></tr>
      </table>
      <p><b>Building an argument.</b> A strong answer weighs causes rather than listing them. Was the Cold War won by American pressure, or did the Soviet system collapse from within? Was the decline of manufacturing caused more by trade or by technology? Did the conservative movement shrink government, or mostly shift its priorities? Evidence can support more than one answer: corroborate, qualify or modify a claim with evidence that cuts the other way.</p>
      <p><b>Continuity and change.</b> Debates over the size of government, immigration, and America’s role in the world ran from the earliest periods of the course to the present. What changed was their setting: a single superpower, a digital and global economy, and a population more diverse than ever. Elections registered the change: in 2008 Americans elected Barack Obama, the first African American president.</p>`,
    cam: { target: [ST.cause - 1.0, 0.6, -3.6], az: 0, el: 60, dist: 84 }, lit: 'causes', look: {}, scene: 'cause',
    fig: 'Period 9 on one line',
  },
];

const ev = s => M.electionAt(M.reaganYear(s.c));
const cy = s => M.coldYear(s.c), wy = s => M.warYear(s.c), ey = s => M.econYear(s.c);

export const PLATES = {
  // cover
  world: { text: 'The world as hex tiles of paper relief. Its year runs from 1980 to 2020.', facts: s => [['year', `${yearOf(M.coverYear(s.c))}`], ['superpowers', M.coverYear(s.c) < M.WALL.soviet ? '2' : '1']] },
  usa: { text: 'The United States: after 1991 the world’s only superpower, with its largest economy and military.', facts: () => [['foreign-born, 1980', `${F(1980)[2]}%`], ['foreign-born, 2022', `${F(2022)[2]}%`]] },
  bloc: { text: 'The Soviet Union and its Warsaw Pact satellites. Between June 1989 and December 1991 each country’s communist government fell or its republic declared independence.', facts: s => { const y = M.coverYear(s.c), b = M.lastBreak(y); return [['broken away', `${M.leftBy(y)} of ${M.leftBy(3000)}`], ['latest', b ? `${M.nameOf(b.country)}, ${month(b.t)}` : 'none yet']]; } },
  links: { text: 'Links of a global economy: trade with Japan in the 1980s, the World Wide Web from CERN (1991), NAFTA (1994), software and services from India, and China’s entry into the World Trade Organization (2001). The red beads are goods, money and data on the move.', facts: s => [['year', `${yearOf(M.coverYear(s.c))}`], ['NAFTA', '1994'], ['WTO', '1995; China joins 2001']] },
  // 9.2
  us80: { text: 'The lower 48 states, each raised in the color of the candidate who carried it. Returns come in from the east as polls close.', facts: s => { const e = ev(s); return [['election', `${e.year}`], ['electoral votes', `${e.r} ${e.ev[0]}, ${e.d} ${e.ev[1]}`], ['popular vote', `${e.pop[0]}% to ${e.pop[1]}%${e.third ? `; ${e.third[0]} ${e.third[1]}%` : ''}`]]; } },
  reaganStates: { text: 'States Reagan carried. In 1980 he took all but six states and DC; in 1984, all but Minnesota, the home state of his opponent Walter Mondale, and DC.', facts: s => { const e = ev(s); return [['election', `${e.year}`], ['states', `${e.states[0]}`], ['electoral votes', `${e.ev[0]}`]]; } },
  demStates: { text: 'States his Democratic opponent carried: Jimmy Carter in 1980 (Georgia, Minnesota, Maryland, West Virginia, Rhode Island, Hawaii), Walter Mondale in 1984 (Minnesota). Each also won DC.', facts: s => { const e = ev(s); return [['election', `${e.year}`], ['candidate', e.d], ['electoral votes', `${e.ev[1]}`]]; } },
  taxRate: { text: 'The top federal income-tax rate, the rate paid on the highest bracket of income. Supply-side economics held that cutting it would spur investment. The posts mark the two laws as they were signed.', facts: s => [['year', `${yearOf(M.reaganYear(s.c))}`], ['top rate', `${M.topRate(M.reaganYear(s.c))}%`], ['laws', 'ERTA 1981; Tax Reform Act 1986']] },
  debt: { text: 'Gross federal debt at the end of each fiscal year. Tax cuts and higher defense spending, with domestic programs largely intact, brought large deficits.', facts: s => { const y = Math.min(M.reaganYear(s.c), 1989); return [['year', `${yearOf(y)}`], ['debt', tr(M.debtAt(y))], ['deficit 1980 → 1986', `${bn(M.DEFICIT.y1980)} → ${bn(M.DEFICIT.peak)}`]]; } },
  // 9.3
  europe: { text: 'Europe and the western Soviet Union. The map runs from the Polish election of June 1989 to the Soviet Union’s end in December 1991.', facts: s => [['date', month(cy(s))]] },
  bloc89: { text: 'The Soviet bloc: the Soviet republics and the Warsaw Pact states of Eastern Europe, under communist rule backed by Moscow.', facts: s => [['date', month(cy(s))], ['still in the bloc', `${M.leftBy(3000) - M.leftBy(cy(s))} of ${M.leftBy(3000)}`]] },
  free: { text: 'Countries that have broken away: their communist governments fell in 1989, and the Soviet republics declared independence in 1990–1991.', facts: s => { const b = M.lastBreak(cy(s)); return [['broken away', `${M.leftBy(cy(s))} of ${M.leftBy(3000)}`], ['latest', b ? `${M.nameOf(b.country)}: ${b.what}` : 'none yet'], ['when', b ? day(b.date) : '']]; } },
  wall: { text: 'The Berlin Wall: concrete segments topped by a round pipe, a death strip, watchtowers and an inner wall, with the Brandenburg Gate stranded in the strip (where Reagan said “Tear down this wall!” in 1987). It cut West Berlin off from East Germany from 1961; on the night of 9 November 1989 its crossings were opened, and through 1990 it was torn down.', facts: s => [['built', `${M.WALL.built}`], ['opened', day('1989-11-09')], ['people killed at it', `at least ${M.WALL.dead}`], ['date', month(cy(s))]] },
  east: { text: 'East Berliners. After a confused announcement on 9 November 1989, crowds gathered at the crossings until the guards let them through.', facts: () => [['night of', day('1989-11-09')]] },
  west: { text: 'West Berliners, who met the crowds coming through and climbed on the Wall.', facts: () => [['Germany reunified', day('1990-10-03')]] },
  // 9.4
  jobsBoard: { text: 'Shares of jobs, year by year, from the Bureau of Labor Statistics.', facts: s => [['year', `${yearOf(ey(s))}`]] },
  mfg: { text: 'Manufacturing: its share of nonfarm jobs (the curve) and the number of jobs (the factory). Automation and imports cut factory jobs; output itself kept growing.', facts: s => [['year', `${yearOf(ey(s))}`], ['share of jobs', `${M.lerpSeries(M.MFG, ey(s)).toFixed(1)}%`], ['jobs', mn(M.lerpSeries(M.MFG_N, ey(s)))]] },
  union: { text: 'Union members as a share of wage and salary workers (the series begins in 1983).', facts: s => { const y = Math.max(ey(s), 1983); return [['year', `${yearOf(y)}`], ['union members', `${M.lerpSeries(M.UNION, y).toFixed(1)}%`]]; } },
  milestones: { text: 'Milestones of technology and trade.', facts: () => M.MILESTONES.map(([y, n]) => [n, `${y}`]) },
  jobs: { text: `The factory sinks with the number of manufacturing jobs; the tower rises with service-providing jobs. Each figure in front stands for ${M.JOBS_PER_FIGURE} million jobs.`, facts: s => [['manufacturing', mn(M.lerpSeries(M.MFG_N, ey(s)))], ['services', mn(M.lerpSeries(M.SERV_N, ey(s)))]] },
  services: { text: 'Service-providing jobs: retail, health care, education, finance, government, software and more. One window for every three million.', facts: s => [['year', `${yearOf(ey(s))}`], ['jobs', mn(M.lerpSeries(M.SERV_N, ey(s)))], ['share of jobs', `${M.lerpSeries(M.SERV, ey(s)).toFixed(1)}%`]] },
  // 9.5
  us: { text: 'The United States after each census, 1990 to 2020: each state raised by the House seats it has gained (red) or lost (blue) since the 1980 census.', facts: s => [['census', `${M.CENSUS[Math.min(4, Math.round(M.migK(s.c)))]}`], ['seats moved since 1980', `${M.movedBy(Math.round(M.migK(s.c)))}`]] },
  gain: { text: 'States gaining House seats: the Sun Belt of the South and West.', facts: s => { const k = Math.round(M.migK(s.c)); return ['TX', 'FL', 'CA', 'AZ', 'GA'].map(st => [st, `${M.SEATS[st][k]} seats (${M.SEATS[st][k] - M.SEATS[st][0] >= 0 ? '+' : '−'}${Math.abs(M.SEATS[st][k] - M.SEATS[st][0])})`]); } },
  loss: { text: 'States losing House seats: the Northeast and the industrial Midwest.', facts: s => { const k = Math.round(M.migK(s.c)); return ['NY', 'PA', 'OH', 'IL', 'MI'].map(st => [st, `${M.SEATS[st][k]} seats (−${M.SEATS[st][0] - M.SEATS[st][k]})`]); } },
  migrants: { text: 'People on the move: immigrants from Mexico, Central America and the Caribbean (north across the border and the straits) and from Asia (across the Pacific), and Americans moving from the Rust Belt and Northeast to the Sun Belt (gray).', facts: () => [['foreign-born, 1980', `${mn(F(1980)[1])} (${F(1980)[2]}%)`], ['foreign-born, 2000', `${mn(F(2000)[1])} (${F(2000)[2]}%)`], ['foreign-born, 2022', `${mn(F(2022)[1])} (${F(2022)[2]}%)`]] },
  // 9.6
  warmap: { text: 'From New York and Washington, attacked on 11 September 2001, to Afghanistan and Iraq.', facts: s => [['date', month(wy(s))]] },
  afghan: { text: 'The war in Afghanistan: from October 2001 against al-Qaeda and the Taliban government that sheltered it; the longest war in American history. The force grows and shrinks with US troop levels. The pin in Pakistan is Abbottabad, where US forces killed Osama bin Laden in May 2011.', facts: () => [['began', day('2001-10-07')], ['peak', `about ${n0(M.TERROR.afgPeak)} US troops (2010–11)`], ['US deaths', M.TERROR.afgDead], ['ended', day('2021-08-30')]] },
  iraq: { text: 'The Iraq War: an invasion in March 2003 that overthrew Saddam Hussein, then years of insurgency. The force grows and shrinks with US troop levels.', facts: () => [['began', day('2003-03-20')], ['peak', `about ${n0(M.TERROR.iraqPeak)} US troops (2007)`], ['US deaths', M.TERROR.iraqDead], ['US forces out', day('2011-12-18')]] },
  unemp: { text: 'The unemployment rate, annual averages. The Great Recession followed the bursting of the housing bubble; the spike in 2020 is the COVID-19 pandemic. Posts mark the failure of Lehman Brothers and the national emergency over COVID-19.', facts: s => { const y = Math.min(Math.max(wy(s), 2000.5), 2021.5); return [['year', `${yearOf(y)}`], ['unemployment', `${M.unempAt(y).toFixed(1)}%`], ['monthly peak', `${M.CRISIS.peak.toFixed(1)}%, ${M.CRISIS.peakMonth}`]]; } },
  // 9.7
  line: { text: 'Period 9 on one line: each event rises in its year.', facts: s => [['year', `${yearOf(M.causeYear(s.c))}`]] },
  presidents: { text: 'Presidents of the period on the line.', facts: () => M.PRESIDENTS.map(([a, b, n]) => [n, `${a}–${b}`]) },
  row0: { text: 'Politics: elections, laws and the role of government.', facts: () => M.EVENTS.filter(e => e.row === 0).map(e => [e.name, `${e.y}`]) },
  row1: { text: 'The world: the end of the Cold War and the war on terrorism.', facts: () => M.EVENTS.filter(e => e.row === 1).map(e => [e.name, `${e.y}`]) },
  row2: { text: 'The economy and society.', facts: () => M.EVENTS.filter(e => e.row === 2).map(e => [e.name, `${e.y}`]) },
  causes: { text: 'Ink arcs join a cause to its effect, drawn when the effect happens.', facts: () => M.EVENTS.filter(e => e.cause >= 0).map(e => [M.EVENTS[e.cause].name, `→ ${e.name}`]) },
};
