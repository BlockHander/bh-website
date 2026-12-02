// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const k = n => n.toLocaleString('en-US');
const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const MAP = { target: NP(-97, 38), az: 0, el: 58, dist: 78 };

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "La expansión hacia el oeste y las reformas", sub: '1820–1860',
    body: `
      <p class="lede">Entre 1783 y 1853, Estados Unidos creció del Atlántico al Pacífico.</p>
      <p>Mira el mapa: cada nueva pieza se eleva en rojo al sumarse y luego se une al resto en azul.</p>
      <table class="data"><tr><th>año</th><th>territorio</th><th>cómo</th></tr>${M.ACQ.map(([, n, y, h]) => row(y, n, h)).join('')}</table>
      <p>El crecimiento tuvo un costo: las naciones nativas fueron expulsadas de sus tierras y se libró una guerra con México. Al mismo tiempo, los estadounidenses construyeron canales, fábricas y ferrocarriles, y los reformadores trabajaron para cambiar la sociedad misma.</p>`,
    cam: MAP, lit: 'louisiana', look: {}, scene: 'grow',
    fig: "Estados Unidos crece, 1783–1853",
  },
  {
    kicker: '7.1', title: "Jackson y la Expulsión de los Indígenas", sub: "el Sendero de las Lágrimas",
    body: `
      <p class="lede">Andrew Jackson, elegido en 1828, fue el primer presidente del Oeste, un héroe para los granjeros y trabajadores blancos comunes. Para las naciones indígenas del sureste, fue un desastre.</p>
      <p>Los cheroquis, creeks, choctaws, chickasaws y seminolas tenían tierras que querían los colonos y los plantadores de algodón. Los cheroquis tenían una lengua escrita, un periódico y una constitución, y acudieron a los tribunales. En <b>Worcester v. Georgia</b> (${M.REMOVAL.worcester}), la Corte Suprema resolvió que las leyes de Georgia no tenían validez en la Nación Cheroqui. Jackson no hizo cumplir el fallo.</p>
      <p>La <b>Ley de Expulsión de los Indígenas</b> (Indian Removal Act, ${M.REMOVAL.act}) permitió al presidente cambiar tierras en el Oeste por las tierras de origen de esas naciones. En ${M.REMOVAL.trail}, los soldados sacaron a la fuerza de sus hogares a unos ${k(M.REMOVAL.removed)} cheroquis, los llevaron a campamentos y luego al oeste, al <b>Territorio Indio</b>, en el actual Oklahoma. Los historiadores calculan que unos ${k(M.REMOVAL.died)} murieron de enfermedad, frío y hambre. Los cheroquis lo llaman el <b>Sendero de las Lágrimas</b> (Trail of Tears).</p>`,
    cam: { target: NP(-89, 36), az: 0, el: 58, dist: 46 }, lit: 'trail', look: { trail: 1 }, scene: 'grow',
    fig: "El Sendero de las Lágrimas, 1838–1839",
  },
  {
    kicker: '7.2', title: "Destino Manifiesto", sub: "Texas y Oregón",
    body: `
      <p class="lede">En 1845, un editor de periódico, John O’Sullivan, escribió que era el “destino manifiesto” de Estados Unidos extenderse por todo el continente. Muchos estadounidenses lo creyeron.</p>
      <p><b>Texas.</b> Los estadounidenses se habían establecido en el Texas mexicano, y muchos llevaron personas esclavizadas. En ${M.WAR.alamo} se rebelaron; tras perder El Álamo, ganaron la independencia en San Jacinto. La República de Texas se unió a Estados Unidos en 1845.</p>
      <p><b>Oregón.</b> Miles de familias recorrieron el <b>Camino de Oregón</b>, unos cinco meses en carreta, para cultivar la tierra en el noroeste. Gran Bretaña y Estados Unidos habían compartido el territorio de Oregón; en 1846 lo dividieron en el paralelo 49.</p>
      <p>Para quienes creían en él, el Destino Manifiesto significaba extender la democracia. Para los mexicanos y las naciones nativas, significaba perder su tierra.</p>`,
    cam: MAP, lit: 'texas', look: { tx: 1, or: 1 }, scene: 'grow',
    fig: "Texas (1845) y Oregón (1846)",
  },
  {
    kicker: '7.3', title: "La guerra con México y el oro", sub: `${M.WAR.from}–${M.WAR.ca}`,
    body: `
      <p class="lede">México nunca había aceptado la independencia de Texas, y las dos naciones no estaban de acuerdo sobre su frontera.</p>
      <p>En ${M.WAR.from}, tras combates a lo largo del río Bravo, Estados Unidos declaró la guerra. Los ejércitos estadounidenses tomaron California y Nuevo México y capturaron la Ciudad de México. Algunos estadounidenses, como el joven Abraham Lincoln, se opusieron a la guerra por considerarla una excusa para apoderarse de tierras.</p>
      <p>En el <b>Tratado de Guadalupe Hidalgo</b> (${M.WAR.treaty}), México cedió la <b>Cesión Mexicana</b>: California, Nevada, Utah y partes de otros cuatro estados. Estados Unidos pagó $${M.WAR.paid} millones. Contando Texas, México perdió cerca de la mitad de su territorio. En 1853, Estados Unidos compró una franja del sur de Arizona y Nuevo México, la <b>Compra de Gadsden</b>, por $${M.WAR.gadsden} millones.</p>
      <p>Días antes del tratado, el ${M.WAR.gold}, se encontró oro en el molino de Sutter, en California. En la <b>fiebre del oro</b> de 1849, decenas de miles de personas llegaron de todo el mundo. California se convirtió en estado en ${M.WAR.ca}, lo que planteó una pregunta que dividiría a la nación: ¿permitirían las nuevas tierras la esclavitud?</p>`,
    cam: MAP, lit: 'cession', look: { mc: 1 }, scene: 'grow',
    fig: "La Cesión Mexicana y la Compra de Gadsden",
  },
  {
    kicker: '7.4', title: "Canales, fábricas y ferrocarriles", sub: "una economía de mercado",
    body: `
      <p class="lede">Las nuevas formas de mover mercancías y de fabricarlas cambiaron cómo vivían y trabajaban los estadounidenses.</p>
      <p><b>El Canal Erie</b> se inauguró el ${M.ERIE.opened}. Cruzaba el estado de Nueva York por ${M.ERIE.miles} millas, del río Hudson al lago Erie, y subía unos ${M.ERIE.rise} pies a través de ${M.ERIE.locks} esclusas, de unos ${M.perLock().toFixed(1)} pies cada una. El costo de enviar mercancías entre los Grandes Lagos y la ciudad de Nueva York bajó mucho, y Nueva York se convirtió en el puerto más grande del país. La figura muestra cómo funciona una esclusa: el bote entra, se cierran las compuertas, el agua llena la esclusa y el bote sube al siguiente nivel.</p>
      <p><b>Fábricas.</b> En Lowell, Massachusetts, las fábricas textiles contrataron a mujeres jóvenes de familias granjeras, las “mill girls” (muchachas de las fábricas), para manejar las máquinas de hilar y tejer. En el Norte, más personas trabajaban por un salario.</p>
      <p>Los <b>ferrocarriles</b> se extendieron rápido; en 1860, Estados Unidos tenía unas ${k(M.RAIL.miles1860)} millas de vías, la mayoría en el Norte.</p>
      <p>Los <b>inmigrantes</b> ocuparon los nuevos empleos, muchos de ellos irlandeses que huían de la hambruna de finales de la década de 1840 y alemanes que huían de tiempos difíciles y revoluciones fracasadas.</p>`,
    cam: { target: [ST.canal, 2.0, 0.5], az: 0, el: 16, dist: 50 }, lit: 'boat', look: {}, scene: 'canal',
    fig: "Esclusas del Canal Erie",
  },
  {
    kicker: '7.5', title: "Una era de reformas", sub: "abolición, derechos de las mujeres y más",
    body: `
      <p class="lede">Un renacimiento religioso, el <b>Segundo Gran Despertar</b>, enseñó que las personas podían mejorarse a sí mismas y mejorar su sociedad. Muchos estadounidenses se propusieron arreglar lo que veían mal.</p>
      <table class="data"><tr><th>reforma</th><th>líderes y metas</th></tr>${M.REFORMS.map(([a, b]) => row(a, b)).join('')}</table>
      <p>Los <b>abolicionistas</b> exigían el fin de la esclavitud. En ${M.LIBERATOR}, William Lloyd Garrison empezó su periódico, <i>The Liberator</i>. Frederick Douglass, quien había escapado de la esclavitud, se volvió su orador más poderoso. Harriet Tubman guió a personas esclavizadas hacia la libertad por el Ferrocarril Subterráneo.</p>
      <p>Las mujeres del movimiento abolicionista notaron que ellas también carecían de derechos. El ${M.SENECA.dates}, unas 300 personas se reunieron en <b>Seneca Falls</b>, Nueva York. Elizabeth Cady Stanton escribió una <b>Declaración de Sentimientos</b> (Declaration of Sentiments) siguiendo el modelo de la Declaración de Independencia:</p>
      <blockquote>“${M.SENTIMENTS}.”</blockquote>
      <p>Exigía derechos para las mujeres, incluido el voto. La firmaron ${M.SIGNERS} personas: ${M.SENECA.women} mujeres y ${M.SENECA.men} hombres, entre ellos Frederick Douglass.</p>`,
    cam: { target: [ST.seneca, 3.2, 0], az: 0, el: 8, dist: 44 }, lit: 'women', look: {}, scene: 'seneca',
    fig: "La Declaración de Sentimientos, 1848",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const acq = ([key, name, year, how]) => [key, { text: `${name} (${year}): ${how}.`, facts: () => [['added', `${year}`]] }];
export const PLATES = {
  land: { text: "América del Norte como relieve de papel, dibujada con las líneas de los estados actuales.", facts: s => [['year', `${Math.floor(M.growYear(s.c))}`]] },
  ...Object.fromEntries(M.ACQ.map(acq)),
  territory: { text: "Territorio Indio, el actual Oklahoma: adonde se envió a las naciones expulsadas.", facts: () => [] },
  trail: { text: "El Sendero de las Lágrimas: los cheroquis obligados a ir al oeste en 1838–1839.", facts: s => [['removed', `about ${k(M.REMOVAL.removed)}`], ['died', `about ${k(M.REMOVAL.died)}`], ['now', M.stepOfTrail(s.c)]] },
  canal: { text: "El Canal Erie, del río Hudson al lago Erie.", facts: () => [['opened', M.ERIE.opened], ['length', `${M.ERIE.miles} miles`], ['locks', `${M.ERIE.locks}`], ['rise', `unos ${M.ERIE.rise} pies`]] },
  locks: { text: "Una esclusa: una cámara con compuertas en cada extremo. Se llena de agua para subir un bote, o se vacía para bajarlo.", facts: () => [["altura que sube cada esclusa", `unos ${M.perLock().toFixed(1)} pies`]] },
  boat: { text: "Un bote de canal, jalado por mulas o caballos que caminan por el camino de sirga.", facts: s => [['lock', `${Math.min(M.STEPS_DRAWN, Math.floor(M.boatAt(s.c)) + 1)} de ${M.STEPS_DRAWN} dibujadas`]] },
  sentiments: { text: "La Declaración de Sentimientos, escrita sobre todo por Elizabeth Cady Stanton.", facts: () => [['signed', M.SENECA.dates]] },
  women: { text: "Las mujeres que firmaron la Declaración de Sentimientos.", facts: s => [["firmado hasta ahora", `${Math.min(M.signedN(s.c), M.SENECA.women)} of ${M.SENECA.women}`]] },
  men: { text: "Los hombres que firmaron, listados aparte, entre ellos Frederick Douglass.", facts: s => [["firmado hasta ahora", `${Math.max(0, M.signedN(s.c) - M.SENECA.women)} of ${M.SENECA.men}`]] },
};
