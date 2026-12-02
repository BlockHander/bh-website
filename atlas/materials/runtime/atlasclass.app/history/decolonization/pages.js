// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST, NOW, worldAt, asiaAt, saAt } from './world.js';

const n = x => x.toLocaleString('en-US');
const K = x => n(Math.round(x * 1000));
const ev = s => M.EVENTS.find(e => e.short === s).y;
const un = y => M.UN.find(r => r[0] === y)[1];
const W = (k, y) => M.interp(M.WARHEADS[k], y);
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;

export const PAGES = [
  {
    kicker: 'Unit 8', title: 'Cold War and decolonization', sub: 'c. 1900–present',
    body: `
      <p class="lede">In 1900 a handful of European states, with the United States and Japan, ruled most of Africa and much of Asia. By ${M.COVER.y1} almost every colony was an independent state, the world had been split for four decades between two superpowers, and the Soviet Union was a year from its end.</p>
      <p>The unit has three big ideas. First, the <b>world wars</b> drained the colonial powers and left the <b>United States and the Soviet Union</b> as superpowers whose rivalry, the <b>Cold War</b>, shaped politics, economies and wars on every continent. Second, nationalist movements in Asia and Africa won <b>independence</b>, some by negotiation and some by armed struggle, and the new states had to build nations inside borders the empires had drawn. Third, people across the world <b>resisted established power</b>, colonial, racial, economic or communist, by mass nonviolence and by arms, until communist rule collapsed in Europe and the Cold War ended.</p>
      <p>Communism itself spread after 1900: from the Russian Revolution of ${ev('Russian Revolution')} to China in 1949, Korea, Vietnam and Cuba, offering land reform and rapid industry, at the price of one-party rule and, often, famine and terror.</p>
      <p>The figure is the world as the period runs, year by year: ${blue('blue')} where a colony was still ruled from outside, ${red('red')} as each state wins its independence. Watch Asia go first, in the late 1940s, then Africa, almost all at once around 1960, then Portugal’s colonies in 1975.</p>
      <table class="data">
        <tr><th>topic</th><th></th></tr>
        <tr><td>8.1</td><td>Setting the stage for the Cold War and decolonization</td></tr>
        <tr><td>8.2</td><td>The Cold War</td></tr>
        <tr><td>8.3</td><td>Effects of the Cold War</td></tr>
        <tr><td>8.4</td><td>Spread of communism after 1900</td></tr>
        <tr><td>8.5</td><td>Decolonization after 1900</td></tr>
        <tr><td>8.6</td><td>Newly independent states</td></tr>
        <tr><td>8.7</td><td>Global resistance to established power structures after 1900</td></tr>
        <tr><td>8.8</td><td>End of the Cold War</td></tr>
        <tr><td>8.9</td><td>Causation in the age of the Cold War and decolonization</td></tr>
      </table>
      <p>Unit 8 is about ${M.UNIT.share} of the AP exam.</p>`,
    cam: { target: worldAt(38, 6), az: 0, el: 64, dist: 64 }, lit: 'free', look: {}, scene: 'world',
    fig: 'The world turns independent, 1945–1990',
  },
  {
    kicker: '8.1', title: 'Setting the stage for the Cold War and decolonization', sub: 'what the world wars left behind',
    body: `
      <p class="lede">The Second World War left the old colonial powers victorious or occupied, but exhausted, in debt and morally exposed, and it left two new powers, the United States and the Soviet Union, stronger than any before them.</p>
      <p><b>The empires were drained.</b> Britain ended the war owing billions and borrowed $${M.WW2.ukLoan} billion from the United States in 1946 to stay solvent. France and the Netherlands had been occupied by Germany. Neither could easily pay for armies to hold distant colonies against people who wanted them gone.</p>
      <p><b>Colonial peoples had fought for the empires</b>, and expected something in return. The Indian Army grew to about ${M.WW2.indianArmy} million men, the largest volunteer army in history; hundreds of thousands of Africans served Britain and France. In 1941–1942 <b>Japan</b> overran Britain’s, France’s, the Netherlands’ and America’s colonies in Southeast Asia (Singapore surrendered with about 80,000 British and imperial troops), and the myth that Europeans could not be beaten in Asia did not survive it.</p>
      <p><b>The ideas had changed.</b> Woodrow Wilson had preached national self-determination in 1918, though the peacemakers of 1919 applied it only in Europe; nationalists from Ho Chi Minh to the Indian National Congress noticed. In the <b>Atlantic Charter</b> (1941) Roosevelt and Churchill declared that they respected “the right of all peoples to choose the form of government under which they will live.” The <b>United Nations</b> (${M.WW2.charter}, ${M.WW2.unFounding} founding members) wrote equal rights and the self-determination of peoples into its Charter. The Fifth Pan-African Congress (Manchester, 1945), with Kwame Nkrumah and Jomo Kenyatta, demanded independence now.</p>
      <p><b>Two superpowers.</b> The United States came out of the war with half the world’s manufacturing output by some estimates, the atomic bomb (until the Soviets tested one in 1949), and a design for the postwar economy, set at <b>Bretton Woods</b> in 1944: the IMF, the World Bank, the dollar at the center. The Soviet Union had lost more people than any other country, some 27 million by most estimates, but its army held Eastern Europe. Their ideologies were opposite: liberal democracy and market capitalism against one-party communism and state planning. Each believed its system should spread.</p>
      <p>The figure is the world in 1945: ${red('red')} Britain’s empire, ${blue('blue')} France’s, gray the other empires, and the sea lanes that held them together: from Britain through the Suez Canal to India and Singapore, and from France across the Mediterranean to Algiers and round to Dakar.</p>`,
    cam: { target: worldAt(40, 12), az: 0, el: 62, dist: 52 }, lit: 'britain', look: { emp: 1 }, scene: 'emp',
    fig: 'The empires in 1945',
  },
  {
    kicker: '8.2', title: 'The Cold War', sub: 'two systems, two blocs, one world',
    body: `
      <p class="lede">The Cold War was a rivalry, from about 1947 to 1991, between the United States and the Soviet Union and their allies: ideological, economic, technological and military, fought everywhere except in direct war between the two.</p>
      <p><b>The break.</b> The wartime allies fell out over Eastern Europe, where Soviet-backed communists took power in country after country between 1945 and 1948. Winston Churchill warned in 1946 that “from Stettin in the Baltic to Trieste in the Adriatic, an iron curtain has descended across the Continent.” The United States answered with <b>containment</b>: the Truman Doctrine (1947) promised aid to free peoples resisting subjugation; the Marshall Plan rebuilt Western Europe with about $13 billion; an airlift supplied West Berlin through the Soviet blockade (1948–1949).</p>
      <p><b>Alliances.</b> The US built a ring of them: <b>NATO</b> (1949), ANZUS (1951), SEATO (1954) and the Baghdad Pact, later CENTO (1955), with treaties binding Japan, South Korea and Taiwan. The Soviet Union answered with the <b>Warsaw Pact</b> (1955) and Comecon, its trading bloc, and allied with communist China (1950) until the two fell out around 1960.</p>
      <p><b>A global contest.</b> Each side offered the newly independent states aid, arms, loans and a model of development, and each backed friendly governments, rebels and coups. Where they met, wars were fought by others: <b>proxy wars</b> in Korea, Vietnam, the Congo, Angola, Afghanistan and Central America. The US helped overthrow governments it judged too close to communism, in Iran (1953) and Guatemala (1954), and backed the coup against Chile’s elected president (1973); the Soviet Union crushed revolts in its own bloc, in Hungary (1956) and Czechoslovakia (1968).</p>
      <p><b>The third way.</b> Many new states refused to choose. At <b>Bandung</b>, Indonesia, in ${M.NAM.bandung}, ${M.NAM.bandungStates} Asian and African states met to oppose colonialism; in ${M.NAM.belgrade}, at Belgrade, ${M.NAM.founders} states led by India’s Nehru, Egypt’s Nasser, Indonesia’s Sukarno, Ghana’s Nkrumah and Yugoslavia’s Tito founded the <b>Non-Aligned Movement</b>. (Non-alignment did not stop its members taking aid from both sides.)</p>
      <p>The figure runs from ${M.BLOCS.y0} to ${M.BLOCS.y1}: ${red('red')} the United States and its allies, ${blue('blue')} the Soviet Union and the communist states, gray the Non-Aligned founders, and a pin at each proxy war and crisis as it begins.</p>`,
    cam: { target: worldAt(15, 12), az: 0, el: 62, dist: 80 }, lit: 'east', look: { bloc: 1 }, scene: 'bloc',
    fig: 'The blocs, 1945–1990',
  },
  {
    kicker: '8.3', title: 'Effects of the Cold War', sub: 'the arms race, the proxy wars and the nonaligned',
    body: `
      <p class="lede">The superpowers never fought each other directly, largely because each could destroy the other. Instead the Cold War produced an arms race, a space race, and wars fought by and among their clients, most of them in Asia, Africa and Latin America.</p>
      <table class="data">
        <tr><th>year</th><th>US warheads</th><th>Soviet warheads</th></tr>
        ${[1950, 1960, 1970, 1980, 1990].map(y => `<tr><td>${y}</td><td>${K(W('us', y))}</td><td>${K(W('su', y))}</td></tr>`).join('')}
      </table>
      <p>(Estimates: Kristensen and Norris, <i>Bulletin of the Atomic Scientists</i>, rounded.) The US stockpile peaked at about ${K(M.PEAK.us[1])} in ${M.PEAK.us[0]}; the Soviet one at about ${K(M.PEAK.su[1])} in ${M.PEAK.su[0]}.</p>
      <p><b>The arms race.</b> The Soviet Union tested its first atomic bomb in 1949; both sides had hydrogen bombs by the mid-1950s and intercontinental missiles by the early 1960s. The result was <b>mutually assured destruction</b>: neither could attack without being destroyed. The closest call was the <b>Cuban missile crisis</b> of October 1962. After it came limits: the Limited Test Ban Treaty (1963), the Non-Proliferation Treaty (1968), SALT I (1972). Britain, France and China built bombs of their own. The rivalry went into space: the Soviet <b>Sputnik</b> (1957), the first satellite, and Yuri Gagarin, the first person in orbit (1961); the American Moon landing (1969).</p>
      <p><b>Proxy wars.</b> The <b>Korean War</b> (1950–1953) began when communist North Korea invaded the South; a UN force led by the US fought North Korea and, from late 1950, China, to an armistice near the 38th parallel. In <b>Vietnam</b> the US fought for two decades to keep the South from communist rule and failed. In <b>Angola</b>, after 1975, the Soviet Union and Cuba backed the MPLA government while the US and South Africa backed UNITA. In <b>Afghanistan</b> (1979–1989) the US, Pakistan and Saudi Arabia armed the mujahideen against a Soviet occupation. In each, most of the dead were local.</p>
      <p><b>The nonaligned</b> used the rivalry. Egypt’s Nasser took Soviet money for the Aswan High Dam after the US withdrew its offer; India took aid from both. But nonalignment was hard to keep: Cuba, a founder, was a Soviet ally.</p>
      <p><b>At home</b>, the Cold War built permanent arms industries (Eisenhower warned of a “military-industrial complex” in 1961), censorship and purges in the Soviet bloc, red scares in the West, and a competition in science, schools and sport.</p>
      <p>The figure draws the two stockpiles on graph paper, the treaties ruled across it, and each side’s arsenal as a stand of missiles, one for every ${M.ARMS.per},000 warheads: ${red('red')} the United States, ${blue('blue')} the Soviet Union.</p>`,
    cam: { target: [ST.arms, 2.4, 0.8], az: 0, el: 14, dist: 30 }, lit: 'suarms', look: {}, scene: 'arms',
    fig: 'The arms race',
  },
  {
    kicker: '8.4', title: 'Spread of communism after 1900', sub: 'revolution, civil war and land',
    body: `
      <p class="lede">Communism promised the poor land, the nation independence and the economy rapid industry under a single party. After 1917 it spread from Russia to a third of humanity, through revolution, civil war and the Red Army.</p>
      <p><b>Russia.</b> The Bolsheviks seized power in ${ev('Russian Revolution')} and won a civil war. Under Stalin, from 1928, five-year plans built heavy industry at speed and the collectivization of farms broke the peasantry; famine in 1932–1933 killed millions, and purges and labor camps millions more.</p>
      <p><b>China.</b> The Chinese Communist Party, founded in 1921, fought the Nationalists (the Guomindang) of Chiang Kai-shek from 1927. Encircled in Jiangxi, about ${n(M.MARCH.out)} Communists broke out in October 1934 on the <b>Long March</b>; fewer than 10,000 reached Shaanxi a year later, with <b>Mao Zedong</b> now their leader. Japan’s invasion (1937) forced a truce. Mao built support among peasants by redistributing land and fighting the Japanese; when the civil war resumed in 1946 the Nationalists, corrupt and inflation-wrecked, lost. Mao proclaimed the <b>People’s Republic</b> on 1 October 1949, and Chiang retreated to Taiwan.</p>
      <p>The new state took land from landlords, many of them killed, and gave it to peasants, then collectivized it. The <b>Great Leap Forward</b> (${M.LEAP.from}–${M.LEAP.to}) pushed communes and backyard steel; the famine that followed killed somewhere between about ${M.LEAP.deaths[0]} and ${M.LEAP.deaths[1]} million people (estimates vary). The <b>Cultural Revolution</b> (1966–1976) turned students against teachers, officials and the party itself.</p>
      <p><b>Elsewhere in Asia.</b> Korea was divided in 1945; the communist North invaded the South in 1950. In Vietnam, <b>Ho Chi Minh</b>’s Viet Minh fought France and won at <b>Dien Bien Phu</b> (1954); the country, split at Geneva, was united under communist rule in 1975, the year communists also took Laos and Cambodia, where the Khmer Rouge regime killed perhaps a fifth to a quarter of the population.</p>
      <p><b>Land and revolution.</b> Land reform was a demand far beyond communism. Mexico’s revolution (1910–1920) wrote it into the constitution of 1917, and President Lázaro Cárdenas (1934–1940) redistributed about 18 million hectares to peasant communities (<i>ejidos</i>). Nasser’s Egypt capped estates in 1952. In <b>Cuba</b>, Fidel Castro’s revolution (1959) seized estates and US-owned property, and by 1961 he called it socialist.</p>
      <p>The figure runs from ${M.CHINA.y0} to ${M.CHINA.y1}: the Long March, Japan’s empire (gray), the Nationalists (${blue('blue')}) and then the Communists (${red('red')}) taking China region by region, then North Korea, North Vietnam and, in 1975, the rest of Indochina. Regions and dates are approximate.</p>`,
    cam: { target: asiaAt(108, 31), az: 0, el: 60, dist: 47 }, lit: 'communists', look: {}, scene: 'china',
    fig: 'Communism in East Asia, 1934–1976',
  },
  {
    kicker: '8.5', title: 'Decolonization after 1900', sub: 'by negotiation and by force',
    body: `
      <p class="lede">Between 1945 and 1975 nearly every colony in Asia and Africa became an independent state. Some won it at the table, after years of mass protest; others had to fight for it, often for a decade.</p>
      <p><b>By negotiation.</b> In <b>India</b> the Indian National Congress, led by Mohandas Gandhi and Jawaharlal Nehru, mobilized millions in nonviolent campaigns; a weakened Britain left in 1947. In the <b>Gold Coast</b> Kwame Nkrumah’s Convention People’s Party organized strikes and boycotts (“positive action”), won elections, and led the colony to independence as <b>Ghana</b> in ${M.AF.find(e => e.c === 'Ghana').y}, the first in sub-Saharan Africa. France offered its West African colonies a vote in 1958 (only Guinea chose independence at once), then let almost all go in 1960, the <b>“Year of Africa,”</b> when ${M.YEAR_OF_AFRICA} African states became independent. In Kenya Britain crushed the Mau Mau rising (1952–1960), then negotiated with Jomo Kenyatta; Kenya was independent in 1963.</p>
      <p><b>By armed struggle.</b> Where settlers were many or the colonizer would not leave, it took war. In <b>Algeria</b>, home to about a million European settlers, the FLN fought France from ${M.ALGERIA.from} to ${M.ALGERIA.to}; the dead numbered ${M.ALGERIA.deaths}. In <b>Vietnam</b> (1946–1954) and <b>Indonesia</b> (1945–1949) nationalists fought the French and the Dutch. Portugal held on longest: wars in <b>Angola, Mozambique and Guinea-Bissau</b> from 1961 ended only after a revolution in Lisbon in 1974. White-minority Rhodesia declared its own independence in 1965 and fought African guerrillas until majority rule, as <b>Zimbabwe</b>, in 1980.</p>
      <p><b>Ideas and pressure.</b> Pan-Africanism, Négritude (Léopold Senghor, Aimé Césaire) and Arab nationalism gave the movements a shared cause. Nationalist governments seized control of foreign-owned resources: Egypt’s Gamal Abdel Nasser nationalized the <b>Suez Canal</b> in 1956, and when Britain, France and Israel invaded, the United States and the Soviet Union forced them out, proof that the old powers could no longer act alone. The superpowers, the UN and world opinion all pressed for independence.</p>
      <table class="data">
        <tr><th>year</th>${M.UN.filter((r, i) => i % 2 === 0).map(r => `<th>${r[0]}</th>`).join('')}</tr>
        <tr><td>UN members</td>${M.UN.filter((r, i) => i % 2 === 0).map(r => `<td>${r[1]}</td>`).join('')}</tr>
        <tr><td>independent African states</td>${M.UN.filter((r, i) => i % 2 === 0).map(r => `<td>${M.afStates(r[0])}</td>`).join('')}</tr>
      </table>
      <p>The figure is Africa from ${M.AFRICA.y0} to ${M.AFRICA.y1}, each country rising in its year of independence: ${red('red')} if won by negotiation, ${blue('blue')} if by armed struggle, gray while still ruled from outside. On the graph paper, the UN’s members, which nearly doubled from ${un(1955)} in 1955 to ${un(1975)} in 1975.</p>`,
    cam: { target: [ST.africa, 1.8, -1.2], az: 0, el: 48, dist: 60 }, lit: 'negotiated', look: {}, scene: 'africa',
    fig: 'Africa’s independence, and the UN',
  },
  {
    kicker: '8.6', title: 'Newly independent states', sub: 'borders, refugees and development',
    body: `
      <p class="lede">Independence was the start, not the end. The new states inherited borders drawn by empires, economies built to export raw materials, and peoples who had never shared a government, and many paid for it in partition, civil war and migration.</p>
      <p><b>Partition.</b> British India split along religious lines into a Muslim-majority <b>Pakistan</b>, in two wings 1,600 km apart, and a secular but Hindu-majority <b>India</b> (August 1947). The border, drawn in five weeks by a British lawyer, Cyril Radcliffe, was published two days after independence. About ${M.PART.mid} million people crossed it, Muslims to Pakistan and Hindus and Sikhs to India (estimates run from ${M.PART.displaced[0]} to ${M.PART.displaced[1]} million), and between ${n(M.PART.dead[0] * 1e6)} and ${M.PART.dead[1]} million were killed in the violence. India and Pakistan went to war over <b>Kashmir</b> within months; it is still divided. East Pakistan broke away as <b>Bangladesh</b> in 1971.</p>
      <p>In <b>Palestine</b>, Britain’s mandate ended in 1948 with the founding of Israel and war with its Arab neighbors; about ${M.NAKBA.refugees[0]},000–${M.NAKBA.refugees[1]},000 Palestinians fled or were expelled (the <i>Nakba</i>). In Nigeria the war over Biafra’s secession (1967–1970) and in the Congo the crisis of 1960–1965 showed how colonial borders could hold rival peoples in one state.</p>
      <p><b>Migration.</b> People moved toward the old imperial centers: South Asians and Caribbean people to Britain (the <i>Windrush</i> generation, from 1948), Algerians to France, Indonesians and Surinamese to the Netherlands. When Algeria became independent most of its European settlers, the <i>pieds-noirs</i>, about 900,000 people, left for France.</p>
      <p><b>Building the state.</b> Many new governments took charge of their economies. Nehru’s India planned industry in <b>five-year plans</b> (from 1951) and, under Indira Gandhi, backed the <b>Green Revolution</b> in grain; Nasser’s Egypt built the <b>Aswan High Dam</b> (1960–1970) with Soviet aid; Julius Nyerere’s Tanzania moved farmers into collective <i>ujamaa</i> villages. Many states became one-party regimes or fell to military coups; Nkrumah himself was overthrown in 1966. Critics called continued economic dependence on the former rulers <b>neocolonialism</b>.</p>
      <p>The figure is South Asia from ${M.monthOf(M.PART.y0)} to ${M.monthOf(M.PART.y1)}: British rule (gray) gives way to ${red('red')} Pakistan and ${blue('blue')} India; then the refugees cross the new border in Punjab and in Bengal, each in the color of the state they are going to.</p>`,
    cam: { target: saAt(81, 24), az: 0, el: 60, dist: 70 }, lit: 'refugees', look: {}, scene: 'part',
    fig: 'The partition of India, 1947',
  },
  {
    kicker: '8.7', title: 'Global resistance to established power structures after 1900', sub: 'nonviolence, armed struggle and protest',
    body: `
      <p class="lede">Across the century people challenged the powers over them: empires, racial orders, dictatorships, the superpowers themselves. Some chose mass nonviolence; others took up arms; many movements did both at different times.</p>
      <table class="data">
        <tr><th>leader</th><th>where</th><th>how</th><th>when</th></tr>
        ${M.RESIST.map(r => `<tr><td>${r.who}</td><td>${r.where}</td><td>${r.how}</td><td>${r.when}</td></tr>`).join('')}
      </table>
      <p><b>Nonviolence.</b> Gandhi’s <b>satyagraha</b> (“truth force”) broke unjust laws openly and accepted the punishment, to shame the ruler and win the onlookers. In 1930 he walked ${M.SALT.km} km from his ashram at Sabarmati to the sea at Dandi to make salt, which British law taxed and reserved to the government; ${M.SALT.marchers} marchers set out, tens of thousands joined along the way, and more than ${n(M.SALT.jailed)} Indians were jailed in the campaign of civil disobedience that followed. <b>Martin Luther King Jr.</b> carried the method into the American civil rights movement, from the Montgomery bus boycott (1955–1956) to the March on Washington (1963); from a Birmingham jail he wrote that “injustice anywhere is a threat to justice everywhere.”</p>
      <p><b>Apartheid.</b> From ${M.MANDELA.apartheid} South Africa’s National Party built <b>apartheid</b>, legal separation by race: pass laws, segregated residential areas, and “homelands” for Black South Africans. The African National Congress resisted without violence until police at <b>Sharpeville</b> killed ${M.MANDELA.killed} protesters (${M.dateOf(M.MANDELA.sharpeville)}) and the ANC was banned; <b>Nelson Mandela</b> then helped found its armed wing (1961). At his trial in 1964 he called democracy “an ideal for which I am prepared to die.” He spent ${M.MANDELA.years} years in prison; international boycotts and sanctions and resistance at home brought his release in 1990 and his election as president in ${M.MANDELA.president}.</p>
      <p><b>Armed movements</b> challenged governments too: the FLN in Algeria, the guerrillas of southern Africa, and in Peru the Maoist <b>Shining Path</b>, whose war from 1980 killed tens of thousands. <b>1968</b> brought protests around the world: students and workers in Paris; the Prague Spring, crushed by Warsaw Pact tanks; students in Mexico City, shot by soldiers at Tlatelolco. In <b>Iran</b> (1979) a revolution led by clerics overthrew the US-backed shah. In <b>Tiananmen Square</b> (1989) Chinese students demanding democracy were crushed by the army. Movements for women’s rights and liberation theology, which joined Catholic faith to the cause of the poor in Latin America, challenged older orders as well.</p>
      <p>The figure is the Salt March, ${M.dateOf(M.SALT.start)} to ${M.dateOf(M.SALT.salt)}: the road to the sea drawn day by day, Gandhi (${red('red')}) at the head of the marchers, the crowd behind him growing as villages join.</p>`,
    cam: { target: saAt(72.4, 22.0), az: 0, el: 58, dist: 16 }, lit: 'saltmarch', look: { salt: 1 }, scene: 'salt',
    fig: 'The Salt March, 1930',
  },
  {
    kicker: '8.8', title: 'End of the Cold War', sub: '1985–1991',
    body: `
      <p class="lede">The Cold War ended not in war but in the collapse of one side. Between 1989 and 1991 communist rule ended across Eastern Europe, Germany reunited, and the Soviet Union broke into ${M.SUCCESSORS} independent states.</p>
      <p><b>A failing economy.</b> By the 1980s the Soviet command economy was stagnating: farms could not feed the country, industry made goods no one wanted, and growth had all but stopped. Oil revenue collapsed when world prices fell in 1986. Matching the American arms build-up of the 1980s, including Reagan’s <b>Strategic Defense Initiative</b> (1983), cost what the Soviet Union could not afford, and the war in <b>Afghanistan</b> (1979–1989) killed about 15,000 Soviet soldiers for nothing.</p>
      <p><b>Gorbachev.</b> Mikhail Gorbachev, leader from 1985, tried to save the system by reforming it: <b>glasnost</b> (openness: free speech, the truth about the past) and <b>perestroika</b> (restructuring the economy). He signed the INF Treaty with Reagan (1987), withdrew from Afghanistan, and let it be known that the Soviet Union would no longer send tanks to keep Eastern Europe communist. Openness let Soviet peoples voice grievances, and nationalist movements grew in the Baltic states, the Caucasus and Ukraine.</p>
      <p><b>1989.</b> In Poland the <b>Solidarity</b> trade union, born in the Gdańsk shipyards in 1980 and banned under martial law, won the free seats in the elections of June 1989. Hungary opened its border; East Germans fled west, and on 9 November the <b>Berlin Wall</b> opened. Czechoslovakia’s Velvet Revolution, Bulgaria and Romania followed by December. Germany reunited in October 1990.</p>
      <p><b>1991.</b> Hard-liners tried to overthrow Gorbachev in August; the coup collapsed in three days, and republic after republic declared independence. The Soviet Union was dissolved on 26 December 1991, and the United States was left the only superpower. Communist parties kept power in China, Vietnam, Laos, North Korea and Cuba; China had already opened its economy to markets under Deng Xiaoping (from 1978) while crushing the democracy movement in 1989.</p>
      <p>The figure runs from ${M.END.y0} to ${M.monthOf(M.END.y1)}: ${blue('blue')} communist rule, each state turning ${red('red')} as it leaves, Russia gray as the Soviet Union’s successor, and pins where the end came.</p>`,
    cam: { target: worldAt(62, 42), az: 0, el: 60, dist: 52 }, lit: 'left', look: { end: 1 }, scene: 'end',
    fig: 'Communist rule ends, 1989–1991',
  },
  {
    kicker: '8.9', title: 'Causation in the age of the Cold War and decolonization', sub: 'why it happened, and what it caused',
    body: `
      <p class="lede">Causation means naming the causes of a development and its effects, and judging which mattered most. The unit’s three great changes were connected: the world wars weakened the empires; the Cold War shaped how they fell; and the new states, with resistance movements everywhere, helped end the Cold War order.</p>
      <table class="data">
        <tr><th></th><th>causes</th><th>effects</th></tr>
        <tr><td>decolonization</td><td>empires drained by two world wars; nationalist mass movements; Japan’s defeat of the Europeans in Asia; self-determination in the Atlantic Charter and the UN; superpower pressure</td><td>about a hundred new states; partition and refugees; the Non-Aligned Movement; migration to the old imperial centers; state-led development</td></tr>
        <tr><td>the Cold War</td><td>opposed ideologies; the Soviet hold on Eastern Europe; the power vacuum of 1945; the atomic bomb</td><td>alliances and an arms race; proxy wars in Asia, Africa and Latin America; aid and coups; the space race</td></tr>
        <tr><td>the spread of communism</td><td>war and its chaos; peasant demands for land; anti-colonial nationalism (Vietnam); Soviet support</td><td>one-party states; collectivization and famine; land reform; wars in Korea and Indochina</td></tr>
        <tr><td>the end of the Cold War</td><td>Soviet economic failure; the costs of the arms race and Afghanistan; Gorbachev’s reforms; nationalism and popular movements</td><td>the Soviet Union dissolved into ${M.SUCCESSORS} states; Germany reunited; the United States the sole superpower</td></tr>
      </table>
      <p><b>Weighing causes.</b> Was decolonization won by the colonized or given up by the colonizers? Both: mass movements made colonies costly to hold, and the war made the powers less able to pay the cost. Britain left India, where resistance was mass and mostly nonviolent, in 1947; France fought for Algeria, where a million settlers lived, until 1962. Why the Cold War ended is argued the same way: Western pressure, Soviet economic decline, Gorbachev’s choices, and the people of Eastern Europe all played a part.</p>
      <p><b>Continuity and change.</b> Empires ended, but inequalities between rich and poor countries, borders drawn by outsiders, and great-power interference outlasted them. The century’s ideologies, nationalism above all, proved stronger than its empires.</p>
      <p>The figure is the unit on one strip: decolonization (${red('red')}) and resistance movements (gray) above, the Cold War and communism (${blue('blue')}) below; the bars are the world wars, the Cold War and the great wave of independence.</p>`,
    cam: { target: [ST.time - 0.8, 0.5, 0], az: 0, el: 12, dist: 70 }, lit: 'timeline', look: {}, scene: 'time',
    fig: 'The unit on one strip',
  },
];

const yearFact = (f, s) => [['year', `${Math.floor(f(s.c))}`]];
export const PLATES = {
  free: { text: 'States independent since 1945, each rising in the year it became independent. Some (India, Ghana) won independence by negotiation after mass movements; others (Indonesia, Algeria, Angola) by war.', facts: s => [...yearFact(M.coverYear, s), ['new states on this map', `${NOW.free}`]] },
  colonial: { text: 'Colonial rule in 1945: colonies, protectorates, League of Nations mandates and trust territories, ruled by Britain, France, the Netherlands, Belgium, Portugal, Spain and others.', facts: () => [['1945', 'most of Africa, South and Southeast Asia'], ['last', 'Namibia, 1990']] },
  disputed: { text: 'Western Sahara: Spain withdrew in 1976; Morocco and, until 1979, Mauritania moved in, and the Polisario Front fought for independence. Its status is still disputed.', facts: () => [['Spain leaves', '1976'], ['status', 'disputed']] },
  britain: { text: 'The British Empire in 1945, the largest in history: India, Burma, Malaya, much of Africa, mandates in the Middle East. India went first, in 1947.', facts: () => [['first to go', 'India and Pakistan, 1947'], ['in Africa', 'Ghana, 1957 … Zimbabwe, 1980']] },
  france: { text: 'France’s empire in 1945: North and West Africa, Madagascar, Indochina and the Levant. It fought to keep Indochina and Algeria, and let most of its African colonies go in 1960.', facts: () => [['Indochina', 'lost 1954'], ['Algeria', 'independent 1962']] },
  otheremp: { text: 'The other empires: the Netherlands (Indonesia), Belgium (the Congo), Portugal (Angola, Mozambique), Spain, Italy’s former colonies, the US (the Philippines), Australia (Papua) and Japan (Korea, until 1945).', facts: () => [['Philippines', '1946'], ['Indonesia', '1949'], ['Congo', '1960'], ['Angola', '1975']] },
  lifelines: { text: 'The lanes of empire. Britain’s ran through the Mediterranean and the Suez Canal to India and Singapore; France’s across the Mediterranean to North Africa and round to West Africa.', facts: () => M.LANES.map(l => [l.pal === 'red' ? 'Britain' : 'France', l.name]) },
  west: { text: 'The United States and its allies: NATO (1949) and a ring of treaties round the Soviet Union and China: ANZUS, SEATO, the Baghdad Pact (CENTO), Japan, South Korea, Taiwan.', facts: s => [...yearFact(M.blocYear, s), ['latest', M.blocNote(M.blocYear(s.c))]] },
  east: { text: 'The Soviet Union, the communist governments of Eastern Europe (the Warsaw Pact, 1955), China (from 1949; split with Moscow around 1960), North Korea, North Vietnam, Cuba, and later Soviet allies in Africa and Afghanistan.', facts: s => yearFact(M.blocYear, s) },
  nam: { text: `The Non-Aligned Movement’s ${M.NAM.founders} founders (Belgrade, ${M.NAM.belgrade}), led by Nehru, Nasser, Sukarno, Nkrumah and Tito. Bandung (${M.NAM.bandung}) came first. Today it has ${M.NAM.today} members.`, facts: () => [['Bandung', `${M.NAM.bandung}, ${M.NAM.bandungStates} states`], ['Belgrade', `${M.NAM.belgrade}, ${M.NAM.founders} founders`]] },
  proxy: { text: 'Where the Cold War turned hot: crises and wars fought by the superpowers’ allies and clients, or by one superpower against the other’s.', facts: s => M.PROXY.filter(p => p.a <= M.blocYear(s.c)).map(p => [p.name, `${p.a}${p.b > p.a ? `–${p.b}` : ''}`]) },
  left: { text: 'States that left communist rule or the Soviet Union, 1989–1992, each turning in the month it did: Eastern Europe in 1989, the Soviet republics after the failed coup of August 1991.', facts: s => [['now', M.monthOf(M.endYear(s.c))], ['latest', M.latest(M.LEFT.map(l => [l.y, l.what]), M.endYear(s.c), '—')]] },
  still: { text: 'Communist rule. In Eastern Europe, Mongolia and the Soviet Union it ended in 1989–1991; in China, Vietnam, Laos, North Korea and Cuba it went on.', facts: () => [['still ruling', M.STILL.join(', ')]] },
  russia: { text: 'Russia, the Soviet Union’s successor state, from 26 December 1991; it took the Soviet seat on the UN Security Council.', facts: () => [['successor states', `${M.SUCCESSORS}`]] },
  wall: { text: 'Where the end came: Solidarity’s shipyard strikes in Gdańsk (1980), the Soviet withdrawal from Kabul, Tiananmen Square (where the party held on), the Berlin Wall, Moscow’s failed coup.', facts: s => M.END_PINS.filter(p => p.y <= M.endYear(s.c)).map(p => [p.name, M.monthOf(p.y)]) },
  usarms: { text: 'US nuclear warheads, thousands (estimates). The stockpile grew fastest in the late 1950s and peaked in 1967.', facts: s => { const y = M.armsYear(s.c); return [['year', `${Math.floor(y)}`], ['warheads', K(W('us', y))], ['peak', `about ${K(M.PEAK.us[1])}, ${M.PEAK.us[0]}`]]; } },
  suarms: { text: 'Soviet nuclear warheads, thousands (estimates). The Soviet stockpile passed the American in the late 1970s and peaked in the mid-1980s.', facts: s => { const y = M.armsYear(s.c); return [['year', `${Math.floor(y)}`], ['warheads', K(W('su', y))], ['peak', `about ${K(M.PEAK.su[1])}, ${M.PEAK.su[0]}`]]; } },
  treaties: { text: 'Arms control, after the Cuban missile crisis: the Limited Test Ban (1963), the Non-Proliferation Treaty (1968), SALT I (1972), and the INF Treaty (1987), the first to scrap a whole class of missiles.', facts: () => M.TREATIES.map(([y, t]) => [t, `${y}`]) },
  usstand: { text: `The US arsenal, one missile per ${M.ARMS.per},000 warheads.`, facts: s => [['warheads', K(W('us', M.armsYear(s.c)))]] },
  sustand: { text: `The Soviet arsenal, one missile per ${M.ARMS.per},000 warheads.`, facts: s => [['warheads', K(W('su', M.armsYear(s.c)))]] },
  communists: { text: 'Communist control: the Shaanxi base after the Long March, then China region by region in the civil war (1946–1950) and Tibet (1950–1951); North Korea (1948), North Vietnam (1954), and in 1975 South Vietnam, Laos and Cambodia. A schematic: dates and regions are approximate.', facts: s => [['now', M.monthOf(M.chinaYear(s.c))], ['latest', M.latest(M.CHINA_NOTES, M.chinaYear(s.c))]] },
  opponents: { text: 'The Nationalists (Guomindang) of Chiang Kai-shek, who ruled China from Nanjing and lost the civil war, then held Taiwan; and the anti-communist governments of South Korea and South Vietnam.', facts: () => [['to Taiwan', 'December 1949'], ['South Vietnam', 'until April 1975']] },
  japan: { text: 'Japan’s empire: Taiwan (1895), Korea (1910), Manchuria (1931–1932), eastern China (from 1937), Southeast Asia (1941–1942). It ended with Japan’s surrender in August 1945.', facts: () => M.JAPAN.map(j => [j.name, 'to 1945']) },
  longmarch: { text: 'The Long March, October 1934 to October 1935: the Red Army broke out of Jiangxi and marched west and north to Shaanxi. Mao Zedong became its leader on the way (Zunyi, January 1935).', facts: () => [['set out', `about ${n(M.MARCH.out)}`], ['arrived', 'fewer than 10,000'], ['leader', 'Mao Zedong']] },
  asiapins: { text: 'Capitals and battles: Yan’an, the Communists’ wartime base; Beijing, where Mao proclaimed the People’s Republic; Taipei; Pyongyang; Dien Bien Phu; Saigon.', facts: () => M.CHINA_PINS.map(p => [p.name, M.monthOf(p.y)]) },
  negotiated: { text: 'Independence won by negotiation, usually after years of mass parties, strikes and boycotts: Ghana (1957), French West and Equatorial Africa (1960), Nigeria (1960), Kenya (1963) after Mau Mau, and most of the rest.', facts: s => { const y = M.afYear(s.c), e = M.afNow(y); return [['year', `${Math.floor(y)}`], ['latest', e ? `${e.c}, ${e.y}` : '—']]; } },
  armed: { text: 'Independence won by armed struggle: Algeria against France (1954–1962), Guinea-Bissau, Angola and Mozambique against Portugal (1961–1974), Zimbabwe against white-minority Rhodesia, Namibia against South Africa.', facts: () => M.AF.filter(e => e.how === 'arm').map(e => [e.c, `${e.y}`]) },
  colonialaf: { text: 'Colonial rule in Africa: British, French, Belgian, Portuguese, Spanish and Italian, and South Africa’s rule of Namibia. Western Sahara stays gray: Spain left in 1976, but it is not independent.', facts: s => [['year', `${Math.floor(M.afYear(s.c))}`], ['independent African states', `${M.afStates(M.afYear(s.c))}`]] },
  un: { text: 'UN member states every five years. Nearly every new member was a former colony.', facts: s => [['year', `${Math.floor(M.afYear(s.c))}`], ['members', `${M.unAt(M.afYear(s.c))}`]] },
  pakistan: { text: 'Pakistan, independent on 14 August 1947: the Muslim-majority provinces of the northwest and East Bengal, 1,600 km apart. East Pakistan became Bangladesh in 1971.', facts: () => [['independent', M.dateOf(M.PART.pk)], ['leader', 'Muhammad Ali Jinnah']] },
  india: { text: 'India, independent on 15 August 1947, a secular republic (1950) with a Hindu majority and tens of millions of Muslims who stayed.', facts: () => [['independent', M.dateOf(M.PART.in)], ['prime minister', 'Jawaharlal Nehru']] },
  raj: { text: 'British India, with the princely states, which had to join India or Pakistan in 1947. Burma and Ceylon, ruled separately, became independent in 1948.', facts: () => [['Burma', '4 January 1948'], ['Ceylon', '4 February 1948']] },
  refugees: { text: `The refugees of partition: Muslims (red) going to Pakistan, Hindus and Sikhs (blue) going to India, across Punjab and Bengal. About ${M.PART.mid} million moved; between ${n(M.PART.dead[0] * 1e6)} and ${M.PART.dead[1]} million were killed (estimates vary).`, facts: s => [['now', M.monthOf(M.partYear(s.c))], ['displaced', `${M.PART.displaced[0]}–${M.PART.displaced[1]} million`]] },
  kashmir: { text: 'Kashmir: a Muslim-majority princely state whose Hindu ruler joined India in October 1947 as Pakistani tribesmen invaded. The war ended with a ceasefire line in January 1949; the state is still divided.', facts: () => [['war', 'October 1947 – January 1949']] },
  saltmarch: { text: `The Salt March: Gandhi and ${M.SALT.marchers} followers walked ${M.SALT.km} km from Sabarmati to Dandi and broke the salt law by making salt from the sea, 6 April 1930.`, facts: s => { const d = M.saltDay(s.c); return [['date', M.dateOf(Math.min(d, M.SALT.salt))], ['walked', `${Math.round(M.SALT.km * M.saltU(d))} km`], ['jailed after', `more than ${n(M.SALT.jailed)}`]]; } },
  timeline: { text: 'The unit on one strip, 1910–2000. Pins: decolonization red, resistance movements gray (above); the Cold War and communism blue (below).', facts: s => { const y = M.timeYear(s.c), e = M.eventAt(y); return [['year', `${Math.round(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};
