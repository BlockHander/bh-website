// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const list = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : a[0];

export const PAGES = [
  {
    kicker: 'Chapter 12', title: 'Renaissance, Reformation and exploration', sub: 'c. 1350–1650',
    body: `
      <p class="lede">After the Black Death, Europe changed fast. In the wealthy cities of Italy, artists and scholars looked back to ancient Greece and Rome for new ideas. This rebirth of learning and art is called the <b>Renaissance</b>, French for “rebirth.”</p>
      <p>New ideas spread quickly once a German goldsmith learned to print books. Printed Bibles and pamphlets helped a monk named Martin Luther split the Church in western Europe, in the <b>Reformation</b>. And European sailors, looking for a sea route to the spices of Asia, crossed the oceans and joined the two halves of the world for good.</p>
      <p>The figure shows the ${red('Italian city-states')} where the Renaissance began.</p>`,
    cam: { target: camAt('eu', 10, 47), az: 0, el: 62, dist: 48 }, lit: 'italy', look: { reform: 0, ex: 0 }, scene: 'eu',
    fig: 'Italy, where the Renaissance began',
  },
  {
    kicker: '12.1', title: 'The Italian city-states', sub: 'trade, banking and patrons',
    body: `
      <p class="lede">Italy was not one country but many independent <b>city-states</b>. Their trade with the eastern Mediterranean, helped along by the Crusades, made them some of the richest places in Europe.</p>
      <table class="data">
        ${M.CITIES.map(c => `<tr><td>${c.name}</td><td>${c.what}</td></tr>`).join('')}
      </table>
      <p>In Florence, the <b>Medici</b> family grew rich from banking. From ${M.MEDICI.cosimo}, Cosimo de’ Medici controlled the city’s government, and his grandson Lorenzo, who died in ${M.MEDICI.lorenzoDied}, was famous as a <b>patron</b>: someone who pays artists and scholars to work. Wealthy families, merchants and popes competed to fill their cities with beautiful buildings and art.</p>`,
    cam: { target: camAt('eu', 11, 44), az: 0, el: 62, dist: 32 }, lit: 'cities', look: { reform: 0, ex: 0 }, scene: 'eu',
    fig: 'The city-states of Italy',
  },
  {
    kicker: '12.2', title: 'Humanism and Renaissance art', sub: 'looking back to Greece and Rome',
    body: `
      <p class="lede">Renaissance scholars studied the writings of ancient Greece and Rome. This movement, <b>humanism</b>, valued human abilities, the study of history, poetry and philosophy, and life in this world, not only the next.</p>
      <ul class="rules">
        <li>Artists used <b>perspective</b>, making faraway things smaller so a flat painting looks deep, and studied the human body to draw it as it really is.</li>
        <li><b>Leonardo da Vinci</b> (${M.ART.leonardo[0]}–${M.ART.leonardo[1]}) painted the <i>Mona Lisa</i> and <i>The Last Supper</i>, and filled notebooks with studies of anatomy and designs for machines.</li>
        <li><b>Michelangelo</b> carved the statue <i>David</i> (${M.ART.david[0]}–${M.ART.david[1]}) and painted the ceiling of the Sistine Chapel in Rome (${M.ART.sistine[0]}–${M.ART.sistine[1]}).</li>
      </ul>
      <p>The architect <b>Filippo Brunelleschi</b> solved a problem no one else could: how to roof the huge open crossing of Florence’s cathedral. From ${M.DOME.from} to ${M.DOME.to} his workers built a dome, ring by ring, without a wooden frame to hold it up, as in the figure. It is still the largest brick dome in the world.</p>`,
    cam: { target: [ST.dome - 1.2, 2.4, 0], az: -18, el: 18, dist: 34 }, lit: 'newring', look: { reform: 0, ex: 0 }, scene: 'dome',
    fig: 'Brunelleschi’s dome, 1420–1436',
  },
  {
    kicker: '12.3', title: 'The printing press', sub: 'books for many',
    body: `
      <p class="lede">Before printing, every book in Europe was copied by hand, so books were rare and costly.</p>
      <p>In Mainz, Germany, about ${M.PRESS.year}, <b>Johannes Gutenberg</b> built a press that printed with <b>movable type</b>: small metal blocks, one for each letter, that could be set into lines, inked, printed and then used again. A press like the one in the figure could print hundreds of sheets a day.</p>
      <p>Gutenberg’s Bible, finished about ${M.PRESS.bible}, was printed in about ${M.PRESS.copies} copies. By 1500, printers were at work in more than ${M.PRESS.towns} towns across Europe.</p>
      <ul class="rules">
        <li>Books became cheaper, and more people learned to read.</li>
        <li>New ideas, maps and discoveries spread faster than ever, and scholars could check one another’s work.</li>
        <li>More books were printed in everyday languages, not only Latin.</li>
      </ul>
      <p>(Printing with carved wooden blocks, and even with movable type, had been invented much earlier in China and Korea.)</p>`,
    cam: { target: [ST.press + 0.4, 2.0, 0], az: 18, el: 16, dist: 21 }, lit: 'type', look: { reform: 0, ex: 0 }, scene: 'press',
    fig: 'Ink, press, pull',
  },
  {
    kicker: '12.4', title: 'The Reformation', sub: 'Luther, Calvin and the Catholic response',
    body: `
      <p class="lede">Many Christians were unhappy with the wealth of Church leaders and with the sale of <b>indulgences</b>, payments the Church said could shorten the punishment of sins after death.</p>
      <p>In ${M.THESES}, a German monk, <b>Martin Luther</b>, wrote his <b>Ninety-five Theses</b> against such practices in Wittenberg. Printed copies spread across Germany in weeks. Luther taught that people are saved by faith in God, not by good deeds or payments, and that the Bible, not the pope, was the final authority. He refused to take back his words in ${M.WORMS}, and translated the Bible into German.</p>
      <ul class="rules">
        <li>Followers of Luther and of others who broke away were called <b>Protestants</b>. ${red('Lutheran')} churches spread across northern Germany and Scandinavia.</li>
        <li>In Geneva, <b>John Calvin</b> led a strict ${blue('Reformed')} church that spread to Switzerland, the Netherlands and Scotland.</li>
        <li>In England, Henry VIII broke with the pope and made himself head of the Church of England in ${M.SUPREMACY} (gray).</li>
      </ul>
      <p>The Catholic Church answered with its own reforms, the <b>Catholic Reformation</b>. The new Jesuit order (${M.JESUITS}) opened schools and sent missionaries worldwide, and the <b>Council of Trent</b> (${M.TRENT[0]}–${M.TRENT[1]}) ended abuses while keeping Catholic teachings. Southern Europe stayed Catholic, and wars of religion followed for a century.</p>`,
    cam: { target: camAt('eu', 10, 52), az: 0, el: 62, dist: 54 }, lit: 'lutheran', look: { reform: 1, ex: 0 }, scene: 'reform',
    fig: 'Europe’s churches, by about 1600',
  },
  {
    kicker: '12.5', title: 'Voyages of exploration', sub: 'sea routes round the world',
    body: `
      <p class="lede">Spices, silk and other goods from Asia reached Europe through many middlemen, and every one raised the price. Portugal and Spain wanted to sail straight to Asia.</p>
      <p>New tools made long voyages possible: the <b>caravel</b>, a small, fast ship that could sail against the wind; the magnetic <b>compass</b>; and the <b>astrolabe</b>, for finding latitude from the Sun and stars. Explorers sailed for gold, for glory, and to spread Christianity.</p>
      <table class="data">
        <tr><th>who</th><th>when</th><th>for</th><th>what</th></tr>
        ${M.VOY.map(v => `<tr><td>${v.who}</td><td>${v.years}</td><td>${v.flag}</td><td>${v.what}</td></tr>`).join('')}
      </table>
      <p>Of the about ${M.MAGELLAN.crew[0]} men who set out with Magellan, only ${M.MAGELLAN.crew[1]} came home on the last ship; Magellan himself was killed in the Philippines in ${M.MAGELLAN.killed}. Long before, from ${M.ZHENG[0]} to ${M.ZHENG[1]}, the Chinese admiral <b>Zheng He</b> had led huge fleets as far as East Africa, but China then stopped the voyages.</p>`,
    cam: { target: camAt('world', 10, 5), az: 0, el: 62, dist: 66 }, lit: 'voyages', look: { reform: 0, ex: 0 }, scene: 'world',
    fig: 'Four voyages, 1487–1522',
  },
  {
    kicker: '12.6', title: 'The Columbian Exchange', sub: 'two worlds joined',
    body: `
      <p class="lede">After 1492, plants, animals, people and diseases crossed the Atlantic in both directions. Historians call this the <b>Columbian Exchange</b>.</p>
      <table class="data">
        <tr><th>${red('to the Americas')}</th><td>${list(M.TO_AMERICAS)}</td></tr>
        <tr><th>${blue('to Europe, Africa and Asia')}</th><td>${list(M.TO_EUROPE)}</td></tr>
      </table>
      <ul class="rules">
        <li>Potatoes and maize fed growing populations in Europe, Africa and Asia.</li>
        <li>Horses and cattle changed life on the plains of the Americas.</li>
        <li>Diseases such as smallpox, to which Native Americans had no immunity, killed a huge share of the people of the Americas, in many places most of them.</li>
        <li>Europeans set up sugar plantations and forced enslaved Africans to work on them, beginning the Atlantic slave trade on a vast scale.</li>
      </ul>`,
    cam: { target: camAt('world', -40, 25), az: 0, el: 62, dist: 40 }, lit: 'exchange', look: { reform: 0, ex: 1 }, scene: 'exchange',
    fig: 'Across the Atlantic, both ways',
  },
  {
    kicker: '12.7', title: 'A new view of the universe', sub: 'the Scientific Revolution begins',
    body: `
      <p class="lede">For centuries, most Europeans accepted the ancient view that the Earth sat still at the center of the universe, with the Sun and planets circling it.</p>
      <p>In ${M.COPERNICUS}, the Polish astronomer <b>Nicolaus Copernicus</b> published a book arguing that the ${red('Sun')} is at the center and the ${blue('Earth')} is one of the planets that circle it.</p>
      <p>In ${M.GALILEO.telescope}, the Italian scientist <b>Galileo Galilei</b> built a telescope and turned it to the sky. In ${M.GALILEO.moons} he saw four moons circling Jupiter: proof that not everything goes around the Earth. Because he argued for Copernicus’s view, the Church put him on trial in ${M.GALILEO.trial} and made him take it back.</p>
      <p>Scientists like Copernicus and Galileo trusted observation and experiment over old authorities. That approach, the <b>scientific method</b>, began the Scientific Revolution, and with the Renaissance, the Reformation and the voyages, it marks the start of the modern world.</p>`,
    cam: { target: [ST.sky, 0, 0], az: 0, el: 48, dist: 38 }, lit: 'sun', look: { reform: 0, ex: 0 }, scene: 'sky',
    fig: 'The Sun at the center',
  },
];

export const PLATES = {
  euland: { text: 'Europe in the Renaissance and the Reformation.', facts: () => [] },
  italy: { text: 'The Italian city-states, rich from trade and banking.', facts: () => [] },
  cities: { text: 'The great cities of the Italian Renaissance.', facts: () => M.CITIES.map(c => [c.name, c.what]) },
  lutheran: { text: 'Lutheran churches, spreading from Wittenberg.', facts: s => { const e = M.refEvent(s.c); return [['year', `${Math.round(M.refYear(s.c))}`], ['latest', e ? e[1] : 'before Luther']]; } },
  reformed: { text: 'Reformed (Calvinist) churches, spreading from Geneva.', facts: () => [['Calvin leads Geneva', `${M.CALVIN}`]] },
  anglican: { text: 'The Church of England, separate from Rome since Henry VIII.', facts: () => [['Act of Supremacy', `${M.SUPREMACY}`]] },
  reformers: { text: 'Wittenberg, Geneva and Trent.', facts: () => [['Ninety-five Theses', `${M.THESES}`], ['Council of Trent', `${M.TRENT[0]}–${M.TRENT[1]}`]] },
  mainz: { text: 'Mainz, where Gutenberg printed his Bible.', facts: () => [['press', `about ${M.PRESS.year}`]] },
  cathedral: { text: 'Florence Cathedral, whose great crossing stood open for decades.', facts: () => [] },
  dome: { text: 'Brunelleschi’s dome, built ring by ring with no wooden frame beneath it.', facts: s => [['year', `${Math.floor(M.domeYear(s.c))}`], ['rings laid (model)', `${Math.floor(M.ringsUp(s.c) + 1e-6)} of ${M.DOME.rings}`]] },
  newring: { text: 'The ring being laid. Once closed, each ring held itself up.', facts: s => [['year', `${Math.floor(M.domeYear(s.c))}`]] },
  lantern: { text: 'The lantern on top, added after the dome itself was finished.', facts: () => [] },
  frame: { text: 'A wooden screw press: turning the bar screws the platen down onto the paper.', facts: () => [] },
  type: { text: 'Movable type: metal letters set in lines, inked, printed, then reused.', facts: () => [] },
  sheets: { text: 'Printed sheets, stacked to be folded and bound.', facts: s => [['this run', `${M.sheetsDone(s.c)} sheets`], ['Gutenberg Bibles', `about ${M.PRESS.copies}`]] },
  worldland: { text: 'The world, as the voyages linked it.', facts: () => [] },
  voyages: { text: 'The voyage under way.', facts: s => { const v = M.VOY[M.voyNow(s.c)]; return [['who', v.who], ['when', v.years], ['for', v.flag], ['what', v.what]]; } },
  oldroutes: { text: 'The voyages already made.', facts: () => [] },
  exchange: { text: 'The Columbian Exchange across the Atlantic.', facts: () => [] },
  westward: { text: 'Carried to the Americas.', facts: () => [['goods', M.TO_AMERICAS.join(', ')]] },
  eastward: { text: 'Carried from the Americas.', facts: () => [['goods', M.TO_EUROPE.join(', ')]] },
  sun: { text: 'The Sun at the center, as Copernicus proposed.', facts: () => [['Copernicus’s book', `${M.COPERNICUS}`]] },
  orbits: { text: 'The planets’ paths round the Sun (not to scale).', facts: () => [] },
  planets: { text: 'The planets known before the telescope.', facts: () => [['planets', M.PLANETS.map(p => p[0]).join(', ')]] },
  earth: { text: 'The Earth: one planet among the others.', facts: () => [] },
  jupiter: { text: 'Jupiter’s four largest moons, which Galileo saw.', facts: () => [['seen', `${M.GALILEO.moons}`]] },
};
