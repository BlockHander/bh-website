// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js; every business in it is hypothetical except New Coke.
import * as M from './model.js';
import { ST } from './world.js';

const { usd, pct } = M;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const list = a => a.length < 3 ? a.join(' and ') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`;
const cam = (key, { x = 0, y = 1, z = 0, az = 0, el = 24, dist = 34 } = {}) => ({ target: [ST[key] + x, y, z], az, el, dist });

const segTable = tbl(['', ...M.SEG_RIDE], M.SEG_AGE.map((a, i) => [a, ...M.SEG_RIDE.map((_, j) => `${M.SEGS.find(s => s.age === i && s.ride === j).n}`)]));
const cacTable = tbl(['advertising', 'marketing', 'sales', 'new customers', 'CAC'], [[usd(M.ACQ.ads), usd(M.ACQ.marketing), usd(M.ACQ.sales), `${M.ACQ.customers}`, usd(M.CAC)]]);
const abTable = tbl(['page', 'visitors', 'orders', 'order rate'], [['A', M.AB.a, M.AB.A], ['B', M.AB.b, M.AB.B]].map(([k, what, n]) => [`${k}: ${what}`, M.AB.visitors.toLocaleString('en-US'), `${n}`, pct(n / M.AB.visitors)]));
const sampTable = tbl(['', ...M.POP.map(p => p.k)], [['town', ...M.POP.map(p => `${p.n} (${pct(p.n / M.POP_N, 0)})`)], ['café sample', ...M.SKEWED.map(String)], ['fair sample', ...M.FAIR.map(String)]]);
const stratTable = tbl(['strategy', 'price', 'per-unit profit'], M.STRATS.map(s => [s.k, usd(s.price), usd(s.price - M.UNIT)]));
const powTable = tbl(['', 'price', 'units sold', 'revenue'], [['before', usd(M.POW.P0), M.POW.Q0.toLocaleString('en-US'), usd(M.REV.before)], ['after, responsive customers', usd(M.POW.P1), `${M.POW.elastic}`, usd(M.REV.elastic)], ['after, less responsive customers', usd(M.POW.P1), `${M.POW.inelastic}`, usd(M.REV.inelastic)]]);
const chanTable = tbl(['channel', 'maker gets a unit', 'units', 'maker’s profit'], [['direct (own website)', `${usd(M.DIRECT.price)} − ${usd(M.DIRECT.cost)} = ${usd(M.DIRECT_KEEP)}`, M.DIRECT.units.toLocaleString('en-US'), usd(M.DIRECT_PROFIT)], ['indirect (wholesaler, retailers)', usd(M.CHAIN[0][1]), M.INDIRECT.units.toLocaleString('en-US'), usd(M.INDIRECT_PROFIT)]]);

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Marketing', sub: 'customers, research and the four Ps',
    body: `
      <p class="lede">Every year businesses bring thousands of new products to market. Some take over their markets; others quietly disappear. Much of the difference is marketing.</p>
      <p><b>Marketing</b> is everything a business does to find out customers’ problems, needs and wants, and to promote, sell and deliver products to them. It starts with the customer, not the product: who will buy, why, and what they would pay.</p>
      <p>The figure puts one <b>target customer</b> in the middle and the four decisions marketers make around them, often called the four Ps: the <b>product</b>, its <b>price</b>, the <b>place</b> customers get it, and the <b>promotion</b> that tells them about it. Each is set with that customer in mind.</p>
      <p>This chapter follows the order of the course: who the customers are and what data describes them (2.1), how they decide what to buy (2.2), how businesses research a market and test their guesses (2.3), and then the four Ps in turn (2.4–2.7).</p>
      <p>This is Unit 2 of AP Business with Personal Finance, 20–30% of the exam’s multiple-choice section. Its questions come with data to read: survey results, sales tables, charts and ads.</p>`,
    cam: cam('mix', { y: 0.8, el: 36, dist: 40 }), lit: 'target', look: {}, scene: 'mix',
    fig: 'The marketing mix',
  },
  {
    kicker: '2.1', title: 'Customers and their data', sub: 'who to serve, and the risk of knowing them',
    body: `
      <p class="lede">Customer data helps marketers decide which customers to serve, which products to make, and how to market them effectively and profitably.</p>
      <p>Marketers collect two kinds of characteristics:</p>
      <ul>
        <li><b>Demographic</b>: measurable qualities that describe a population, such as ${list(M.DEMO)}.</li>
        <li><b>Psychographic</b>: cognitive and behavioral factors, such as people’s ${list(M.PSYCHO)}.</li>
      </ul>
      <p>The data come from digital tools (${list(M.SOURCES.filter(s => s.kind === 'digital').map(s => s.k))}), from traditional research (${list(M.SOURCES.filter(s => s.kind === 'traditional').map(s => s.k))}), and from other businesses, which sell it.</p>
      <p>In the figure, records flow from customers through each source into one store: blue tags demographic, red psychographic.</p>
      <p><b>The risk.</b> Collecting, compiling and storing ${list(M.SENSITIVE)} may violate customers’ privacy, especially when they don’t know their data is collected or how it will be used. Data that is not properly secured can leak in a <b>data breach</b> (the red records leaving the store in the figure), exposing customers to <b>fraud</b> and <b>identity theft</b>.</p>
      <p>So a business weighs the benefits of using the data against its own risks: lost customers, a violation of its core values, and harm to its reputation.</p>
      <p><b>For your own money:</b> share only the data a purchase needs, use a strong, different password for each account, and check bank and card statements for charges you did not make.</p>`,
    cam: cam('data', { x: -1.5, y: 1.2, el: 32, dist: 64 }), lit: 'store', look: {}, scene: 'data',
    fig: 'Records in, records out',
  },
  {
    kicker: '2.1', title: 'Segments and target customers', sub: 'market segmentation and the customer profile',
    body: `
      <p class="lede"><b>Market segmentation</b> groups potential customers into <b>market segments</b> by shared demographic and psychographic characteristics, so a business can see what each group needs and wants, and how its product might meet them.</p>
      <p>A hypothetical bike shop surveyed ${M.SEG_N} shoppers and sorted them by age (demographic) and by why they ride (psychographic):</p>
      ${segTable}
      <p>The shop picks its <b>target customers</b>: the buyers most likely to purchase a specific product because of their wants, needs and preferences. For a sturdy commuter lock and puncture-proof tires, that is the young commuters, ${M.SEGS[M.TARGET].n} of ${M.SEG_N}.</p>
      <p>A <b>customer profile</b> personifies the target: a fictional description of one sample customer, with demographic and psychographic data and their wants, needs and preferences. The shop’s is ${M.PROFILE.name}, ${M.PROFILE.age}: ${list(M.PROFILE.lines)}.</p>
      <p>Designing the product, the brand, the price and the ads for ${M.PROFILE.name} is usually more effective and less costly than trying to appeal to everyone at once.</p>`,
    cam: cam('seg', { y: 1, el: 44, dist: 52 }), lit: 'targetseg', look: {}, scene: 'seg',
    fig: 'Sorted into segments',
  },
  {
    kicker: '2.1', title: 'Customer relationships', sub: 'acquisition cost and lifetime value',
    body: `
      <p class="lede">Businesses build relationships with customers through personalized service, <b>rewards programs</b> for frequent buyers, and chances to give <b>feedback</b>, such as satisfaction surveys. Social media and the internet make all three easier.</p>
      <p>Strong relationships raise profits in two ways.</p>
      <p><b>Customer acquisition cost (CAC)</b> falls, because satisfied customers refer new ones. CAC is the total marketing, advertising and sales costs of acquiring customers divided by the number of customers acquired. A hypothetical coffee roaster’s year:</p>
      ${cacTable}
      <p>${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers} = ${usd(M.CAC)} a customer. If referrals bring in ${M.ACQ.referred} more at no extra cost, CAC falls to ${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers + M.ACQ.referred} = ${usd(M.CAC_REF)}.</p>
      <p><b>Lifetime value</b> rises: the estimated amount a customer will spend on the business’s products over time. Satisfied customers are more <b>brand loyal</b> and buy again. A customer who buys a ${usd(M.LTV.bag)} bag a month spends ${usd(M.YEAR_SPEND)} a year. If they stay ${M.LTV.loyal} years, their lifetime value is ${usd(M.LTV_LOYAL)}; if they leave after ${M.LTV.once}, it is ${usd(M.LTV_ONCE)}.</p>
      <p>The figure draws both: the cost bar divided among the new customers, and each customer’s spending climbing year by year, red the loyal customer, blue the one-time buyer.</p>`,
    cam: cam('cac', { x: -2, y: 0.6, el: 4, dist: 68 }), lit: 'loyal', look: {}, scene: 'cac',
    fig: 'Cost to win, value to keep',
  },
  {
    kicker: '2.2', title: 'How consumers decide', sub: 'rational and habitual buying, and what shapes it',
    body: `
      <p class="lede">Consumers buy goods and services to meet basic needs and wants. When rival products meet the same need, the choice turns on ${list(M.RIVAL_BY)}.</p>
      <p>Some decisions, especially consequential ones like buying a home, follow a <b>rational process</b>: ${list(M.RATIONAL)}, systematically. It finds the product that best fits the buyer’s needs and wants, but it has costs, above all the time spent gathering information. Many smaller decisions, such as a coffee on the way to work, are <b>habitual</b> or routine. In the figure the buyer takes the long path for the house and the short one for the coffee.</p>
      <p>Four kinds of factors shape every purchase, the arrows into the buyer:</p>
      <ul>${M.INFLUENCES.map(f => `<li><b>${cap(f.k)}</b> (${f.eg}) shape ${f.how}.</li>`).join('')}</ul>
      <p>A shopper on a tight budget (personal) who trusts a friend’s advice (social) may still buy the brand they grew up with (learning, a psychological factor) because it is the only one on the shelf that day (situational).</p>`,
    cam: cam('decide', { y: 1, el: 34, dist: 64 }), lit: 'buyer', look: {}, scene: 'decide',
    fig: 'Long road, short road',
  },
  {
    kicker: '2.2', title: 'Purchasing patterns', sub: 'how laws and technology change them',
    body: `
      <p class="lede">A <b>purchasing pattern</b> is a consumer’s typical routine for buying: the <b>timing</b>, <b>frequency</b> and <b>quantity</b> of purchases.</p>
      <p>Patterns depend on where a person lives and works, their income, and the patterns of their family and friends. The figure follows one hypothetical household for ${M.WEEKS} weeks: each dot is a purchase, its size the number of packs.</p>
      <p><b>Technology</b> and innovation make new products and new ways to buy accessible. When ${M.EVENTS[0][1]}, the household switches from a pack every week in a store to two packs every other week online: new timing, frequency and quantity. On a larger scale, the internet in the 1990s and smartphones in the 2010s changed how people shop, find information and find entertainment.</p>
      <p><b>Laws</b> regulate what consumers can buy, and when and where. <b>Consumer protection laws</b> help people avoid fraudulent or unsafe products. When ${M.EVENTS[1][1]}, the household turns to a <b>substitute</b>: legal limits often give rise to substitute products, as consumers find new ways to meet the same needs and wants.</p>`,
    cam: cam('pattern', { x: -1.2, y: 0.2, el: 4, dist: 62 }), lit: 'buys', look: {}, scene: 'pattern',
    fig: 'Twelve weeks of buying',
  },
  {
    kicker: '2.2', title: 'The principles of influence', sub: 'Cialdini’s seven, and the tactics built on them',
    body: `
      <p class="lede">The psychologist Robert Cialdini described <b>principles of influence</b>: psychological factors that lead people to comply with a request. Marketers build sales tactics on them.</p>
      ${tbl(['principle', 'people tend to…', 'a marketer’s tactic'], M.CIALDINI.map(p => [`<b>${p.k}</b>`, p.rule, p.tactic]))}
      <p>On the exam, name the principle from the tactic. A “last chance” banner is scarcity, not consensus; a dentist recommending a toothpaste is authority, not liking. The figure lights one principle at a time.</p>
      <p><b>As a buyer</b>, the same list is a defense: urgency, free gifts and a crowd of five-star reviews are designed to speed a decision up. Slowing down to compare the price and features of rival products is the rational process from 2.2.</p>`,
    cam: cam('cialdini', { y: 1, el: 32, dist: 50 }), lit: 'principles', look: {}, scene: 'cialdini',
    fig: 'Seven levers',
  },
  {
    kicker: '2.3', title: 'Why businesses do market research', sub: 'desirable, feasible and viable',
    body: `
      <p class="lede"><b>Market research</b> is collecting detailed information about markets, products and customer behavior to guide marketing decisions.</p>
      <p>Researchers collect two kinds of data:</p>
      <ul>
        <li><b>Quantitative</b>: numbers that can be measured and analyzed. It answers how many, how much, how often: in a hypothetical bottle maker’s survey, ${pct(M.QUANT.share, 0)} of shoppers would pay more for a lighter bottle.</li>
        <li><b>Qualitative</b>: descriptions in words and images. It answers why and how: one of the same shoppers wrote, “${M.QUANT.quote}”</li>
      </ul>
      <p>Before committing serious resources to a <b>new product</b>, a business uses research to test three things, the three circles of the figure:</p>
      <ul>${M.DFV.map(d => `<li><b>${cap(d.k)}</b>: ${d.test}.</li>`).join('')}</ul>
      <p>A product worth launching sits where all three overlap. A gadget customers love that costs more to make than they will pay is desirable and feasible, but not viable.</p>
      <p>Businesses with <b>existing products</b> research too: to follow customers’ changing needs and wants, spot chances to innovate, and plan how to keep or grow <b>market share</b>.</p>`,
    cam: cam('dfv', { y: 0.6, el: 52, dist: 44 }), lit: 'overlap', look: {}, scene: 'dfv',
    fig: 'Where the three overlap',
  },
  {
    kicker: '2.3', title: 'Testing a hypothesis', sub: 'secondary and primary research',
    body: `
      <p class="lede">Businesses learn about customers, competitors and the market landscape, including its <b>PESTEL</b> factors, from two kinds of research.</p>
      <p><b>Secondary-source research</b> gathers information others have already published: government, commercial and academic publications and databases. It covers market size (in dollars and customers), trends, segments and what drives customers’ decisions, including detail on rival businesses. Because it is cheaper than extensive primary research, businesses usually start here to judge a product’s potential viability.</p>
      <p><b>Primary-source research</b> collects new data to test a <b>business hypothesis</b>: an assumption about a customer, product or market, tested before the business commits to a course of action. The method follows the data needed:</p>
      <ul>
        <li><b>Surveys</b>: lots of quantitative data reflecting a population’s views.</li>
        <li><b>Focus groups</b> and one-on-one <b>interviews</b>: in-depth qualitative data from a few engaged customers, with follow-up questions.</li>
        <li><b>Experiments</b> and <b>observations</b>: what customers do, not what they say, in a controlled or a natural setting.</li>
        <li><b>A/B testing</b>, a kind of experiment: real customers’ responses to two viable alternatives.</li>
      </ul>
      <p>A hypothetical online store guessed that free shipping sells better than a discount, and showed half its visitors each version of the checkout page:</p>
      ${abTable}
      <p>Version B converted ${pct(M.AB_RATE.B)} of visitors against ${pct(M.AB_RATE.A)}: the evidence supports the hypothesis.</p>`,
    cam: cam('research', { x: -1, y: 0.8, el: 30, dist: 68 }), lit: 'abbars', look: {}, scene: 'research',
    fig: 'Six ways to ask',
  },
  {
    kicker: '2.3', title: 'Skewed data', sub: 'samples, neutral questions, and the limits of research',
    body: `
      <p class="lede">Research only helps if the data reflect the people the business cares about. Two things skew it.</p>
      <p><b>The sample.</b> It must be large enough and populated like the population being studied. A hypothetical juice bar’s town has ${M.POP_N} regular customers. Surveying ${M.SAMPLE} people at a campus café, the figure’s first sample, finds almost only students; a fair sample of ${M.SAMPLE} draws each group in proportion:</p>
      ${sampTable}
      <p><b>The question.</b> Neutral phrasing avoids pushing respondents toward an answer. “${M.LEADING.bad}” invites a yes; “${M.LEADING.good}” does not.</p>
      <p><b>Even good research can miss.</b> In ${M.NEWCOKE.year} Coca-Cola replaced its formula with a sweeter one that had won large blind taste tests. Many customers were furious: the tests had measured a sip, not their attachment to the brand they knew. In July ${M.NEWCOKE.year}, less than three months after the change, the original returned as Coca-Cola Classic.</p>
      <p>Businesses cannot always predict how customers and markets will respond. They often have to innovate and act on limited, unclear or contradictory data, and keep testing.</p>`,
    cam: cam('bias', { x: -2.4, y: 0.8, el: 36, dist: 76 }), lit: 'sample', look: {}, scene: 'bias',
    fig: 'A sample like its town',
  },
  {
    kicker: '2.3', title: 'Data visualizations', sub: 'the right chart for the point',
    body: `
      <p class="lede">Charts help stakeholders see patterns, trends and insights in research data, and make evidence-based decisions. A business picks the chart that best shows its point.</p>
      <p>The figure shows one hypothetical juice market four ways:</p>
      <ul>${M.VIZ.map(v => `<li><b>${cap(v.k)}</b>: ${v.shows}. Here, ${v.what}.</li>`).join('')}</ul>
      <p>Read each one for what it can show. The bar chart says Citrus Co. took in the most revenue last year, ${usd(M.RIVALS[0][1] * 1000)}. The stacked bar says our total sales rose from ${usd(M.LINE_TOT[0] * 1000)} to ${usd(M.LINE_TOT.at(-1) * 1000)}, and that smoothies grew fastest, from ${usd(M.LINES[1][1][0] * 1000)} to ${usd(M.LINES[1][1].at(-1) * 1000)}. The line graph shows customers climbing every year, from ${M.CUSTOMERS[0].toLocaleString('en-US')} to ${M.CUSTOMERS.at(-1).toLocaleString('en-US')}. The pie shows our market share: ${usd(M.RIVALS[1][1] * 1000)} of ${usd(M.RIVAL_TOT * 1000)}, ${pct(M.SHARE[1][1])}.</p>
      <p>A pie cannot show change over time, and a line graph is a poor way to compare four businesses in one year.</p>`,
    cam: cam('viz', { x: -1.8, y: -1.8, el: 4, dist: 74 }), lit: 'stacked', look: {}, scene: 'viz',
    fig: 'One market, four charts',
  },
  {
    kicker: '2.4', title: 'Product development', sub: 'six stages, from idea to launch',
    body: `
      <p class="lede"><b>Product development</b> creates or improves a product through research and iteration, typically in six stages, the plinths of the figure.</p>
      <ol>
        <li><b>Ideation</b>: generate ideas for new or improved products through market research, technical research and development (R&D) and brainstorming.</li>
        <li><b>Validation</b>: test the idea with potential customers, often with a <b>minimum viable product (MVP)</b>, a basic version made to learn whether the product can reach <b>product-market fit</b>: customer demand large enough to make a profit.</li>
        <li><b>Design</b>: source materials, build <b>prototypes</b>, estimate production and delivery costs, and settle key features: functionality (how it works), the user experience, and size, color and quality. Feedback on prototypes shows who is likely to buy and how they react to features.</li>
        <li><b>Messaging</b>: the overall marketing strategy. A <b>value proposition</b> says who the product serves, what problem or need it addresses, and how it beats the alternatives, based on research. <b>Product positioning</b> shapes how customers see it relative to rivals.</li>
        <li><b>Production</b>: build it, using the design feedback; set the production process and supply chain; match output to demand.</li>
        <li><b>Launch</b>: take orders, distribute the final product, and market it to the target segment.</li>
      </ol>`,
    cam: cam('dev', { x: 0.8, y: 1, el: 30, dist: 66 }), lit: 'mvp', look: {}, scene: 'dev',
    fig: 'Six stages',
  },
  {
    kicker: '2.4', title: 'Brands and the product life cycle', sub: 'identity, generics, and marketing at each stage',
    body: `
      <p class="lede"><b>Branding</b> develops an identity, a <b>brand</b>, for a business or product: it sets it apart from competitors, raises awareness and builds loyalty.</p>
      <p>A brand identity follows from the business’s vision or the product’s value proposition: a delivery service that promises speed might choose a name and logo that suggest movement. It is carried by a name, idea, term, symbol or design, often protected as a <b>trademark</b>. Some customers care more about saving money than about brands, so businesses also sell <b>generic</b> products: on the shelf in the figure, ${usd(M.BRAND.generic)} against the brand’s ${usd(M.BRAND.brand)}.</p>
      <p>The <b>product life cycle</b> traces a product from introduction, the end of development, to decline, as customer demand changes. At each stage, marketing adapts to meet competitors and keep or grow market share:</p>
      ${tbl(['stage', 'sales', 'marketing focus'], M.PHASES.map(p => [`<b>${p.k}</b>`, p.sales, p.focus]))}
      <p>In growth, sales rise at an increasing rate, production increases and rivals enter. In maturity the market is saturated, and the business defends its share. In decline, customers turn to rival products or new substitutes.</p>`,
    cam: cam('plc', { x: -0.3, y: 0.6, el: 6, dist: 82 }), lit: 'cycle', look: {}, scene: 'plc',
    fig: 'Rise, plateau, decline',
  },
  {
    kicker: '2.5', title: 'Pricing strategies', sub: 'cost, value, rivals, and penetration',
    body: `
      <p class="lede">A <b>pricing strategy</b> decides how much to charge. The right price is critical to a business’s viability: it attracts and keeps customers and generates revenue and profit.</p>
      <p>Every strategy starts from the <b>per-unit cost</b> of producing and distributing the product. A low price may win market share, but a product is not profitable if the price is equal to or below per-unit cost. A hypothetical water bottle costs ${usd(M.UNIT)} a unit:</p>
      ${stratTable}
      <ul>
        <li><b>Cost-based pricing</b> sets the price to earn a chosen per-unit profit (price minus per-unit cost), without weighing customers’ perceived value or rivals’ prices. It suits businesses with clear per-unit costs they can explain, such as construction contractors.</li>
        <li><b>Competitive pricing</b> sets the price by rivals’ prices (price matching). A business that thinks its product is well differentiated may charge a premium; one whose product is not may price at or below rivals to gain share at the cost of per-unit profit.</li>
        <li><b>Value-based pricing</b> sets the price by what customers think the product is worth. Highly differentiated or uniquely valuable products use it most.</li>
        <li><b>Penetration pricing</b> sets a low price, possibly below per-unit cost, planning to raise it later (here to ${usd(M.PEN.later)}), to pull price-sensitive customers from competitors and grow market share fast.</li>
      </ul>`,
    cam: cam('price', { x: 1, y: 0.6, el: 4, dist: 52 }), lit: 'pricebar', look: {}, scene: 'price',
    fig: 'Four prices, one cost',
  },
  {
    kicker: '2.5', title: 'Pricing power and the law', sub: 'responsive customers, and what is illegal',
    body: `
      <p class="lede"><b>Pricing power</b> is the ability to raise prices without risking market share.</p>
      <p>Businesses in highly competitive markets with little differentiation have little of it, and may have to keep prices as low as possible. Those in less competitive markets, or with highly differentiated products, have more, and can price more profitably.</p>
      <p>Pricing power also depends on how strongly customers respond to price, measured by <b>price elasticity of demand</b>. With elastic (responsive) demand, a price rise can cut revenue because customers buy much less; a price cut may sell more but not enough to make up for the lower price. With inelastic (less responsive) demand, the business can raise its price more safely. Two hypothetical sellers raise the same price by 10%:</p>
      ${powTable}
      <p>Revenue is price × units: the rectangles in the figure. The responsive customers’ seller loses ${usd(M.REV.before - M.REV.elastic)}; the other gains ${usd(M.REV.inelastic - M.REV.before)}. (The exam does not ask you to calculate elasticity.)</p>
      <p><b>The law limits pricing power:</b></p>
      <ul>${M.LAWS.map(l => `<li><b>${cap(l.k)}</b>, ${l.what}, is ${l.when}.</li>`).join('')}</ul>`,
    cam: cam('power', { y: 0.6, el: 4, dist: 62 }), lit: 'revel', look: {}, scene: 'power',
    fig: 'The same rise, two answers',
  },
  {
    kicker: '2.6', title: 'Place and channels', sub: 'direct and indirect, and how to choose',
    body: `
      <p class="lede"><b>Place</b> is where and how customers get a product: in retail stores, company-owned stores, through club memberships, or online.</p>
      <p>Place is set by the business’s <b>marketing channels</b> (or distribution channels), the final stage of a supply chain: every person and business needed to deliver a finished product to the final customer. Consumer products travel <b>business-to-consumer (B2C)</b> channels such as websites and retail stores; business products travel <b>business-to-business (B2B)</b> channels such as industrial distributors. Some products, such as prescription medications and products that pose health or safety risks, must by law go through specific channels.</p>
      <p>A <b>direct channel</b> connects a business to its customers with no intermediaries. An <b>indirect channel</b> passes through intermediaries such as <b>wholesalers</b> and <b>retailers</b>, each of which buys low and sells higher. A hypothetical backpack maker makes a ${usd(M.CHAIN.at(-1)[1])} backpack for ${usd(M.MAKE)}:</p>
      ${chanTable}
      <p>Businesses choose by comparing each channel’s costs and potential profit, the customer experience it gives, and whether it reaches the target customers. Direct channels keep control of pricing and the customer experience, but can cost more to set up, reach fewer people, and need sales and distribution expertise. Indirect channels lend partners’ expertise and networks, cutting costs and reaching more customers, though distributors and shelf space may already be dominated by rivals.</p>`,
    cam: cam('place', { y: 0.8, el: 32, dist: 66 }), lit: 'indirect', look: {}, scene: 'place',
    fig: 'Two roads to the customer',
  },
  {
    kicker: '2.7', title: 'Promotion', sub: 'the promotional mix, and digital marketing',
    body: `
      <p class="lede">A <b>marketing campaign</b> is a coordinated effort to promote a product with some or all of the five tools of the <b>promotional mix</b>. Each communicates messages that differentiate products, build brand loyalty, and raise sales and revenue.</p>
      ${tbl(['tool', 'for example', 'chosen for'], M.TOOLS.map(t => [`<b>${t.k}</b>`, t.eg, t.when]))}
      <p>The tools follow how customers decide. A consequential purchase may need detailed, personal interaction: a <b>sales pitch</b> is a short presentation of the product’s value proposition. A routine purchase can be made from a mass-media ad or a flyer.</p>
      <p><b>Digital marketing</b> uses the internet and digital tools (${list(M.DIGITAL)}) to connect with and serve customers. Early in the 21st century, businesses moved marketing money away from newspaper, magazine, radio and TV ads toward digital tools. They reach global audiences or targeted segments with more personalization, at lower cost.</p>
      <p>They also collect <b>big data</b>: how customers respond and what makes them likelier to buy. A hypothetical email to ${M.EMAIL.sent.toLocaleString('en-US')} customers reports back ${M.EMAIL.opened.toLocaleString('en-US')} opens, ${M.EMAIL.clicked} clicks and ${M.EMAIL.bought} orders. Personal selling allowed this on a small scale; a TV ad or a billboard never could.</p>`,
    cam: cam('promo', { y: 1, el: 32, dist: 66 }), lit: 'tools', look: {}, scene: 'promo',
    fig: 'Five ways to reach a customer',
  },
];

// ---------- breakdowns: one per assembly ----------
const dat = s => M.dataNow(M.clk(s));
export const PLATES = {
  target: { text: 'The target customer: the buyer the whole mix is designed around.', facts: () => [['decisions', M.MIX.map(m => m.k).join(', ')]] },
  mix: { text: 'The four Ps, each a set of decisions made with the target customer in mind.', facts: s => { const m = M.MIX[M.mixNow(M.clk(s)).k]; return [['now', m.k], ['decides', m.what], ['topic', m.topic]]; } },
  customers: { text: 'Customers, each a record of demographic and psychographic characteristics.', facts: () => [['demographic', M.DEMO.join(', ')], ['psychographic', M.PSYCHO.join(', ')]] },
  sources: { text: 'Where customer data comes from: digital tools, traditional research, and other businesses that sell it.', facts: s => [['now', dat(s).src.k], ['kind', dat(s).src.kind]] },
  store: { text: 'The business’s store of customer data. Secured, it guides marketing; unsecured, it can leak in a breach.', facts: s => [['state', dat(s).leak > 0.05 ? 'breached: records leaking' : 'collecting']] },
  leak: { text: 'A data breach: records taken from an unsecured store, open to fraud and identity theft.', facts: () => [['at risk', M.SENSITIVE.join(', ')]] },
  shoppers: { text: `The bike shop’s ${M.SEG_N} surveyed shoppers, sorted by age (demographic) and why they ride (psychographic).`, facts: () => M.SEGS.map(x => [`${M.SEG_AGE[x.age]}, ${M.SEG_RIDE[x.ride]}`, `${x.n}`]) },
  targetseg: { text: 'The target segment: the shoppers most likely to buy a commuter lock and tires.', facts: () => [['segment', `${M.SEG_AGE[0]}, ${M.SEG_RIDE[0]}`], ['size', `${M.SEGS[M.TARGET].n} of ${M.SEG_N}`]] },
  profile: { text: 'The customer profile: a fictional sample customer who stands for the target segment.', facts: () => [['name', `${M.PROFILE.name}, ${M.PROFILE.age}`], ...M.PROFILE.lines.map((l, i) => [i ? '' : 'notes', l])] },
  costs: { text: 'The year’s costs of acquiring customers: advertising, marketing and sales.', facts: () => [['advertising', usd(M.ACQ.ads)], ['marketing', usd(M.ACQ.marketing)], ['sales', usd(M.ACQ.sales)], ['total', usd(M.ACQ_COST)]] },
  cacline: { text: 'Customer acquisition cost: total acquisition costs ÷ customers acquired.', facts: () => [['CAC', `${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers} = ${usd(M.CAC)}`], ['with referrals', `${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers + M.ACQ.referred} = ${usd(M.CAC_REF)}`]] },
  loyal: { text: `A loyal customer’s spending, year by year: ${usd(M.YEAR_SPEND)} a year for ${M.LTV.loyal} years.`, facts: s => { const t = M.ltvT(M.clk(s)); return [['year', t.toFixed(1)], ['spent so far', usd(Math.round(M.spendAt(t, M.LTV.loyal)))], ['lifetime value', usd(M.LTV_LOYAL)]]; } },
  once: { text: 'A one-time customer, who leaves after the first year.', facts: () => [['lifetime value', usd(M.LTV_ONCE)]] },
  buyer: { text: 'A consumer, deciding: systematically for a big purchase, by habit for a small one.', facts: s => { const d = M.decideNow(M.clk(s)); return [['now', d.half ? 'a coffee: habitual' : 'a home: rational']]; } },
  rational: { text: 'The rational process: systematic, and better matched to needs, but costly in time.', facts: () => M.RATIONAL.map((r, i) => [`${i + 1}`, r]) },
  habit: { text: 'The habitual purchase: one step, no search.', facts: () => [['e.g.', 'a coffee on the way to work']] },
  influences: { text: 'Four kinds of factors that shape what a consumer buys.', facts: s => { const f = M.INFLUENCES[M.decideNow(M.clk(s)).inf.k]; return [['now', f.k], ['such as', f.eg], ['shape', f.how]]; } },
  buys: { text: 'Each purchase: its week (timing), how often (frequency) and its size (quantity).', facts: s => { const w = M.weekAt(M.clk(s)); return [['week', `${Math.min(M.WEEKS, Math.max(1, Math.round(w)))}`], ['buying', M.ROWS[M.stretch(w)]]]; } },
  events: { text: 'Two outside changes: a new technology, then a new law.', facts: () => M.EVENTS.map(e => [e[2], e[1]]) },
  principles: { text: 'Cialdini’s seven principles of influence.', facts: s => { const p = M.CIALDINI[M.cialNow(M.clk(s)).k]; return [['principle', p.k], ['people', p.rule], ['tactic', p.tactic]]; } },
  shopper: { text: 'The consumer the tactics are aimed at.', facts: () => [] },
  circles: { text: 'Three tests of a new product.', facts: () => M.DFV.map(d => [d.k, d.test]) },
  overlap: { text: 'A product worth launching: desirable, feasible and viable at once.', facts: () => [] },
  secondary: { text: 'Secondary sources: government, commercial and academic publications and databases.', facts: () => [['gives', 'market size, trends, segments, rivals'], ['cost', 'lower than primary research']] },
  methods: { text: 'Primary research methods, placed by the data they give: opinions or behavior, few people in depth or many.', facts: s => { const m = M.METHODS[M.methNow(M.clk(s)).k]; return [['method', m.k], ['gives', m.data]]; } },
  hyp: { text: 'The hypothesis: free shipping (B) sells better than a discount (A).', facts: () => [['tested by', 'an A/B test']] },
  abbars: { text: 'The A/B test: each version shown to half the visitors.', facts: () => [['A', `${M.AB.A} of ${M.AB.visitors} = ${pct(M.AB_RATE.A)}`], ['B', `${M.AB.B} of ${M.AB.visitors} = ${pct(M.AB_RATE.B)}`]] },
  town: { text: `The town’s ${M.POP_N} customers: ${M.POP.map(p => `${p.n} ${p.k}`).join(', ')}.`, facts: () => M.POP.map(p => [p.k, pct(p.n / M.POP_N, 0)]) },
  sample: { text: 'A sample of 10: first from one café (skewed), then in proportion (fair).', facts: s => { const h = M.sampNow(M.clk(s)).half, v = h ? M.FAIR : M.SKEWED; return [['sample', h ? 'fair' : 'café'], ...M.POP.map((p, i) => [p.k, `${v[i]}`])]; } },
  bar: { text: M.VIZ[0].what, facts: () => M.RIVALS.map(([k, v]) => [k, usd(v * 1000)]) },
  stacked: { text: M.VIZ[1].what, facts: () => M.YEARS.map((y, i) => [`${y}`, `${M.LINES.map(([k, v]) => `${k} ${v[i]}`).join(', ')}: ${M.LINE_TOT[i]} thousand`]) },
  line: { text: M.VIZ[2].what, facts: () => M.YEARS.map((y, i) => [`${y}`, M.CUSTOMERS[i].toLocaleString('en-US')]) },
  pie: { text: M.VIZ[3].what, facts: () => M.SHARE.map(([k, v]) => [k, pct(v)]) },
  stages: { text: 'The six typical stages of product development.', facts: s => { const t = M.STAGES[M.devNow(M.clk(s)).k]; return [['stage', t.k], ['focus', t.focus]]; } },
  mvp: { text: 'The product taking shape: an MVP at validation, a prototype in design, finished units in production.', facts: s => [['stage', M.STAGES[M.devNow(M.clk(s)).k].k]] },
  cycle: { text: 'Sales over the product life cycle (hypothetical, thousand units a year).', facts: s => { const t = M.plcT(M.clk(s)), p = M.phaseAt(t); return [['year', t.toFixed(1)], ['sales', `${Math.round(M.sales(t))} thousand`], ['stage', p.k], ['focus', p.focus]]; } },
  brand: { text: 'A brand: a name and symbol that set the product apart and build loyalty.', facts: () => [['price', usd(M.BRAND.brand)]] },
  generic: { text: 'A generic: the same kind of product without the brand, for customers who put savings first.', facts: () => [['price', usd(M.BRAND.generic)], ['saves', usd(M.SAVE)]] },
  unitcost: { text: 'The per-unit cost of producing and distributing one bottle. A price at or below it earns no profit.', facts: () => [['per-unit cost', usd(M.UNIT)]] },
  pricebar: { text: 'The price each strategy sets; red above the cost line is per-unit profit, below it a loss.', facts: s => { const t = M.STRATS[M.priceNow(M.clk(s)).k]; return [['strategy', t.k], ['set by', t.why], ['price', usd(t.price)], ['per-unit profit', usd(t.price - M.UNIT)]]; } },
  revel: { text: 'Revenue before (gray) and after a 10% rise, when customers are responsive (elastic).', facts: () => [['before', usd(M.REV.before)], ['after', usd(M.REV.elastic)]] },
  revin: { text: 'The same rise when customers are less responsive (inelastic).', facts: () => [['before', usd(M.REV.before)], ['after', usd(M.REV.inelastic)]] },
  maker: { text: `The maker: ${usd(M.MAKE)} to make each backpack.`, facts: () => [['direct profit', usd(M.DIRECT_PROFIT)], ['indirect profit', usd(M.INDIRECT_PROFIT)]] },
  direct: { text: 'A direct channel: the maker’s own website, straight to the customer.', facts: () => [['price', usd(M.DIRECT.price)], ['channel cost', `${usd(M.DIRECT.cost)} a unit`], ['units', M.DIRECT.units.toLocaleString('en-US')]] },
  indirect: { text: 'An indirect channel: a wholesaler and retailers between maker and customer.', facts: () => M.CHAIN.map(([k, p]) => [`${k} sells at`, usd(p)]) },
  buyers: { text: 'The final customers.', facts: () => [] },
  launchbuyers: { text: 'The target segment, the first customers of the launched product.', facts: () => [] },
  biz: { text: 'The business running the campaign.', facts: () => [] },
  tools: { text: 'The five tools of the promotional mix.', facts: s => { const t = M.TOOLS[M.toolNow(M.clk(s)).k]; return [['tool', t.k], ['e.g.', t.eg], ['for', t.when]]; } },
  audience: { text: 'Potential customers.', facts: () => [['email sent', M.EMAIL.sent.toLocaleString('en-US')], ['opened', M.EMAIL.opened.toLocaleString('en-US')], ['clicked', `${M.EMAIL.clicked}`], ['bought', `${M.EMAIL.bought}`]] },
};
