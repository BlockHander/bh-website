// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every person, message, network and log is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const sci = v => { const e = Math.floor(Math.log10(v)); return `${(v / 10 ** e).toFixed(1)} × 10<sup>${e}</sup>`; };
const time = s => s < 86400 ? `${(s / 3600).toFixed(1)} hours` : `${sci(s / M.YEAR_S)} years`;
const n0 = v => Math.round(v).toLocaleString('en-US');
const [KP, KF, KR] = M.KINDS;
const lst = a => `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Introduction to security', sub: 'social engineering, passwords, public Wi-Fi and AI',
    body: `
      <p class="lede">An adversary rarely breaks a system head-on. It finds the easiest way in: a person who can be talked into acting, a password that can be guessed, a network that can be faked.</p>
      <p>The figure runs three such avenues against one target, one after another. A <b>message</b> built to make the target click (social engineering); a stream of <b>guesses</b> at a weak password (weak authentication); and a <b>fake Wi-Fi network</b> with nearly the café’s name, which passes the target’s traffic to the adversary (public Wi-Fi).</p>
      <p>This chapter is Unit 1 of AP Cybersecurity, about ${M.PERIODS} class periods in the course framework. It covers social engineering (1.1), signs of a password attack and stronger authentication (1.2), adversaries and attacks on public networks (1.3), how adversaries use AI (1.4), and how defenders use it (1.5).</p>
      <p>The unit starts the course’s three skills: explaining how a vulnerability creates <b>risk</b>, finding ways to <b>mitigate</b> it, and <b>detecting</b> attacks from signs of suspicious activity in logs, called <b>indicators of compromise</b> (IoCs). The exam weights skills, not units: ${lst(M.SKILLS)} are each ${M.SKILL_W} of the multiple-choice section.</p>`,
    cam: { target: [ST.open - 0.2, 1.2, -0.6], az: -4, el: 26, dist: 44 }, lit: 'adversary', look: {}, scene: 'open',
    fig: 'Three avenues of attack',
  },
  {
    kicker: '1.1', title: 'Social engineering', sub: 'manipulating people, not machines',
    body: `
      <p class="lede"><b>Social engineering</b> attacks use psychological tactics to manipulate users into revealing sensitive information, downloading a malicious file, or clicking on a malicious link.</p>
      <p>Getting a target to reveal information is called <b>elicitation</b>. The other two actions hand the adversary a way onto the target’s device or to a page where the target types a password.</p>
      <p>Social engineering can be performed in person, but it is often done by <b>email</b>, by <b>text message</b> or through <b>social media messages</b>. The figure sends one message down each channel and shows the action it is after: by ${M.CHANNELS[0][1]}, ${M.ACTIONS[0]}; by ${M.CHANNELS[1][1]}, ${M.ACTIONS[1]}; by ${M.CHANNELS[2][1]}, ${M.ACTIONS[2]}.</p>
      <p>No technical flaw is needed: the attack works if the target does what the message asks. That is why the defense starts with recognizing the message.</p>`,
    cam: { target: [ST.se - 0.2, 2.2, 0], az: -4, el: 8, dist: 40 }, lit: 'channels', look: {}, scene: 'se',
    fig: 'Three channels, three actions',
  },
  {
    kicker: '1.1', title: 'Intimidation and urgency', sub: 'why people act before they think',
    body: `
      <p class="lede">Adversaries often use two psychological tactics. <b>Intimidation</b> is threatening a target with negative consequences if they don’t comply. <b>Urgency</b> is creating reasons why a target should act quickly.</p>
      <p>Both rely on common psychological principles. Intimidation leverages a natural human aversion to negative consequences: by drawing attention to them, the adversary uses <b>fear</b> to incite the target to act. Urgency leverages the natural response to react quickly to time-sensitive needs: a target who feels pressured to respond <b>doesn’t take the time</b> to consider whether the action is reasonable or safe.</p>
      <p>The figure lights the cues of a hypothetical phishing email in turn:</p>
      ${pre(M.EMAIL)}
      <p>Urgency: “within ${M.DEADLINE_H} hours”, in the subject and again in the body. Intimidation: the account “permanently deleted”, the files “lost”. And two more indicators: the sender’s domain <code>papertrai1-support.example</code> imitates the real <code>papertrail.example</code> with a one for the l, and the link goes to that look-alike domain.</p>
      <p>The safe response is to slow down: don’t use the message’s link; go to the real site or app yourself and check.</p>`,
    cam: { target: [ST.cues + 0.9, 2.4, 0], az: 0, el: 6, dist: 50 }, lit: 'cuetags', look: {}, scene: 'cues',
    fig: 'The cues of a phishing email',
  },
  {
    kicker: '1.1', title: 'What victims lose', sub: 'information, codes, and control of a device',
    body: `
      <p class="lede">The damage of a social engineering attack depends on what the victim hands over.</p>
      <p><b>Personal information</b> that could lead to impersonation: name, phone number, address, workplace, pets’ names, birthdate. These are the same facts many websites use as <b>challenge questions</b> to verify identity. In the figure the victim’s ${M.INFO.map(([k]) => k).join(', ')} reach the adversary, who answers “${M.CHALLENGE.q}” with “${M.CHALLENGE.a}”.</p>
      <p><b>Secure information</b> like a <b>one-time password</b> (OTP) or login code. With the code ${M.OTP}, the adversary can log in to a service <b>as the victim</b>.</p>
      <p><b>Malware.</b> A download or a click can install malware on the device, steal information from the web browser (here ${lst(M.STOLEN)}), or direct the victim to a website where their login credentials are captured.</p>`,
    cam: { target: [ST.impact, 2.2, 0], az: 0, el: 8, dist: 36 }, lit: 'handed', look: {}, scene: 'impact',
    fig: 'Information, a code, malware',
  },
  {
    kicker: '1.2', title: 'Signs of a password attack', sub: 'reading an account’s login log',
    body: `
      <p class="lede">In an <b>online password attack</b>, adversaries try logging in to a device or service using common passwords, common password patterns, or stolen passwords.</p>
      <p>Signs of one, in a log of logins: <b>many failed attempts over a short duration</b>, login attempts at <b>unusual times</b>, and attempts from <b>unknown devices</b>.</p>
      <p>A hypothetical account’s activity:</p>
      ${pre([M.LOG_HEAD, ...M.LOG.map(M.logLine)])}
      <p>The owner logs in from one known laptop at ${M.HOME.ip}, on weekends and in the evening (blue on the graph). Then, early on a Tuesday, ${M.failsFrom(M.ATTACK.ip)} failed attempts come from an unknown device at ${M.ATTACK.ip}, ${M.ATTACK.every} s apart, ${M.BURST_S} s from the first to the last: every sign at once (red). The success that follows is the worst line in the log: the attack worked, and the account is no longer the owner’s alone.</p>
      <p>A burst this regular is a script, not a person typing. Counting failures per IP address and per minute is how a defender spots it.</p>`,
    cam: { target: [ST.log - 1.6, 3.2, 0], az: 0, el: 4, dist: 64 }, lit: 'burst', look: {}, scene: 'log',
    fig: 'A burst of failed logins',
  },
  {
    kicker: '1.2', title: 'Weak authentication', sub: 'patterns, and dictionaries built from a life',
    body: `
      <p class="lede">Many people create passwords with common patterns, and adversaries know them.</p>
      <p>The patterns: start with one or two words, add a two-digit number (often a year), and put a special character at the end; include the names of family or pets; include personally significant dates.</p>
      <p>So an adversary builds a <b>dictionary</b> of possible passwords from personal information gathered about the target (birthday, anniversary, names of pets and family), and an <b>automated tool</b> submits them one after another.</p>
      <p>In the figure the adversary knows a hypothetical target’s pet (${M.TARGET.pet}), sister (${M.TARGET.sister}) and birth month and year (${M.TARGET.month}/${M.TARGET.born}). ${D()} gives ${M.DICT.length} candidates. The target’s password, ${M.SECRET}, follows the pattern exactly: it is guess ${M.HIT + 1}.</p>`,
    cam: { target: [ST.dict - 0.9, 2.6, 0], az: 0, el: 6, dist: 52 }, lit: 'dictionary', look: {}, scene: 'dict',
    fig: 'A dictionary from personal information',
  },
  {
    kicker: '1.2', title: 'Long, random and unique', sub: 'passwords a dictionary won’t find',
    body: `
      <p class="lede">Users should create passwords that are <b>long</b>, <b>random</b> and <b>unique</b>, and avoid names, dates, or other personally meaningful words or numbers.</p>
      <p>Long and random make guessing hopeless. The figure counts the passwords an attacker must try (log scale), at a hypothetical ${M.RATE.toLocaleString('en-US')} guesses a second; on average the right one turns up halfway:</p>
      ${tbl(['password', 'possible', 'average time'], M.KINDS.map(k => [`${k.name}<br><code>${esc(k.ex)}</code>`, `${k.how} = ${sci(k.count)}`, time(M.avgSeconds(k))]))}
      <p>The pattern falls in ${time(M.avgSeconds(KP))}, and a dictionary of the target’s own words is far smaller still. Five random words take about ${time(M.avgSeconds(KF))}.</p>
      <p><b>Unique</b> matters because stolen passwords get tried on other sites: a password reused from a breached site is not a guess at all.</p>
      <p>A <b>password manager</b> can generate and store strong passwords (like the 16 random characters), or a user may create long, unique <b>passphrases</b> for their accounts.</p>`,
    cam: { target: [ST.strength + 0.2, 2.2, 0], az: 0, el: 6, dist: 30 }, lit: 'krandom', look: {}, scene: 'strength',
    fig: 'How many passwords to try',
  },
  {
    kicker: '1.2', title: 'Multifactor authentication', sub: 'a password is not enough on its own',
    body: `
      <p class="lede">When available, users should enable <b>multifactor authentication</b> (MFA), which requires extra proof of identity, such as a one-time code, in addition to the password.</p>
      <p>MFA is an extra layer of security: a guessed, phished or stolen password alone no longer opens the account.</p>
      <p>The figure runs one login form twice. An adversary with the stolen password gets past the first step, then is asked for the code sent to the owner’s phone, which the adversary doesn’t have: denied. The owner types the same password, then the code (${M.MFA_CODE}, hypothetical) from the phone: signed in.</p>
      <p>MFA is one reason the 1.1 attacks ask for one-time codes. A victim who reads the code out to an adversary gives away the second factor too: a real service never asks for it.</p>`,
    cam: { target: [ST.mfa - 0.2, 2.0, 0], az: 0, el: 8, dist: 28 }, lit: 'factor', look: {}, scene: 'mfa',
    fig: 'A stolen password, then a code',
  },
  {
    kicker: '1.3', title: 'Adversaries', sub: 'skill and motivation',
    body: `
      <p class="lede">Adversaries can be classified by their <b>skill levels</b>.</p>
      <p><b>Low-skilled adversaries</b> rely on malicious cyber tools created by others that can be purchased online. The tools they use exploit <b>known vulnerabilities</b>.</p>
      <p><b>High-skilled adversaries</b> can create new malicious cyber tools or modify existing ones to adapt to new defensive techniques and tools. They can also discover undocumented vulnerabilities, known as <b>zero days</b>.</p>
      <p>In the figure the low-skilled adversary buys a tool and uses it on one of the system’s ${M.KNOWN_VULNS} known vulnerabilities; the high-skilled adversary builds one and finds a vulnerability nobody had listed.</p>
      <p>Adversaries also have a variety of <b>motivations</b>: ${lst(M.MOTIVES)}. Who the adversary is, and why, tells a defender what they are likely to attack and how hard.</p>`,
    cam: { target: [ST.adv - 1.4, 2.2, 0], az: 0, el: 10, dist: 50 }, lit: 'highskill', look: {}, scene: 'adv',
    fig: 'Low-skilled and high-skilled',
  },
  {
    kicker: '1.3', title: 'The evil twin', sub: 'a look-alike wireless network',
    body: `
      <p class="lede">In an <b>evil twin</b> attack, an adversary sets up their own wireless access point (WAP) with a service set identifier (SSID), the network’s name, similar or identical to a target network.</p>
      <p>Victims may unknowingly select and connect to the evil twin, allowing the adversary to capture their network traffic. In the figure a café’s network (hypothetical) is “${M.SSID.real}”; the adversary’s, beside it, is “${M.SSID.twin}”. The laptop joins the twin, and every packet passes through the adversary’s hands.</p>
      <p>What the adversary can read depends on the protocol. It <b>cannot read traffic that uses an encrypted protocol like HTTPS</b>: those packets stay sealed. An unencrypted <b>DNS query</b> (the laptop asking where ${M.DNSQ} is) can be read, and shows which sites the victim visits.</p>
      <p>The defense: verify that the name of any wireless network you join <b>exactly matches</b> the name of the network you intend to join. A fake network can also show a fake login page (a captive portal) asking for an account’s password; don’t give it one.</p>`,
    cam: { target: [ST.twin - 0.6, 1.2, 0.4], az: -4, el: 30, dist: 44 }, lit: 'eviltwin', look: {}, scene: 'twin',
    fig: 'An evil twin',
  },
  {
    kicker: '1.3', title: 'Jamming and war driving', sub: 'two more wireless attacks',
    body: `
      <p class="lede">In a <b>jamming</b> attack, an adversary floods an area with a strong electromagnetic (EM) signal in the same frequency range as the wireless network.</p>
      <p>The jamming signal prevents legitimate traffic between the access point (AP) and its users. An attack that prevents users from accessing resources is a <b>denial of service</b> (DoS) attack. On the left of the figure, while the jammer is on, the users’ traffic stops.</p>
      <p>In a <b>war driving</b> attack, adversaries try to detect wireless network <b>beacons</b>, the announcements an access point sends out, while driving or walking around a target.</p>
      <p>A detected signal tells the adversary the type of wireless network used (here the hypothetical “${M.BEACON.ssid}”, ${M.BEACON.security}) and shows where the signal extends <b>outside the physical building</b>. On the right, the car hears the staff network on about ${Math.round(M.HEARD_FRAC * 100)}% of its lap, all of it outside the walls: places an adversary could work from without ever going in.</p>`,
    cam: { target: [ST.jam + 1.0, 0.6, 0], az: -2, el: 38, dist: 64 }, lit: 'jammer', look: {}, scene: 'jam',
    fig: 'A jammer; a car listening for beacons',
  },
  {
    kicker: '1.3', title: 'Protecting data on public Wi-Fi', sub: 'encryption, and a VPN',
    body: `
      <p class="lede">Most internet protocols are encrypted to protect network traffic. But not everything is, so individuals may weigh the <b>sensitivity of their data</b> in choosing whether to join an unencrypted Wi-Fi network at all.</p>
      <p>Some data, like <b>DNS queries</b>, can be vulnerable on an unencrypted network: anyone nearby, or the network’s owner, could learn which sites are being visited.</p>
      <p>Individuals may consider a <b>virtual private network</b> (VPN), which encrypts all their traffic to the VPN operator’s system. In the figure the traffic runs inside the tunnel past the café’s access point and the service provider, which see only encrypted data.</p>
      <p>The VPN does not make the traffic invisible to everyone. It is decrypted at the VPN server: <b>the VPN provider can view the traffic</b>. A VPN moves the trust from the café and the service provider to the VPN operator.</p>
      <p>Together, the habits are: join only the network whose name exactly matches the one you mean, prefer encrypted connections such as HTTPS, and use a VPN when the data matters.</p>`,
    cam: { target: [ST.vpn, 0.8, 0], az: -4, el: 20, dist: 50 }, lit: 'tunnel', look: {}, scene: 'vpn',
    fig: 'A VPN tunnel',
  },
  {
    kicker: '1.4', title: 'AI-cloned voices', sub: 'impersonation, and a shared secret',
    body: `
      <p class="lede">Adversaries can use AI-powered tools that leverage existing <b>voice and image samples</b> of a person to create a digital avatar of that person.</p>
      <p>With one, an adversary can impersonate someone over the phone or even on a video call, which can lead to financial loss or the sharing of sensitive or private information. As more organizations adopt <b>voice-based authentication</b>, voice impersonation has a larger potential impact.</p>
      <p>In the figure (hypothetical) ${M.VOICE_S} s of a teenager’s voice, from ${M.POSTS} public video posts, is enough for a tool to clone it. The cloned voice calls a relative, frantic, asking for bail money.</p>
      <p>The protection: establish <b>shared secrets</b> with close friends and relatives, a secret word or phrase known only to the two of you, to authenticate each other in high-stakes situations. The relative asks for the word, and the clone has no answer.</p>
      <p>And enable <b>MFA</b>: if an adversary clones a voice to get into a system with voice authentication, requiring a second factor can still keep them out.</p>`,
    cam: { target: [ST.clone - 1.4, 2.6, 0], az: 0, el: 6, dist: 50 }, lit: 'fakecall', look: {}, scene: 'clone',
    fig: 'A cloned voice calls',
  },
  {
    kicker: '1.4', title: 'Generative AI in an attack', sub: 'phishing, leaks, poisoning and recon',
    body: `
      <p class="lede">Generative AI tools, like <b>large language models</b> (LLMs), help adversaries in several ways.</p>
      <p><b>Phishing in any language.</b> Unnatural language has been a way to spot phishing written by non-native speakers. With an LLM, messages in any target language read as though a native speaker wrote them, so that cue is gone.</p>
      <p><b>Extracting information.</b> Adversaries can craft prompts that extract secure or sensitive information from an LLM; it can come from <b>user input</b> and from the large data sets used to train the model. <b>Poisoning.</b> Adversaries can publish or modify websites with false information so that it is included in an LLM’s training set and the model repeats it (in the figure, a fake help-line number).</p>
      <p><b>Reconnaissance and code.</b> AI tools can scan the internet to gather what a target has posted on social media and public websites, and AI coding tools can help write new malware, modify application code to act maliciously, or find vulnerabilities in large code bases.</p>
      <p>Protections: don’t enter personal or sensitive data into AI tools such as chatbots or virtual assistants (some feed user input back into training), and evaluate AI output carefully, verifying it with reputable, stable, non-AI-based sources.</p>`,
    cam: { target: [ST.llm - 1.0, 2.8, 0], az: 0, el: 6, dist: 50 }, lit: 'llm', look: {}, scene: 'llm',
    fig: 'An LLM used against its users',
  },
  {
    kicker: '1.5', title: 'AI in defense, with a reviewer', sub: 'configurations, code and detection rules',
    body: `
      <p class="lede">Defenders use AI-powered tools too, and the rule is the same each time: a knowledgeable person reviews the recommendation before it is used.</p>
      <p>AI tools can review <b>security configurations</b>, like firewall rules and access controls, and recommend more secure options: checked by a knowledgeable <b>security technician</b>. They can analyze <b>application code</b> to identify vulnerabilities and recommend mitigations: reviewed by a knowledgeable <b>programmer</b>. They can suggest <b>rules for automated detection systems</b>: reviewed by a knowledgeable <b>detection engineer</b> before being added.</p>
      <p>In the figure (hypothetical) a tool makes ${M.RECS.length} recommendations:</p>
      ${tbl(['recommendation', 'reviewed by', 'result'], M.RECS.map(r => [`${r.kind}: ${r.text}`, r.who, r.ok ? 'approved' : 'rejected']))}
      <p>${M.APPLIED} are sound and go to the live system. The last would cut every user off from the file server, so the technician rejects it. The tool is fast; the reviewer knows what the system is for.</p>`,
    cam: { target: [ST.review - 0.8, 2.2, 0], az: 0, el: 10, dist: 46 }, lit: 'reviewer', look: {}, scene: 'review',
    fig: 'Every recommendation reviewed',
  },
  {
    kicker: '1.5', title: 'Faster, more accurate detection', sub: 'millions of events, a few alerts',
    body: `
      <p class="lede">Of the millions of digital events that happen on a network every day, some likely represent an adversary at work. Humans cannot carefully examine them all.</p>
      <p>A hypothetical network logs ${n0(M.EVENTS)} events a day. An analyst who looks carefully at one a minute covers ${M.PER_SHIFT} in an ${M.SHIFT_H}-hour shift: ${n0(M.DAYS_ALL)} shifts for one day’s events.</p>
      <p>AI-powered tools can be <b>trained</b> to quickly analyze digital events and sort those that are likely malicious from those that are harmless. If the tool flags ${(M.FLAG_RATE * 100).toFixed(2)}% of them, that is ${n0(M.FLAGGED)} a day: one analyst’s shift.</p>
      <p>The tools can be programmed to <b>alert</b> human cybersecurity personnel when likely malicious activity is detected, or to take <b>specific corrective actions</b> based on its type: in the figure, blocking the address ${M.BLOCKED_IP}.</p>
      <p>So threat-detection and response teams catch malicious activity and intervene quickly, preventing loss, harm, damage and destruction to digital infrastructure and data.</p>`,
    cam: { target: [ST.triage - 2.4, 1.6, 0], az: 0, el: 14, dist: 46 }, lit: 'sorter', look: {}, scene: 'triage',
    fig: 'Events sorted into alerts',
  },
];
function D() { return `${M.D_WORDS.length} words × ${M.D_NUMS.length} numbers (${M.D_NUMS.join(', ')}) × ${M.D_SYMS.length} symbols (${M.D_SYMS.join(' ')})`; }

const at = (s, k) => M.U(s, k);
export const PLATES = {
  target: { text: 'The target: one person and a laptop. Each avenue works through the person, a password, or the network.', facts: () => [['avenues', M.AVENUES.length]] },
  adversary: { text: 'The adversary: tries the easiest way in.', facts: s => [['now', M.AVENUES[M.openAt(at(s, 'open')).k][2]]] },
  msg: { text: 'Social engineering: a message designed to make the target click, download or reveal.', facts: () => [['unit topic', '1.1']] },
  login: { text: 'Weak authentication: an automated tool guesses until a password works.', facts: () => [['unit topic', '1.2']] },
  wifi: { text: 'Public Wi-Fi: a network named like the café’s, run by the adversary.', facts: () => [['real', `“${M.SSID.real}”`], ['fake', `“${M.SSID.twin}”`]] },
  seadv: { text: 'The adversary works on the target’s behavior with psychological tactics.', facts: () => [['tactics', 'intimidation, urgency']] },
  victim: { text: 'The target is asked to take one action.', facts: () => M.ACTIONS.map((a, i) => [`${i + 1}`, a]) },
  channels: { text: 'Social engineering is often done by email, text message or social media messages; it can also be in person.', facts: s => [['now', M.CHANNELS[M.seAt(at(s, 'se')).k][1]]] },
  action: { text: 'What the adversary wants: information (elicitation), a malicious download, or a click on a malicious link.', facts: s => [['now', M.ACTIONS[M.seAt(at(s, 'se')).k]]] },
  email: { text: 'A hypothetical phishing email. The service and both domains are made up (.example is reserved for examples).', facts: () => [['sender', 'papertrai1-support.example'], ['real domain', 'papertrail.example']] },
  cuetags: { text: 'The indicators: urgency and intimidation (the tactics), a look-alike sender and a look-alike link.', facts: s => { const c = M.CUES[M.cuesAt(at(s, 'cues')).k]; return [['cue', c.kind], ['what', c.what]]; } },
  clock: { text: 'Urgency: a reason to act now, before stopping to check.', facts: () => [['deadline', `${M.DEADLINE_H} hours`]] },
  victim2: { text: 'The victim hands over something: information, a code, or a click that runs malware.', facts: s => [['now', M.IMPACTS[M.impactAt(at(s, 'impact')).k]]] },
  adv2: { text: 'The adversary then acts as the victim.', facts: () => [['challenge answer', M.CHALLENGE.a], ['one-time code', M.OTP]] },
  account: { text: 'The victim’s account: challenge questions and one-time codes stand between it and the adversary, until the victim hands them over.', facts: () => [['challenge', M.CHALLENGE.q]] },
  handed: { text: 'What is handed over decides the impact: impersonation, a login as the victim, or a device running malware.', facts: () => [['information', M.INFO.map(([k]) => k).join(', ')], ['code', M.OTP], ['malware', M.MALWARE]] },
  logbook: { text: 'A hypothetical account’s login log: day and time, IP address, device, result.', facts: () => [['entries', M.LOG.length], ['failed', M.LOG.filter(e => !e.ok).length]] },
  burst: { text: 'The signs of an online password attack, all at once: many failures in a short time, at an unusual hour, from an unknown device.', facts: () => [['IP address', M.ATTACK.ip], ['failed attempts', M.failsFrom(M.ATTACK.ip)], ['over', `${M.BURST_S} s`], ['then', 'a success']] },
  known: { text: 'The owner’s own logins: one known laptop, in the evenings and on weekends.', facts: () => [['IP address', M.HOME.ip], ['device', 'a known laptop']] },
  personal: { text: 'Personal information gathered about the target (hypothetical).', facts: () => [['pet', M.TARGET.pet], ['sister', M.TARGET.sister], ['born', `${M.TARGET.month}/${M.TARGET.born}`]] },
  pattern: { text: 'A common pattern: one or two words, a two-digit number (often a year), a special character at the end.', facts: () => [['example', M.SECRET]] },
  dictionary: { text: 'Every combination of the target’s words, numbers and common symbols.', facts: () => [['candidates', M.DICT.length], ['right one', `number ${M.HIT + 1}`]] },
  tool: { text: 'The automated tool submits one candidate after another.', facts: s => { const d = M.dictAt(at(s, 'dict')); return [['guesses so far', d.open ? M.HIT + 1 : Math.max(0, d.guess + 1)]]; } },
  tlogin: { text: 'The target’s login. It opens to the guess that matches.', facts: s => [['state', M.dictAt(at(s, 'dict')).open ? `opened by ${M.SECRET}` : 'locked']] },
  kpattern: { text: `The common pattern: ${KP.how}.`, facts: () => [['possible', sci(KP.count)], ['average time', time(M.avgSeconds(KP))]] },
  kphrase: { text: `A passphrase of five random words: ${KF.how.replace(/<[^>]+>/g, '')}.`, facts: () => [['possible', sci(KF.count)], ['average time', time(M.avgSeconds(KF))]] },
  krandom: { text: 'Sixteen random characters, as a password manager would generate.', facts: () => [['possible', sci(KR.count)], ['average time', time(M.avgSeconds(KR))]] },
  form: { text: 'A login with MFA: the password, then a one-time code.', facts: s => { const m = M.mfaAt(at(s, 'mfa')); return [['who', m.side ? 'owner' : 'adversary'], ['result', m.end > 0.5 ? (m.side ? 'signed in' : 'denied') : '…']]; } },
  mfaadv: { text: 'An adversary with a stolen password. Without the second factor, it is not enough.', facts: () => [['has', 'password'], ['lacks', 'the code']] },
  owner: { text: 'The owner has both factors: the password and the phone that receives the code.', facts: () => [['code', M.MFA_CODE]] },
  factor: { text: 'The second factor: a one-time code sent to the owner’s phone, extra proof of identity.', facts: () => [['code', M.MFA_CODE]] },
  system: { text: 'A system with known vulnerabilities, and one undocumented.', facts: () => [['known', M.KNOWN_VULNS], ['undocumented', 1]] },
  zeroday: { text: 'A zero day: an undocumented vulnerability, found by a high-skilled adversary.', facts: () => [['documented', 'no']] },
  lowskill: { text: 'Low-skilled: relies on tools made by others, bought online, which exploit known vulnerabilities.', facts: () => [['tool', 'bought'], ['target', 'known vulnerabilities']] },
  highskill: { text: 'High-skilled: creates or modifies tools to adapt to new defenses, and can discover zero days.', facts: () => [['tool', 'built or modified'], ['target', 'zero days too']] },
  twinlaptop: { text: 'A customer’s laptop: it joins the network it is told to, by name.', facts: () => M.NEARBY.map((n, i) => [`network ${i + 1}`, n]) },
  realap: { text: 'The café’s real access point (hypothetical).', facts: () => [['SSID', M.SSID.real]] },
  eviltwin: { text: 'The evil twin: the adversary’s own access point with a similar SSID. Everything sent through it can be captured.', facts: () => [['SSID', M.SSID.twin], ['differs by', 'one hyphen']] },
  internet: { text: 'The rest of the Internet: the twin passes traffic on, so the victim notices nothing.', facts: () => [] },
  traffic: { text: 'HTTPS packets stay sealed: the adversary cannot read them. An unencrypted DNS query can be read.', facts: s => { const u = at(s, 'twin'); let k = -1; for (let j = 0; j < M.TWIN_PK; j++) if (M.twinPacket(u, j) >= 0) k = j; return [['packet', k < 0 ? '—' : M.isHttps(k) ? 'HTTPS: unreadable' : `DNS: ${M.DNSQ}`]]; } },
  jamnet: { text: 'A wireless network: an access point and its users’ devices.', facts: s => [['traffic', M.jamAt(at(s, 'jam')).jam > 0.5 ? 'blocked' : 'flowing']] },
  jammer: { text: 'A jammer floods the area with a strong EM signal in the network’s frequency range: a denial of service.', facts: s => [['jamming', M.jamAt(at(s, 'jam')).jam > 0.5 ? 'on' : 'off']] },
  building: { text: 'The target’s building. Its staff network’s signal extends past the walls (shaded).', facts: () => [['SSID', M.BEACON.ssid], ['security', M.BEACON.security]] },
  wardriver: { text: 'A war driver drives around the target, listening for beacons.', facts: s => { const p = M.lapPoint(at(s, 'jam')); return [['beacon', M.heard(p) ? 'heard' : 'not heard'], ['share of the lap heard', `${Math.round(M.HEARD_FRAC * 100)}%`]]; } },
  hops: { text: 'Your traffic’s way to a website: the café’s access point, the service provider, the VPN server.', facts: () => M.VPN_HOPS.map(([, n], i) => [`${i + 1}`, n]) },
  tunnel: { text: 'The VPN encrypts all traffic as far as the VPN operator’s system.', facts: () => [['encrypted past', 'café, service provider'], ['readable at', 'the VPN server']] },
  vpnpk: { text: 'Your traffic: sealed inside the tunnel, readable after the VPN server, including by the VPN provider.', facts: () => [] },
  posts: { text: 'Public video posts: voice samples anyone can collect (hypothetical).', facts: () => [...M.SAMPLE_S.map((v, i) => [`post ${i + 1}`, `${v} s`]), ['total', `${M.VOICE_S} s`]] },
  voicetool: { text: 'An AI-powered tool that creates a digital copy of a voice from samples.', facts: () => [] },
  fakecall: { text: 'The cloned voice calls a relative and asks for money.', facts: () => [['sounds like', 'the target exactly']] },
  relative: { text: 'The relative hears a familiar voice, so the voice proves nothing.', facts: () => [] },
  secret: { text: 'A shared secret: a word or phrase known only to the two of them, asked for in a high-stakes call.', facts: () => [['the clone knows it', 'no']] },
  llm: { text: 'A large language model: trained on large data sets, and in some tools on users’ prompts too.', facts: s => [['step', M.LLM_STEPS[M.llmAt(at(s, 'llm')).k]]] },
  webpages: { text: 'Web pages that may become training data. One was planted with false information.', facts: () => [['planted', M.FALSE_FACT]] },
  prompt: { text: 'A user’s prompt with personal data, which some tools keep for training.', facts: () => [['typed', M.PROMPT_SECRET]] },
  llmadv: { text: 'An adversary crafts prompts to pull sensitive information back out.', facts: () => [] },
  phish: { text: 'Phishing written by an LLM: fluent in any language, so unnatural wording no longer gives it away.', facts: () => M.LANGS.map(([l, t]) => [l, t]) },
  aitool: { text: 'An AI-powered tool reviewing firewall rules, access controls, code and detection rules.', facts: () => [['recommendations', M.RECS.length]] },
  reviewer: { text: 'A knowledgeable person checks every recommendation before it is used.', facts: s => { const r = M.RECS[M.reviewAt(at(s, 'review')).k]; return [['reviewer', r.who], ['decision', r.ok ? 'approved' : 'rejected']]; } },
  production: { text: 'The live system: only reviewed, approved changes reach it.', facts: () => [['applied', `${M.APPLIED} of ${M.RECS.length}`]] },
  rec: { text: 'One recommendation in flight.', facts: s => { const r = M.RECS[M.reviewAt(at(s, 'review')).k]; return [[r.kind, r.text]]; } },
  events: { text: 'The events a network records: logins, connections, file reads (hypothetical numbers).', facts: () => [['a day', n0(M.EVENTS)], ['analyst shifts to read them all', n0(M.DAYS_ALL)]] },
  sorter: { text: 'An AI-powered tool trained to sort likely malicious events from harmless ones, quickly.', facts: () => [['flagged', `${(M.FLAG_RATE * 100).toFixed(2)}%`], ['alerts a day', n0(M.FLAGGED)]] },
  alerts: { text: 'Events sorted as likely malicious, sent on as alerts.', facts: () => [['a day', n0(M.FLAGGED)]] },
  analyst: { text: 'A security analyst: can examine a few hundred events a shift, not millions.', facts: () => [['per shift', M.PER_SHIFT]] },
  response: { text: 'A corrective action the tool takes on its own for one type of activity: blocking the source.', facts: () => [['blocked', M.BLOCKED_IP]] },
};
