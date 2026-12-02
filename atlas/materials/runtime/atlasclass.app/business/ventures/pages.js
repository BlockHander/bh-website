// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js. Kestrel Bottles and every other business, town, survey and score here are
// hypothetical, made up to teach with.
import * as M from './model.js';
import { ST } from './world.js';

const $ = M.usd, pc = v => `${Math.round(100 * v)}%`, sgn = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const K = M.CO;
const scoreTable = tbl(['factor', M.TOWNS[0], M.TOWNS[1]], [...M.SCORES.map(r => [r.f, `${sgn(r.a)} (${r.why[0]})`, `${sgn(r.b)} (${r.why[1]})`]), ['<b>total</b>', `<b>${sgn(M.TOTAL[0])}</b>`, `<b>${sgn(M.TOTAL[1])}</b>`]]);
const orgTable = tbl(['', 'revenue', 'costs', 'profit or surplus'], M.ORGS.map((o, i) => [`<b>${o.k}</b>`, $(o.rev), $(o.cost), $(M.PROFIT[i])]));
const ethicsTable = tbl(['stakeholder', ...M.OPTIONS.map((o, i) => (i ? 'sell quietly' : 'recall'))], [...M.STAKE.map((k, i) => [`${k.k} (${k.in ? 'internal' : 'external'})`, ...M.OPTIONS.map(o => sgn(o.v[i]))]), ['<b>total</b>', ...M.NET.map(v => `<b>${sgn(v)}</b>`)]]);
const formTable = tbl(['', 'who decides', 'owners personally liable?', 'access to funding'], M.FORMS.map(f => [`<b>${f.k}</b>`, f.control, f.shield ? 'no' : 'yes', f.funding >= 5 ? 'greatest' : 'limited']));
const supplierTable = tbl(['', 'price per lid', 'defect rate', 'lead time', 'main risk'], M.SUPPLIERS.map(s => [`<b>${s.k}</b>`, $(s.cost), `${s.defect}%`, `${s.lead} days`, s.risk]));
const makeTable = tbl(['', 'bottles a day', 'a month', 'cost a bottle'], M.MAKE.map(m => [`<b>${m.k}</b>`, m.per.toLocaleString('en-US'), (m.per * M.DAYS).toLocaleString('en-US'), $(m.cost)]));
const SB = M.SCALE.before, SA = M.SCALE.after;

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Businesses, competition, and new ideas', sub: 'from a problem to an enterprise',
    body: `
      <p class="lede">Every business, from a neighborhood shop to a global corporation, starts as an idea and survives only by selling products that solve customers’ problems, meet their needs or satisfy their wants.</p>
      <p>This chapter follows that path: what a business is and how it creates value; how markets work and how businesses compete in them; the outside forces that make a market attractive or risky; where new ideas come from and how they are tested; the vision, goals and ethics that guide decisions; how a business is organized; and how it makes and delivers its products.</p>
      <p>The course’s <b>Business Canvas Project</b>, built across Units 1–4, asks you to develop a product idea of your own across six components: ${M.CANVAS.slice(0, -1).join(', ').toLowerCase()} and ${M.CANVAS.at(-1).toLowerCase()}. The figure drops Unit 1’s seven deliverables onto the canvas, one at a time. On exam day the first free-response question asks you to pitch that product and defend it with your own evidence.</p>
      <p>A running example threads through the chapter: <b>${K}</b>, a hypothetical startup that makes a leak-proof, insulated water bottle for students.</p>`,
    cam: { target: [ST.canvas, 0, 0.8], az: 0, el: 58, dist: 60 }, lit: 'cards', look: {}, scene: 'canvas',
    fig: 'The Business Canvas, Unit 1',
  },
  {
    kicker: '1.1', title: 'What is a business?', sub: 'customers, consumers and problem-solution fit',
    body: `
      <p class="lede">A <b>business</b> is an organization that produces and distributes <b>products</b>: goods, services, or both. It can be any size, measured by its geographic reach, its number of employees or its revenues, and it can serve customers face to face or virtually.</p>
      <p>A <b>customer</b> is an individual or business that buys a good or service. A <b>consumer</b> is an individual who uses it, whether or not they bought it. In the figure ${M.BUYER.customer} buys a ${K} bottle and ${M.BUYER.consumer} carries it to school: the parent is the customer, the child the consumer.</p>
      <p>Businesses look for customers’ problems, needs and wants, called <b>market opportunities</b>, and develop goods and services to address them. A product that answers the opportunity achieves <b>problem-solution fit</b>.</p>
      <p>No business can satisfy every potential customer. It must choose which problems, needs and wants to focus on, and which customers to serve. ${K} weighs three groups:</p>
      <ul>${M.GROUPS.map(g => `<li><b>${g.k}</b>: ${g.need}${g.served ? ' (the group it chooses)' : ''};</li>`).join('')}</ul>
      <p>It chooses the first, whose problem its leak-proof lid solves, and leaves the others to rivals.</p>`,
    cam: { target: [ST.fit - 0.4, 1.2, 0.6], az: 0, el: 20, dist: 82 }, lit: 'target', look: {}, scene: 'fit',
    fig: 'Choosing whom to serve',
  },
  {
    kicker: '1.1', title: 'Value creation and value capture', sub: 'worth, price and cost',
    body: `
      <p class="lede"><b>Value</b> is the worth or benefit of a product to its customers. Creating it and capturing it are different things.</p>
      <p><b>Value creation</b> happens when a business provides a product that responds to customers’ problems, needs and wants. A student whose books stay dry gets something worth paying for.</p>
      <p><b>Value capture</b> happens when the business can charge customers a higher price for the product than it cost to produce. The figure stacks one ${K} bottle (hypothetical figures):</p>
      <ul>
        <li>it costs ${$(M.VAL.cost)} to produce (gray);</li>
        <li>it sells for ${$(M.VAL.price)}, so the business captures ${$(M.VAL.price)} − ${$(M.VAL.cost)} = <b>${$(M.CAPTURE)}</b> a bottle (red);</li>
        <li>a typical customer judges it worth ${$(M.VAL.worth)}, so the customer keeps ${$(M.VAL.worth)} − ${$(M.VAL.price)} = ${$(M.KEEP)} of value above the price (blue).</li>
      </ul>
      <p>A business can create value and fail to capture it: a product customers love that costs more to make than they will pay creates value but captures none. Raising the price captures more, but only while customers still judge the product worth more than it costs them.</p>`,
    cam: { target: [ST.value + 1.6, 4.4, 0], az: -8, el: 8, dist: 40 }, lit: 'capture', look: {}, scene: 'value',
    fig: 'One bottle’s value',
  },
  {
    kicker: '1.2', title: 'Markets and the market price', sub: 'buyers and sellers in voluntary exchange',
    body: `
      <p class="lede">Businesses operate within <b>markets</b>, which can be local, regional or global. A market is any physical or virtual space where businesses (the sellers) interact with their customers (the buyers).</p>
      <p>Exchange in a market is <b>voluntary</b>: no one has to buy or sell. Each trade generates <b>revenue</b> for the seller and creates value for the buyer, who gets a product they need or want.</p>
      <p>Sellers seek higher prices, to earn profit; buyers seek lower prices, to save. In a <b>competitive market</b> these two pressures meet, and they tend to establish a <b>prevailing market price</b>.</p>
      <p>The figure is a hypothetical farmers’ market for pints of strawberries. Sellers open by asking ${M.ASKS.map(a => $(a)).join(', ')}; buyers open by offering ${M.OFFERS.map(a => $(a)).join(', ')}. A seller who asks far above the others sells nothing, and a buyer who offers far below them buys nothing, so asks fall and offers rise until trades happen at about <b>${$(M.PRICE)}</b>.</p>
      <p>Economics draws this meeting as supply and demand curves; drawing those graphs is beyond this exam, which asks you to explain the interaction in words.</p>`,
    cam: { target: [ST.market + 0.6, 3.9, 0], az: 0, el: 8, dist: 48 }, lit: 'price', look: {}, scene: 'market',
    fig: 'A price emerges',
  },
  {
    kicker: '1.2', title: 'Competitive advantage', sub: 'how competitive markets are, and how firms win in them',
    body: `
      <p class="lede"><b>Competitive advantage</b> is the ability to outperform <b>rivals</b> (other businesses in the same market). It leads to a larger <b>market share</b> and potentially to larger profits.</p>
      <p>Markets differ in how competitive they are, depending on the number of rival businesses and products, how far businesses create <b>differentiated products</b> (with distinguishing features), and how easily rivals can offer identical or similar products at a lower price. That competitiveness decides which strategies a business uses. The figure sends a new firm at four markets:</p>
      <ul>
        <li><b>Commodities.</b> Markets for many agricultural goods and other commodities tend to be highly competitive: wheat is wheat. Businesses there seek advantage by producing as efficiently as possible, to charge the lowest price possible.</li>
        <li><b>Differentiated rivals.</b> Where products differ, businesses show customers that theirs is superior: higher quality, unique features, better customer service, lower prices or more effective marketing.</li>
        <li><b>Barriers to entry.</b> Businesses can create or strengthen obstacles that make it hard for new firms to compete: ${M.BARRIERS.slice(0, -1).join(', ')} and ${M.BARRIERS.at(-1)}. A US utility patent, for example, generally lasts ${M.PATENT_YEARS} years from its filing date.</li>
        <li><b>Monopoly.</b> A market with only one business producing a unique good or service has no competition. A monopoly does not have to compete for customers, and it may protect that position by maintaining its barriers to entry.</li>
      </ul>`,
    cam: { target: [ST.compete, 1.0, 1.2], az: 0, el: 32, dist: 92 }, lit: 'entrant', look: {}, scene: 'compete',
    fig: 'Four markets, one entrant',
  },
  {
    kicker: '1.3', title: 'PESTEL factors', sub: 'six outside forces on every business',
    body: `
      <p class="lede"><b>PESTEL factors</b> are the political, economic, social, technological, environmental and legal forces that shape the business landscape and decide which kinds of business are viable in a market. The figure pushes on ${K} with each in turn, blue an opportunity and red a threat.</p>
      <ul>
        <li><b>Political</b>: policies and political dynamics such as trade policy, taxes and subsidies, mandates, bans and political stability. They encourage some activities and discourage others: subsidies and mandates support an activity, bans limit it, and taxes fund government and may also limit what is taxed. (${cap(M.PESTEL[0].ex)}.)</li>
        <li><b>Economic</b>: economic stability, household incomes, inflation, unemployment and interest rates. The economy’s stability and performance set how much consumers, businesses and government spend, and on what. Most businesses do best in a strong, stable economy, but some thrive by meeting needs in a weak one, such as discount stores and repair shops. (${cap(M.PESTEL[1].ex)}.)</li>
        <li><b>Social</b>: trends in society and culture, such as demographics, cultural norms, lifestyle trends and population growth. Consumer businesses survive by meeting needs and wants that these trends shape. (${cap(M.PESTEL[2].ex)}.)</li>
        <li><b>Technological</b>: internet access, automated production and the pace of innovation. Systems for production, distribution and communicating with customers depend on the technology available. (${cap(M.PESTEL[3].ex)}.)</li>
        <li><b>Environmental</b>: geography, access to renewable and nonrenewable resources, waste management policies and consumers’ environmental views. Climate, resources and natural disasters can constrain production and distribution, and customers’ views shape what they buy. (${cap(M.PESTEL[4].ex)}.)</li>
        <li><b>Legal</b>: employment, consumer protection, health and safety, environmental, intellectual property and antitrust laws. They change operating costs and decide whether some operations are legal at all. (${cap(M.PESTEL[5].ex)}.)</li>
      </ul>`,
    cam: { target: [ST.pestel, 0.5, 1.0], az: 0, el: 50, dist: 50 }, lit: 'factors', look: {}, scene: 'pestel',
    fig: 'Six forces on one business',
  },
  {
    kicker: '1.3', title: 'Evaluating a market with PESTEL', sub: 'attractiveness, risk and careers',
    body: `
      <p class="lede">A business evaluates a market opportunity with the <b>PESTEL framework</b>: it identifies the factors that matter for its product or idea and assesses how each makes the market more attractive or more risky.</p>
      <p>A business is more likely to enter a market whose PESTEL factors fit its business model: its resources and production processes as well as its potential customers. A tech business looks for cheap high-speed internet and electricity; a farm-to-table restaurant looks for customers who prize locally grown food. The figure scores two hypothetical towns for such a restaurant, from −2 (a risk) to +2 (attractive):</p>
      ${scoreTable}
      <p>${M.TOWNS[0]} scores ${sgn(M.TOTAL[0])} against ${M.TOWNS[1]}’s ${sgn(M.TOTAL[1])}: richer customers in ${M.TOWNS[1]} matter less to this restaurant than nearby farms and diners who want local food. A different business would weigh the same towns differently.</p>
      <p>The factors also shape <b>careers</b>. The jobs available in a place depend on which businesses are viable there. And when PESTEL factors change, the landscape and the jobs change with them: some employees are laid off in an economic downturn. A change can also undo a business already in a market, by changing what its customers need, want or can afford to buy, the production and distribution systems it relies on, or its access to resources.</p>`,
    cam: { target: [ST.score - 0.4, 1.0, 0], az: 0, el: 4, dist: 40 }, lit: 'totals', look: {}, scene: 'score',
    fig: 'A PESTEL scorecard',
  },
  {
    kicker: '1.4', title: 'Where business ideas come from', sub: 'entrepreneurs, risk and reward',
    body: `
      <p class="lede">An <b>entrepreneur</b> is a person who develops a new business and takes on its risks and its potential rewards.</p>
      <p>Entrepreneurs and existing businesses generate new product ideas in several ways: observing, interviewing and surveying potential customers to find needs; investing in market and technical research to find gaps in a market; and developing new capabilities through experimentation.</p>
      <p>Bringing a new product to market is <b>risky</b>. It takes financial, physical and human resources, all of which cost money, and nothing guarantees that the product will earn enough revenue to cover those costs, let alone a profit. ${K}’s launch (hypothetical) needs:</p>
      <ul>${M.LAUNCH.map(r => `<li><b>${r.k}</b> resources: ${r.what}, ${$(r.v)};</li>`).join('')}</ul>
      <p>That is ${$(M.FIXED)} before the first sale. Each bottle sold at ${$(M.VAL.price)} leaves ${$(M.MARGIN)} after its ${$(M.VAL.cost)} production cost, so ${M.COVER} bottles must sell just to cover the launch. The figure runs two first years: selling ${M.CASES[0].units} bottles earns a profit of ${$(M.result(M.CASES[0].units))}; selling ${M.CASES[1].units} leaves the business ${$(-M.result(M.CASES[1].units))} short.</p>
      <p>Why take the risk? The potential to earn ${M.INCENTIVES[0]}, ${M.INCENTIVES[1]}, or ${M.INCENTIVES[2]}.</p>`,
    cam: { target: [ST.risk + 1.0, 3.6, 0], az: 0, el: 4, dist: 36 }, lit: 'gap', look: {}, scene: 'risk',
    fig: 'Launch costs against sales',
  },
  {
    kicker: '1.4', title: 'Design thinking', sub: 'validate the problem, then the product',
    body: `
      <p class="lede">An <b>entrepreneurial design-thinking process</b> starts with customers, not with the product. The figure’s token goes round the loop once.</p>
      <ol>
        <li><b>Identify and validate the problem.</b> Observe, interview or survey potential customers. Validation here means gathering evidence that the problem, need or want exists, can be clearly defined, and is experienced by multiple potential customers. ${K}’s founder interviewed ${M.INTERVIEW.n} students who carry a bottle in a backpack; ${M.INTERVIEW.yes} (${pc(M.share(M.INTERVIEW))}) had one leak in the past month, more than the ${pc(M.INTERVIEW.bar)} her hypothesis called for.</li>
        <li><b>Develop a solution.</b> Brainstorm, sketch and prototype a product idea.</li>
        <li><b>Validate the idea</b> by gathering early feedback on a <b>minimum viable product</b> (MVP): the simplest version of the idea, with only its core features. It may be a sketch, a description or a model. Kestrel showed ${M.MVP.what} to ${M.MVP.n} students; ${M.MVP.yes} (${pc(M.share(M.MVP))}) said they would buy it at ${$(M.VAL.price)}, above the ${pc(M.MVP.bar)} it had hoped for.</li>
      </ol>
      <p>Each step is a <b>hypothesis test</b>: a claim, the evidence gathered, and a decision. Had fewer than ${pc(M.INTERVIEW.bar)} reported leaks, the problem would not have been validated, and the founder would have gone back to the start of the loop. The Business Canvas Project asks for the same evidence, and the exam asks you to explain it.</p>`,
    cam: { target: [ST.design, 0.8, 0.6], az: 0, el: 44, dist: 44 }, lit: 'loop', look: {}, scene: 'design',
    fig: 'The design-thinking loop',
  },
  {
    kicker: '1.5', title: 'Values, competencies, vision and mission', sub: 'what guides a business’s choices',
    body: `
      <p class="lede"><b>Core values</b> are the defining beliefs and principles that guide a person’s or a business’s actions: for example ${M.VALUES.join(', ')}. Businesses communicate them to align employees to a shared purpose and to steer decision makers toward courses of action consistent with those beliefs.</p>
      <p><b>Core competencies</b> are the capabilities, skills and expertise that let a person or business outperform rivals and achieve competitive advantage: for example ${M.COMPETENCIES.join(', ')}. Businesses consider them when deciding which opportunities to pursue and how to allocate resources to meet customers’ needs. In the figure ${K}, strong in ${M.COMPETENCIES[M.OWN[0]]} and ${M.COMPETENCIES[M.OWN[1]]}, opens the doors that draw on them and passes on ${M.OPPS[1].k}.</p>
      <p>People do the same: your own values and competencies shape which education, careers and jobs you pursue.</p>
      <p>A <b>vision statement</b> is a concise description of a business’s core values and aspirations. A <b>mission statement</b> describes what the business does and how it will reach its long-term goals. Kestrel’s (hypothetical):</p>
      <ul><li>Vision: “${M.VISION}”</li><li>Mission: “${M.MISSION}”</li></ul>
      <p>Both statements tell employees and managers the long-term goals and values that should guide their decisions, giving them a shared sense of purpose. They also tell potential customers and investors what the business stands for.</p>`,
    cam: { target: [ST.values - 1.0, 1.0, 3.2], az: 0, el: 42, dist: 56 }, lit: 'opps', look: {}, scene: 'values',
    fig: 'Values, competencies, opportunities',
  },
  {
    kicker: '1.5', title: 'Goals: profit and purpose', sub: 'businesses, social enterprises, nonprofits',
    body: `
      <p class="lede">Businesses seek to achieve and increase profits, fulfill their stated missions and goals, and stay competitive and viable in the long term. Profit is revenue minus costs, so a business improves it by raising revenue, cutting costs, or both.</p>
      <p>The figure compares three organizations over one year (hypothetical figures):</p>
      ${orgTable}
      <ul>
        <li><b>A business</b> keeps its profit for its owners. When ${K} cuts its costs by ${$(M.LIFT)}, its profit rises from ${$(M.PROFIT[0])} to ${$(M.PROFIT[0] + M.LIFT)}; raising revenue by the same amount would do the same.</li>
        <li><b>A social enterprise</b> generates profit while also pursuing a social objective. Its impact on a social challenge can come through its products, its operations or its financial model: here, ${M.ORGS[1].who}.</li>
        <li><b>A nonprofit organization</b> serves the public good rather than earning profit for owners. By law, any surplus (revenue in excess of costs) must be reinvested in the organization. Nonprofits often rely on grants and donations: ${M.NP_SOURCES.map(([k, v]) => `${$(v)} in ${k}`).join(', ')} make up this food bank’s ${$(M.ORGS[2].rev)}.</li>
      </ul>`,
    cam: { target: [ST.goals + 0.2, 4.2, 0], az: 0, el: 4, dist: 46 }, lit: 'profit', look: {}, scene: 'goals',
    fig: 'Three kinds of goal',
  },
  {
    kicker: '1.6', title: 'Business ethics', sub: 'encouraging ethical behavior; facing dilemmas',
    body: `
      <p class="lede">Unethical behavior, such as falsifying or concealing information, misusing company property, or harming employees or customers, can happen at every level of a business. <b>Incentive structures</b> can tempt people to gain benefits for themselves unethically: a bonus paid only for sales can reward hiding a product’s faults.</p>
      <p>Businesses encourage ethical behavior with <b>codes of conduct</b>, training in ethical guidelines, internal consequences for ethical violations, and leaders who model ethical behavior. Ethical practices also attract customers and employees and build brand loyalty, and how a business responds to unethical behavior or a dilemma affects its relationships with customers and employees, its public image and its profits.</p>
      <p>An <b>ethical dilemma</b> arises when a core value such as transparency, fairness or empathy conflicts with another value or with business goals. ${K} (hypothetically) finds that 1 in ${1 / M.LIDS.bad} of a batch of ${M.LIDS.n.toLocaleString('en-US')} lids is faulty: about ${M.BAD} bottles would leak. Replacing every lid would cost ${$(M.RECALL)}.</p>
      <p>Leaders weigh each response’s impact on <b>internal stakeholders</b> (people directly involved in the business’s operations, decisions and outcomes: owners, managers, employees) and <b>external stakeholders</b> (people outside it with a vested interest in its decisions: customers, government agencies, community members), and on its reputation and culture. One approach is to weigh the benefits and costs for each group and choose the response with the greatest total benefit or least total harm:</p>
      ${ethicsTable}
      <p>Another is to choose the response most consistent with the business’s vision and goals. Here both point to the recall.</p>`,
    cam: { target: [ST.ethics - 2.4, 2.0, 0], az: 0, el: 12, dist: 66 }, lit: 'weigh', look: {}, scene: 'ethics',
    fig: 'Weighing a dilemma',
  },
  {
    kicker: '1.7', title: 'Forms of business organization', sub: 'control, liability and funding',
    body: `
      <p class="lede">The major types of business organization are the <b>sole proprietorship</b>, the <b>partnership</b>, the <b>limited liability company</b> (LLC) and the <b>corporation</b>.</p>
      ${formTable}
      <ul>
        <li>Organized as a sole proprietorship, a partnership or an LLC, owners keep control over decisions and profits. But these businesses have less access to funding, which can limit how far they grow.</li>
        <li>Sole proprietors and partners are <b>personally liable</b> for all the business’s debts and obligations: a creditor can claim their own savings and property. Organizing as an LLC avoids that personal liability. In the figure a debt (red) reaches the owners unless a shield of limited liability (blue) stops it.</li>
        <li>When a business becomes a corporation, its owners give up control over decisions to <b>shareholders</b> and an elected <b>board of directors</b>. Corporations usually have the greatest access to funding and the most room to grow, and the company itself, not its individual owners, controls the profits and is liable for the debts.</li>
      </ul>
      <p>The owner of a sole proprietorship, partnership or LLC earns income from the business’s profit, and so takes on its risk.</p>`,
    cam: { target: [ST.forms + 0.6, 1.0, 1.0], az: 0, el: 30, dist: 90 }, lit: 'shield', look: {}, scene: 'forms',
    fig: 'Who is liable',
  },
  {
    kicker: '1.7', title: 'Roles and departments', sub: 'from every hat to an organization chart',
    body: `
      <p class="lede">A <b>sole proprietor</b> has primary responsibility for every part of the business and may play many roles: ${M.HATS.join(', ')}. <b>Partners</b> share that responsibility and also play many roles, usually divided by each partner’s strengths and interests.</p>
      <p>As a business grows, it needs more employees with specific skills, and many organize roles into <b>specialized departments</b> (or teams). <b>Executive leaders</b> such as a CEO are responsible for the overall vision, operations, strategy and performance; <b>managers</b> lead the departments and report to them; and in a corporation the executives report to the board of directors and the shareholders. Departments develop expertise in their functional areas, which helps the business meet customers’ needs efficiently and effectively:</p>
      <ul>${M.DEPTS.map(d => `<li><b>${cap(d.k)}</b>: ${d.does}.</li>`).join('')}</ul>
      <p>More precisely, sales and marketing attract and keep customers; research and development innovates to better meet their needs; operations runs the technical process of making the goods or developing the services and getting them to customers; accounting monitors financial health; finance recommends strategies to improve performance; and human resources makes sure the workforce has the knowledge, skills and abilities to make the product, market it, sell it and manage the money.</p>
      <p>A business may <b>outsource</b> a function to another business when that is likely to raise efficiency or cut costs, for example when it lacks employees with the right skills or its own labor costs are high. ${K} outsources ${M.OUTSOURCE}.</p>`,
    cam: { target: [ST.org - 0.8, 3.0, 0], az: 0, el: 8, dist: 70 }, lit: 'depts', look: {}, scene: 'org',
    fig: 'An organization grows',
  },
  {
    kicker: '1.8', title: 'Production processes', sub: 'artisan or mass production',
    body: `
      <p class="lede">Businesses set up processes for producing and distributing their goods and services. Businesses that make goods choose between two broad kinds.</p>
      <ul>
        <li><b>Artisan processes</b> need skilled labor and attention to detail.</li>
        <li><b>Mass-production processes</b> typically use technology, assembly lines and machinery to make a larger quantity of goods.</li>
      </ul>
      <p>The figure sets the two side by side for ${K} (hypothetical figures, over ${M.DAYS} working days a month):</p>
      ${makeTable}
      <p>Choosing a process, a business weighs its customers’ priorities (quality, price, customization), its own core competencies, and the competitive landscape. Customers who want an engraved, one-of-a-kind gift may pay ${$(M.MAKE[0].cost)} or more for the artisan bottle; students comparing prices online want the ${$(M.VAL.price)} bottle that mass production makes possible, at ${$(M.MAKE[1].cost)} each.</p>`,
    cam: { target: [ST.make + 0.5, 1.2, 0], az: 0, el: 22, dist: 70 }, lit: 'line', look: {}, scene: 'make',
    fig: 'Artisan and mass production',
  },
  {
    kicker: '1.8', title: 'Supply chains', sub: 'from raw materials to the customer',
    body: `
      <p class="lede">A <b>supply chain</b> connects everyone involved in producing and distributing a product, from acquiring raw materials to delivering it to the final customer. It may be local, regional or global.</p>
      <p>For a <b>good</b>, raw materials and component parts (such as computer chips, or Kestrel’s steel and lids) are acquired and transported to manufacturing facilities, where workers and equipment make them into finished goods. These may go to a warehouse, then a distribution center or retail store, then customers. The figure’s order takes ${M.TRANSIT} days (hypothetical). For a <b>service</b>, the business acquires the employees, resources and delivery systems needed to provide it in person or virtually.</p>
      <p>Choosing suppliers, businesses weigh cost, quality, efficiency, convenience and risk. Natural disasters, political instability, resource shortages, production errors and a supplier’s reputation can delay delivery or raise costs, threatening competitive advantage and profits: in the figure, ${M.DELAY.what}, adding ${M.DELAY.days} days.</p>
      ${supplierTable}
      <p>A firm’s competitive advantage strategy shapes its chain:</p>
      <ul>
        <li><b>Low prices</b>: mass production and a chain built to cut costs, with cheaper resources and more efficient processes. Some businesses <b>scale</b>, building new, higher-capacity or more efficient chains so that revenue rises more than cost. Kestrel’s new line takes revenue from ${$(SB.rev)} to ${$(SA.rev)} (up ${$(SA.rev - SB.rev)}) while costs rise ${$(SA.cost - SB.cost)}.</li>
        <li><b>High quality</b>, by artisan or mass production: high-quality resources and production methods, such as Supplier B’s lower defect rate.</li>
        <li><b>Barriers to entry</b>: exclusive or restrictive agreements, such as a supplier that may not sell the part to rivals, or a retailer that may not stock rival products.</li>
      </ul>`,
    cam: { target: [ST.chain, 1.4, 1.0], az: 0, el: 24, dist: 84 }, lit: 'parcel', look: {}, scene: 'chain',
    fig: 'The supply chain for a good',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const C = s => M.clk(s);
export const PLATES = {
  canvas: { text: 'The Business Canvas Project’s six components. Units 1–4 of the course fill them in, unit by unit.', facts: () => M.CANVAS.map((k, i) => [`${i + 1}`, k]) },
  cards: { text: 'Unit 1’s deliverables, each placed on its component.', facts: s => { const d = M.DELIV[M.delivNow(s.reduced ? M.CANVAS_STILL : s.c).k]; return [['now', d.k], ['component', M.CANVAS[d.on]], ['topic', d.topic]]; } },
  groups: { text: 'Potential customers the business does not choose to serve, each with its own problem.', facts: () => M.GROUPS.slice(1).map(g => [g.k, g.need]) },
  target: { text: 'The customers the business chooses: their problem is the one its product solves.', facts: () => [['who', M.GROUPS[0].k], ['problem', M.GROUPS[0].need]] },
  bottle: { text: `${M.CO}’s product: a leak-proof, insulated bottle (hypothetical).`, facts: () => [['price', $(M.VAL.price)], ['cost to produce', $(M.VAL.cost)]] },
  buyer: { text: 'The customer buys; the consumer uses. Here they are different people.', facts: () => [['customer', M.BUYER.customer], ['consumer', M.BUYER.consumer]] },
  cost: { text: 'What it costs the business to produce one bottle.', facts: () => [['cost', $(M.VAL.cost)]] },
  capture: { text: 'Value captured: the price above the cost to produce.', facts: () => [['price', $(M.VAL.price)], ['cost', $(M.VAL.cost)], ['captured', $(M.CAPTURE)]] },
  keep: { text: 'The value the customer gets above what they pay.', facts: () => [['worth', $(M.VAL.worth)], ['price', $(M.VAL.price)], ['kept', $(M.KEEP)]] },
  scale: { text: 'Dollars per bottle, ticked at cost, price and worth.', facts: () => [['cost', $(M.VAL.cost)], ['price', $(M.VAL.price)], ['worth', $(M.VAL.worth)]] },
  ladder: { text: 'Prices for a pint of strawberries, a dollar a step (hypothetical).', facts: () => [] },
  sellers: { text: 'Sellers seek higher prices, to gain profit.', facts: s => M.ASKS.map((a, i) => [`seller ${i + 1}`, $(+M.quote(a, C(s)).toFixed(2))]) },
  buyers: { text: 'Buyers seek lower prices, to save.', facts: s => M.OFFERS.map((a, i) => [`buyer ${i + 1}`, $(+M.quote(a, C(s)).toFixed(2))]) },
  price: { text: 'The prevailing market price, where buyers’ and sellers’ pressures meet.', facts: () => [['price', $(M.PRICE)]] },
  markets: { text: 'Four markets, from most to least competitive.', facts: () => M.MARKETS.map(m => [m.k, m.eg]) },
  walls: { text: 'Barriers to entry: obstacles that make it hard for new firms to compete.', facts: () => M.BARRIERS.map((b, i) => [`${i + 1}`, b]) },
  entrant: { text: 'A new firm trying to enter.', facts: s => { const m = M.MARKETS[M.mktNow(C(s)).k]; return [['market', m.k], ['the entrant', m.entry], ['how firms win', m.how]]; } },
  firm: { text: `${M.CO}, inside its business environment (hypothetical).`, facts: () => [] },
  factors: { text: 'The six PESTEL factors, each a force from outside the business.', facts: s => { const p = M.PESTEL[M.pestelNow(C(s)).k]; return [['factor', p.f], ['example', p.ex], ['effect', p.s > 0 ? 'an opportunity' : 'a threat']]; } },
  push: { text: 'The factor’s push: blue an opportunity, red a threat.', facts: s => { const p = M.PESTEL[M.pestelNow(C(s)).k]; return [['factor', p.f], ['effect', p.s > 0 ? 'opportunity' : 'threat']]; } },
  scorecard: { text: 'A farm-to-table restaurant’s PESTEL ratings for two towns, −2 to +2 (hypothetical).', facts: s => { const r = M.SCORES[M.scoreNow(C(s)).k]; return [['factor', r.f], [M.TOWNS[0], `${sgn(r.a)}: ${r.why[0]}`], [M.TOWNS[1], `${sgn(r.b)}: ${r.why[1]}`]]; } },
  totals: { text: 'The sum of the six ratings for each town.', facts: () => M.TOWNS.map((t, i) => [t, sgn(M.TOTAL[i])]) },
  costs: { text: 'What the launch needs before the first sale: financial, physical and human resources.', facts: () => [...M.LAUNCH.map(r => [r.k, `${r.what}, ${$(r.v)}`]), ['total', $(M.FIXED)]] },
  margin: { text: `Each bottle sold leaves ${$(M.MARGIN)} toward the launch costs.`, facts: s => { const c = M.CASES[M.caseNow(C(s)).k]; return [['case', c.k], ['bottles', `${c.units}`], ['brings in', $(c.units * M.MARGIN)]]; } },
  gap: { text: 'The difference: profit if sales cover the costs, a shortfall if they do not.', facts: () => M.CASES.map(c => [c.k, $(M.result(c.units))]) },
  loop: { text: 'The design-thinking process: validate the problem, develop a solution, validate it with an MVP, and go round again if the evidence says so.', facts: () => M.STAGES.map((k, i) => [`${i + 1}`, k]) },
  token: { text: 'The idea, moving through the process.', facts: s => [['stage', M.STAGES[Math.min(Math.floor(M.stageAt(C(s))), M.STAGES.length - 1)]]] },
  evidence: { text: 'Each test’s result against the share its hypothesis called for (hypothetical).', facts: () => [['problem', `${M.INTERVIEW.yes} of ${M.INTERVIEW.n} (${pc(M.share(M.INTERVIEW))}); bar ${pc(M.INTERVIEW.bar)}`], ['MVP', `${M.MVP.yes} of ${M.MVP.n} (${pc(M.share(M.MVP))}); bar ${pc(M.MVP.bar)}`]] },
  values: { text: 'Core values: the beliefs and principles that guide actions.', facts: () => M.VALUES.map((v, i) => [`${i + 1}`, v]) },
  competencies: { text: 'Core competencies: capabilities that let a business outperform rivals. Blue: Kestrel’s own.', facts: () => M.OWN.map(i => ['Kestrel', M.COMPETENCIES[i]]) },
  opps: { text: 'Opportunities the business weighs.', facts: s => { const o = M.OPPS[M.oppNow(C(s)).k]; return [['opportunity', o.k], ['draws on', o.uses >= 0 ? M.COMPETENCIES[o.uses] : 'none of its competencies']]; } },
  pointer: { text: 'The choice: pursue an opportunity that uses what the business does best.', facts: () => [] },
  revenue: { text: 'Revenue over the year (hypothetical).', facts: () => M.ORGS.map(o => [o.k, $(o.rev)]) },
  spend: { text: 'Costs over the year (hypothetical).', facts: () => M.ORGS.map(o => [o.k, $(o.cost)]) },
  profit: { text: 'Revenue in excess of costs: profit for owners, or a nonprofit’s surplus, reinvested by law.', facts: () => M.ORGS.map((o, i) => [o.k, `${$(M.PROFIT[i])}, to ${o.to}`]) },
  firm2: { text: `${M.CO}, facing a faulty batch (hypothetical).`, facts: () => [['lids', M.LIDS.n.toLocaleString('en-US')], ['faulty', `about ${M.BAD}`], ['recall cost', $(M.RECALL)]] },
  internal: { text: 'Internal stakeholders: directly involved in the business’s operations, decisions and outcomes.', facts: () => M.STAKE.filter(k => k.in).map(k => ['', k.k]) },
  external: { text: 'External stakeholders: outside the business, with a vested interest in its decisions.', facts: () => M.STAKE.filter(k => !k.in).map(k => ['', k.k]) },
  weigh: { text: 'Each response’s benefit or harm to each stakeholder group: a judgment, −3 to +3.', facts: s => { const o = M.OPTIONS[M.optNow(C(s)).k]; return M.STAKE.map((k, i) => [k.k, sgn(o.v[i])]); } },
  net: { text: 'The total across stakeholders: the greatest total benefit, or least total harm, wins on this approach.', facts: () => M.OPTIONS.map((o, i) => [o.k, sgn(M.NET[i])]) },
  forms: { text: 'The four major types of business organization.', facts: () => M.FORMS.map(f => [f.k, `control: ${f.control}`]) },
  owners: { text: 'The owners: one sole proprietor, partners, LLC members, or many shareholders.', facts: s => { const f = M.FORMS[M.formNow(C(s)).k]; return [['form', f.k], ['decides', f.control]]; } },
  shield: { text: 'Limited liability: the business, not its owners, answers for its debts (LLCs and corporations).', facts: () => M.FORMS.map(f => [f.k, f.shield ? 'limited liability' : 'personally liable']) },
  funding: { text: 'Access to funding: corporations have the most (illustrative heights).', facts: () => [] },
  debt: { text: 'A debt the business owes, and how far a creditor’s claim reaches.', facts: s => { const f = M.FORMS[M.formNow(C(s)).k]; return [['form', f.k], ['reaches the owners', f.shield ? 'no' : 'yes']]; } },
  founder: { text: 'A sole proprietor wears every hat.', facts: () => M.HATS.map((h, i) => [`${i + 1}`, h]) },
  exec: { text: 'Executive leadership: the CEO, answering to the board of directors and the shareholders.', facts: () => [] },
  depts: { text: 'Specialized departments, each led by a manager reporting to the executives.', facts: s => { const d = M.DEPTS[M.deptNow(C(s)).k]; return [['department', d.k], ['does', d.does]]; } },
  outsource: { text: 'A function handed to another business, for efficiency or lower cost.', facts: () => [['outsourced', M.OUTSOURCE]] },
  artisan: { text: 'An artisan process: skilled labor and attention to detail (hypothetical figures).', facts: () => [['a day', `${M.MAKE[0].per}`], ['cost a bottle', $(M.MAKE[0].cost)]] },
  line: { text: 'Mass production: technology, an assembly line and machinery (hypothetical figures).', facts: () => [['a day', M.MAKE[1].per.toLocaleString('en-US')], ['cost a bottle', $(M.MAKE[1].cost)]] },
  stations: { text: 'The supply chain for a good, from raw materials to the customer (hypothetical days).', facts: () => M.LEG_DAYS.map((d, i) => [`${M.CHAIN[i]} → ${M.CHAIN[i + 1]}`, `${d} days`]) },
  parcel: { text: 'An order travelling the chain.', facts: s => { const p = M.parcelAt(C(s)); return [['at', M.CHAIN[Math.min(Math.round(p.s), M.CHAIN.length - 1)]], ['trip', p.k ? `disrupted: ${M.TRANSIT + M.DELAY.days} days` : `${M.TRANSIT} days`]]; } },
  disrupt: { text: 'A supply-chain risk: delay and cost.', facts: () => [['event', M.DELAY.what], ['delay', `${M.DELAY.days} days`]] },
};
