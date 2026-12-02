// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const share = y => M.LANDSHARE.find(r => r[0] === y)[1];
const pctYes = k => (100 * M.PLEBISCITE[k].yes / (M.PLEBISCITE[k].yes + M.PLEBISCITE[k].no)).toFixed(1);
const lang = k => M.ahPct(k).toFixed(1);
const idea = k => M.IDEAS.find(d => d.key === k);
const ans = k => M.ANSWERS.find(a => a.key === k);

export const PAGES = [
  {
    kicker: "Unidad 7", title: "Perspectivas del siglo 19 y desarrollos políticos", sub: `c. ${M.UNIT.from}–${M.UNIT.to}`,
    body: `
      <p class="lede">Entre el Congreso de Viena, en ${M.UNIT.from}, y los disparos de Sarajevo, en ${M.UNIT.to}, Europa fue rehecha sobre todo por una idea: la <b>nación</b>. El nacionalismo unió a Italia y Alemania, dividió las tierras de los Habsburgo y del Imperio otomano, alimentó una carrera armamentista y una carrera por los imperios, y puso a las grandes potencias en dos campos armados.</p>
      <p>La unidad tiene tres hilos. Primero, la <b>política</b>: el orden conservador construido en Viena y vigilado por el <b>Concierto de Europa</b> se derrumbó después de ${M.CRIMEA.to}, y una nueva generación de líderes conservadores, Napoleón III, Cavour y Bismarck, aprovechó el nacionalismo para construir Estados fuertes; la nueva Alemania cambió entonces el equilibrio de poder, y las alianzas de Europa se endurecieron hasta formar los bloques que fueron a la guerra en 1914. Segundo, el <b>imperio</b>: la Europa industrial usó nuevas armas, barcos de vapor y medicina para conquistar casi toda África y buena parte de Asia, y sus rivalidades en el exterior volvieron a casa como crisis diplomáticas. Tercero, las <b>ideas y las artes</b>: después de 1848 Europa se volcó hacia el realismo y la ciencia, entre ellas la teoría de la evolución de Darwin; hacia 1900, pensadores, científicos y artistas habían empezado a dudar de que la razón y el conocimiento objetivo pudieran explicar el mundo.</p>
      <table class="data">
        <tr><th>tema</th><th></th></tr>
        <tr><td>7.1</td><td>Contexto de las perspectivas del siglo 19 y los desarrollos políticos</td></tr>
        <tr><td>7.2</td><td>El nacionalismo</td></tr>
        <tr><td>7.3</td><td>Unificación nacional y tensiones diplomáticas</td></tr>
        <tr><td>7.4</td><td>Darwinismo y darwinismo social</td></tr>
        <tr><td>7.5</td><td>La era del progreso y la modernidad</td></tr>
        <tr><td>7.6</td><td>El nuevo imperialismo: motivaciones y métodos</td></tr>
        <tr><td>7.7</td><td>Efectos globales del imperialismo</td></tr>
        <tr><td>7.8</td><td>Cultura y artes del siglo 19</td></tr>
        <tr><td>7.9</td><td>Causalidad en las perspectivas del siglo 19 y los desarrollos políticos</td></tr>
      </table>
      <p>La figura muestra las dos grandes unificaciones de la unidad, región por región, ${M.UNI.from}–${M.ITALY.capital}: ${red('red')} el Reino de Cerdeña (Piamonte), que se convierte en Italia, ${blue('blue')} Prusia, que se convierte en Alemania, y en gris el Imperio austriaco, que perdió ante ambos. Las fronteras se dibujan según los países actuales: es un esquema, no un levantamiento topográfico.</p>
      <p>La unidad 7 representa ${M.UNIT.share} del examen AP.</p>`,
    cam: { target: [ST.uni - 0.5, 0, 0.6], az: 0, el: 64, dist: 64 }, lit: 'italy', look: { ally: 0 }, scene: 'uni',
    fig: "Unificación de Italia y Alemania, 1856–1871",
  },
  {
    kicker: '7.1', title: "Contexto de las perspectivas del siglo 19 y los desarrollos políticos", sub: "el orden de Viena y su derrumbe",
    body: `
      <p class="lede">El nacionalismo y el imperialismo nacieron del mundo que el Congreso de Viena trató de congelar en ${M.UNIT.from}: una Europa de dinastías y grandes potencias en equilibrio, sacudida por revueltas liberales y nacionales y luego por la Guerra de Crimea.</p>
      <p><b>El arreglo.</b> Tras la derrota de Napoleón, las cinco grandes potencias, ${M.VIENNA.five.join(', ')}, redibujaron el mapa en Viena (${M.VIENNA.from}–${M.VIENNA.to}) con tres principios: la <b>legitimidad</b> (restaurar las viejas dinastías), la <b>compensación</b> y el <b>equilibrio de poder</b>. El canciller austriaco <b>Klemens von Metternich</b> encabezó el esfuerzo por contener el liberalismo y el nacionalismo, que veía como amenazas para un imperio multinacional; las potencias se reunían en congresos (el <b>Concierto de Europa</b>) y enviaban tropas a aplastar las revueltas, como hizo Austria en Nápoles en 1821. En los estados alemanes, los <b>Decretos de Karlsbad</b> (${M.VIENNA.carlsbad}) censuraron la prensa y vigilaron las universidades.</p>
      <p><b>Las oleadas de revuelta.</b> Los liberales querían constituciones, asambleas electas y derechos civiles; los nacionalistas querían sus naciones unidas o libres. Se levantaron en tres oleadas:</p>
      <table class="data">
        <tr><th>oleada</th><th>dónde</th><th>resultado</th></tr>
        <tr><td>1820–1825</td><td>España, Nápoles, Grecia, San Petersburgo</td><td>aplastadas, salvo Grecia (independiente en 1830)</td></tr>
        <tr><td>1830</td><td>París, Bruselas, Varsovia</td><td>un rey liberal en Francia; Bélgica independiente; Polonia aplastada</td></tr>
        <tr><td>1848–1849</td><td>París, Viena, Berlín, Milán, Budapest, Praga, Fráncfort, Roma</td><td>cae Metternich; casi todas las revoluciones son derrotadas hacia 1849</td></tr>
      </table>
      <p>Las <b>revoluciones de 1848</b>, la «primavera de los pueblos», fracasaron porque liberales y radicales se dividieron, las nacionalidades se enfrentaron entre sí (húngaros contra croatas, alemanes contra checos) y los ejércitos siguieron leales a sus reyes. Pero acabaron con la servidumbre en las tierras de los Habsburgo, llevaron el sufragio universal masculino a Francia y dejaron una lección: el idealismo y los parlamentos no habían unido a Alemania ni a Italia. Después de 1848 Europa se volvió hacia el <b>realismo</b> en la política (<i>Realpolitik</i>), en la filosofía y en las artes.</p>
      <p>La <b>Guerra de Crimea</b> (${M.CRIMEA.from}–${M.CRIMEA.to}) enfrentó a Rusia con el Imperio otomano, Gran Bretaña y Francia, y desde ${M.CRIMEA.piedmont} también con el Piamonte. Dejó al descubierto la debilidad del Imperio otomano, «el hombre enfermo de Europa», y rompió el Concierto: Austria, salvada por Rusia en 1849, se negó a ayudarla, y Rusia dejó de defender el orden de 1815. Sin esa garantía, Italia y Alemania pudieron unificarse por la guerra en los quince años siguientes.</p>
      <p><b>El contexto más amplio.</b> La segunda revolución industrial (acero, química, electricidad) dio a las potencias los medios para construir ferrocarriles, armar ejércitos de masas y conquistar imperios; la alfabetización masiva y los periódicos baratos difundieron el sentimiento nacional; y la ciencia parecía prometer que todo problema podía resolverse.</p>
      <p>La figura es Europa en ${M.UNIT.from}: ${blue('blue')} el Imperio austriaco, en gris las otras cuatro grandes potencias, en tono pálido el Imperio otomano; ${red('red')} alfileres se levantan en cada revuelta, de 1820 a 1849, y luego en la Guerra de Crimea.</p>`,
    cam: { target: [ST.ctx + 1, 0, 0.6], az: 0, el: 64, dist: 64 }, lit: 'revolts', look: {}, scene: 'ctx',
    fig: "El orden de Viena y sus revueltas, 1815–1856",
  },
  {
    kicker: '7.2', title: "El nacionalismo", sub: "romántico, liberal, conservador, racial",
    body: `
      <p class="lede">El nacionalismo, la creencia de que un pueblo que comparte lengua, historia y cultura debe tener su propio Estado y deberle su primera lealtad, adoptó muchas formas en el siglo 19, desde el amor de los poetas por las canciones populares hasta el odio racial de los antisemitas.</p>
      <table class="data">
        <tr><th>forma</th><th>idea</th><th>ejemplos</th></tr>
        <tr><td>romántico</td><td>cada pueblo tiene un alma (un <i>Volksgeist</i>) en su lengua, sus canciones y sus cuentos</td><td><i>Discursos a la nación alemana</i> de J. G. Fichte (${M.NATS.fichte[0]}–${M.NATS.fichte[1]}); los cuentos de los hermanos Grimm (${M.NATS.grimm})</td></tr>
        <tr><td>liberal</td><td>naciones libres, con constituciones y derechos, que viven como hermanas</td><td>La Joven Italia de Giuseppe Mazzini (${M.NATS.mazzini}); el Parlamento de Fráncfort (1848)</td></tr>
        <tr><td>conservador</td><td>nacionalismo aprovechado para fortalecer al Estado y a la corona</td><td>Napoleón III, Cavour, Bismarck</td></tr>
        <tr><td>racial y chovinista</td><td>la nación como raza; gloria mediante la expansión; enemigos internos</td><td>el antisemitismo, el caso Dreyfus, el paneslavismo, la Liga Pangermanista</td></tr>
      </table>
      <p><b>Los nuevos conservadores.</b> Después de 1848, una nueva generación de líderes aprendió a usar el nacionalismo popular en lugar de combatirlo. <b>Napoleón III</b>, elegido presidente en 1848 y emperador desde ${M.NATS.napoleonIII}, combinó el sufragio universal masculino y los plebiscitos con un gobierno autoritario y una política exterior gloriosa. <b>Cavour</b> y <b>Bismarck</b> usaron el nacionalismo para engrandecer al Piamonte y a Prusia (7.3).</p>
      <p>El <b>paneslavismo</b> enseñaba que los pueblos eslavos (rusos, polacos, checos, serbios y otros) eran una sola familia; un Congreso Eslavo se reunió en Praga en ${M.NATS.slavic}, y más tarde los paneslavistas rusos presentaron a Rusia como protectora de los eslavos de los Balcanes frente a los otomanos y a Austria-Hungría.</p>
      <p><b>La monarquía dual.</b> El nacionalismo amenazaba sobre todo al imperio multinacional de los Habsburgo. Derrotado por Prusia en 1866, el emperador Francisco José firmó con los magiares, su minoría más numerosa, el <b>Compromiso (<i>Ausgleich</i>) de ${M.NATS.ausgleich}</b>: Austria y Hungría pasaron a ser dos Estados con un solo monarca, un solo ejército y una sola política exterior. Estabilizó el imperio al compartir el poder con los húngaros, pero dejó fuera a checos, polacos, eslavos del sur, rumanos y otros. En 1910, los hablantes de alemán eran el ${lang("Alemán")}% de la población y los de húngaro el ${lang("Húngaro")}%: juntos, muy por debajo de la mitad.</p>
      <p><b>Antisemitismo y sionismo.</b> Los judíos de Europa occidental obtuvieron derechos civiles (Francia 1791, Austria-Hungría 1867, Alemania 1871) y muchos se aculturaron a la vida nacional. Pero a fines del siglo un nuevo antisemitismo racial trató a los judíos como una raza ajena y no como una religión. El partido socialcristiano de Adolf Stoecker en Berlín (${M.NATS.stoecker}) y Karl Lueger, alcalde de Viena (${M.NATS.lueger[0]}–${M.NATS.lueger[1]}), ganaron votos con él; en Rusia hubo pogromos tras el asesinato de Alejandro II (${M.NATS.pogroms}). En Francia, el capitán judío del ejército <b>Alfred Dreyfus</b> fue condenado falsamente por espionaje en ${M.NATS.dreyfus}; la carta abierta de Émile Zola «¡Yo acuso…!» (${M.NATS.zola}) dividió a la nación, y Dreyfus no fue exonerado sino hasta ${M.NATS.dreyfusCleared}. El periodista <b>Theodor Herzl</b>, que cubrió el caso, concluyó que los judíos solo estarían a salvo en un Estado propio: <i>El Estado judío</i> (${M.NATS.herzl}) y el Primer Congreso Sionista de Basilea (${M.NATS.basel}) fundaron el <b>sionismo</b> político, un nacionalismo judío.</p>
      <p>La figura: cinco formas sobre cinco pedestales, ${red('red')} las que construyeron naciones, en gris el nacionalismo racial, ${blue('blue')} el sionismo; detrás, las lenguas de Austria-Hungría en el censo de 1910, ${red('red')} las dos naciones del Compromiso.</p>`,
    cam: { target: [ST.nat, 1.6, 0], az: 0, el: 18, dist: 50 }, lit: 'state', look: {}, scene: 'nat',
    fig: "Las formas del nacionalismo",
  },
  {
    kicker: '7.3', title: "Unificación nacional y tensiones diplomáticas", sub: "Cavour, Garibaldi, Bismarck y las alianzas",
    body: `
      <p class="lede">Italia y Alemania no fueron unidas por los idealistas de 1848 sino por estadistas conservadores que usaron la diplomacia, la guerra y el voto del pueblo; la nueva Alemania cambió entonces el equilibrio de poder, y Europa se dividió en dos campos armados.</p>
      <p><b>Italia.</b> El <b>conde Camillo di Cavour</b>, primer ministro del Piamonte-Cerdeña, modernizó su economía y su ejército, envió tropas a Crimea para ganarse un lugar en la paz y, en ${M.ITALY.plombieres}, acordó en secreto con Napoleón III en Plombières combatir juntos a Austria. La guerra llegó en ${M.ITALY.war}: tras Magenta y Solferino, el Piamonte obtuvo Lombardía, y en 1860 los ducados centrales votaron por unirse a él; Francia se quedó con Saboya y Niza como precio. Entonces <b>Giuseppe Garibaldi</b>, el popular republicano, desembarcó en Sicilia con unos ${n(M.ITALY.men)} voluntarios, los «Camisas Rojas», y conquistó el Reino de las Dos Sicilias. Cavour envió al ejército piamontés hacia el sur, a través de los Estados Pontificios, a su encuentro; Garibaldi entregó sus conquistas al rey Víctor Manuel II. Los plebiscitos sellaron cada paso: el 21 de octubre de 1860, el ${pctYes('naples')}% de los votantes del sur continental y el ${pctYes('sicily')}% de Sicilia votaron que sí, en votación abierta. El <b>Reino de Italia</b> fue proclamado en ${M.ITALY.kingdom}; tomó Venecia en ${M.ITALY.venetia} (como aliado de Prusia) y Roma en ${M.ITALY.rome}, cuando las tropas francesas se retiraron para combatir a Prusia.</p>
      <table class="data">
        <tr><th>plebiscito, 21 de oct. de 1860</th><th>sí</th><th>no</th></tr>
        <tr><td>Nápoles (continente)</td><td>${n(M.PLEBISCITE.naples.yes)}</td><td>${n(M.PLEBISCITE.naples.no)}</td></tr>
        <tr><td>Sicilia</td><td>${n(M.PLEBISCITE.sicily.yes)}</td><td>${n(M.PLEBISCITE.sicily.no)}</td></tr>
      </table>
      <p><b>Alemania.</b> Prusia ya encabezaba el <b>Zollverein</b>, una unión aduanera (${M.GERMANY.zollverein}), y tenía la industria de más rápido crecimiento de Alemania. <b>Otto von Bismarck</b>, ministro-presidente desde ${M.GERMANY.bismarck}, desafió al parlamento liberal para ampliar el ejército, y declaró que las grandes cuestiones del momento no se decidirían con discursos y votos de mayoría, el error de 1848, sino con «hierro y sangre». Su <b>Realpolitik</b> requirió tres guerras cortas: con Austria contra Dinamarca (${M.GERMANY.denmark}), por Schleswig y Holstein; contra Austria (${M.GERMANY.austria}), ganada en Königgrätz en siete semanas, tras la cual Prusia anexó Hannover y sus otros enemigos del norte y formó la Confederación de Alemania del Norte (${M.GERMANY.northConf}) con un Reichstag electo; y contra Francia (${M.GERMANY.war[0]}–${M.GERMANY.war[1]}), provocada por su telegrama de Ems editado. Los ferrocarriles, el telégrafo, los fusiles de retrocarga y los cañones de acero Krupp las ganaron. El <b>Imperio alemán</b> fue proclamado en Versalles el 18 de enero de ${M.GERMANY.empire}; Francia perdió Alsacia-Lorena y pagó ${M.GERMANY.indemnity} mil millones de francos.</p>
      <p><b>Las alianzas de Bismarck.</b> Alemania era ahora la potencia más fuerte de Europa. Para conservar la paz que le convenía, Bismarck aisló a una Francia empeñada en la revancha: la <b>Liga de los Tres Emperadores</b> con Austria-Hungría y Rusia (${M.BISMARCK.league}), la <b>Doble Alianza</b> con Austria-Hungría (${M.BISMARCK.dual}), la <b>Triple Alianza</b> con Italia (${M.BISMARCK.triple}) y el secreto <b>Tratado de Reaseguro</b> con Rusia (${M.BISMARCK.reinsurance}). El káiser Guillermo II lo destituyó en ${M.BISMARCK.dismissed} y dejó caducar el tratado con Rusia. Francia y Rusia se aliaron (${M.ENTENTE.francoRussian}); la marina alemana y su torpe diplomacia empujaron a Gran Bretaña a salir de su «espléndido aislamiento» hacia la <b>Entente Cordial</b> con Francia (${M.ENTENTE.cordiale}) y un acuerdo con Rusia (${M.ENTENTE.angloRussian}): la <b>Triple Entente</b>.</p>
      <p><b>Los Balcanes.</b> A medida que declinaba el poder otomano, se alzaron las naciones balcánicas. El <b>Congreso de Berlín</b> (${M.BALKAN.berlin}) hizo independientes a Serbia, Montenegro y Rumania, redujo la Bulgaria que Rusia había creado y permitió a Austria-Hungría ocupar Bosnia-Herzegovina. La anexión de Bosnia por Austria-Hungría (${M.BALKAN.bosnia}) enfureció a Serbia, que miró hacia Rusia; en las <b>Guerras Balcánicas</b> (${M.BALKAN.first}–${M.BALKAN.second}) los estados balcánicos tomaron casi todas las tierras europeas de los otomanos y luego pelearon por el botín. Una Serbia más grande quedó junto a una Austria-Hungría temerosa, cada una respaldada por una gran potencia.</p>
      <p>La figura es el mismo mapa, ${M.ALLY.from}–${M.ALLY.to}: ${red('red')} Alemania y las potencias aliadas con ella cada año, ${blue('blue')} la Entente, en gris una potencia aislada o sin compromisos. Observa cómo Rusia cambia de bando entre 1890 y 1894, y cómo Francia y Gran Bretaña salen del aislamiento.</p>`,
    cam: { target: [ST.uni + 2, 0, 0.6], az: 0, el: 64, dist: 64 }, lit: 'triple', look: { ally: 1 }, scene: 'ally',
    fig: "Las alianzas, 1871–1914",
  },
  {
    kicker: '7.4', title: "Darwinismo y darwinismo social", sub: "la selección natural y su mal uso",
    body: `
      <p class="lede">Charles Darwin ofreció una explicación científica y material de cómo cambian los seres vivos y de cómo surgieron los seres humanos; otros la convirtieron, contra buena parte de lo que él escribió, en una justificación del racismo, la guerra y el imperio.</p>
      <p><b>La teoría.</b> En el viaje del HMS <i>Beagle</i> (${M.TREE.beagle[0]}–${M.TREE.beagle[1]}), Darwin reunió fósiles y especies, entre ellas los pinzones y las tortugas de las Galápagos; en ${M.TREE.notebook} esbozó en su cuaderno un árbol ramificado de descendencia. Al leer a Malthus sobre la población, vio que nacen más criaturas de las que pueden sobrevivir: las que tienen variaciones adecuadas a su entorno viven para reproducirse y las transmiten. A lo largo de épocas largas, esta <b>selección natural</b> forma nuevas especies. Cuando Alfred Russel Wallace llegó a la misma idea, sus trabajos se leyeron juntos (${M.TREE.wallace}), y Darwin publicó <i>El origen de las especies</i> en ${M.TREE.origin}. <i>El origen del hombre</i> (${M.TREE.descent}) colocó a los seres humanos en el mismo árbol.</p>
      <blockquote>«Hay grandeza en esta concepción de la vida, con sus diversas fuerzas, infundida originalmente en unas pocas formas o en una sola; y mientras este planeta ha ido girando según la ley fija de la gravedad, a partir de un comienzo tan simple han evolucionado, y siguen evolucionando, infinitas formas, las más bellas y las más maravillosas.»<br>— Charles Darwin, <i>El origen de las especies</i>, ${M.TREE.origin}</blockquote>
      <p><b>La reacción.</b> La teoría no necesitaba un diseñador y hacía la Tierra mucho más antigua de lo que permitía una lectura literal del Génesis. Muchos clérigos la atacaron (el obispo Samuel Wilberforce debatió con Thomas Huxley, el «bulldog de Darwin», en Oxford en 1860); otros cristianos hicieron las paces con ella. Reforzó la creencia de que la ciencia, y no la revelación, explica la naturaleza (7.5).</p>
      <p><b>El darwinismo social.</b> <b>Herbert Spencer</b>, quien acuñó «la supervivencia del más apto» (${M.TREE.spencer}), y otros aplicaron la lucha y la selección a las sociedades humanas. Los darwinistas sociales sostenían que la competencia entre individuos, naciones y razas era natural y buena: los pobres eran «no aptos», así que la asistencia solo debilitaba a la raza; las naciones fuertes debían gobernar a las débiles; la guerra era una prueba de la aptitud nacional. El primo de Darwin, Francis Galton, acuñó la <b>eugenesia</b> (${M.TREE.galton}), la idea de mejorar una población controlando quién tiene hijos. Estas ideas alimentaron el racialismo, el antisemitismo (7.2) y las pretensiones de superioridad cultural y racial que justificaban el imperio (7.6).</p>
      <table class="data">
        <tr><th>La ciencia de Darwin</th><th>El darwinismo social</th></tr>
        <tr><td>describe cómo cambian las especies a lo largo de las generaciones</td><td>prescribe cómo deben comportarse las sociedades</td></tr>
        <tr><td>aptitud: dejar descendencia en un ambiente dado</td><td>aptitud: riqueza, poder, «raza»</td></tr>
        <tr><td>pruebas: fósiles, cría, geografía de las especies</td><td>analogía, con pocas pruebas</td></tr>
      </table>
      <p><b>Cómo leer una fuente.</b> Una caricatura o un discurso darwinista social te dice lo que su autor quería que los lectores creyeran sobre la competencia, la clase o la raza, y es buena evidencia de las actitudes de esa época; es mala evidencia sobre la biología.</p>
      <p>La figura es un árbol de descendencia que crece nivel por nivel: ramas de tinta, ${red('red')} una línea desde el ancestro común hasta una especie viva, en gris las líneas que se extinguieron; a su lado, el libro de Darwin y el de Spencer.</p>`,
    cam: { target: [ST.tree + 2.5, 3.6, 0], az: 0, el: 12, dist: 48 }, lit: 'lineage', look: {}, scene: 'tree',
    fig: "El árbol de la vida",
  },
  {
    kicker: '7.5', title: "La era del progreso y la modernidad", sub: "positivismo, luego lo irracional y lo relativo",
    body: `
      <p class="lede">Durante la mayor parte del siglo, los europeos instruidos confiaron en que la razón y la ciencia explicaban la naturaleza y mejoraban la sociedad. Hacia 1900, filósofos, un psicólogo y varios físicos habían empezado a sostener que los seres humanos se movían por lo irracional, y que ni siquiera la física daba una imagen fija y objetiva del mundo: el comienzo del <b>modernismo</b>.</p>
      <p><b>Positivismo y progreso.</b> El <i>Curso de filosofía positiva</i> (1830–1842) de <b>Auguste Comte</b> enseñaba que el conocimiento pasa por etapas religiosas y filosóficas hasta una etapa final, científica («positiva»), y que una ciencia de la sociedad, a la que llamó sociología, podía descubrir sus leyes. La teoría de los gérmenes (Louis Pasteur, década de 1860), la cirugía antiséptica (Joseph Lister, ${M.SCIENCE.lister}), la tabla periódica, la electricidad y el acero parecían demostrarlo. Karl Marx llamó científico a su socialismo; los novelistas realistas estudiaban la sociedad como científicos (7.8).</p>
      <p><b>Lo irracional.</b> Pensadores posteriores destacaron el impulso, la voluntad y la lucha por encima de la razón:</p>
      <table class="data">
        <tr><th>año</th><th>quién</th><th>idea</th></tr>
        ${M.IDEAS.filter(d => d.side === 'new').map(d => `<tr><td>${Math.floor(d.y)}</td><td>${d.who}</td><td>${d.what}</td></tr>`).join('')}
      </table>
      <p><b>Friedrich Nietzsche</b> declaró que «Dios ha muerto», atacó la moral cristiana y burguesa como propia de esclavos y elogió la voluntad de poder y al «superhombre» que crearía sus propios valores. <b>Henri Bergson</b> valoró la intuición y una fuerza vital por encima del análisis. <b>Georges Sorel</b> sostuvo que los obreros necesitaban un mito, la huelga general, y la violencia para movilizarse, no programas razonados. Tales ideas alimentaron la creencia de que el conflicto y la lucha llevaban al progreso.</p>
      <p><b>Freud.</b> El médico vienés <b>Sigmund Freud</b>, en <i>La interpretación de los sueños</i> (fechada en 1900), describió una mente en su mayor parte oculta para sí misma: deseos y recuerdos inconscientes, muchos de ellos sexuales y de la infancia, luchan con el yo consciente y con la conciencia moral, y afloran en sueños, lapsus y neurosis. El psicoanálisis hizo de lo irracional una parte de la naturaleza humana.</p>
      <p><b>La nueva física.</b> Las leyes de Newton habían imaginado el universo como un mecanismo de relojería, con espacio y tiempo absolutos y materia que podía medirse con exactitud. Los rayos X (${M.SCIENCE.xrays}) y la radiactividad (Becquerel ${M.SCIENCE.becquerel}; Marie y Pierre Curie) mostraron que los átomos no eran sólidos ni inmutables; <b>Max Planck</b> propuso (1900) que la energía viene en paquetes, los cuantos, el inicio de la <b>mecánica cuántica</b>; la relatividad especial de <b>Albert Einstein</b> (${idea('einstein').y}) hizo relativos al observador el tiempo y el espacio. La física newtoniana seguía sirviendo para las cosas cotidianas, pero ya no se consideraba la descripción final y objetiva de la naturaleza.</p>
      <p>La figura: ${red('red')} el mecanismo de relojería de Newton, un planetario cuyas órbitas empiezan a tambalearse al terminar el siglo, y ${blue('blue')} la superficie de la mente de Freud, casi toda por debajo; sobre la línea, cada idea se eleva en su año, ${red('red')} las confiadas, ${blue('blue')} las inquietantes.</p>`,
    cam: { target: [ST.mod + 0.5, 0.8, 1.2], az: 0, el: 22, dist: 50 }, lit: 'orrery', look: {}, scene: 'mod',
    fig: "De la certeza a la duda",
  },
  {
    kicker: '7.6', title: "El nuevo imperialismo: motivaciones y métodos", sub: "por qué Europa conquistó y cómo pudo hacerlo",
    body: `
      <p class="lede">A partir de 1870 aproximadamente, las potencias europeas se apoderaron de la mayor parte de África y de buena parte de Asia en una oleada de conquistas, el <b>nuevo imperialismo</b>. Querían mercados, materias primas y prestigio; se decían a sí mismas que era un deber civilizador; y las nuevas armas, barcos y medicinas lo hicieron barato.</p>
      <p><b>Motivos.</b></p>
      <table class="data">
        <tr><th>motivo</th><th>por ejemplo</th></tr>
        <tr><td>económico: materias primas, mercados, inversión</td><td>caucho, aceite de palma, algodón, cobre, oro y diamantes; salidas para los productos de las fábricas y para el capital</td></tr>
        <tr><td>estratégico y de rivalidad nacional</td><td>Gran Bretaña protegiendo la ruta a la India (Egipto, Suez, El Cabo); Francia recuperando prestigio después de 1871; Alemania e Italia queriendo colonias como correspondía a las grandes potencias; estaciones carboneras para las armadas de vapor</td></tr>
        <tr><td>cultural y de superioridad racial</td><td>la <i>mission civilisatrice</i> francesa; «La carga del hombre blanco» de Kipling (1899); el darwinismo social; los misioneros</td></tr>
      </table>
      <p>En la <b>Conferencia de Berlín</b> (${M.BERLIN_CONF.from}–${M.BERLIN_CONF.to}), convocada por Bismarck, ${M.BERLIN_CONF.powers} Estados, y ningún africano, fijaron las reglas para reclamar África: una reclamación requería «ocupación efectiva». Cerca del ${M.AFR.share1870}% de África estaba bajo dominio europeo en 1870 y cerca del ${M.AFR.share1914}% en 1914. Mientras tanto, las colonias más antiguas de Europa en América se habían liberado políticamente, aunque no económicamente: América Latina seguía vendiendo materias primas a Gran Bretaña y pidiéndole prestado.</p>
      <table class="data">
        <tr><th>año</th>${M.LANDSHARE.map(([y]) => `<th>${y}</th>`).join('')}</tr>
        <tr><td>tierras en manos de europeos y de sus descendientes</td>${M.LANDSHARE.map(([, p]) => `<td>${p}%</td>`).join('')}</tr>
      </table>
      <p>(Cifras de D. K. Fieldhouse, citadas por Daniel Headrick; incluyen a América.)</p>
      <p><b>Métodos: las armas.</b> La bala Minié (${M.TECH.minie}), un proyectil para mosquetes de ánima estriada; los fusiles de retrocarga, rápidos de cargar tendido en el suelo; y la <b>ametralladora Maxim</b> (${M.TECH.maxim}), la primera ametralladora totalmente automática. En Omdurmán, en Sudán (${M.OMDURMAN.y}), murieron entre ${n(M.OMDURMAN.sudaneseDead[0])} y ${n(M.OMDURMAN.sudaneseDead[1])} sudaneses aproximadamente (las estimaciones varían) frente a unos ${M.OMDURMAN.britishDead} muertos británicos y egipcios.</p>
      <p><b>Comunicación y transporte.</b> Los barcos de vapor y las cañoneras fluviales llevaron tropas tierra adentro; el Canal de Suez (${M.TECH.suez}) acortó el viaje a la India; los ferrocarriles abrieron los interiores; el telégrafo permitió a Londres y París dirigir colonias lejanas en cuestión de horas; la fotografía llevó imágenes del imperio a la metrópoli.</p>
      <p><b>Medicina.</b> La <b>quinina</b> (aislada en ${M.TECH.quinine}) protegió a los europeos del paludismo, de modo que el África tropical dejó de ser «la tumba del hombre blanco»; la teoría de los gérmenes de Pasteur, los antisépticos y la anestesia, y las obras de salud pública redujeron las muertes en las ciudades coloniales y en los ejércitos.</p>
      <p>La figura es el reparto, casilla por casilla, ${M.AFR.from}–${M.AFR.to}: ${red('red')} el dominio británico, ${blue('blue')} el francés, en gris las demás potencias (el rey de Bélgica, Alemania, Portugal, Italia, España); en tono papel, Etiopía y Liberia, todavía independientes en 1914.</p>`,
    cam: { target: [ST.afr, 0, 0.6], az: 0, el: 64, dist: 74 }, lit: 'britain', look: {}, scene: 'afr',
    fig: "El reparto de África, 1870–1914",
  },
  {
    kicker: '7.7', title: "Efectos globales del imperialismo", sub: "rivalidad, debate y resistencia",
    body: `
      <p class="lede">El imperio cambió a Europa tanto como a las tierras que gobernó: tensó las alianzas, dividió la opinión en casa, cambió lo que pintaban los artistas y provocó una resistencia que, hacia 1914, se estaba convirtiendo en nacionalismo moderno.</p>
      <p><b>Tensiones diplomáticas.</b> La rivalidad colonial llevó a las potencias al borde de la guerra una y otra vez. En <b>Fashoda</b>, en el Alto Nilo (${ans('fashoda').y}), un ejército británico se encontró con una pequeña fuerza francesa; Francia cedió y luego eligió la amistad con Gran Bretaña (1904). En las <b>crisis marroquíes</b> Alemania trató de romper esa amistad: Guillermo II desembarcó en Tánger (${ans('tangier').y}) para apoyar la independencia de Marruecos, pero en la Conferencia de Algeciras (1906) solo Austria-Hungría respaldó a Alemania; cuando una cañonera alemana llegó a Agadir (${ans('agadir').y}), Gran Bretaña volvió a ponerse del lado de Francia. Cada crisis estrechó la Entente y profundizó el temor de Alemania al cerco.</p>
      <p><b>El debate en casa.</b> El imperialismo era popular entre las ligas nacionalistas, como la Liga Pangermanista (${M.DEBATE.panGerman}), y entre la prensa barata; otros lo atacaban. El economista británico <b>J. A. Hobson</b> (<i>Imperialism: A Study</i>, ${M.DEBATE.hobson}) sostuvo que el imperio servía a los inversionistas y no a la nación; <b>Lenin</b> (<i>El imperialismo, fase superior del capitalismo</i>, ${M.DEBATE.lenin}) lo llamó la última etapa del capitalismo. La <b>Asociación para la Reforma del Congo</b> (${M.DEBATE.congoReform}) denunció los trabajos forzados y las mutilaciones en el Congo del rey Leopoldo II, y Bélgica le quitó la colonia en 1908. La Guerra de los Bóers (${M.DEBATE.boer[0]}–${M.DEBATE.boer[1]}), con sus campos de concentración, sacudió la confianza británica.</p>
      <p><b>Cultura.</b> El encuentro con otros pueblos cambió el arte europeo: las estampas japonesas inspiraron a los impresionistas y a Van Gogh, Gauguin pintó Tahití y las máscaras africanas marcaron el cubismo de Picasso (7.8). Las exposiciones y novelas como <i>El corazón de las tinieblas</i> (1899) de Conrad llevaron el imperio a casa.</p>
      <p><b>Respuestas al imperio.</b></p>
      <table class="data">
        <tr><th>año</th><th>dónde</th><th>qué</th></tr>
        ${M.ANSWERS.filter(a => a.kind === 'resist').map(a => `<tr><td>${a.y}</td><td>${a.name}</td><td>${a.text}</td></tr>`).join('')}
      </table>
      <p>Sobre todo cuando los no europeos aprendieron las ideas occidentales de libertad y nación, las volvieron contra sus gobernantes: el Congreso Nacional Indio (${ans('congress').y}) presionó por el autogobierno; Japón modernizó su economía, su ejército y su gobierno tras la <b>Restauración Meiji</b> (${ans('meiji').y}), derrotó a China (1895) y a Rusia (1905), y demostró que un Estado no europeo podía igualar a las potencias.</p>
      <p>La figura es el mundo en 1914: ${red('red')} el dominio británico, ${blue('blue')} el francés, en gris las demás potencias europeas; alfileres de tinta se levantan en las respuestas al imperio, y de color papel en las crisis entre las potencias.</p>`,
    cam: { target: [ST.emp, 0, 0.4], az: 0, el: 76, dist: 82 }, lit: 'answers', look: {}, scene: 'emp',
    fig: "Los imperios europeos en 1914",
  },
  {
    kicker: '7.8', title: "Cultura y artes del siglo 19", sub: "Romanticismo, realismo, arte moderno",
    body: `
      <p class="lede">El arte del siglo 19 osciló entre el sentimiento y el hecho: los románticos rompieron con las reglas clásicas para pintar la emoción, la naturaleza y las naciones; los realistas mostraron a la gente común y los problemas sociales; y los artistas modernos abandonaron la representación, a menudo para indignación del público.</p>
      <p>El <b>romanticismo</b> (hacia 1800–1850) rechazó la fría razón de la Ilustración y las reglas del neoclasicismo en favor de la emoción, la intuición, la naturaleza, el individuo, lo sobrenatural y el pasado nacional. Pintores: <i>El 3 de mayo de 1808 en Madrid</i> de Francisco de Goya (${M.ARTS.goya}); las figuras solitarias de Caspar David Friedrich ante vastos paisajes (<i>El caminante sobre el mar de nubes</i>, hacia ${M.ARTS.wanderer}); las tormentas y el vapor de J. M. W. Turner; el campo de John Constable (<i>El carro de heno</i>, ${M.ARTS.hayWain}); <i>La Libertad guiando al pueblo</i> de Eugène Delacroix (${M.ARTS.liberty}). Compositores que estiraron las formas clásicas para expresar sentimiento y nación: la Novena Sinfonía de Beethoven (${M.ARTS.ninth}), las mazurcas polacas de Chopin, las óperas de mito alemán de Wagner, Chaikovski. Escritores que respondieron a las revoluciones francesa e industrial: Wordsworth y Coleridge (<i>Lyrical Ballads</i>, ${M.ARTS.lyrical}), Goethe, Byron (que murió por la independencia de Grecia), Percy Shelley, Keats, el <i>Frankenstein</i> de Mary Shelley (${M.ARTS.frankenstein}), una advertencia contra la ciencia sin freno, y Victor Hugo.</p>
      <p>El <b>realismo</b> (hacia 1840–1880) siguió a los fracasos de 1848 y al auge de la ciencia y la industria: artistas y escritores se propusieron retratar la vida tal como era, sobre todo la de los obreros y campesinos, y exponer los problemas sociales. <i>Los picapedreros</i> de Gustave Courbet (${M.ARTS.stoneBreakers}); <i>Las espigadoras</i> de Jean-François Millet (${M.ARTS.gleaners}); las caricaturas de políticos y abogados de Honoré Daumier; las novelas de Balzac, Charles Dickens (<i>Tiempos difíciles</i>, ${M.ARTS.hardTimes}), George Eliot (Mary Ann Evans), Dostoievski (<i>Crimen y castigo</i>, ${M.ARTS.crime}), Tolstói (<i>Guerra y paz</i>, ${M.ARTS.war}), Thomas Hardy y Émile Zola, cuyo <i>Germinal</i> (${M.ARTS.germinal}) trata de una huelga de mineros del carbón.</p>
      <p>El <b>arte moderno</b> pasó de lo representativo a lo subjetivo, abstracto y expresivo:</p>
      <table class="data">
        <tr><th>movimiento</th><th>artistas</th><th>la novedad</th></tr>
        <tr><td>Impresionismo (primera exposición ${M.ARTS.firstShow})</td><td>Claude Monet, Edgar Degas</td><td>la luz y el momento fugaz, en pinceladas rápidas y visibles, a menudo al aire libre; el nombre se burló de <i>Impresión, sol naciente</i> de Monet (${M.ARTS.sunrise})</td></tr>
        <tr><td>Posimpresionismo</td><td>Paul Cézanne, Vincent van Gogh</td><td>estructura y emoción: las formas sólidas de Cézanne, el color arremolinado de Van Gogh (<i>La noche estrellada</i>, ${M.ARTS.starry})</td></tr>
        <tr><td>Fauvismo (${M.ARTS.fauves})</td><td>Henri Matisse</td><td>color puro y antinatural para expresar</td></tr>
        <tr><td>Cubismo (desde ${M.ARTS.demoiselles})</td><td>Pablo Picasso, Georges Braque</td><td>objetos descompuestos en facetas, vistos desde varios lados a la vez</td></tr>
      </table>
      <p>Muchos públicos creían que el arte debía mostrar valores compartidos e idealizados, como la belleza y el patriotismo, y se sintieron provocados: los críticos se burlaron de los impresionistas, y el estreno de <i>La consagración de la primavera</i> de Stravinski en París (${M.ARTS.rite}) terminó en alboroto.</p>
      <p>La figura: cuatro caballetes pintados uno tras otro, un lienzo romántico, uno realista, uno impresionista y uno cubista, ${red('red')} en cada uno, aquello de lo que trata.</p>`,
    cam: { target: [ST.art, 1.9, 0], az: 0, el: 10, dist: 49 }, lit: 'monet', look: {}, scene: 'art',
    fig: "Cuatro caballetes",
  },
  {
    kicker: '7.9', title: "Causalidad en las perspectivas del siglo 19 y los desarrollos políticos", sub: "el nacionalismo, el imperio y el camino a 1914",
    body: `
      <p class="lede">Explicar la causalidad es distinguir las causas principales de las secundarias y seguir los efectos hasta sus propios efectos. La unidad 7 pregunta cómo los movimientos nacionalistas e imperialistas afectaron la estabilidad de Europa y del mundo: sobre todo, socavándola.</p>
      <table class="data">
        <tr><th>causa</th><th>efecto</th></tr>
        <tr><td>la supresión de liberales y nacionalistas por el orden de Viena</td><td>revoluciones en 1820, 1830 y 1848</td></tr>
        <tr><td>el fracaso de 1848; la ruptura del Concierto por la Guerra de Crimea</td><td>unificación por la Realpolitik: Cavour, Garibaldi, Bismarck</td></tr>
        <tr><td>una Alemania unida e industrial</td><td>un nuevo equilibrio de poder; las alianzas de Bismarck para aislar a Francia</td></tr>
        <tr><td>la destitución de Bismarck (1890), la marina alemana y la <i>Weltpolitik</i></td><td>la Alianza Franco-Rusa, la Entente Cordial, la Triple Entente</td></tr>
        <tr><td>la industria, el nacionalismo, el darwinismo social, la nueva tecnología</td><td>el nuevo imperialismo; las crisis coloniales (Fashoda, Marruecos)</td></tr>
        <tr><td>la decadencia otomana y el nacionalismo balcánico</td><td>las crisis de 1878, 1908, 1912–1913 y Sarajevo, 1914</td></tr>
        <tr><td>Darwin, la nueva física, Freud, Nietzsche</td><td>duda sobre la razón y el conocimiento objetivo: el modernismo</td></tr>
      </table>
      <p><b>Sopesar las causas.</b> El nacionalismo construyó y rompió Estados: unió a Italia y Alemania, pero amenazó con disolver a Austria-Hungría y al Imperio otomano. El imperialismo exportó las rivalidades europeas, pero también les dio, por un tiempo, una salida lejos de Europa; después de 1900, las crisis en el exterior repercutieron en las alianzas en casa. El sistema de alianzas pretendía disuadir la guerra; en 1914 significó que una disputa entre Austria-Hungría y Serbia podía arrastrar a todas las grandes potencias.</p>
      <p><b>Continuidad y cambio.</b> El equilibrio de poder, la monarquía dinástica y la diplomacia entre grandes potencias duraron de 1815 a 1914; lo que cambió fue la fuerza de la política de masas, el nacionalismo y el poder industrial que los respaldaban.</p>
      <p>La figura es el siglo en una sola línea: cada suceso se eleva en su año, en su fila, ${red('red')} las naciones y la unificación, ${blue('blue')} las alianzas y el imperio, en gris las ideas y las artes, y los arcos unen las causas con sus efectos.</p>`,
    cam: { target: [ST.cause - 1.2, 0.6, -3.4], az: 0, el: 58, dist: 112 }, lit: 'causes', look: {}, scene: 'cause',
    fig: "El siglo en una línea",
  },
];

const ev = (y, list, f) => { const e = f(y); return e ? `${Math.floor(e.y)}: ${e.text}` : '—'; };
const latest = (pow, s) => { const y = M.afrYear(s.c), r = M.afrLatest(pow, y); return [['year', `${Math.round(y)}`], ['latest', r ? `${r.name} (${r.d0})` : '—']]; };
const step = (side, s) => { const y = M.uniYear(s.c), done = M.STEPS.filter(r => r.side === side && r.d0 <= y); return [['year', `${Math.floor(y)}`], ['latest', done.length ? done[done.length - 1].name : '—']]; };
const bloc = (k, s) => { const y = M.allyYear(s.c); return Object.entries(M.POWERS).filter(([p]) => M.blocOf(p, y) === k).map(([, p]) => p.name).join(', ') || 'none'; };

export const PLATES = {
  italy: { text: "Italia, unificada en torno al Reino de Cerdeña (Piamonte): Lombardía (1859), los ducados centrales (1860), el sur tomado por Garibaldi y las Marcas y Umbría (1860), Venecia (1866), Roma (1870). Saboya y Niza pasaron a Francia en 1860.", facts: s => step('it', s) },
  germany: { text: "Alemania, unificada en torno a Prusia: Schleswig-Holstein (1864), Hannover y los estados del norte anexados (1866), la Confederación de Alemania del Norte (1867), los estados del sur y Alsacia-Lorena (1871).", facts: s => step('de', s) },
  austria: { text: "El Imperio austriaco: derrotado por Francia y el Piamonte en 1859 y por Prusia en 1866, perdió Lombardía y Venecia y quedó excluido de Alemania; el Trentino y Trieste siguieron siendo austriacos («Italia irredenta»).", facts: () => [["Solferino", '1859'], ["Königgrätz", '1866'], ["Compromiso", `${M.NATS.ausgleich}`]] },
  uniplaces: { text: "Turín, capital del Piamonte; Marsala, donde desembarcaron los Mil; Roma; Berlín; Königgrätz (1866); Sedán, donde se rindió Napoleón III (1870).", facts: s => [['latest', ev(M.uniYear(s.c), M.UNI_EVENTS, M.uniEvent)]] },
  triple: { text: "Alemania y sus socios: la Liga de los Tres Emperadores de Bismarck (1873), la Doble Alianza (1879), la Triple Alianza (1882) y el Tratado de Reaseguro (1887); después de 1890, la Triple Alianza de Alemania, Austria-Hungría e Italia.", facts: s => [['year', `${Math.floor(M.allyYear(s.c))}`], ["aliada de Alemania", bloc('red', s)]] },
  entente: { text: "La Entente: la Alianza Franco-Rusa (1894), la Entente Cordial (1904), el Convenio Anglo-Ruso (1907).", facts: s => [['year', `${Math.floor(M.allyYear(s.c))}`], ["la Entente", bloc('blue', s)]] },
  isolated: { text: "Potencias sin aliado: Francia, aislada por Bismarck hasta 1894; Gran Bretaña, en «espléndido aislamiento» hasta 1904; Rusia, abandonada a su suerte en 1890.", facts: s => [['year', `${Math.floor(M.allyYear(s.c))}`], ['isolated', bloc('dark', s)]] },
  crises: { text: "El Congreso de Berlín (1878), la primera crisis marroquí en Tánger (1905), la anexión de Bosnia (1908), las Guerras Balcánicas (1912–1913) y el asesinato en Sarajevo (1914).", facts: s => [['latest', ev(M.allyYear(s.c), M.ALLY_EVENTS, M.allyEvent)]] },
  austria15: { text: "El Imperio austriaco de 1815: alemanes, magiares, checos, polacos, italianos, eslavos del sur y más bajo una sola dinastía, por lo que Metternich temía sobre todo al nacionalismo.", facts: () => [['chancellor', "Metternich, hasta 1848"], ["Decretos de Karlsbad", `${M.VIENNA.carlsbad}`]] },
  greatpowers: { text: "Las demás grandes potencias del Concierto: Gran Bretaña, Francia (readmitida en 1818), Prusia y Rusia.", facts: () => [["Congreso de Viena", `${M.VIENNA.from}–${M.VIENNA.to}`]] },
  ottoman: { text: "El Imperio otomano, en declive: Grecia ganó su independencia en 1830, y Serbia y los principados rumanos su autonomía; su debilidad, la «cuestión de Oriente», atrajo a las potencias.", facts: () => [['Greece', "independiente en 1830"]] },
  revolts: { text: "Levantamientos contra el orden de Viena: 1820–1825 (España, Nápoles, Grecia, los decembristas), 1830 (París, Bruselas, Varsovia), 1848–1849 (en toda Europa central).", facts: s => { const r = M.ctxEvent(M.ctxYear(s.c)); return r ? [[`${Math.floor(r.y)}`, r.name], ['', r.text]] : [['from', `${M.CTX.from}`]]; } },
  crimea: { text: `La Guerra de Crimea (${M.CRIMEA.from}–${M.CRIMEA.to}): Rusia contra los otomanos, Gran Bretaña y Francia, y el Piamonte desde ${M.CRIMEA.piedmont}; Sebastopol cayó tras un largo asedio. Puso fin al Concierto de Europa.`, facts: () => [['treaty', M.CRIMEA.treaty]] },
  romantic: { text: "Nacionalismo romántico: la nación como espíritu vivo, que se encuentra en los cuentos populares, las canciones y la lengua. Los Discursos de Fichte (1807–1808); los cuentos de los Grimm (1812).", facts: () => [["Grimm", `${M.NATS.grimm}`]] },
  liberal: { text: "Nacionalismo liberal: naciones libres bajo constituciones, con parlamentos electos y derechos. Mazzini fundó la Joven Italia en 1831.", facts: () => [["Joven Italia", `${M.NATS.mazzini}`]] },
  state: { text: "Nacionalismo conservador: Napoleón III, Cavour y Bismarck usaron plebiscitos, elecciones y guerra para fortalecer al Estado, uniendo pequeños estados bajo una sola corona.", facts: () => [['Italy', `${M.ITALY.kingdom}`], ['Germany', `${M.GERMANY.empire}`]] },
  racial: { text: "Nacionalismo racial y chovinismo: la nación como raza con enemigos internos; el nuevo antisemitismo de Stoecker y Lueger; el caso Dreyfus (1894–1906).", facts: () => [["Dreyfus condenado", `${M.NATS.dreyfus}`], ['“J’accuse…!”', `${M.NATS.zola}`]] },
  zion: { text: "Sionismo: nacionalismo judío, como respuesta al antisemitismo. El Estado judío de Herzl (1896); el Primer Congreso Sionista en Basilea (1897).", facts: () => [["El Estado judío", `${M.NATS.herzl}`], ["Basilea", `${M.NATS.basel}`]] },
  langs: { text: "Las lenguas de Austria-Hungría en el censo de 1910, en porcentaje de toda su población. El Compromiso de 1867 repartió el poder entre los hablantes de alemán y de húngaro, que juntos no llegaban a la mitad.", facts: () => M.AH1910.langs.slice(0, 5).map(([k]) => [k, `${lang(k)}%`]) },
  tree: { text: "El árbol de Darwin: toda especie desciende, con modificación, de ancestros comunes; la selección natural conserva las variaciones que se adaptan a cada ambiente.", facts: () => [["boceto del cuaderno", `${M.TREE.notebook}`], ["Origen", `${M.TREE.origin}`]] },
  lineage: { text: "Una línea de descendencia, del ancestro común a una especie viva. El origen del hombre (1871) colocó a los seres humanos en el mismo árbol.", facts: () => [["El origen del hombre", `${M.TREE.descent}`]] },
  extinct: { text: "Líneas que se extinguieron: la mayoría de las especies que han existido están extintas, y se conocen por los fósiles.", facts: () => [['evidence', "fósiles, cría, geografía de las especies"]] },
  origin: { text: "El origen de las especies (1859): la selección natural, con las pruebas de los fósiles, la cría y las Galápagos.", facts: () => [["Beagle", `${M.TREE.beagle[0]}–${M.TREE.beagle[1]}`], ["con Wallace", `${M.TREE.wallace}`]] },
  spencer: { text: "Darwinismo social: la «supervivencia del más apto» de Herbert Spencer, aplicada a clases, naciones y razas; la eugenesia de Galton.", facts: () => [["Spencer", `${M.TREE.spencer}`], ['eugenics', `${M.TREE.galton}`]] },
  orrery: { text: "El universo como mecanismo de relojería: las leyes de Newton, el espacio y el tiempo absolutos, tal como los positivistas confiaban en ellos. Los cuantos (1900) y la relatividad (1905) lo desestabilizaron.", facts: s => { const d = M.ideaNow(M.modYear(s.c)); return [['year', `${Math.floor(M.modYear(s.c))}`], ['latest', d ? `${d.who}` : '—']]; } },
  mind: { text: "La mente de Freud, en la imagen común: lo consciente un poco por encima de la superficie, lo inconsciente, deseos y recuerdos, en su mayor parte por debajo.", facts: () => [["La interpretación de los sueños", "1900 (publicado a fines de 1899)"]] },
  ideas: { text: "De la certeza a la duda: Comte, Darwin y Marx; luego Nietzsche, Freud, Planck, Einstein, Bergson y Sorel.", facts: () => M.IDEAS.map(d => [`${Math.floor(d.y)}`, d.who]) },
  britain: { text: "El imperio africano de Gran Bretaña: Egipto (ocupado en 1882) y Sudán, África Oriental, El Cabo y las repúblicas bóers, las Rodesias, y Nigeria, Costa de Oro, Sierra Leona y Gambia.", facts: s => latest('br', s) },
  france: { text: "El de Francia: Argelia (desde 1830), Túnez y Marruecos; el África Occidental y Ecuatorial francesa; Madagascar.", facts: s => latest('fr', s) },
  others: { text: "Las demás potencias: el Estado Libre del Congo de Leopoldo II (de Bélgica desde 1908); Togo, Camerún, África del Sudoeste y África Oriental de Alemania; Angola, Mozambique y Guinea de Portugal; Eritrea, Somalia y Libia de Italia; el Sahara y Guinea de España.", facts: s => latest('ot', s) },
  independent: { text: "Etiopía y Liberia, los dos Estados africanos todavía independientes en 1914. Etiopía derrotó a Italia en Adua en 1896.", facts: () => [["Adwa", '1896'], ["Liberia", "independiente en 1847"]] },
  afrplaces: { text: "El Canal de Suez (1869); Adua (1896); Omdurmán (1898), donde las ametralladoras segaron al ejército mahdista; Fashoda (1898), donde Gran Bretaña y Francia se enfrentaron.", facts: s => [['latest', ev(M.afrYear(s.c), M.AFR_EVENTS, M.afrEvent)]] },
  britemp: { text: "El Imperio británico en 1914: la India, los dominios (Canadá, Australia, Nueva Zelanda, Sudáfrica) y colonias en toda África y Asia.", facts: () => [["India", "Gobierno de la Corona desde 1858"]] },
  fremp: { text: "El Imperio francés en 1914: África del Norte y Occidental, África Ecuatorial, Madagascar e Indochina, el segundo más grande.", facts: () => [["Indochina", '1887']] },
  otemp: { text: "Los demás imperios europeos: el Congo Belga; el África alemana y Nueva Guinea; las Indias Orientales Neerlandesas; Angola y Mozambique portugueses; Libia, Eritrea y Somalia italianas; el Sahara español.", facts: () => [["Indias Orientales Neerlandesas", "el más rico de ellos"]] },
  europe14: { text: "Las potencias imperiales de Europa en su territorio.", facts: () => [["proporción de las tierras del mundo", `${share(1914)}% (con América)`]] },
  answers: { text: "Respuestas al imperio: la revuelta (los cipayos, los zulúes, los bóxers), la derrota de un invasor (Adua), la modernización (el Japón Meiji) y el nacionalismo (el Congreso Nacional Indio).", facts: s => { const a = M.answerNow(M.empYear(s.c)); return a ? [[`${a.y}`, a.name], ['', a.text]] : [['from', `${M.EMP.from}`]]; } },
  crises7: { text: "Crisis entre las potencias por el imperio: Fashoda (1898), Tánger (1905), Agadir (1911).", facts: () => M.ANSWERS.filter(a => a.kind === 'crisis').map(a => [a.name, `${a.y}`]) },
  friedrich: { text: "Romanticismo: el caminante solitario de Friedrich sobre un mar de nubes, la naturaleza inmensa y el individuo pequeño.", facts: () => [['when', M.EASELS[0].when]] },
  millet: { text: "Realismo: Las espigadoras de Millet (1857), tres mujeres pobres recogiendo lo que dejó la cosecha.", facts: () => [['when', M.EASELS[1].when]] },
  monet: { text: "Impresionismo: Impresión, sol naciente de Monet (1872), el puerto de El Havre en rápidas pinceladas de color; dio nombre al movimiento.", facts: () => [["primera exposición", `${M.ARTS.firstShow}`]] },
  picasso: { text: "Cubismo: una figura descompuesta en facetas, vista desde varios lados a la vez.", facts: () => [["Las señoritas de Aviñón", `${M.ARTS.demoiselles}`]] },
  line: { text: `El siglo en una línea, ${M.CAUSE.from}–${M.CAUSE.to}.`, facts: s => [['year', `${Math.floor(M.causeYear(s.c))}`]] },
  row0: { text: "Naciones y unificación: Viena, las revoluciones, la Guerra de Crimea, la unificación, los Balcanes.", facts: () => M.EVENTS.filter(e => e.row === 0).map(e => [`${e.y}`, e.name]) },
  row1: { text: "Alianzas e imperio: los bloques, la Conferencia de Berlín, las crisis coloniales.", facts: () => M.EVENTS.filter(e => e.row === 1).map(e => [`${e.y}`, e.name]) },
  row2: { text: "Ideas y artes: Darwin, Spencer, los impresionistas, Freud y Planck.", facts: () => M.EVENTS.filter(e => e.row === 2).map(e => [`${e.y}`, e.name]) },
  causes: { text: "Cada arco une una causa con su efecto: Viena con las revoluciones y la Guerra de Crimea, la Guerra de Crimea con la unificación, Alemania con las alianzas y la Conferencia de Berlín, Fashoda con la Entente, Bosnia con las Guerras Balcánicas y Sarajevo.", facts: () => M.EVENTS.filter(e => e.cause >= 0).map(e => [M.EVENTS[e.cause].name, e.name]) },
};
