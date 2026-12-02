// The chapter, page by page (one per topic of Period 8 in the College Board's Course and Exam Description, fall 2026):
// text on the left; for the figure, the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const k = x => Math.round(x).toLocaleString('en-US');
const pct = (a, b) => Math.round(100 * (a / b - 1));
const yr = t => Math.floor(t);
const reg = st => M.REG[st];
const W = M.WARHEADS;

export const PAGES = [
  {
    kicker: 'Period 8', title: 'Cold War and civil rights', sub: '1945–1980',
    body: `
      <p class="lede">The United States came out of the Second World War the richest and strongest nation on earth, and spent the next thirty-five years trying to lead a divided world while it argued at home over who was fully included in American democracy.</p>
      <p>The figure is the world from ${M.SCN.world.y0} to ${M.SCN.world.y1}. The wartime alliance with the Soviet Union broke apart within two years. Red is the United States and the allies it bound to itself by treaty; blue is the Soviet Union, the states of its bloc and the other communist governments; dark is the <b>nonaligned</b> world. The pins are the crises, one after another, where the two sides came closest to war or fought through others.</p>
      <p>The College Board organizes the period around three key concepts:</p>
      <table class="data">
        <tr><th>key concept</th><th>in short</th></tr>
        <tr><td>8.1 The Cold War</td><td>Facing an uncertain postwar world, the US asserted global leadership: <b>containment</b> of communism, a free-market world economy, an international security system, with far-reaching consequences at home and abroad. Cold War policies raised debates over federal power and civil liberties.</td></tr>
        <tr><td>8.2 Rights and liberalism</td><td>New movements for civil rights, and liberal efforts to expand the role of government, provoked political and cultural responses on the left and the right.</td></tr>
        <tr><td>8.3 Prosperity and change</td><td>Postwar economic growth and population shifts (the baby boom, the suburbs, the Sun Belt) changed society, politics and culture, and fed sharp moral and political debates.</td></tr>
      </table>
      <p><b>Context.</b> The period opens on the settlements of 1945: Yalta and Potsdam left Soviet armies in Eastern Europe and Germany divided into zones; the United Nations was founded; the atomic bomb had been used. The New Deal had made Americans expect an active federal government, and the war had sent African Americans, Mexican Americans and women into the armed forces and war industries, raising demands that the “Double V” campaign had named: victory abroad and at home.</p>
      <p>The period closes in 1980 on a different mood: after Vietnam, Watergate and the oil shocks, trust in government had fallen, the liberal consensus had cracked, and a conservative movement was ready to win power.</p>`,
    cam: { target: [ST.world, 0, 1.2], az: 0, el: 58, dist: 98 }, lit: 'hot', look: {}, scene: 'world',
    fig: 'The world splits into blocs, 1945–1980',
  },
  {
    kicker: '8.2', title: 'The Cold War from 1945 to 1980', sub: 'containment, in Europe and in Korea',
    body: `
      <p class="lede">The Cold War was a rivalry between the United States and the Soviet Union for power and influence that never became a direct war between them, but swung between confrontation, war through others, and periods of coexistence.</p>
      <p><b>Containment.</b> In the “Long Telegram” from Moscow (February 1946, about 5,300 words) and an article signed “X” (1947), the diplomat <b>George Kennan</b> argued that Soviet expansion should be met with firm counterpressure wherever it pushed. Churchill had already spoken of an “iron curtain” across Europe (March 1946).</p>
      <table class="data">
        <tr><th>year</th><th>measure</th><th>what it did</th></tr>
        <tr><td>1947</td><td><b>Truman Doctrine</b></td><td>$${M.TRUMAN.aid} million for Greece, fighting a communist-led insurgency, and Turkey, pressed by the USSR: the US would support “free peoples” resisting subjugation</td></tr>
        <tr><td>1947</td><td>National Security Act</td><td>created the Department of Defense, the National Security Council and the CIA</td></tr>
        <tr><td>1948–52</td><td><b>Marshall Plan</b></td><td>about $${(M.MARSHALL_TOTAL / 1000).toFixed(1)} billion to rebuild Western Europe and weaken communist parties there; the Soviets refused it for their bloc</td></tr>
        <tr><td>1948–49</td><td><b>Berlin Airlift</b></td><td>when Stalin blockaded West Berlin, the US and Britain supplied it by air: about ${M.BERLIN.tons} million tons in about ${k(M.BERLIN.flights)} flights</td></tr>
        <tr><td>1949</td><td><b>NATO</b></td><td>the first US peacetime military alliance: an attack on one member is an attack on all</td></tr>
        <tr><td>1950</td><td><b>NSC-68</b></td><td>a secret plan to triple defense spending and build up conventional and nuclear forces</td></tr>
      </table>
      <p>In 1949 the Soviet Union tested an atomic bomb and the communists won China’s civil war. In June 1950 North Korea invaded the South. The <b>Korean War</b> was fought under the United Nations flag: after the North reached the <b>Pusan perimeter</b>, MacArthur landed at <b>Inchon</b> (September 15) and drove to the Yalu, until China entered and pushed the UN forces back. Truman fired MacArthur for publicly demanding a wider war, and the war settled into stalemate near the 38th parallel until the armistice of ${M.monthOf(M.KOREA.armistice).replace(/^\w+/, 'July')}. About ${k(M.KOREA.usDead)} Americans died in the theater. It was a <b>limited war</b> for a limited goal, and it militarized containment in Asia.</p>
      <p><b>Fluctuation.</b> Eisenhower’s “New Look” relied on nuclear weapons (“massive retaliation”); the Soviets answered NATO with the <b>Warsaw Pact</b> (1955). After Stalin died, Khrushchev spoke of “peaceful coexistence,” but crises followed: Hungary (1956), Sputnik (1957), the U-2 (1960), the <b>Berlin Wall</b> (1961), the Cuban missile crisis (1962). Kennedy answered with “flexible response.” Under Nixon and Kissinger came <b>détente</b>: Nixon in China and the SALT I arms treaty (1972), the Helsinki Accords (1975). It ended with the Soviet invasion of Afghanistan in December 1979.</p>`,
    cam: { target: [ST.europe + 2.2, 0.3, 0.6], az: 0, el: 54, dist: 66 }, lit: 'un', look: {}, scene: 'europe',
    fig: 'Containment: Europe and Korea, 1947–1955',
  },
  {
    kicker: '8.3', title: 'The Red Scare', sub: 'hunting communists at home, 1947–1954',
    body: `
      <p class="lede">Fear of communism abroad became a hunt for communists at home. Both parties supported containing communism; Americans argued over how far the government could go in exposing suspected communists without destroying the liberties it was defending.</p>
      <p><b>The causes.</b> Soviet espionage was real: spies had passed atomic secrets, and the Soviet bomb (1949), the “loss” of China (1949) and the Korean War (1950) made the danger feel close. Politicians found that charging opponents with being “soft on communism” won votes.</p>
      <table class="data">
        <tr><th>year</th><th>event</th></tr>
        <tr><td>1947</td><td>Truman’s <b>Executive Order 9835</b> sets up loyalty reviews of federal employees</td></tr>
        <tr><td>1947</td><td>The <b>House Un-American Activities Committee</b> (HUAC, a standing committee since 1945, created 1938) investigates Hollywood; the <b>Hollywood Ten</b> refuse to answer, go to prison and are blacklisted</td></tr>
        <tr><td>1948–50</td><td>Whittaker Chambers accuses <b>Alger Hiss</b>, a former State Department official; Hiss is convicted of perjury (1950)</td></tr>
        <tr><td>1950</td><td>At Wheeling, West Virginia, Senator <b>Joseph McCarthy</b> claims to hold a list of communists in the State Department</td></tr>
        <tr><td>1950</td><td>The <b>McCarran Internal Security Act</b> requires communist groups to register, passed over Truman’s veto</td></tr>
        <tr><td>1951</td><td><i>Dennis v. United States</i> upholds convictions of Communist Party leaders under the Smith Act</td></tr>
        <tr><td>1953</td><td>Julius and Ethel <b>Rosenberg</b> executed for atomic espionage; Eisenhower’s Executive Order 10450 bars “sexual perversion” from federal jobs: the <b>Lavender Scare</b> drove thousands of gay men and lesbians from government work</td></tr>
        <tr><td>1954</td><td>The televised <b>Army–McCarthy hearings</b> (${M.HEARINGS.days} days); the Senate censures McCarthy, ${M.CENSURE.yes}–${M.CENSURE.no}</td></tr>
      </table>
      <p><b>The effects.</b> Thousands lost jobs on thin or secret evidence; teachers and officials signed loyalty oaths; unions expelled communist-led locals; entertainers were blacklisted. Dissent of any kind, including civil rights activism (Paul Robeson lost his passport), could be branded subversive.</p>
      <p><b>The debate.</b> Republican Senator <b>Margaret Chase Smith</b>’s “Declaration of Conscience” (1950) defended “the right to criticize, the right to hold unpopular beliefs, the right to protest.” Eisenhower disliked McCarthy but avoided confronting him in public. On television, the army’s counsel Joseph Welch asked McCarthy, “Have you no sense of decency?” and McCarthy’s support collapsed.</p>
      <p>The figure is a hearing room. Each seat of the audience fills in red as its person is named, faster after 1950; the television camera arrives in 1954, and with the censure the senator falls.</p>`,
    cam: { target: [ST.red, 0.9, 0.4], az: 0, el: 30, dist: 31 }, lit: 'named', look: {}, scene: 'red',
    fig: 'A hearing of the Red Scare',
  },
  {
    kicker: '8.4', title: 'Economy after 1945', sub: 'growth, the suburbs and the Sun Belt',
    body: `
      <p class="lede">For a generation after 1945 the American economy grew faster and spread its gains more widely than ever before: a burgeoning private sector, federal spending, the baby boom and new technology fed one another.</p>
      <table class="data">
        <tr><th>cause</th><th>examples</th></tr>
        <tr><td>private sector</td><td>cars, aerospace, chemicals, electronics; consumer credit (the Diners Club card, 1950); union contracts that tied wages to productivity</td></tr>
        <tr><td>federal spending</td><td>the <b>GI Bill</b> (1944): about ${M.GIBILL.users} million veterans used its education or training benefits by 1956, and it guaranteed home loans; Cold War defense spending; the <b>Federal-Aid Highway Act</b> (1956): about ${k(M.HIGHWAY.miles)} miles of interstates, $${M.HIGHWAY.bn} billion authorized, ${M.HIGHWAY.share}% federal; the National Defense Education Act (1958) after Sputnik</td></tr>
        <tr><td>the <b>baby boom</b></td><td>births rose from ${M.births(1945).toFixed(2)} million (1945) to a peak of ${M.births(M.BOOM.peak).toFixed(2)} million (${M.BOOM.peak}); about 76 million Americans were born from ${M.BOOM.from} to ${M.BOOM.to}, a market for houses, schools and goods</td></tr>
        <tr><td>technology</td><td>television, computers, jet airliners, air conditioning, the polio vaccine</td></tr>
      </table>
      <p><b>The suburbs.</b> Federal Housing Administration and VA mortgages made a house cheaper than rent for millions of white families. William Levitt mass-produced <b>Levittown</b>, New York: ${k(M.LEVITTOWN.houses)} houses, ${M.LEVITTOWN.from}–${M.LEVITTOWN.to}. The same programs <b>redlined</b> Black neighborhoods, and Levittown’s leases barred Black buyers; <i>Shelley v. Kraemer</i> (1948) made racial covenants unenforceable in court, but discrimination went on until the Fair Housing Act of 1968. The cities lost people, jobs and taxes.</p>
      <p><b>The Sun Belt.</b> Defense plants and bases, air conditioning, cheap land and low taxes drew people and industry South and West. Social mobility and higher education rose together: college enrollment boomed with the GI Bill and state universities.</p>
      <table class="data">
        <tr><th>state</th><th>1950</th><th>1980</th><th>growth</th></tr>
        ${[...M.SUNBELT, ...M.RUSTBELT].map(st => `<tr><td>${st}</td><td>${M.POP[st][0].toFixed(2)} M</td><td>${M.POP[st][1].toFixed(2)} M</td><td>+${pct(M.POP[st][1], M.POP[st][0])}%</td></tr>`).join('')}
      </table>
      <p>By 1980 the Sun Belt was a political force: its suburbs were a base of the new conservatism.</p>
      <p>The figure raises each state by its growth over the three decades (red, Sun Belt; blue, the older industrial states), draws the main interstates, and behind, births per year.</p>`,
    cam: { target: [ST.na - 1, 2.2, -2.6], az: 0, el: 40, dist: 64 }, lit: 'sunbelt', look: { sun: 1 }, scene: 'sun',
    fig: 'The Sun Belt, the interstates, the baby boom',
  },
  {
    kicker: '8.5', title: 'Culture after 1945', sub: 'mass culture and its critics',
    body: `
      <p class="lede">Mass culture became more uniform in the postwar years: the same television shows, the same advertised goods, the same suburban houses. That sameness inspired challenges from artists, intellectuals and rebellious youth.</p>
      <p><b>Television</b> was the engine. In ${M.TV[3][0]}, ${M.TV[3][1]}% of American households had a set; by ${M.TV[14 - 1][0]}, ${M.TV[14 - 1][1]}%. Network shows such as <i>I Love Lucy</i> and <i>Leave It to Beaver</i> presented a white, middle-class, suburban family with a working father and a homemaking mother, and advertising sold the products that went with it. Religious affiliation grew (Billy Graham’s crusades; “under God” added to the Pledge of Allegiance, 1954), partly as an answer to “godless communism.”</p>
      <p>The ideal of the home did not match every life: millions of married women worked for wages, and the suburbs that television showed excluded most Black and Latino families.</p>
      <table class="data">
        <tr><th>challenge</th><th>examples</th></tr>
        <tr><td>the <b>Beats</b></td><td>Allen Ginsberg, “Howl” (1956); Jack Kerouac, <i>On the Road</i> (1957); Lawrence Ferlinghetti: spontaneity, the road, contempt for conformity and consumerism</td></tr>
        <tr><td><b>rock ’n’ roll</b></td><td>rooted in Black rhythm and blues: Chuck Berry, Little Richard, Elvis Presley (on <i>The Ed Sullivan Show</i>, 1956); a teenage market alarmed parents by crossing racial lines</td></tr>
        <tr><td>critics</td><td>John Kenneth Galbraith, <i>The Affluent Society</i> (1958): private wealth amid public neglect; David Riesman, <i>The Lonely Crowd</i> (1950); William Whyte, <i>The Organization Man</i> (1956)</td></tr>
        <tr><td>films and novels</td><td><i>The Catcher in the Rye</i> (1951), <i>Rebel Without a Cause</i> (1955)</td></tr>
        <tr><td>gay Americans</td><td>the <b>Mattachine Society</b> (1950; its statement of purpose, 1951) and the Daughters of Bilitis (1955): the first lasting “homophile” organizations</td></tr>
        <tr><td>sexual norms</td><td>Alfred Kinsey’s reports (1948, 1953) showed how far behavior departed from the official morality</td></tr>
      </table>
      <p>These challenges were small in the 1950s, but they prepared the youth culture, the counterculture and the gay rights movement of the 1960s.</p>
      <p>In the figure, a Levittown street: each roof gets an antenna once its household’s share of the country has a set, and behind it the share draws itself.</p>`,
    cam: { target: [ST.levit, 1.8, 1.2], az: 0, el: 30, dist: 37 }, lit: 'antennas', look: {}, scene: 'levit',
    fig: 'A Levittown street, and the television',
  },
  {
    kicker: '8.6', title: 'Early steps in the civil rights movement', sub: 'the 1940s and 1950s',
    body: `
      <p class="lede">Seeking to fulfill the promises of Reconstruction, civil rights activists won legal and political victories against segregation in the 1940s and 1950s, but progress toward equality was slow and met fierce resistance.</p>
      <p><b>All three branches</b> acted, pushed by activists.</p>
      <table class="data">
        <tr><th>branch</th><th>action</th></tr>
        <tr><td>president</td><td>Truman’s committee, <i>To Secure These Rights</i> (1947); <b>Executive Order 9981</b> (1948) desegregated the armed forces (complete in practice during the Korean War); Eisenhower sent the 101st Airborne to Little Rock (1957)</td></tr>
        <tr><td>courts</td><td>the NAACP’s lawyers, Charles Hamilton Houston and <b>Thurgood Marshall</b>: <i>Smith v. Allwright</i> (1944, white primaries); <i>Sweatt v. Painter</i> and <i>McLaurin</i> (1950, graduate schools); <b><i>Brown v. Board of Education</i></b> (May 17, 1954): “separate educational facilities are inherently unequal,” overturning <i>Plessy</i> for public schools, 9–0; <i>Brown II</i> (1955): desegregate “with all deliberate speed”</td></tr>
        <tr><td>Congress</td><td>the <b>Civil Rights Act of 1957</b>, the first since Reconstruction: a Civil Rights Commission and a civil rights division in the Justice Department</td></tr>
      </table>
      <p>Mexican Americans fought the same way: <i>Mendez v. Westminster</i> (1947) ended the segregation of Mexican American children in California’s schools, and <i>Hernandez v. Texas</i> (1954) held that the Fourteenth Amendment protected Mexican Americans from exclusion from juries. Jackie Robinson broke baseball’s color line in 1947.</p>
      <p><b>Resistance.</b> White Southern leaders answered with “massive resistance”: ${M.MANIFESTO.signers} members of Congress signed the <b>Southern Manifesto</b> (1956) against <i>Brown</i>. The murder of fourteen-year-old <b>Emmett Till</b> in Mississippi (1955), and his mother’s choice of an open casket, shocked the nation.</p>
      <p><b>Montgomery.</b> On December 1, 1955, <b>Rosa Parks</b>, secretary of the local NAACP, refused to give up her seat (fifteen-year-old Claudette Colvin had done the same that March). Black residents, organized by Jo Ann Robinson’s Women’s Political Council and led by the young Rev. <b>Martin Luther King Jr.</b>, boycotted the buses for ${M.BOYCOTT.days} days, walking and sharing rides, until <i>Browder v. Gayle</i> struck down bus segregation. King and others founded the <b>Southern Christian Leadership Conference</b> (1957) to spread nonviolent protest.</p>
      <p><b>Little Rock.</b> In September 1957 Governor Orval Faubus used the National Guard to bar nine Black students from Central High School. Eisenhower, no crusader on civil rights, federalized the Guard and sent paratroopers to escort the <b>Little Rock Nine</b>.</p>`,
    cam: { target: [ST.rights - 0.2, 0.7, 1.3], az: 0, el: 34, dist: 39 }, lit: 'boycott', look: {}, scene: 'rights',
    fig: 'Montgomery and Little Rock',
  },
  {
    kicker: '8.7', title: 'America as a world power', sub: 'the third world, the arsenal, the brink',
    body: `
      <p class="lede">The Cold War spread to every continent. Both sides courted the new nations born of decolonization, many of which refused to choose; in Latin America the United States backed non-communist governments whatever their commitment to democracy; and Americans argued over the cost of a huge nuclear arsenal.</p>
      <table class="data">
        <tr><th>region</th><th>US actions</th></tr>
        <tr><td>Latin America</td><td>CIA-backed coup against Guatemala’s elected president Jacobo Árbenz (1954); the failed <b>Bay of Pigs</b> invasion by about ${k(M.BAY_OF_PIGS.exiles)} CIA-trained Cuban exiles (1961); the Alliance for Progress (1961); troops to the Dominican Republic (1965); support for the coup against Chile’s Salvador Allende (1973)</td></tr>
        <tr><td>Middle East</td><td>CIA-backed coup against Iran’s Mohammad Mosaddegh (1953), restoring the shah; in the <b>Suez crisis</b> (1956) Eisenhower forced Britain, France and Israel to withdraw from Egypt; the <b>Eisenhower Doctrine</b> (1957) promised aid against communism, and Marines landed in Lebanon (1958); Carter brokered the Camp David Accords between Egypt and Israel (1978)</td></tr>
        <tr><td>Africa and Asia</td><td>new nations (Ghana, 1957; seventeen in Africa in 1960) were courted with aid and the Peace Corps (1961); many joined the <b>nonaligned movement</b> (Belgrade, 1961); Cold War rivalry fed wars in the Congo and Angola</td></tr>
      </table>
      <p><b>The Cuban missile crisis.</b> In October 1962 American spy planes found Soviet missiles in Cuba. On October 22 Kennedy told the nation of medium-range missiles “capable of carrying a nuclear warhead for a distance of more than 1,000 nautical miles” and of sites for missiles “capable of traveling more than twice as far.” He imposed a naval <b>quarantine</b>. After ${M.CRISIS.days} days Khrushchev agreed to remove the missiles in return for a US pledge not to invade Cuba and, secretly, the removal of US missiles from Turkey. A hotline and the Limited Test Ban Treaty (1963) followed.</p>
      <p><b>The arsenal debated.</b> The US built an arsenal of more than ${k(Math.floor(W.us[6][1] / 1000) * 1000)} warheads by the mid-1960s; the Soviets passed it by about 1978. Strategists spoke of <b>mutually assured destruction</b>; critics such as SANE (1957) campaigned against testing. Leaving office, Eisenhower warned against “the acquisition of unwarranted influence, whether sought or unsought, by the <b>military-industrial complex</b>.”</p>
      <table class="data">
        <tr><th>warheads</th>${[1950, 1960, 1970, 1980].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>United States</td>${[1950, 1960, 1970, 1980].map(y => `<td>${k(M.interp(W.us, y))}</td>`).join('')}</tr>
        <tr><td>Soviet Union</td>${[1950, 1960, 1970, 1980].map(y => `<td>${k(M.interp(W.su, y))}</td>`).join('')}</tr>
      </table>
      <p class="note">Warheads: Norris and Kristensen, <i>Bulletin of the Atomic Scientists</i> (2010).</p>`,
    cam: { target: [ST.na + 3, 2.2, -1.6], az: 0, el: 42, dist: 58 }, lit: 'ranges', look: { cuba: 1 }, scene: 'cuba',
    fig: 'Missiles in Cuba, and the arsenals',
  },
  {
    kicker: '8.8', title: 'The Vietnam War', sub: 'containment’s longest war',
    body: `
      <p class="lede">The United States fought in Vietnam to contain communism in Asia; the Vietnamese communists fought to unify their country and end foreign rule. The war divided Americans and raised a lasting debate about the power of the president to make war.</p>
      <p><b>Origins.</b> <b>Ho Chi Minh</b>’s Viet Minh, communists and nationalists, fought France for independence; the US paid much of France’s war cost. After the French defeat at Dien Bien Phu, the <b>Geneva Accords</b> (1954) divided Vietnam at the 17th parallel until elections due in 1956. Eisenhower, who explained the stakes by the <b>domino theory</b>, backed <b>Ngo Dinh Diem</b>’s South Vietnam, which refused the elections. The <b>National Liberation Front</b> (the Viet Cong) rose against Diem’s repressive government (1960), supplied down the Ho Chi Minh Trail.</p>
      <table class="data">
        <tr><th>year</th><th>escalation and withdrawal</th></tr>
        <tr><td>1961–63</td><td>Kennedy raises the advisers from about ${k(M.troopsAt(1961) * 1000)} to about ${k(M.troopsAt(1964) * 1000)}; Diem is killed in a coup (November 1963)</td></tr>
        <tr><td>1964</td><td><b>Gulf of Tonkin Resolution</b> (House ${M.VIET.tonkinHouse.join('–')}, Senate ${M.VIET.tonkinSenate.join('–')}): Congress lets Johnson use force as he sees fit</td></tr>
        <tr><td>1965–68</td><td>bombing of the North (Rolling Thunder) and ground troops: ${k(M.troopsAt(1966) * 1000)} by the end of 1965, ${k(M.troopsAt(1969) * 1000)} by the end of 1968 (peak about ${k(M.PEAK.troops * 1000)}, April 1969)</td></tr>
        <tr><td>1968</td><td>the <b>Tet Offensive</b>: a military defeat for the communists but a political shock; Johnson will not run again; the My Lai massacre</td></tr>
        <tr><td>1969–73</td><td>Nixon’s <b>Vietnamization</b> withdraws Americans while bombing harder, invades Cambodia (1970); the <b>Pentagon Papers</b> (1971) show officials had misled the public; the <b>Paris Peace Accords</b> (January 1973)</td></tr>
        <tr><td>1975</td><td>North Vietnam conquers the South: Saigon falls on April 30</td></tr>
      </table>
      <p>About ${k(M.VIET.usDead)} Americans died; Vietnamese deaths were in the millions, with hundreds of thousands more in Laos and Cambodia.</p>
      <p><b>Executive power.</b> Two presidents waged an undeclared war, and the gap between official optimism and the news, the “credibility gap,” cost the government trust. Congress repealed the Tonkin Resolution (1971) and passed the <b>War Powers Resolution</b> (1973) over Nixon’s veto: the president must report within 48 hours and withdraw forces within 60 days (90 at most) without Congress’s approval.</p>
      <p>The figure: North (blue) and South (red) from 1954, the trail, the towns struck at Tet, one red block per 50,000 Americans, the South falling in 1975, and the troop numbers behind.</p>`,
    cam: { target: [ST.viet, 2.0, -1.4], az: 0, el: 46, dist: 54 }, lit: 'usforces', look: {}, scene: 'viet',
    fig: 'Vietnam, 1954–1975',
  },
  {
    kicker: '8.9', title: 'The Great Society', sub: 'liberalism at high tide',
    body: `
      <p class="lede">By the mid-1960s liberalism, built on anticommunism abroad and a firm belief that government could solve social problems at home, reached its height. Lyndon Johnson’s <b>Great Society</b> used federal law and money to end racial discrimination, eliminate poverty and address other social problems.</p>
      <p><b>Poverty amid plenty.</b> Michael Harrington’s <i>The Other America</i> (1962) showed tens of millions living in poverty in Appalachia, the rural South and the inner cities. In ${M.POVERTY[0][0]}, ${M.POVERTY[0][1]}% of Americans were poor; among those 65 and over, ${M.POVERTY_OLD[0][1]}%. Kennedy’s “New Frontier” proposed programs that Congress mostly stalled; after his assassination, Johnson declared an “unconditional war on poverty” (January 1964) and won a landslide over Barry Goldwater (${M.ELECTION64.lbj}–${M.ELECTION64.goldwater} electoral votes, ${M.ELECTION64.pct}% of the vote) with large Democratic majorities in Congress.</p>
      <table class="data">
        <tr><th>field</th><th>laws and programs</th></tr>
        <tr><td>poverty</td><td><b>Economic Opportunity Act</b> (1964): Job Corps, VISTA, Community Action (“maximum feasible participation” of the poor), and Head Start (1965); food stamps</td></tr>
        <tr><td>health</td><td><b>Medicare</b> (health insurance for those 65 and over, through Social Security) and <b>Medicaid</b> (for the poor, run by the states), 1965</td></tr>
        <tr><td>education</td><td>Elementary and Secondary Education Act (federal aid to poor districts) and Higher Education Act (scholarships, loans), 1965</td></tr>
        <tr><td>rights</td><td>Civil Rights Act (1964), Voting Rights Act (1965), Fair Housing Act (1968)</td></tr>
        <tr><td>cities, arts, land</td><td>the Department of Housing and Urban Development; the National Endowments for the Arts and Humanities; public broadcasting; the Wilderness Act; air and water laws</td></tr>
      </table>
      <p><b>Immigration.</b> The <b>Immigration and Nationality Act of 1965</b> (Hart–Celler) ended the national-origins quotas of 1924, which had favored northern and western Europe, and gave preference to family reunification and skills. Unexpectedly, it opened the way to large immigration from Asia and Latin America; Cuban refugees (Cuban Adjustment Act, 1966) and, after 1975, Vietnamese, Laotian and Cambodian refugees followed.</p>
      <p><b>Results and critics.</b> The poverty rate fell to ${M.point(M.POVERTY, 1973)[1]}% by 1973, and to ${M.povertyOldAt(1980).toFixed(1)}% among the old by 1980, helped by growth and by Social Security as well as by the new programs. Conservatives attacked the cost and the reach of federal power; radicals said it did too little; and the Vietnam War drained money and attention: “guns and butter” fed inflation.</p>`,
    cam: { target: [ST.great + 0.2, 1.7, 0.2], az: 0, el: 20, dist: 39 }, lit: 'laws', look: {}, scene: 'great',
    fig: 'The Great Society, and poverty',
  },
  {
    kicker: '8.10', title: 'The African American civil rights movement', sub: 'the 1960s',
    body: `
      <p class="lede">In the 1960s activists, led most visibly by Martin Luther King Jr., combined legal challenges, direct action and nonviolent protest to force the federal government to end legal segregation and protect the vote. Continuing resistance, and the slow pace of change, deepened debates over nonviolence after 1965.</p>
      <table class="data">
        <tr><th>year</th><th>campaign</th></tr>
        <tr><td>1960</td><td>four students sit in at a <b>Greensboro</b> lunch counter; sit-ins spread; Ella Baker helps found the <b>Student Nonviolent Coordinating Committee</b> (SNCC)</td></tr>
        <tr><td>1961</td><td>CORE’s integrated <b>Freedom Rides</b> test the ban on segregated interstate travel; riders are beaten at Anniston, Birmingham and Montgomery</td></tr>
        <tr><td>1963</td><td><b>Birmingham</b>: police dogs and fire hoses on marching children; King’s “Letter from Birmingham Jail”; Medgar Evers murdered; the <b>March on Washington</b> (about ${k(M.MARCH63.crowd)} people), “I Have a Dream”; four girls killed in a church bombing</td></tr>
        <tr><td>1964</td><td><b>Freedom Summer</b> registers voters in Mississippi; three workers murdered; Fannie Lou Hamer and the Mississippi Freedom Democratic Party challenge the party’s convention</td></tr>
        <tr><td>1965</td><td><b>Selma</b>: state troopers beat marchers on the Edmund Pettus Bridge (“Bloody Sunday”); the march to Montgomery</td></tr>
      </table>
      <p><b>The federal response.</b> The <b>Civil Rights Act of 1964</b> (passed over a Southern filibuster, cloture ${M.CRA64.cloture.join('–')}) outlawed segregation in public accommodations and discrimination in employment by race, color, religion, sex or national origin (Title VII, enforced by the EEOC). The <b>Twenty-fourth Amendment</b> (1964) ended poll taxes in federal elections. The <b>Voting Rights Act of 1965</b> suspended literacy tests and sent federal examiners where fewer than half of adults had registered or voted, and required those places to clear changes in voting rules with Washington.</p>
      <table class="data">
        <tr><th>nonwhite registration</th>${Object.keys(M.REG).map(st => `<th>${st}</th>`).join('')}</tr>
        <tr><td>before (1962–64)</td>${Object.keys(M.REG).map(st => `<td>${reg(st)[0]}%</td>`).join('')}</tr>
        <tr><td>after (1966–67)</td>${Object.keys(M.REG).map(st => `<td>${reg(st)[1]}%</td>`).join('')}</tr>
      </table>
      <p class="note">U.S. Commission on Civil Rights, <i>Political Participation</i> (1968).</p>
      <p><b>The courts.</b> The Warren Court expanded rights and liberties: <i>Bailey v. Patterson</i> (1962, segregated transport), <i>Gideon v. Wainwright</i> (1963, a lawyer for the poor), <i>Heart of Atlanta Motel</i> (1964, upholding the Civil Rights Act), <i>Miranda v. Arizona</i> (1966), <i>Loving v. Virginia</i> (1967, interracial marriage), <i>Jones v. Mayer</i> (1968, housing). Thurgood Marshall joined the Court in 1967.</p>
      <p><b>Debates.</b> <b>Malcolm X</b> rejected integration and nonviolence for Black self-defense and pride (killed 1965); Stokely Carmichael’s “<b>Black Power</b>” (1966) and the <b>Black Panther Party</b> (1966) turned to self-reliance and community control. Riots in Watts (1965), Detroit (1967) and a hundred other cities followed; the <b>Kerner Commission</b> (1968) warned the nation was “moving toward two societies, one black, one white.” King, turning to poverty with the Poor People’s Campaign, was assassinated on April 4, 1968.</p>`,
    cam: { target: [ST.na + 3, 2.0, -2.6], az: 0, el: 38, dist: 40 }, lit: 'registration', look: { vote: 1 }, scene: 'vote',
    fig: 'The vote in the South, 1960–1968',
  },
  {
    kicker: '8.11', title: 'The civil rights movement expands', sub: 'women, Latinos, American Indians, Asian Americans, gay Americans',
    body: `
      <p class="lede">The African American movement became a model. Feminists, Latinos, American Indians, Asian Americans and gay and lesbian activists borrowed its strategies to demand legal, economic and social equality and redress for past injustice.</p>
      <table class="data">
        <tr><th>movement</th><th>people, groups and gains</th></tr>
        <tr><td><b>women</b></td><td>Betty Friedan, <i>The Feminine Mystique</i> (1963), on “the problem that has no name”; the Equal Pay Act (1963); “sex” in Title VII (1964); the <b>National Organization for Women</b> (1966, Friedan, Pauli Murray); women’s liberation (protest at Miss America, 1968); Gloria Steinem and Dorothy Pitman Hughes; Shirley Chisholm, the first Black woman in Congress (1968) and a presidential candidate (1972); <b>Title IX</b> (1972); the ERA sent to the states (1972); <i>Roe v. Wade</i> (1973)</td></tr>
        <tr><td><b>Latinos</b></td><td>César Chávez, Dolores Huerta and Larry Itliong: the <b>United Farm Workers</b> and the Delano grape strike and boycott (1965–70); the Chicano movement: the Brown Berets, the East Los Angeles school walkouts (1968), the Chicano Moratorium against the war (1970), La Raza Unida Party; MALDEF (1968); the Young Lords (Puerto Rican); the Bilingual Education Act (1968)</td></tr>
        <tr><td><b>American Indians</b></td><td>against “termination” of tribes: the National Indian Youth Council (1961, Clyde Warrior); the <b>American Indian Movement</b> (1968); <b>Alcatraz</b> occupied 1969–71; the Trail of Broken Treaties (1972); <b>Wounded Knee</b> (1973); the Indian Self-Determination and Education Assistance Act (1975)</td></tr>
        <tr><td><b>Asian Americans</b></td><td>the term “Asian American” (Yuji Ichioka and Emma Gee, 1968); the San Francisco State strike (1968–69) won the first college of ethnic studies; Yuri Kochiyama; the campaign for redress of the wartime incarceration (Executive Order 9066 formally rescinded, 1976)</td></tr>
        <tr><td><b>gay and lesbian</b></td><td>Frank Kameny, fired from the government, pickets for equal treatment (1965); the <b>Stonewall</b> uprising in New York (June 1969), with Marsha P. Johnson and Sylvia Rivera; the Gay Liberation Front; psychiatrists stop calling homosexuality an illness (1973); Harvey Milk elected in San Francisco (1977)</td></tr>
      </table>
      <p><b>Sexual norms.</b> Feminists in the counterculture rejected their parents’ values and pushed changes in sexual norms, aided by the birth control pill (1960) and <i>Griswold v. Connecticut</i> (1965).</p>
      <p><b>Continuity and limits.</b> Each movement won laws and court rulings faster than it changed incomes, schools or neighborhoods, and each split between moderates and radicals, as the African American movement had.</p>
      <p>The figure lays the movements side by side as lanes on one timeline, the African American freedom struggle (dark) first.</p>`,
    cam: { target: [ST.expand - 3.2, 0.2, -0.4], az: 0, el: 52, dist: 64 }, lit: 'women', look: {}, scene: 'expand',
    fig: 'The movements, 1960–1980',
  },
  {
    kicker: '8.12', title: 'Youth culture of the 1960s', sub: 'the New Left, the antiwar movement and the counterculture',
    body: `
      <p class="lede">The baby boom came of age in the 1960s. Many young people rejected the political, social and economic values of their parents; the Vietnam War turned their dissent into the largest antiwar movement in American history.</p>
      <p><b>The New Left.</b> Students for a Democratic Society’s <b>Port Huron Statement</b> (1962, chiefly Tom Hayden) called for “participatory democracy.” The <b>Free Speech Movement</b> at Berkeley (1964, Mario Savio) protested limits on political activity on campus. Groups on the left also rejected liberalism itself, arguing that liberal leaders did too little to change racial and economic inequality at home and pursued immoral policies abroad.</p>
      <p><b>The antiwar movement.</b> Anticommunist foreign policy had met little opposition before Vietnam. As the war escalated so did protest: teach-ins (1965), draft-card burnings, the boxer Muhammad Ali’s refusal to be drafted (1967), the March on the Pentagon (October 1967), the clashes at the Democratic convention in Chicago (1968), the nationwide Moratorium (October 1969). Protest sometimes ended in violence: Ohio National Guardsmen killed ${M.KENT.killed} students at <b>Kent State</b> (May 4, 1970) and police killed ${M.JACKSON.killed} at Jackson State. The <b>Twenty-sixth Amendment</b> (1971) lowered the voting age to 18: old enough to be drafted, old enough to vote.</p>
      <table class="data">
        <tr><th>Gallup</th>${M.MISTAKE.filter((_, i) => i % 2 === 0 || i === M.MISTAKE.length - 1).map(([t]) => `<th>${M.monthOf(t)}</th>`).join('')}</tr>
        <tr><td>“a mistake”</td>${M.MISTAKE.filter((_, i) => i % 2 === 0 || i === M.MISTAKE.length - 1).map(([, v]) => `<td>${v}%</td>`).join('')}</tr>
      </table>
      <p class="note">“In view of developments since we entered the fighting in Vietnam, do you think the U.S. made a mistake sending troops to fight in Vietnam?”</p>
      <p><b>The counterculture.</b> Hippies, the music of Bob Dylan, Joan Baez and the Beatles, the “Summer of Love” (1967) and <b>Woodstock</b> (1969) rejected consumerism, conformity and sexual restraint; drugs, communes and Eastern religion spread. The counterculture made American life more informal (in dress, speech and manners) and changed sexual norms more lastingly than its politics changed policy.</p>
      <p><b>Not all youth.</b> Young Americans for Freedom (the Sharon Statement, 1960) organized conservative students, and millions of young working-class Americans served in Vietnam. Nixon appealed to the “silent majority” (1969) against the protesters.</p>
      <p>The figure polls a hundred Americans before the Pentagon: each red figure says the war was a mistake.</p>`,
    cam: { target: [ST.youth + 0.3, 1.3, 1.0], az: 0, el: 30, dist: 37 }, lit: 'poll', look: {}, scene: 'youth',
    fig: 'Was Vietnam a mistake? 1965–1971',
  },
  {
    kicker: '8.13', title: 'The environment and natural resources', sub: '1968–1980',
    body: `
      <p class="lede">Pollution disasters and a growing environmental movement led Congress and the president to create the modern framework of environmental law in a few years around 1970, while oil crises in the Middle East exposed how much the United States depended on imported energy.</p>
      <p><b>The movement.</b> Rachel Carson’s <i>Silent Spring</i> (1962) showed how DDT poisoned birds and food chains. An oil spill off Santa Barbara (January 1969) and the burning of the oil-slicked Cuyahoga River in Cleveland (June 1969) made pollution vivid. On the first <b>Earth Day</b>, April 22, 1970, about ${M.EARTHDAY.people} million Americans took part.</p>
      <table class="data">
        <tr><th>year</th><th>law or agency</th></tr>
        <tr><td>1970</td><td><b>National Environmental Policy Act</b> (signed January 1): environmental impact statements for federal projects</td></tr>
        <tr><td>1970</td><td>the <b>Environmental Protection Agency</b>, created by Nixon’s reorganization plan (opened December 2); the <b>Clean Air Act</b> of 1970</td></tr>
        <tr><td>1972</td><td>the Clean Water Act; the EPA bans most uses of DDT</td></tr>
        <tr><td>1973</td><td>the <b>Endangered Species Act</b></td></tr>
        <tr><td>1980</td><td>Superfund, after toxic waste at <b>Love Canal</b>, New York (1978)</td></tr>
      </table>
      <p>The nuclear accident at <b>Three Mile Island</b> (March 1979) turned many Americans against nuclear power.</p>
      <p><b>Oil and the Middle East.</b> Ideology (containing Soviet influence), military commitments (support for Israel, the shah of Iran) and economics (oil) shaped US policy in the region. When the US resupplied Israel in the October 1973 war, Arab oil producers embargoed the United States (October 1973 – March 1974): the posted price of Arabian oil went from $${M.OIL[3][1].toFixed(2)} a barrel in 1973 to $${M.OIL[4][1].toFixed(2)} in 1974 (annual averages). The Iranian Revolution (1979) brought a second shock: $${M.OIL[10][1].toFixed(2)} by 1980. Americans waited in gas lines; inflation and unemployment rose together.</p>
      <p><b>Energy policy.</b> Washington tried to build a national energy policy: a 55-mile-an-hour speed limit (1974), the Strategic Petroleum Reserve and fuel-economy standards for cars (1975), the <b>Department of Energy</b> (1977), and Carter’s calls for conservation and new sources.</p>
      <p class="note">Oil: Arabian Light posted price, annual averages (Energy Institute Statistical Review).</p>`,
    cam: { target: [ST.env + 0.4, 1.6, 0.6], az: 0, el: 26, dist: 35 }, lit: 'smoke', look: {}, scene: 'env',
    fig: 'Pollution, protest and oil, 1960–1980',
  },
  {
    kicker: '8.14', title: 'Society in transition', sub: 'conservatism, distrust and the culture wars',
    body: `
      <p class="lede">By the 1970s the liberal consensus was under attack from the right, Americans’ confidence that government could solve problems had collapsed, and conservatives and liberals clashed over race, sex, religion and the power of Washington.</p>
      <p><b>Conservatism rises.</b> In the 1960s conservatives challenged liberal laws and court rulings, a perceived moral decline, and a foreign policy they found too soft. William F. Buckley’s <i>National Review</i> (1955) and Young Americans for Freedom (1960) gave the movement ideas and organizers. Barry Goldwater lost in 1964 but carried the Deep South; Ronald Reagan won California’s governorship (1966); George Wallace (1968) and Nixon’s “silent majority” and “law and order” drew white Southerners and working-class Northerners away from the Democrats.</p>
      <p><b>Distrust.</b> Economic trouble, political scandal and foreign crises eroded confidence. Trust in Washington “always” or “most of the time” fell from ${M.TRUST[1][1]}% (${M.TRUST[1][0]}) to ${M.TRUST[9][1]}% (${M.TRUST[9][0]}).</p>
      <table class="data">
        <tr><th>trouble</th><th>events</th></tr>
        <tr><td>scandal</td><td><b>Watergate</b>: the break-in at the Democratic National Committee (June 1972), the cover-up, the tapes, <i>United States v. Nixon</i> (1974); Nixon resigned on August 9, 1974; Ford pardoned him</td></tr>
        <tr><td>economy</td><td><b>stagflation</b>: inflation ${M.STAG.infl[1974]}% (1974) and ${M.STAG.infl[1980]}% (1980) with unemployment ${M.STAG.unemp[1975]}% (1975); Nixon cut the dollar’s link to gold (1971); factories closed across the “Rust Belt”</td></tr>
        <tr><td>foreign crises</td><td>the fall of Saigon (1975); the Iranian Revolution; ${M.HOSTAGE.held} Americans held hostage for ${M.HOSTAGE.days} days (1979–81); the Soviet invasion of Afghanistan</td></tr>
      </table>
      <p>Carter, elected as an outsider in 1976, spoke in 1979 of a “crisis of confidence.” Congress reined in the presidency and the intelligence agencies (the War Powers Resolution, the Church Committee).</p>
      <p><b>The culture wars.</b> The <b>Equal Rights Amendment</b> passed Congress in 1972 and won ${M.eraCount(1980)} of the ${M.ERA.need} states it needed; Phyllis Schlafly’s STOP ERA campaign argued that it threatened homemakers and the family, and five states voted to rescind. Busing to desegregate schools, <i>Roe v. Wade</i>, affirmative action (<i>Regents v. Bakke</i>, 1978: quotas out, race as one factor allowed), Anita Bryant’s campaign against a gay rights ordinance in Miami (1977) and California’s tax revolt (Proposition 13, 1978) all divided Americans.</p>
      <p><b>Religion.</b> Evangelical churches grew rapidly, and their members turned to politics: televangelists such as Pat Robertson, James Dobson’s Focus on the Family (1977), and Jerry Falwell’s <b>Moral Majority</b> (1979) joined the “New Right” that would help elect Ronald Reagan in 1980.</p>
      <p>The figure: the states that ratified the ERA (red) and tried to rescind (blue); behind, trust in government.</p>`,
    cam: { target: [ST.na - 1, 2.2, -2.6], az: 0, el: 40, dist: 64 }, lit: 'ratified', look: { era: 1 }, scene: 'era',
    fig: 'The ERA and trust in government, 1972–1980',
  },
  {
    kicker: '8.15', title: 'Continuity and change in Period 8', sub: '1945–1980 on one strip',
    body: `
      <p class="lede">The skill this topic asks for is continuity and change: to weigh how far the United States of 1980 differed from that of 1945, and what stayed the same.</p>
      <table class="data">
        <tr><th>theme</th><th>change</th><th>continuity</th></tr>
        <tr><td>America in the world</td><td>from reluctant power to leader of a global alliance system with bases, aid and nuclear arms everywhere; Vietnam, then détente, then renewed rivalry</td><td>containment of the Soviet Union from Truman to Carter; support for anticommunist governments whatever their record on democracy</td></tr>
        <tr><td>politics and power</td><td>liberalism peaks in the Great Society, then splinters; trust in government collapses; a conservative coalition forms</td><td>the New Deal’s core (Social Security, a regulated economy) survived under both parties; debates over federal power and civil liberties ran through the period</td></tr>
        <tr><td>rights</td><td>legal segregation ends; voting rights enforced; women, Latinos, American Indians, Asian Americans and gay Americans organize</td><td>economic gaps, segregated neighborhoods and schools, and resistance to change persisted</td></tr>
        <tr><td>economy and migration</td><td>long postwar boom, then stagflation; suburbs and the Sun Belt grow; new immigration from Asia and Latin America after 1965</td><td>the US remained the largest economy; cities and the Rust Belt declined while inequality between them and the suburbs persisted</td></tr>
        <tr><td>culture</td><td>television makes a mass culture; youth culture, the counterculture and the sexual revolution challenge it</td><td>religion stayed central, and evangelical growth turned it toward politics</td></tr>
      </table>
      <p><b>Arguing it.</b> A strong essay states a claim about the <i>degree</i> of change, supports it with specific evidence (laws, cases, data), and qualifies it: for example, that the civil rights revolution changed the law more than it changed economic life, or that Cold War foreign policy changed in method (from massive retaliation to flexible response to détente) more than in aim. It also connects across periods: compare the Red Scare to that of 1919–20, the Great Society to the New Deal, the movements of the 1960s to Reconstruction and to Progressivism, the conservatism of 1980 to the 1920s.</p>
      <p>The figure lays out the period: presidents, the two hot wars, and the turning points the period’s questions keep returning to.</p>`,
    cam: { target: [ST.synth - 1.6, 0.8, 0.8], az: 0, el: 34, dist: 52 }, lit: 'changes', look: {}, scene: 'synth',
    fig: 'Period 8 on one strip',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const Y = (scene, s) => M.yearOf(scene, s);
const none = () => [];
export const PLATES = {
  worldmap: { text: 'The world between 1945 and 1980. The number of independent states roughly doubled as the European empires in Asia and Africa broke up, and both superpowers courted the new nations.', facts: s => [['year', `${yr(Y('world', s))}`]] },
  nato: { text: 'The North Atlantic Treaty Organization (1949) and the other treaty allies of the United States: ANZUS, the Philippines, Japan, South Korea, SEATO, Taiwan. Collective security was the core of containment.', facts: () => [['NATO founded', 'April 4, 1949, 12 members'], ['joined', 'Greece and Turkey 1952, West Germany 1955']] },
  bloc: { text: 'The Soviet Union and the communist states. Soviet armies installed communist governments across Eastern Europe by 1948; China became communist in 1949; the Warsaw Pact (1955) answered NATO.', facts: () => [['Warsaw Pact', 'May 14, 1955'], ['China', 'People’s Republic, Oct 1, 1949'], ['Cuba', 'allied with the USSR from 1961']] },
  nonaligned: { text: 'Nations that refused to join either bloc. Yugoslavia, expelled from the Soviet bloc in 1948, joined India, Egypt, Indonesia and Ghana in leading the nonaligned movement (Belgrade, 1961).', facts: none },
  detente: { text: 'Détente: a relaxing of tension under Nixon, Ford and Carter. Nixon went to Beijing (February 1972) and Moscow (May 1972), where he signed the SALT I arms treaty; thirty-five nations signed the Helsinki Accords (1975). It ended with the Soviet invasion of Afghanistan in December 1979.', facts: () => [['SALT I', 'May 26, 1972'], ['ended', 'December 1979']] },
  hot: { text: 'Flash points: where the Cold War turned hot, or nearly did, usually through other nations’ wars, coups and crises.', facts: s => [['now', M.latest(M.HOT.map(h => [h[0], h[1]]), Y('world', s), '—')]] },
  eumap: { text: 'Europe after the war: Germany divided into occupation zones, and from 1949 into two states; Soviet power from the Baltic to the Balkans.', facts: s => [['date', M.monthOf(Y('europe', s))], ['now', M.latest(M.EUROPE_STEPS, Y('europe', s))]] },
  nato2: { text: 'NATO in Europe: Britain, France, the Benelux countries, Italy, Norway, Denmark, Portugal (with Iceland, the US and Canada); Greece and Turkey in 1952; West Germany, rearmed, in 1955.', facts: () => [['founded', 'April 4, 1949'], ['Article 5', 'an armed attack against one is an attack against all']] },
  east: { text: 'The Soviet bloc: the USSR and the satellites where communist parties, backed by the Red Army, took power by 1948. The Warsaw Pact (1955) bound them in a military alliance.', facts: () => [['Czechoslovakia', 'communist coup, Feb 1948'], ['East Germany', 'founded Oct 7, 1949'], ['Warsaw Pact', 'May 14, 1955']] },
  yugo: { text: 'Yugoslavia: communist under Tito, but independent of Moscow; expelled from the Soviet bloc in June 1948, it took US aid and led the nonaligned movement.', facts: none },
  curtain: { text: 'The Iron Curtain: the fortified line between the Soviet bloc and the West. Churchill named it at Fulton, Missouri, on March 5, 1946.', facts: none },
  marshall: { text: 'The Marshall Plan (European Recovery Program), April 1948 – June 1952: grants and loans to rebuild Western Europe’s economies, open markets for US goods and weaken communist parties. One crate is $100 million.', facts: s => [['spent so far', `$${(M.MARSHALL_TOTAL / 1000 * M.marshallSpent(Y('europe', s))).toFixed(1)} billion`], ['largest', `UK $${k(M.MARSHALL.aid['United Kingdom'])} M, France $${k(M.MARSHALL.aid.France)} M`], ['total', `$${k(M.MARSHALL_TOTAL)} million`]] },
  truman: { text: 'The Truman Doctrine (March 12, 1947): “it must be the policy of the United States to support free peoples who are resisting attempted subjugation by armed minorities or by outside pressures.” Congress voted $400 million for Greece and Turkey.', facts: () => [['Greece', `$${M.TRUMAN.greece} million`], ['Turkey', `$${M.TRUMAN.turkey} million`]] },
  airlift: { text: 'The Berlin Airlift: when the Soviets cut road, rail and canal routes into West Berlin, US and British planes flew in food and coal along three air corridors for over a year. Stalin lifted the blockade in May 1949.', facts: s => [['tons delivered', `${M.airTons(Y('europe', s)).toFixed(2)} million`], ['total', `${M.BERLIN.tons} million tons, about ${k(M.BERLIN.flights)} flights`]] },
  un: { text: 'South Korea and the UN command. The Security Council (the Soviets were boycotting it) called on members to repel the invasion; the US provided most of the troops, under MacArthur and then Ridgway.', facts: s => [['date', M.monthOf(Y('europe', s))], ['now', M.latest(M.KOREA_STEPS, Y('europe', s))]] },
  kpa: { text: 'North Korea (Kim Il Sung), with Stalin’s approval, invaded on June 25, 1950. China sent hundreds of thousands of “volunteers” across the Yalu in October 1950 when UN forces neared its border.', facts: () => [['invasion', 'June 25, 1950'], ['China enters', 'October 1950']] },
  parallel: { text: 'The 38th parallel divided the Soviet and American occupation zones of Korea in 1945. The armistice line of July 27, 1953 runs near it, with a demilitarized zone.', facts: () => [['armistice', 'July 27, 1953, Panmunjom']] },
  kplaces: { text: 'The Korean War: three years of war for a border where it began. About 36,574 Americans died in the theater; Korean and Chinese deaths ran into the millions.', facts: () => [['US deaths (theater)', k(M.KOREA.usDead)], ['of them in battle', k(M.KOREA.usBattle)]] },
  inchon: { text: 'The landing at Inchon (September 15, 1950): MacArthur’s amphibious attack behind North Korean lines, which cut them off and led to Seoul’s recapture.', facts: none },
  dais: { text: 'Congressional committees ran the hunt in public: HUAC in the House (created 1938), and in the Senate McCarthy’s Permanent Subcommittee on Investigations. Witnesses were pressed to “name names.”', facts: s => [['date', M.monthOf(Y('red', s))], ['now', M.latest(M.RED, Y('red', s))]] },
  mccarthy: { text: 'Joseph McCarthy, Republican senator from Wisconsin, made reckless and unproven charges from 1950 to 1954. The televised Army–McCarthy hearings exposed his methods, and the Senate censured him on December 2, 1954.', facts: () => [['censure vote', `${M.CENSURE.yes}–${M.CENSURE.no}`], ['died', '1957']] },
  witness: { text: 'A witness. Some cooperated and named others; some invoked the Fifth Amendment and lost their jobs; the Hollywood Ten cited the First Amendment and went to prison for contempt of Congress.', facts: none },
  tv: { text: 'Television brought the Army–McCarthy hearings (April 22 – June 17, 1954) into millions of homes, and with them McCarthy’s bullying.', facts: () => [['days of hearings', `${M.HEARINGS.days}`]] },
  named: { text: 'The accused: federal employees reviewed under the loyalty program, teachers, writers, actors and union members, and gay men and lesbians purged in the Lavender Scare. Accusation alone could end a career.', facts: s => [['date', M.monthOf(Y('red', s))]] },
  namap: { text: 'The United States and its neighbors, state by state.', facts: none },
  sunbelt: { text: 'The Sun Belt states grew fastest: defense industries, military bases, air conditioning, retirees and cheap land. Height shows each state’s growth from 1950.', facts: () => M.SUNBELT.map(st => [st, `${M.POP[st][0].toFixed(2)} → ${M.POP[st][1].toFixed(2)} M (+${pct(M.POP[st][1], M.POP[st][0])}%)`]) },
  rustbelt: { text: 'The older industrial states of the Northeast and Midwest grew slowly, and from the 1970s lost factories: the Rust Belt.', facts: () => M.RUSTBELT.map(st => [st, `${M.POP[st][0].toFixed(2)} → ${M.POP[st][1].toFixed(2)} M (+${pct(M.POP[st][1], M.POP[st][0])}%)`]) },
  interstates: { text: 'The Interstate Highway System (Federal-Aid Highway Act, June 29, 1956), justified also by defense: evacuating cities and moving troops. It sped suburbanization, trucking and the growth of the Sun Belt. Routes here are approximate, drawn as built from 1956.', facts: () => [['planned', `${k(M.HIGHWAY.miles)} miles`], ['authorized', `$${M.HIGHWAY.bn} billion, FY1957–69`], ['federal share', `${M.HIGHWAY.share}%`]] },
  migration: { text: 'Americans moved South and West after 1945, to defense plants and bases, new suburbs and retirement in the sun; air conditioning made the summers bearable. Each figure on the arcs stands for the flow, not a number.', facts: () => [['California', `${M.POP.CA[0].toFixed(2)} → ${M.POP.CA[1].toFixed(2)} M`], ['Florida', `${M.POP.FL[0].toFixed(2)} → ${M.POP.FL[1].toFixed(2)} M`]] },
  births: { text: 'Births per year. The baby boom (1946–1964) followed the war and the Depression’s postponed marriages, and peaked in 1957.', facts: s => [['year', `${yr(Y('sun', s))}`], ['births', `${M.births(Y('sun', s)).toFixed(2)} million`], ['peak', `${M.births(M.BOOM.peak).toFixed(2)} million (${M.BOOM.peak})`]] },
  ranges: { text: 'From western Cuba, medium-range missiles (inner ring) could reach Washington and the Southeast; the intermediate-range missiles planned (outer, lighter) could reach most of the continental United States.', facts: () => [['medium range (SS-4)', `${k(M.MISSILES.mrbmNmi)} nautical miles, ${k(M.MISSILES.mrbm)} km`], ['intermediate (SS-5)', `${k(M.MISSILES.irbmNmi)} nautical miles, ${k(M.MISSILES.irbm)} km`]] },
  cuba: { text: 'Cuba: Fidel Castro took power in 1959, nationalized American property and allied with the Soviet Union. After the Bay of Pigs, Khrushchev sent missiles to deter another invasion and to offset US missiles near the USSR.', facts: () => [['Bay of Pigs', 'April 17, 1961'], ['missiles found', 'October 16, 1962']] },
  u2: { text: 'On October 14, 1962, a U-2 spy plane flown by Major Richard Heyser photographed missile sites near San Cristóbal in western Cuba. Analysts identified them the next day, and Kennedy was shown the photographs on October 16: the thirteen days began.', facts: () => [['flight', 'October 14, 1962'], ['Kennedy told', 'October 16, 1962']] },
  quarantine: { text: 'The quarantine: a naval blockade of offensive weapons bound for Cuba, called a quarantine because a blockade is an act of war. It took effect on October 24.', facts: () => [['announced', 'October 22, 1962'], ['in force', 'October 24, 1962']] },
  sovships: { text: 'Soviet ships carrying missiles and equipment. On October 24 they stopped short of the line or turned back. On October 28 Khrushchev agreed to remove the missiles.', facts: () => [['deal', 'October 28, 1962']] },
  warheads: { text: 'The nuclear arms race in numbers. The US stockpile peaked in 1967; the Soviet one kept growing and passed it in the late 1970s. Each side could destroy the other many times over.', facts: () => [['US peak', `${k(W.us[5][1])} (1967)`], ['USSR, 1980', k(W.su[7][1])], ['US, 1980', k(W.us[8][1])]] },
  registration: { text: 'Black (nonwhite) voter registration in the seven Southern states with comparable figures. Height shows the share of voting-age residents registered, before the Voting Rights Act and after.', facts: () => Object.keys(M.REG).map(st => [st, `${reg(st)[0]}% → ${reg(st)[1]}%`]) },
  regbars: { text: 'Registration before the Act (gray; figures of 1962–64) and after (red; 1966–67). Mississippi’s rose almost ninefold.', facts: () => [['Mississippi', `${reg('MS')[0]}% → ${reg('MS')[1]}%`], ['source', 'U.S. Commission on Civil Rights, 1968']] },
  rides: { text: 'The Freedom Rides (from May 4, 1961): Black and white riders traveling together through the South to test the Supreme Court’s ban on segregated bus terminals (Boynton v. Virginia, 1960). A bus was burned at Anniston; riders were beaten in Birmingham and Montgomery. The ICC banned segregation in interstate travel that fall.', facts: none },
  selma: { text: 'Selma to Montgomery (March 21–25, 1965), after troopers beat marchers on the Edmund Pettus Bridge on March 7. Johnson sent the voting rights bill to Congress that month.', facts: () => [['distance', '54 miles']] },
  rplaces: { text: 'Places of the movement: Greensboro (sit-ins, 1960), Birmingham (1963), Selma (1965), Jackson, Washington (the March, 1963), Memphis (King killed, 1968).', facts: s => [['now', M.latest(M.STRUGGLE, Y('vote', s))]] },
  ratified: { text: 'States that ratified the Equal Rights Amendment: “Equality of rights under the law shall not be denied or abridged by the United States or by any State on account of sex.” Thirty-five did by 1977; none more before the extended deadline of 1982.', facts: s => [['ratified', `${M.eraCount(Y('era', s))} of ${M.ERA.need}`], ['passed Congress', 'March 22, 1972']] },
  needed: { text: 'An amendment needs ratification by three-quarters of the states: 38 of 50. One seat fills for each state that ratified the ERA; three never did.', facts: s => [['ratified', `${M.eraCount(Y('era', s))}`], ['needed', `${M.ERA.need}`]] },
  rescinded: { text: 'Nebraska, Tennessee, Idaho, Kentucky and South Dakota voted to rescind or limit their ratifications. Whether a state can rescind was never decided.', facts: () => Object.entries(M.ERA.rescind).map(([st, t]) => [st, `${yr(t)}`]) },
  trust: { text: 'Americans who trust the government in Washington to do what is right “just about always” or “most of the time” (American National Election Studies).', facts: s => [['year', `${yr(Y('era', s))}`], ['trust', `${Math.round(M.trustAt(Y('era', s)))}%`], ['1964', `${M.TRUST[1][1]}%`]] },
  levittown: { text: 'Levittown, New York: identical houses on curving streets, built on an assembly line in reverse (crews moving from lot to lot). FHA and VA loans put them within reach of veterans; Black families were excluded.', facts: () => [['houses', k(M.LEVITTOWN.houses)], ['built', `${M.LEVITTOWN.from}–${M.LEVITTOWN.to}`]] },
  streets: { text: 'Suburbs were built for cars: curving streets, driveways, the commute downtown, and from 1956 the interstates.', facts: none },
  antennas: { text: 'One antenna for each house whose share of American households has a set: television reached most homes within about five years.', facts: s => [['year', `${yr(Y('levit', s))}`], ['homes with a TV', `${M.tvShare(Y('levit', s)).toFixed(1)}%`]] },
  tvchart: { text: 'The share of American households with a television (Television Bureau of Advertising).', facts: () => M.TV.filter(([y]) => y % 2 === 0 && y >= 1950).map(([y, v]) => [`${y}`, `${v}%`]) },
  bus: { text: 'A Montgomery city bus. By law and custom, Black riders could not sit in the front rows reserved for white riders and had to give up seats on the driver’s order. About three-quarters of the city’s riders were Black (estimates vary).', facts: none },
  whiteriders: { text: 'White riders, in the front seats reserved for them.', facts: none },
  boycott: { text: 'The Montgomery bus boycott (December 5, 1955 – December 20, 1956): Black residents walked, shared cars and took church-run carpools for 381 days, until the Supreme Court upheld Browder v. Gayle.', facts: s => [['date', M.monthOf(Y('rights', s))], ['days', `${M.BOYCOTT.days}`]] },
  school: { text: 'Little Rock Central High School, Arkansas, September 1957: the first great test of enforcing Brown.', facts: none },
  nine: { text: 'The Little Rock Nine: Minnijean Brown, Elizabeth Eckford, Ernest Green, Thelma Mothershed, Melba Pattillo, Gloria Ray, Terrence Roberts, Jefferson Thomas and Carlotta Walls.', facts: () => [['escorted in', 'September 25, 1957']] },
  mob: { text: 'Governor Orval Faubus sent the Arkansas National Guard to keep the Nine out (September 4); after a court order he withdrew it, and a mob forced the students out (September 23).', facts: none },
  airborne: { text: 'Eisenhower’s Executive Order 10730 (September 24, 1957) federalized the Arkansas Guard and sent about 1,000 paratroopers of the 101st Airborne to protect the Nine.', facts: none },
  rtimeline: { text: 'The years 1946–1958: the president, the courts and Congress acted against segregation, pushed by activists, while Southern resistance hardened.', facts: s => [['now', M.latest(M.RIGHTS, Y('rights', s))]] },
  vmap: { text: 'Indochina: Vietnam, Laos and Cambodia, French colonies until 1954.', facts: s => [['date', M.monthOf(Y('viet', s))], ['now', M.latest(M.VIET_STEPS, Y('viet', s))]] },
  south: { text: 'South Vietnam (the Republic of Vietnam): Ngo Dinh Diem’s government from 1955, then a series of generals. It fell on April 30, 1975.', facts: none },
  north: { text: 'North Vietnam (the Democratic Republic of Vietnam), led by Ho Chi Minh until his death in 1969, backed by the Soviet Union and China.', facts: none },
  dmz: { text: 'The 17th parallel: the Geneva Accords’ “provisional military demarcation line,” with national elections promised for 1956. They were never held.', facts: none },
  trail: { text: 'The Ho Chi Minh Trail: a network of paths and roads through Laos and Cambodia that carried soldiers and supplies south. US bombing never closed it.', facts: none },
  rolling: { text: 'Operation Rolling Thunder (March 1965 – November 1968): a sustained bombing campaign against North Vietnam, meant to break Hanoi’s will and cut the flow of men and supplies south. It did neither; Johnson halted it before the 1968 election.', facts: () => [['began', 'March 2, 1965'], ['halted', 'November 1, 1968']] },
  dbp: { text: 'Dien Bien Phu: the French garrison in a valley of northwestern Vietnam fell to the Viet Minh on May 7, 1954, after a siege of nearly two months. The defeat ended French rule in Indochina; the Geneva conference divided Vietnam that July.', facts: () => [['fell', 'May 7, 1954']] },
  tet: { text: 'The Tet Offensive (from January 30, 1968): attacks across the South, including Saigon and the US embassy; Hue was held for weeks. The attackers lost heavily, but Americans stopped believing the war was nearly won.', facts: none },
  usforces: { text: 'US forces in Vietnam: one block for about 50,000 Americans. Troops arrived in large numbers from March 1965 and left under Vietnamization from 1969.', facts: s => [['now', `about ${k(Math.round(M.troopsAt(Y('viet', s))) * 1000)}`], ['peak', `about ${k(M.PEAK.troops * 1000)}, April 1969`]] },
  troopchart: { text: 'US military personnel in Vietnam at the end of each year (Department of Defense).', facts: () => [1963, 1965, 1967, 1968, 1970, 1972].map(y => [`${y}`, k(M.troopsAt(y + 1) * 1000)]) },
  laws: { text: 'The Great Society’s laws, as signed: civil rights and voting (left), poverty, health and schools (center), land, arts and immigration (right).', facts: s => [['laws so far', `${M.lawsBy(Y('great', s))}`], ['latest', M.latest(M.LAWS.map(l => [l[0], l[1]]), Y('great', s), '—')]] },
  roof: { text: '“The Great Society rests on abundance and liberty for all. It demands an end to poverty and racial injustice”: Johnson at the University of Michigan, May 22, 1964.', facts: none },
  waronpoverty: { text: 'Johnson declared an “unconditional war on poverty in America” in his State of the Union address of January 8, 1964. Medicare and Medicaid, signed July 30, 1965, cut poverty among the old most of all.', facts: () => [['declared', 'January 8, 1964'], ['Medicare', 'July 30, 1965']] },
  poverty: { text: 'The official poverty rate (Census Bureau). It fell fastest in the 1960s, with growth and the new programs; among the old, Social Security and Medicare cut it by more than half.', facts: s => [['year', `${yr(Y('great', s))}`], ['all', `${M.povertyAt(Y('great', s)).toFixed(1)}%`], ['65 and over', `${M.povertyOldAt(Y('great', s)).toFixed(1)}%`]] },
  black: { text: 'The African American freedom struggle: the model the other movements followed.', facts: () => M.LANES[0].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  women: { text: 'The women’s movement: liberal feminists (NOW) sought equal law and work; women’s liberation challenged the culture of sex roles itself.', facts: () => M.LANES[1].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  latino: { text: 'Latino movements: farmworkers, the Chicano movement, Puerto Rican activists.', facts: () => M.LANES[2].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  indian: { text: 'The American Indian movement: “Red Power,” against termination and for treaty rights and self-determination.', facts: () => M.LANES[3].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  asian: { text: 'The Asian American movement: a shared identity across Chinese, Japanese, Filipino, Korean and other Americans, ethnic studies, and redress.', facts: () => M.LANES[4].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  gay: { text: 'Gay and lesbian rights: from the homophile groups’ quiet petitions to gay liberation after Stonewall.', facts: () => M.LANES[5].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  pentagon: { text: 'The Pentagon, headquarters of the Department of Defense. The March on the Pentagon (October 21, 1967) drew tens of thousands of protesters.', facts: none },
  march67: { text: 'The March on the Pentagon (October 21, 1967): after a rally at the Lincoln Memorial, tens of thousands marched to the Pentagon; hundreds were arrested. Norman Mailer wrote it up in The Armies of the Night.', facts: () => [['date', 'October 21, 1967']] },
  poll: { text: 'A hundred Americans, as Gallup’s samples answered: red figures said sending troops to Vietnam was a mistake.', facts: s => [['date', M.monthOf(Y('youth', s))], ['“a mistake”', `${Math.round(M.mistakeAt(Y('youth', s)))}%`]] },
  gallup: { text: 'Gallup’s question, asked from 1965: “do you think the U.S. made a mistake sending troops to fight in Vietnam?” A majority said yes from August 1968.', facts: () => M.MISTAKE.slice(-4).map(([t, v]) => [M.monthOf(t), `${v}%`]) },
  factory: { text: 'Industry was the largest source of air and water pollution. The Clean Air Act of 1970 set national air-quality standards for the new EPA to enforce.', facts: none },
  smoke: { text: 'Smoke from the stack, cut back under the new standards of the 1970s.', facts: s => [['year', `${yr(Y('env', s))}`], ['now', M.latest(M.ENV, Y('env', s))]] },
  river: { text: 'Industrial rivers were sewers: the Cuyahoga in Cleveland caught fire in 1969, not for the first time. The Clean Water Act (1972) set limits on discharges.', facts: none },
  earthday: { text: 'Earth Day, April 22, 1970, organized by Senator Gaylord Nelson: teach-ins and rallies across the country, about 20 million people.', facts: () => [['participants', `about ${M.EARTHDAY.people} million`]] },
  gasline: { text: 'Gas lines: during the embargo of 1973–74 and the shortage of 1979, drivers waited hours, and states rationed gas by odd and even license plates.', facts: () => [['embargo', 'October 1973 – March 1974'], ['second shock', '1979']] },
  oil: { text: 'The price of oil, Arabian Light posted price, annual averages, dollars a barrel (Energy Institute).', facts: () => M.OIL.filter(([y]) => [1970, 1973, 1974, 1978, 1979, 1980].includes(y)).map(([y, v]) => [`${y}`, `$${v.toFixed(2)}`]) },
  presidents: { text: 'The presidents of Period 8: Truman (D), Eisenhower (R), Kennedy (D), Johnson (D), Nixon (R), Ford (R), Carter (D).', facts: () => M.PRESIDENTS.map(([a, b, n]) => [n, `${yr(a)}–${yr(b)}`]) },
  wars: { text: 'The two hot wars of containment: Korea (1950–53) and Vietnam (US combat troops 1965–73).', facts: () => [['Korea, US deaths', k(M.KOREA.usDead)], ['Vietnam, US deaths', k(M.VIET.usDead)]] },
  changes: { text: 'Turning points of the period: each a change, or a sign of one.', facts: () => M.SYNTH.map(([t, n]) => [`${yr(t)}`, n]) },
};
