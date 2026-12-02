// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. One page per topic of the College Board's Period 9 (1980–present). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const [E80, E84] = M.ELECTIONS;
const mn = x => `${x.toFixed(1)} million`;
const n0 = x => Math.round(x).toLocaleString('en-US');
const bn = x => `$${n0(x)} mil millones`;
const tr = x => `$${(x / 1000).toFixed(2)} billones`;
const debt = y => M.DEBT.find(d => d[0] === y)[1];
const at = (S, y) => S.find(d => d[0] === y)[1];
const F = y => M.FOREIGN.find(d => d[0] === y);
const H = y => M.HISPANIC.find(d => d[0] === y);
const seat = (st, k) => M.SEATS[st][k];
const ch = st => { const d = seat(st, 4) - seat(st, 0); return `${d > 0 ? '+' : '−'}${Math.abs(d)}`; };
const yearOf = c => Math.floor(c);
const month = t => { const y = Math.floor(t), m = Math.min(11, Math.floor((t - y) * 12)); return `${["ene", "feb", "mar", "abr", "mayo", "jun", "jul", "ago", "sep", "oct", "nov", "dic"][m]} ${y}`; };
const day = d => { const [y, m, dd] = d.split('-').map(Number); return `${dd} ${["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"][m - 1]} ${y}`; };

export const PAGES = [
  {
    kicker: "Periodo 9", title: "El conservadurismo y la era global", sub: "1980–presente",
    body: `
      <p class="lede">Después de 1980, un movimiento conservador ganó la Casa Blanca y cambió los términos de la política estadounidense; terminó la Guerra Fría; y una economía digital y global, junto con nuevas oleadas de inmigración, transformó el trabajo y la sociedad de Estados Unidos.</p>
      <p><b>El contexto.</b> Hacia 1980, muchos estadounidenses habían perdido la fe en la capacidad del gobierno federal para resolver problemas. La guerra de Vietnam, el escándalo de Watergate, la estanflación y las crisis petroleras de la década de 1970 y la crisis de los rehenes en Irán (1979–1981) erosionaron la confianza. Al mismo tiempo, una <b>Nueva Derecha</b> se organizaba desde la campaña de Barry Goldwater de 1964: conservadores del libre mercado, anticomunistas y conservadores religiosos alarmados por los cambios sociales de las décadas de 1960 y 1970.</p>
      <p>Los tres conceptos clave del periodo:</p>
      <table class="data">
        <tr><th></th><th>concepto clave</th><th>temas</th></tr>
        <tr><td>9.1</td><td>Un movimiento conservador en ascenso logró varias metas políticas y de gobierno en la década de 1980 y siguió moldeando el debate público.</td><td>9.2</td></tr>
        <tr><td>9.2</td><td>Cambio tecnológico, económico y demográfico: las computadoras y el internet, una economía de servicios, el auge del Cinturón del Sol, la inmigración de América Latina y Asia.</td><td>9.4, 9.5</td></tr>
        <tr><td>9.3</td><td>El fin de la Guerra Fría y los nuevos desafíos obligaron a la nación a redefinir su política exterior: intervenciones después de 1991 y la guerra contra el terrorismo tras el 11 de septiembre de 2001.</td><td>9.3, 9.6</td></tr>
      </table>
      <p>Se conecta con periodos anteriores: la Gran Sociedad (8.9) creó los programas que los conservadores atacarían; la distensión (8.2) precedió al fin de la Guerra Fría; la ley de inmigración de 1965 (8.9) abrió el camino a la inmigración de Asia y América Latina; las leyes ambientales de la década de 1970 enmarcaron los debates posteriores sobre el clima.</p>
      <p>La figura es el mundo de ${M.COVER.from} a ${M.COVER.to}. La Unión Soviética y sus satélites en Europa del Este (azul) se hunden entre 1989 y 1991, y dejan a Estados Unidos (rojo) como la única superpotencia. De él salen vínculos rojos a medida que los acuerdos comerciales, la inversión y el internet unen las economías del mundo.</p>`,
    cam: { target: [ST.cover, 0, 2.0], az: 0, el: 58, dist: 86 }, lit: 'bloc', look: {}, scene: 'cover',
    fig: "El mundo, 1980–2020",
  },
  {
    kicker: '9.2', title: "Reagan y el conservadurismo", sub: "la Nueva Derecha en el poder, y los debates posteriores",
    body: `
      <p class="lede">La elección de Ronald Reagan en 1980 permitió a los conservadores recortar impuestos y continuar la desregulación, aunque gran parte del gobierno que criticaban siguió en pie porque los votantes lo querían.</p>
      <p><b>La Nueva Derecha.</b> Sus raíces: la <i>National Review</i> de William F. Buckley (1955); la economía de libre mercado de Milton Friedman; la campaña de Phyllis Schlafly que detuvo la Enmienda de Igualdad de Derechos; la rebelión fiscal de la Proposición 13 de California (1978); y la <b>Derecha Religiosa</b>, evangélicos y otros conservadores religiosos organizados en grupos como la <b>Mayoría Moral</b> de Jerry Falwell (1979) y Focus on the Family (1977), que se oponían al aborto después de <i>Roe v. Wade</i> y querían valores familiares tradicionales en la vida pública.</p>
      <p><b>1980.</b> Reagan venció a Jimmy Carter por ${E80.ev[0]} votos electorales contra ${E80.ev[1]}, y ganó ${E80.states[0]} estados; los republicanos tomaron el Senado. Su coalición unió a conservadores empresariales, la Derecha Religiosa, sureños blancos y los “demócratas de Reagan”, votantes obreros que habían abandonado el partido del New Deal. En su discurso de toma de posesión dijo que “${M.REAGAN.quote}”.</p>
      <p><b>Reaganomía.</b> La <b>economía de la oferta</b> sostenía que impuestos más bajos estimularían la inversión y el crecimiento. La Ley de Recuperación Económica de 1981 redujo la tasa máxima del impuesto sobre la renta de ${M.topRate(1980)}% a ${M.topRate(1982)}%; la Ley de Reforma Fiscal de 1986 la llevó a ${M.topRate(1988)}%. Reagan continuó la <b>desregulación</b> iniciada con Carter (aerolíneas, transporte de carga) y despidió a los controladores aéreos en huelga (PATCO, 1981), un golpe al movimiento obrero. Con los recortes de impuestos y el aumento de la defensa, la deuda federal bruta creció de ${tr(debt(1980))} (1980) a ${tr(debt(1989))} (1989).</p>
      <p><b>Los límites.</b> Los conservadores sostenían que los programas liberales, como la asistencia social, no reducían la pobreza, pero el Seguro Social y Medicare siguieron siendo populares y en gran medida intactos. Reagan movió los tribunales hacia la derecha: Sandra Day O’Connor (1981, la primera mujer jueza de la Corte), Antonin Scalia, Anthony Kennedy; William Rehnquist llegó a ser presidente de la Corte. En ${E84.year} ganó ${E84.states[0]} estados y ${E84.ev[0]} votos electorales.</p>
      <p><b>Después de Reagan.</b> George H. W. Bush (1989–1993) aceptó un aumento de impuestos en 1990. Bill Clinton, un “Nuevo Demócrata”, firmó el TLCAN y, después de que el <b>Contrato con América</b> de Newt Gingrich dio a los republicanos la Cámara en 1994 por primera vez en cuarenta años, una reforma de la asistencia social (1996) que reemplazó la AFDC con ayuda por tiempo limitado. Siguieron los debates sobre el libre comercio, el alcance de la <b>red de protección social</b> (salud, asistencia social) y la reforma del sistema financiero. También hubo intensos debates sobre inmigración, diversidad y acción afirmativa, roles de género y estructuras familiares, y la crisis del sida, que activistas como ACT UP (1987) presionaron al gobierno a enfrentar.</p>
      <table class="data">
        <tr><th>ley</th><th>tasa máxima del impuesto sobre la renta</th></tr>
        <tr><td>antes de 1981</td><td>${M.topRate(1980)}%</td></tr>
        <tr><td>Ley de Recuperación Económica, 1981</td><td>${M.topRate(1982)}% (desde 1982)</td></tr>
        <tr><td>Ley de Reforma Fiscal, 1986</td><td>${M.topRate(1988)}% (desde 1988)</td></tr>
      </table>`,
    cam: { target: [ST.reagan - 3.2, 2.2, -3.2], az: 0, el: 36, dist: 62 }, lit: 'reaganStates', look: {}, scene: 'reagan',
    fig: "Las elecciones de 1980 y 1984; la Reaganomía",
  },
  {
    kicker: '9.3', title: "El fin de la Guerra Fría", sub: "de la acumulación de armas al colapso de la Unión Soviética",
    body: `
      <p class="lede">Reagan se opuso al comunismo con discursos, diplomacia, intervenciones militares limitadas y una acumulación de armas nucleares y convencionales; luego, con Mijaíl Gorbachov, negoció. Entre 1989 y 1991 el bloque soviético se desmoronó.</p>
      <p><b>La Guerra Fría de Reagan.</b> Abandonó la distensión, llamó a la Unión Soviética “imperio del mal” (1983) y propuso la <b>Iniciativa de Defensa Estratégica</b> (IDE, “Guerra de las Galaxias”), un escudo antimisiles en el espacio. El gasto federal en defensa (en dólares corrientes) subió de ${bn(M.DEFENSE.y1980)} al año (1980) a ${bn(M.DEFENSE.y1989)} (1989). La <b>Doctrina Reagan</b> apoyó a fuerzas anticomunistas: los muyahidines afganos contra la ocupación soviética, la Contra contra el gobierno sandinista de Nicaragua. Tropas de EE. UU. invadieron Granada (1983). En el <b>caso Irán-Contra</b> (revelado en 1986), funcionarios vendieron armas en secreto a Irán y enviaron las ganancias a la Contra, desafiando la Enmienda Boland del Congreso.</p>
      <p><b>Gorbachov.</b> Líder desde 1985, intentó rescatar una economía soviética estancada con la <b>glásnost</b> (apertura) y la <b>perestroika</b> (reestructuración). Él y Reagan se reunieron en Ginebra (1985), Reikiavik (1986) y Washington, donde firmaron el <b>Tratado INF</b> (1987), el primero que eliminó toda una clase de misiles nucleares. En Berlín, en 1987, Reagan dijo: “Señor Gorbachov, ¡derribe este muro!”.</p>
      <p><b>1989–1991.</b> Gorbachov no quiso usar la fuerza para retener Europa del Este. Solidaridad ganó elecciones en Polonia; los gobiernos comunistas cayeron en toda la región; el ${day('1989-11-09')} Alemania Oriental abrió el Muro de Berlín. Alemania se reunificó en 1990. Las repúblicas soviéticas declararon su independencia y el ${day('1991-12-26')} la URSS se disolvió en quince estados. Los historiadores sopesan las causas: el gasto militar y la presión de Estados Unidos, la diplomacia de Reagan y los cambios políticos y problemas económicos dentro de la Unión Soviética y Europa del Este influyeron.</p>
      <table class="data">
        <tr><th>año</th><th>suceso</th></tr>
        ${M.COLD_DATES.map(([y, t]) => `<tr><td>${y}</td><td>${t}</td></tr>`).join('')}
      </table>
      <p><b>Después de la Guerra Fría.</b> George H. W. Bush habló de un “nuevo orden mundial”. EE. UU. invadió Panamá (1989) y encabezó una coalición respaldada por la ONU que expulsó a Irak de Kuwait en la <b>Guerra del Golfo Pérsico</b> (1991). Hubo nuevas misiones militares y de paz en Somalia, Bosnia (los Acuerdos de Dayton, 1995) y Kosovo (1999); la OTAN incorporó a antiguos estados del Pacto de Varsovia; Clinton fue anfitrión de los <b>Acuerdos de Oslo</b> (1993) entre israelíes y palestinos y promovió el comercio mediante la APEC. Los estadounidenses siguieron debatiendo cuándo y cómo usar el poder de Estados Unidos.</p>`,
    cam: { target: [ST.cold + 1.8, 0.4, 4.8], az: 0, el: 48, dist: 68 }, lit: 'free', look: {}, scene: 'cold',
    fig: "El bloque soviético se desintegra, 1989–1991",
  },
  {
    kicker: '9.4', title: "Una economía que cambia", sub: "computadoras, internet, servicios y comercio global",
    body: `
      <p class="lede">La tecnología digital elevó la productividad y metió más a Estados Unidos en la economía mundial. Los empleos pasaron de la manufactura a los servicios, los sindicatos se redujeron y los salarios de las clases trabajadora y media se estancaron mientras crecía la desigualdad.</p>
      <p><b>La revolución digital.</b> Las computadoras salieron de los laboratorios militares y las grandes empresas hacia los hogares y las oficinas: la Apple II (1977) y la IBM PC (1981), el software de Microsoft, y luego el internet, nacido de ARPANET del Departamento de Defensa. La World Wide Web de Tim Berners-Lee (1991) y los primeros navegadores populares (1993) lo abrieron a todos. El comercio electrónico, los buscadores y, después de 2007, los teléfonos inteligentes y las redes sociales transformaron la vida diaria, dieron a la gente mucho más acceso a la información y crearon nuevas conductas y redes sociales. El auge de las <b>puntocom</b> terminó en un desplome en 2000.</p>
      <p><b>Globalización.</b> Las comunicaciones digitales permitieron a las empresas estadounidenses comerciar, invertir y producir en todo el mundo. El <b>Tratado de Libre Comercio de América del Norte</b> (TLCAN, 1994) eliminó la mayoría de las barreras comerciales con Canadá y México; la Organización Mundial del Comercio siguió en 1995, y China se unió en 2001. Los consumidores ganaron bienes más baratos; muchas ciudades industriales perdieron sus plantas, y el libre comercio siguió siendo polémico.</p>
      <p><b>Más servicios, menos manufactura.</b> El empleo manufacturero llegó a su máximo en ${M.MFG_JOBS.peakYear} con ${mn(M.MFG_JOBS.peak / 1000)} empleos y bajó a ${mn(M.MFG_JOBS.y2010 / 1000)} para 2010, por la automatización y la competencia de las importaciones. Los empleos en servicios (salud, comercio minorista, finanzas, educación, software) casi se duplicaron, de ${mn(M.SERV_N[0][1])} en 1980 a ${mn(M.SERV_N[M.SERV_N.length - 1][1])} en 2024. El Noreste y el Medio Oeste industriales se convirtieron en el <b>Cinturón del Óxido</b>.</p>
      <table class="data">
        <tr><th></th><th>década de 1980</th><th>2000</th><th>2024</th></tr>
        <tr><td>manufactura, % de los empleos</td><td>${at(M.MFG, 1980)} (1980)</td><td>${at(M.MFG, 2000)}</td><td>${at(M.MFG, 2024)}</td></tr>
        <tr><td>afiliados a sindicatos, % de los trabajadores</td><td>${at(M.UNION, 1983)} (1983)</td><td>${at(M.UNION, 2000)}</td><td>${at(M.UNION, 2024)}</td></tr>
        <tr><td>servicios, % de los empleos</td><td>${at(M.SERV, 1980)} (1980)</td><td>${at(M.SERV, 2000)}</td><td>${at(M.SERV, 2024)}</td></tr>
      </table>
      <p><b>Trabajo y salarios.</b> La afiliación sindical cayó a la mitad, sobre todo en la industria privada, a medida que desaparecían los empleos fabriles sindicalizados y los empleadores y las leyes se volvían menos favorables a la organización. Los salarios reales de los estadounidenses de las clases trabajadora y media se estancaron, mientras los ingresos de los más ricos subían rápido: una brecha creciente entre ricos y pobres. Muchas familias solo se mantuvieron a flote sumando un segundo ingreso, a menudo el de una mujer, o endeudándose.</p>
      <p>La figura dibuja las dos proporciones año por año (fuente: la Oficina de Estadísticas Laborales). A la izquierda, una fábrica se hunde junto con el número de empleos manufactureros y una torre se eleva con los del sector servicios, una ventana por cada tres millones.</p>`,
    cam: { target: [ST.econ - 2.4, 0.2, 0], az: 0, el: 18, dist: 58 }, lit: 'mfg', look: {}, scene: 'econ',
    fig: "Manufactura, servicios y sindicatos, 1980–2024",
  },
  {
    kicker: '9.5', title: "Migración e inmigración en las décadas de 1990 y 2000", sub: "el Cinturón del Sol y los recién llegados de América Latina y Asia",
    body: `
      <p class="lede">Los estadounidenses siguieron mudándose al sur y al oeste, y el Sur y el Oeste ganaron peso político, económico y cultural. La inmigración de América Latina y Asia aumentó de forma notable, cambió la cultura estadounidense y aportó una fuerza laboral importante.</p>
      <p><b>El Cinturón del Sol.</b> Los empleos en defensa, aeroespacial, energía y tecnología, el aire acondicionado, los costos e impuestos más bajos y los jubilados atrajeron gente al Sur y al Suroeste: a Houston, Dallas, Atlanta, Phoenix, Las Vegas y Florida, y al Silicon Valley de California. Atlanta y otras ciudades del Sur se volvieron centros de negocios y de cultura popular, como el hip-hop. Los escaños de la Cámara, y con ellos los votos electorales, siguen a la población. Después de cada censo se movieron:</p>
      <table class="data">
        <tr><th>Escaños de la Cámara</th>${M.CENSUS.map(y => `<th>${y}</th>`).join('')}<th>cambio</th></tr>
        ${['TX', 'FL', 'CA', 'AZ', 'NY', 'PA', 'OH', 'IL', 'MI'].map(st => `<tr><td>${st}</td>${M.SEATS[st].map(v => `<td>${v}</td>`).join('')}<td>${ch(st)}</td></tr>`).join('')}
      </table>
      <p>Gran parte del Cinturón del Sol votó por los republicanos en este periodo, así que su crecimiento sumó peso político al movimiento conservador.</p>
      <p><b>La nueva inmigración.</b> La Ley de Inmigración y Nacionalidad de 1965 había terminado con las cuotas de origen nacional. La población nacida en el extranjero creció de ${mn(F(1980)[1])} (${F(1980)[2]}% de los estadounidenses) en 1980 a ${mn(F(2000)[1])} (${F(2000)[2]}%) en 2000 y ${mn(F(2022)[1])} (${F(2022)[2]}%) en 2022. La mayoría venía de América Latina (sobre todo México, también Centroamérica y el Caribe) y de Asia (China, India, Filipinas, Vietnam, Corea). Los hispanos crecieron de ${mn(H(1980)[1])} (${H(1980)[2]}%) en 1980 a ${mn(H(2020)[1])} (${H(2020)[2]}%) en 2020; los asiático-estadounidenses de cerca de ${M.ASIAN[0][1]} millones a ${M.ASIAN[1][1]} millones (las categorías del censo difieren).</p>
      <p><b>Leyes y debates.</b> La <b>Ley de Reforma y Control de la Inmigración</b> (IRCA, ${M.IRCA.year}) dio estatus legal a unos ${M.IRCA.legalized} millones de inmigrantes indocumentados y, por primera vez, sancionó a los empleadores que contrataban trabajadores sin papeles. La Ley de Inmigración de 1990 aumentó el número de inmigrantes legales. La Proposición 187 de California (1994) intentó negar servicios públicos a los inmigrantes indocumentados y fue bloqueada en los tribunales. Los estadounidenses debatieron la seguridad fronteriza, un camino a la ciudadanía, la educación bilingüe y el costo y la aportación de los inmigrantes.</p>
      <p><b>Efectos.</b> Los inmigrantes trabajaron en la agricultura, la construcción, los servicios y la alta tecnología. La televisión en español (Univision), la comida, la música y obras literarias como <i>The Joy Luck Club</i> (1989) de Amy Tan entraron a la corriente principal, y el estereotipo de los asiático-estadounidenses como “minoría modelo” ocultó la diversidad de sus comunidades.</p>`,
    cam: { target: [ST.mig - 1.0, 0.4, 0.4], az: 0, el: 52, dist: 56 }, lit: 'gain', look: {}, scene: 'mig',
    fig: "Los escaños de la Cámara se mueven al Cinturón del Sol",
  },
  {
    kicker: '9.6', title: "Desafíos del siglo 21", sub: "terrorismo, guerra, libertad, energía y una crisis financiera",
    body: `
      <p class="lede">Después de los ataques del 11 de septiembre de 2001, la política exterior estadounidense se centró en combatir el terrorismo, con guerras largas y polémicas en Afganistán e Irak. En el país se debatió sobre seguridad y libertades civiles, petróleo y clima, y cómo recuperarse de la peor crisis financiera desde la década de 1930.</p>
      <p><b>9/11.</b> Diecinueve secuestradores de <b>al-Qaeda</b>, la red de Osama bin Laden, tomaron cuatro aviones comerciales: dos se estrellaron contra el World Trade Center en Nueva York, uno contra el Pentágono y uno cayó en Pensilvania después de que sus pasajeros se resistieron. Murieron ${n0(M.TERROR.dead911)} personas.</p>
      <p><b>Las guerras.</b> El ${day('2001-10-07')} EE. UU. atacó Afganistán, cuyo gobierno talibán daba refugio a al-Qaeda. El ${day('2003-03-20')} invadió Irak, citando armas de destrucción masiva que nunca se encontraron; Saddam Hussein cayó, pero siguieron una insurgencia y una guerra sectaria. Las fuerzas de EE. UU. en Irak llegaron a unos ${n0(M.TERROR.iraqPeak)} durante el “refuerzo” de 2007 y se retiraron en diciembre de 2011. Bin Laden fue abatido en Pakistán en mayo de 2011. La guerra de Afganistán, la más larga de la historia de Estados Unidos, llegó a cerca de ${n0(M.TERROR.afgPeak)} soldados en 2010–11 y terminó con la retirada en agosto de 2021 cuando los talibanes retomaron el país. Murieron ${M.TERROR.iraqDead[0].toUpperCase() + M.TERROR.iraqDead.slice(1)} militares estadounidenses en Irak y ${M.TERROR.afgDead} en Afganistán, y muchos más iraquíes y afganos.</p>
      <p><b>Seguridad y libertad.</b> La <b>Ley PATRIOTA de EE. UU.</b> (2001) amplió los poderes de vigilancia del gobierno; se creó el Departamento de Seguridad Nacional (2002). La detención indefinida en la bahía de Guantánamo, los métodos duros de interrogatorio y los abusos en Abu Ghraib (2004), y la vigilancia masiva de la Agencia de Seguridad Nacional plantearon dudas sobre las libertades civiles y los derechos humanos, igual que los prejuicios contra los estadounidenses musulmanes y árabes.</p>
      <p><b>Energía y medio ambiente.</b> El conflicto en el Medio Oriente, rico en petróleo, y las pruebas del cambio climático alimentaron debates sobre la dependencia de los combustibles fósiles y el efecto del consumo en el medio ambiente: sobre la perforación y el fracking, las normas de combustible y la energía renovable, y los acuerdos internacionales sobre emisiones (Kioto, 1997; París, 2015).</p>
      <p><b>La crisis financiera.</b> Una burbuja inmobiliaria construida sobre hipotecas “subprime” de alto riesgo estalló; Lehman Brothers quebró en septiembre de 2008. El Congreso aprobó un rescate bancario de ${bn(M.CRISIS.tarp)} (TARP) y, en 2009, un estímulo de ${bn(M.CRISIS.arra)}. La <b>Gran Recesión</b> duró de ${M.CRISIS.recession[0]} a ${M.CRISIS.recession[1]}; el desempleo llegó a su máximo de ${M.CRISIS.peak.toFixed(1)}% en ${M.CRISIS.peakMonth}. La Ley Dodd–Frank (2010) endureció la regulación financiera. En 2020 la pandemia de COVID-19 volvió a elevar brevemente el desempleo.</p>
      <p>A pesar de estos desafíos, Estados Unidos siguió siendo la principal potencia del mundo, con la mayor economía y el mayor ejército.</p>`,
    cam: { target: [ST.war + 1.2, 2.6, -3.0], az: 0, el: 32, dist: 68 }, lit: 'afghan', look: {}, scene: 'war',
    fig: "La guerra contra el terrorismo; la Gran Recesión",
  },
  {
    kicker: '9.7', title: "La causalidad en el Periodo 9", sub: "qué cambió después de 1980 y qué lo causó",
    body: `
      <p class="lede">La habilidad del periodo es la causalidad: explicar las causas y los efectos del cambio y sopesar cuáles importaron más. La pregunta del College Board para ella: ¿qué tan significativos fueron los efectos del cambio después de 1980 en la identidad nacional estadounidense?</p>
      <p>En la línea, cada suceso se eleva en su año (rojo la política, azul el mundo, gris la economía y la sociedad), y arcos de tinta unen las causas con sus efectos.</p>
      <table class="data">
        <tr><th>causa</th><th>efecto</th></tr>
        <tr><td>la pérdida de confianza en el gobierno en la década de 1970; la organización de la Nueva Derecha</td><td>la elección de Reagan (1980); recortes de impuestos y desregulación</td></tr>
        <tr><td>la acumulación de armas; las reformas de Gorbachov; el fracaso económico soviético; las revueltas de los europeos del Este</td><td>el fin de la Guerra Fría (1989–1991)</td></tr>
        <tr><td>el fin de la Guerra Fría</td><td>nuevas intervenciones (Guerra del Golfo, Bosnia, Kosovo); debates sobre el poder de Estados Unidos</td></tr>
        <tr><td>las computadoras y el internet; el libre comercio (TLCAN, la OMC)</td><td>una economía de servicios; menos empleos fabriles y sindicales; salarios estancados, desigualdad creciente</td></tr>
        <tr><td>la ley de inmigración de 1965; los empleos y las economías de América Latina y Asia</td><td>una nación más diversa; debates sobre la política migratoria</td></tr>
        <tr><td>los empleos y el clima en el Sur y el Oeste</td><td>el crecimiento y el peso político del Cinturón del Sol</td></tr>
        <tr><td>los ataques del 9/11</td><td>guerras en Afganistán e Irak; la Ley Patriota y Seguridad Nacional; debates sobre la libertad</td></tr>
        <tr><td>la burbuja inmobiliaria y los préstamos de riesgo</td><td>la crisis de 2008 y la Gran Recesión; rescate bancario, estímulo, Dodd–Frank</td></tr>
      </table>
      <p><b>Cómo construir un argumento.</b> Una respuesta sólida sopesa las causas en lugar de enumerarlas. ¿Se ganó la Guerra Fría por la presión de Estados Unidos, o el sistema soviético se derrumbó desde dentro? ¿La caída de la manufactura se debió más al comercio o a la tecnología? ¿El movimiento conservador redujo el gobierno, o sobre todo cambió sus prioridades? La evidencia puede apoyar más de una respuesta: corrobora, matiza o modifica una afirmación con evidencia que apunta en sentido contrario.</p>
      <p><b>Continuidad y cambio.</b> Los debates sobre el tamaño del gobierno, la inmigración y el papel de Estados Unidos en el mundo vienen desde los primeros periodos del curso hasta hoy. Lo que cambió fue su escenario: una sola superpotencia, una economía digital y global, y una población más diversa que nunca. Las elecciones registraron el cambio: en 2008 los estadounidenses eligieron a Barack Obama, el primer presidente afroamericano.</p>`,
    cam: { target: [ST.cause - 1.0, 0.6, -3.6], az: 0, el: 60, dist: 84 }, lit: 'causes', look: {}, scene: 'cause',
    fig: "El Periodo 9 en una línea",
  },
];

const ev = s => M.electionAt(M.reaganYear(s.c));
const cy = s => M.coldYear(s.c), wy = s => M.warYear(s.c), ey = s => M.econYear(s.c);

export const PLATES = {
  // cover
  world: { text: "El mundo como casillas hexagonales de relieve de papel. Su año va de 1980 a 2020.", facts: s => [['year', `${yearOf(M.coverYear(s.c))}`], ['superpowers', M.coverYear(s.c) < M.WALL.soviet ? '2' : '1']] },
  usa: { text: "Estados Unidos: después de 1991, la única superpotencia del mundo, con la mayor economía y el mayor ejército.", facts: () => [["nacidos en el extranjero, 1980", `${F(1980)[2]}%`], ["nacidos en el extranjero, 2022", `${F(2022)[2]}%`]] },
  bloc: { text: "La Unión Soviética y sus satélites del Pacto de Varsovia. Entre junio de 1989 y diciembre de 1991, el gobierno comunista de cada país cayó o su república declaró la independencia.", facts: s => { const y = M.coverYear(s.c), b = M.lastBreak(y); return [["separados", `${M.leftBy(y)} of ${M.leftBy(3000)}`], ['latest', b ? `${M.nameOf(b.country)}, ${month(b.t)}` : "ninguna aún"]]; } },
  links: { text: "Vínculos de una economía global: comercio con Japón en la década de 1980, la World Wide Web del CERN (1991), el TLCAN (1994), software y servicios de India, y el ingreso de China a la Organización Mundial del Comercio (2001). Las cuentas rojas son bienes, dinero y datos en movimiento.", facts: s => [['year', `${yearOf(M.coverYear(s.c))}`], ['NAFTA', '1994'], ['WTO', "1995; China se une en 2001"]] },
  // 9.2
  us80: { text: "Los 48 estados contiguos, cada uno elevado en el color del candidato que lo ganó. Los resultados llegan desde el este conforme cierran las casillas.", facts: s => { const e = ev(s); return [['election', `${e.year}`], ["votos electorales", `${e.r} ${e.ev[0]}, ${e.d} ${e.ev[1]}`], ["voto popular", `${e.pop[0]}% a ${e.pop[1]}%${e.third ? `; ${e.third[0]} ${e.third[1]}%` : ''}`]]; } },
  reaganStates: { text: "Estados ganados por Reagan. En 1980 ganó todos menos seis estados y DC; en 1984, todos menos Minnesota, el estado natal de su oponente Walter Mondale, y DC.", facts: s => { const e = ev(s); return [['election', `${e.year}`], ['states', `${e.states[0]}`], ["votos electorales", `${e.ev[0]}`]]; } },
  demStates: { text: "Estados ganados por su oponente demócrata: Jimmy Carter en 1980 (Georgia, Minnesota, Maryland, Virginia Occidental, Rhode Island, Hawái), Walter Mondale en 1984 (Minnesota). Cada uno también ganó DC.", facts: s => { const e = ev(s); return [['election', `${e.year}`], ['candidate', e.d], ["votos electorales", `${e.ev[1]}`]]; } },
  taxRate: { text: "La tasa máxima del impuesto federal sobre la renta, la que se paga en el tramo más alto de ingresos. La economía de la oferta sostenía que reducirla estimularía la inversión. Los postes marcan las dos leyes tal como se firmaron.", facts: s => [['year', `${yearOf(M.reaganYear(s.c))}`], ["tasa máxima", `${M.topRate(M.reaganYear(s.c))}%`], ['laws', "ERTA 1981; Ley de Reforma Fiscal 1986"]] },
  debt: { text: "Deuda federal bruta al cierre de cada año fiscal. Los recortes de impuestos y el mayor gasto en defensa, con los programas internos casi intactos, trajeron grandes déficits.", facts: s => { const y = Math.min(M.reaganYear(s.c), 1989); return [['year', `${yearOf(y)}`], ['debt', tr(M.debtAt(y))], ["déficit 1980 → 1986", `${bn(M.DEFICIT.y1980)} → ${bn(M.DEFICIT.peak)}`]]; } },
  // 9.3
  europe: { text: "Europa y la Unión Soviética occidental. El mapa va de la elección polaca de junio de 1989 al fin de la Unión Soviética en diciembre de 1991.", facts: s => [['date', month(cy(s))]] },
  bloc89: { text: "El bloque soviético: las repúblicas soviéticas y los estados del Pacto de Varsovia de Europa del Este, bajo gobierno comunista respaldado por Moscú.", facts: s => [['date', month(cy(s))], ["aún en el bloque", `${M.leftBy(3000) - M.leftBy(cy(s))} of ${M.leftBy(3000)}`]] },
  free: { text: "Países que se han separado: sus gobiernos comunistas cayeron en 1989 y las repúblicas soviéticas declararon la independencia en 1990–1991.", facts: s => { const b = M.lastBreak(cy(s)); return [["separados", `${M.leftBy(cy(s))} of ${M.leftBy(3000)}`], ['latest', b ? `${M.nameOf(b.country)}: ${b.what}` : "ninguna aún"], ['when', b ? day(b.date) : '']]; } },
  wall: { text: "El Muro de Berlín: segmentos de concreto coronados por un tubo redondo, una franja de la muerte, torres de vigilancia y un muro interior, con la Puerta de Brandeburgo atrapada en la franja (donde Reagan dijo “¡Derribe este muro!” en 1987). Aisló a Berlín Occidental de Alemania Oriental desde 1961; en la noche del 9 de noviembre de 1989 se abrieron sus pasos, y durante 1990 fue demolido.", facts: s => [['built', `${M.WALL.built}`], ['opened', day('1989-11-09')], ["personas muertas en él", `al menos ${M.WALL.dead}`], ['date', month(cy(s))]] },
  east: { text: "Berlineses del Este. Tras un anuncio confuso el 9 de noviembre de 1989, las multitudes se reunieron en los pasos hasta que los guardias las dejaron pasar.", facts: () => [["noche del", day('1989-11-09')]] },
  west: { text: "Berlineses del Oeste, que recibieron a las multitudes que cruzaban y se subieron al Muro.", facts: () => [["Alemania reunificada", day('1990-10-03')]] },
  // 9.4
  jobsBoard: { text: "Proporciones de empleos, año por año, de la Oficina de Estadísticas Laborales.", facts: s => [['year', `${yearOf(ey(s))}`]] },
  mfg: { text: "Manufactura: su proporción de los empleos no agrícolas (la curva) y el número de empleos (la fábrica). La automatización y las importaciones redujeron los empleos fabriles; la producción siguió creciendo.", facts: s => [['year', `${yearOf(ey(s))}`], ["proporción de empleos", `${M.lerpSeries(M.MFG, ey(s)).toFixed(1)}%`], ['jobs', mn(M.lerpSeries(M.MFG_N, ey(s)))]] },
  union: { text: "Afiliados a sindicatos como proporción de los trabajadores asalariados (la serie comienza en 1983).", facts: s => { const y = Math.max(ey(s), 1983); return [['year', `${yearOf(y)}`], ["afiliados a sindicatos", `${M.lerpSeries(M.UNION, y).toFixed(1)}%`]]; } },
  milestones: { text: "Hitos de la tecnología y el comercio.", facts: () => M.MILESTONES.map(([y, n]) => [n, `${y}`]) },
  jobs: { text: `La fábrica se hunde con el número de empleos manufactureros; la torre se eleva con los empleos en servicios. Cada figura al frente representa ${M.JOBS_PER_FIGURE} millones de empleos.`, facts: s => [['manufacturing', mn(M.lerpSeries(M.MFG_N, ey(s)))], ['services', mn(M.lerpSeries(M.SERV_N, ey(s)))]] },
  services: { text: "Empleos en servicios: comercio minorista, salud, educación, finanzas, gobierno, software y más. Una ventana por cada tres millones.", facts: s => [['year', `${yearOf(ey(s))}`], ['jobs', mn(M.lerpSeries(M.SERV_N, ey(s)))], ["proporción de empleos", `${M.lerpSeries(M.SERV, ey(s)).toFixed(1)}%`]] },
  // 9.5
  us: { text: "Estados Unidos después de cada censo, de 1990 a 2020: cada estado elevado según los escaños de la Cámara que ha ganado (rojo) o perdido (azul) desde el censo de 1980.", facts: s => [['census', `${M.CENSUS[Math.min(4, Math.round(M.migK(s.c)))]}`], ["escaños movidos desde 1980", `${M.movedBy(Math.round(M.migK(s.c)))}`]] },
  gain: { text: "Estados que ganan escaños en la Cámara: el Cinturón del Sol del Sur y el Oeste.", facts: s => { const k = Math.round(M.migK(s.c)); return ['TX', 'FL', 'CA', 'AZ', 'GA'].map(st => [st, `${M.SEATS[st][k]} escaños (${M.SEATS[st][k] - M.SEATS[st][0] >= 0 ? '+' : '−'}${Math.abs(M.SEATS[st][k] - M.SEATS[st][0])})`]); } },
  loss: { text: "Estados que pierden escaños en la Cámara: el Noreste y el Medio Oeste industrial.", facts: s => { const k = Math.round(M.migK(s.c)); return ['NY', 'PA', 'OH', 'IL', 'MI'].map(st => [st, `${M.SEATS[st][k]} escaños (−${M.SEATS[st][0] - M.SEATS[st][k]})`]); } },
  migrants: { text: "Gente en movimiento: inmigrantes de México, Centroamérica y el Caribe (al norte por la frontera y los estrechos) y de Asia (a través del Pacífico), y estadounidenses que se mudan del Cinturón del Óxido y el Noreste al Cinturón del Sol (gris).", facts: () => [["nacidos en el extranjero, 1980", `${mn(F(1980)[1])} (${F(1980)[2]}%)`], ["nacidos en el extranjero, 2000", `${mn(F(2000)[1])} (${F(2000)[2]}%)`], ["nacidos en el extranjero, 2022", `${mn(F(2022)[1])} (${F(2022)[2]}%)`]] },
  // 9.6
  warmap: { text: "De Nueva York y Washington, atacadas el 11 de septiembre de 2001, a Afganistán e Irak.", facts: s => [['date', month(wy(s))]] },
  afghan: { text: "La guerra de Afganistán: desde octubre de 2001 contra al-Qaeda y el gobierno talibán que le daba refugio; la guerra más larga de la historia de Estados Unidos. La fuerza crece y se reduce con los niveles de tropas de EE. UU. El marcador en Pakistán es Abbottabad, donde fuerzas de EE. UU. abatieron a Osama bin Laden en mayo de 2011.", facts: () => [['began', day('2001-10-07')], ['peak', `cerca de ${n0(M.TERROR.afgPeak)} soldados de EE. UU. (2010–11)`], ["muertes de EE. UU.", M.TERROR.afgDead], ['ended', day('2021-08-30')]] },
  iraq: { text: "La guerra de Irak: una invasión en marzo de 2003 que derrocó a Saddam Hussein, seguida de años de insurgencia. La fuerza crece y se reduce con los niveles de tropas de EE. UU.", facts: () => [['began', day('2003-03-20')], ['peak', `cerca de ${n0(M.TERROR.iraqPeak)} soldados de EE. UU. (2007)`], ["muertes de EE. UU.", M.TERROR.iraqDead], ["retirada de las fuerzas de EE. UU.", day('2011-12-18')]] },
  unemp: { text: "La tasa de desempleo, promedios anuales. La Gran Recesión siguió al estallido de la burbuja inmobiliaria; el pico de 2020 es la pandemia de COVID-19. Los postes marcan la quiebra de Lehman Brothers y la emergencia nacional por el COVID-19.", facts: s => { const y = Math.min(Math.max(wy(s), 2000.5), 2021.5); return [['year', `${yearOf(y)}`], ['unemployment', `${M.unempAt(y).toFixed(1)}%`], ["pico mensual", `${M.CRISIS.peak.toFixed(1)}%, ${M.CRISIS.peakMonth}`]]; } },
  // 9.7
  line: { text: "El Periodo 9 en una línea: cada suceso se eleva en su año.", facts: s => [['year', `${yearOf(M.causeYear(s.c))}`]] },
  presidents: { text: "Presidentes del periodo en la línea.", facts: () => M.PRESIDENTS.map(([a, b, n]) => [n, `${a}–${b}`]) },
  row0: { text: "Política: elecciones, leyes y el papel del gobierno.", facts: () => M.EVENTS.filter(e => e.row === 0).map(e => [e.name, `${e.y}`]) },
  row1: { text: "El mundo: el fin de la Guerra Fría y la guerra contra el terrorismo.", facts: () => M.EVENTS.filter(e => e.row === 1).map(e => [e.name, `${e.y}`]) },
  row2: { text: "La economía y la sociedad.", facts: () => M.EVENTS.filter(e => e.row === 2).map(e => [e.name, `${e.y}`]) },
  causes: { text: "Arcos de tinta unen una causa con su efecto, dibujados cuando ocurre el efecto.", facts: () => M.EVENTS.filter(e => e.cause >= 0).map(e => [M.EVENTS[e.cause].name, `→ ${e.name}`]) },
};
