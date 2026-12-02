// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Every innovation, place, data set and person is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const n0 = v => v.toLocaleString('en-US');
const pc = v => `${Math.round(v * 100)}%`;
const S = M.SHARE, C = M.CROWD;
const [V0, V1, V2] = M.PLACES;
const bySeen = M.EFFECTS.filter(e => e.ring === 2);

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Impact of computing', sub: 'effects, access, bias, law and safety',
    body: `
      <p class="lede">Computing innovations are built for a purpose. They are used for others, by people their makers never met, with effects nobody planned.</p>
      <p>The figure shows one protection that makes the Internet safe enough to use for banking and medicine: <b>public key encryption</b>. The receiver hands out an open padlock (blue), its <b>public key</b>. Anyone can snap it shut on a message, but only the receiver’s <b>private key</b> (red) opens it. An eavesdropper on the network sees the box go by and reads only scrambled text: <code>${M.MSG.cipher}</code>.</p>
      <p>This chapter is Big Idea ${M.EXAM.big} of AP Computer Science Principles, <b>Impact of Computing</b>: ${M.EXAM.weight} of the ${M.EXAM.mcq} multiple-choice questions on the exam. It covers how an innovation can help and harm (5.1), who has access to computing (5.2), bias (5.3), solving problems at scale with many people (5.4), the law and ethics of digital material (5.5), and keeping data and devices safe (5.6).</p>
      <p>Five of the exam’s questions come as a set about a reading passage that describes a computing innovation: what it does, the data it uses, and its effects. Every innovation in this chapter is hypothetical, built to show one idea.</p>`,
    cam: { target: [ST.pk, 0.5, 0], az: -8, el: 8, dist: 42 }, lit: 'pubkey', look: {}, scene: 'pk',
    fig: 'A locked box, a public key and a private key',
  },
  {
    kicker: '5.1', title: 'Beneficial and harmful effects', sub: 'one effect, two views',
    body: `
      <p class="lede"><b>People create computing innovations</b>, and the way people complete tasks changes to make use of them.</p>
      <p>The figure follows a hypothetical navigation app. Its purpose, the inner ring, is ${M.EFFECTS[0].text}. In the next ring, how people do tasks changes: delivery firms plan their routes with it, and drivers stop learning the roads.</p>
      <p>The outer ring holds effects nobody planned. <b>Not every effect of a computing innovation is anticipated in advance.</b> The app sends ${bySeen[0].text.replace('traffic routed', 'traffic')}; it records where phones go; its traffic data turns out to help city planners.</p>
      <p><b>A single effect can be viewed as both beneficial and harmful</b>, by different people or even by the same person. Traffic sent down a quiet street is a shorter trip for the driver and noise for the people who live there (the half-red, half-blue tiles). A driver who stops learning the roads saves effort, and is lost when the phone dies.</p>
      <p>Advances in computing have also generated and increased <b>creativity in other fields</b>, such as medicine, engineering, communications, and the arts: new instruments, new kinds of images, new ways to model a design before it is built.</p>`,
    cam: { target: [ST.fx, 0, 0.6], az: -6, el: 28, dist: 48 }, lit: 'effects', look: {}, scene: 'fx',
    fig: 'Effects spreading from an app',
  },
  {
    kicker: '5.1', title: 'Beyond the intended purpose', sub: 'uses nobody planned',
    body: `
      <p class="lede">Computing innovations can be used in ways their creators had not originally intended.</p>
      <p>The CED gives three examples. The <b>World Wide Web</b> was originally intended only for rapid and easy exchange of information within the scientific community. <b>Targeted advertising</b> helps businesses, but it can be misused at both individual and aggregate levels. <b>Machine learning and data mining</b> have enabled innovation in medicine, business, and science, but information discovered in this way has also been used to discriminate against groups of individuals.</p>
      <p><b>Rapid sharing</b> of a program, or running it with a large number of users, can have significant impacts beyond the intended purpose or control of the programmer. In the figure each user passes a program to ${S.fan} more. After ${S.gens} rounds, ${M.USERS} people have it; the programmer considered the first ${S.foreseen + 1} rounds, and ${M.UNINTENDED} of the users (red) are putting it to uses nobody intended.</p>
      <p>Some of those uses may harm society, the economy, or culture. <b>Responsible programmers</b> try to consider the unintended ways their innovations can be used, and the beneficial and harmful effects of those uses. But <b>it is not possible for a programmer to consider all the ways</b> an innovation can be used.</p>
      <p>Unintended effects are not all harmful. Computing innovations have often had <b>unintended beneficial effects</b> by leading to advances in other fields.</p>`,
    cam: { target: [ST.spread, -0.1, 0], az: -4, el: 4, dist: 44 }, lit: 'users', look: {}, scene: 'spread',
    fig: 'A program shared, round by round',
  },
  {
    kicker: '5.2', title: 'The digital divide', sub: 'who is online, and who is not',
    body: `
      <p class="lede">The <b>digital divide</b> refers to differing access to computing devices and the Internet, based on socioeconomic, geographic, or demographic characteristics.</p>
      <p>Internet access varies with income and wealth, with where people live, with characteristics such as age, and between countries. The figure shows three hypothetical places of ${V0.homes} homes each: ${V0.on} online in the ${V0.name}, ${V1.on} in the ${V1.name}, ${V2.on} in the ${V2.name}, where the network reaches only its edge.</p>
      <p>The divide can affect <b>both groups and individuals</b>: a whole valley without a line, or one student in a connected city whose family has no computer at home.</p>
      <p>It raises issues of <b>equity, access, and influence</b>, both globally and locally. People offline can miss out on jobs, schoolwork, health care and government services that move online, and their needs and views may count for less where decisions are made online.</p>
      <p>The digital divide is <b>affected by the actions of individuals, organizations, and governments</b>. In the figure a government or an organization builds a line out to the valley (red), and ${V2.after} of its ${V2.homes} homes come online. A library lending laptops, a company pricing its service, a family choosing a plan: each moves the divide.</p>`,
    cam: { target: [ST.divide, -1.2, 0.6], az: -4, el: 36, dist: 44 }, lit: 'newline', look: {}, scene: 'divide',
    fig: 'Homes online, and a new line',
  },
  {
    kicker: '5.3', title: 'Computing bias', sub: 'a model learns what it is shown',
    body: `
      <p class="lede">Computing innovations can reflect existing human biases, because of <b>biases written into the algorithms</b> or <b>biases in the data</b> used by the innovation.</p>
      <p>In the figure (hypothetical) a population has ${M.POP.a} people in group A and ${M.POP.b} in group B. The training data for a model, say a voice assistant, is collected unevenly: ${M.TRAIN.a} from A and only ${M.TRAIN.b} from B. Group B is ${pc(M.POP_B)} of the population and ${pc(M.TRAIN_B)} of what the model learns from.</p>
      <p>Tested on ${M.TEST.n} new people from each group, the model is right for ${M.TEST.a} in group A and only ${M.TEST.b} in group B. Nobody wrote “treat group B worse” into the code. The bias came in with the data.</p>
      <p><b>Biases can be embedded at all levels of software development</b>: in what problem is chosen, what data is collected, how it is labeled, what the algorithm rewards, and how the results are tested.</p>
      <p><b>Programmers should take action to reduce bias</b> in the algorithms used for computing innovations, as a way of combating existing human biases: collect data that represents everyone the innovation will serve, and test the results for each group, not only on average.</p>`,
    cam: { target: [ST.bias - 0.4, -0.6, 0], az: -4, el: 30, dist: 44 }, lit: 'training', look: {}, scene: 'bias',
    fig: 'A skewed sample, skewed outputs',
  },
  {
    kicker: '5.4', title: 'Crowdsourcing', sub: 'problem solving at scale',
    body: `
      <p class="lede"><b>Crowdsourcing</b> is the practice of obtaining input or information from a large number of people via the Internet.</p>
      <p>In the figure, a hypothetical bird count: ${C.devices} volunteers each send ${C.each} sightings from their phones, ${C.devices} × ${C.each} = ${M.CROWD_TOTAL} reports, more than a few researchers could gather alone. Each report is small; together they cover a whole region.</p>
      <p>That is <b>citizen science</b>: scientific research conducted in whole or part by distributed individuals, many of whom may not be scientists, who contribute relevant data to research using their own computing devices. Science has been affected by using distributed and citizen science to solve scientific problems.</p>
      <p>Widespread access to information and public data makes it easier to <b>identify problems, develop solutions, and disseminate results</b>. Human capabilities can be enhanced by <b>collaboration via computing</b>.</p>
      <p>Crowdsourcing also offers new models for collaboration, such as <b>connecting businesses or social causes with funding</b>: many people each give a little, online, to a project they want to exist.</p>`,
    cam: { target: [ST.crowd, 0, 0], az: -4, el: 30, dist: 40 }, lit: 'project', look: {}, scene: 'crowd',
    fig: 'Many reports adding up',
  },
  {
    kicker: '5.5', title: 'Intellectual property', sub: 'copying is easy; ownership remains',
    body: `
      <p class="lede">Material created on a computer is the <b>intellectual property</b> of its creator or of an organization.</p>
      <p>A digital work can be copied perfectly, at almost no cost, and sent anywhere in seconds. In the figure ${M.COPIES} identical copies leave the original. That <b>ease of access and distribution</b> raises intellectual property concerns about ownership, value, and use: who owns a copy, what the work is worth when copies are free, and who may use it, and how.</p>
      <p>Measures should be taken to <b>safeguard intellectual property</b>: licenses that state what others may do, and care about where a work is shared.</p>
      <p>The use of material created by someone else <b>without permission and presented as one’s own is plagiarism</b>, and may have legal consequences. In the figure copy ${M.PLAGIARIZED + 1} has its creator’s name pulled off and another put on (red).</p>
      <p>The use of material created by someone other than you <b>should always be cited</b>, even where its use is permitted.</p>`,
    cam: { target: [ST.ip - 0.6, -0.2, 0], az: -6, el: 6, dist: 40 }, lit: 'copies', look: {}, scene: 'ip',
    fig: 'Copies, cited and not',
  },
  {
    kicker: '5.5', title: 'Using others’ work legally', sub: 'Creative Commons, open source, open access',
    body: `
      <p class="lede">Some legal ways to use material created by someone else, from the CED:</p>
      <p><b>Creative Commons</b>: a public copyright license that enables the free distribution of an otherwise copyrighted work. It is used when the content creator wants to give others the right to share, use, and build upon the work they have created. In the figure, new works (red) are built on a licensed one.</p>
      <p><b>Open source</b>: programs that are made freely available and may be redistributed and modified. In the figure a copy of a program is made and one line of it changed.</p>
      <p><b>Open access</b>: online research output free of any and all restrictions on access, and free of many restrictions on use, such as copyright or license restrictions. Readers reach the paper with nothing in the way.</p>
      <p>Creative Commons, open source, and open access have <b>enabled broad access to digital information</b>. They do not end the duty to cite: material made by someone else is still credited.</p>`,
    cam: { target: [ST.lic, 0, 0], az: -4, el: 12, dist: 42 }, lit: 'cc', look: {}, scene: 'lic',
    fig: 'Three ways to share',
  },
  {
    kicker: '5.5', title: 'Legal and ethical concerns', sub: 'when computing is used to harm',
    body: `
      <p class="lede">As with any technology or medium, <b>using computing to harm individuals or groups of people</b> raises legal and ethical concerns.</p>
      <p>The CED’s examples of innovations that raise such concerns: the development of software that allows <b>access to digital media downloads and streaming</b> (it can share work its owners did not agree to share); the development of <b>algorithms that include bias</b> (5.3); and the existence of <b>computing devices that collect and analyze data by continuously monitoring activities</b>.</p>
      <p>The figure is the last: a hypothetical home sensor taking a reading every ${M.MON.every} second. That is ${n0(M.PER_HOUR)} readings an hour and ${n0(M.PER_DAY)} a day, about the people in the home, sent to a company’s server they may never see.</p>
      <p>Computing can play a role in <b>social and political issues</b>, which in turn often raises legal and ethical concerns: who may see the data, who decides what is shown, who is heard.</p>
      <p>And the <b>digital divide</b> (5.2) raises ethical concerns around computing: who gets the benefits, and who is left out.</p>`,
    cam: { target: [ST.mon, 0.4, 0], az: -8, el: 14, dist: 40 }, lit: 'log', look: {}, scene: 'mon',
    fig: 'A device that never stops recording',
  },
  {
    kicker: '5.6', title: 'Personally identifiable information', sub: 'what is collected, and why',
    body: `
      <p class="lede"><b>Personally identifiable information</b> (PII) is information about an individual that identifies, links, relates, or describes them.</p>
      <p>Examples of PII: Social Security number, age, race, phone numbers, medical information, financial information, and biometric data (a fingerprint, a face).</p>
      <p>Much of it is collected as people use computing. <b>Search engines</b> can record and keep a history of searches, and use it to suggest websites or for targeted marketing. <b>Websites</b> can record who has viewed their pages. <b>Devices, websites, and networks</b> can collect a user’s location; programs can record where you have been, how you got there, and how long you stayed.</p>
      <p>Some of this helps the user. PII and other information placed online can be used to <b>enhance a user’s online experiences</b>, and PII stored online can <b>simplify making online purchases</b>: the address and card already filled in.</p>
      <p>Technology enables the collection, use, and exploitation of information about, by, and for individuals, groups, and institutions. The figure is a hypothetical town of ${M.TOWN} people: the next page shows how little it takes to pick one of them out.</p>`,
    cam: { target: [ST.pii + 1.8, -0.6, 0], az: -4, el: 40, dist: 44 }, lit: 'town', look: {}, scene: 'pii',
    fig: 'A town of people',
  },
  {
    kicker: '5.6', title: 'Data that adds up', sub: 'aggregation, and what cannot be deleted',
    body: `
      <p class="lede">Disparate personal data, such as <b>geolocation, cookies, and browsing history</b>, can be aggregated to create knowledge about an individual.</p>
      <p>In the figure each piece alone matches many people. ${M.CLUES[0].what[0].toUpperCase() + M.CLUES[0].what.slice(1)} (${M.CLUES[0].says}) leaves ${M.LEFT[1]} of the ${M.TOWN}; a ${M.CLUES[1].what} (${M.CLUES[1].says}) leaves ${M.LEFT[2]}; ${M.CLUES[2].what} (${M.CLUES[2].says}) leave ${M.LEFT[3]}: ${M.TOWN} ÷ ${M.CLUES.map(c => c.keep).join(' ÷ ')} = ${M.LEFT[3]}. <b>Combining</b> information posted on social media with other sources can be used to <b>deduce private information</b> about you.</p>
      <p>Information placed online can be used in ways that were not intended and may be harmful: an email may be forwarded, a post reshared, social media viewed by potential employers. <b>Once information is placed online, it is difficult to delete.</b></p>
      <p>PII can be used to <b>stalk</b> or <b>steal the identity</b> of a person, or to aid in planning other crimes. Commercial and governmental <b>curation of information</b> may be exploited if privacy and other protections are ignored.</p>`,
    cam: { target: [ST.pii + 2.4, -0.2, 0], az: -6, el: 34, dist: 46 }, lit: 'identified', look: {}, scene: 'pii',
    fig: 'Three pieces of data, one person',
  },
  {
    kicker: '5.6', title: 'Authentication', sub: 'strong passwords and multifactor',
    body: `
      <p class="lede"><b>Authentication</b> measures protect devices and information from unauthorized access. Examples: strong passwords and multifactor authentication.</p>
      <p>A <b>strong password</b> is easy for the user to remember but difficult for someone else to guess based on knowledge of that user: not a pet’s name or a birthday. Length helps too: a ${M.PW[0].what} has ${M.PW[0].sym}<sup>${M.PW[0].len}</sup> = ${n0(M.combos(M.PW[0]))} possibilities; a password of ${M.PW[1].what} has ${M.PW[1].sym}<sup>${M.PW[1].len}</sup>, more than ${n0(Math.floor(M.combos(M.PW[1]) / 1e12))} trillion.</p>
      <p><b>Multifactor authentication</b> is a method of computer access control in which a user is only granted access after successfully presenting several separate pieces of evidence, typically in at least two categories: <b>knowledge</b> (something they know), <b>possession</b> (something they have), and <b>inherence</b> (something they are).</p>
      <p>It requires at least two steps to unlock protected information, and <b>each step adds a new layer of security</b> that must be broken to gain unauthorized access. In the figure the owner (blue) passes all ${M.LAYERS.length} layers. An attacker (red) who stole the password gets through the first and is stopped at the second: it has no phone.</p>`,
    cam: { target: [ST.auth + 0.3, 0.6, 0], az: -12, el: 14, dist: 50 }, lit: 'layers', look: {}, scene: 'auth',
    fig: 'Three layers, one stolen password',
  },
  {
    kicker: '5.6', title: 'Encryption', sub: 'symmetric and public key',
    body: `
      <p class="lede"><b>Encryption</b> is the process of encoding data to prevent unauthorized access. <b>Decryption</b> is the process of decoding the data.</p>
      <p><b>Symmetric key encryption</b> involves one key for both encryption and decryption (the lower lane: a copy of the same gray key at each end). It works, but the two sides must first share the key, without anyone else getting a copy.</p>
      <p><b>Public key encryption</b> pairs a <b>public key</b> for encryption with a <b>private key</b> for decryption (the upper lane). The sender does not need the receiver’s private key to encrypt a message, but the receiver’s private key is required to decrypt it. The public key can be given to anyone, because it can only lock.</p>
      <p>On the network both boxes look alike: <code>${M.MSG.cipher}</code>, not <code>${M.MSG.plain}</code>. The mathematics that does the scrambling is outside the course and the exam; what matters is which key does what.</p>`,
    cam: { target: [ST.pk, -1.0, 0], az: -6, el: 6, dist: 50 }, lit: 'symmetric', look: { sym: 1 }, scene: 'pk',
    fig: 'Symmetric and public key encryption',
  },
  {
    kicker: '5.6', title: 'Certificate authorities', sub: 'whose key is this?',
    body: `
      <p class="lede"><b>Certificate authorities</b> issue <b>digital certificates</b> that validate the ownership of encryption keys used in secure communications.</p>
      <p>Public key encryption has a weak point: the sender must be sure the open padlock really came from the receiver. An attacker could hand out a padlock of its own, read what is locked with it, and pass the message on.</p>
      <p>A certificate authority checks who owns a public key and issues a certificate saying so. In the figure the authority’s seal travels with the public key; the sender checks the seal before using the padlock.</p>
      <p>The system is <b>based on a trust model</b>: the sender trusts the certificate because it trusts the authority that issued it.</p>`,
    cam: { target: [ST.pk, 1.4, 0], az: -8, el: 8, dist: 46 }, lit: 'ca', look: { ca: 1 }, scene: 'pk',
    fig: 'A certificate on a public key',
  },
  {
    kicker: '5.6', title: 'Malware and updates', sub: 'viruses, scanners, patches, permissions',
    body: `
      <p class="lede"><b>Malware</b> is software intended to damage a computing system or to take partial control over its operation.</p>
      <p>A <b>computer virus</b> is a malicious program that can copy itself and gain access to a computer in an unauthorized way. Viruses often <b>attach themselves to legitimate programs</b> and start running independently. In the figure one arrives with an untrustworthy free download, attaches to the ${M.PROGS[1]}, and copies itself to the ${M.PROGS.slice(2).join(', ').replace(/, (?=[^,]*$)/, ' and ')}.</p>
      <p><b>Virus and malware scanning software</b> can help protect a computing system against infection: the blue sweep finds and removes the copies.</p>
      <p><b>All real-world systems have errors or design flaws</b> that can be exploited to compromise them (the dark slots). <b>Regular software updates</b> help fix errors that could compromise a system.</p>
      <p>Users can control the <b>permissions</b> programs have for collecting user information, and should review those settings to protect their privacy: does a flashlight app need your contacts?</p>`,
    cam: { target: [ST.mal - 1, 0.6, 0], az: -6, el: 14, dist: 48 }, lit: 'virus', look: {}, scene: 'mal',
    fig: 'A virus, a scan and an update',
  },
  {
    kicker: '5.6', title: 'How unauthorized access is gained', sub: 'phishing, keylogging, rogue access points',
    body: `
      <p class="lede"><b>Phishing</b> is a technique that attempts to trick a user into providing personal information, which can then be used to access sensitive online resources such as bank accounts and emails.</p>
      <p><b>Keylogging</b> is the use of a program to record every keystroke made by a computer user in order to gain fraudulent access to passwords and other confidential information.</p>
      <p><b>Data sent over public networks can be intercepted, analyzed, and modified.</b> One way is a <b>rogue access point</b>: a wireless access point that gives unauthorized access to secure networks. In the figure it takes the café’s name, “${M.NET.name}”; the laptop joins it, and every packet passes through it, to be read and changed before it goes on.</p>
      <p>A <b>malicious link</b> can be disguised on a web page or in an email. <b>Unsolicited emails, attachments, links, and forms</b> can be used to compromise a system; they can come from unknown senders, or from known senders whose security has been compromised. <b>Untrustworthy (often free) downloads</b> from freeware or shareware sites can contain malware.</p>`,
    cam: { target: [ST.net - 0.5, 0.2, 0], az: -6, el: 10, dist: 46 }, lit: 'rogue', look: {}, scene: 'net',
    fig: 'A rogue access point',
  },
];

const pkFacts = s => { const p = M.pkAt(M.U(s, 'pk')); return p.shut > 0.5 && p.reveal < 0.5 ? M.MSG.cipher : M.MSG.plain; };
export const PLATES = {
  wire: { text: 'The network between sender and receiver. Data on it passes through machines neither of them controls.', facts: s => [['on the wire now', pkFacts(s)]] },
  ends: { text: 'The sender writes the message; the receiver is the only one meant to read it.', facts: () => [['message', M.MSG.plain]] },
  message: { text: 'The message: plaintext before it is locked and after it is opened, ciphertext in between.', facts: s => [['now', pkFacts(s)]] },
  pubkey: { text: 'The receiver’s public key: an open padlock it gives to anyone. Snapping it shut is encryption; it cannot be opened again without the private key.', facts: () => [['used for', 'encryption'], ['shared with', 'anyone']] },
  prvkey: { text: 'The receiver’s private key. It never leaves the receiver, and it is the only key that decrypts what the public key locked.', facts: () => [['used for', 'decryption'], ['shared with', 'no one']] },
  eve: { text: 'Anyone on the path can copy what passes. Without the private key they hold only ciphertext.', facts: () => [['sees', M.MSG.cipher]] },
  ca: { text: 'A certificate authority issues a digital certificate validating that this public key belongs to the receiver. The sender trusts it because it trusts the authority.', facts: () => [['issues', 'digital certificates'], ['based on', 'a trust model']] },
  symmetric: { text: 'Symmetric key encryption: one key encrypts and decrypts. Both ends need a copy, shared in advance and kept secret.', facts: () => [['keys', 'one, shared'], ['problem', 'sharing it safely first']] },
  fxfloor: { text: 'Three rings: the purpose the app was built for, changes in how people do tasks, and effects nobody anticipated.', facts: () => [['effects shown', `${M.EFFECTS.length}`]] },
  app: { text: 'A hypothetical navigation app. People created it for one purpose; its effects spread much further.', facts: () => [['purpose', M.EFFECTS[0].text]] },
  effects: { text: 'Blue tiles are beneficial, red harmful. Half-and-half tiles are one effect seen both ways, by different people or by the same person.', facts: () => M.EFFECTS.map(e => [e.text, { good: 'beneficial', bad: 'harmful', both: 'both' }[e.kind]]) },
  foreseen: { text: 'The rounds of sharing the programmer had in mind. Everything to the right is beyond its intended purpose and its control.', facts: () => [['rounds foreseen', `${S.foreseen + 1}`], ['users in them', `${M.usersThrough(S.foreseen)}`]] },
  users: { text: `Each user passes the program to ${S.fan} more: 1, 2, 4, 8 … Red users put it to uses nobody intended.`, facts: s => [['users so far', `${M.sharedAt(M.U(s, 'spread'))} of ${M.USERS}`], ['unintended uses', `${M.UNINTENDED}`]] },
  ground: { text: 'Three hypothetical places with the same number of homes and very different access.', facts: () => M.PLACES.map(p => [p.name, `${p.homes} homes`]) },
  backbone: { text: 'The network line. Homes near it can connect; homes it does not reach cannot.', facts: () => [['reaches', `${V0.name}, ${V1.name}`]] },
  newline: { text: 'A new line, built by a government or an organization: an action that narrows the divide.', facts: s => { const d = M.divideAt(M.U(s, 'divide')); return [['built', pc(d.build)], [`${V2.name} online`, `${d.valleyOn} of ${V2.homes}`]]; } },
  homes: { text: 'Blue homes are online. The divide is differing access, by income, place or other characteristics.', facts: s => { const d = M.divideAt(M.U(s, 'divide')); return [[V0.name, `${V0.on} of ${V0.homes}`], [V1.name, `${V1.on} of ${V1.homes}`], [V2.name, `${d.valleyOn} of ${V2.homes}`]]; } },
  population: { text: 'The people the model will serve: equal numbers of group A (round) and group B (square).', facts: () => [['group A', `${M.POP.a}`], ['group B', `${M.POP.b}`], ['B share', pc(M.POP_B)]] },
  training: { text: 'The data the model learns from: collected unevenly, so group B is under-represented. The bias is in the data.', facts: () => [['group A', `${M.TRAIN.a}`], ['group B', `${M.TRAIN.b}`], ['B share', pc(M.TRAIN_B)]] },
  model: { text: 'The model knows only what the training data showed it. Nothing in its code names either group.', facts: () => [['trained on', `${M.TRAIN.a + M.TRAIN.b} examples`]] },
  outputs: { text: `The model tested on ${M.TEST.n} new people from each group: blue right, red wrong.`, facts: () => [['group A right', `${M.TEST.a} of ${M.TEST.n}`], ['group B right', `${M.TEST.b} of ${M.TEST.n}`]] },
  crowdfloor: { text: 'Volunteers with their own phones: citizen scientists, most of them not scientists.', facts: () => [['volunteers', `${C.devices}`], ['reports each', `${C.each}`]] },
  project: { text: 'The project collects every report over the Internet: crowdsourcing.', facts: s => [['reports received', `${M.crowdCount(M.U(s, 'crowd'))} of ${M.CROWD_TOTAL}`]] },
  reports: { text: 'One report: a small contribution of data, sent from a volunteer’s own device.', facts: () => [['total', `${C.devices} × ${C.each} = ${M.CROWD_TOTAL}`]] },
  original: { text: 'The original work, with its creator’s name: the creator’s intellectual property.', facts: () => [['owner', 'its creator']] },
  copies: { text: 'Digital copies are perfect and nearly free. A copy that keeps the creator’s name cites it; one passed off as someone else’s is plagiarism.', facts: s => [['copies', `${M.COPIES}`], ['plagiarized', M.stripAt(M.U(s, 'ip')) > 0.5 ? `copy ${M.PLAGIARIZED + 1}` : 'none yet']] },
  pedestals: { text: 'Three legal ways to use material created by someone else. Each still calls for a citation.', facts: () => [['ways', 'Creative Commons, open source, open access']] },
  cc: { text: 'A Creative Commons license: a public copyright license that lets others share, use and build upon the work.', facts: s => [['built upon', `${M.licAt(M.U(s, 'lic')).build} times`]] },
  opensource: { text: 'Open source: a program made freely available, which may be redistributed and modified.', facts: () => [['may', 'use, modify, redistribute']] },
  openaccess: { text: 'Open access: research online, free of all restrictions on access and many restrictions on use.', facts: () => [['readers', 'anyone']] },
  device: { text: 'A hypothetical always-on home sensor: a device that collects data by continuously monitoring activities.', facts: () => [['a reading every', `${M.MON.every} s`]] },
  house: { text: 'The home the sensor watches. Its readings leave it.', facts: () => [['readings leave', 'every second']] },
  server: { text: 'Where the readings are kept, outside the home, by a company the people may never deal with directly.', facts: () => [['stores', 'every reading']] },
  log: { text: 'Every reading is stored. Small alone, together they describe the people in the home hour by hour.', facts: () => [['an hour', n0(M.PER_HOUR)], ['a day', n0(M.PER_DAY)]] },
  town: { text: `A hypothetical town of ${M.TOWN} people. Gray: ruled out by the data so far.`, facts: s => [['still matching', `${M.LEFT[M.clueCount(M.U(s, 'pii'))]}`]] },
  identified: { text: 'The one person every piece of data fits. No single piece named them.', facts: () => [['from', `${M.TOWN} people`], ['pieces of data', `${M.CLUES.length}`]] },
  clues: { text: 'Separate pieces of data, each from a different source, aggregated.', facts: () => M.CLUES.map((c, j) => [c.what, `÷ ${c.keep} → ${M.LEFT[j + 1]}`]) },
  path: { text: 'The way to a protected account, through every layer of authentication.', facts: () => [['layers', `${M.LAYERS.length}`]] },
  account: { text: 'The account: opens only after evidence from every layer.', facts: s => [['owner', M.authAt(M.U(s, 'auth')).own > 3.9 ? 'in' : 'on the way']] },
  layers: { text: 'Multifactor authentication: knowledge, possession, inherence. Each layer must be broken separately.', facts: () => M.LAYERS.map(l => [l.cat, `${l.what}: ${l.eg}`]) },
  owner: { text: 'The owner has every factor: the password, the phone, the fingerprint.', facts: () => [['factors', `${M.LAYERS.length} of ${M.LAYERS.length}`]] },
  attacker: { text: 'An attacker with a stolen password: through the first layer, stopped at the second.', facts: () => [['factors', `1 of ${M.LAYERS.length}`]] },
  shelf: { text: 'Five legitimate programs on one computer.', facts: s => [['infected now', `${M.infectedAt(M.U(s, 'mal')).filter(Boolean).length}`]] },
  flaws: { text: 'Every real-world system has errors or design flaws that can be exploited. Updates fix them.', facts: () => [['fixed by', 'regular software updates']] },
  virus: { text: 'A virus: copies itself, gains access in an unauthorized way, attaches to legitimate programs and runs on its own.', facts: s => [['programs infected', `${M.infectedAt(M.U(s, 'mal')).filter(Boolean).length} of ${M.PROGS.length}`]] },
  download: { text: 'An untrustworthy free download: a common way malware gets in.', facts: () => [['brought', 'a virus']] },
  scanner: { text: 'Virus and malware scanning software: finds infections and removes them.', facts: () => [['protects against', 'infection']] },
  laptop: { text: 'A laptop joining what looks like the café’s Wi-Fi.', facts: () => [['joined', `“${M.NET.name}”`]] },
  rogue: { text: 'A rogue access point: a wireless access point giving unauthorized access. Everything sent through it can be intercepted, analyzed and modified.', facts: () => [['name shown', `“${M.NET.name}”`]] },
  realap: { text: 'The café’s real access point, with the same name.', facts: () => [['name', `“${M.NET.name}”`]] },
  packets: { text: 'Data in transit over a public network. Unencrypted, it can be read and changed on the way.', facts: () => [['packets a loop', `${M.NET.packets}`]] },
};
