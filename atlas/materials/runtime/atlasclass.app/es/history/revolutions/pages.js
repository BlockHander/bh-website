// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const ev = s => M.EVENTS.find(e => e.short === s).y;
const nat = k => M.NATIONS.find(r => r.key === k);
const n = x => x.toLocaleString('en-US');
const S = M.SHARE, Y = M.SHARE_YEARS, F = M.FINANCE, L = M.LABOR, T = M.TEXTILE, R = M.FIRSTS;
const sh = (k, y) => `${M.shareCol(k, y)}%`;
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;

export const PAGES = [
  {
    kicker: "Unidad 5", title: "Revoluciones", sub: "c. 1750–1900",
    body: `
      <p class="lede">Entre ${M.PERIOD.from} y ${M.PERIOD.to}, dos tipos de revolución transformaron el mundo. Las revoluciones políticas, alimentadas por la Ilustración, derrocaron reyes e imperios a ambos lados del Atlántico y difundieron nuevas ideas sobre los derechos, la nación y el gobierno del pueblo. La Revolución industrial, que comenzó en Gran Bretaña, aprovechó el carbón y el vapor para fabricar mercancías en fábricas, y desplazó la riqueza y el poder hacia los Estados que se industrializaron.</p>
      <p>La unidad tiene tres ideas centrales. Primera, el <b>pensamiento ilustrado</b> cuestionó la autoridad de los monarcas y las iglesias e inspiró revoluciones, nacionalismos y movimientos para ampliar los derechos. Segunda, la <b>industrialización</b>, posible gracias a nuevas máquinas y a los combustibles fósiles, se extendió desde Gran Bretaña a Europa occidental, Estados Unidos, Rusia y Japón, mientras la participación de India y China en la manufactura mundial disminuía. Tercera, el <b>capitalismo industrial transformó las sociedades</b>: nuevas clases, nuevas ciudades, nuevas ideologías como el socialismo, y reformas y resistencias como respuesta.</p>
      <p>En ${M.PERIOD.from} casi toda América estaba gobernada desde Europa. Hacia ${M.PERIOD.to} casi toda era independiente, e Italia y Alemania, divididas durante siglos, eran Estados únicos. Esos mismos años vieron cómo los primeros ferrocarriles, vapores y telégrafos unieron al mundo en una sola economía, dirigida desde unos pocos países industriales.</p>
      <p>La figura es el mundo atlántico mientras transcurre el periodo, año con año: ${red('red')} las nuevas naciones cuando cada una logra su independencia o se unifica (y Francia mientras es una revolución, ${M.FRANCE_REV[0]}–${M.FRANCE_REV[1]}), ${blue('blue')} las colonias aún gobernadas desde Europa, en gris las metrópolis imperiales.</p>
      <table class="data">
        <tr><th>tema</th><th></th></tr>
        <tr><td>5.1</td><td>La Ilustración</td></tr>
        <tr><td>5.2</td><td>Nacionalismo y revoluciones, 1750–1900</td></tr>
        <tr><td>5.3</td><td>Comienza la Revolución industrial</td></tr>
        <tr><td>5.4</td><td>La industrialización se extiende, 1750–1900</td></tr>
        <tr><td>5.5</td><td>La tecnología de la era industrial</td></tr>
        <tr><td>5.6</td><td>Industrialización: el papel del gobierno, 1750–1900</td></tr>
        <tr><td>5.7</td><td>Desarrollos económicos e innovaciones en la era industrial</td></tr>
        <tr><td>5.8</td><td>Reacciones a la economía industrial, 1750–1900</td></tr>
        <tr><td>5.9</td><td>La sociedad y la era industrial</td></tr>
        <tr><td>5.10</td><td>Continuidad y cambio en la era industrial</td></tr>
      </table>
      <p>La Unidad 5 representa cerca de ${M.PERIOD.examShare} del examen AP.</p>`,
    cam: { target: [ST.atl - 0.5, 0, 0.8], az: 0, el: 66, dist: 76 }, lit: 'nations', look: { rev: 0 }, scene: 'atl',
    fig: "El mundo atlántico, 1750–1900",
  },
  {
    kicker: '5.1', title: "La Ilustración", sub: "la razón aplicada a las personas y al poder",
    body: `
      <p class="lede">La Ilustración fue un movimiento intelectual de los años 1600 y 1700 que aplicó a la sociedad humana los métodos de la Revolución científica: la observación, el experimento y la razón. Si la naturaleza se regía por leyes que la razón podía descubrir, quizá el gobierno, la religión y la economía también podían juzgarse con la razón, y no por la tradición o la revelación.</p>
      <p>Los pensadores ilustrados <b>cuestionaron el lugar de la religión en la vida pública</b> e insistieron en la <b>razón por encima de la revelación</b>. Muchos eran <b>deístas</b>: creían que un creador había hecho el universo y lo había dejado funcionar según la ley natural. Se reunían en salones y cafés y difundían sus ideas mediante libros, folletos y la gran <i>Enciclopedia</i>, dirigida por Denis Diderot.</p>
      <table class="data">
        <tr><th>pensador</th><th>obra</th><th>idea</th></tr>
        ${M.BOOKS.map(b => `<tr><td>${b.who}</td><td><i>${b.title}</i> (${b.y})</td><td>${b.idea}</td></tr>`).join('')}
      </table>
      <p><b>John Locke</b> sostuvo que las personas tienen derechos naturales a la vida, la libertad y la propiedad, que el gobierno descansa en el <b>consentimiento de los gobernados</b> y que el pueblo puede derrocar a un gobierno que viole sus derechos. <b>Rousseau</b> hizo que la soberanía perteneciera al pueblo en su conjunto: el <b>contrato social</b> y la voluntad general. Su libro comienza así: “El hombre nace libre, y en todas partes está encadenado”. <b>Montesquieu</b> propuso dividir el poder entre las ramas legislativa, ejecutiva y judicial para que cada una vigile a las otras. <b>Voltaire</b> atacó la intolerancia religiosa y la censura. <b>Adam Smith</b> aplicó la razón a la economía (5.7).</p>
      <p>Estas ideas pasaron directamente a los documentos revolucionarios. La <b>Declaración de Independencia</b> (${M.DOCS[0].y}) sostiene “que todos los hombres son creados iguales, que su Creador los ha dotado de ciertos derechos inalienables, entre los cuales están la Vida, la Libertad y la búsqueda de la Felicidad”, los derechos naturales de Locke expresados de nuevo. La <b>Declaración de los Derechos del Hombre y del Ciudadano</b> de Francia (${M.DOCS[1].y}) declara que “los hombres nacen y permanecen libres e iguales en derechos” y que la ley es “la expresión de la voluntad general”.</p>
      <p><b>La ampliación de los derechos.</b> Las ideas ilustradas llevaron a muchos a cuestionar las relaciones sociales existentes, lo que contribuyó a la <b>expansión de los derechos</b>: sufragio más amplio, abolición de la esclavitud y fin de la servidumbre. Las mujeres presentaron sus propias demandas: Olympe de Gouges respondió a los Derechos del Hombre con una Declaración de los Derechos de la Mujer y de la Ciudadana (1791), y Mary Wollstonecraft defendió la educación y la igualdad de las mujeres. La lucha fue lenta y desigual:</p>
      <table class="data">
        <tr><th>año</th><th>cambio</th></tr>
        ${M.RIGHTS.map(r => `<tr><td>${r.y}</td><td>${r.what}</td></tr>`).join('')}
      </table>
      <p>La figura llena un estante a medida que pasan los años: cada libro cae en el año en que se publicó; los de color ${red('red')} son los que inspiraron las declaraciones revolucionarias (${blue('blue')}), y un hilo une a cada uno con el documento que alimentó.</p>`,
    cam: { target: [ST.books + 0.4, 1.6, 0], az: 0, el: 14, dist: 33 }, lit: 'locke', look: { rev: 0 }, scene: 'books',
    fig: "Los libros y las declaraciones que alimentaron",
  },
  {
    kicker: '5.2', title: "Nacionalismo y revoluciones en el periodo de 1750 a 1900", sub: "del mundo atlántico hacia afuera",
    body: `
      <p class="lede">Las ideas de la Ilustración y el creciente descontento con la monarquía y el dominio imperial impulsaron una oleada de revoluciones alrededor del Atlántico. Al mismo tiempo, el <b>nacionalismo</b>, el sentido de pertenecer a una nación definida por una lengua, una religión, unas costumbres y un territorio compartidos, se volvió una de las fuerzas más poderosas de la política.</p>
      <p><b>La Revolución de Independencia de Estados Unidos</b> (1775–1783). Gran Bretaña gravó con impuestos a sus trece colonias para pagar la Guerra de los Siete Años; los colonos, sin representación en el Parlamento, se resistieron. La Declaración de Independencia (${ev("Independencia")}) justificó la rebelión con los derechos naturales; la independencia se logró en ${nat('us').d1}, y la Constitución de 1787 estableció una <b>república democrática</b> con poderes separados.</p>
      <p><b>La Revolución francesa</b> (desde ${ev("Revolución francesa")}). Una monarquía en quiebra convocó a los Estados Generales; el Tercer Estado, los plebeyos, se declaró Asamblea Nacional. Las multitudes tomaron la Bastilla el 14 de julio de ${ev("Revolución francesa")}; la Asamblea abolió los privilegios feudales y emitió la Declaración de los Derechos del Hombre. Francia se convirtió en república en 1792 y ejecutó a Luis XVI en 1793; los jacobinos radicales gobernaron mediante el Terror (1793–1794). <b>Napoleón Bonaparte</b> tomó el poder en 1799 y se coronó emperador en ${M.FRANCE_REV[1]}. Sus conquistas difundieron por Europa la igualdad legal de la revolución (el Código Napoleónico) y despertaron el nacionalismo contra el dominio francés.</p>
      <p><b>La Revolución haitiana</b> (${ev('Saint-Domingue')}–${ev('Haiti')}). Saint-Domingue, la colonia más rica de Francia, tenía unos ${n(M.SAINT_DOMINGUE.enslaved)} esclavizados y solo unos ${n(M.SAINT_DOMINGUE.white)} blancos (las estimaciones varían). Los esclavizados se levantaron en ${ev('Saint-Domingue')}; bajo <b>Toussaint Louverture</b>, un antiguo esclavo, conquistaron la libertad, y cuando Napoleón intentó restablecer la esclavitud, Jean-Jacques Dessalines declaró la independencia de <b>Haití</b> en ${ev('Haiti')}: la única rebelión de esclavos exitosa que fundó un Estado.</p>
      <p><b>La independencia de América Latina</b> (1810–1826). La invasión de Napoleón a España en 1808 debilitó la autoridad del rey. Los <b>criollos</b>, blancos nacidos en América y excluidos de los cargos más altos que ocupaban los peninsulares, encabezaron los movimientos. <b>Simón Bolívar</b> liberó el norte de Sudamérica (en el exilio escribió la Carta de Jamaica, ${M.REVS.find(r => r.name === 'Kingston').y}, que expuso las razones de la independencia y de la república); <b>José de San Martín</b> cruzó los Andes para liberar Chile (${nat('chile').d1}) y Perú; la batalla de <b>Ayacucho</b> (${ev("Ayacucho")}) puso fin al poder de España en Sudamérica. En México, el sacerdote <b>Miguel Hidalgo</b> llamó a los pobres a levantarse en ${ev("Hidalgo")}; la independencia llegó en ${nat('mexico').d1}. <b>Brasil</b> se separó de Portugal casi sin violencia en ${nat('brazil').d0}, bajo Pedro I. La independencia dejó, en su mayoría, a la élite criolla en el poder. Antes de todo esto, la rebelión andina de <b>Túpac Amaru II</b> (1780–1781), un mestizo que decía descender de los incas, había desafiado el dominio español y había sido aplastada.</p>
      <p><b>Nacionalismo y unificación.</b> Los nacionalistas vincularon a un pueblo con las fronteras de un Estado, y algunos buscaron unir territorios fragmentados. En Italia, el primer ministro de Piamonte-Cerdeña, <b>Camillo di Cavour</b>, usó la diplomacia y la guerra, y los voluntarios de <b>Giuseppe Garibaldi</b> tomaron el sur; el Reino de Italia se proclamó en ${ev('Italy')} y tomó Roma en 1870. En Alemania, el prusiano <b>Otto von Bismarck</b> practicó la <b>Realpolitik</b>, la política del poder, y ganó tres guerras breves (Dinamarca, 1864; Austria, 1866; Francia, 1870–1871); el Imperio alemán se proclamó en ${ev('Germany')}. En otros lugares el nacionalismo desafió a los imperios: Grecia se separó de los otomanos (${nat('greece').d0}–${nat('greece').d1}); en Filipinas, el <b>Movimiento de Propaganda</b> de José Rizal presionó a España para que hiciera reformas en las décadas de 1880 y 1890, y la revolución estalló en 1896.</p>
      <p><b>Nuevas ideologías.</b> El descontento con la monarquía impulsó la <b>democracia</b> y el <b>liberalismo</b>: constituciones, asambleas electas, derechos individuales y mercados libres. En ${ev("Europa en rebelión")} las revoluciones recorrieron Europa; la mayoría fueron derrotadas, pero difundieron las demandas de constituciones y de unidad nacional.</p>
      <p>La figura es el mismo mapa del Atlántico con las revoluciones como marcadores, cada uno surgiendo en su año.</p>`,
    cam: { target: [ST.atl + 0.5, 0, 0.8], az: 0, el: 62, dist: 74 }, lit: 'revs', look: { rev: 1 }, scene: 'revs',
    fig: "La era de las revoluciones",
  },
  {
    kicker: '5.3', title: "Comienza la Revolución industrial", sub: "carbón, vapor y fábrica",
    body: `
      <p class="lede">La Revolución industrial fue el paso de fabricar mercancías a mano, en casa o en talleres, a hacerlas con máquinas en fábricas, impulsadas primero por agua y luego por el vapor del carbón. Comenzó en Gran Bretaña en la segunda mitad de los años 1700.</p>
      <p><b>¿Por qué primero en Gran Bretaña?</b> Se juntaron varios factores:</p>
      <table class="data">
        <tr><th>factor</th><th>en Gran Bretaña</th></tr>
        <tr><td>carbón y hierro</td><td>grandes yacimientos, cercanos entre sí y al agua</td></tr>
        <tr><td>ríos, canales y puertos</td><td>transporte barato; una isla con una costa larga</td></tr>
        <tr><td>mejoras agrícolas</td><td>los cercamientos, los nuevos cultivos y la rotación de cultivos alimentaban a más gente con menos campesinos</td></tr>
        <tr><td>urbanización y mano de obra</td><td>una población en aumento, muchos expulsados del campo, trabajaba por un salario</td></tr>
        <tr><td>capital y leyes</td><td>bancos, ganancias de los comerciantes y protección legal de la propiedad privada y de las patentes</td></tr>
        <tr><td>imperio y comercio</td><td>acceso a recursos (algodón, azúcar) y mercados extranjeros</td></tr>
      </table>
      <p>Primero llegó la <b>protoindustrialización</b>: en el sistema de trabajo a domicilio, los comerciantes entregaban lana o algodón en bruto a familias rurales que hilaban y tejían en casa. Después, los inventos llevaron el trabajo textil a las fábricas. La hiladora mecánica «jenny» de James Hargreaves (hacia ${T.jenny}), el bastidor hidráulico de Richard Arkwright (${T.waterFrame}) y la «mule» de Samuel Crompton (${T.mule}) hilaban el hilo; el telar mecánico de Edmund Cartwright (${T.powerLoom}) lo tejía. La fábrica de Arkwright movida por agua en Cromford (${T.cromford}) suele llamarse la primera <b>fábrica</b> moderna. El <b>sistema fabril</b> concentró la producción en un solo lugar y dividió el trabajo en tareas pequeñas y repetidas: la <b>especialización del trabajo</b>.</p>
      <p><b>El vapor y los combustibles fósiles.</b> La máquina de Thomas Newcomen (${M.ENGINE.newcomen}) sacaba agua de las minas, pero desperdiciaba combustible. <b>James Watt</b> le añadió un <b>condensador separado</b> (patentado en ${M.ENGINE.watt}) y, junto con Matthew Boulton, un movimiento rotatorio capaz de mover cualquier máquina (${M.ENGINE.rotary}). Las máquinas de vapor liberaron a las fábricas de los ríos. El carbón calentaba las máquinas y, fundido como coque (Abraham Darby, ${T.darby}), producía hierro barato. Más tarde, el <b>motor de combustión interna</b> (el de Nikolaus Otto, ${ev("Motor de Otto")}) quemaría petróleo. La <b>revolución de los combustibles fósiles</b> aumentó enormemente la energía disponible para las sociedades humanas: energía almacenada durante millones de años, en lugar de la fuerza muscular, el viento, el agua y la leña.</p>
      <table class="data">
        <tr><th>año</th>${M.COAL.map(r => `<th>${r[0]}</th>`).join('')}</tr>
        <tr><td>Carbón británico, millones de toneladas (aprox.)</td>${M.COAL.map(r => `<td>${r[1]}</td>`).join('')}</tr>
      </table>
      <p>(Estimaciones antes de 1854, cifras oficiales después.) La figura es una máquina de balancín de Watt en funcionamiento: el vapor (${red('red')}) de la caldera empuja el pistón hacia abajo y luego hacia arriba, el condensador frío (${blue('blue')}) recibe el vapor gastado, el balancín oscila y la manivela hace girar el volante, que mueve la fábrica.</p>`,
    cam: { target: [ST.engine + 1.6, 1.9, 0], az: 0, el: 12, dist: 34 }, lit: 'cylinder', look: { rev: 0 }, scene: 'engine',
    fig: "Una máquina de vapor de Watt",
  },
  {
    kicker: '5.4', title: "La industrialización se extiende en el periodo de 1750 a 1900", sub: "la gran divergencia",
    body: `
      <p class="lede">Desde Gran Bretaña, la producción fabril se extendió en los años 1800 a otras partes del noroeste de Europa, y luego a Estados Unidos, Rusia y Japón. Donde llegó, la producción se disparó; donde no llegó, las industrias antiguas perdieron sus mercados.</p>
      <p><b>Bélgica</b>, con carbón y hierro, fue la primera del continente en seguir ese camino. <b>Francia</b> se industrializó más despacio. Los <b>Estados alemanes</b>, unidos en una unión aduanera (el Zollverein, 1834) y luego en un solo Estado en ${ev('Germany')}, se convirtieron hacia 1900 en el líder de Europa en acero, productos químicos y artículos eléctricos. En <b>Estados Unidos</b>, Samuel Slater copió de memoria las máquinas hiladoras británicas (1790), Nueva Inglaterra se llenó de fábricas textiles, y después de la Guerra Civil los ferrocarriles, el acero y el petróleo lo convirtieron en la mayor economía industrial del mundo. <b>Rusia</b> y <b>Japón</b> se industrializaron tarde y con una fuerte dirección del Estado (5.6).</p>
      <p><b>Declive en otras regiones.</b> La producción a vapor en Europa y Estados Unidos contribuyó a que disminuyera la participación de Medio Oriente y Asia en la manufactura mundial. El algodón británico hecho a máquina se vendía más barato que la tela tejida a mano de la India, que había sido el mayor exportador textil del mundo; la India pasó a ser proveedora de algodón en bruto y mercado de los productos británicos. La construcción naval en la India y el sudeste asiático, las ferrerías de la India y la producción textil de la India y Egipto declinaron.</p>
      <table class="data">
        <tr><th>participación en la manufactura mundial, %</th>${Y.map(y => `<th>${y}</th>`).join('')}</tr>
        ${['uk', 'germany', 'france', 'russia', 'usa', 'japan', 'china', 'india'].map(k => `<tr><td>${S[k].name}</td>${S[k].v.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}
        <tr><td>Europa (toda, con Rusia)</td>${M.SHARE_EUROPE.map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <p>(Estimaciones de Paul Bairoch, tabuladas por Paul Kennedy. Las cifras asiáticas más antiguas son inciertas, pero todas las estimaciones muestran el cambio.) En ${Y[0]}, China y la India juntas producían el ${(M.shareCol('china', 1750) + M.shareCol('india', 1750)).toFixed(1)}% de las manufacturas del mundo y Gran Bretaña ${sh('uk', 1750)}; hacia ${Y[5]}, China y la India producían el ${(M.shareCol('china', 1900) + M.shareCol('india', 1900)).toFixed(1)}%, Gran Bretaña ${sh('uk', 1900)} y Estados Unidos ${sh('usa', 1900)}. Los historiadores llaman a esto la <b>gran divergencia</b> entre el Occidente industrial y el resto del mundo.</p>
      <p>La figura eleva a cada país según su participación a medida que pasan los años: ${red('red')} Gran Bretaña, Europa occidental y Estados Unidos, ${blue('blue')} China y la India, en gris Rusia y Japón.</p>`,
    cam: { target: [ST.world, 0, 0.6], az: 0, el: 46, dist: 96 }, lit: 'uk', look: { net: 0 }, scene: 'world',
    fig: "Participación en la manufactura mundial",
  },
  {
    kicker: '5.5', title: "La tecnología de la era industrial", sub: "ferrocarriles, vapores y telégrafo",
    body: `
      <p class="lede">Los ferrocarriles, los vapores y el telégrafo hicieron posible explorar, desarrollar y comunicarse con las regiones del interior en todo el mundo, lo que aumentó el comercio y la migración. La distancia, medida en tiempo, se acortó.</p>
      <p><b>Ferrocarriles.</b> La <i>Rocket</i> de George Stephenson ganó las pruebas de ${R.rocket}, y el ferrocarril de Liverpool a Mánchester (${R.lm}) fue la primera línea entre ciudades movida por vapor. Los trenes abrieron continentes: la primera línea de la India recorrió ${R.indiaMiles} millas desde Bombay en ${R.india}; el ferrocarril transcontinental de Estados Unidos se unió en ${R.uspac}; el Pacífico Canadiense llegó al Pacífico en ${R.cpr}; Rusia comenzó el Transiberiano en ${M.WITTE.transsib}. Los trenes llevaban materias primas a los puertos y a las fábricas, mercancías a los mercados y colonos al interior.</p>
      <p><b>Vapores.</b> El vapor liberó a los barcos del viento. El <i>Great Western</i> cruzó el Atlántico en unos ${R.gwDays} días en ${R.greatWestern}, aproximadamente la mitad del tiempo de un velero hacia el oeste; más tarde, los vapores de hierro y de acero fueron aún más grandes y rápidos. Los vapores fluviales llevaron comercio y ejércitos por el Níger, el Yangzi y el Misisipi. El <b>canal de Suez</b> (${R.suez}) recortó miles de millas el viaje de Gran Bretaña a la India, y las estaciones de carbón para los vapores se volvieron codiciados premios de los imperios.</p>
      <p><b>El telégrafo</b> enviaba mensajes como pulsos eléctricos: la línea de Samuel Morse de Washington a Baltimore se inauguró en ${R.morse}. Un cable bajo el Atlántico funcionó brevemente en ${R.cable1858}; uno duradero llegó en ${R.cable}, y hacia ${M.ROUTES.find(r => r.key === 'redsea').y} Londres podía comunicarse con Bombay por cable. Las noticias, los precios y los pedidos que antes tardaban semanas en llegar por barco ahora tardaban minutos u horas. Luego llegó el teléfono (${R.telephone}).</p>
      <table class="data">
        <tr><th>año</th><th>enlace</th><th>tipo</th></tr>
        ${M.ROUTES.slice().sort((a, b) => a.y - b.y).map(r => `<tr><td>${r.y}</td><td>${r.name}</td><td>${{ rail: 'railway', cable: "cable telegráfico", steam: "línea de vapores" }[r.kind]}</td></tr>`).join('')}
      </table>
      <p>Otros inventos de la época: el <b>proceso Bessemer</b> (${ev("Acero Bessemer")}) para fabricar acero barato, la luz y la energía eléctricas, los tintes y fertilizantes químicos, y el motor de combustión interna. Los historiadores a veces llaman a esto la <b>Segunda Revolución industrial</b>.</p>
      <p>La figura dibuja los enlaces a medida que llegan sus años: ${red('red')} ferrocarriles, ${blue('blue')} cables telegráficos (con un mensaje que corre por cada uno), en gris las líneas de vapores.</p>`,
    cam: { target: [ST.world + 0.5, 0, 0.3], az: 0, el: 66, dist: 94 }, lit: 'rt_suez', look: { net: 1 }, scene: 'net',
    fig: "Ferrocarriles, vapores y cables",
  },
  {
    kicker: '5.6', title: "Industrialización: el papel del gobierno de 1750 a 1900", sub: "el Estado construye la industria",
    body: `
      <p class="lede">En Gran Bretaña y Estados Unidos, empresarios privados encabezaron la industrialización. Cuando su poder quedó claro, unos pocos Estados y gobiernos se propusieron industrializarse a propósito, con dinero del Estado, fábricas estatales y ferrocarriles construidos por el Estado.</p>
      <p><b>Egipto bajo Muhammad Ali</b> (r. ${M.EGYPT.from}–${M.EGYPT.to}). El gobernador otomano de Egipto formó un ejército moderno y, para abastecerlo, <b>fábricas textiles de algodón</b>, arsenales y astilleros propiedad del Estado, con asesores europeos y financiados con monopolios estatales sobre cultivos como el algodón de fibra larga. El proyecto flaqueó: el tratado anglo-otomano de ${M.EGYPT.balta} abrió Egipto a los productos británicos baratos, las potencias lo obligaron a reducir su ejército en 1841 y las fábricas decayeron. Egipto se volvió exportador de algodón en bruto, con una profunda deuda, y Gran Bretaña lo ocupó en ${M.EGYPT.british}.</p>
      <p><b>El Japón Meiji.</b> La llegada de los buques de guerra estadounidenses al mando de Matthew Perry (1853–1854) y los tratados desiguales mostraron la debilidad de Japón. En la <b>Restauración Meiji</b> de ${M.MEIJI.y}, los reformadores que gobernaban en nombre del emperador se propusieron hacer a Japón lo bastante fuerte para resistir a Occidente: «país rico, ejército fuerte». La Misión Iwakura (${M.MEIJI.iwakura[0]}–${M.MEIJI.iwakura[1]}) estudió las instituciones occidentales. El Estado abolió los privilegios de los samuráis e introdujo el servicio militar obligatorio (${M.MEIJI.conscription}), un impuesto sobre la tierra y una constitución (${M.MEIJI.constitution}); construyó el ferrocarril Tokio–Yokohama (${M.MEIJI.rail}) y fábricas modelo como la Hilandería de seda de Tomioka (${M.MEIJI.tomioka}), y luego vendió muchas de ellas a empresas privadas, que crecieron hasta ser los <b>zaibatsu</b>, conglomerados familiares como Mitsui y Mitsubishi. La Siderúrgica de Yawata, dirigida por el Estado, abrió en ${M.MEIJI.yawata}. Japón se convirtió en una <b>potencia industrial</b> e imperial: derrotó a China en 1894–1895 y a Rusia en 1904–1905.</p>
      <p><b>Rusia.</b> Tras liberar a los siervos (${ev("Siervos liberados")}), los zares impulsaron la industria desde arriba. <b>Serguéi Witte</b>, ministro de Finanzas de ${M.WITTE.from} a ${M.WITTE.to}, subió los aranceles para proteger la industria rusa, pidió grandes préstamos al exterior (sobre todo a Francia), puso el rublo sobre el patrón oro (${M.WITTE.gold}) y construyó el <b>Ferrocarril Transiberiano</b> (iniciado en ${M.WITTE.transsib}, hasta Vladivostok hacia ${M.WITTE.through}). La producción de carbón, hierro y petróleo se disparó en la década de 1890.</p>
      <table class="data">
        <tr><th></th><th>Egipto</th><th>Japón</th><th>Rusia</th></tr>
        <tr><td>quién lo encabezó</td><td>Muhammad Ali</td><td>el gobierno Meiji</td><td>los zares; Witte</td></tr>
        <tr><td>objetivo</td><td>un ejército e independencia de los otomanos</td><td>resistir a Occidente y luego rivalizar con él</td><td>mantenerse a la par de las grandes potencias</td></tr>
        <tr><td>resultado hacia 1900</td><td>las fábricas decayeron; exportador de algodón en bruto, bajo ocupación británica</td><td>un imperio industrial en ascenso</td><td>crecimiento rápido, pero tardío y dependiente de préstamos extranjeros</td></tr>
      </table>
      <p>La figura va de ${M.STATE.y0} a ${M.STATE.y1}: cada país se eleva a medida que su Estado impulsa la industria (${red('red')} Egipto y Japón, en gris Rusia), los marcadores señalan las fábricas, los ferrocarriles y las siderúrgicas, y el Transiberiano crece a través de Asia.</p>`,
    cam: { target: [ST.state + 4.0, 0, -3.0], az: 0, el: 60, dist: 70 }, lit: 'japanstate', look: {}, scene: 'state',
    fig: "El Estado y la industria",
  },
  {
    kicker: '5.7', title: "Desarrollos económicos e innovaciones en la era industrial", sub: "capital, empresas y mercados",
    body: `
      <p class="lede">El capitalismo industrial necesitaba enormes sumas de dinero para construir fábricas, ferrocarriles y barcos, y nuevas maneras de reunirlo, moverlo y protegerlo. Los años 1800 las produjeron, junto con una ideología según la cual la economía funciona mejor cuando los gobiernos la dejan en paz.</p>
      <p><b>Laissez-faire.</b> En <i>La riqueza de las naciones</i> (${F.smith}), <b>Adam Smith</b> sostuvo que los individuos que buscan su propio beneficio en mercados libres son «conducidos por una mano invisible» a beneficiar a la sociedad, y que la división del trabajo multiplica la producción. Atacó el mercantilismo, el viejo sistema de monopolios y aranceles concedidos por el Estado. <b>John Stuart Mill</b> desarrolló la economía liberal y, en <i>Sobre la libertad</i> (1859), la defensa de la libertad individual, aunque aceptó algunas reformas. Gran Bretaña derogó en 1846 sus Leyes de Granos, aranceles sobre el cereal, y avanzó hacia el libre comercio.</p>
      <p><b>Instrumentos financieros.</b> La escala de la industria fomentó nuevas instituciones financieras:</p>
      <table class="data">
        <tr><th>innovación</th><th>qué hizo</th><th>ejemplo</th></tr>
        <tr><td>bolsas de valores</td><td>permitieron a los inversionistas comprar y vender acciones de empresas</td><td>Bolsa de Londres (formalmente ${F.lse}); Nueva York (${F.nyse})</td></tr>
        <tr><td>sociedades de responsabilidad limitada</td><td>los accionistas solo podían perder lo que habían invertido, no sus casas</td><td>Ley de Responsabilidad Limitada de Gran Bretaña (${F.limited})</td></tr>
        <tr><td>seguros</td><td>repartieron el riesgo de naufragio, incendio y muerte</td><td>Lloyd’s de Londres</td></tr>
        <tr><td>el patrón oro</td><td>moneda convertible en un peso fijo de oro, que estabilizaba el cambio y el crédito</td><td>Gran Bretaña (${F.ukGold}), Alemania (${F.deGold}), EE. UU. (${F.usGold})</td></tr>
      </table>
      <p><b>Las empresas transnacionales</b> surgieron para operar a través de fronteras e imperios. El <b>Hong Kong and Shanghai Banking Corporation</b> (HSBC, ${F.hsbc}) financió el comercio en China y el sudeste asiático; <b>Lever Brothers</b> (${F.lever}; parte de Unilever desde ${F.unilever}) fabricaba jabón con aceite de palma obtenido del imperio tropical británico y de África. Los bienes de consumo producidos en masa se vendían mediante la publicidad, las marcas y los nuevos grandes almacenes, como Le Bon Marché en París (${F.bonMarche}).</p>
      <p>La figura sigue el dinero: el capital de los accionistas (${red('red')}) pasa por la bolsa hacia una empresa, cuya fábrica envía mercancías al mercado y paga dividendos (${blue('blue')}) a los accionistas. Junto a la bolsa, la reserva de oro que respaldaba la moneda.</p>`,
    cam: { target: [ST.capital + 0.4, 1.0, 0.2], az: 0, el: 18, dist: 27 }, lit: 'exchange', look: {}, scene: 'capital',
    fig: "Cómo una empresa reunía capital",
  },
  {
    kicker: '5.8', title: "Reacciones a la economía industrial de 1750 a 1900", sub: "sindicatos, socialismo y reforma",
    body: `
      <p class="lede">El capitalismo industrial enriqueció a algunos y empobreció a muchos, y cambió la manera en que trabajaban. Los obreros, los intelectuales y los gobiernos respondieron de distintas formas: organizándose, imaginando alternativas, reformando o resistiendo.</p>
      <p><b>Los obreros se organizaron.</b> En los Estados industrializados, muchos obreros formaron <b>sindicatos</b> para mejorar las condiciones de trabajo, limitar las jornadas y conseguir salarios más altos, a menudo mediante huelgas. Las primeras respuestas fueron a veces violentas: los <b>luditas</b> (${L.luddites[0]}–${L.luddites[1]}) destruían las máquinas que les quitaban el empleo. Los <b>cartistas</b> (desde ${L.charter}) exigían el voto para los obreros varones. Los sindicatos británicos formaron el Congreso de Sindicatos (Trades Union Congress) en ${L.tuc}. Los movimientos obreros y los partidos políticos, como los socialdemócratas de Alemania, crecieron por toda Europa.</p>
      <p><b>Socialismo.</b> Los socialistas utópicos, como Robert Owen, que dirigió una fábrica modelo en New Lanark y fundó New Harmony en Indiana (${L.harmony}), ensayaron comunidades cooperativas. <b>Karl Marx</b> y Friedrich Engels, en <i>El manifiesto comunista</i> (${L.manifesto}), sostuvieron que «la historia de todas las sociedades hasta nuestros días es la historia de la lucha de clases», que la clase obrera industrial (el proletariado) derrocaría a los dueños del capital (la burguesía) y que la propiedad privada sería abolida. <i>El capital</i> de Marx apareció en ${L.kapital}.</p>
      <p><b>Reforma.</b> Los gobiernos aprobaron leyes para frenar los peores abusos. La Ley Fabril de Gran Bretaña de ${ev("Ley Fabril")} prohibió que los menores de nueve años trabajaran en las fábricas textiles y limitó las horas de los niños mayores; leyes posteriores acortaron aún más la semana laboral:</p>
      <table class="data">
        <tr><th>Ley Fabril</th><th>semana laboral legal, 13 a 18 años, fábricas textiles</th></tr>
        ${M.HOURS.map(([y, h]) => `<tr><td>${y}</td><td>${h} horas</td></tr>`).join('')}
      </table>
      <p>En Alemania, Bismarck, con la esperanza de restar fuerza a los socialistas, introdujo los primeros seguros nacionales de enfermedad, accidentes y vejez (${L.bismarck[0]}–${L.bismarck[1]}). Los reformadores también impulsaron leyes de educación pública, saneamiento y vivienda.</p>
      <p><b>Reforma y resistencia fuera del Occidente industrial.</b> Algunos Estados de Asia y África buscaron modernizar sus economías y ejércitos como respuesta a las potencias industriales, y encontraron la oposición de las élites establecidas. Las reformas del <b>Tanzimat</b> otomano (${L.tanzimat[0]}–${L.tanzimat[1]}) reorganizaron las leyes, las escuelas y el ejército y prometieron igualdad a todos los súbditos; una constitución de ${L.ottoConst} fue suspendida por el sultán Abdülhamid II dos años después. En China, el <b>Movimiento de Autofortalecimiento</b> (${L.selfStr[0]}–${L.selfStr[1]}) construyó arsenales y astilleros, como el Arsenal de Jiangnan (${L.jiangnan}), conservando el gobierno confuciano; los funcionarios conservadores lo limitaron, la derrota ante Japón en ${L.selfStr[1]} lo dejó al descubierto y la emperatriz viuda Cixi puso fin a la <b>Reforma de los Cien Días</b> de ${L.hundredDays}. La <b>rebelión de los bóxers</b> (${L.boxers[0]}–${L.boxers[1]}) se volvió con violencia contra los extranjeros y los chinos cristianos.</p>
      <p>La figura: la fábrica funciona, sus obreros (${red('red')}) salen a huelga bajo una pancarta y regresan; a su lado, la semana laboral legal (${blue('blue')}) se acorta ley tras ley.</p>`,
    cam: { target: [ST.labor + 0.7, 1.6, 0.2], az: 0, el: 14, dist: 31 }, lit: 'strikers', look: {}, scene: 'labor',
    fig: "Una huelga y la ley",
  },
  {
    kicker: '5.9', title: "La sociedad y la era industrial", sub: "nuevas clases, nuevas ciudades",
    body: `
      <p class="lede">La industrialización transformó la sociedad: quiénes eran las personas, dónde vivían y cómo trabajaban las familias. Creó una nueva <b>clase media</b> y una <b>clase obrera</b> industrial, y llevó a millones de personas del campo a ciudades de rápido crecimiento y muy pobladas.</p>
      <p><b>Nuevas clases.</b> Los dueños de fábricas, los comerciantes, los banqueros, los gerentes y los profesionistas formaron una <b>clase media</b> creciente (la burguesía) que valoraba la educación, el ahorro y la respetabilidad y ganó poder político. La <b>clase obrera</b> vivía de salarios que podían cesar con una crisis o una lesión, trabajaba largas jornadas bajo el reloj y el capataz, y enfrentaba máquinas peligrosas. Las viejas élites terratenientes perdieron riqueza y poder en términos relativos, aunque conservaron buena parte de su estatus.</p>
      <p><b>Familias y género.</b> El trabajo salió del hogar. Las mujeres y los niños trabajaban en fábricas textiles y minas, a menudo por menos paga que los hombres. En las familias de clase media, un ideal de <b>esferas separadas</b> confinaba a las mujeres respetables al hogar y la familia mientras los hombres salían a trabajar; las familias obreras rara vez podían permitírselo. A lo largo del siglo, las leyes contra el trabajo infantil y la escolarización sacaron a los niños de las fábricas.</p>
      <p><b>Urbanización.</b> Las ciudades crecieron más rápido de lo que se podían alojar o limpiar. Hacia ${M.URBAN.half}, la mitad de los británicos vivía en ciudades. Mánchester, «Cottonopolis»:</p>
      <table class="data">
        <tr><th>censo</th>${M.MANCH.map(r => `<th>${r[0]}</th>`).join('')}</tr>
        <tr><td>Mánchester (aprox.)</td>${M.MANCH.map(r => `<td>${n(r[1] * 1000)}</td>`).join('')}</tr>
        <tr><td>Londres (aprox.)</td>${M.LONDON.map(r => `<td>${r[1]} millones</td>`).join('')}</tr>
      </table>
      <p>Los obreros se hacinaban en hileras de casas adosadas y en sótanos sin agua limpia ni drenaje; el humo del carbón oscurecía el aire. El cólera golpeó en 1832, 1848–1849 y 1854; John Snow rastreó un brote de Londres (1854) hasta una sola bomba de agua. El informe de Edwin Chadwick de 1842 encontró que la edad promedio al morir en Mánchester era:</p>
      <table class="data">
        <tr><th>clase</th><th>edad promedio al morir</th></tr>
        ${M.CHADWICK.map(([c, a]) => `<tr><td>${c}</td><td>${a}</td></tr>`).join('')}
      </table>
      <p>(Las muertes infantiles reducían todos los promedios.) Friedrich Engels describió la ciudad en <i>La situación de la clase obrera en Inglaterra</i> (1845). Más adelante en el siglo, el drenaje, el agua limpia, los códigos de construcción y los parques mejoraron poco a poco la vida urbana.</p>
      <p>La figura: Mánchester crece alrededor de su fábrica, una casa adosada ${red('red')} por cada ${n(M.CITY.perHouse * 1000)} personas; ${blue('blue')} villas de clase media se levantan en la orilla, fuera del humo; detrás, la población en papel milimétrico.</p>`,
    cam: { target: [ST.city + 0.4, 1.4, 0.3], az: 0, el: 24, dist: 29 }, lit: 'terraces', look: {}, scene: 'city',
    fig: "La ciudad industrial",
  },
  {
    kicker: '5.10', title: "Continuidad y cambio en la era industrial", sub: "qué cambió y qué no",
    body: `
      <p class="lede">Explicar la continuidad y el cambio significa nombrar qué cambió, qué siguió igual y por qué. Entre ${M.PERIOD.from} y ${M.PERIOD.to} los cambios fueron enormes, pero buena parte del mundo anterior continuó.</p>
      <table class="data">
        <tr><th></th><th>cambió</th><th>continuó</th></tr>
        <tr><td>trabajo y energía</td><td>fábricas, trabajo asalariado, carbón y vapor en los Estados industriales</td><td>la mayoría de la gente del mundo seguía en el campo; la producción manual continuó fuera del núcleo industrial</td></tr>
        <tr><td>la economía mundial</td><td>un Occidente industrial obtenía materias primas y vendía mercancías en todo el mundo; la participación de Asia en la manufactura se derrumbó</td><td>el comercio global, ya enlazado desde los años 1500, siguió creciendo por las viejas rutas marítimas</td></tr>
        <tr><td>gobierno</td><td>repúblicas y constituciones; nacionalismo; nuevas naciones en América, Italia y Alemania</td><td>las monarquías y los imperios terrestres (Rusia, los otomanos, la China Qing, Austria-Hungría) sobrevivieron hasta 1900</td></tr>
        <tr><td>trabajo y derechos</td><td>se abolieron la trata de esclavos y la esclavitud; terminó la servidumbre en Rusia</td><td>el trabajo forzado persistió bajo nuevas formas, como la servidumbre por contrato; las mujeres casi en todas partes no podían votar</td></tr>
        <tr><td>sociedad</td><td>una clase media y una clase obrera; urbanización acelerada</td><td>las élites terratenientes conservaron buena parte de su estatus; el patriarcado se mantuvo</td></tr>
      </table>
      <p><b>¿Por qué el cambio?</b> Las ideas de la Ilustración dieron a la gente razones para derrocar reyes y abolir la esclavitud; la industrialización dio a unos pocos Estados la riqueza y las armas para dominar a otros, el trasfondo del imperialismo de la Unidad 6. <b>¿Por qué la continuidad?</b> La industria se extendió despacio y de forma desigual; las élites se resistieron a las reformas; y las nuevas naciones, como las de América Latina, a menudo conservaron sus antiguas jerarquías sociales.</p>
      <p><b>Comparación.</b> La industrialización en Gran Bretaña fue encabezada por la empresa privada a lo largo de un siglo; en Japón y Rusia la impulsó el Estado en unas pocas décadas. Las revoluciones de Estados Unidos y de Haití lograron la independencia, pero solo la de Haití puso fin también a la esclavitud. Las revoluciones latinoamericanas reemplazaron el dominio español dejando a la élite criolla al mando.</p>
      <p>La figura es el periodo en una sola franja: ${red('red')} las revoluciones políticas y las nuevas naciones sobre la línea, ${blue('blue')} la industria y la tecnología bajo ella, en gris las reformas y las reacciones.</p>`,
    cam: { target: [ST.time - 0.3, 0.6, 0], az: 0, el: 12, dist: 58 }, lit: 'timeline', look: {}, scene: 'time',
    fig: "El período en una tira",
  },
];

const shareFacts = k => s => { const y = M.shareYear(s.c); return [['year', `${Math.round(y)}`], ['share', `${M.shareAt(k, y).toFixed(1)}%`], ['1750 → 1900', `${S[k].v[0]}% → ${S[k].v[5]}%`]]; };
const bookPlate = b => ({ text: `${b.who}, <i>${b.title}</i> (${b.y}): ${b.idea}.`, facts: () => [['published', `${b.y}`], ['idea', b.idea], ['fed', M.DOCS.filter(d => d.from.includes(b.key)).map(d => d.name).join('; ') || '—']] });
const routePlate = r => ({ text: `${r.name}, ${r.y0 ? `construido ${r.y0}–${r.y}` : `from ${r.y}`}.`, facts: () => [['opened', `${r.y}`], ['kind', { rail: 'railway', cable: "cable telegráfico", steam: "línea de vapores" }[r.kind]]] });

export const PLATES = {
  nations: { text: "Las nuevas naciones de América, cada una en rojo desde su independencia; en Europa, Grecia, Bélgica, Italia y Alemania cuando lograron su independencia o se unificaron. Las fronteras de hoy sustituyen a las antiguas: un esquema de cuándo, no un estudio de dónde.", facts: s => { const y = M.atlYear(s.c), r = M.NATIONS.filter(x => x.d1 <= y).map(x => x.name); return [['year', `${Math.round(y)}`], ['latest', r.length ? r[r.length - 1] : '—'], ["libres o unificadas", `${r.length} of ${M.NATIONS.length}`]]; } },
  colonies: { text: "Colonias gobernadas desde Europa. Hacia 1900, las que quedaban en América eran sobre todo británicas (Canadá, el Caribe, Guyana), neerlandesas, francesas y danesas; España perdió Cuba y Puerto Rico en 1898.", facts: () => [["aún colonias en 1900", "Canadá (dominio autónomo desde 1867), Jamaica, las Guayanas, Groenlandia"]] },
  empires: { text: "Las metrópolis imperiales: Gran Bretaña, España, Portugal, Francia y los Países Bajos. España y Portugal perdieron casi todos sus imperios americanos hacia 1826.", facts: () => [["España", "perdieron el continente hacia 1826"], ["Portugal", "Brasil independiente en 1822"], ["Gran Bretaña", "perdió las trece colonias en 1783"]] },
  revfrance: { text: `La Francia revolucionaria: desde la caída de la Bastilla (${M.FRANCE_REV[0]}) pasando por la república (1792) hasta el imperio de Napoleón (${M.FRANCE_REV[1]}).`, facts: () => [['revolution', `${M.FRANCE_REV[0]}`], ['republic', '1792'], ["Napoleón emperador", `${M.FRANCE_REV[1]}`]] },
  revs: { text: "Revoluciones y movimientos nacionalistas, cada marcador surgiendo en su año, de Filadelfia (1776) a La Habana (1898).", facts: s => { const r = M.revAt(M.atlYear(s.c)); return [['year', `${Math.round(M.atlYear(s.c))}`], ['latest', r ? `${r.name}, ${r.y}: ${r.text}` : '—']]; } },
  ...Object.fromEntries(M.BOOKS.map(b => [b.key, bookPlate(b)])),
  independence: { text: "La Declaración de Independencia (1776), escrita sobre todo por Thomas Jefferson: derechos naturales, gobierno por consentimiento y el derecho a abolir un gobierno que los destruya. Las ideas de Locke, casi palabra por palabra.", facts: () => [['adopted', "4 de julio de 1776"], ["se inspiró en", "Locke"]] },
  rights: { text: "La Declaración de los Derechos del Hombre y del Ciudadano (agosto de 1789): derechos iguales, soberanía en la nación, la ley como voluntad general, separación de poderes.", facts: () => [['adopted', "agosto de 1789"], ["se inspiró en", "Locke, Montesquieu, Rousseau"]] },
  boiler: { text: "La caldera: un fuego de carbón hierve el agua; el vapor va por el tubo al cilindro.", facts: () => [['fuel', 'coal']] },
  cylinder: { text: "El cilindro, en corte. El vapor entra por encima del pistón y lo empuja hacia abajo, luego por debajo y lo empuja hacia arriba: la máquina de doble efecto de Watt.", facts: s => [['stroke', Math.cos(M.crank(s.c)) > 0 ? 'down' : 'up'], ["carreras mostradas", `${M.ENGINE.strokes / M.RUN * 60} por minuto`]] },
  condenser: { text: `El condensador separado de Watt (${M.ENGINE.watt}): el vapor gastado se enfría en un recipiente mantenido en agua fría, de modo que el cilindro no tiene que enfriarse y recalentarse en cada carrera. Redujo el consumo de combustible en cerca de tres cuartas partes respecto de la máquina de Newcomen.`, facts: () => [['patent', `${M.ENGINE.watt}`], ['before', `Newcomen, ${M.ENGINE.newcomen}`]] },
  beam: { text: "El balancín oscila sobre su columna: el pistón tira de un extremo y la biela cuelga del otro.", facts: () => [] },
  flywheel: { text: `La manivela y el volante convierten el vaivén en rotación, lo bastante pareja para mover máquinas de hilar y de tejer: la máquina rotativa de Boulton y Watt (${M.ENGINE.rotary}).`, facts: () => [["máquina rotativa", `${M.ENGINE.rotary}`]] },
  coal: { text: "Producción británica de carbón, millones de toneladas largas al año: estimaciones antes de 1854, registros oficiales después. El carbón alimentaba máquinas, hornos y hogares.", facts: s => { const r = M.coalShown(s.c); return [['shown', r ? `${r[0]}: unos ${r[1]} millones de toneladas` : '—'], ['1750 → 1900', `${M.COAL[0][1]} → ${M.COAL[M.COAL.length - 1][1]} millones de toneladas`]]; } },
  ...Object.fromEntries(Object.entries(S).map(([k, v]) => [k, { text: `${v.name}: participación en la producción manufacturera mundial, estimaciones de Bairoch.`, facts: shareFacts(k) }])),
  ...Object.fromEntries(M.ROUTES.map(r => [`rt_${r.key}`, routePlate(r)])),
  egypt: { text: `Egipto bajo Muhammad Ali (${M.EGYPT.from}–${M.EGYPT.to}): fábricas de algodón, arsenales y astilleros estatales para armar un ejército moderno. Se apagaron después de que el tratado de ${M.EGYPT.balta} abriera Egipto a los productos británicos.`, facts: s => [['year', `${Math.round(M.stateYear(s.c))}`], ["impulso estatal", `${Math.round(100 * M.egyptPush(M.stateYear(s.c)))}%`]] },
  japanstate: { text: `El Japón Meiji, desde ${M.MEIJI.y}: el Estado construyó ferrocarriles, fábricas modelo y astilleros, y luego vendió muchos a los zaibatsu.`, facts: s => [['year', `${Math.round(M.stateYear(s.c))}`], ['railway', `${M.MEIJI.rail}`], ["fábrica de Tomioka", `${M.MEIJI.tomioka}`], ["acero de Yawata", `${M.MEIJI.yawata}`]] },
  russiastate: { text: `Rusia: industria impulsada desde arriba tras la liberación de los siervos (1861), y sobre todo bajo Serguéi Witte (${M.WITTE.from}–${M.WITTE.to}): aranceles, préstamos extranjeros, oro, ferrocarriles.`, facts: () => [["patrón oro", `${M.WITTE.gold}`], ['loans', "en su mayoría francés"]] },
  transsib: { text: `El Ferrocarril Transiberiano, de Moscú a Vladivostok: iniciado en ${M.WITTE.transsib}, completado hacia ${M.WITTE.through} (por Manchuria; la ruta totalmente rusa en 1916).`, facts: s => [["construido (se muestra)", `${Math.round(100 * M.transsibU(M.stateYear(s.c)))}%`]] },
  statepins: { text: "Fábricas, ferrocarriles y siderúrgicas que los Estados construyeron o dirigieron.", facts: () => M.STATE_PINS.map(p => [p.name, `${p.y}`]) },
  investors: { text: "Accionistas: muchos pequeños inversionistas que juntan su dinero en una empresa. Con la responsabilidad limitada, cada uno solo podía perder lo que había puesto.", facts: () => [["responsabilidad limitada", `${F.limited} (Britain)`]] },
  exchange: { text: "La bolsa de valores, donde se compraban y vendían acciones de empresas y bonos del gobierno.", facts: () => [["Londres", `${F.lse}`], ["Nueva York", `${F.nyse}`]] },
  gold: { text: "El patrón oro: billetes convertibles en un peso fijo de oro. Hacia 1900, la mayoría de los países industriales lo seguían.", facts: () => [["Gran Bretaña", `${F.ukGold}`], ['Germany', `${F.deGold}`], ["Estados Unidos", `${F.usGold}`]] },
  company: { text: "La empresa: el capital de los accionistas construye y mantiene en marcha la fábrica; sus ganancias se reparten como dividendos.", facts: () => [['capital', "de los accionistas"], ['returns', 'dividends']] },
  market: { text: "Mercancías al mercado: producidas en masa, enviadas dentro y fuera del país, vendidas con marcas y publicidad.", facts: () => [] },
  labmill: { text: "Una fábrica textil: largas jornadas marcadas por el reloj, mujeres y niños entre los obreros, humo de la chimenea de la máquina. El humo se detiene mientras los obreros están en huelga.", facts: s => [['mill', M.strikeOut(s.c) > 0.5 ? "parada (huelga)" : 'running']] },
  strikers: { text: "Obreros en huelga: al dejar de trabajar juntos, un sindicato podía presionar por salarios más altos y jornadas más cortas.", facts: s => [['now', M.strikeOut(s.c) > 0.5 ? "en huelga" : "trabajando"], ["Se funda el TUC", `${L.tuc}`]] },
  hours: { text: "La semana laboral legal de los jóvenes de 13 a 18 años en las fábricas textiles británicas bajo las Leyes Fabriles. Antes de 1833 no tenían ningún límite.", facts: s => { const y = M.labYear(s.c), h = M.hoursAt(y); return [['year', `${Math.round(y)}`], ["semana laboral legal", h ? `${h} hours` : "sin límite"]]; } },
  citymill: { text: "La fábrica en el centro: la ciudad creció alrededor del trabajo, y el humo del carbón colgaba sobre las casas.", facts: () => [] },
  terraces: { text: `Casas adosadas de obreros, una por cada ${n(M.CITY.perHouse * 1000)} personas, hacinadas junto a la fábrica: casas espalda con espalda, sótanos y patios con letrinas y bombas compartidas.`, facts: s => [['year', `${Math.round(M.cityYear(s.c))}`], ["casas mostradas", `${Math.min(Math.floor(M.manchAt(M.cityYear(s.c)) / M.CITY.perHouse), Math.ceil(M.MANCH[2][1] / M.CITY.perHouse))}`]] },
  villas: { text: "Villas de clase media en la orilla de la ciudad, a favor del viento respecto del humo: los primeros suburbios.", facts: () => [["desde aprox.", `${M.CITY.villas}`]] },
  manchester: { text: "Población de Mánchester en los censos de 1801, 1851 y 1901 (aprox.), unida por líneas rectas.", facts: s => [['year', `${Math.round(M.cityYear(s.c))}`], ['people', `unos ${Math.round(M.manchAt(M.cityYear(s.c)))},000`]] },
  timeline: { text: "El periodo en una sola franja, 1750–1900. Rojo: revoluciones políticas y nuevas naciones; azul: industria y tecnología; gris: reformas y reacciones.", facts: s => { const y = M.timeYear(s.c), e = M.eventAt(y); return [['year', `${Math.round(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};
