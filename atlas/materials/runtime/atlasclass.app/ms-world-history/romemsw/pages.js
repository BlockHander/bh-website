// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, yr = M.yr, span = M.span;

export const PAGES = [
  {
    kicker: 'Chapter 8', title: 'Ancient Rome', sub: 'from one city to an empire',
    body: `
      <p class="lede">Rome began as a small town of farmers on seven hills beside the Tiber River, in the middle of the Italian peninsula. Roman legend says the twins Romulus and Remus founded it in ${yr(M.FOUNDED)}.</p>
      <p>Italy’s position helped it grow. The peninsula sits in the middle of the Mediterranean Sea, with good farmland, and the Alps to the north gave some protection. Rome learned from its neighbors: the Etruscans to the north, who ruled it for a time, and the Greek colonies to the south.</p>
      <p>Over the next centuries Rome went from a city ruled by kings, to a <b>republic</b>, to an <b>empire</b> that ringed the Mediterranean, which Romans called <i>mare nostrum</i>, “our sea.” The figure shows Roman land, in <span style="color:var(--red)">red</span>, growing until it was largest, in ${yr(M.GROW.to)}.</p>`,
    cam: { target: camAt('map', 18, 40), az: 0, el: 62, dist: 64 }, lit: 'rome', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'map',
    fig: 'Rome’s lands grow',
  },
  {
    kicker: '8.1', title: 'The Roman Republic', sub: 'power shared and checked',
    body: `
      <p class="lede">In ${yr(M.REPUBLIC)} the Romans drove out their last king and set up a <b>republic</b>, a government in which citizens elect leaders to rule for them.</p>
      <ul class="rules">
        <li>Two <b>consuls</b>, elected for one year, led the government and the army. Each could block the other with a <b>veto</b> (Latin for “I forbid”), so neither could become a king.</li>
        <li>The <b>Senate</b>, about ${M.SENATE} members who served for life, advised the consuls and controlled spending. In an emergency, a <b>dictator</b> could be given full power for up to six months.</li>
        <li>Citizens voted in <b>assemblies</b>. At first the <b>patricians</b>, the old noble families, held the offices. The <b>plebeians</b>, ordinary citizens, fought for a voice and won their own officials, the <b>tribunes</b> (from ${yr(M.TRIBUNES)}), who could veto laws that hurt them.</li>
        <li>About ${yr(M.TABLES)}, Rome’s laws were written on <b>Twelve Tables</b> and set up in the Forum, so everyone could know them.</li>
      </ul>
      <p>Checks and balances, a Senate, vetoes and written laws: the writers of the United States Constitution studied the Roman Republic.</p>`,
    cam: { target: [ST.gov + 1, 0.6, -0.6], az: 0, el: 30, dist: 40 }, lit: 'consuls', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'gov',
    fig: 'Consuls, Senate, tribunes and the Twelve Tables',
  },
  {
    kicker: '8.2', title: 'Rome expands', sub: 'the Punic Wars',
    body: `
      <p class="lede">By ${yr(M.PUNIC[0][0])}, Rome ruled most of Italy. It made defeated peoples allies, and sometimes citizens, and its army of trained citizen-soldiers, the <b>legions</b>, kept winning.</p>
      <p>Rome’s great rival was <b>Carthage</b>, a trading city in North Africa. They fought three <b>Punic Wars</b>:</p>
      <ul class="rules">
        <li>${span(...M.PUNIC[0])}: Rome built a navy and won the island of Sicily.</li>
        <li>${span(...M.PUNIC[1])}: the Carthaginian general <b>Hannibal</b> marched from Spain over the Alps with his army and war elephants, as in the figure, and crushed the Romans at Cannae in ${yr(-216)}. But Rome would not give up. A Roman army attacked Carthage itself, and Scipio defeated Hannibal at Zama in ${yr(-202)}.</li>
        <li>${span(...M.PUNIC[2])}: Rome destroyed Carthage completely.</li>
      </ul>
      <p>In the same years Rome conquered Greece and much of Spain. Wealth and enslaved captives poured in, but small farmers lost their land to rich owners, and the gap between rich and poor grew.</p>`,
    cam: { target: camAt('map', 8, 41), az: 0, el: 62, dist: 40 }, lit: 'hannibal', look: { hannibal: 1, paul: 0, emp: 0 }, scene: 'hannibal',
    fig: 'Hannibal crosses the Alps',
  },
  {
    kicker: '8.3', title: 'From republic to empire', sub: 'Julius Caesar and Augustus',
    body: `
      <p class="lede">In the first century BCE, Roman generals with armies loyal to them fought civil wars for power.</p>
      <ul class="rules">
        <li><b>Julius Caesar</b> conquered Gaul (today’s France) and in ${yr(M.GOV.rubicon)} led his army across the Rubicon River into Italy, starting a civil war. He won and was named dictator for life.</li>
        <li>Senators who feared he would make himself king stabbed him to death on March 15, ${yr(M.GOV.caesar)}, the Ides of March.</li>
        <li>His adopted heir, Octavian, defeated his rivals Mark Antony and Cleopatra at Actium in ${yr(M.GOV.actium)}. In ${yr(M.GOV.augustus[0])} the Senate gave him the title <b>Augustus</b>, “the revered one.”</li>
      </ul>
      <p>Augustus kept the Senate and the consuls, but he controlled the army and made the decisions: he was Rome’s first <b>emperor</b>. He ruled until ${yr(M.GOV.augustus[1])}. The figure shows the change: the old offices remain, but one man stands above them.</p>`,
    cam: { target: [ST.gov, 1.0, -1.2], az: 0, el: 30, dist: 40 }, lit: 'emperor', look: { hannibal: 0, paul: 0, emp: 1 }, scene: 'emp',
    fig: 'One man above the Republic',
  },
  {
    kicker: '8.4', title: 'The Pax Romana', sub: 'roads, aqueducts and arches',
    body: `
      <p class="lede">From Augustus to the death of the emperor Marcus Aurelius, about ${span(...M.ENG.pax)}, the empire had about 200 years of peace and order, the <b>Pax Romana</b> (“Roman peace”). Trade grew, and one set of laws and one currency held the empire together.</p>
      <ul class="rules">
        <li><b>Roads</b>: about ${k(M.ENG.roads)} km of main roads, built in layers, linked the empire, carrying armies, traders and news.</li>
        <li><b>Aqueducts</b>: stone channels and bridges carried water downhill, by gravity, from springs and rivers to cities. ${M.ENG.aqueducts} served the city of Rome.</li>
        <li><b>Arches</b> carry heavy loads: wedge-shaped stones press against each other, locked by the <b>keystone</b> at the top, as in the figure. Arches, vaults and domes let Romans build huge buildings, with a strong Roman <b>concrete</b>.</li>
        <li>The <b>Colosseum</b>, opened in ${yr(M.ENG.colosseum)}, held about ${k(M.ENG.crowd)} people. The <b>Pantheon</b>’s concrete dome, about ${M.ENG.pantheon} m across, still stands.</li>
      </ul>
      <p>Rome’s language, <b>Latin</b>, grew into Italian, Spanish, French, Portuguese and Romanian, and gave English thousands of words.</p>`,
    cam: { target: [ST.eng - 1.5, 1.6, 0.8], az: 0, el: 22, dist: 46 }, lit: 'keystone', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'eng',
    fig: 'Arch, aqueduct and road',
  },
  {
    kicker: '8.5', title: 'The rise of Christianity', sub: 'from Judea to the whole empire',
    body: `
      <p class="lede">Christianity began with <b>Jesus</b> of Nazareth, a Jewish teacher in the Roman province of Judea. He taught love of God and of one’s neighbor, and forgiveness. About ${yr(M.FAITH.jesus[1])}, the Roman governor had him crucified. His followers believed he rose from the dead and was the Messiah, or Christ.</p>
      <ul class="rules">
        <li>The apostle <b>Paul</b> traveled through the eastern empire, about ${span(...M.PAUL.years)}, founding churches and writing letters to them, and was taken to Rome as a prisoner. Roman roads and the peace made this travel possible.</li>
        <li>Because Christians would not worship the Roman gods or the emperor, some emperors persecuted them, starting with Nero in ${yr(M.FAITH.nero)}.</li>
        <li>The emperor <b>Constantine</b> became a Christian. His <b>Edict of Milan</b> (${yr(M.FAITH.milan)}) allowed Christians to worship freely. In ${yr(M.FAITH.official)} Christianity became the empire’s official religion.</li>
      </ul>
      <p>The church organized itself like the empire, with the bishop of Rome, later called the <b>pope</b>, as its leader in the west.</p>`,
    cam: { target: camAt('map', 25, 37.5), az: 0, el: 62, dist: 42 }, lit: 'paul', look: { hannibal: 0, paul: 1, emp: 0 }, scene: 'paul',
    fig: 'Paul’s journeys',
  },
  {
    kicker: '8.6', title: 'The fall of Rome, and Byzantium', sub: 'the west falls; the east goes on',
    body: `
      <p class="lede">After ${M.ENG.pax[1]} CE the empire weakened. In one crisis (${span(...M.FALL.crisis)}) more than 20 emperors ruled in about 50 years, most of them killed.</p>
      <ul class="rules">
        <li><b>Inside</b>: rising prices, heavy taxes, corrupt officials, and an empire too big to defend.</li>
        <li><b>Outside</b>: Germanic peoples such as the Goths and Vandals, pushed by the Huns from Asia, crossed the borders.</li>
      </ul>
      <p>Constantine built a new capital, <b>Constantinople</b>, dedicated in ${yr(M.FALL.constantinople)}. In ${yr(M.FALL.split)} the empire split for good into west and east. The Visigoths sacked Rome in ${yr(M.FALL.sacks[0])} and the Vandals in ${yr(M.FALL.sacks[1])}. In ${yr(M.FALL.end)} a Germanic general deposed the last western emperor: historians often call this the <b>fall of Rome</b>.</p>
      <p>The eastern empire, later called the <b>Byzantine Empire</b>, lasted almost 1,000 more years, until ${M.FALL.last} CE. Its emperor <b>Justinian</b> (ruled ${span(...M.FALL.justinian)}) won back Italy and North Africa, built the great church of Hagia Sophia, and had Rome’s laws collected into <b>Justinian’s Code</b>, the basis of law in much of Europe today.</p>`,
    cam: { target: camAt('fall', 18, 40), az: 0, el: 62, dist: 64 }, lit: 'east', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'fall',
    fig: 'West and east',
  },
];

export const PLATES = {
  mapland: { text: 'The Mediterranean world, with Italy at its center.', facts: () => [] },
  rome: { text: 'Land ruled by Rome, growing as the years pass.', facts: s => { const y = M.growYear(s.c); return [['year', yr(y)], ['Rome is', M.eraOf(y) === 'kings' ? 'ruled by kings' : `a ${M.eraOf(y).toLowerCase()}`]]; } },
  hannibal: { text: 'Hannibal’s march from Spain, over the Alps, into Italy.', facts: () => [['set out', yr(M.HANNIBAL.from)], ['Cannae', yr(-216)]] },
  paul: { text: 'Paul’s journeys, and his voyage to Rome as a prisoner.', facts: () => [['journeys', `about ${span(...M.PAUL.years)}`]] },
  places: { text: 'Cities and battlefields of the page.', facts: () => [] },
  consuls: { text: 'Two consuls, elected each year to lead the government and army. Each could veto the other.', facts: () => [['consuls', `${M.GOV.consuls}`], ['term', `${M.GOV.term} year`]] },
  senate: { text: 'The Senate: about 300 members, serving for life, who advised the consuls and controlled spending.', facts: () => [['members', `about ${M.SENATE}`]] },
  people: { text: 'The citizens: patricians and plebeians, who voted in the assemblies.', facts: () => [] },
  tribunes: { text: 'Tribunes, elected by the plebeians to protect them, with the power to veto.', facts: () => [['from', yr(M.TRIBUNES)]] },
  tables: { text: 'The Twelve Tables: Rome’s first written laws, set up in the Forum for all to see.', facts: s => [['written', `about ${yr(M.TABLES)}`], ['table shown', `${M.TABLET(s.c) + 1} of 12`]] },
  emperor: { text: 'The emperor: from Augustus on, one man held the real power.', facts: () => [['Augustus', span(...M.GOV.augustus)]] },
  arch: { text: 'An arch: wedge-shaped stones push on each other and carry the weight down into the piers.', facts: s => [['now', M.archStep(s.c)]] },
  keystone: { text: 'The keystone, set last at the top, locks the arch so it holds without the frame.', facts: () => [] },
  frame: { text: 'A wooden frame held the stones until the keystone was in.', facts: () => [] },
  aqueduct: { text: 'An aqueduct: arches carry a channel that slopes gently downhill to a city.', facts: () => [['aqueducts to Rome', `${M.ENG.aqueducts}`]] },
  water: { text: 'Water moved by gravity alone, downhill all the way.', facts: () => [] },
  road: { text: 'A Roman road in layers: packed earth, large stones, gravel and lime, and paving stones on top.', facts: () => [['main roads', `about ${k(M.ENG.roads)} km`]] },
  fallland: { text: 'The empire divided, from 395 CE.', facts: () => [] },
  west: { text: 'The Western Roman Empire, overrun by Germanic peoples in the 400s CE.', facts: s => { const y = M.fallYear(s.c); return [['year', yr(y)], ['latest', M.fallEvent(y)]]; } },
  east: { text: 'The Eastern Roman, or Byzantine, Empire, ruled from Constantinople.', facts: s => { const y = M.fallYear(s.c); return [['year', yr(y)], ['lasted until', `${M.FALL.last} CE`]]; } },
  capitals: { text: 'Rome, and Constantinople, the new capital in the east.', facts: () => [['Constantinople dedicated', yr(M.FALL.constantinople)]] },
};
