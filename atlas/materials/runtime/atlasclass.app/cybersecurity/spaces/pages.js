// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every organization, person, log and dollar figure is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const usd = v => `$${v.toLocaleString('en-US')}`;
const R = M.RESP;
const cap = s => s[0].toUpperCase() + s.slice(1);
const pre = lines => `<pre class="code">${lines.join('\n')}</pre>`;
const logLines = M.DOORLOG.map(([t, b, s], i) => (M.FLAGGED.includes(i) ? `<span class="r">${t}  door SRV-1  badge ${b}  open ${s.toFixed(1)} s</span>` : `${t}  door SRV-1  badge ${b}  open ${s.toFixed(1)} s`));
const flagged = M.FLAGGED.map(i => M.DOORLOG[i]);
const [rHigh, rMod, rLow] = M.PRISK;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Securing spaces', sub: 'risk, controls and physical security',
    body: `
      <p class="lede">An adversary who can reach a device can bypass many of the technical controls that protect it. Securing the physical space is a first layer of defense.</p>
      <p>The figure is an office (hypothetical). An employee badges through the door from the lobby; an adversary walks in close behind before it shuts. Nobody is watching the hallway, and the server room door has no lock. In ${M.ADV[M.ADV.length - 2][0]} seconds the adversary is standing at the servers, without guessing a password or getting past a firewall.</p>
      <p>To see the weaknesses in a space, think like an adversary: what is valuable here, who would want it, and which weakness would let them reach it?</p>
      <p>This chapter is Unit 2 of AP Cybersecurity, Securing Spaces. It first sets out the ideas the whole course uses (2.1): who attacks and how, how to assess and manage risk, and how to choose security controls. Then it applies them to a building: physical attacks and vulnerabilities (2.2), protecting a space (2.3) and detecting a physical breach (2.4). The exam is weighted by skill, not by unit: analyzing risk, mitigating risk and detecting attacks are each 25–40% of the multiple-choice section.</p>`,
    cam: { target: [ST.plan, 0, 0.4], az: -4, el: 58, dist: 54 }, lit: 'people', look: {}, scene: 'plan',
    fig: 'Into an office by tailgating',
  },
  {
    kicker: '2.1', title: 'Social engineering', sub: 'pressure, applied on purpose',
    body: `
      <p class="lede">Social engineers use psychological tactics to manipulate targets into taking a desired action: revealing a password, holding a door, plugging in a drive.</p>
      <p>The message in the figure (hypothetical) uses seven tactics, lit one at a time:</p>
      <ul>
        <li><b>Pretexting</b>: a believable reason to contact the target (a mailbox move).</li>
        <li><b>Authority</b>: impersonating someone with power over the target, or relaying that person’s instructions (the chief information officer).</li>
        <li><b>Intimidation</b>: stating negative consequences if demands aren’t met (locked and reported).</li>
        <li><b>Consensus</b>: social pressure, making the target believe everyone else is doing it.</li>
        <li><b>Scarcity</b>: a sense of limited availability (only 10 slots).</li>
        <li><b>Familiarity</b>: pretending to be, or to know, someone close to the target, to borrow trust.</li>
        <li><b>Urgency</b>: a deadline that requires quick action to avert negative consequences (3 p.m. today).</li>
      </ul>
      <p>The tactics work together. Urgency and intimidation leave no time to check; authority and familiarity make checking feel rude.</p>`,
    cam: { target: [ST.pressure + 1.2, 1.6, 0], az: -2, el: 8, dist: 34 }, lit: 'cue', look: {}, scene: 'pressure',
    fig: 'Seven tactics in one message',
  },
  {
    kicker: '2.1', title: 'Adversaries', sub: 'who attacks, and why',
    body: `
      <p class="lede">Knowing who is likely to attack, and why, tells a defender what they will go after and how hard they will try.</p>
      <p><b>Script kiddies</b> are low-skilled adversaries who use tools developed by others without understanding how the tools work. They are often motivated by greed or a desire for recognition.</p>
      <p><b>Hacktivists</b> are motivated by social, political or personal causes. They compromise computers and networks to support their cause or stop a perceived harm, believing their goals justify their illegal methods.</p>
      <p><b>Insiders</b> are unique threats because they already have legitimate credentials and access to systems and data: in the figure the insider stands inside the wall. They can be recruited by malicious third parties and can be motivated by greed or revenge.</p>
      <p><b>Cyberterrorists</b> are motivated by politics or beliefs and seek to disrupt entire communities, regions or nations, for example by attacking a power grid, a water treatment plant or other civil infrastructure. They act independently or for governments or criminal organizations.</p>
      <p><b>Transnational criminal organizations</b> seek financial gain, mainly by deploying ransomware and by stealing corporate intellectual property (IP) to sell in illegal markets.</p>`,
    cam: { target: [ST.foes + 0.4, 0.6, 0.6], az: -4, el: 30, dist: 44 }, lit: 'foes', look: {}, scene: 'foes',
    fig: 'Five kinds of adversary',
  },
  {
    kicker: '2.1', title: 'The phases of an attack', sub: 'from looking to leaving no trace',
    body: `
      <p class="lede">Cyberattacks aim to disrupt, harm, steal or destroy devices, networks or data. Adversaries work in phases, though not every attack uses all of them.</p>
      ${tbl(['phase', 'what the adversary does'], M.PHASES.map(([p, d]) => [cap(p), d]))}
      <p>In <b>reconnaissance</b> the adversary gathers as much information as possible about the target, often open source intelligence (OSINT): staff pages, social media posts, job ads. For <b>initial access</b> they establish a foothold on one computer, often through social engineering or compromised or weak credentials.</p>
      <p>To keep that access without having to regain it, they establish <b>persistence</b>, often with malware such as a remote access trojan (RAT) or rootkit that uses a command and control (C2) protocol to receive commands and send back output.</p>
      <p>In <b>lateral movement</b> they escalate privileges by reaching computers and accounts with elevated permissions. <b>Taking action</b>, they collect the targeted data and exfiltrate it, disrupt services or destroy data. Finally, many try to <b>evade detection</b> by removing or editing log files and erasing files they planted.</p>`,
    cam: { target: [ST.phases + 0.2, 0, -0.4], az: -4, el: 40, dist: 46 }, lit: 'intrusion', look: {}, scene: 'phases',
    fig: 'An attack, phase by phase',
  },
  {
    kicker: '2.1', title: 'Assets, threats and vulnerabilities', sub: 'what makes a risk',
    body: `
      <p class="lede"><b>Risk</b> occurs when a threat can exploit a vulnerability to compromise an asset.</p>
      <p>An <b>asset</b> is anything valuable: ${M.ASSETS.slice(0, -1).join(', ')} and ${M.ASSETS[M.ASSETS.length - 1]}. Here it is a server holding customer data.</p>
      <p>A <b>threat</b> is what could cause the harm: a human adversary, or a natural disaster. A <b>vulnerability</b> is a weakness or flaw that could allow an asset to be compromised: here, a door with no lock.</p>
      <p>In the first half of the figure all three line up: the threat walks through the unlocked door and reaches the server. In the second half a lock removes the vulnerability, and the same threat stops at the door. The asset is as valuable as before, and the adversary is as determined, but this way in is closed.</p>
      <p>So risk assessment starts by listing assets, the threats to each, and the specific vulnerabilities a threat could use against them.</p>`,
    cam: { target: [ST.triple + 0.2, 0.4, 0.2], az: -6, el: 42, dist: 28 }, lit: 'vuln', look: {}, scene: 'triple',
    fig: 'A threat, a vulnerability, an asset',
  },
  {
    kicker: '2.1', title: 'Likelihood and severity', sub: 'the two factors of risk assessment',
    body: `
      <p class="lede">Risk assessment considers two factors: the <b>likelihood</b> of an attack against a specific vulnerability, and the <b>severity</b> of the projected damage if it happens.</p>
      <p>Likelihood depends on the <b>value of the target</b> (adversaries go after what they perceive as valuable), the <b>skill required</b> (well-documented exploits need less skill, so more adversaries can carry them out) and the <b>motivation and capabilities of likely adversaries</b> (skilled, motivated ones can perform more complex exploits).</p>
      <p>Severity is often measured by <b>financial cost</b>, which can include reputational and operational impacts.</p>
      <p>A <b>qualitative</b> assessment rates each risk in words. The figure places ${M.RISKS.length} risks to a veterinary clinic (hypothetical) on a grid of likelihood against severity; each cell’s rating combines the two, from ${M.RATINGS[0]} to ${M.RATINGS[M.RATINGS.length - 1]}:</p>
      ${tbl(['risk', 'likelihood', 'severity', 'rating'], M.RISKS.map(r => [`${r.n}. ${r.name}`, M.LIKE[r.l], M.SEV[r.s], r.rate]))}
      <p>Motive raises likelihood even without profit: a hacktivist who opposes the clinic’s policy gains nothing from defacing its website, yet it is a high-value target to them.</p>`,
    cam: { target: [ST.matrix + 0.6, 2.2, 0], az: -2, el: 10, dist: 34 }, lit: 'risks', look: { quant: 0 }, scene: 'matrix',
    fig: 'A qualitative risk matrix',
  },
  {
    kicker: '2.1', title: 'Rating and documenting risk', sub: 'qualitative or quantitative',
    body: `
      <p class="lede">The result of a risk assessment can be <b>qualitative</b> (low, medium, high, severe; or “likely, high impact”) or <b>quantitative</b>: a number on a scale such as 1–10, or a quantifiable impact such as a dollar loss a year.</p>
      <p>The figure gives the same ${M.RISKS.length} risks a quantitative rating, an estimated loss a year (hypothetical), as the height of each column. Numbers make risks easy to compare and rank:</p>
      ${tbl(['risk', 'qualitative', 'quantitative'], M.RISKS_BY_LOSS.map(r => [`${r.n}. ${r.name}`, r.rate, `${usd(r.loss)} a year`]))}
      <p>Risk assessment documentation should include:</p>
      <ul>
        <li>the vulnerable assets and their value;</li>
        <li>descriptions of likely threats to the assets;</li>
        <li>details of specific vulnerabilities for specific assets, and how they would be exploited;</li>
        <li>an explanation of the severity of damage (financial, operational, reputational) if an asset were compromised, and the likelihood of that compromise;</li>
        <li>a final rating, quantitative or qualitative, for each risk.</li>
      </ul>`,
    cam: { target: [ST.matrix + 0.6, 2.4, 0], az: -14, el: 22, dist: 36 }, lit: 'losses', look: { quant: 1 }, scene: 'matrix',
    fig: 'The same risks, in dollars',
  },
  {
    kicker: '2.1', title: 'Managing risk', sub: 'avoid, transfer, mitigate, accept',
    body: `
      <p class="lede">Once a risk has been identified and assessed, an organization has four options: <b>avoid</b>, <b>transfer</b>, <b>mitigate</b> or <b>accept</b> it.</p>
      <p>The figure follows one risk (hypothetical): staff laptops holding customer records, an estimated ${usd(R.start)} a year of loss from theft.</p>
      <p><b>Avoidance</b> stops the activity that generates the risk. The staff need their laptops to work, and if an activity is a critical part of the organization’s mission, avoidance is not possible.</p>
      <p><b>Transference</b> places the burden on another entity, such as an insurance company, a government or consumers. An insurance policy takes ${usd(R.transfer)} of it.</p>
      <p><b>Mitigation</b> implements security controls to reduce the likelihood or impact of the risk. Encryption and cable locks remove ${usd(R.mitigate)}.</p>
      <p>What remains, ${usd(R.start)} − ${usd(R.transfer)} − ${usd(R.mitigate)} = ${usd(R.residual)}, is the <b>residual risk</b>: the level of risk the organization is willing to <b>accept</b>. Acceptance acknowledges that absolute security is unattainable.</p>
      <p>To conserve money and staff time, organizations favor controls that are cost effective and easy to install and maintain. A <b>cost-effective</b> control costs less to install and maintain than the expected loss from an attack: the controls here cost ${usd(R.control)} a year and remove ${usd(R.mitigate)} of expected loss.</p>`,
    cam: { target: [ST.respond + 0.2, 1.4, 0], az: -4, el: 16, dist: 44 }, lit: 'riskcol', look: {}, scene: 'respond',
    fig: 'One risk, four responses',
  },
  {
    kicker: '2.1', title: 'The CIA triad', sub: 'what a control protects',
    body: `
      <p class="lede">Every security control addresses at least one of three principles: <b>confidentiality</b>, <b>integrity</b> and <b>availability</b>.</p>
      ${tbl(['principle', 'ensures that', 'without it'], M.CIA.map(([p, a, b]) => [cap(p), a, b]))}
      <p>The figure takes a customer record and breaks each principle in turn. Confidentiality fails when a copy leaves for someone not authorized to see it. Integrity fails when a value is changed: the balance reads ${M.CIA_VAL[1]} where it was ${M.CIA_VAL[0]}, and the record can no longer be trusted. Availability fails when the record is there but authorized users can’t reach it.</p>
      <p>Naming the principle at stake helps choose the control: encryption protects confidentiality, a hash check detects a loss of integrity, and a backup power supply protects availability.</p>`,
    cam: { target: [ST.cia, 0.8, 0.2], az: -4, el: 30, dist: 30 }, lit: 'cia', look: {}, scene: 'cia',
    fig: 'Confidentiality, integrity, availability',
  },
  {
    kicker: '2.1', title: 'Types and functions of controls', sub: 'what a control is, and what it does',
    body: `
      <p class="lede">Security controls can be classified by <b>type</b>, what they are, and by <b>function</b>, what they do.</p>
      <p>By type: <b>physical</b> controls provide security in the physical space (locks, fences, cameras, bollards, security guards); <b>technical</b> controls provide security in the digital space (firewalls, anti-malware software, encryption); <b>managerial</b> controls are the rules, guidelines, policies and procedures that specify what security should be in place (password policies, regular access reviews, incident response plans, IRPs).</p>
      <p>By function: <b>preventative</b> controls address potential vulnerabilities to stop an adversary from attacking (locks, encryption); <b>detective</b> controls help identify attacks when they occur (intrusion detection systems, IDSs; cameras; security information and event management, SIEM, systems); <b>corrective</b> controls fix problems and help restore systems to an operational state (vulnerability patching, repairing a broken card reader, intrusion prevention systems, IPSs).</p>
      <p>Every control has both a type and a function. A camera is physical and detective; encryption is technical and preventative. The figure places one example in each cell.</p>`,
    cam: { target: [ST.grid + 0.6, 1.8, 0], az: -2, el: 8, dist: 36 }, lit: 'ctl', look: {}, scene: 'grid',
    fig: 'Controls by type and function',
  },
  {
    kicker: '2.1', title: 'Defense in depth', sub: 'layers, so one failure is not the end',
    body: `
      <p class="lede">A <b>defense-in-depth</b> strategy, or layered defense, uses multiple types of security controls to protect sensitive data and systems.</p>
      <p>The layers can include ${M.LAYERS.slice(0, -1).join(', ')} and ${M.LAYERS[M.LAYERS.length - 1]}. In the figure the data sit at the center and each ring is a layer.</p>
      <p>The adversary gets through the first ${M.STOP}: the human layer fails when ${M.PASS[0]}; the physical layer is passed once they are ${M.PASS[1]}; the network layer is passed when the adversary ${M.PASS[2]}. The ${M.LAYERS[M.STOP]} layer (${M.STOPPED_BY}) stops them, and the application and data layers were never touched.</p>
      <p>Layering is necessary for two reasons. Different threats each need the control best suited to mitigate them: a guard does nothing against a phish, and a spam filter nothing against a tailgater. And when one control is bypassed, another may still prevent access or limit the damage: the strategy is <b>resilient</b>.</p>`,
    cam: { target: [ST.rings, 0, 0.6], az: -4, el: 46, dist: 36 }, lit: 'rings', look: {}, scene: 'rings',
    fig: 'Six layers around the data',
  },
  {
    kicker: '2.2', title: 'Piggybacking and tailgating', sub: 'through a door that someone else opened',
    body: `
      <p class="lede">Adversaries often use social engineering in a physical attack. Two attacks get them through a door an authorized person has opened.</p>
      <p><b>Tailgating</b> is gaining unauthorized access to a restricted area by following close behind an authorized individual <b>without that individual’s awareness or knowledge</b>. In the first half of the figure the employee badges in and never looks back.</p>
      <p><b>Piggybacking</b> uses social engineering to manipulate an authorized individual into <b>granting</b> access. In the second half the adversary carries a large box, and the employee holds the door for them.</p>
      <p>Common piggybacking tactics: carrying something large so an authorized person holds the door open, pretending to be an authorized person who has forgotten their access token, or pretending to be a maintenance worker who needs to get into an area for an inspection or repair.</p>
      <p>The difference is the authorized person’s knowledge: unaware is tailgating; persuaded is piggybacking.</p>`,
    cam: { target: [ST.door - 1.8, 0.6, 0], az: -8, el: 34, dist: 30 }, lit: 'pawns', look: {}, scene: 'door',
    fig: 'Tailgating, then piggybacking',
  },
  {
    kicker: '2.2', title: 'Shoulder surfing, dumpster diving, card cloning', sub: 'stealing what is left in view',
    body: `
      <p class="lede">Three more physical attacks collect what a target leaves exposed.</p>
      <p><b>Shoulder surfing</b>: an adversary watches as a user accesses sensitive information so they can use it later. Sometimes they use a camera to record the target for later analysis. In the figure the adversary reads the PIN typed at a desk.</p>
      <p><b>Dumpster diving</b>: an adversary goes through a target’s physical trash for information that could help reach their goal: a password on a sticky note, an org chart, a vendor’s invoice for a pretext.</p>
      <p><b>Card cloning</b>: an adversary makes a copy of an authorized user’s access card, so they can reach every resource that user is authorized to access. The copy carries the same card number, ${M.BADGE_ID}, so the door cannot tell the copy from the original.</p>`,
    cam: { target: [ST.snoop, 0.6, 0.6], az: -4, el: 26, dist: 38 }, lit: 'surf', look: {}, scene: 'snoop',
    fig: 'Three ways to steal what is in view',
  },
  {
    kicker: '2.2', title: 'Physical vulnerabilities', sub: 'loss, damage, disruption, destruction',
    body: `
      <p class="lede"><b>Threats</b> include human adversaries seeking to cause harm or disruption, and natural disasters. <b>Vulnerabilities</b> are weaknesses or flaws that could allow an asset to be compromised.</p>
      <p>Common compromises: unauthorized access to sensitive data or restricted physical spaces; disruption of services; theft or destruction of digital or physical resources; and unauthorized modification of data.</p>
      <p><b>Ports.</b> With physical access to a device and its ports, an adversary can plug in a keylogger or an external drive containing malware, which could collect data from a user or even give them control of the device. They can also physically destroy the device, making it, its data and its services unavailable.</p>
      <p><b>Power.</b> When adversaries disrupt power to a device, the device and its services become unavailable. They may damage fuses or breakers in an electrical box, unplug or cut wiring, or damage substations and transformers.</p>
      <p><b>Disasters.</b> Natural disasters can damage or destroy computers and data and disrupt the digital services computers provide.</p>
      <p>And an adversary who reaches an area with sensitive information can simply steal or copy it.</p>`,
    cam: { target: [ST.ports - 0.9, 0.8, 0.4], az: -6, el: 26, dist: 36 }, lit: 'workstation', look: {}, scene: 'ports',
    fig: 'A port, a breaker, a flood',
  },
  {
    kicker: '2.2', title: 'Assessing physical risk', sub: 'high, moderate and low',
    body: `
      <p class="lede">Physical access to devices can let adversaries bypass many technical controls and layers of security. So physical vulnerabilities are assessed and documented like any other risk.</p>
      <p><b>High</b> risks arise when sensitive information or systems are exposed in physical spaces without sufficiently restricted and controlled access. In the office: ${rHigh[2]}.</p>
      <p><b>Moderate</b> risks arise when a noncritical or nonsensitive part of an organization is left unprotected in a way that could give an adversary a foothold for initial access to other resources. In the office: ${rMod[2]}.</p>
      <p><b>Low</b> risks arise when a vulnerable asset is of low value and the vulnerability is unlikely to be exploited. In the office: ${rLow[2]}.</p>
      <p>The receptionist’s computer holds nothing important, but it is a way in: what makes it moderate is what it connects to.</p>`,
    cam: { target: [ST.plan, 0, 0.4], az: -4, el: 64, dist: 54 }, lit: 'riskzones', look: { risk: 1 }, scene: 'planrisk',
    fig: 'Physical risks in the office',
  },
  {
    kicker: '2.3', title: 'Managerial controls', sub: 'training and a workstation policy',
    body: `
      <p class="lede">Many physical protections are managerial: rules people follow. Two matter most.</p>
      <p><b>Security awareness training</b> teaches employees how they contribute to security: detecting social engineering attempts such as phishing, not badging other people into restricted areas, and preventing device theft.</p>
      <p>A <b>workstation security policy</b> sets out the measures that protect a physical workplace. It may have tiers, based on the type of data handled at a workstation. In the figure the desk breaks every rule, then the policy is applied one rule at a time:</p>
      <ul>${M.POLICY.map(([r]) => `<li>${cap(r)}${r.startsWith('clear') ? ' (sometimes called a clean desk policy)' : r.startsWith('a privacy') ? ', or another physical barrier, so others can’t view the screen' : r.startsWith('lock') ? ' unattended, to prevent unauthorized access' : ''}.</li>`).join('')}</ul>`,
    cam: { target: [ST.desk + 0.2, 1.2, 0.4], az: -8, el: 22, dist: 22 }, lit: 'policy', look: {}, scene: 'desk',
    fig: 'A workstation, before and after the policy',
  },
  {
    kicker: '2.3', title: 'Physical controls', sub: 'deter, prevent, and admit one at a time',
    body: `
      <p class="lede">To choose a control, a defender considers how an adversary could use a vulnerability to attack, and how to prevent, detect or correct the attack.</p>
      <p><b>Fencing, gates and bollards</b> around a building deter adversaries from trying to physically access it. <b>Locks</b> on doors, server cabinets and computers prevent devices being accessed or stolen. <b>Card readers</b> record which badges are used at which entries and when, and deny unauthorized badges.</p>
      <p>An <b>access control vestibule</b> (two doors, only one open at a time) and <b>turnstiles</b> prevent an authorized person from intentionally or accidentally admitting an unauthorized one. In the figure two people step in on one badge; the inner door will not open with two inside, and the adversary has to leave.</p>
      <p>Organizations can <b>disable USB ports</b> so external drives can’t load malware. An <b>uninterruptible power supply</b> (UPS) gives a device backup power in an outage; <b>generators</b> power a building or a set of critical devices.</p>
      <p>Mitigations are prioritized by the <b>severity</b> of the risks and the <b>cost</b> of the mitigations (hypothetical figures):</p>
      ${tbl(['risk', 'severity', 'mitigation', 'cost'], M.MITIGATIONS.map(m => [m.risk, M.SEV_WORD[m.sev], m.fix, m.cost ? usd(m.cost) : 'none']))}`,
    cam: { target: [ST.site - 1.6, 0.4, 0.4], az: -6, el: 46, dist: 36 }, lit: 'vestibule', look: {}, scene: 'site',
    fig: 'A vestibule admits one at a time',
  },
  {
    kicker: '2.4', title: 'Detecting a physical attack', sub: 'cameras, sensors, guards and people',
    body: `
      <p class="lede">Detective controls work only where they are placed well.</p>
      <p><b>Cameras</b> capture a visual record of an adversary’s activity; the feed should be recorded and monitored, and recordings help in after-incident investigations. Place them for coverage and angle, out of an adversary’s reach, where they would capture something useful. Points of ingress and egress are often watched: here the entrance, the back exit and the server room.</p>
      <p><b>Motion sensors</b> alert security to movement. Place them where traffic is unexpected, like a server room, or where sensitive materials are stored and few people have access. In a busy area they raise so many false alarms that a real one is less likely to be taken seriously. They work best <b>paired with cameras</b>: when the server room sensor fires, the server room camera confirms the breach.</p>
      <p><b>Security guards</b> monitor an area and respond. <b>Stationary</b> guards give constant protection to an area, entrance or high-value item, and are most effective where traffic funnels (entry gates, main entrances and lobbies, entrances to more secure areas). <b>Patrolling</b> guards are harder to plan around, create time pressure, and suit perimeters and exterior areas.</p>
      <p><b>Employees</b> who work in a space are often the first to notice someone who doesn’t belong, and can alert security.</p>`,
    cam: { target: [ST.plan + 0.8, 0, 0.4], az: -4, el: 60, dist: 60 }, lit: 'motion', look: { detect: 1 }, scene: 'plandetect',
    fig: 'Cameras, a motion sensor, two guards',
  },
  {
    kicker: '2.4', title: 'Detection in the logs', sub: 'a door open too long',
    body: `
      <p class="lede">When employees must badge to unlock a restricted door, a sensor can record how long the door stays open. A door open longer than normal is a sign of piggybacking or tailgating.</p>
      <p>The server room door’s log for one day (hypothetical):</p>
      ${pre(logLines)}
      <p>A typical opening lasts about ${M.NORMAL_OPEN.toFixed(1)} s (the median). ${flagged.length === 2 ? 'Two' : flagged.length} openings, at ${flagged.map(r => r[0]).join(' and ')}, lasted ${flagged.map(r => `${r[2].toFixed(1)} s`).join(' and ')}, more than the ${M.OPEN_LIMIT} s limit set for review, and both used badge ${flagged[0][1]}: one badge, but time for more than one person.</p>
      <p>Then defenders turn to the cameras. Live and recorded footage tracks an adversary’s path and actions once a breach is detected, and cameras paired with facial recognition software can raise an alert when an unauthorized individual enters a controlled area.</p>`,
    cam: { target: [ST.doorlog + 0.4, 2.2, 0], az: -2, el: 6, dist: 32 }, lit: 'logbars', look: {}, scene: 'doorlog',
    fig: 'Door-open times from the badge log',
  },
];

const at = (s, k) => M.T(s, k);
const where = t => M.inServerRoom(M.kf(M.ADV, t)) ? 'server room' : 'on the way';
export const PLATES = {
  office: { text: 'An office (hypothetical): a lobby, an open office behind a badge door, a hallway, a records room and a server room.', facts: () => [['rooms', M.ROOMS.length], ['desks', M.DESKS.length]] },
  serverroom: { text: 'The asset: servers holding customer data. Its door has no lock, and the hallway outside is not watched.', facts: () => [['racks', M.RACKS.length], ['door lock', 'none']] },
  badgedoor: { text: 'A badge door: one badge opens it, but it cannot see how many people walk through.', facts: s => [['door', M.kf(M.D1_OPEN, at(s, 'plan'))[0] > 0.05 ? 'open' : 'shut']] },
  people: { text: 'An employee (blue) and an adversary (red) who follows close behind, unnoticed.', facts: s => [['now', M.planPhase(at(s, 'plan'))]] },
  riskzones: { text: 'The three CED levels of physical risk, placed in this office.', facts: () => M.PRISK.map(([lvl, room]) => [room, lvl]) },
  cameras: { text: 'Cameras at the points of ingress and egress and in the server room, each with its field of view on the floor.', facts: s => { const t = at(s, 'plandetect'), p = M.kf(M.ADV, t); return M.CAMS.map(c => [c[0], M.inCam(c, p) ? 'sees the adversary' : '—']); } },
  motion: { text: 'A motion sensor where no one should be moving: the server room. It is paired with the room’s camera to verify an alarm.', facts: s => { const t = at(s, 'plandetect'); return [['sensor', t >= M.T_MOTION && t < M.PLAN_FADE[1] ? 'motion detected' : 'quiet'], ['camera', t >= M.T_VERIFY && t < M.PLAN_FADE[1] ? 'breach verified' : '—']]; } },
  guards: { text: 'A stationary guard where traffic funnels in, and a patrolling guard on the perimeter.', facts: () => [['stationary', 'lobby'], ['patrolling', 'outside, one lap a loop']] },
  message: { text: 'A message (hypothetical) built from social engineering tactics.', facts: () => [['tactics', M.CUES.length]] },
  cue: { text: 'The tactic in the lit line.', facts: s => { const p = M.pressureAt(at(s, 'pressure')), c = M.PRESSURE[p.line]; return [['tactic', c[0]], ['how', c[2]]]; } },
  org: { text: 'The organization: everything inside its wall is reached only with credentials.', facts: () => [['inside', 'the insider']] },
  foes: { text: 'Five types of adversary, each with a typical motive.', facts: s => { const f = M.FOES[M.foesAt(at(s, 'foes')).k]; return [['type', f[0]], ['motive', f[1]], ['note', f[2]]]; } },
  netp: { text: 'A small network (hypothetical): two workstations, an admin server, a data server and a log server behind a router.', facts: () => [['devices', Object.keys(M.NETP.at).length - 1]] },
  intrusion: { text: 'The adversary’s progress, one phase at a time.', facts: s => { const p = M.phasesAt(at(s, 'phases')); return [['phase', `${p.k + 1} of ${M.PHASES.length}: ${M.PHASES[p.k][0]}`], ['doing', M.PHASES[p.k][1]]]; } },
  logs: { text: 'The log server’s record of what happened, until the adversary edits it.', facts: () => [['entries', M.LOGS.length]] },
  asset: { text: 'The asset: a server holding customer data.', facts: () => [['asset', 'data']] },
  vuln: { text: 'The vulnerability: a door with no lock. With the lock, this way in is closed.', facts: s => [['door', M.tripleAt(at(s, 'triple')).open ? 'no lock' : 'locked']] },
  threat: { text: 'The threat: an adversary who wants the data.', facts: s => [['reaches the asset', M.tripleAt(at(s, 'triple')).hit ? 'yes: a risk realized' : 'no']] },
  lock: { text: 'A lock: a preventative physical control that removes the vulnerability.', facts: () => [['type', 'physical'], ['function', 'preventative']] },
  matrix: { text: 'Likelihood across, severity up. Each cell’s qualitative rating combines the two.', facts: () => [['scale', M.RATINGS.join(', ')]] },
  risks: { text: 'Risks to a veterinary clinic (hypothetical), each placed by its likelihood and severity.', facts: s => { const r = M.RISKS[M.matrixAt(at(s, 'matrix')).lit]; return [['risk', `${r.n}. ${r.name}`], ['likelihood', M.LIKE[r.l]], ['severity', M.SEV[r.s]], ['rating', r.rate]]; } },
  losses: { text: 'A quantitative rating: each risk’s estimated loss a year (hypothetical), as the height of its column.', facts: () => M.RISKS_BY_LOSS.map(r => [`${r.n}. ${r.name}`, `${usd(r.loss)}`]) },
  stations: { text: 'The four ways to manage a risk, in the order the residual is reached.', facts: () => [['options', M.RESPONSES.join(', ')]] },
  riskcol: { text: `The risk: an estimated ${usd(R.start)} a year (hypothetical). Its height is what is left of it.`, facts: s => { const r = M.respondAt(at(s, 'respond')); return [['at', M.RESPONSES[r.station]], ['risk left', `${usd(Math.round(r.left / 1000) * 1000)} a year`]]; } },
  insurer: { text: 'Transference: an insurance company carries part of the burden.', facts: () => [['transferred', usd(R.transfer)]] },
  control: { text: 'Mitigation: encryption and cable locks.', facts: () => [['removes', usd(R.mitigate)], ['costs', `${usd(R.control)} a year`], ['cost effective', M.COST_EFFECTIVE ? 'yes' : 'no']] },
  record: { text: 'A customer record (hypothetical).', facts: () => [['balance', M.CIA_VAL[0]]] },
  cia: { text: 'Confidentiality, integrity and availability, broken one at a time.', facts: s => { const c = M.CIA[M.ciaAt(at(s, 'cia')).k]; return [['principle', c[0]], ['ensures', c[1]], ['without it', c[2]]]; } },
  ctlgrid: { text: 'Three types of control down the side, three functions across.', facts: () => [['types', M.TYPES.join(', ')], ['functions', M.FUNCS.join(', ')]] },
  ctl: { text: 'One example of each type and function.', facts: s => { const c = M.CONTROLS[M.gridAt(at(s, 'grid')).k]; return [['control', c[2]], ['type', M.TYPES[c[0]]], ['function', M.FUNCS[c[1]]]]; } },
  rings: { text: 'Six layers of defense around the data.', facts: () => M.LAYERS.map((l, i) => [`${i + 1}`, l]) },
  intruder: { text: 'The adversary, working inward.', facts: s => { const r = M.ringsAt(at(s, 'rings')); return [['layers passed', `${Math.min(r.crossed, M.STOP)} of ${M.LAYERS.length}`], ['stopped by', r.halted ? `the ${M.LAYERS[M.STOP]} layer` : '—']]; } },
  door1: { text: 'A badge door into a restricted area, with its card reader.', facts: s => [['door', M.doorAt(at(s, 'door')).door > 0.05 ? 'open' : 'shut']] },
  pawns: { text: 'The employee (blue) and the adversary (red).', facts: s => { const d = M.doorAt(at(s, 'door')); return [['attack', d.piggy ? 'piggybacking' : 'tailgating'], ['employee', d.piggy ? 'holds the door: persuaded' : 'unaware']]; } },
  surf: { text: 'Shoulder surfing: reading what a user types or sees.', facts: () => [['what is seen', `PIN ${M.PIN}`]] },
  dumpster: { text: 'Dumpster diving: the trash still holds information.', facts: () => [['found', 'a password on a sticky note']] },
  clone: { text: 'Card cloning: the card’s number is read and written to a blank.', facts: () => [['card number', M.BADGE_ID], ['copy opens', 'everything the original does']] },
  workstation: { text: 'A workstation with exposed USB ports.', facts: s => [['plugged in', M.portsAt(at(s, 'ports')).k === 0 ? 'a USB drive with malware' : '—']] },
  power: { text: 'The electrical box feeding a server.', facts: s => { const p = M.portsAt(at(s, 'ports')); return [['server', p.k === 1 && p.on > 0.5 ? 'unavailable: no power' : 'running']]; } },
  flood: { text: 'A natural disaster: water reaches the equipment.', facts: () => [['threat', 'natural disaster']] },
  desk: { text: 'A desk in an open office.', facts: () => [['rules', M.POLICY.length]] },
  policy: { text: 'A workstation security policy, applied rule by rule.', facts: s => { const d = M.deskAt(at(s, 'desk')); return M.POLICY.map(([r], i) => [r, d.fix[i] > 0.5 ? 'done' : 'not yet']); } },
  perimeter: { text: 'A fence, a gate and bollards: physical controls that deter.', facts: () => [['function', 'deter, prevent']] },
  vestibule: { text: 'An access control vestibule: the inner door opens only when the outer door is shut and one person is inside.', facts: s => { const v = M.vestAt(at(s, 'site')); return [['inside', v.two ? 'two people: inner door stays locked' : 'one or none']]; } },
  vestpeople: { text: 'An employee (blue) and an adversary (red) trying to follow on the same badge.', facts: () => [['badges', 1]] },
  logbars: { text: 'How long the server room door stood open at each badge use (hypothetical). Red: longer than the review limit.', facts: () => [['openings', M.DOORLOG.length], ['flagged', M.FLAGGED.length], ['median', `${M.NORMAL_OPEN.toFixed(1)} s`]] },
  limit: { text: `The review limit: ${M.OPEN_LIMIT} s.`, facts: () => [['limit', `${M.OPEN_LIMIT} s`]] },
};
