// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const ev = M.ev, n = x => x.toLocaleString('en-US');
const at = M.at, val = M.val, red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dx = 0) => ({ target: [X + dx, 0, 0.6], az: 0, el: 62, dist: 96 });
const nUN = M.sufLands;
const cupList = cs => cs.map(c => c === 'USA' ? 'United States' : c === 'United Kingdom' ? 'England' : c).join(' and ');

export const PAGES = [
  {
    kicker: 'Unit 9', title: 'Globalization', sub: 'c. 1900–present',
    body: `
      <p class="lede">In ${M.PERIOD.from} about ${val(M.POP, 1900).toFixed(1)} billion people lived on earth, most of them farmers, few of them more than a few days’ walk from where they were born. By ${M.NOW} there were more than eight billion, most living in cities, and a message, a song or a virus could cross the world in a day or less.</p>
      <p>The unit has three big ideas. First, <b>technology</b>: new ways to communicate, travel, grow food, make energy and fight disease shrank distance and lengthened lives, but they also brought new epidemics and changed the environment on a planetary scale. Second, <b>a global economy</b>: after the Depression and two world wars, trade, investment and new institutions knit economies together, and in the late twentieth century many governments turned to free markets. Third, <b>society and culture</b>: rights movements challenged old assumptions about race, gender, class and religion; popular culture went global; and some people resisted globalization’s costs.</p>
      <p>The unit overlaps the others of the twentieth century (Units 7 and 8: the world wars, the Cold War, decolonization). Here the thread is what tied the world together, and who gained and lost by it.</p>
      <p>The figure is the world as the period runs, year by year: ${red('red')} the links that shrank it, each drawn from the year it opened (radio across the Atlantic in ${ev('Marconi')}, the first nonstop flight, the telephone cable, jets, container ships, the Web), and ${blue('blue')} the world’s people, a disc for each billion.</p>
      <table class="data">
        <tr><th>topic</th><th></th></tr>
        <tr><td>9.1</td><td>Advances in technology and exchange after 1900</td></tr>
        <tr><td>9.2</td><td>Technological advances and limitations after 1900: disease</td></tr>
        <tr><td>9.3</td><td>Technological advances: debates about the environment after 1900</td></tr>
        <tr><td>9.4</td><td>Economics in the global age</td></tr>
        <tr><td>9.5</td><td>Calls for reform and responses after 1900</td></tr>
        <tr><td>9.6</td><td>Globalized culture after 1900</td></tr>
        <tr><td>9.7</td><td>Resistance to globalization after 1900</td></tr>
        <tr><td>9.8</td><td>Institutions developing in a globalized world</td></tr>
        <tr><td>9.9</td><td>Continuity and change in a globalized world</td></tr>
      </table>
      <p>Unit 9 is about 8–10% of the AP exam.</p>`,
    cam: { target: [ST.cover + 0.5, 0, 0.6], az: 0, el: 70, dist: 96 }, lit: 'links', look: {}, scene: 'cover',
    fig: 'The world joined up, 1900–2024',
  },
  {
    kicker: '9.1', title: 'Advances in technology and exchange after 1900', sub: 'distance shrinks',
    body: `
      <p class="lede">New ways to communicate and to travel all but eliminated the problem of geographic distance. New farming fed a fast-growing population, and new sources of energy raised productivity and the output of goods.</p>
      <p><b>Communication.</b> Guglielmo Marconi sent a <b>radio</b> signal across the Atlantic in ${ev('Marconi')}; by the 1920s radio stations broadcast news, music and political speeches into homes. Television followed after World War II, satellites from the 1960s (Telstar relayed live television across the Atlantic in 1962), and then the <b>internet</b>: the ARPANET linked its first computers in 1969, and the <b>World Wide Web</b>, written at CERN in Geneva, opened to the public in ${ev('the Web')}. <b>Cellular</b> phones, and after 2007 smartphones, put that network in a pocket. The share of the world’s people using the internet rose from ${val(M.INTERNET, 2005)}% in 2005 to ${val(M.INTERNET, 2024)}% in 2024 (ITU).</p>
      <p><b>Transportation.</b> The Wright brothers flew in 1903; Alcock and Brown flew the Atlantic nonstop in ${ev('Alcock and Brown')}; jet airliners began regular service across it in ${ev('jets')}, and <b>air travel</b> became ordinary for millions. At sea, the <b>shipping container</b>, a standard steel box moved from ship to train to truck without unpacking, made shipping goods far cheaper: Malcom McLean’s <i>Ideal X</i> carried the first in ${ev('container ship')}.</p>
      <table class="data">
        <tr><th>crossing the Atlantic</th><th>year</th><th>about</th></tr>
        ${M.CROSS.map(r => `<tr><td>${r.name}: ${r.who}</td><td>${r.y}</td><td>${r.h} hours</td></tr>`).join('')}
        <tr><td>radio signal</td><td>${ev('Marconi')}</td><td>about a hundredth of a second</td></tr>
      </table>
      <p><b>The Green Revolution.</b> From the 1940s scientists bred high-yield crops: Norman Borlaug’s short-stemmed wheat in Mexico, then India and Pakistan (he won the Nobel Peace Prize in ${M.GREEN.borlaug}), and IR8 rice from the International Rice Research Institute in the Philippines (${M.GREEN.ir8}). With chemical fertilizers, pesticides and irrigation, they made each field yield far more: the world’s cereal yield rose from ${val(M.YIELD, 1961)} tonnes per hectare in 1961 to ${val(M.YIELD, 2023)} in 2023 (FAO), more than tripling. <b>Commercial agriculture</b>, and from the 1990s <b>genetically modified</b> crops, sustained a population that grew from ${val(M.POP, 1950).toFixed(1)} billion in 1950 to ${val(M.POP, 2023).toFixed(1)} billion in 2023. Critics noted that the gains went mostly to farmers who could afford seed, fertilizer and water, and that the chemicals and wells strained soil and aquifers.</p>
      <p><b>Energy.</b> <b>Petroleum</b> fueled cars, trucks, ships, planes and tractors and became the raw material of plastics and fertilizer; control of oil made the Middle East strategic. <b>Nuclear power</b> sent electricity to the grid from the mid-1950s (Calder Hall in Britain opened in 1956). Cheap energy <b>raised productivity</b> and multiplied the production of material goods.</p>
      <p>The figure: four craft cross the Atlantic, each at its real speed relative to the others (the liner crosses once while Concorde crosses ${M.CROSS[3].n} times); the ink pulse at the back is a radio signal. On the graph paper, the world’s cereal yield draws itself, 1961–2023.</p>`,
    cam: { target: [ST.tech, 2.0, -0.8], az: 0, el: 20, dist: 40 }, lit: 'jet', look: {}, scene: 'tech',
    fig: 'The shrinking Atlantic',
  },
  {
    kicker: '9.2', title: 'Technological advances and limitations after 1900: disease', sub: 'longer lives, new epidemics',
    body: `
      <p class="lede">Medicine let people survive and live longer than ever before. But diseases of poverty persisted, new epidemics emerged, and longer, more settled lives brought more of the diseases of age and lifestyle.</p>
      <p><b>Medical innovations.</b> Alexander Fleming discovered <b>penicillin</b> in ${ev('penicillin')}; mass-produced from World War II, <b>antibiotics</b> made infections that had killed millions curable. <b>Vaccines</b> followed: Jonas Salk’s <b>polio vaccine</b> was licensed in ${ev('polio vaccine')}, and polio cases have fallen more than 99% since 1988 (WHO). A worldwide vaccination campaign made <b>smallpox</b>, which killed an estimated ${M.SMALLPOX.deaths20c} million people in the twentieth century alone, the first human disease ever <b>eradicated</b>: the last natural case was in Somalia in ${M.SMALLPOX.last}, and the World Health Assembly declared it gone in ${M.SMALLPOX.declared}. Clean water, sanitation and better nutrition mattered as much as any drug.</p>
      <table class="data">
        <tr><th>world</th>${[1900, 1950, 1980, 2000, 2023].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>life expectancy at birth (years)</td>${[1900, 1950, 1980, 2000, 2023].map(y => `<td>${at(M.LIFE, y).toFixed(0)}</td>`).join('')}</tr>
        <tr><td>children dying before five (%)</td>${[1900, 1950, 1980, 2000, 2023].map(y => `<td>${at(M.CHILD, y).toFixed(0)}</td>`).join('')}</tr>
      </table>
      <p>(Our World in Data, from Riley, Gapminder, the UN. The estimates before 1950 are rough.)</p>
      <p><b>Diseases of poverty persisted.</b> <b>Malaria</b>, <b>tuberculosis</b> and <b>cholera</b> are preventable or curable, yet they still killed most where people were poor: in ${M.POOR.year} malaria killed about ${n(M.POOR.malaria)} people, most of them African children, and tuberculosis about ${M.POOR.tb} million (WHO).</p>
      <p><b>New epidemics.</b> The <b>influenza pandemic of 1918–1920</b>, spread by troops and ships at the end of World War I, killed about ${M.FLU.dead} million people (estimates run from ${M.FLU.lo} to ${M.FLU.hi} million). <b>HIV/AIDS</b>, first reported in ${ev('AIDS')}, had killed about ${M.HIV.dead} million people by ${M.HIV.year}, and ${M.HIV.living} million were living with HIV, two-thirds of them in sub-Saharan Africa (UNAIDS); antiretroviral drugs, from the late 1990s, turned it from a death sentence into a chronic illness for those who could get them. <b>Ebola</b> struck West Africa in 2014–2016. <b>COVID-19</b>, declared a pandemic in ${ev('COVID-19')}, spread along the routes of a connected world; the WHO counted over 7 million reported deaths by 2024, and estimates of excess deaths are far higher.</p>
      <p><b>Diseases of longer lives.</b> As people lived longer and ate, smoked and sat more, <b>heart disease</b>, <b>diabetes</b>, cancer and <b>Alzheimer’s disease</b> became leading causes of death, first in rich countries, then everywhere.</p>
      <p><b>Birth control.</b> More effective contraception, above all the pill (approved in the United States in 1960), gave women greater control over fertility, transformed sexual practices and helped lower birth rates in many regions. Some states acted directly: China’s one-child policy ran from about 1980 to 2015.</p>
      <p>The figure: world life expectancy (${red('red')}) and the share of children who die before five (${blue('blue')}) draw themselves from 1900; the epidemics hang below the curve, the cures stand above it.</p>`,
    cam: { target: [ST.health, 5.1, 0], az: 0, el: 6, dist: 40 }, lit: 'life', look: {}, scene: 'health',
    fig: 'Longer lives',
  },
  {
    kicker: '9.3', title: 'Technological advances: debates about the environment after 1900', sub: 'a planet changed by people',
    body: `
      <p class="lede">As the world’s population grew faster than ever before, humans fundamentally changed their relationship with the environment: they used more land, water and energy, competed for finite resources, and changed the air itself.</p>
      <table class="data">
        <tr><th>world population reached</th>${M.BILLIONS.slice(1).map(([b]) => `<th>${b} billion</th>`).join('')}</tr>
        <tr><td>in</td>${M.BILLIONS.slice(1).map(([, y]) => `<td>${y}</td>`).join('')}</tr>
      </table>
      <p>(UN. The first billion took all of human history, to about ${M.BILLIONS[0][1]}; each billion since 1960 has taken 11 to 14 years.)</p>
      <p><b>Resources.</b> People exploited and competed over the earth’s resources more intensely than ever. Oil above all: the Arab members of OPEC cut supplies in 1973, quadrupling prices. Water too: Soviet planners diverted the rivers feeding the <b>Aral Sea</b> to irrigate cotton from the 1960s, and by the 2000s it had lost most of its area. Forests were cleared for farms, ranches and timber (the Amazon, Southeast Asia); overgrazing and drought spread <b>desertification</b> along the Sahel; and rates of <b>extinction</b> rose.</p>
      <p><b>Pollution</b> threatened water and air. Rachel Carson’s <i>Silent Spring</i> (${ev('Silent Spring')}) warned of what pesticides such as DDT did to birds and people. Industrial disasters fell hardest on the poor: a gas leak at Union Carbide’s plant in Bhopal, India, killed thousands in 1984; the Chernobyl reactor exploded in ${ev('Chernobyl')}.</p>
      <p><b>Global warming</b> was a major consequence of releasing greenhouse gases. Burning coal, oil and gas put ${val(M.CO2, 1900)} billion tonnes of carbon dioxide into the air in 1900 and ${val(M.CO2, 2024)} billion in 2024 (Global Carbon Budget). The CO₂ in the atmosphere rose from about ${M.PREIND} parts per million before industry to ${val(M.PPM, 2024)} in 2024, and ${M.WARM.y} was about ${M.WARM.c} °C warmer than the late nineteenth century (WMO), the warmest year on record.</p>
      <table class="data">
        <tr><th></th>${[1900, 1950, 1980, 2000, 2024].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>CO₂ emitted (billion tonnes)</td>${[1900, 1950, 1980, 2000, 2024].map(y => `<td>${at(M.CO2, y).toFixed(1)}</td>`).join('')}</tr>
        <tr><td>CO₂ in the air (ppm)</td>${[1900, 1950, 1980, 2000, 2024].map(y => `<td>${Math.round(at(M.PPM, y))}</td>`).join('')}</tr>
      </table>
      <p><b>The debates.</b> The first <b>Earth Day</b> (${ev('Earth Day')}) and new environmental laws followed Carson. Countries cooperated where the problem was clear and the cure cheap: the <b>Montreal Protocol</b> (${ev('Montreal Protocol')}) phased out the chemicals destroying the ozone layer, and it worked. On climate the debate was harder: who should cut first, the rich countries that had emitted most of the carbon already in the air, or the fast-growing ones (China became the largest emitter in the 2000s)? The Earth Summit at Rio (${ev('Rio')}), the <b>Kyoto Protocol</b> (${ev('Kyoto')}), which bound only rich countries, and the <b>Paris Agreement</b> (${ev('Paris Agreement')}), under which every country sets its own target to hold warming “well below” 2 °C, are the steps.</p>
      <p>The figure: carbon dioxide emitted each year (${red('red')}) and in the air (${blue('blue')}), 1900–2024; the factory’s smoke thickens as the emissions grow.</p>`,
    cam: { target: [ST.env, 5.2, 0], az: 0, el: 8, dist: 42 }, lit: 'emissions', look: {}, scene: 'env',
    fig: 'Carbon dioxide',
  },
  {
    kicker: '9.4', title: 'Economics in the global age', sub: 'free markets and global production',
    body: `
      <p class="lede">States answered the economic challenges of the twentieth century in different ways. In a trend accelerated by the end of the Cold War, many governments in the late twentieth century encouraged <b>free-market</b> policies and <b>economic liberalization</b>.</p>
      <p><b>Before.</b> The first age of globalization peaked before World War I: trade was about ${val(M.TRADE, 1913)}% of world output in 1913. The war, the Depression and protectionist tariffs cut it to about ${val(M.TRADE, 1938)}% by 1938. After 1945 governments managed their economies more: the New Deal and Keynesian spending in the West, welfare states in Europe, planned economies in the communist world and state-led industry in many newly independent countries.</p>
      <p><b>The turn to the market.</b> In the 1970s, oil shocks and “stagflation” (inflation with unemployment) discredited the postwar consensus. Governments cut taxes, deregulated, sold state companies (<b>privatization</b>) and lowered trade barriers:</p>
      <table class="data">
        <tr><th>where</th><th>from</th><th>who</th></tr>
        ${M.LIBERAL.map(r => `<tr><td>${r.country === 'USA' ? 'United States' : r.country === 'United Kingdom' ? 'Britain' : r.country}</td><td>${r.y}</td><td>${r.who}</td></tr>`).join('')}
      </table>
      <p><b>Augusto Pinochet</b>’s military regime in Chile, after the coup of 1973, applied the ideas of economists trained at the University of Chicago. <b>Margaret Thatcher</b> privatized British Telecom, British Gas and much else and broke the power of the unions; <b>Ronald Reagan</b> cut taxes and regulation. <b>Deng Xiaoping</b> kept the Communist Party’s rule but opened China to markets and foreign investment, with Special Economic Zones such as Shenzhen from 1980. After the Soviet Union collapsed in 1991, Russia and eastern Europe adopted markets fast, with painful results.</p>
      <p><b>A new division of labor.</b> Revolutions in information and communications technology built <b>knowledge economies</b> in some regions (finance, software and research in the United States, western Europe and Japan; software services in Bangalore). Meanwhile <b>manufacturing</b> moved to <b>Asia and Latin America</b>, where labor was cheaper: first the “Asian Tigers” (South Korea, Taiwan, Hong Kong and Singapore), then China, which joined the WTO in ${ev('China in WTO')} and became the world’s workshop; Mexico’s border <b>maquiladoras</b> (from 1965) assembled goods for the US market. <b>Multinational corporations</b> organized production across borders. Trade rose to about ${val(M.TRADE, 2008)}% of world output in 2008 before the <b>global financial crisis</b> cut it back; as of ${M.NOW} it was about ${val(M.TRADE, 2024)}% (World Bank).</p>
      <p>Integration spread crises too: the Asian financial crisis of 1997 and the crash of ${ev('crash of 2008')} traveled from market to market in weeks.</p>
      <p>The figure: ${red('red')} the governments that turned to the market, each in its year, and the graph of trade as a share of world output, 1870–2024; ${blue('blue')} Asia’s export factories as they took off.</p>`,
    cam: { target: [ST.econ + 0.5, 1.5, -2.4], az: 0, el: 54, dist: 100 }, lit: 'trade', look: {}, scene: 'econ',
    fig: 'The global economy',
  },
  {
    kicker: '9.5', title: 'Calls for reform and responses after 1900', sub: 'rights for all',
    body: `
      <p class="lede">Rights-based arguments challenged old assumptions about <b>race, class, gender and religion</b>. In much of the world, education and political and professional roles became more open to people of every race, class, gender and faith, though often only after long struggles, and some states answered with repression.</p>
      <p><b>Human rights.</b> In ${M.RIGHTS.udhr} the United Nations adopted the <b>Universal Declaration of Human Rights</b>, drafted by a commission chaired by Eleanor Roosevelt: rights belonged to “all members of the human family,” without distinction of race, sex, religion or origin. It bound no one in law, but movements everywhere appealed to it.</p>
      <p><b>Race.</b> The Négritude writers of the 1930s (Aimé Césaire, Léopold Senghor) asserted the worth of African culture against colonial racism. In the United States the <b>civil rights movement</b> won the Civil Rights Act (1964) and the Voting Rights Act (${M.RIGHTS.vra}). In South Africa, <b>apartheid</b>, legal segregation from 1948, fell to resistance at home and sanctions abroad; Nelson Mandela, freed in 1990, became president after the first all-race election in ${M.RIGHTS.apartheid}.</p>
      <p><b>Gender.</b> Women won the vote country by country (the figure shows when every adult, man and woman, could vote), and entered schools, universities and paid work in growing numbers. Simone de Beauvoir’s <i>The Second Sex</i> (${M.RIGHTS.beauvoir}) and Betty Friedan’s <i>The Feminine Mystique</i> (${M.RIGHTS.friedan}) shaped a feminist movement that went global: the UN’s convention against discrimination against women (CEDAW, ${M.RIGHTS.cedaw}) and the Beijing conference (${M.RIGHTS.beijing}), where “women’s rights are human rights” became a slogan. The share of adults who can read rose from about ${val(M.LITERACY, 1900)}% in 1900 to ${val(M.LITERACY, 2023)}% in 2023 (UNESCO), with the gap between men and women narrowing.</p>
      <p><b>Class and religion.</b> Labor and peasant movements demanded land and fair wages. In Latin America, <b>liberation theology</b> (Gustavo Gutiérrez, <i>A Theology of Liberation</i>, ${M.RIGHTS.gutierrez}) called on the Catholic Church to side with the poor; Archbishop Óscar Romero of El Salvador was murdered for it in 1980. The Second Vatican Council (1962–1965) opened the Church to the modern world.</p>
      <p><b>Responses.</b> Some states widened rights; others crushed the demand for them, as China’s army did in Tiananmen Square in June 1989.</p>
      <table class="data">
        <tr><th>universal suffrage for men and women from</th><th></th></tr>
        ${[['New Zealand', 'New Zealand'], ['Finland', 'Finland'], ['Russia', 'Russia'], ['United Kingdom', 'Britain'], ['France', 'France'], ['India', 'India'], ['Japan', 'Japan'], ['USA', 'United States'], ['Switzerland', 'Switzerland'], ['Brazil', 'Brazil'], ['South Africa', 'South Africa']].map(([k, nm]) => `<tr><td>${nm}</td><td>${M.SUFFRAGE[k]}</td></tr>`).join('')}
      </table>
      <p>(Lexical Index of Electoral Democracy: the year every adult man and woman could vote. It is strict: the United States counts from the Voting Rights Act, Brazil from the end of its literacy test. As of 2024, Saudi Arabia, Qatar and the United Arab Emirates had no universal vote.)</p>
      <p>The figure: each country turns ${red('red')} in the year it had universal suffrage; the count runs from 1 of the ${nUN} countries and territories on the map in 1893 to ${M.sufCount(M.NOW)} in ${M.NOW}. The ${blue('blue')} pin is Paris, where the Universal Declaration was adopted.</p>`,
    cam: MAP(ST.rights), lit: 'suffrage', look: {}, scene: 'rights',
    fig: 'The vote for all',
  },
  {
    kicker: '9.6', title: 'Globalized culture after 1900', sub: 'one world of songs, screens and sport',
    body: `
      <p class="lede">Political, economic, social and technological changes produced new forms of <b>popular and consumer culture</b> with increasingly global reach. Influence ran many ways, not only out of the West.</p>
      <p><b>Screens.</b> <b>Hollywood</b> filled the world’s cinemas from the 1920s. India’s film industry, centered on Mumbai (<b>Bollywood</b>), makes more feature films than any other country and has audiences across Asia, Africa and the Middle East; Nigeria’s <b>Nollywood</b> grew from the 1990s; Brazilian and Mexican <b>telenovelas</b> and Japanese <b>anime</b> were shown worldwide.</p>
      <p><b>Music.</b> Jazz and rock spread from the United States; <b>reggae</b>, from Jamaica, went round the world with Bob Marley in the 1970s; Korean pop (<b>K-pop</b>), backed by the South Korean state, made “Gangnam Style” the first YouTube video watched a billion times (${M.GANGNAM}). The internet and social media, used by ${val(M.INTERNET, 2024)}% of the world as of 2024, let anyone’s culture reach everyone.</p>
      <p><b>Sport.</b> The modern Olympic Games began in Athens in 1896; the FIFA <b>World Cup</b> began in Uruguay in 1930 and became the most watched event on earth. Its hosts trace how the game went global: Asia first in ${M.CUPS.find(r => r[1].includes('Japan'))[0]}, Africa in ${M.CUPS.find(r => r[1].includes('South Africa'))[0]}, the Arab world in ${M.CUPS.find(r => r[1].includes('Qatar'))[0]}. Cricket’s Indian Premier League (2008) drew players and money from across the world.</p>
      <table class="data">
        <tr><th>World Cup</th><th>host</th></tr>
        ${M.CUPS.filter(([y]) => [1930, 1950, 1970, 1994, 2002, 2010, 2022].includes(y)).map(([y, cs]) => `<tr><td>${y}</td><td>${cupList(cs)}</td></tr>`).join('')}
      </table>
      <p><b>Consumer culture.</b> Global brands (Coca-Cola, McDonald’s, Sony) sold the same goods everywhere, and English became the common language of business, science and the internet. Critics spoke of “Americanization”; but local cultures adapted what came in and sent their own out, and religions spread too: Pentecostal Christianity grew fast in Africa, Latin America and Asia.</p>
      <p>The figure: each World Cup host turns ${red('red')} in its year, the latest standing high; ${blue('blue')} rings spread from the places popular culture came from.</p>`,
    cam: MAP(ST.culture), lit: 'cups', look: {}, scene: 'culture',
    fig: 'Culture goes global',
  },
  {
    kicker: '9.7', title: 'Resistance to globalization after 1900', sub: 'who pays the costs?',
    body: `
      <p class="lede">Movements throughout the world protested that the <b>environmental and economic consequences</b> of global integration fell unequally: on the poor, on workers, on forests and on peoples with little say in the decisions.</p>
      <p><b>Environmental movements.</b> The first <b>Earth Day</b> (${ev('Earth Day')}) drew millions in the United States. <b>Greenpeace</b> began in ${ev('Greenpeace')} when activists sailed from Vancouver to protest US nuclear tests in Alaska, and grew into a global organization. In the Himalayan foothills of India, villagers of the <b>Chipko</b> movement (${ev('Chipko')}), many of them women, hugged trees to stop commercial logging. In Kenya, <b>Wangari Maathai</b>’s <b>Green Belt Movement</b> (${ev('Green Belt')}) organized women to plant tens of millions of trees against deforestation and poverty; in 2004 she became the first African woman to win the Nobel Peace Prize.</p>
      <p><b>Economic protest.</b> On 1 January ${ev('NAFTA, Zapatistas')}, the day the North American Free Trade Agreement took effect, the <b>Zapatistas</b>, an Indigenous movement in Chiapas, Mexico, rose against it and against the end of communal land. In <b>Seattle</b> in ${ev('Seattle')}, tens of thousands of trade unionists, environmentalists and students kept the World Trade Organization’s meeting from opening on time. The World Social Forum (Porto Alegre, 2001) answered the forum of business leaders at Davos with “another world is possible.” After the crash of 2008, <b>Occupy Wall Street</b> (${ev('Occupy')}) protested inequality under the slogan “We are the 99%,” and austerity in Greece and Spain set off mass protests.</p>
      <p><b>Political backlash.</b> Some resistance took a nationalist form: opposition to immigration and to supranational institutions, as when Britain voted to leave the European Union in ${ev('Brexit vote')}.</p>
      <table class="data">
        <tr><th>movement</th><th>year</th><th>against</th></tr>
        ${M.PROTESTS.map(p => `<tr><td>${p.name}</td><td>${p.y}</td><td>${p.what}</td></tr>`).join('')}
      </table>
      <p>The figure: ${red('red')} pins rise where the movements began; ${blue('blue')} the NAFTA countries from 1994 and the WTO at Geneva from 1995; beside the map, protesters ring Seattle’s convention center.</p>`,
    cam: { target: [ST.resist - 2.2, 0, 0.6], az: 0, el: 62, dist: 104 }, lit: 'protests', look: {}, scene: 'resist',
    fig: 'Resistance',
  },
  {
    kicker: '9.8', title: 'Institutions developing in a globalized world', sub: 'the UN, trade blocs and NGOs',
    body: `
      <p class="lede">New international organizations formed with the stated goals of keeping the peace and making cooperation easier. Economic institutions, multinational corporations and regional trade agreements spread the principles of free-market economics. Humanitarian organizations answered crises across the world.</p>
      <p><b>The United Nations</b> was founded in ${ev('United Nations')}, after the failure of the League of Nations, by ${val(M.UNGROW, 1945)} states. All members sit in the <b>General Assembly</b>; the <b>Security Council</b> can authorize force, and its five permanent members (the United States, the Soviet Union, now Russia, Britain, France and China) each hold a veto, which often paralyzed it in the Cold War. UN peacekeepers deployed from 1956 (Suez). Specialized agencies work on health (the WHO, ${ev('human rights')}), children (UNICEF, 1946), education and culture (UNESCO). As colonies became independent, membership grew to ${val(M.UNGROW, 1960)} in 1960 and ${val(M.UNGROW, 2011)} in 2011.</p>
      <table class="data">
        <tr><th>year</th>${[1945, 1960, 1975, 1992, 2011].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>UN members</td>${[1945, 1960, 1975, 1992, 2011].map(y => `<td>${val(M.UNGROW, y)}</td>`).join('')}</tr>
      </table>
      <p><b>Economic institutions.</b> The Bretton Woods conference (${ev('Bretton Woods')}) created the <b>International Monetary Fund</b> and the <b>World Bank</b>; the <b>GATT</b> (${ev('GATT')}) cut tariffs round by round and became the <b>World Trade Organization</b> in ${ev('WTO')}. Their loans often came with conditions to cut spending, privatize and open markets, which critics blamed for hardship.</p>
      <p><b>Regional blocs.</b> The European Economic Community (${ev('Treaty of Rome')}) became the <b>European Union</b> (${ev('European Union')}), with the euro from 1999; <b>ASEAN</b> (${ev('ASEAN')}) joined Southeast Asia; the Organization of African Unity (1963) became the African Union (2002); Mercosur (1991) joined South American economies; and <b>NAFTA</b> (${ev('NAFTA, Zapatistas')}) linked the United States, Canada and Mexico (replaced by the USMCA in 2020).</p>
      <p><b>Multinational corporations</b> such as ${M.MNC.map(m => `${m.name} (${m.home})`).join(', ')} came to rival states in wealth, producing and selling in scores of countries.</p>
      <p><b>Humanitarian organizations</b>, governmental and not (NGOs): the Red Cross (1863), UNICEF, Amnesty International (1961), Médecins Sans Frontières (Doctors Without Borders, 1971) and the WHO, which led the campaign that ended smallpox.</p>
      <p>The figure: each state turns ${red('red')} in the year it joined the UN (today’s states, by the UN’s dates), and the count builds on the graph paper behind.</p>`,
    cam: { target: [ST.inst + 0.5, 1.5, -2.4], az: 0, el: 54, dist: 100 }, lit: 'unmap', look: {}, scene: 'inst',
    fig: 'The United Nations grows',
  },
  {
    kicker: '9.9', title: 'Continuity and change in a globalized world', sub: 'how much did science and technology change?',
    body: `
      <p class="lede">Explaining continuity and change means saying what changed, what stayed the same, and why. For 1900 to the present the question is how far science, technology and the global economy transformed people’s lives, and how evenly.</p>
      <table class="data">
        <tr><th></th><th>change</th><th>continuity</th></tr>
        <tr><td>distance</td><td>radio, flight, containers, the internet: goods and ideas cross the world in hours</td><td>access unequal: ${(100 - val(M.INTERNET, 2024)).toFixed(0)}% of people offline as of 2024</td></tr>
        <tr><td>health</td><td>life expectancy ${val(M.LIFE, 1900).toFixed(0)} → ${val(M.LIFE, 2023).toFixed(0)} years; smallpox eradicated</td><td>malaria, tuberculosis, cholera still kill the poor; new epidemics spread along new routes</td></tr>
        <tr><td>environment</td><td>CO₂ in the air ${Math.round(val(M.PPM, 1900))} → ${Math.round(val(M.PPM, 2024))} ppm; global warming</td><td>economies still run mostly on fossil fuels</td></tr>
        <tr><td>economy</td><td>trade ${val(M.TRADE, 1945)}% → ${val(M.TRADE, 2024)}% of output since 1945; manufacturing to Asia; knowledge economies</td><td>inequality between and within countries; booms and crashes</td></tr>
        <tr><td>society</td><td>universal suffrage, civil rights, women in education and work</td><td>discrimination by race, gender, class and religion persists</td></tr>
        <tr><td>governance</td><td>the UN, the WTO, the EU, NGOs</td><td>sovereign states still decide; vetoes and nationalism limit cooperation</td></tr>
      </table>
      <p><b>Change.</b> No earlier century changed daily life so much for so many. The population grew fivefold, most people moved to cities, and goods, money, people, images and diseases moved faster than ever. Technology was the engine: electricity, oil, antibiotics, vaccines, high-yield crops, containers, computers.</p>
      <p><b>Continuity.</b> The gains were uneven: the poorest still lacked clean water and basic medicines, and the costs, pollution, deforestation and climate change, fell hardest on those who had gained least. Globalization itself was not new (the Silk Roads, the Indian Ocean, the Columbian Exchange), and it had already reversed once: trade as a share of output fell between 1913 and 1945. Each new connection met resistance, as it had before.</p>
      <p><b>Causes.</b> Why so much change now? Cheap energy, science organized in universities and companies, states that invested in research during the world wars and the Cold War, and markets that rewarded innovation.</p>
      <p>The figure is the period on one strip: each event appears as the year reaches it. Above the strip, ${red('red')}, technology and the economy, and in black the movements that resisted; below, ${blue('blue')} institutions and rights and gray disease and the environment. The bars are the world wars, the Depression, the Cold War and decolonization’s height.</p>`,
    cam: { target: [ST.time - 0.5, 0.6, 0], az: 0, el: 12, dist: 80 }, lit: 'timeline', look: {}, scene: 'time',
    fig: 'The period on one strip',
  },
];

const linkNow = s => { const y = M.coverYear(s.c); let k = null; for (const l of M.LINKS) if (l.y <= y) k = l; return [y, k]; };
const crossFacts = r => () => [['year', `${r.y}`], ['crossing', `about ${r.h} hours`], ['trips while the liner makes one', `${r.n}`]];

export const PLATES = {
  links: { text: 'The links that shrank the world, each drawn from the year it opened: radio, the first nonstop flight, the telephone cable, jets, container ships, the Asia–Europe container route and the Web.', facts: s => { const [y, k] = linkNow(s); return [['year', `${Math.floor(y)}`], ['latest', k ? `${k.name}, ${k.y}` : '—'], ['route', k ? k.who : '—']]; } },
  people: { text: 'The world’s people, one disc per billion (UN; Our World in Data). The second billion came in 1927, the eighth in 2022.', facts: s => { const y = M.coverYear(s.c); return [['year', `${Math.floor(y)}`], ['people', `${M.at(M.POP, y).toFixed(2)} billion`]]; } },
  shores: { text: 'The North Atlantic, the busiest ocean crossing of the century: New York to Europe, about 5,600 km.', facts: () => [] },
  ...Object.fromEntries(M.CROSS.map(r => [r.key, { text: `${r.who} (${r.y}), the ${r.name}: the fastest regular way across in its day, about ${r.h} hours.`, facts: crossFacts(r) }])),
  signal: { text: 'A radio signal: Marconi’s, from Cornwall to Newfoundland in 1901. Radio, telephone cables, satellites and the internet carried messages across the ocean almost instantly.', facts: () => [['first', `${ev('Marconi')}`], ['telephone cable', `${M.LINKS.find(l => l.key === 'cable').y}`], ['the Web', `${ev('the Web')}`]] },
  yield: { text: 'World cereal yield, tonnes per hectare (FAO): high-yield seeds, fertilizer, pesticides and irrigation, the Green Revolution, more than tripled it.', facts: s => { const y = M.yieldYear(s.c); return [['year', `${Math.floor(y)}`], ['yield', `${M.at(M.YIELD, y).toFixed(2)} t/ha`], ['1961', `${M.val(M.YIELD, 1961)} t/ha`]]; } },
  life: { text: 'World life expectancy at birth (Our World in Data: Riley before 1950, the UN after). The dip in 1960 is the famine of China’s Great Leap Forward; in 2021, COVID-19.', facts: s => { const y = M.healthYear(s.c); return [['year', `${Math.floor(y)}`], ['life expectancy', `${M.at(M.LIFE, y).toFixed(1)} years`]]; } },
  child: { text: 'The share of children who die before their fifth birthday, world (Gapminder; UN IGME). The bump in 1918 is the influenza pandemic.', facts: s => { const y = M.healthYear(s.c); return [['year', `${Math.floor(y)}`], ['dying before five', `${M.at(M.CHILD, y).toFixed(1)}%`]]; } },
  threats: { text: 'Epidemics: influenza in 1918, HIV/AIDS from 1981, Ebola in West Africa from 2014, COVID-19 from 2020.', facts: () => M.HEALTH.filter(h => h.pal === 'red').map(h => [`${h.name}`, h.what]) },
  cures: { text: 'Cures: penicillin, the polio vaccine, and the campaign that eradicated smallpox.', facts: () => M.HEALTH.filter(h => h.pal === 'blue').map(h => [`${h.name}, ${h.y}`, h.what]) },
  emissions: { text: 'Carbon dioxide from fossil fuels and industry, billion tonnes a year (Global Carbon Budget, via Our World in Data). The dip in 2020 is the pandemic.', facts: s => { const y = M.envYear(s.c); return [['year', `${Math.floor(y)}`], ['emitted', `${M.at(M.CO2, y).toFixed(1)} billion t`]]; } },
  ppm: { text: `Carbon dioxide in the atmosphere, parts per million: ice cores, then direct measurement. About ${M.PREIND} before industry (the dark line).`, facts: s => { const y = M.envYear(s.c); return [['year', `${Math.floor(y)}`], ['in the air', `${Math.round(M.at(M.PPM, y))} ppm`], ['warming in 2024', `about ${M.WARM.c} °C`]]; } },
  factory: { text: 'Industry burning coal, oil and gas: its smoke thickens in proportion to the year’s emissions.', facts: s => [['share of 2024’s rate', `${Math.round(100 * M.at(M.CO2, M.envYear(s.c)) / M.val(M.CO2, 2024))}%`]] },
  trade: { text: 'World trade, exports plus imports as a share of world output (Klasing and Milionis to 1945; Penn World Table; the World Bank from 1970). A first peak in 1913, a collapse to 1945, then a long rise to 2008.', facts: s => { const y = M.econYear(s.c); return [['year', `${Math.floor(y)}`], ['trade', `${M.at(M.TRADE, y).toFixed(0)}% of output`], ['1913 · 1945 · 2008', `${M.val(M.TRADE, 1913)} · ${M.val(M.TRADE, 1945)} · ${M.val(M.TRADE, 2008)}%`]]; } },
  liberal: { text: 'Governments that turned to the market: tax cuts, deregulation, privatization, open trade and investment.', facts: () => M.LIBERAL.map(r => [`${r.country === 'USA' ? 'United States' : r.country} ${r.y}`, r.who]) },
  makers: { text: 'Asia’s export factories: South Korea and Taiwan from the 1960s, then Southeast Asia, Bangladesh’s garment makers and, after 1978, China (the dates are approximate decades).', facts: () => [['first', 'South Korea, Taiwan, Hong Kong, Singapore'], ['then', 'Malaysia, Thailand, Indonesia, Bangladesh, Vietnam, China']] },
  suffrage: { text: 'Countries with universal suffrage for men and women, each from its first year (Lexical Index of Electoral Democracy, via Our World in Data). A country that later lost it keeps its first date.', facts: s => { const y = M.sufYear(s.c); return [['year', `${Math.floor(y)}`], ['countries', `${M.sufCount(y)} of ${nUN}`], ['first', `New Zealand ${M.SUFFRAGE['New Zealand']}`]]; } },
  never: { text: 'States with no universal right to vote, as of 2024: Saudi Arabia, Qatar and the United Arab Emirates (some hold limited local or advisory elections).', facts: () => M.NEVER.map(c => [c, 'no universal vote']) },
  udhr: { text: 'The Universal Declaration of Human Rights, adopted by the UN General Assembly at the Palais de Chaillot, Paris, on 10 December 1948.', facts: () => [['adopted', '10 December 1948'], ['votes', '48 for, none against, 8 abstaining']] },
  cups: { text: 'The FIFA World Cup’s hosts, 1930–2022: the latest raised high. Europe and the Americas hosted every one until Asia in 2002.', facts: s => { const k = M.cupNow(M.cupYear(s.c)); return [['latest', k ? `${k[0]}: ${M.CUP_HOST[k[0]] || cupList(k[1])}` : '—'], ['first', 'Uruguay 1930']]; } },
  sources: { text: 'Where popular culture spread from: Hollywood, Mumbai’s Bollywood, Kingston’s reggae, Japan’s anime, Brazil’s telenovelas, Seoul’s K-pop. Each ring is its reach spreading.', facts: () => M.SOURCES.map(p => [`${p.name}, ${p.y}`, p.what]) },
  protests: { text: 'Movements against the costs of global integration, environmental and economic, each pin rising in its year.', facts: s => { const y = M.resYear(s.c); return M.PROTESTS.filter(p => p.y <= y).map(p => [`${p.name} ${p.y}`, p.what]); } },
  nafta: { text: 'What was protested: the North American Free Trade Agreement (1994) and the World Trade Organization (1995), at Geneva.', facts: () => [['NAFTA', `${ev('NAFTA, Zapatistas')}–2020`], ['WTO', `${ev('WTO')}`]] },
  seattle: { text: `Seattle, 30 November ${M.SEATTLE.y}: protesters (estimates near ${n(M.SEATTLE.crowd)}) blocked delegates from reaching the WTO’s meeting; police used tear gas.`, facts: () => [['crowd', `about ${n(M.SEATTLE.crowd)}`], ['against', 'the WTO']] },
  unmap: { text: 'Today’s states, each from the year the UN gives for its membership. Most of Africa joined around 1960, the former Soviet republics in 1991–1992.', facts: s => { const y = M.unYear(s.c); return [['year', `${Math.floor(y)}`], ['members', `${M.unAt(y) || '—'}`]]; } },
  members: { text: 'UN membership by year (the UN’s own count): 51 founders in 1945, 99 in 1960, 193 since South Sudan joined in 2011.', facts: s => { const y = M.unYear(s.c); return [['year', `${Math.floor(y)}`], ['members', `${M.unAt(y) || '—'}`]]; } },
  timeline: { text: 'The period on one strip, 1895–2030. Above: red technology and the economy, black resistance. Below: blue institutions and rights, gray disease and the environment.', facts: s => { const y = M.timeYear(s.c), e = M.eventAt(y); return [['year', `${Math.floor(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};
