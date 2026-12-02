// The chapter, page by page (one per topic of Period 8 in the College Board's Course and Exam Description, fall 2026):
// text on the left; for the figure, the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const k = x => Math.round(x).toLocaleString('en-US');
const pct = (a, b) => Math.round(100 * (a / b - 1));
const yr = t => Math.floor(t);
const reg = st => M.REG[st];
const W = M.WARHEADS;

export const PAGES = [
  {
    kicker: "Periodo 8", title: "La Guerra Fría y los derechos civiles", sub: '1945–1980',
    body: `
      <p class="lede">Estados Unidos salió de la Segunda Guerra Mundial como la nación más rica y poderosa de la Tierra, y pasó los siguientes treinta y cinco años tratando de liderar un mundo dividido mientras en casa se discutía quién estaba plenamente incluido en la democracia estadounidense.</p>
      <p>La figura es el mundo de ${M.SCN.world.y0} a ${M.SCN.world.y1}. La alianza de la guerra con la Unión Soviética se rompió en menos de dos años. El rojo es Estados Unidos y los aliados que unió a sí mediante tratados; el azul es la Unión Soviética, los estados de su bloque y los demás gobiernos comunistas; el oscuro es el mundo <b>no alineado</b>. Los alfileres son las crisis, una tras otra, en las que los dos bandos estuvieron más cerca de la guerra o combatieron a través de otros.</p>
      <p>El College Board organiza el periodo en torno a tres conceptos clave:</p>
      <table class="data">
        <tr><th>concepto clave</th><th>en resumen</th></tr>
        <tr><td>8.1 La Guerra Fría</td><td>Ante un mundo de posguerra incierto, EE. UU. afirmó su liderazgo mundial: <b>contención</b> del comunismo, una economía mundial de libre mercado, un sistema de seguridad internacional, con consecuencias de gran alcance dentro y fuera del país. Las políticas de la Guerra Fría suscitaron debates sobre el poder federal y las libertades civiles.</td></tr>
        <tr><td>8.2 Derechos y liberalismo</td><td>Los nuevos movimientos por los derechos civiles, y los esfuerzos liberales por ampliar el papel del gobierno, provocaron respuestas políticas y culturales en la izquierda y en la derecha.</td></tr>
        <tr><td>8.3 Prosperidad y cambio</td><td>El crecimiento económico de la posguerra y los cambios de población (el baby boom, los suburbios, el Cinturón del Sol) transformaron la sociedad, la política y la cultura, y alimentaron fuertes debates morales y políticos.</td></tr>
      </table>
      <p><b>Contexto.</b> El periodo se abre con los acuerdos de 1945: Yalta y Potsdam dejaron ejércitos soviéticos en Europa del Este y a Alemania dividida en zonas; se fundó la Organización de las Naciones Unidas; se había usado la bomba atómica. El New Deal había hecho que los estadounidenses esperaran un gobierno federal activo, y la guerra había llevado a afroamericanos, mexicoamericanos y mujeres a las fuerzas armadas y a las industrias de guerra, lo que aumentó las exigencias que la campaña de la “Doble V” había nombrado: victoria en el extranjero y en casa.</p>
      <p>El periodo cierra en 1980 con un ánimo distinto: tras Vietnam, Watergate y las crisis petroleras, la confianza en el gobierno había caído, el consenso liberal se había resquebrajado y un movimiento conservador estaba listo para llegar al poder.</p>`,
    cam: { target: [ST.world, 0, 1.2], az: 0, el: 58, dist: 98 }, lit: 'hot', look: {}, scene: 'world',
    fig: "El mundo se divide en bloques, 1945–1980",
  },
  {
    kicker: '8.2', title: "La Guerra Fría de 1945 a 1980", sub: "la contención, en Europa y en Corea",
    body: `
      <p class="lede">La Guerra Fría fue una rivalidad entre Estados Unidos y la Unión Soviética por el poder y la influencia que nunca se convirtió en una guerra directa entre ambos, pero que osciló entre la confrontación, la guerra a través de terceros y periodos de coexistencia.</p>
      <p><b>La contención.</b> En el “Telegrama Largo” desde Moscú (febrero de 1946, unas 5,300 palabras) y en un artículo firmado “X” (1947), el diplomático <b>George Kennan</b> sostuvo que la expansión soviética debía enfrentarse con una contrapresión firme dondequiera que avanzara. Churchill ya había hablado de un “telón de acero” sobre Europa (marzo de 1946).</p>
      <table class="data">
        <tr><th>año</th><th>medida</th><th>qué hizo</th></tr>
        <tr><td>1947</td><td><b>Doctrina Truman</b></td><td>$${M.TRUMAN.aid} millones para Grecia, que combatía una insurgencia dirigida por comunistas, y para Turquía, presionada por la URSS: EE. UU. apoyaría a los “pueblos libres” que resistieran el sometimiento</td></tr>
        <tr><td>1947</td><td>Ley de Seguridad Nacional</td><td>creó el Departamento de Defensa, el Consejo de Seguridad Nacional y la CIA</td></tr>
        <tr><td>1948–52</td><td><b>Plan Marshall</b></td><td>unos $${(M.MARSHALL_TOTAL / 1000).toFixed(1)} mil millones para reconstruir Europa Occidental y debilitar a los partidos comunistas de allí; los soviéticos lo rechazaron para su bloque</td></tr>
        <tr><td>1948–49</td><td><b>Puente Aéreo de Berlín</b></td><td>cuando Stalin bloqueó Berlín Occidental, EE. UU. y Gran Bretaña la abastecieron por aire: unos ${M.BERLIN.tons} millones de toneladas en unos ${k(M.BERLIN.flights)} vuelos</td></tr>
        <tr><td>1949</td><td><b>OTAN</b></td><td>la primera alianza militar de EE. UU. en tiempo de paz: un ataque contra un miembro es un ataque contra todos</td></tr>
        <tr><td>1950</td><td><b>NSC-68</b></td><td>un plan secreto para triplicar el gasto en defensa y reforzar las fuerzas convencionales y nucleares</td></tr>
      </table>
      <p>En 1949 la Unión Soviética probó una bomba atómica y los comunistas ganaron la guerra civil de China. En junio de 1950 Corea del Norte invadió el Sur. La <b>Guerra de Corea</b> se libró bajo la bandera de las Naciones Unidas: después de que el Norte llegara al <b>perímetro de Pusan</b>, MacArthur desembarcó en <b>Inchon</b> (15 de septiembre) y avanzó hasta el Yalu, hasta que China entró y empujó hacia atrás a las fuerzas de la ONU. Truman destituyó a MacArthur por exigir públicamente una guerra más amplia, y la guerra se estancó cerca del paralelo 38 hasta el armisticio de ${M.monthOf(M.KOREA.armistice).replace(/^\w+/, 'July')}. Unos ${k(M.KOREA.usDead)} estadounidenses murieron en el teatro de operaciones. Fue una <b>guerra limitada</b> con un objetivo limitado, y militarizó la contención en Asia.</p>
      <p><b>Fluctuación.</b> El “New Look” de Eisenhower se apoyó en las armas nucleares (“represalia masiva”); los soviéticos respondieron a la OTAN con el <b>Pacto de Varsovia</b> (1955). Tras la muerte de Stalin, Jruschov habló de “coexistencia pacífica”, pero siguieron las crisis: Hungría (1956), el Sputnik (1957), el U-2 (1960), el <b>Muro de Berlín</b> (1961), la crisis de los misiles en Cuba (1962). Kennedy respondió con la “respuesta flexible”. Con Nixon y Kissinger llegó la <b>distensión</b>: Nixon en China y el tratado de armas SALT I (1972), los Acuerdos de Helsinki (1975). Terminó con la invasión soviética de Afganistán en diciembre de 1979.</p>`,
    cam: { target: [ST.europe + 2.2, 0.3, 0.6], az: 0, el: 54, dist: 66 }, lit: 'un', look: {}, scene: 'europe',
    fig: "Contención: Europa y Corea, 1947–1955",
  },
  {
    kicker: '8.3', title: "El Pánico Rojo", sub: "la caza de comunistas dentro del país, 1947–1954",
    body: `
      <p class="lede">El miedo al comunismo en el exterior se convirtió en una cacería de comunistas dentro del país. Ambos partidos apoyaban contener al comunismo; los estadounidenses discutían hasta dónde podía llegar el gobierno al exponer a presuntos comunistas sin destruir las libertades que decía defender.</p>
      <p><b>Las causas.</b> El espionaje soviético era real: unos espías habían pasado secretos atómicos, y la bomba soviética (1949), la “pérdida” de China (1949) y la Guerra de Corea (1950) hicieron sentir el peligro cercano. Los políticos descubrieron que acusar a sus rivales de ser “blandos con el comunismo” ganaba votos.</p>
      <table class="data">
        <tr><th>año</th><th>suceso</th></tr>
        <tr><td>1947</td><td>La <b>Orden Ejecutiva 9835</b> de Truman establece revisiones de lealtad de los empleados federales</td></tr>
        <tr><td>1947</td><td>El <b>Comité de Actividades Antiestadounidenses de la Cámara</b> (HUAC, comité permanente desde 1945, creado en 1938) investiga a Hollywood; los <b>Diez de Hollywood</b> se niegan a responder, van a prisión y quedan en la lista negra</td></tr>
        <tr><td>1948–50</td><td>Whittaker Chambers acusa a <b>Alger Hiss</b>, exfuncionario del Departamento de Estado; Hiss es condenado por perjurio (1950)</td></tr>
        <tr><td>1950</td><td>En Wheeling, Virginia Occidental, el senador <b>Joseph McCarthy</b> afirma tener una lista de comunistas en el Departamento de Estado</td></tr>
        <tr><td>1950</td><td>La <b>Ley de Seguridad Interna McCarran</b> obliga a los grupos comunistas a registrarse, aprobada pese al veto de Truman</td></tr>
        <tr><td>1951</td><td><i>Dennis v. United States</i> confirma las condenas de dirigentes del Partido Comunista bajo la Ley Smith</td></tr>
        <tr><td>1953</td><td>Julius y Ethel <b>Rosenberg</b> ejecutados por espionaje atómico; la Orden Ejecutiva 10450 de Eisenhower prohíbe la “perversión sexual” en los empleos federales: el <b>Pánico Lavanda</b> sacó a miles de hombres gay y lesbianas del trabajo en el gobierno</td></tr>
        <tr><td>1954</td><td>Las <b>audiencias Ejército–McCarthy</b>, televisadas (${M.HEARINGS.days} días); el Senado censura a McCarthy, ${M.CENSURE.yes}–${M.CENSURE.no}</td></tr>
      </table>
      <p><b>Los efectos.</b> Miles perdieron su empleo por pruebas débiles o secretas; maestros y funcionarios firmaron juramentos de lealtad; los sindicatos expulsaron a las secciones dirigidas por comunistas; los artistas fueron puestos en listas negras. Cualquier disidencia, incluido el activismo por los derechos civiles (Paul Robeson perdió su pasaporte), podía ser tachada de subversiva.</p>
      <p><b>El debate.</b> La “Declaración de Conciencia” (1950) de la senadora republicana <b>Margaret Chase Smith</b> defendió “el derecho a criticar, el derecho a sostener creencias impopulares, el derecho a protestar”. A Eisenhower no le gustaba McCarthy, pero evitó enfrentarlo en público. En televisión, el abogado del ejército Joseph Welch le preguntó a McCarthy: “¿No tiene usted sentido de la decencia?”, y el apoyo a McCarthy se derrumbó.</p>
      <p>La figura es una sala de audiencias. Cada asiento del público se pone rojo cuando se nombra a su persona, más rápido después de 1950; la cámara de televisión llega en 1954, y con la censura cae el senador.</p>`,
    cam: { target: [ST.red, 0.9, 0.4], az: 0, el: 30, dist: 31 }, lit: 'named', look: {}, scene: 'red',
    fig: "Una audiencia del Pánico Rojo",
  },
  {
    kicker: '8.4', title: "La economía después de 1945", sub: "crecimiento, los suburbios y el Cinturón del Sol",
    body: `
      <p class="lede">Durante una generación después de 1945, la economía estadounidense creció más rápido y repartió sus ganancias más ampliamente que nunca: un sector privado en auge, el gasto federal, el baby boom y la nueva tecnología se alimentaron unos a otros.</p>
      <table class="data">
        <tr><th>causa</th><th>ejemplos</th></tr>
        <tr><td>sector privado</td><td>automóviles, industria aeroespacial, productos químicos, electrónica; crédito al consumo (la tarjeta Diners Club, 1950); contratos sindicales que ataban los salarios a la productividad</td></tr>
        <tr><td>gasto federal</td><td>la <b>Ley GI</b> (1944): unos ${M.GIBILL.users} millones de veteranos usaron sus beneficios de educación o capacitación hasta 1956, y garantizaba préstamos hipotecarios; el gasto de defensa de la Guerra Fría; la <b>Ley Federal de Carreteras</b> (1956): unas ${k(M.HIGHWAY.miles)} millas de autopistas interestatales, $${M.HIGHWAY.bn} mil millones autorizados, ${M.HIGHWAY.share}% federal; la Ley de Educación para la Defensa Nacional (1958) tras el Sputnik</td></tr>
        <tr><td>el <b>baby boom</b></td><td>los nacimientos subieron de ${M.births(1945).toFixed(2)} millones (1945) a un máximo de ${M.births(M.BOOM.peak).toFixed(2)} millones (${M.BOOM.peak}); unos 76 millones de estadounidenses nacieron de ${M.BOOM.from} a ${M.BOOM.to}, un mercado para casas, escuelas y bienes</td></tr>
        <tr><td>tecnología</td><td>televisión, computadoras, aviones de reacción, aire acondicionado, la vacuna contra la polio</td></tr>
      </table>
      <p><b>Los suburbios.</b> Las hipotecas de la Administración Federal de Vivienda y de la VA hicieron que una casa fuera más barata que un alquiler para millones de familias blancas. William Levitt produjo en serie <b>Levittown</b>, Nueva York: ${k(M.LEVITTOWN.houses)} casas, ${M.LEVITTOWN.from}–${M.LEVITTOWN.to}. Los mismos programas aplicaron el <b>redlining</b> a los barrios negros, y los contratos de Levittown excluían a los compradores negros; <i>Shelley v. Kraemer</i> (1948) hizo que los convenios raciales no pudieran hacerse cumplir en los tribunales, pero la discriminación continuó hasta la Ley de Vivienda Justa de 1968. Las ciudades perdieron población, empleos e impuestos.</p>
      <p><b>El Cinturón del Sol.</b> Las plantas y bases de defensa, el aire acondicionado, la tierra barata y los impuestos bajos atrajeron gente e industria hacia el Sur y el Oeste. La movilidad social y la educación superior crecieron juntas: la matrícula universitaria se disparó con la Ley GI y las universidades estatales.</p>
      <table class="data">
        <tr><th>estado</th><th>1950</th><th>1980</th><th>crecimiento</th></tr>
        ${[...M.SUNBELT, ...M.RUSTBELT].map(st => `<tr><td>${st}</td><td>${M.POP[st][0].toFixed(2)} M</td><td>${M.POP[st][1].toFixed(2)} M</td><td>+${pct(M.POP[st][1], M.POP[st][0])}%</td></tr>`).join('')}
      </table>
      <p>Hacia 1980 el Cinturón del Sol era una fuerza política: sus suburbios eran una base del nuevo conservadurismo.</p>
      <p>La figura eleva cada estado según su crecimiento en las tres décadas (rojo, Cinturón del Sol; azul, los estados industriales más antiguos), traza las principales autopistas interestatales y, al fondo, los nacimientos por año.</p>`,
    cam: { target: [ST.na - 1, 2.2, -2.6], az: 0, el: 40, dist: 64 }, lit: 'sunbelt', look: { sun: 1 }, scene: 'sun',
    fig: "El Cinturón del Sol, las autopistas interestatales, el baby boom",
  },
  {
    kicker: '8.5', title: "La cultura después de 1945", sub: "la cultura de masas y sus críticos",
    body: `
      <p class="lede">La cultura de masas se volvió más uniforme en los años de posguerra: los mismos programas de televisión, los mismos productos anunciados, las mismas casas suburbanas. Esa uniformidad provocó desafíos de artistas, intelectuales y jóvenes rebeldes.</p>
      <p>La <b>televisión</b> fue el motor. En ${M.TV[3][0]}, el ${M.TV[3][1]}% de los hogares estadounidenses tenía un aparato; en ${M.TV[14 - 1][0]}, el ${M.TV[14 - 1][1]}%. Programas de las cadenas como <i>I Love Lucy</i> y <i>Leave It to Beaver</i> presentaban a una familia blanca, de clase media y suburbana, con un padre que trabajaba y una madre ama de casa, y la publicidad vendía los productos que iban con ella. La afiliación religiosa creció (las cruzadas de Billy Graham; “bajo Dios” agregado al Juramento a la Bandera, 1954), en parte como respuesta al “comunismo sin Dios”.</p>
      <p>El ideal del hogar no coincidía con todas las vidas: millones de mujeres casadas trabajaban por un salario, y los suburbios que mostraba la televisión excluían a la mayoría de las familias negras y latinas.</p>
      <table class="data">
        <tr><th>desafío</th><th>ejemplos</th></tr>
        <tr><td>los <b>Beats</b></td><td>Allen Ginsberg, “Aullido” (1956); Jack Kerouac, <i>En el camino</i> (1957); Lawrence Ferlinghetti: espontaneidad, la carretera, desprecio por el conformismo y el consumismo</td></tr>
        <tr><td><b>rock ’n’ roll</b></td><td>con raíces en el rhythm and blues negro: Chuck Berry, Little Richard, Elvis Presley (en <i>The Ed Sullivan Show</i>, 1956); un mercado adolescente que alarmó a los padres al cruzar las líneas raciales</td></tr>
        <tr><td>críticos</td><td>John Kenneth Galbraith, <i>La sociedad opulenta</i> (1958): riqueza privada en medio del abandono público; David Riesman, <i>La muchedumbre solitaria</i> (1950); William Whyte, <i>El hombre organización</i> (1956)</td></tr>
        <tr><td>películas y novelas</td><td><i>El guardián entre el centeno</i> (1951), <i>Rebelde sin causa</i> (1955)</td></tr>
        <tr><td>estadounidenses gay</td><td>la <b>Sociedad Mattachine</b> (1950; su declaración de propósitos, 1951) y las Hijas de Bilitis (1955): las primeras organizaciones “homófilas” duraderas</td></tr>
        <tr><td>normas sexuales</td><td>los informes de Alfred Kinsey (1948, 1953) mostraron cuánto se alejaba la conducta de la moral oficial</td></tr>
      </table>
      <p>Estos desafíos fueron pequeños en la década de 1950, pero prepararon la cultura juvenil, la contracultura y el movimiento por los derechos de los homosexuales de la década de 1960.</p>
      <p>En la figura, una calle de Levittown: cada techo recibe una antena cuando la proporción de hogares del país con televisor lo alcanza, y al fondo la proporción se dibuja sola.</p>`,
    cam: { target: [ST.levit, 1.8, 1.2], az: 0, el: 30, dist: 37 }, lit: 'antennas', look: {}, scene: 'levit',
    fig: "Una calle de Levittown y la televisión",
  },
  {
    kicker: '8.6', title: "Los primeros pasos del movimiento por los derechos civiles", sub: "las décadas de 1940 y 1950",
    body: `
      <p class="lede">Al buscar cumplir las promesas de la Reconstrucción, los activistas por los derechos civiles lograron victorias legales y políticas contra la segregación en las décadas de 1940 y 1950, pero el avance hacia la igualdad fue lento y encontró una feroz resistencia.</p>
      <p><b>Los tres poderes</b> actuaron, empujados por los activistas.</p>
      <table class="data">
        <tr><th>poder</th><th>acción</th></tr>
        <tr><td>presidente</td><td>el comité de Truman, <i>To Secure These Rights</i> (1947); la <b>Orden Ejecutiva 9981</b> (1948) desegregó las fuerzas armadas (completado en la práctica durante la Guerra de Corea); Eisenhower envió la 101.ª Aerotransportada a Little Rock (1957)</td></tr>
        <tr><td>tribunales</td><td>los abogados de la NAACP, Charles Hamilton Houston y <b>Thurgood Marshall</b>: <i>Smith v. Allwright</i> (1944, primarias blancas); <i>Sweatt v. Painter</i> y <i>McLaurin</i> (1950, estudios de posgrado); <b><i>Brown v. Board of Education</i></b> (17 de mayo de 1954): “las instalaciones educativas separadas son inherentemente desiguales”, que anuló <i>Plessy</i> en las escuelas públicas, 9–0; <i>Brown II</i> (1955): desegregar “con toda la celeridad deliberada”</td></tr>
        <tr><td>Congreso</td><td>la <b>Ley de Derechos Civiles de 1957</b>, la primera desde la Reconstrucción: una Comisión de Derechos Civiles y una división de derechos civiles en el Departamento de Justicia</td></tr>
      </table>
      <p>Los mexicoamericanos lucharon de la misma manera: <i>Mendez v. Westminster</i> (1947) puso fin a la segregación de niños mexicoamericanos en las escuelas de California, y <i>Hernandez v. Texas</i> (1954) sostuvo que la Decimocuarta Enmienda protegía a los mexicoamericanos de ser excluidos de los jurados. Jackie Robinson rompió la barrera racial del béisbol en 1947.</p>
      <p><b>La resistencia.</b> Los líderes blancos del Sur respondieron con una “resistencia masiva”: ${M.MANIFESTO.signers} miembros del Congreso firmaron el <b>Manifiesto Sureño</b> (1956) contra <i>Brown</i>. El asesinato de <b>Emmett Till</b>, de catorce años, en Misisipi (1955), y la decisión de su madre de dejar el ataúd abierto, conmocionaron a la nación.</p>
      <p><b>Montgomery.</b> El 1 de diciembre de 1955, <b>Rosa Parks</b>, secretaria de la NAACP local, se negó a ceder su asiento (Claudette Colvin, de quince años, había hecho lo mismo en marzo). Los residentes negros, organizados por el Consejo Político de Mujeres de Jo Ann Robinson y encabezados por el joven reverendo <b>Martin Luther King Jr.</b>, boicotearon los autobuses durante ${M.BOYCOTT.days} días, caminando y compartiendo autos, hasta que <i>Browder v. Gayle</i> anuló la segregación en los autobuses. King y otros fundaron la <b>Conferencia de Liderazgo Cristiano del Sur</b> (1957) para extender la protesta no violenta.</p>
      <p><b>Little Rock.</b> En septiembre de 1957, el gobernador Orval Faubus usó la Guardia Nacional para impedir la entrada de nueve estudiantes negros a la Central High School. Eisenhower, que no era un cruzado de los derechos civiles, puso la Guardia bajo mando federal y envió paracaidistas para escoltar a los <b>Nueve de Little Rock</b>.</p>`,
    cam: { target: [ST.rights - 0.2, 0.7, 1.3], az: 0, el: 34, dist: 39 }, lit: 'boycott', look: {}, scene: 'rights',
    fig: "Montgomery y Little Rock",
  },
  {
    kicker: '8.7', title: "Estados Unidos como potencia mundial", sub: "el tercer mundo, el arsenal, el borde del abismo",
    body: `
      <p class="lede">La Guerra Fría se extendió a todos los continentes. Ambos bandos cortejaron a las nuevas naciones nacidas de la descolonización, muchas de las cuales se negaron a elegir; en América Latina, Estados Unidos respaldó a gobiernos anticomunistas sin importar su compromiso con la democracia; y los estadounidenses debatieron el costo de un enorme arsenal nuclear.</p>
      <table class="data">
        <tr><th>región</th><th>acciones de EE. UU.</th></tr>
        <tr><td>América Latina</td><td>golpe respaldado por la CIA contra el presidente electo de Guatemala, Jacobo Árbenz (1954); la fallida invasión de <b>Bahía de Cochinos</b> por unos ${k(M.BAY_OF_PIGS.exiles)} exiliados cubanos entrenados por la CIA (1961); la Alianza para el Progreso (1961); tropas a la República Dominicana (1965); apoyo al golpe contra Salvador Allende en Chile (1973)</td></tr>
        <tr><td>Medio Oriente</td><td>golpe respaldado por la CIA contra Mohammad Mosaddegh en Irán (1953), que restauró al sha; en la <b>crisis de Suez</b> (1956) Eisenhower obligó a Gran Bretaña, Francia e Israel a retirarse de Egipto; la <b>Doctrina Eisenhower</b> (1957) prometió ayuda contra el comunismo, y los marines desembarcaron en Líbano (1958); Carter medió en los Acuerdos de Camp David entre Egipto e Israel (1978)</td></tr>
        <tr><td>África y Asia</td><td>las nuevas naciones (Ghana, 1957; diecisiete en África en 1960) fueron cortejadas con ayuda y el Cuerpo de Paz (1961); muchas se unieron al <b>movimiento de países no alineados</b> (Belgrado, 1961); la rivalidad de la Guerra Fría alimentó guerras en el Congo y Angola</td></tr>
      </table>
      <p><b>La crisis de los misiles en Cuba.</b> En octubre de 1962 aviones espía estadounidenses encontraron misiles soviéticos en Cuba. El 22 de octubre Kennedy informó a la nación de misiles de alcance medio “capaces de transportar una ojiva nuclear a una distancia de más de 1,000 millas náuticas” y de sitios para misiles “capaces de viajar más del doble de esa distancia”. Impuso una <b>cuarentena</b> naval. Después de ${M.CRISIS.days} días Jrushchov aceptó retirar los misiles a cambio de la promesa de EE. UU. de no invadir Cuba y, en secreto, del retiro de los misiles estadounidenses de Turquía. Siguieron una línea directa y el Tratado de Prohibición Parcial de Pruebas Nucleares (1963).</p>
      <p><b>El debate sobre el arsenal.</b> EE. UU. construyó un arsenal de más de ${k(Math.floor(W.us[6][1] / 1000) * 1000)} ojivas a mediados de la década de 1960; los soviéticos lo superaron hacia 1978. Los estrategas hablaban de la <b>destrucción mutua asegurada</b>; críticos como SANE (1957) hicieron campaña contra las pruebas. Al dejar el cargo, Eisenhower advirtió contra “la adquisición de una influencia injustificada, buscada o no, por parte del <b>complejo militar-industrial</b>”.</p>
      <table class="data">
        <tr><th>ojivas</th>${[1950, 1960, 1970, 1980].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>Estados Unidos</td>${[1950, 1960, 1970, 1980].map(y => `<td>${k(M.interp(W.us, y))}</td>`).join('')}</tr>
        <tr><td>Unión Soviética</td>${[1950, 1960, 1970, 1980].map(y => `<td>${k(M.interp(W.su, y))}</td>`).join('')}</tr>
      </table>
      <p class="note">Ojivas: Norris y Kristensen, <i>Bulletin of the Atomic Scientists</i> (2010).</p>`,
    cam: { target: [ST.na + 3, 2.2, -1.6], az: 0, el: 42, dist: 58 }, lit: 'ranges', look: { cuba: 1 }, scene: 'cuba',
    fig: "Misiles en Cuba y los arsenales",
  },
  {
    kicker: '8.8', title: "La guerra de Vietnam", sub: "la guerra más larga de la contención",
    body: `
      <p class="lede">Estados Unidos luchó en Vietnam para contener el comunismo en Asia; los comunistas vietnamitas lucharon para unificar su país y terminar con el dominio extranjero. La guerra dividió a los estadounidenses y abrió un debate duradero sobre el poder del presidente para declarar la guerra.</p>
      <p><b>Orígenes.</b> El Viet Minh de <b>Ho Chi Minh</b>, formado por comunistas y nacionalistas, luchó contra Francia por la independencia; EE. UU. pagó gran parte del costo de la guerra francesa. Tras la derrota francesa en Dien Bien Phu, los <b>Acuerdos de Ginebra</b> (1954) dividieron Vietnam en el paralelo 17 hasta las elecciones previstas para 1956. Eisenhower, quien explicó lo que estaba en juego con la <b>teoría del dominó</b>, respaldó a Vietnam del Sur, gobernado por <b>Ngo Dinh Diem</b>, que se negó a celebrar las elecciones. El <b>Frente de Liberación Nacional</b> (el Viet Cong) se alzó contra el represivo gobierno de Diem (1960), abastecido por el Sendero Ho Chi Minh.</p>
      <table class="data">
        <tr><th>año</th><th>escalada y retirada</th></tr>
        <tr><td>1961–63</td><td>Kennedy aumenta los asesores de unos ${k(M.troopsAt(1961) * 1000)} a unos ${k(M.troopsAt(1964) * 1000)}; Diem muere en un golpe de Estado (noviembre de 1963)</td></tr>
        <tr><td>1964</td><td><b>Resolución del Golfo de Tonkín</b> (Cámara ${M.VIET.tonkinHouse.join('–')}, Senado ${M.VIET.tonkinSenate.join('–')}): el Congreso autoriza a Johnson a usar la fuerza como lo juzgue conveniente</td></tr>
        <tr><td>1965–68</td><td>bombardeo del Norte (Rolling Thunder) y tropas terrestres: ${k(M.troopsAt(1966) * 1000)} a finales de 1965, ${k(M.troopsAt(1969) * 1000)} a finales de 1968 (máximo de unos ${k(M.PEAK.troops * 1000)}, abril de 1969)</td></tr>
        <tr><td>1968</td><td>la <b>Ofensiva del Tet</b>: una derrota militar para los comunistas pero un golpe político; Johnson no se postulará de nuevo; la masacre de My Lai</td></tr>
        <tr><td>1969–73</td><td>la <b>vietnamización</b> de Nixon retira a los estadounidenses mientras bombardea con más fuerza e invade Camboya (1970); los <b>Papeles del Pentágono</b> (1971) muestran que los funcionarios habían engañado al público; los <b>Acuerdos de Paz de París</b> (enero de 1973)</td></tr>
        <tr><td>1975</td><td>Vietnam del Norte conquista el Sur: Saigón cae el 30 de abril</td></tr>
      </table>
      <p>Murieron unos ${k(M.VIET.usDead)} estadounidenses; los vietnamitas muertos fueron millones, con cientos de miles más en Laos y Camboya.</p>
      <p><b>Poder ejecutivo.</b> Dos presidentes libraron una guerra no declarada, y la brecha entre el optimismo oficial y las noticias, la “brecha de credibilidad”, le costó confianza al gobierno. El Congreso derogó la Resolución de Tonkín (1971) y aprobó la <b>Resolución de Poderes de Guerra</b> (1973) pese al veto de Nixon: el presidente debe informar en un plazo de 48 horas y retirar las fuerzas en 60 días (90 como máximo) sin la aprobación del Congreso.</p>
      <p>La figura: el Norte (azul) y el Sur (rojo) desde 1954, el sendero, las ciudades atacadas en el Tet, un bloque rojo por cada 50,000 estadounidenses, la caída del Sur en 1975 y las cifras de tropas detrás.</p>`,
    cam: { target: [ST.viet, 2.0, -1.4], az: 0, el: 46, dist: 54 }, lit: 'usforces', look: {}, scene: 'viet',
    fig: "Vietnam, 1954–1975",
  },
  {
    kicker: '8.9', title: "La Gran Sociedad", sub: "el liberalismo en su punto más alto",
    body: `
      <p class="lede">A mediados de la década de 1960 el liberalismo, construido sobre el anticomunismo en el exterior y la firme convicción de que el gobierno podía resolver los problemas sociales en casa, alcanzó su apogeo. La <b>Gran Sociedad</b> de Lyndon Johnson usó leyes y dinero federales para acabar con la discriminación racial, eliminar la pobreza y atender otros problemas sociales.</p>
      <p><b>Pobreza en medio de la abundancia.</b> <i>The Other America</i> (1962), de Michael Harrington, mostró a decenas de millones de personas viviendo en la pobreza en los Apalaches, el Sur rural y los centros urbanos. En ${M.POVERTY[0][0]}, el ${M.POVERTY[0][1]}% de los estadounidenses era pobre; entre los mayores de 65 años, el ${M.POVERTY_OLD[0][1]}%. La “Nueva Frontera” de Kennedy propuso programas que el Congreso en su mayoría detuvo; tras su asesinato, Johnson declaró una “guerra incondicional contra la pobreza” (enero de 1964) y ganó por abrumadora mayoría a Barry Goldwater (${M.ELECTION64.lbj}–${M.ELECTION64.goldwater} votos electorales, ${M.ELECTION64.pct}% del voto) con amplias mayorías demócratas en el Congreso.</p>
      <table class="data">
        <tr><th>ámbito</th><th>leyes y programas</th></tr>
        <tr><td>pobreza</td><td><b>Ley de Oportunidad Económica</b> (1964): Job Corps, VISTA, Acción Comunitaria (“máxima participación posible” de los pobres) y Head Start (1965); cupones de alimentos</td></tr>
        <tr><td>salud</td><td><b>Medicare</b> (seguro médico para los mayores de 65 años, a través del Seguro Social) y <b>Medicaid</b> (para los pobres, administrado por los estados), 1965</td></tr>
        <tr><td>educación</td><td>Ley de Educación Primaria y Secundaria (ayuda federal a distritos pobres) y Ley de Educación Superior (becas, préstamos), 1965</td></tr>
        <tr><td>derechos</td><td>Ley de Derechos Civiles (1964), Ley de Derecho al Voto (1965), Ley de Vivienda Justa (1968)</td></tr>
        <tr><td>ciudades, artes, tierra</td><td>el Departamento de Vivienda y Desarrollo Urbano; las Fundaciones Nacionales para las Artes y las Humanidades; la radiodifusión pública; la Ley de Áreas Silvestres; leyes sobre el aire y el agua</td></tr>
      </table>
      <p><b>Inmigración.</b> La <b>Ley de Inmigración y Nacionalidad de 1965</b> (Hart–Celler) puso fin a las cuotas por origen nacional de 1924, que habían favorecido a Europa del norte y occidental, y dio preferencia a la reunificación familiar y a las habilidades. De forma inesperada, abrió el camino a una gran inmigración de Asia y América Latina; siguieron los refugiados cubanos (Ley de Ajuste Cubano, 1966) y, después de 1975, los refugiados vietnamitas, laosianos y camboyanos.</p>
      <p><b>Resultados y críticos.</b> La tasa de pobreza bajó a ${M.point(M.POVERTY, 1973)[1]}% en 1973, y a ${M.povertyOldAt(1980).toFixed(1)}% entre los ancianos en 1980, gracias al crecimiento y al Seguro Social, además de los nuevos programas. Los conservadores atacaron el costo y el alcance del poder federal; los radicales dijeron que hacía muy poco; y la guerra de Vietnam drenó dinero y atención: “cañones y mantequilla” alimentó la inflación.</p>`,
    cam: { target: [ST.great + 0.2, 1.7, 0.2], az: 0, el: 20, dist: 39 }, lit: 'laws', look: {}, scene: 'great',
    fig: "La Gran Sociedad y la pobreza",
  },
  {
    kicker: '8.10', title: "El movimiento afroamericano por los derechos civiles", sub: "la década de 1960",
    body: `
      <p class="lede">En la década de 1960 los activistas, encabezados de manera más visible por Martin Luther King Jr., combinaron acciones legales, acción directa y protesta no violenta para obligar al gobierno federal a poner fin a la segregación legal y proteger el voto. La resistencia continua y el lento ritmo del cambio profundizaron los debates sobre la no violencia después de 1965.</p>
      <table class="data">
        <tr><th>año</th><th>campaña</th></tr>
        <tr><td>1960</td><td>cuatro estudiantes hacen una sentada en un mostrador de comidas de <b>Greensboro</b>; las sentadas se extienden; Ella Baker ayuda a fundar el <b>Comité Coordinador Estudiantil No Violento</b> (SNCC)</td></tr>
        <tr><td>1961</td><td>los <b>Viajes por la Libertad</b> integrados del CORE ponen a prueba la prohibición de segregar el transporte interestatal; los viajeros son golpeados en Anniston, Birmingham y Montgomery</td></tr>
        <tr><td>1963</td><td><b>Birmingham</b>: perros policía y mangueras contra incendios contra niños que marchaban; la “Carta desde la cárcel de Birmingham” de King; asesinato de Medgar Evers; la <b>Marcha sobre Washington</b> (unas ${k(M.MARCH63.crowd)} personas), “Tengo un sueño”; cuatro niñas mueren en el atentado a una iglesia</td></tr>
        <tr><td>1964</td><td>el <b>Verano de la Libertad</b> registra votantes en Misisipi; tres trabajadores son asesinados; Fannie Lou Hamer y el Partido Demócrata de la Libertad de Misisipi desafían a la convención del partido</td></tr>
        <tr><td>1965</td><td><b>Selma</b>: policías estatales golpean a los manifestantes en el puente Edmund Pettus (“Domingo Sangriento”); la marcha a Montgomery</td></tr>
      </table>
      <p><b>La respuesta federal.</b> La <b>Ley de Derechos Civiles de 1964</b> (aprobada pese a un obstruccionismo sureño, cierre del debate ${M.CRA64.cloture.join('–')}) prohibió la segregación en lugares públicos y la discriminación laboral por raza, color, religión, sexo u origen nacional (Título VII, aplicado por la EEOC). La <b>Vigésima Cuarta Enmienda</b> (1964) puso fin a los impuestos al voto en elecciones federales. La <b>Ley de Derecho al Voto de 1965</b> suspendió las pruebas de alfabetización y envió examinadores federales a donde menos de la mitad de los adultos se había registrado o había votado, y exigió a esos lugares que consultaran con Washington los cambios en las reglas de votación.</p>
      <table class="data">
        <tr><th>registro de no blancos</th>${Object.keys(M.REG).map(st => `<th>${st}</th>`).join('')}</tr>
        <tr><td>antes (1962–64)</td>${Object.keys(M.REG).map(st => `<td>${reg(st)[0]}%</td>`).join('')}</tr>
        <tr><td>después (1966–67)</td>${Object.keys(M.REG).map(st => `<td>${reg(st)[1]}%</td>`).join('')}</tr>
      </table>
      <p class="note">Comisión de Derechos Civiles de EE. UU., <i>Political Participation</i> (1968).</p>
      <p><b>Los tribunales.</b> La Corte Warren amplió los derechos y las libertades: <i>Bailey v. Patterson</i> (1962, transporte segregado), <i>Gideon v. Wainwright</i> (1963, un abogado para los pobres), <i>Heart of Atlanta Motel</i> (1964, que confirmó la Ley de Derechos Civiles), <i>Miranda v. Arizona</i> (1966), <i>Loving v. Virginia</i> (1967, matrimonio interracial), <i>Jones v. Mayer</i> (1968, vivienda). Thurgood Marshall ingresó a la Corte en 1967.</p>
      <p><b>Debates.</b> <b>Malcolm X</b> rechazó la integración y la no violencia a favor de la autodefensa y el orgullo negros (asesinado en 1965); el “<b>Poder Negro</b>” de Stokely Carmichael (1966) y el <b>Partido Pantera Negra</b> (1966) se volcaron hacia la autosuficiencia y el control comunitario. Siguieron disturbios en Watts (1965), Detroit (1967) y cien ciudades más; la <b>Comisión Kerner</b> (1968) advirtió que la nación se estaba “moviendo hacia dos sociedades, una negra, una blanca”. King, que se volcó a la pobreza con la Campaña de los Pobres, fue asesinado el 4 de abril de 1968.</p>`,
    cam: { target: [ST.na + 3, 2.0, -2.6], az: 0, el: 38, dist: 40 }, lit: 'registration', look: { vote: 1 }, scene: 'vote',
    fig: "El voto en el Sur, 1960–1968",
  },
  {
    kicker: '8.11', title: "El movimiento por los derechos civiles se amplía", sub: "mujeres, latinos, indígenas estadounidenses, asiático-estadounidenses, estadounidenses gay",
    body: `
      <p class="lede">El movimiento afroamericano se volvió un modelo. Feministas, latinos, indígenas estadounidenses, asiático-estadounidenses y activistas gais y lesbianas tomaron prestadas sus estrategias para exigir igualdad legal, económica y social y reparación por injusticias pasadas.</p>
      <table class="data">
        <tr><th>movimiento</th><th>personas, grupos y logros</th></tr>
        <tr><td><b>mujeres</b></td><td>Betty Friedan, <i>The Feminine Mystique</i> (1963), sobre “el problema que no tiene nombre”; la Ley de Igualdad Salarial (1963); “sexo” en el Título VII (1964); la <b>Organización Nacional de Mujeres</b> (1966, Friedan, Pauli Murray); la liberación de la mujer (protesta en Miss América, 1968); Gloria Steinem y Dorothy Pitman Hughes; Shirley Chisholm, la primera mujer negra en el Congreso (1968) y candidata presidencial (1972); el <b>Título IX</b> (1972); la ERA enviada a los estados (1972); <i>Roe v. Wade</i> (1973)</td></tr>
        <tr><td><b>latinos</b></td><td>César Chávez, Dolores Huerta y Larry Itliong: la <b>Unión de Campesinos</b> y la huelga y el boicot de la uva en Delano (1965–70); el movimiento chicano: los Boinas Cafés, las huelgas estudiantiles del este de Los Ángeles (1968), la Moratoria Chicana contra la guerra (1970), el partido La Raza Unida; MALDEF (1968); los Young Lords (puertorriqueños); la Ley de Educación Bilingüe (1968)</td></tr>
        <tr><td><b>indígenas estadounidenses</b></td><td>contra la “terminación” de las tribus: el Consejo Nacional de Juventud Indígena (1961, Clyde Warrior); el <b>Movimiento Indígena Estadounidense</b> (1968); ocupación de <b>Alcatraz</b> 1969–71; la Ruta de los Tratados Rotos (1972); <b>Wounded Knee</b> (1973); la Ley de Autodeterminación Indígena y Asistencia Educativa (1975)</td></tr>
        <tr><td><b>asiático-estadounidenses</b></td><td>el término “asiático-estadounidense” (Yuji Ichioka y Emma Gee, 1968); la huelga de la Universidad Estatal de San Francisco (1968–69) logró la primera facultad de estudios étnicos; Yuri Kochiyama; la campaña de reparación por el encarcelamiento durante la guerra (la Orden Ejecutiva 9066 se revocó formalmente, 1976)</td></tr>
        <tr><td><b>gais y lesbianas</b></td><td>Frank Kameny, despedido del gobierno, hace piquetes para exigir igualdad de trato (1965); el levantamiento de <b>Stonewall</b> en Nueva York (junio de 1969), con Marsha P. Johnson y Sylvia Rivera; el Frente de Liberación Gay; los psiquiatras dejan de llamar enfermedad a la homosexualidad (1973); Harvey Milk es elegido en San Francisco (1977)</td></tr>
      </table>
      <p><b>Normas sexuales.</b> Las feministas de la contracultura rechazaron los valores de sus padres e impulsaron cambios en las normas sexuales, con ayuda de la píldora anticonceptiva (1960) y de <i>Griswold v. Connecticut</i> (1965).</p>
      <p><b>Continuidad y límites.</b> Cada movimiento obtuvo leyes y fallos judiciales más rápido de lo que cambió los ingresos, las escuelas o los barrios, y cada uno se dividió entre moderados y radicales, como había ocurrido con el movimiento afroamericano.</p>
      <p>La figura presenta los movimientos lado a lado como carriles en una misma línea del tiempo, con la lucha por la libertad de los afroamericanos (oscuro) en primer lugar.</p>`,
    cam: { target: [ST.expand - 3.2, 0.2, -0.4], az: 0, el: 52, dist: 64 }, lit: 'women', look: {}, scene: 'expand',
    fig: "Los movimientos, 1960–1980",
  },
  {
    kicker: '8.12', title: "La cultura juvenil de la década de 1960", sub: "la Nueva Izquierda, el movimiento antibélico y la contracultura",
    body: `
      <p class="lede">La generación del baby boom llegó a la mayoría de edad en la década de 1960. Muchos jóvenes rechazaron los valores políticos, sociales y económicos de sus padres; la guerra de Vietnam convirtió su disidencia en el movimiento antibélico más grande de la historia de Estados Unidos.</p>
      <p><b>La Nueva Izquierda.</b> La <b>Declaración de Port Huron</b> de Estudiantes por una Sociedad Democrática (1962, principalmente de Tom Hayden) pidió una “democracia participativa”. El <b>Movimiento por la Libertad de Expresión</b> de Berkeley (1964, Mario Savio) protestó contra las limitaciones a la actividad política en el campus. Los grupos de izquierda también rechazaron el liberalismo mismo, argumentando que los líderes liberales hacían muy poco por cambiar la desigualdad racial y económica en casa y aplicaban políticas inmorales en el exterior.</p>
      <p><b>El movimiento antibélico.</b> La política exterior anticomunista había encontrado poca oposición antes de Vietnam. A medida que la guerra se intensificaba, también lo hizo la protesta: debates abiertos en universidades (1965), quema de cartillas de reclutamiento, la negativa del boxeador Muhammad Ali a ser reclutado (1967), la Marcha sobre el Pentágono (octubre de 1967), los enfrentamientos en la convención demócrata de Chicago (1968), la Moratoria nacional (octubre de 1969). La protesta a veces terminó en violencia: guardias nacionales de Ohio mataron a ${M.KENT.killed} estudiantes en <b>Kent State</b> (4 de mayo de 1970) y la policía mató a ${M.JACKSON.killed} en Jackson State. La <b>Vigésima Sexta Enmienda</b> (1971) bajó la edad para votar a 18 años: edad suficiente para ser reclutado, edad suficiente para votar.</p>
      <table class="data">
        <tr><th>Gallup</th>${M.MISTAKE.filter((_, i) => i % 2 === 0 || i === M.MISTAKE.length - 1).map(([t]) => `<th>${M.monthOf(t)}</th>`).join('')}</tr>
        <tr><td>“un error”</td>${M.MISTAKE.filter((_, i) => i % 2 === 0 || i === M.MISTAKE.length - 1).map(([, v]) => `<td>${v}%</td>`).join('')}</tr>
      </table>
      <p class="note">“En vista de los acontecimientos desde que entramos en los combates en Vietnam, ¿cree usted que EE. UU. cometió un error al enviar tropas a pelear en Vietnam?”</p>
      <p><b>La contracultura.</b> Los hippies, la música de Bob Dylan, Joan Baez y los Beatles, el “Verano del Amor” (1967) y <b>Woodstock</b> (1969) rechazaron el consumismo, el conformismo y la represión sexual; se extendieron las drogas, las comunas y las religiones orientales. La contracultura hizo la vida estadounidense más informal (en la forma de vestir, de hablar y los modales) y cambió las normas sexuales de manera más duradera de lo que su política cambió las políticas públicas.</p>
      <p><b>No toda la juventud.</b> Jóvenes Estadounidenses por la Libertad (la Declaración de Sharon, 1960) organizó a estudiantes conservadores, y millones de jóvenes estadounidenses de clase trabajadora sirvieron en Vietnam. Nixon apeló a la “mayoría silenciosa” (1969) frente a los manifestantes.</p>
      <p>La figura encuesta a cien estadounidenses frente al Pentágono: cada figura roja dice que la guerra fue un error.</p>`,
    cam: { target: [ST.youth + 0.3, 1.3, 1.0], az: 0, el: 30, dist: 37 }, lit: 'poll', look: {}, scene: 'youth',
    fig: "¿Fue Vietnam un error? 1965–1971",
  },
  {
    kicker: '8.13', title: "El medio ambiente y los recursos naturales", sub: '1968–1980',
    body: `
      <p class="lede">Los desastres de contaminación y un creciente movimiento ambientalista llevaron al Congreso y al presidente a crear el marco moderno de la legislación ambiental en pocos años alrededor de 1970, mientras que las crisis petroleras en Medio Oriente expusieron cuánto dependía Estados Unidos de la energía importada.</p>
      <p><b>El movimiento.</b> <i>Silent Spring</i> (1962), de Rachel Carson, mostró cómo el DDT envenenaba a las aves y las cadenas alimentarias. Un derrame de petróleo frente a Santa Bárbara (enero de 1969) y el incendio del río Cuyahoga, cubierto de petróleo, en Cleveland (junio de 1969) hicieron visible la contaminación. En el primer <b>Día de la Tierra</b>, el 22 de abril de 1970, participaron unos ${M.EARTHDAY.people} millones de estadounidenses.</p>
      <table class="data">
        <tr><th>año</th><th>ley o agencia</th></tr>
        <tr><td>1970</td><td><b>Ley Nacional de Política Ambiental</b> (firmada el 1 de enero): declaraciones de impacto ambiental para proyectos federales</td></tr>
        <tr><td>1970</td><td>la <b>Agencia de Protección Ambiental</b>, creada por el plan de reorganización de Nixon (abrió el 2 de diciembre); la <b>Ley de Aire Limpio</b> de 1970</td></tr>
        <tr><td>1972</td><td>la Ley de Agua Limpia; la EPA prohíbe la mayoría de los usos del DDT</td></tr>
        <tr><td>1973</td><td>la <b>Ley de Especies en Peligro de Extinción</b></td></tr>
        <tr><td>1980</td><td>Superfund, tras los desechos tóxicos en <b>Love Canal</b>, Nueva York (1978)</td></tr>
      </table>
      <p>El accidente nuclear de <b>Three Mile Island</b> (marzo de 1979) volvió a muchos estadounidenses en contra de la energía nuclear.</p>
      <p><b>El petróleo y Medio Oriente.</b> La ideología (contener la influencia soviética), los compromisos militares (apoyo a Israel y al sha de Irán) y la economía (petróleo) moldearon la política de EE. UU. en la región. Cuando EE. UU. reabasteció a Israel en la guerra de octubre de 1973, los productores árabes de petróleo impusieron un embargo a Estados Unidos (octubre de 1973 – marzo de 1974): el precio oficial del petróleo árabe pasó de $${M.OIL[3][1].toFixed(2)} el barril en 1973 a $${M.OIL[4][1].toFixed(2)} en 1974 (promedios anuales). La Revolución iraní (1979) trajo un segundo golpe: $${M.OIL[10][1].toFixed(2)} en 1980. Los estadounidenses hacían fila en las gasolineras; la inflación y el desempleo subieron juntos.</p>
      <p><b>Política energética.</b> Washington intentó construir una política energética nacional: un límite de velocidad de 55 millas por hora (1974), la Reserva Estratégica de Petróleo y normas de rendimiento de combustible para automóviles (1975), el <b>Departamento de Energía</b> (1977) y los llamados de Carter a ahorrar y a buscar nuevas fuentes.</p>
      <p class="note">Petróleo: precio oficial del Arabian Light, promedios anuales (Energy Institute Statistical Review).</p>`,
    cam: { target: [ST.env + 0.4, 1.6, 0.6], az: 0, el: 26, dist: 35 }, lit: 'smoke', look: {}, scene: 'env',
    fig: "Contaminación, protesta y petróleo, 1960–1980",
  },
  {
    kicker: '8.14', title: "Una sociedad en transición", sub: "conservadurismo, desconfianza y guerras culturales",
    body: `
      <p class="lede">En la década de 1970 el consenso liberal estaba bajo ataque desde la derecha, la confianza de los estadounidenses en que el gobierno podía resolver problemas se había desplomado, y conservadores y liberales chocaban por la raza, el sexo, la religión y el poder de Washington.</p>
      <p><b>Auge del conservadurismo.</b> En la década de 1960 los conservadores cuestionaron las leyes y los fallos judiciales liberales, una supuesta decadencia moral y una política exterior que consideraban demasiado blanda. <i>National Review</i> (1955), de William F. Buckley, y Jóvenes Estadounidenses por la Libertad (1960) dieron al movimiento ideas y organizadores. Barry Goldwater perdió en 1964 pero ganó el Sur profundo; Ronald Reagan ganó la gubernatura de California (1966); George Wallace (1968) y la “mayoría silenciosa” y la “ley y el orden” de Nixon alejaron del Partido Demócrata a los blancos del Sur y a los trabajadores del Norte.</p>
      <p><b>Desconfianza.</b> Los problemas económicos, los escándalos políticos y las crisis exteriores erosionaron la confianza. La confianza en Washington “siempre” o “la mayor parte del tiempo” cayó de ${M.TRUST[1][1]}% (${M.TRUST[1][0]}) a ${M.TRUST[9][1]}% (${M.TRUST[9][0]}).</p>
      <table class="data">
        <tr><th>problemas</th><th>acontecimientos</th></tr>
        <tr><td>escándalo</td><td><b>Watergate</b>: el allanamiento del Comité Nacional Demócrata (junio de 1972), el encubrimiento, las cintas, <i>United States v. Nixon</i> (1974); Nixon renunció el 9 de agosto de 1974; Ford lo indultó</td></tr>
        <tr><td>economía</td><td><b>estanflación</b>: inflación de ${M.STAG.infl[1974]}% (1974) y ${M.STAG.infl[1980]}% (1980) con desempleo de ${M.STAG.unemp[1975]}% (1975); Nixon rompió el vínculo del dólar con el oro (1971); cerraron fábricas en todo el “Rust Belt”</td></tr>
        <tr><td>crisis exteriores</td><td>la caída de Saigón (1975); la Revolución iraní; ${M.HOSTAGE.held} estadounidenses rehenes durante ${M.HOSTAGE.days} días (1979–81); la invasión soviética de Afganistán</td></tr>
      </table>
      <p>Carter, elegido en 1976 como alguien ajeno a Washington, habló en 1979 de una “crisis de confianza”. El Congreso puso límites a la presidencia y a las agencias de inteligencia (la Resolución de Poderes de Guerra, el Comité Church).</p>
      <p><b>Las guerras culturales.</b> La <b>Enmienda de Igualdad de Derechos</b> (ERA) fue aprobada por el Congreso en 1972 y obtuvo ${M.eraCount(1980)} de los ${M.ERA.need} estados que necesitaba; la campaña STOP ERA de Phyllis Schlafly argumentó que amenazaba a las amas de casa y a la familia, y cinco estados votaron por revocarla. El transporte escolar para desegregar escuelas, <i>Roe v. Wade</i>, la acción afirmativa (<i>Regents v. Bakke</i>, 1978: se prohíben las cuotas, se permite la raza como un factor), la campaña de Anita Bryant contra una ordenanza de derechos de los homosexuales en Miami (1977) y la rebelión fiscal de California (Proposición 13, 1978) dividieron a los estadounidenses.</p>
      <p><b>Religión.</b> Las iglesias evangélicas crecieron con rapidez, y sus miembros se volcaron a la política: teleevangelistas como Pat Robertson, Focus on the Family de James Dobson (1977) y la <b>Mayoría Moral</b> de Jerry Falwell (1979) se unieron a la “Nueva Derecha” que ayudaría a elegir a Ronald Reagan en 1980.</p>
      <p>La figura: los estados que ratificaron la ERA (rojo) y trataron de revocarla (azul); al fondo, la confianza en el gobierno.</p>`,
    cam: { target: [ST.na - 1, 2.2, -2.6], az: 0, el: 40, dist: 64 }, lit: 'ratified', look: { era: 1 }, scene: 'era',
    fig: "La ERA y la confianza en el gobierno, 1972–1980",
  },
  {
    kicker: '8.15', title: "Continuidad y cambio en el Periodo 8", sub: "1945–1980 en una sola franja",
    body: `
      <p class="lede">La habilidad que pide este tema es la continuidad y el cambio: sopesar cuánto difería el Estados Unidos de 1980 del de 1945, y qué permaneció igual.</p>
      <table class="data">
        <tr><th>tema</th><th>cambio</th><th>continuidad</th></tr>
        <tr><td>Estados Unidos en el mundo</td><td>de potencia reticente a líder de un sistema global de alianzas con bases, ayuda y armas nucleares por todas partes; Vietnam, luego la distensión, luego la rivalidad renovada</td><td>contención de la Unión Soviética de Truman a Carter; apoyo a gobiernos anticomunistas sin importar su historial en democracia</td></tr>
        <tr><td>política y poder</td><td>el liberalismo alcanza su punto máximo en la Gran Sociedad y luego se fragmenta; la confianza en el gobierno se desploma; se forma una coalición conservadora</td><td>el núcleo del New Deal (Seguro Social, una economía regulada) sobrevivió bajo ambos partidos; los debates sobre el poder federal y las libertades civiles atravesaron todo el periodo</td></tr>
        <tr><td>derechos</td><td>termina la segregación legal; se hace cumplir el derecho al voto; mujeres, latinos, indígenas estadounidenses, asiático-estadounidenses y estadounidenses gay se organizan</td><td>las brechas económicas, los barrios y escuelas segregados y la resistencia al cambio persistieron</td></tr>
        <tr><td>economía y migración</td><td>largo auge de posguerra, luego estanflación; crecen los suburbios y el Sun Belt; nueva inmigración de Asia y América Latina después de 1965</td><td>EE. UU. siguió siendo la mayor economía; las ciudades y el Rust Belt declinaron mientras persistía la desigualdad entre ellos y los suburbios</td></tr>
        <tr><td>cultura</td><td>la televisión crea una cultura de masas; la cultura juvenil, la contracultura y la revolución sexual la desafían</td><td>la religión siguió siendo central, y el crecimiento evangélico la orientó hacia la política</td></tr>
      </table>
      <p><b>Cómo argumentarlo.</b> Un buen ensayo plantea una tesis sobre el <i>grado</i> del cambio, la respalda con evidencia específica (leyes, casos, datos) y la matiza: por ejemplo, que la revolución de los derechos civiles cambió la ley más de lo que cambió la vida económica, o que la política exterior de la Guerra Fría cambió en el método (de la represalia masiva a la respuesta flexible y a la distensión) más que en el objetivo. También conecta distintos periodos: compara el Temor Rojo con el de 1919–20, la Gran Sociedad con el New Deal, los movimientos de la década de 1960 con la Reconstrucción y el progresismo, el conservadurismo de 1980 con la década de 1920.</p>
      <p>La figura presenta el periodo: los presidentes, las dos guerras calientes y los puntos de inflexión a los que las preguntas del periodo vuelven una y otra vez.</p>`,
    cam: { target: [ST.synth - 1.6, 0.8, 0.8], az: 0, el: 34, dist: 52 }, lit: 'changes', look: {}, scene: 'synth',
    fig: "El Periodo 8 en una sola franja",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const Y = (scene, s) => M.yearOf(scene, s);
const none = () => [];
export const PLATES = {
  worldmap: { text: "El mundo entre 1945 y 1980. El número de estados independientes casi se duplicó cuando los imperios europeos en Asia y África se desintegraron, y ambas superpotencias cortejaron a las nuevas naciones.", facts: s => [['year', `${yr(Y('world', s))}`]] },
  nato: { text: "La Organización del Tratado del Atlántico Norte (1949) y los demás aliados por tratado de Estados Unidos: ANZUS, Filipinas, Japón, Corea del Sur, SEATO, Taiwán. La seguridad colectiva era el núcleo de la contención.", facts: () => [["se funda la OTAN", "4 de abril de 1949, 12 miembros"], ['joined', "Grecia y Turquía 1952, Alemania Occidental 1955"]] },
  bloc: { text: "La Unión Soviética y los estados comunistas. Los ejércitos soviéticos instalaron gobiernos comunistas en toda Europa del Este hacia 1948; China se volvió comunista en 1949; el Pacto de Varsovia (1955) respondió a la OTAN.", facts: () => [["Pacto de Varsovia", "14 de mayo de 1955"], ['China', "República Popular, 1 de octubre de 1949"], ['Cuba', "aliada de la URSS desde 1961"]] },
  nonaligned: { text: "Naciones que se negaron a unirse a cualquiera de los bloques. Yugoslavia, expulsada del bloque soviético en 1948, se unió a India, Egipto, Indonesia y Ghana para encabezar el movimiento de países no alineados (Belgrado, 1961).", facts: none },
  detente: { text: "Distensión: una relajación de la tensión bajo Nixon, Ford y Carter. Nixon viajó a Pekín (febrero de 1972) y a Moscú (mayo de 1972), donde firmó el tratado de armas SALT I; treinta y cinco naciones firmaron los Acuerdos de Helsinki (1975). Terminó con la invasión soviética de Afganistán en diciembre de 1979.", facts: () => [["SALT I", "26 de mayo de 1972"], ['ended', "diciembre de 1979"]] },
  hot: { text: "Puntos críticos: donde la Guerra Fría se volvió caliente, o casi, por lo general a través de guerras, golpes de Estado y crisis de otras naciones.", facts: s => [['now', M.latest(M.HOT.map(h => [h[0], h[1]]), Y('world', s), '—')]] },
  eumap: { text: "Europa después de la guerra: Alemania dividida en zonas de ocupación y, desde 1949, en dos estados; el poder soviético del Báltico a los Balcanes.", facts: s => [['date', M.monthOf(Y('europe', s))], ['now', M.latest(M.EUROPE_STEPS, Y('europe', s))]] },
  nato2: { text: "La OTAN en Europa: Gran Bretaña, Francia, los países del Benelux, Italia, Noruega, Dinamarca, Portugal (con Islandia, EE. UU. y Canadá); Grecia y Turquía en 1952; Alemania Occidental, rearmada, en 1955.", facts: () => [['founded', "4 de abril de 1949"], ["Artículo 5", "un ataque armado contra uno es un ataque contra todos"]] },
  east: { text: "El bloque soviético: la URSS y los países satélite donde los partidos comunistas, respaldados por el Ejército Rojo, tomaron el poder hacia 1948. El Pacto de Varsovia (1955) los unió en una alianza militar.", facts: () => [["Checoslovaquia", "golpe comunista, febrero de 1948"], ['East Germany', "fundada el 7 de octubre de 1949"], ["Pacto de Varsovia", "14 de mayo de 1955"]] },
  yugo: { text: "Yugoslavia: comunista bajo Tito, pero independiente de Moscú; expulsada del bloque soviético en junio de 1948, aceptó ayuda de EE. UU. y encabezó el movimiento de países no alineados.", facts: none },
  curtain: { text: "La Cortina de Hierro: la línea fortificada entre el bloque soviético y Occidente. Churchill la nombró en Fulton, Misuri, el 5 de marzo de 1946.", facts: none },
  marshall: { text: "El Plan Marshall (Programa de Recuperación Europea), abril de 1948 – junio de 1952: donaciones y préstamos para reconstruir las economías de Europa Occidental, abrir mercados a los productos de EE. UU. y debilitar a los partidos comunistas. Cada caja equivale a $100 millones.", facts: s => [["gastado hasta ahora", `$${(M.MARSHALL_TOTAL / 1000 * M.marshallSpent(Y('europe', s))).toFixed(1)} mil millones`], ['largest', `Reino Unido $${k(M.MARSHALL.aid['United Kingdom'])} M, Francia $${k(M.MARSHALL.aid.France)} M`], ['total', `$${k(M.MARSHALL_TOTAL)} millones`]] },
  truman: { text: "La Doctrina Truman (12 de marzo de 1947): “debe ser política de Estados Unidos apoyar a los pueblos libres que resisten el intento de sometimiento por minorías armadas o por presiones externas”. El Congreso votó $400 millones para Grecia y Turquía.", facts: () => [["Grecia", `$${M.TRUMAN.greece} millones`], ["Turquía", `$${M.TRUMAN.turkey} millones`]] },
  airlift: { text: "El puente aéreo de Berlín: cuando los soviéticos cortaron las rutas por carretera, ferrocarril y canal hacia Berlín Occidental, aviones estadounidenses y británicos llevaron alimentos y carbón por tres corredores aéreos durante más de un año. Stalin levantó el bloqueo en mayo de 1949.", facts: s => [["toneladas entregadas", `${M.airTons(Y('europe', s)).toFixed(2)} million`], ['total', `${M.BERLIN.tons} millones de toneladas, unos ${k(M.BERLIN.flights)} vuelos`]] },
  un: { text: "Corea del Sur y el comando de la ONU. El Consejo de Seguridad (los soviéticos lo estaban boicoteando) pidió a los miembros repeler la invasión; EE. UU. aportó la mayor parte de las tropas, bajo MacArthur y luego Ridgway.", facts: s => [['date', M.monthOf(Y('europe', s))], ['now', M.latest(M.KOREA_STEPS, Y('europe', s))]] },
  kpa: { text: "Corea del Norte (Kim Il Sung), con la aprobación de Stalin, invadió el 25 de junio de 1950. China envió cientos de miles de “voluntarios” a través del Yalu en octubre de 1950 cuando las fuerzas de la ONU se acercaron a su frontera.", facts: () => [['invasion', "25 de junio de 1950"], ["China entra", "octubre de 1950"]] },
  parallel: { text: "El paralelo 38 dividió las zonas de ocupación soviética y estadounidense de Corea en 1945. La línea del armisticio del 27 de julio de 1953 corre cerca de él, con una zona desmilitarizada.", facts: () => [['armistice', "27 de julio de 1953, Panmunjom"]] },
  kplaces: { text: "La guerra de Corea: tres años de guerra por una frontera donde había comenzado. Unos 36,574 estadounidenses murieron en el teatro de operaciones; las muertes coreanas y chinas llegaron a millones.", facts: () => [["muertes de EE. UU. (teatro de operaciones)", k(M.KOREA.usDead)], ["de ellas en combate", k(M.KOREA.usBattle)]] },
  inchon: { text: "El desembarco en Inchon (15 de septiembre de 1950): el ataque anfibio de MacArthur detrás de las líneas norcoreanas, que las dejó aisladas y condujo a la recuperación de Seúl.", facts: none },
  dais: { text: "Los comités del Congreso dirigieron la cacería en público: el HUAC en la Cámara (creado en 1938) y, en el Senado, el Subcomité Permanente de Investigaciones de McCarthy. Se presionaba a los testigos para que “dieran nombres”.", facts: s => [['date', M.monthOf(Y('red', s))], ['now', M.latest(M.RED, Y('red', s))]] },
  mccarthy: { text: "Joseph McCarthy, senador republicano por Wisconsin, hizo acusaciones imprudentes y sin pruebas de 1950 a 1954. Las audiencias televisadas Ejército–McCarthy dejaron al descubierto sus métodos, y el Senado lo censuró el 2 de diciembre de 1954.", facts: () => [["voto de censura", `${M.CENSURE.yes}–${M.CENSURE.no}`], ['died', '1957']] },
  witness: { text: "Un testigo. Algunos cooperaron y nombraron a otros; algunos invocaron la Quinta Enmienda y perdieron sus empleos; los Diez de Hollywood invocaron la Primera Enmienda y fueron a prisión por desacato al Congreso.", facts: none },
  tv: { text: "La televisión llevó las audiencias Ejército–McCarthy (22 de abril – 17 de junio de 1954) a millones de hogares, y con ellas el acoso de McCarthy.", facts: () => [["días de audiencias", `${M.HEARINGS.days}`]] },
  named: { text: "Los acusados: empleados federales revisados bajo el programa de lealtad, maestros, escritores, actores y miembros de sindicatos, y hombres gais y lesbianas purgados en el Terror Lavanda. La sola acusación podía acabar con una carrera.", facts: s => [['date', M.monthOf(Y('red', s))]] },
  namap: { text: "Estados Unidos y sus vecinos, estado por estado.", facts: none },
  sunbelt: { text: "Los estados del Sun Belt crecieron más rápido: industrias de defensa, bases militares, aire acondicionado, jubilados y terrenos baratos. La altura muestra el crecimiento de cada estado desde 1950.", facts: () => M.SUNBELT.map(st => [st, `${M.POP[st][0].toFixed(2)} → ${M.POP[st][1].toFixed(2)} M (+${pct(M.POP[st][1], M.POP[st][0])}%)`]) },
  rustbelt: { text: "Los estados industriales más antiguos del Noreste y el Medio Oeste crecieron lentamente y, desde la década de 1970, perdieron fábricas: el Rust Belt.", facts: () => M.RUSTBELT.map(st => [st, `${M.POP[st][0].toFixed(2)} → ${M.POP[st][1].toFixed(2)} M (+${pct(M.POP[st][1], M.POP[st][0])}%)`]) },
  interstates: { text: "El Sistema de Autopistas Interestatales (Ley de Carreteras con Ayuda Federal, 29 de junio de 1956), justificado también por la defensa: evacuar ciudades y mover tropas. Aceleró la suburbanización, el transporte por camión y el crecimiento del Sun Belt. Las rutas aquí son aproximadas, trazadas como se construyeron desde 1956.", facts: () => [['planned', `${k(M.HIGHWAY.miles)} miles`], ['authorized', `$${M.HIGHWAY.bn} mil millones, año fiscal 1957–69`], ["parte federal", `${M.HIGHWAY.share}%`]] },
  migration: { text: "Los estadounidenses se mudaron al Sur y al Oeste después de 1945, a plantas de defensa y bases, nuevos suburbios y retiros bajo el sol; el aire acondicionado hacía soportables los veranos. Cada figura sobre los arcos representa el flujo, no una cifra.", facts: () => [["California", `${M.POP.CA[0].toFixed(2)} → ${M.POP.CA[1].toFixed(2)} M`], ["Florida", `${M.POP.FL[0].toFixed(2)} → ${M.POP.FL[1].toFixed(2)} M`]] },
  births: { text: "Nacimientos por año. El baby boom (1946–1964) siguió a la guerra y a los matrimonios pospuestos de la Depresión, y alcanzó su punto máximo en 1957.", facts: s => [['year', `${yr(Y('sun', s))}`], ['births', `${M.births(Y('sun', s)).toFixed(2)} million`], ['peak', `${M.births(M.BOOM.peak).toFixed(2)} millones (${M.BOOM.peak})`]] },
  ranges: { text: "Desde el occidente de Cuba, los misiles de alcance medio (anillo interior) podían alcanzar Washington y el Sureste; los misiles de alcance intermedio planeados (exterior, más claro) podían alcanzar la mayor parte de la parte continental de Estados Unidos.", facts: () => [["alcance medio (SS-4)", `${k(M.MISSILES.mrbmNmi)} millas náuticas, ${k(M.MISSILES.mrbm)} km`], ["intermedio (SS-5)", `${k(M.MISSILES.irbmNmi)} millas náuticas, ${k(M.MISSILES.irbm)} km`]] },
  cuba: { text: "Cuba: Fidel Castro tomó el poder en 1959, nacionalizó propiedades estadounidenses y se alió con la Unión Soviética. Después de Bahía de Cochinos, Jrushchov envió misiles para disuadir otra invasión y para compensar los misiles de EE. UU. cerca de la URSS.", facts: () => [["Bahía de Cochinos", "17 de abril de 1961"], ["misiles descubiertos", "16 de octubre de 1962"]] },
  u2: { text: "El 14 de octubre de 1962, un avión espía U-2 pilotado por el mayor Richard Heyser fotografió sitios de misiles cerca de San Cristóbal, en el occidente de Cuba. Los analistas los identificaron al día siguiente, y a Kennedy se le mostraron las fotografías el 16 de octubre: comenzaron los trece días.", facts: () => [['flight', "14 de octubre de 1962"], ["Kennedy informó", "16 de octubre de 1962"]] },
  quarantine: { text: "La cuarentena: un bloqueo naval de armas ofensivas con destino a Cuba, llamado cuarentena porque un bloqueo es un acto de guerra. Entró en vigor el 24 de octubre.", facts: () => [['announced', "22 de octubre de 1962"], ["en vigor", "24 de octubre de 1962"]] },
  sovships: { text: "Barcos soviéticos que transportaban misiles y equipo. El 24 de octubre se detuvieron antes de la línea o dieron media vuelta. El 28 de octubre Jrushchov aceptó retirar los misiles.", facts: () => [['deal', "28 de octubre de 1962"]] },
  warheads: { text: "La carrera armamentista nuclear en cifras. El arsenal de EE. UU. alcanzó su máximo en 1967; el soviético siguió creciendo y lo superó a fines de la década de 1970. Cada bando podía destruir al otro muchas veces.", facts: () => [["máximo de EE. UU.", `${k(W.us[5][1])} (1967)`], ["URSS, 1980", k(W.su[7][1])], ["EE. UU., 1980", k(W.us[8][1])]] },
  registration: { text: "Registro de votantes negros (no blancos) en los siete estados del Sur con cifras comparables. La altura muestra la proporción de residentes en edad de votar que estaban registrados, antes de la Ley de Derecho al Voto y después.", facts: () => Object.keys(M.REG).map(st => [st, `${reg(st)[0]}% → ${reg(st)[1]}%`]) },
  regbars: { text: "Registro antes de la Ley (gris; cifras de 1962–64) y después (rojo; 1966–67). El de Misisipi se multiplicó casi por nueve.", facts: () => [["Misisipi", `${reg('MS')[0]}% → ${reg('MS')[1]}%`], ['source', "Comisión de Derechos Civiles de EE. UU., 1968"]] },
  rides: { text: "Los Viajes por la Libertad (desde el 4 de mayo de 1961): viajeros negros y blancos que viajaban juntos por el Sur para poner a prueba la prohibición de la Corte Suprema de las terminales de autobús segregadas (Boynton v. Virginia, 1960). Un autobús fue incendiado en Anniston; los viajeros fueron golpeados en Birmingham y Montgomery. Ese otoño la ICC prohibió la segregación en el transporte interestatal.", facts: none },
  selma: { text: "De Selma a Montgomery (21–25 de marzo de 1965), después de que la policía estatal golpeara a los manifestantes en el puente Edmund Pettus el 7 de marzo. Johnson envió al Congreso el proyecto de ley del derecho al voto ese mes.", facts: () => [['distance', "54 millas"]] },
  rplaces: { text: "Lugares del movimiento: Greensboro (sentadas, 1960), Birmingham (1963), Selma (1965), Jackson, Washington (la Marcha, 1963), Memphis (asesinato de King, 1968).", facts: s => [['now', M.latest(M.STRUGGLE, Y('vote', s))]] },
  ratified: { text: "Estados que ratificaron la Enmienda de Igualdad de Derechos: “La igualdad de derechos ante la ley no será negada ni restringida por Estados Unidos ni por ningún estado por razón de sexo”. Treinta y cinco lo hicieron hacia 1977; ninguno más antes del plazo ampliado de 1982.", facts: s => [['ratified', `${M.eraCount(Y('era', s))} of ${M.ERA.need}`], ["aprobada por el Congreso", "22 de marzo de 1972"]] },
  needed: { text: "Una enmienda necesita la ratificación de tres cuartas partes de los estados: 38 de 50. Se llena un asiento por cada estado que ratificó la ERA; tres nunca lo hicieron.", facts: s => [['ratified', `${M.eraCount(Y('era', s))}`], ['needed', `${M.ERA.need}`]] },
  rescinded: { text: "Nebraska, Tennessee, Idaho, Kentucky y Dakota del Sur votaron por revocar o limitar sus ratificaciones. Nunca se decidió si un estado puede revocar.", facts: () => Object.entries(M.ERA.rescind).map(([st, t]) => [st, `${yr(t)}`]) },
  trust: { text: "Estadounidenses que confían en que el gobierno de Washington hace lo correcto “casi siempre” o “la mayor parte del tiempo” (American National Election Studies).", facts: s => [['year', `${yr(Y('era', s))}`], ['trust', `${Math.round(M.trustAt(Y('era', s)))}%`], ['1964', `${M.TRUST[1][1]}%`]] },
  levittown: { text: "Levittown, Nueva York: casas idénticas en calles curvas, construidas en una línea de ensamblaje a la inversa (las cuadrillas pasaban de lote en lote). Los préstamos de la FHA y la VA las pusieron al alcance de los veteranos; las familias negras fueron excluidas.", facts: () => [['houses', k(M.LEVITTOWN.houses)], ['built', `${M.LEVITTOWN.from}–${M.LEVITTOWN.to}`]] },
  streets: { text: "Los suburbios se construyeron para los autos: calles curvas, entradas de cochera, el traslado al centro y, desde 1956, las autopistas interestatales.", facts: none },
  antennas: { text: "Una antena por cada casa cuya proporción de hogares estadounidenses tiene un televisor: la televisión llegó a la mayoría de los hogares en unos cinco años.", facts: s => [['year', `${yr(Y('levit', s))}`], ["hogares con TV", `${M.tvShare(Y('levit', s)).toFixed(1)}%`]] },
  tvchart: { text: "La proporción de hogares estadounidenses con televisor (Television Bureau of Advertising).", facts: () => M.TV.filter(([y]) => y % 2 === 0 && y >= 1950).map(([y, v]) => [`${y}`, `${v}%`]) },
  bus: { text: "Un autobús urbano de Montgomery. Por ley y costumbre, los pasajeros negros no podían sentarse en las filas delanteras reservadas para los blancos y debían ceder sus asientos por orden del conductor. Alrededor de tres cuartas partes de los pasajeros de la ciudad eran negros (las estimaciones varían).", facts: none },
  whiteriders: { text: "Pasajeros blancos, en los asientos delanteros reservados para ellos.", facts: none },
  boycott: { text: "El boicot de autobuses de Montgomery (5 de diciembre de 1955 – 20 de diciembre de 1956): los residentes negros caminaron, compartieron autos y usaron transportes colectivos organizados por las iglesias durante 381 días, hasta que la Corte Suprema confirmó Browder v. Gayle.", facts: s => [['date', M.monthOf(Y('rights', s))], ['days', `${M.BOYCOTT.days}`]] },
  school: { text: "Escuela Secundaria Central de Little Rock, Arkansas, septiembre de 1957: la primera gran prueba de la aplicación de Brown.", facts: none },
  nine: { text: "Los Nueve de Little Rock: Minnijean Brown, Elizabeth Eckford, Ernest Green, Thelma Mothershed, Melba Pattillo, Gloria Ray, Terrence Roberts, Jefferson Thomas y Carlotta Walls.", facts: () => [["escoltados al interior", "25 de septiembre de 1957"]] },
  mob: { text: "El gobernador Orval Faubus envió a la Guardia Nacional de Arkansas para impedir la entrada de los Nueve (4 de septiembre); tras una orden judicial la retiró, y una turba obligó a los estudiantes a salir (23 de septiembre).", facts: none },
  airborne: { text: "La Orden Ejecutiva 10730 de Eisenhower (24 de septiembre de 1957) federalizó la Guardia de Arkansas y envió a unos 1,000 paracaidistas de la 101.ª División Aerotransportada para proteger a los Nueve.", facts: none },
  rtimeline: { text: "Los años 1946–1958: el presidente, los tribunales y el Congreso actuaron contra la segregación, impulsados por los activistas, mientras la resistencia del Sur se endurecía.", facts: s => [['now', M.latest(M.RIGHTS, Y('rights', s))]] },
  vmap: { text: "Indochina: Vietnam, Laos y Camboya, colonias francesas hasta 1954.", facts: s => [['date', M.monthOf(Y('viet', s))], ['now', M.latest(M.VIET_STEPS, Y('viet', s))]] },
  south: { text: "Vietnam del Sur (la República de Vietnam): el gobierno de Ngo Dinh Diem desde 1955, luego una serie de generales. Cayó el 30 de abril de 1975.", facts: none },
  north: { text: "Vietnam del Norte (la República Democrática de Vietnam), dirigida por Ho Chi Minh hasta su muerte en 1969, respaldada por la Unión Soviética y China.", facts: none },
  dmz: { text: "El paralelo 17: la “línea provisional de demarcación militar” de los Acuerdos de Ginebra, con elecciones nacionales prometidas para 1956. Nunca se celebraron.", facts: none },
  trail: { text: "El Sendero Ho Chi Minh: una red de caminos y carreteras a través de Laos y Camboya que llevaba soldados y suministros hacia el sur. Los bombardeos de EE. UU. nunca lo cerraron.", facts: none },
  rolling: { text: "Operación Rolling Thunder (marzo de 1965 – noviembre de 1968): una campaña sostenida de bombardeos contra Vietnam del Norte, destinada a quebrar la voluntad de Hanoi y cortar el flujo de hombres y suministros hacia el sur. No logró ninguna de las dos cosas; Johnson la detuvo antes de las elecciones de 1968.", facts: () => [['began', "2 de marzo de 1965"], ['halted', "1 de noviembre de 1968"]] },
  dbp: { text: "Dien Bien Phu: la guarnición francesa en un valle del noroeste de Vietnam cayó ante el Viet Minh el 7 de mayo de 1954, tras un sitio de casi dos meses. La derrota puso fin al dominio francés en Indochina; la conferencia de Ginebra dividió Vietnam ese julio.", facts: () => [['fell', "7 de mayo de 1954"]] },
  tet: { text: "La Ofensiva del Tet (desde el 30 de enero de 1968): ataques en todo el Sur, incluidos Saigón y la embajada de EE. UU.; Hue fue ocupada durante semanas. Los atacantes sufrieron grandes pérdidas, pero los estadounidenses dejaron de creer que la guerra estaba casi ganada.", facts: none },
  usforces: { text: "Fuerzas de EE. UU. en Vietnam: un bloque por cada 50,000 estadounidenses. Las tropas llegaron en gran número desde marzo de 1965 y se fueron bajo la vietnamización desde 1969.", facts: s => [['now', `about ${k(Math.round(M.troopsAt(Y('viet', s))) * 1000)}`], ['peak', `unos ${k(M.PEAK.troops * 1000)}, abril de 1969`]] },
  troopchart: { text: "Personal militar de EE. UU. en Vietnam al final de cada año (Departamento de Defensa).", facts: () => [1963, 1965, 1967, 1968, 1970, 1972].map(y => [`${y}`, k(M.troopsAt(y + 1) * 1000)]) },
  laws: { text: "Las leyes de la Gran Sociedad, tal como se firmaron: derechos civiles y voto (izquierda), pobreza, salud y escuelas (centro), tierra, artes e inmigración (derecha).", facts: s => [["leyes hasta ahora", `${M.lawsBy(Y('great', s))}`], ['latest', M.latest(M.LAWS.map(l => [l[0], l[1]]), Y('great', s), '—')]] },
  roof: { text: "“La Gran Sociedad se basa en la abundancia y la libertad para todos. Exige el fin de la pobreza y de la injusticia racial”: Johnson en la Universidad de Míchigan, 22 de mayo de 1964.", facts: none },
  waronpoverty: { text: "Johnson declaró una “guerra incondicional contra la pobreza en Estados Unidos” en su discurso sobre el Estado de la Unión del 8 de enero de 1964. Medicare y Medicaid, firmados el 30 de julio de 1965, redujeron la pobreza sobre todo entre los ancianos.", facts: () => [['declared', "8 de enero de 1964"], ["Medicare", "30 de julio de 1965"]] },
  poverty: { text: "La tasa oficial de pobreza (Oficina del Censo). Cayó más rápido en la década de 1960, con el crecimiento y los nuevos programas; entre los ancianos, el Seguro Social y Medicare la redujeron a menos de la mitad.", facts: s => [['year', `${yr(Y('great', s))}`], ['all', `${M.povertyAt(Y('great', s)).toFixed(1)}%`], ["65 años o más", `${M.povertyOldAt(Y('great', s)).toFixed(1)}%`]] },
  black: { text: "La lucha por la libertad de los afroamericanos: el modelo que siguieron los demás movimientos.", facts: () => M.LANES[0].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  women: { text: "El movimiento de mujeres: las feministas liberales (NOW) buscaban igualdad ante la ley y en el trabajo; la liberación de la mujer cuestionó la cultura misma de los roles sexuales.", facts: () => M.LANES[1].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  latino: { text: "Movimientos latinos: campesinos, el movimiento chicano, activistas puertorriqueños.", facts: () => M.LANES[2].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  indian: { text: "El movimiento indígena estadounidense: “Poder Rojo”, contra la terminación y a favor de los derechos de los tratados y la autodeterminación.", facts: () => M.LANES[3].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  asian: { text: "El movimiento asiático-estadounidense: una identidad compartida entre estadounidenses de origen chino, japonés, filipino, coreano y otros, los estudios étnicos y la reparación.", facts: () => M.LANES[4].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  gay: { text: "Derechos de gais y lesbianas: de las discretas peticiones de los grupos homófilos a la liberación gay después de Stonewall.", facts: () => M.LANES[5].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  pentagon: { text: "El Pentágono, sede del Departamento de Defensa. La Marcha sobre el Pentágono (21 de octubre de 1967) reunió a decenas de miles de manifestantes.", facts: none },
  march67: { text: "La Marcha sobre el Pentágono (21 de octubre de 1967): tras un mitin en el Monumento a Lincoln, decenas de miles marcharon al Pentágono; cientos fueron arrestados. Norman Mailer lo relató en The Armies of the Night.", facts: () => [['date', "21 de octubre de 1967"]] },
  poll: { text: "Cien estadounidenses, según las muestras de Gallup: las figuras rojas dijeron que enviar tropas a Vietnam fue un error.", facts: s => [['date', M.monthOf(Y('youth', s))], ["“un error”", `${Math.round(M.mistakeAt(Y('youth', s)))}%`]] },
  gallup: { text: "La pregunta de Gallup, formulada desde 1965: “¿cree usted que EE. UU. cometió un error al enviar tropas a pelear en Vietnam?” Una mayoría dijo que sí desde agosto de 1968.", facts: () => M.MISTAKE.slice(-4).map(([t, v]) => [M.monthOf(t), `${v}%`]) },
  factory: { text: "La industria era la mayor fuente de contaminación del aire y del agua. La Ley de Aire Limpio de 1970 fijó normas nacionales de calidad del aire que debía hacer cumplir la nueva EPA.", facts: none },
  smoke: { text: "El humo de la chimenea, reducido con las nuevas normas de la década de 1970.", facts: s => [['year', `${yr(Y('env', s))}`], ['now', M.latest(M.ENV, Y('env', s))]] },
  river: { text: "Los ríos industriales eran cloacas: el Cuyahoga, en Cleveland, se incendió en 1969, y no por primera vez. La Ley de Agua Limpia (1972) fijó límites a los vertidos.", facts: none },
  earthday: { text: "El Día de la Tierra, 22 de abril de 1970, organizado por el senador Gaylord Nelson: debates y manifestaciones por todo el país, con unos 20 millones de personas.", facts: () => [['participants', `unos ${M.EARTHDAY.people} millones`]] },
  gasline: { text: "Colas en las gasolineras: durante el embargo de 1973–74 y la escasez de 1979, los conductores esperaban horas, y los estados racionaron la gasolina según la matrícula fuera par o impar.", facts: () => [['embargo', "octubre de 1973 – marzo de 1974"], ["segunda crisis", '1979']] },
  oil: { text: "El precio del petróleo, precio de referencia del Arabian Light, promedios anuales, dólares por barril (Energy Institute).", facts: () => M.OIL.filter(([y]) => [1970, 1973, 1974, 1978, 1979, 1980].includes(y)).map(([y, v]) => [`${y}`, `$${v.toFixed(2)}`]) },
  presidents: { text: "Los presidentes del Período 8: Truman (D), Eisenhower (R), Kennedy (D), Johnson (D), Nixon (R), Ford (R), Carter (D).", facts: () => M.PRESIDENTS.map(([a, b, n]) => [n, `${yr(a)}–${yr(b)}`]) },
  wars: { text: "Las dos guerras calientes de la contención: Corea (1950–53) y Vietnam (tropas de combate de EE. UU. 1965–73).", facts: () => [["Corea, muertos de EE. UU.", k(M.KOREA.usDead)], ["Vietnam, muertos de EE. UU.", k(M.VIET.usDead)]] },
  changes: { text: "Puntos de inflexión del período: cada uno, un cambio o señal de uno.", facts: () => M.SYNTH.map(([t, n]) => [`${yr(t)}`, n]) },
};
