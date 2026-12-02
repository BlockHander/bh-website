// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, mapP } from './world.js';

const n = x => x.toLocaleString('en-US');
const mil = x => (x / 1e6).toFixed(1);
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const [jackson24, adams24, crawford24, clay24] = M.E1824;
const census = y => M.CENSUS.find(r => r[0] === y);
const turnout = y => M.TURNOUT.find(r => r[0] === y)[1];
const rail = y => n(M.RAIL.find(r => r[0] === y)[1]);
const imm = k => n(M.IMMIG[k][1]);
const alc = y => M.ALCOHOL.find(r => r[0] === y)[1];
const cot = y => n(M.COTTON.find(r => r[0] === y)[1] * 1000);
const tr = (y, c) => M.TRAVEL.find(r => r[0] === y)[1][c];

export const PAGES = [
  {
    kicker: "Período 4", title: "La república temprana", sub: '1800–1848',
    body: `
      <p class="lede">Entre la elección de Jefferson en 1800 y el final de la guerra con México en 1848, Estados Unidos pasó de ${M.statesIn(1800)} estados a ${M.statesIn(1848)}, de ${mil(M.POP[1800])} millones de habitantes a ${mil(M.POP[1850])} millones (según el censo de 1850), y de una república dirigida por caballeros a una democracia de masas para hombres blancos.</p>
      <p>La figura hace avanzar el reloj de 1800 a 1848. El <b>rojo</b> es Estados Unidos: los estados se alzan y los territorios quedan más bajos. El <b>azul</b> es España y, después de 1821, México. El gris es tierra que no pertenece a una sola nación: el Territorio de Oregón, ocupado conjuntamente con Gran Bretaña desde 1818, y la República de Texas, 1836–45.</p>
      <p>Tres grandes cambios recorren el período, y el College Board lo organiza en torno a ellos:</p>
      <table class="data">
        <tr><th>concepto clave</th><th>qué cambió</th></tr>
        ${row(["4.1 democracia y cultura", "el voto de todos los hombres blancos adultos sustituyó a los requisitos de propiedad; partidos de masas; una cultura nacional; despertar religioso y movimientos de reforma"])}
        ${row(["4.2 la revolución del mercado", "caminos, canales, barcos de vapor, ferrocarriles y fábricas conectaron las granjas con mercados lejanos y transformaron el trabajo, la familia y la región"])}
        ${row(["4.3 expansión y esclavitud", "la nación se extendió por el continente, y cada nuevo territorio reabría la cuestión de la esclavitud"])}
      </table>
      <p>El período nació del anterior. La Constitución de 1787 había dejado abierta la cuestión de cuán fuerte debía ser el gobierno federal, y los partidos de la década de 1790, los federalistas de Hamilton y los republicanos de Jefferson, se dividieron por un banco nacional, los aranceles y Gran Bretaña frente a Francia. La Ordenanza del Noroeste había abierto la región de Ohio, y las naciones indígenas de allí y del Sur seguían resistiendo la colonización. La Revolución haitiana (1791–1804) asustó a los esclavistas y, al costarle a Francia un ejército, ayudó a convencer a Napoleón de vender Luisiana.</p>
      <table class="data">
        <tr><th>año</th><th>tierra añadida</th><th>de</th></tr>
        ${M.ACQ.slice(1).map(a => row([a.year, a.name, a.from])).join('')}
      </table>
      <p>La expansión no fue llenar tierras vacías. Tomó las tierras ancestrales de naciones indígenas, por tratado, guerra y traslado forzoso, y llevó la esclavitud al oeste junto con el algodón. Hacia 1848, las preguntas que el período resolvió, quién podía votar, cómo crecería la economía, hasta dónde llegaría la nación, habían vuelto inevitable la que no pudo resolver: la esclavitud en los territorios.</p>`,
    cam: { target: mapP('na', -93, 37), az: 0, el: 62, dist: 68 }, lit: 'us', look: {}, scene: 'cover',
    fig: "Estados Unidos, 1800–1848",
  },
  {
    kicker: '4.2', title: "El auge de los partidos políticos y la era de Jefferson", sub: '1800–1815',
    body: `
      <p class="lede">La elección de 1800 pasó el poder de un partido al otro sin violencia: los federalistas dejaron el cargo y los demócrata-republicanos de Jefferson lo tomaron. Jefferson la llamó una revolución.</p>
      <p>Jefferson y su compañero de fórmula Aaron Burr empataron con 73 votos electorales cada uno, y la Cámara eligió a Jefferson en su votación 36 en febrero de 1801. La <b>Enmienda XII</b> (1804) dio entonces a los electores votos separados para presidente y vicepresidente.</p>
      <table class="data">
        <tr><th></th><th>Federalistas</th><th>Demócrata-republicanos</th></tr>
        ${row(['leaders', "Hamilton, John Adams, John Marshall", "Jefferson, Madison, Monroe"])}
        ${row(["Constitución", "interpretación amplia: poderes implícitos", "interpretación estricta: derechos de los estados"])}
        ${row(['economy', "un banco nacional, aranceles, comercio y manufactura", "una república agraria de agricultores independientes"])}
        ${row(['abroad', "más cercanos a Gran Bretaña", "más cercanos a Francia"])}
        ${row(['strength', "Nueva Inglaterra, comerciantes", "el Sur y el Oeste, agricultores"])}
      </table>
      <p>En el cargo, Jefferson redujo el ejército, la armada y la deuda nacional y acabó con el impuesto al whisky, pero mantuvo el banco nacional. Los federalistas conservaron los tribunales. El presidente del Tribunal Supremo <b>John Marshall</b> (1801–35) convirtió a la Corte Suprema en la juez final de lo que significa la Constitución y puso la ley federal por encima de la ley estatal:</p>
      <table class="data">
        <tr><th>caso</th><th>sentencia</th></tr>
        ${row(["<i>Marbury v. Madison</i> (1803)", "la Corte puede anular una ley del Congreso: revisión judicial"])}
        ${row(["<i>Fletcher v. Peck</i> (1810)", "un estado no puede anular un contrato: primera ley estatal anulada"])}
        ${row(["<i>McCulloch v. Maryland</i> (1819)", "el Congreso puede fundar un banco (poderes implícitos); un estado no puede gravarlo"])}
        ${row(["<i>Dartmouth College v. Woodward</i> (1819)", "una carta de constitución de una corporación es un contrato que los estados deben respetar"])}
        ${row(["<i>Gibbons v. Ogden</i> (1824)", "el Congreso, no Nueva York, regula el comercio interestatal"])}
      </table>
      <p>La <b>compra de Luisiana</b> (1803) adquirió de Francia unas ${n(M.LP.area)} millas cuadradas por unos ${M.ACQ[1].price}, menos de tres centavos por acre. Jefferson quería Nueva Orleans, la salida de las cosechas de los agricultores del oeste; Napoleón, con su ejército derrotado en Haití y una guerra con Gran Bretaña en puerta, lo vendió todo. Jefferson dudaba de que la Constitución lo permitiera, pero la aceptó. El Cuerpo de Descubrimiento de <b>Lewis y Clark</b> (1804–06), guiado en parte por la mujer shoshone <b>Sacagawea</b>, cartografió el Missouri y el Columbia y encontró decenas de naciones indígenas: exploración al servicio del control. Zebulon Pike exploró el Suroeste (1806–07).</p>
      <p>Los partidos también discutían sobre la guerra en Europa. Jefferson combatió a los estados berberiscos (1801–05) para proteger el comercio estadounidense. Cuando Gran Bretaña y Francia apresaron barcos estadounidenses y Gran Bretaña reclutó marineros por la fuerza (el incidente <i>Chesapeake</i>–<i>Leopard</i>, 1807), su <b>Ley de Embargo</b> (diciembre de 1807) detuvo todas las exportaciones. Perjudicó a Nueva Inglaterra mucho más que a Gran Bretaña, revivió a los federalistas y fue sustituida en 1809 por la Ley de No Intercambio y en 1810 por el Proyecto de Ley n.º 2 de Macon.</p>`,
    cam: { target: mapP('na', -103, 42), az: 0, el: 56, dist: 56 }, lit: 'purchase', look: { lc: 1 }, scene: 'lc',
    fig: "La compra y el Cuerpo de Descubrimiento",
  },
  {
    kicker: '4.3', title: "Política e intereses regionales", sub: "el Sistema Americano y el Compromiso de Missouri",
    body: `
      <p class="lede">Tras la guerra de 1812, los republicanos adoptaron buena parte del programa de los federalistas. Pero un plan económico nacional favorecía a unas regiones más que a otras, y la esclavitud en el Oeste las dividió más que nada.</p>
      <p>El <b>Sistema Americano</b> de Henry Clay tenía tres partes: un <b>arancel</b> proteccionista (el Arancel de 1816) para amparar la manufactura del Norte; un <b>Segundo Banco de Estados Unidos</b> (fundado en ${M.BANK2.chartered} por ${M.BANK2.years} años) para una moneda sólida; y <b>mejoras internas</b> financiadas por el gobierno federal, caminos y canales, para llevar los alimentos del oeste al este y los bienes del este al oeste. Madison vetó en 1817 el Proyecto de Bonificación para mejoras internas por motivos constitucionales, aunque el dinero federal ya había construido el Camino Nacional.</p>
      <table class="data">
        <tr><th>región</th><th>economía</th><th>quería</th></tr>
        ${row(["Noreste", "comercio, luego manufactura", "aranceles altos; un banco nacional"])}
        ${row(["Sur", "algodón y otros productos básicos para la exportación", "aranceles bajos (encarecían los bienes y invitaban a represalias contra el algodón); esclavitud protegida"])}
        ${row(["Oeste (valle del Ohio y más allá)", "cereales y ganado para el mercado", "mejoras internas; tierra pública barata; crédito fácil"])}
      </table>
      <p>El interés regional podía pesar más que la lealtad nacional. Los federalistas de Nueva Inglaterra, enojados por la guerra, se reunieron en la <b>Convención de Hartford</b> (1814–15) y propusieron enmiendas constitucionales para proteger a su región, como exigir dos tercios del Congreso para declarar la guerra o admitir estados. La guerra terminó mientras ellos presentaban su informe, y el partido nunca se recuperó. Con un solo partido, la presidencia de Monroe (1817–25) se llamó la <b>Era de los Buenos Sentimientos</b>: en 1820 obtuvo ${M.E1820.monroe} de ${M.E1820.total} votos electorales. El Pánico de 1819, cuando el Segundo Banco reclamó los préstamos tras un auge de la tierra, mostró hasta dónde llegaban esos sentimientos.</p>
      <p>En 1819 Missouri pidió entrar como estado esclavista. El representante James Tallmadge, de Nueva York, propuso prohibir la importación de más personas esclavizadas a Missouri y liberar a los nacidos allí a los 25 años. Pasó en la Cámara, donde el Norte, más poblado, tenía más escaños, y fracasó en el Senado, donde cada estado tenía dos votos; a finales de 1819 había ${M.FREE_1819.length} estados libres y ${M.SLAVE_1819.length} esclavistas. El <b>Compromiso de Missouri</b> (1820) admitió a <b>Maine</b> como estado libre y a <b>Missouri</b> como estado esclavista, y prohibió la esclavitud en el resto de la compra de Luisiana al norte de <b>36°30′</b>.</p>
      <p>El compromiso mantuvo el equilibrio, pero solo aplazó la pelea. Jefferson escribió que la cuestión, «como una campana de fuego en la noche, me despertó y me llenó de terror», y que con la esclavitud «tenemos al lobo por las orejas y no podemos ni sujetarlo ni soltarlo con seguridad».</p>`,
    cam: { target: mapP('na', -88, 38.5), az: 0, el: 56, dist: 56 }, lit: 'line', look: { mo: 1 }, scene: 'mo',
    fig: "El Compromiso de Missouri, 1820–21",
  },
  {
    kicker: '4.4', title: "Estados Unidos en el escenario mundial", sub: "la guerra de 1812 y la Doctrina Monroe",
    body: `
      <p class="lede">La joven república intentó comerciar con un mundo en guerra, reclamar el continente y mantener a Europa fuera del hemisferio. Luchó contra Gran Bretaña hasta el empate, le quitó Florida a España y le dijo a Europa que se mantuviera al margen.</p>
      <p><b>Causas de la guerra de 1812.</b> Gran Bretaña apresó barcos estadounidenses que comerciaban con Francia y reclutó por la fuerza a miles de marineros estadounidenses. En el Noroeste, los hermanos shawnee <b>Tecumseh</b> y <b>Tenskwatawa</b> (el Profeta) formaron una confederación para detener la venta de tierras indígenas; los estadounidenses culparon de ello a las armas británicas, y William Henry Harrison atacó su poblado en <b>Tippecanoe</b> (1811). Los <b>Halcones de Guerra</b> del Oeste y del Sur en el Congreso, dirigidos por Henry Clay y John C. Calhoun, también codiciaban Canadá. El Congreso declaró la guerra el ${M.WAR.declared}; los federalistas de Nueva Inglaterra votaron en contra.</p>
      <p><b>La guerra.</b> Las invasiones de Canadá fracasaron. Oliver Hazard Perry ganó el <b>lago Erie</b> (1813), y Harrison venció en el <b>Támesis</b>, donde murió Tecumseh. En el Sur, Andrew Jackson derrotó a los creek Palos Rojos en <b>Horseshoe Bend</b> (1814) y les quitó unos 23 millones de acres a la nación creek en el Tratado de Fort Jackson. En agosto de 1814 los británicos incendiaron Washington, pero fueron detenidos en Baltimore (<b>Fort McHenry</b>, donde Francis Scott Key escribió «The Star-Spangled Banner») y en <b>Plattsburgh</b>. El <b>Tratado de Gante</b> (${M.WAR.ghent}) restableció las fronteras de antes de la guerra. Las noticias viajaban despacio: Jackson ganó la <b>batalla de Nueva Orleans</b> dos semanas después.</p>
      <p><b>Resultados:</b> una oleada de nacionalismo; un héroe, Jackson; el fin de los federalistas; el inicio de la manufactura mientras el comercio estaba cortado; y el fin del apoyo británico a la resistencia indígena al este del Misisipi.</p>
      <table class="data">
        <tr><th>año</th><th>diplomacia</th></tr>
        ${row(['1817', "Acuerdo Rush-Bagot: sin buques de guerra en los Grandes Lagos"])}
        ${row(['1818', "Convención de 1818: la frontera en el paralelo 49° hasta las Rocosas; Oregón en posesión conjunta con Gran Bretaña"])}
        ${row(['1819', "Tratado Adams-Onís: España cede Florida (Jackson la había invadido en la Primera Guerra Seminola, 1817–18) y se traza una frontera hasta el Pacífico"])}
        ${row(['1823', "Doctrina Monroe"])}
      </table>
      <p>Cuando las colonias de España ganaron la independencia (México en 1821), el secretario de Estado <b>John Quincy Adams</b> redactó la <b>Doctrina Monroe</b> (diciembre de 1823): América quedaba cerrada a nueva colonización europea, y Estados Unidos se mantendría al margen de los asuntos de Europa. Entonces solo la armada británica podía hacerla cumplir, pero se convirtió en la base de las pretensiones estadounidenses de influencia en el hemisferio. Los mismos objetivos impulsaron la acción militar contra las naciones indígenas, desde las guerras seminolas en Florida (1817–18, 1835–42) hasta el traslado forzoso, y el afán de comercio, del Mediterráneo a China.</p>`,
    cam: { target: mapP('na', -80.5, 37.5), az: 0, el: 52, dist: 48 }, lit: 'battles', look: { war: 1 }, scene: 'war',
    fig: "La guerra de 1812",
  },
  {
    kicker: '4.5', title: "Revolución del mercado: industrialización", sub: "caminos, canales, ferrocarriles y fábricas",
    body: `
      <p class="lede">En 1800 la mayoría de los estadounidenses cultivaba casi todo lo que comía y vestía. Hacia 1850, caminos, canales, barcos de vapor y ferrocarriles llevaban sus cosechas a mercados lejanos y traían bienes de fábrica: una <b>revolución del mercado</b>.</p>
      <p>Los <b>empresarios</b> organizaron la producción. Samuel Slater construyó en Rhode Island la primera hilandería hidráulica exitosa (1790) a partir de diseños británicos que había memorizado. Francis Cabot Lowell y los Boston Associates reunieron hilado y tejido bajo un mismo techo en Waltham (${M.MILL.waltham}) y luego construyeron la ciudad fabril de Lowell (${M.MILL.lowell}).</p>
      <table class="data">
        <tr><th>innovación</th><th>quién, cuándo</th></tr>
        ${row(["maquinaria textil", "Slater (1790); el telar mecánico en Waltham (1814)"])}
        ${row(["máquinas de vapor", "el barco de vapor <i>Clermont</i> de Fulton (1807); barcos de vapor en el Misisipi desde 1811"])}
        ${row(["piezas intercambiables", "promovidas por Eli Whitney para los mosquetes; logradas en los arsenales federales de Springfield y Harpers Ferry"])}
        ${row(["inventos agrícolas", "la segadora mecánica de McCormick (1831); el arado de acero de Deere (1837)"])}
        ${row(["el telégrafo", "la línea de Morse, de Washington a Baltimore (1844)"])}
      </table>
      <p><b>Transporte.</b> El <b>Camino Nacional</b>, financiado por el gobierno federal, llegó a Wheeling desde Cumberland, Maryland, en 1818. El estado de Nueva York construyó el <b>Canal Erie</b> (inaugurado en ${M.ERIE.opened}): ${M.ERIE.miles} millas de Albany a Buffalo, ${M.ERIE.locks} esclusas, unos ${M.ERIE.cost}. Redujo el costo de enviar una tonelada de carga entre Buffalo y Nueva York de unos $${M.ERIE.before} a unos $${M.ERIE.after} y convirtió a la ciudad de Nueva York en el puerto de la nación. Otros estados se apresuraron a copiarlo. Siguieron los ferrocarriles: el Baltimore y Ohio recibió su carta en 1827, y las vías pasaron de ${rail(1830)} millas en 1830 a ${rail(1840)} en 1840 y ${rail(1850)} en 1850.</p>
      <table class="data">
        <tr><th>días de Nueva York a</th><th>1800</th><th>1830</th><th>1857</th></tr>
        ${["Charleston", "Nueva Orleans", "Chicago"].map(c => row([c, tr(1800, c), tr(1830, c), tr(1857, c)])).join('')}
      </table>
      <p>El <b>derecho y el gobierno</b> ayudaron. Los estados otorgaron cartas a corporaciones y construyeron o financiaron canales y ferrocarriles; <i>Gibbons v. Ogden</i> (1824) anuló el monopolio de barcos de vapor de Nueva York; y <i>Charles River Bridge v. Warren Bridge</i> (1837), del presidente del Tribunal Supremo Taney, sostuvo que una carta no concede un monopolio implícito, a favor de los nuevos competidores.</p>
      <p>Las nuevas rutas iban sobre todo de este a oeste, de modo que unían al Norte y al Medio Oeste más estrechamente de lo que cualquiera de ellos se unía al Sur, cuyos ríos llevaban el algodón a la costa. Aun así, el algodón del Sur alimentaba las fábricas del Norte, y los bancos, aseguradoras y barcos del Norte financiaban y transportaban la cosecha: la revolución del mercado unió a las regiones comercialmente aunque las distanciara.</p>`,
    cam: { target: [ST.east + 4.6, 0, 0.8], az: 0, el: 46, dist: 70 }, lit: 'canals', look: {}, scene: 'east',
    fig: "La revolución del transporte",
  },
  {
    kicker: '4.6', title: "Revolución del mercado: sociedad y cultura", sub: "trabajo asalariado, clase media y hogar",
    body: `
      <p class="lede">La revolución del mercado cambió quién trabajaba, dónde y para quién. Más estadounidenses ganaban salarios produciendo bienes para mercados lejanos en lugar de vivir sobre todo de sus propias granjas.</p>
      <p>Los primeros obreros de fábrica en gran número fueron mujeres jóvenes solteras de las granjas de Nueva Inglaterra: las <b>mujeres de las fábricas de Lowell</b>. Las compañías las alojaban en pensiones con toque de queda y asistencia obligatoria a la iglesia, y les pagaban salarios en efectivo que muchas enviaban a casa o ahorraban. La semana laboral era de unas ${M.MILL.hours} horas. Cuando las compañías recortaron los salarios y subieron la pensión, las mujeres se declararon en huelga en ${M.MILL.strikes[0]} y ${M.MILL.strikes[1]}; en ${M.MILL.lflra} Sarah Bagley y otras fundaron la <b>Asociación de Reforma Laboral Femenina de Lowell</b> para pedir una jornada de diez horas. En la década de 1840 las inmigrantes irlandesas las fueron sustituyendo con salarios más bajos.</p>
      <p>El crecimiento de la manufactura elevó el nivel de vida de algunos y ensanchó las brechas entre clases:</p>
      <table class="data">
        <tr><th>clase</th><th>quiénes</th></tr>
        ${row(["una pequeña élite empresarial adinerada", "comerciantes, dueños de fábricas, banqueros"])}
        ${row(["una clase media en crecimiento", "oficinistas, tenderos, profesionales, maestros artesanos, agricultores prósperos"])}
        ${row(["una numerosa población trabajadora pobre", "obreros de fábrica, jornaleros, oficiales que ya no podían llegar a maestros, muchos inmigrantes"])}
      </table>
      <p>Los trabajadores se organizaron: los Partidos de Hombres Trabajadores de Filadelfia y Nueva York (1828–29) exigieron escuelas públicas gratuitas y jornadas más cortas, y en <i>Commonwealth v. Hunt</i> (1842) el alto tribunal de Massachusetts sostuvo que los sindicatos no eran conspiraciones ilegales.</p>
      <p><b>Migración.</b> Los inmigrantes que llegaban por década pasaron de ${imm(0)} en la década de 1820 a ${imm(1)} en la de 1830 y ${imm(2)} en la de 1840, la mayoría irlandeses y alemanes, muchos huyendo de la hambruna irlandesa posterior a 1845. La mayoría se estableció en ciudades del Norte; los católicos entre ellos se toparon con el <b>nativismo</b>, como cuando una turba incendió un convento de ursulinas cerca de Boston en 1834. Mientras tanto, los estadounidenses se desplazaban al oeste de los Apalaches y levantaban pueblos a lo largo del Ohio y el Misisipi: Cincinnati, Louisville, St. Louis.</p>
      <p><b>Género y familia.</b> Al salir el trabajo remunerado del hogar, un ideal de clase media de <b>esferas separadas</b> sostenía que los hombres pertenecían al mundo público del trabajo y la política, y las mujeres al hogar privado, donde debían criar hijos morales y republicanos (el <b>culto a la domesticidad</b>). Escritoras como Catharine Beecher y Lydia Maria Child (<i>The American Frugal Housewife</i>, 1829) lo enseñaron. Las familias de clase media tenían menos hijos. El ideal encajaba con pocas mujeres de la clase obrera, esclavizadas o de granja, y algunas mujeres usaron su pretensión de autoridad moral para entrar en la vida pública mediante la reforma.</p>`,
    cam: { target: [ST.mill + 1.5, 1.3, 0.3], az: 14, el: 24, dist: 50 }, lit: 'workers', look: {}, scene: 'mill',
    fig: "Una fábrica de Lowell, en corte",
  },
  {
    kicker: '4.7', title: "La expansión de la democracia", sub: "de la propiedad al sufragio de los hombres blancos",
    body: `
      <p class="lede">En 1800 la mayoría de los estados solo dejaba votar a los hombres que tenían propiedades o pagaban impuestos. En la década de 1840 podía votar casi todo hombre blanco adulto, y la participación se había triplicado. En esos mismos años, las mujeres y la mayoría de los hombres negros libres quedaron excluidos.</p>
      <p>Los nuevos estados del oeste entraron en la Unión sin requisitos de propiedad, y los estados más antiguos reescribieron sus constituciones para eliminarlos: Nueva York lo hizo para los hombres blancos en ${M.SUFF.nyWhite}, mientras elevaba el listón para los hombres negros a $${M.SUFF.nyBlack} en propiedades. En Rhode Island, donde una carta colonial aún limitaba el voto a los propietarios de tierras, el gobierno rival de Thomas Dorr (la <b>rebelión de Dorr</b>, 1841–42) se derrumbó, pero forzó una nueva constitución que amplió el voto. Virginia mantuvo un requisito de propiedad hasta 1851.</p>
      <table class="data">
        <tr><th>excluidos</th><th>cómo</th></tr>
        ${row(['women', "Nueva Jersey, el único estado que había dejado votar a las mujeres propietarias, lo terminó en " + M.SUFF.njWomen])}
        ${row(["hombres negros libres", "excluidos o gravados en la mayoría de los estados: Nueva York (propiedad, 1821), Carolina del Norte (1835), Pensilvania (" + M.SUFF.paBlack + ')'])}
        ${row(["indígenas, personas esclavizadas", "no son ciudadanos"])}
      </table>
      <p>Los votantes también tuvieron más por qué votar. Hacia 1832 todos los estados, salvo Carolina del Sur, elegían a los electores presidenciales por voto popular. La participación de los votantes con derecho a voto subió de ${turnout(1824)}% en 1824 a ${turnout(1828)}% en 1828 y ${turnout(1840)}% en 1840.</p>
      <p><b>1824 y 1828.</b> En 1824 se presentaron cuatro demócrata-republicanos. Andrew Jackson iba a la cabeza con ${jackson24[1]} votos electorales y alrededor del ${M.E1824_POP[0][1]}% del voto popular, John Quincy Adams tenía ${adams24[1]}, William Crawford ${crawford24[1]} y Henry Clay ${clay24[1]}; nadie alcanzó los ${M.E1824_MAJ} necesarios. La Cámara eligió entre los tres primeros, con un voto por estado, y Clay, presidente de la Cámara, apoyó a Adams, que ganó con ${adams24[2]} estados. Cuando Adams nombró a Clay secretario de Estado, los jacksonianos gritaron «<b>pacto corrupto</b>». En 1828 Jackson venció a Adams por ${M.E1828[0][1]} a ${M.E1828[1][1]}.</p>
      <p><b>Los partidos.</b> Martin Van Buren convirtió a los demócratas en el primer partido de masas moderno: periódicos, comités locales, mítines y lealtad recompensada con cargos (el <b>sistema de despojos</b>, que Jackson defendía como rotación en los cargos). Las convenciones nacionales de nominación, celebradas por primera vez por el Partido Antimasónico en 1831, sustituyeron la elección de candidatos por el caucus del Congreso. Los opositores de Jackson formaron los <b>whigs</b> a mediados de la década de 1830, y nació el <b>Segundo Sistema de Partidos</b>, demócratas contra whigs. En 1840 los whigs vencieron a los demócratas en su propio juego con la campaña de la «cabaña de troncos y la sidra fuerte» a favor de William Henry Harrison, que obtuvo ${M.E1840[0][1]} votos electorales contra ${M.E1840[1][1]}.</p>`,
    cam: { target: [ST.vote - 1.4, 1.1, 0], az: 0, el: 6, dist: 46 }, lit: 'turnout', look: {}, scene: 'vote',
    fig: "La participación y las elecciones de 1824 y 1828",
  },
  {
    kicker: '4.8', title: "Jackson y el poder federal", sub: "la Guerra del Banco, la anulación, el traslado forzoso de los indígenas",
    body: `
      <p class="lede">Andrew Jackson usó la presidencia con más fuerza que cualquier presidente anterior: para destruir el banco nacional, para plantar cara a Carolina del Sur y para trasladar a las naciones del sudeste al oeste del Misisipi.</p>
      <table class="data">
        <tr><th></th><th>Demócratas (Jackson, Van Buren)</th><th>Whigs (Clay, Webster)</th></tr>
        ${row(["banco nacional", "en contra: un monstruo de privilegios", "a favor: moneda y crédito sólidos"])}
        ${row(['tariffs', 'lower', 'protective'])}
        ${row(["mejoras internas", "a cargo de los estados", "financiadas por el gobierno federal (el Sistema Americano)"])}
        ${row(["la presidencia", "fuerte, el tribuno del pueblo", "más débil; llamaban a Jackson «Rey Andrés»"])}
        ${row(['strength', "pequeños agricultores, trabajadores, el Sur y el Oeste, inmigrantes", "empresarios, el Norte comercial, reformadores evangélicos"])}
      </table>
      <p><b>La Guerra del Banco.</b> Jackson vetó un camino federal dentro de Kentucky (el <b>Camino de Maysville</b>, 1830) y, el ${M.BANKWAR.veto}, la renovación anticipada de la carta del Segundo Banco de Nicholas Biddle, al que llamó monopolio privilegiado. Venció a Clay en 1832, por ${M.E1832[0][1]} votos electorales contra ${M.E1832[1][1]}, y en ${M.BANKWAR.removal} trasladó los depósitos federales a «bancos favoritos» estatales. El crédito fácil alimentó un auge de la tierra; la <b>Circular del Metálico</b> de Jackson (${M.BANKWAR.specie}) exigió oro o plata para comprar tierra pública, y el <b>Pánico de ${M.BANKWAR.panic}</b> recayó sobre su sucesor, Van Buren.</p>
      <p><b>La anulación.</b> El <b>Arancel de 1828</b> («de las Abominaciones») enfureció a Carolina del Sur. El vicepresidente John C. Calhoun escribió de forma anónima la <i>Exposición y Protesta de Carolina del Sur</i>, en la que sostenía, como las Resoluciones de Kentucky y Virginia de Jefferson y Madison, que un estado podía anular una ley inconstitucional. En ${M.NULL.ordinance} Carolina del Sur anuló los aranceles de 1828 y 1832. Jackson declaró la anulación traición a la Unión, y el Congreso aprobó una <b>Ley de Fuerza</b> y el <b>Arancel de Compromiso</b> de Clay (${M.NULL.force}), que redujo las tasas a lo largo de diez años. Ambos bandos se declararon vencedores.</p>
      <p><b>El traslado forzoso de los indígenas.</b> Los colonos de la frontera querían tierras indígenas, y los cherokee, que tenían una lengua escrita, un periódico y una constitución, se negaron a abandonar Georgia. La <b>Ley de Traslado Forzoso de los Indígenas</b> (${M.REMOVAL_ACT.signed}) pasó en el Senado por ${M.REMOVAL_ACT.senate.join('–')} y en la Cámara por ${M.REMOVAL_ACT.house.join('–')}. En <i>Cherokee Nation v. Georgia</i> (1831) la Corte llamó a los cherokee una «nación dependiente doméstica»; en <i>Worcester v. Georgia</i> (1832) sostuvo que las leyes de Georgia no tenían vigencia en territorio cherokee. Jackson no la hizo cumplir. Una minoría firmó el Tratado de New Echota (1835) pese a la protesta del jefe <b>John Ross</b>, y en 1838–39 el ejército obligó a ${M.CHEROKEE.removed} cherokee a marchar al oeste por el <b>Sendero de las Lágrimas</b>; murieron ${M.CHEROKEE.died}, según una estimación de la época. También fueron trasladados los choctaw, creek, chickasaw y seminolas. Algunos resistieron con las armas: los sauk bajo Halcón Negro (1832) y los seminolas en la Segunda Guerra Seminola (1835–42).</p>`,
    cam: { target: mapP('jack', -86.0, 32.6), az: 0, el: 54, dist: 70 }, lit: 'routes', look: {}, scene: 'removal',
    fig: "El traslado forzoso de los indígenas y la Guerra del Banco",
  },
  {
    kicker: '4.9', title: "El desarrollo de una cultura estadounidense", sub: "romanticismo, trascendentalismo, una literatura nacional",
    body: `
      <p class="lede">Los estadounidenses se propusieron crear una cultura propia, y la hicieron con temas estadounidenses, formas europeas y la sensibilidad de sus regiones.</p>
      <p>El <b>romanticismo</b>, llegado de Europa, valoraba el sentimiento, la naturaleza, el individuo y la creencia en que las personas y la sociedad podían perfeccionarse. En Estados Unidos se encontró con una nación nueva que buscaba su propia voz.</p>
      <table class="data">
        <tr><th>año</th><th>quién</th><th>obra</th></tr>
        ${M.WORKS.map(([y, who, w, note]) => row([y, who, `<i>${w}</i>: ${note}`])).join('')}
      </table>
      <p><b>Literatura.</b> Washington Irving y James Fenimore Cooper escribieron leyendas estadounidenses y sobre la frontera; el diccionario de Noah Webster fijó la ortografía estadounidense. Edgar Allan Poe exploró el lado más oscuro, un gótico estadounidense. Nathaniel Hawthorne y Herman Melville dudaban de que las personas pudieran perfeccionarse.</p>
      <p><b>Trascendentalismo.</b> Ralph Waldo Emerson (<i>Naturaleza</i>, 1836) enseñó que la verdad viene de la intuición y la naturaleza más que de la tradición, e instó a los estadounidenses a la independencia intelectual y la confianza en sí mismos. Henry David Thoreau vivió en la laguna Walden y fue a la cárcel antes que pagar un impuesto que sostenía la esclavitud y la guerra con México («Desobediencia civil», 1849). Margaret Fuller dirigió su revista, <i>The Dial</i>, y defendió la igualdad de las mujeres. Sus ideales alimentaron la reforma y comunidades utópicas como Brook Farm.</p>
      <p><b>Arte y arquitectura.</b> Thomas Cole y la <b>Escuela del río Hudson</b> pintaron el paisaje estadounidense como sublime y nacional; el pintor afroamericano Robert Duncanson trabajó en la misma tradición. Los edificios del <b>neoclasicismo griego</b>, desde el Segundo Banco en Filadelfia hasta capitolios estatales y casas de campo, vincularon la república con la democracia antigua.</p>
      <p><b>Otras voces.</b> El francés Alexis de Tocqueville encontró que los estadounidenses eran igualitarios, aficionados a formar asociaciones e individualistas (<i>La democracia en América</i>, 1835). Los relatos de esclavos, como el de Frederick Douglass, estuvieron entre los libros más leídos de la época. La cultura popular incluyó la prensa de a centavo y el espectáculo de ministriles, en el que intérpretes blancos con la cara pintada de negro se burlaban de los afroamericanos: un entretenimiento nacional construido sobre el racismo.</p>`,
    cam: { target: [ST.cult + 0.3, 1.1, 0], az: 0, el: 18, dist: 50 }, lit: 'books', look: {}, scene: 'culture',
    fig: "Libros, edificios y paisajes estadounidenses",
  },
  {
    kicker: '4.10', title: "El Segundo Gran Despertar", sub: "avivamiento y democratización de la religión",
    body: `
      <p class="lede">Desde 1800 aproximadamente hasta la década de 1840, una ola de avivamientos protestantes recorrió el país: el Segundo Gran Despertar. Enseñaba que cualquiera podía elegir la salvación, y enviaba a los salvados a perfeccionar el mundo.</p>
      <p><b>Las causas</b>, en los términos del College Board:</p>
      <table class="data">
        <tr><th>causa</th><th>cómo alimentó el avivamiento</th></tr>
        ${row(["creencias democráticas e individualistas", "si los hombres comunes podían gobernar, las personas comunes podían elegir ser salvadas, sin el permiso de un clero instruido"])}
        ${row(["una respuesta al racionalismo", "contra la fría razón de la Ilustración y el deísmo: una religión del corazón"])}
        ${row(["la revolución del mercado", "pueblos nuevos, trabajo asalariado y ansiedad por la bebida y el desorden; la nueva clase media quería orden moral"])}
        ${row(["movilidad social y geográfica", "colonos de la frontera sin iglesias; los predicadores itinerantes y las reuniones de campamento los alcanzaban"])}
      </table>
      <p>En la frontera, las <b>reuniones de campamento</b> atraían a distritos enteros durante días de predicación; las estimaciones de la multitud en <b>Cane Ridge</b>, Kentucky, en ${M.REVIVAL.caneRidge} van de ${M.REVIVAL.crowd}. Los predicadores itinerantes metodistas como Peter Cartwright y los agricultores-predicadores bautistas no necesitaban título universitario. Los metodistas pasaron de ${M.REVIVAL.meth0}% de los fieles de Estados Unidos en 1776 a ${M.REVIVAL.meth1}% en 1850.</p>
      <p>En los pueblos del oeste de Nueva York, recorridos por tantos avivamientos que se llamó el <b>distrito quemado</b>, <b>Charles Grandison Finney</b> usó «nuevas medidas»: el banco de los ansiosos, reuniones noche tras noche, mujeres que rezaban en público. Su sermón titulado «Los pecadores deben cambiar su propio corazón» (1834) rompió con la enseñanza calvinista de que Dios ya había elegido a los salvados. Su avivamiento de Rochester (${M.REVIVAL.rochester}) conquistó a los dueños de fábricas, que luego impusieron la sobriedad a sus trabajadores.</p>
      <p>Las mujeres eran la mayoría de los conversos y dirigían la mayoría de las sociedades de las iglesias. Los afroamericanos construyeron sus propias iglesias: la <b>Iglesia Metodista Episcopal Africana</b> de Richard Allen se convirtió en denominación en ${M.REVIVAL.ame}, y predicadores como Jarena Lee y Harry Hosier atraían a oyentes negros y blancos.</p>
      <p>El Despertar también engendró nuevas religiones. Joseph Smith publicó el Libro de Mormón en ${M.REVIVAL.bookMormon} y fundó la Iglesia de Jesucristo de los Santos de los Últimos Días; expulsados de Nueva York, Ohio, Missouri e Illinois (donde Smith fue asesinado en 1844), los mormones siguieron a Brigham Young hasta Utah en 1846–47. Los seguidores de William Miller esperaban el regreso de Cristo en 1843–44. Los shakers vivían en comunidades célibes. Y la convicción de que una persona salvada debe combatir el pecado puso en marcha los movimientos de reforma de la página siguiente.</p>`,
    cam: { target: [ST.rev + 1.4, 0.6, -0.8], az: 0, el: 34, dist: 48 }, lit: 'converts', look: {}, scene: 'revival',
    fig: "Una reunión de campamento",
  },
  {
    kicker: '4.11', title: "Una era de reformas", sub: "templanza, abolición, escuelas, asilos, derechos de las mujeres",
    body: `
      <p class="lede">Inspirados por el avivamiento y por la fe romántica en la perfectibilidad humana, los estadounidenses formaron sociedades voluntarias para cambiar la conducta individual y rehacer las instituciones, casi siempre al margen del gobierno.</p>
      <p>La <b>templanza</b> fue la mayor. Los estadounidenses de 15 años o más bebían en 1830 unos ${alc(1830)} galones de alcohol puro cada uno; la Sociedad Estadounidense de Templanza (1826) y más tarde los Washingtonianos (1840), muchos de ellos bebedores reformados, promovieron promesas de abstinencia, y hacia 1845 la cifra era ${alc(1845)}.</p>
      <p><b>El antiesclavismo.</b> Los estados del Norte habían abolido la esclavitud o aprobado leyes de emancipación gradual (los últimos esclavizados de Nueva York fueron liberados en 1827), de modo que la población negra libre creció, aunque los estados restringían el voto, la educación y el asentamiento de los negros. La <b>Sociedad Estadounidense de Colonización</b> (1816) proponía enviar a los afroamericanos libres a África (Liberia); la mayoría de los líderes negros libres la rechazaron. El <i>Liberator</i> (1831) de <b>William Lloyd Garrison</b> exigió la emancipación inmediata, y la <b>Sociedad Antiesclavista Estadounidense</b> (1833) inundó el país de peticiones y folletos como <i>American Slavery As It Is</i> (1839), de Theodore Weld y las hermanas Grimké. La <b>regla de la mordaza</b> de la Cámara (1836–44) archivaba sin leer las peticiones antiesclavistas, y las turbas atacaban a los abolicionistas y mataron al editor Elijah Lovejoy (1837). El movimiento se dividió en 1840; el Partido de la Libertad llevó la causa a la política. Muchos más norteños eran antiesclavistas que abolicionistas: se oponían a la expansión de la esclavitud, no a la esclavitud donde ya existía.</p>
      <table class="data">
        <tr><th>reforma</th><th>líderes e hitos</th></tr>
        ${row(["escuelas públicas", "Horace Mann, primer secretario de la Junta de Educación de Massachusetts (1837): escuelas comunes financiadas con impuestos"])}
        ${row(["asilos y cárceles", "las memorias de Dorothea Dix a las legislaturas estatales (desde 1843) para crear hospitales para enfermos mentales; penitenciarías"])}
        ${row(["escuelas para sordos", "Thomas Gallaudet y Laurent Clerc, Hartford (1817)"])}
        ${row(["educación superior", "Oberlin (1833): mujeres desde su fundación, estudiantes negros desde 1835"])}
        ${row(['utopias', "Brook Farm y Fruitlands (trascendentalistas), los shakers, New Harmony, Oneida (1848)"])}
      </table>
      <p>Los <b>derechos de las mujeres</b> nacieron de la abolición, donde las mujeres aprendieron a organizarse y a hablar, y les decían que no lo hicieran. Excluidas del pleno de la Convención Mundial Antiesclavista de Londres (1840), Lucretia Mott y Elizabeth Cady Stanton se conocieron allí; con Mary M’Clintock y otras convocaron la <b>Convención de Seneca Falls</b> (${M.SENECA.dates}). Su <b>Declaración de Sentimientos</b>, calcada de la Declaración de Independencia, sostenía «que todos los hombres y mujeres son creados iguales» y enumeraba los agravios de las mujeres: sin voto, sin propiedad en el matrimonio, sin acceso a la mayoría de las universidades y profesiones. La firmaron ${M.SENECA.women} mujeres y ${M.SENECA.men} hombres; la exigencia del voto pasó por estrecho margen, con el apoyo de Frederick Douglass. Con el tiempo surgieron discusiones sobre si limitar los objetivos del movimiento a las mujeres blancas.</p>`,
    cam: { target: [ST.ref - 0.4, 0.5, 0], az: 0, el: 6, dist: 46 }, lit: 'reforms', look: {}, scene: 'reform',
    fig: "La templanza y las sociedades de reforma",
  },
  {
    kicker: '4.12', title: "Los afroamericanos en la república temprana", sub: "comunidades, resistencia y la lucha por la libertad",
    body: `
      <p class="lede">Los afroamericanos, esclavizados y libres, construyeron comunidades y estrategias para proteger a sus familias y su dignidad, resistieron la esclavitud y se sumaron a los esfuerzos políticos por acabar con ella.</p>
      <table class="data">
        <tr><th>censo</th><th>esclavizados</th><th>libres</th></tr>
        ${M.CENSUS.map(([y, f, s]) => row([y, n(s), n(f)])).join('')}
      </table>
      <p>El Congreso prohibió la importación de africanos esclavizados desde ${M.BLACK.importBan}, pero la población esclavizada siguió creciendo, por aumento natural, de ${n(census(1800)[2])} en 1800 a ${n(census(1850)[2])} en 1850. La población negra libre también creció, sobre todo en el Norte y en el Sur Alto, a medida que los estados del Norte acababan con la esclavitud y algunos dueños liberaban a personas.</p>
      <p><b>Las comunidades esclavizadas.</b> La ley no reconocía los matrimonios de las personas esclavizadas, y una venta podía romper cualquier familia, así que tejieron amplias redes de parentesco y pusieron a sus hijos nombres de familiares. Crearon su propio cristianismo, reuniéndose en secreto lejos de los predicadores de los dueños y cantando espirituales de liberación; algunos, como el erudito de África Occidental Omar ibn Said, se mantuvieron en el islam. En Nueva Orleans, personas de color esclavizadas y libres se reunían los domingos en Congo Square para comerciar, tocar tambores y bailar. La resistencia cotidiana, trabajar más despacio, romper herramientas, huir, era mucho más común que la revuelta.</p>
      <p><b>La rebelión.</b> En el Sur, el antiesclavismo organizado se limitó en gran parte a rebeliones de personas esclavizadas, todas aplastadas:</p>
      <table class="data">
        <tr><th>año</th><th>revuelta o complot</th></tr>
        ${M.REVOLTS.map(([y, r]) => row([y, r])).join('')}
      </table>
      <p>Los rebeldes de Nat Turner mataron a unos ${M.BLACK.turnerKilled} blancos antes de que la milicia los aplastara; Turner fue ahorcado, decenas de negros murieron en represalia, y los estados del Sur endurecieron los códigos de esclavos, prohibieron enseñar a leer a los esclavizados y restringieron a los negros libres. En la nación cherokee, los esclavizados se rebelaron en 1842.</p>
      <p><b>Las comunidades libres.</b> Los negros libres del Norte fundaron iglesias (la Iglesia AME; la Casa de Reunión Africana de Boston, 1806), escuelas, sociedades de ayuda mutua y literarias. Hablaron por sí mismos en letra impresa: las cartas del comerciante James Forten contra un proyecto de ley de Pensilvania para vetar a los migrantes negros (1813); el <i>Freedom’s Journal</i> (${M.BLACK.freedomsJournal}), el primer periódico de propiedad negra; el <i>Appeal</i> de David Walker (${M.BLACK.walker}), que instaba a los esclavizados a resistir; los discursos de Maria Stewart; las convenciones nacionales de negros desde 1830. La mayoría rechazó la colonización: este era su país. Frederick Douglass, que escapó de la esclavitud en 1838, se convirtió en la voz más poderosa de la abolición.</p>`,
    cam: { target: [ST.blk, 0.4, 0], az: 0, el: 6, dist: 46 }, lit: 'enslaved', look: {}, scene: 'black',
    fig: "Afroamericanos esclavizados y libres, 1800–1850",
  },
  {
    kicker: '4.13', title: "La sociedad del Sur en la república temprana", sub: "el algodón, la expansión de la esclavitud hacia el oeste y una identidad regional",
    body: `
      <p class="lede">El algodón enriqueció al Sur, llevó la esclavitud al oeste y distinguió a la región. Hacia 1850 cultivaba la mayor parte del algodón del mundo con el trabajo de más de tres millones de personas esclavizadas.</p>
      <p>La <b>desmotadora de algodón</b> de Eli Whitney (${M.SOUTH.gin}; patentada en ${M.SOUTH.patent}) separaba la fibra de las semillas pegajosas del algodón de fibra corta, que crecía casi en cualquier lugar del Sur, muchas veces más rápido que a mano. Las fábricas británicas y luego las de Nueva Inglaterra compraban todo lo que el Sur podía cultivar. La producción subió de unas ${cot(1800)} balas en 1800 a ${cot(1830)} en 1830 y ${cot(1850)} en 1850 (las series difieren en sus totales), y el algodón se convirtió en la principal exportación del país.</p>
      <p><b>Al oeste, hacia tierras nuevas.</b> El tabaco y el algodón agotaron el suelo del Sudeste, así que los esclavistas trasladaron sus plantaciones al oeste de los Apalaches, al fértil <b>Cinturón Negro</b> de Alabama y Misisipi, el valle del Misisipi, Luisiana, Arkansas y Texas, a tierras arrebatadas a las naciones desplazadas. Se llevaron consigo a personas esclavizadas y compraron más del Sur Alto: el <b>comercio interno de esclavos</b> obligó a trasladar a cerca de un millón de personas desde Virginia, Maryland y las Carolinas al Sur Profundo entre 1790 y 1860 (las estimaciones varían), separando familias por cientos de miles. La esclavitud creció, en lugar de extinguirse como esperaban algunos de los fundadores.</p>
      <table class="data">
        <tr><th>blancos del Sur</th><th></th></tr>
        ${row(['planters', "una pequeña élite (según una definición común, dueños de 20 o más personas esclavizadas) que tenía a la mayoría de los esclavizados y la mayor parte del poder político"])}
        ${row(["esclavistas menores", "agricultores que poseían unos pocos"])}
        ${row(["agricultores independientes", "la mayoría: no poseían personas esclavizadas; cultivaban alimentos y algo de algodón; aspiraban a tener tierras y esclavos"])}
        ${row(["blancos pobres", "arrendatarios y jornaleros en tierras pobres"])}
      </table>
      <p>Aunque la mayoría de los blancos del Sur no poseía personas esclavizadas, la mayoría de los líderes sureños sostenía que la esclavitud era parte del modo de vida del Sur. Pasaron de llamarla «mal necesario» a defenderla, con John C. Calhoun (${M.SOUTH.positiveGood}), como un «bien positivo» que civilizaba y cuidaba a los esclavizados: el <b>paternalismo</b>. La raza compartida unía a los blancos más pobres con los plantadores.</p>
      <p>Una <b>identidad regional distintiva</b> surgió de depender de la exportación de productos básicos (algodón, tabaco, arroz, azúcar): menos ciudades, fábricas, ferrocarriles, escuelas e inmigrantes que el Norte; una cultura del honor; iglesias evangélicas que se separarían de sus hermanas del Norte por la esclavitud en 1844–45. Aun así, el algodón sureño ataba al Sur a las fábricas textiles, los bancos y el transporte marítimo del Norte, y a Gran Bretaña.</p>`,
    cam: { target: [ST.south - 0.4, 0.7, 0], az: 0, el: 12, dist: 48 }, lit: 'gin', look: {}, scene: 'south',
    fig: "La desmotadora de algodón; algodón y esclavitud, 1800–1850",
  },
  {
    kicker: '4.14', title: "La causalidad en el Período 4", sub: "qué causó qué, 1800–1848",
    body: `
      <p class="lede">La causalidad pregunta por qué pasó algo y a qué llevó. En el Período 4, tres motores, la democracia, el mercado y la expansión, se activaban unos a otros, y cada uno alimentó el conflicto por la esclavitud.</p>
      <p>La figura reúne el período en una sola franja. Sobre los presidentes, cada arco va de una causa a un efecto:</p>
      <table class="data">
        <tr><th>causa</th><th>efecto</th><th>cómo</th></tr>
        ${row(["desmotadora de algodón (1793)", "Compromiso de Missouri (1820)", "el algodón rentable llevó la esclavitud hacia el oeste; cada nuevo estado obligaba a replantear el equilibrio"])}
        ${row(["Embargo (1807), Guerra de 1812", "fábricas de Nueva Inglaterra (Waltham, 1814)", "sin acceso a los productos británicos, los comerciantes invirtieron capital en la manufactura"])}
        ${row(["Segundo Banco autorizado (1816)", "veto al Banco (1832)", "los jacksonianos vieron un monopolio privilegiado; siguió la Guerra del Banco"])}
        ${row(["Circular de Especie (1836)", "Pánico de 1837", "exigir oro y plata por la tierra restringió el crédito tras un auge especulativo"])}
        ${row(["Cane Ridge y los avivamientos (1801–)", "Sociedad Antiesclavista (1833)", "el Segundo Gran Despertar hizo de la esclavitud un pecado que había que combatir ya"])}
        ${row(["Arancel de las Abominaciones (1828)", "anulación (1832)", "los plantadores de Carolina del Sur veían el arancel como un impuesto sobre ellos en beneficio del Norte"])}
        ${row(["Ley de Remoción de Indígenas (1830)", "Sendero de las Lágrimas (1838)", "la demanda de tierra y algodón de los colonos, y la negativa de Jackson a hacer cumplir <i>Worcester</i>"])}
        ${row(["mujeres excluidas en Londres (1840)", "Seneca Falls (1848)", "la abolición enseñó a las mujeres a organizarse y les mostró su propia exclusión"])}
      </table>
      <p><b>Causas de largo plazo.</b> La revolución del mercado unió el Norte y el Medio Oeste y formó una clase media norteña cuyos valores, sobriedad, educación, trabajo libre, impulsaron la reforma. El algodón ató el Sur a la esclavitud y al mercado mundial. El sufragio masculino blanco más amplio hizo de los partidos el camino al poder, y los partidos intentaron mantener la esclavitud fuera de la agenda; la regla mordaza muestra lo difícil que se volvió.</p>
      <p><b>Cambio y continuidad.</b> Lo que cambió: el tamaño de la nación, el voto, la economía, la religión. Lo que continuó: la exclusión de las mujeres, los afroamericanos y los nativos americanos de la democracia; la esclavitud, ahora más grande y más rentable; y la discusión iniciada en la década de 1790 sobre el poder federal, desde el Banco hasta la anulación.</p>
      <p><b>Hacia el Período 5.</b> Texas fue anexado en 1845; la guerra con México (1846–48) añadió la Cesión Mexicana. Si la esclavitud podía seguir a la bandera en esas tierras, la pregunta que el Compromiso de Missouri solo había aplazado, rompió el Segundo Sistema de Partidos y llevó a la Guerra Civil.</p>`,
    cam: { target: [ST.cause - 1.8, 0.3, -2.6], az: 0, el: 64, dist: 80 }, lit: 'events', look: {}, scene: 'cause',
    fig: "Período 4: causas y efectos",
  },
];

const yr = y => `${Math.floor(y)}`;
export const PLATES = {
  naland: { text: "Norteamérica fuera de Estados Unidos: la Norteamérica británica al norte (azul durante la guerra), España y luego México al sur y al oeste.", facts: () => [] },
  us: { text: "Estados Unidos: estados elevados, territorios más bajos. Crece por compra, tratado, anexión y conquista.", facts: s => { const y = M.coverYear(s.still ? M.STILL.cover : s.c); return [['year', yr(y)], ['states', `${M.statesIn(y)}`], ["última incorporación", M.lastAcq(y).name]]; } },
  purchase: { text: "La Compra de Luisiana, 1803: la mitad occidental de la cuenca del Misisipi, comprada a Francia. Casi duplicó la nación.", facts: () => [['area', `${n(M.LP.area)} mi²`], ['price', M.ACQ[1].price], ["por acre", `${M.LP_ACRE.toFixed(1)}¢`]] },
  spain: { text: "El imperio de España en Norteamérica, independiente como México desde 1821. Estados Unidos tomó Florida a España (1819), y Texas (1845) y la Cesión Mexicana (1848) a México.", facts: () => [["México independiente", '1821']] },
  third: { text: "Tierra que ninguna nación tenía por sí sola: el territorio de Oregón, ocupado en conjunto por Estados Unidos y Gran Bretaña según la Convención de 1818 hasta el Tratado de Oregón de 1846; y la República de Texas, 1836–45.", facts: () => [["Oregón dividido en", '49°, 1846'], ["Anexión de Texas", '1845']] },
  lewis: { text: "El Cuerpo de Descubrimiento, dirigido por Meriwether Lewis y William Clark: Misuri arriba, sobre las Rocosas, Columbia abajo hasta el Pacífico, y de regreso.", facts: s => [['now', M.lcStep(s.still ? M.STILL.lc : s.c)], ['out', "mayo de 1804"], ['back', "septiembre de 1806"]] },
  free: { text: "Estados libres, y la parte de la Compra cerrada a la esclavitud al norte de 36°30′ (con excepción de Missouri).", facts: s => [["estados libres", `${M.moCount(s.still ? M.STILL.mo : s.c).free}`]] },
  slave: { text: "Estados esclavistas, entre ellos Missouri desde 1821, y la Compra al sur de 36°30′ (Territorio de Arkansas).", facts: s => [["estados esclavistas", `${M.moCount(s.still ? M.STILL.mo : s.c).slave}`]] },
  line: { text: "La línea del Compromiso de Missouri: esclavitud prohibida en la Compra de Luisiana al norte de 36°30′, excepto en Missouri. Se mantuvo hasta la Ley Kansas–Nebraska de 1854.", facts: s => { const c = M.moCount(s.still ? M.STILL.mo : s.c); return [['now', M.moStep(s.still ? M.STILL.mo : s.c)], ["libre · esclavista", `${c.free} · ${c.slave}`]]; } },
  senate: { text: "El equilibrio del Senado: en 1819 la Unión tenía tantos estados esclavistas como libres, así que el Sur podía bloquear en el Senado lo que el Norte, más poblado, aprobaba en la Cámara. La admisión de Maine como estado libre permitió que Missouri entrara como estado esclavista y se mantuviera el equilibrio.", facts: s => { const c = M.moCount(s.still ? M.STILL.mo : s.c); return [["estados libres", `${c.free}`], ["estados esclavistas", `${c.slave}`], ['senators', `${c.free * M.SENATORS} · ${c.slave * M.SENATORS}`]]; } },
  canada: { text: "Norteamérica británica (Alto y Bajo Canadá): las invasiones estadounidenses de 1812–13 fracasaron.", facts: () => [] },
  battles: { text: "Batallas de la Guerra de 1812, que se iluminan cuando la guerra llega a ellas: en rojo donde ganaron los estadounidenses, en azul donde ganaron los británicos.", facts: s => { const y = M.warYear(s.still ? M.STILL.war : s.c), b = M.BATTLES.filter(r => r[0] <= y).pop(); return [['date', M.fmtMonth(y)], ['latest', b ? b[1] : "Tippecanoe, nov. de 1811"]]; } },
  fleet: { text: "La flota británica en 1814: por la bahía de Chesapeake para incendiar Washington y atacar Baltimore, luego al Golfo, donde Jackson detuvo al ejército que desembarcó bajo Nueva Orleans.", facts: () => [["Washington incendiada", "24 de agosto de 1814"], ["Nueva Orleans", "8 de enero de 1815"]] },
  eastland: { text: "El este de Estados Unidos, del Atlántico al Misisipi.", facts: () => [] },
  roads: { text: "El Camino Nacional, iniciado en Cumberland, Maryland, en 1811: con fondos federales, llegó a Wheeling, en el Ohio, en 1818 y siguió a través de Ohio.", facts: s => [['year', yr(M.eastYear(s.still ? M.STILL.east : s.c))]] },
  canals: { text: "Canales: el Erie (1825) unió los Grandes Lagos con el Hudson y la ciudad de Nueva York; Ohio y Pensilvania construyeron los suyos para competir.", facts: () => [["Canal Erie", `${M.ERIE.miles} mi, ${M.ERIE.locks} esclusas`], ["flete por tonelada", `$${M.ERIE.before} → unos $${M.ERIE.after}`]] },
  rails: { text: "Ferrocarriles: el Baltimore y Ohio (autorizado en 1827) y el Charleston y Hamburg (136 millas, 1833) entre los primeros.", facts: () => M.RAIL.map(([y, mi]) => [`${y}`, `${n(mi)} mi`]) },
  wire: { text: "La línea telegráfica de Morse de Washington a Baltimore, 1844: las noticias ya viajaban más rápido que las personas.", facts: () => [["primer mensaje", "24 de mayo de 1844"]] },
  steam: { text: "Barcos de vapor: el Clermont de Robert Fulton fue de Nueva York a Albany por el Hudson en 1807, y desde 1811 los barcos de vapor recorrieron el Ohio y el Misisipi, llevando cosechas del oeste río abajo y mercancías de vuelta contra la corriente.", facts: () => M.RIVERS.map(([r, y]) => [r, `from ${y}`]) },
  cities: { text: "Ciudades en las rutas. Nueva York, en la desembocadura del comercio del canal Erie, se volvió el mayor puerto del país; Chicago, Cincinnati y Buffalo crecieron con el tráfico del oeste.", facts: () => [["Nueva York → Chicago, 1800", `${tr(1800, "Chicago")} days`], ['1830', `${tr(1830, "Chicago")} days`], ['1857', `${tr(1857, "Chicago")} days`]] },
  railboard: { text: "Millas de ferrocarril en operación.", facts: () => M.RAIL.map(([y, mi]) => [`${y}`, `${n(mi)} mi`]) },
  river: { text: "Las cataratas del río Merrimack, conducidas por canales hasta las fábricas: Lowell funcionaba con energía hidráulica.", facts: () => [] },
  mill: { text: "Una fábrica de Lowell: de ladrillo, de cuatro o más pisos, con todos los procesos, del algodón en bruto a la tela, bajo un mismo techo, el sistema Waltham–Lowell.", facts: () => [["Waltham", `${M.MILL.waltham}`], ["Primeras fábricas de Lowell", `${M.MILL.lowell}`]] },
  wheel: { text: "La rueda hidráulica mueve un eje vertical y un eje de transmisión en cada piso; correas de cuero llevan la energía hasta cada máquina.", facts: () => [] },
  looms: { text: "Las cardadoras peinan el algodón, los telares de hilar lo tuercen en hilo y los telares mecánicos lo tejen en tela.", facts: () => [] },
  goods: { text: "Entra algodón, sale tela: las pacas de algodón sureño cultivado por esclavos entraban por la planta baja, y los rollos de tela terminada salían por arriba. Las fábricas unieron a los trabajadores asalariados de Nueva Inglaterra con los esclavizados del Sur.", facts: s => [['now', M.millStep(s.still ? M.STILL.mill : s.c)]] },
  boarding: { text: "Pensiones de la compañía: las mujeres vivían bajo las reglas de una encargada, con toque de queda y misa el domingo.", facts: () => [] },
  workers: { text: "Las obreras de las fábricas: jóvenes, solteras, de granjas de Nueva Inglaterra, que trabajaban por un salario unos pocos años.", facts: s => [['now', M.millStep(s.still ? M.STILL.mill : s.c)], ["semana laboral", `unas ${M.MILL.hours} horas`], ["paros (huelgas)", M.MILL.strikes.join(', ')]] },
  immig: { text: "Inmigrantes por década: la mayoría llegó a ciudades del norte, sobre todo irlandeses y alemanes.", facts: () => M.IMMIG.map(([d, v]) => [d, n(v)]) },
  turnout: { text: "Participación de votantes con derecho a voto en las elecciones presidenciales: el fin de los requisitos de propiedad, la elección popular de electores y la competencia entre partidos la hicieron subir.", facts: () => M.TURNOUT.map(([y, p]) => [`${y}`, `${p}%`]) },
  ev: { text: "Votos electorales. En 1824 nadie tuvo mayoría; en 1828 Jackson ganó con facilidad.", facts: () => [...M.E1824.map(([who, v]) => [`1824 ${who}`, `${v}`]), ...M.E1828.map(([who, v]) => [`1828 ${who}`, `${v}`])] },
  house: { text: "La elección en la Cámara de febrero de 1825: cada delegación estatal emitió un voto entre los tres primeros.", facts: () => M.E1824.slice(0, 3).map(([who, , st]) => [who, `${st} states`]) },
  southland: { text: "El Sureste y la tierra al oeste del Misisipi, hacia 1830.", facts: () => [] },
  nations: { text: "Las tierras de las cinco naciones del sureste hacia 1830 (aproximado). Cada una se hunde cuando se firma su tratado y su pueblo es removido.", facts: () => M.NATIONS.map(x => [x.name, `${x.treaty[1]}, ${x.treaty[0]}`]) },
  territory: { text: "Territorio Indio: tierra al oeste de Arkansas reservada para las naciones removidas, la mayor parte del actual Oklahoma.", facts: () => [] },
  routes: { text: "Las rutas al oeste, por tierra y por río. El ejército escoltó a la mayoría de los grupos; miles murieron por la intemperie, las enfermedades y el hambre.", facts: s => { const y = M.remYear(s.still ? M.STILL.removal : s.c); const on = M.NATIONS.filter(x => y >= x.go[0] && y <= x.go[1] + 0.6).map(x => x.name); return [['year', yr(y)], ["en marcha", on.join(', ') || '—'], ["Cherokees removidos", M.CHEROKEE.removed], ["Muertes de cherokees", M.CHEROKEE.died]]; } },
  nullify: { text: "La convención de Carolina del Sur declaró nulos en el estado los aranceles de 1828 y 1832. Jackson respondió con una proclama y la Ley de Fuerza; el Arancel de Compromiso de Clay de 1833 bajó las tasas, y el estado retiró su ordenanza.", facts: () => [['ordinance', M.NULL.ordinance], ["Proclama de Jackson", M.NULL.proclamation], ["Ley de Fuerza", M.NULL.force], ["Arancel de Compromiso", `${M.NULL.compromise}`]] },
  bank: { text: "El Segundo Banco de Estados Unidos, en su templo griego de Filadelfia. Jackson vetó su renovación y trasladó los depósitos del gobierno a los “bancos mascota” de los estados.", facts: () => [['veto', M.BANKWAR.veto], ["depósitos retirados", `${M.BANKWAR.removal}`], ["venció la autorización", `${M.BANK2.expired}`]] },
  books: { text: "Libros estadounidenses, cada uno surgiendo en su año: una literatura estadounidense sobre temas estadounidenses.", facts: s => { const y = M.cultYear(s.still ? M.STILL.culture : s.c), w = M.WORKS.filter(r => r[0] <= y).pop(); return [['year', yr(y)], ['latest', w ? `${w[1]}, ${w[2]}` : '—']]; } },
  portico: { text: "Neoclasicismo griego: columnas y frontones para bancos, capitolios, iglesias y casas, la república vestida de Atenas.", facts: () => [] },
  easel: { text: "Un paisaje de la Escuela del Río Hudson: montañas, un río sinuoso, luz, la naturaleza salvaje de Estados Unidos como tesoro nacional. El río hace una curva como en El meandro de Thomas Cole (1836).", facts: () => [["pintor principal", "Thomas Cole"]] },
  stand: { text: "La tribuna de los predicadores y, debajo, el banco de los afligidos o de la angustia, donde los pecadores pasaban al frente a rezar por su salvación ante todos.", facts: () => [] },
  tents: { text: "Las familias acampaban varios días: la reunión de campamento era también el mayor acontecimiento social del año en la frontera.", facts: () => [] },
  crowd: { text: "La multitud en una reunión de campamento: hombres y mujeres, negros y blancos, aunque por lo general sentados aparte.", facts: () => [["Cane Ridge, 1801", M.REVIVAL.crowd]] },
  converts: { text: "Conversos pasando al frente: en la nueva teología cada persona podía elegir la salvación.", facts: () => [] },
  meth: { text: "La proporción de metodistas entre los fieles religiosos de Estados Unidos: la denominación de los predicadores itinerantes y las reuniones de campamento.", facts: () => [['1776', `${M.REVIVAL.meth0}%`], ['1850', `${M.REVIVAL.meth1}%`]] },
  alcohol: { text: "Galones de alcohol puro al año por estadounidense de 15 años o más (estimaciones de Rorabaugh): alto hasta 1830, luego en rápido descenso con la expansión de la templanza.", facts: s => { const y = M.refYear(s.still ? M.STILL.reform : s.c); return [['year', yr(y)], ['gallons', M.alcohol(y).toFixed(1)]]; } },
  reforms: { text: "Sociedades y causas de reforma, cada bandera en su fundación.", facts: () => M.REFORMS.map(([y, r]) => [r, `${y}`]) },
  enslaved: { text: "Personas esclavizadas contadas por el censo: su número se más que triplicó de 1800 a 1850.", facts: () => M.CENSUS.map(([y, , s]) => [`${y}`, n(s)]) },
  freeb: { text: "Afroamericanos libres contados por el censo.", facts: () => M.CENSUS.map(([y, f]) => [`${y}`, n(f)]) },
  revolts: { text: "Rebeliones y conspiraciones de personas esclavizadas. Cada una fue aplastada, y cada una fue seguida de códigos de esclavos más duros. La línea marca 1808, cuando entró en vigor la prohibición del Congreso de importar africanos esclavizados: después, la población esclavizada creció por aumento natural.", facts: () => [...M.REVOLTS.map(([y, r]) => [`${y}`, r]), ["prohibición de importar", `${M.BLACK.importBan}`]] },
  gin: { text: "La desmotadora de algodón: un cilindro de dientes de alambre gira a través de ranuras en una rejilla y arrastra las fibras; las semillas son demasiado grandes para pasar. Un cilindro de cepillo quita la fibra de los dientes.", facts: () => [['invented', `${M.SOUTH.gin}`], ['patented', `${M.SOUTH.patent}`]] },
  cotton: { text: "Algodón cultivado en Estados Unidos, en pacas.", facts: () => M.COTTON.map(([y, b]) => [`${y}`, n(b * 1000)]) },
  slavecurve: { text: "Personas esclavizadas en Estados Unidos, según el censo.", facts: () => M.CENSUS.map(([y, , s]) => [`${y}`, n(s)]) },
  pres: { text: "Presidentes, 1801–1849: en rojo los republicanos jeffersonianos y los demócratas de Jackson; en azul John Quincy Adams y los whigs (Tyler fue expulsado del partido en 1841).", facts: () => M.PRES.map(([a, b, who]) => [who, `${a}–${b}`]) },
  events: { text: "Cada arco va de una causa (azul) a un efecto (rojo), dibujado a medida que el año pasa por el efecto.", facts: s => { const y = M.causeYear(s.still ? M.STILL.cause : s.c); return [['year', yr(y)], ...M.CHAINS.filter(r => r[2] <= y).map(r => [r[1], r[3]])]; } },
};
