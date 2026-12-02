// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Dates, cases and numbers come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`, y = v => Math.floor(v);
const R = M.RELIG, B = M.BROWN, S = M.SEATS;
const incTable = `<table class="data"><tr><th>derecho</th><th>caso</th><th>año</th></tr>${M.INC.filter(r => ['speech', 'press', "libre ejercicio", 'establishment', "regla de exclusión", 'counsel', 'self-incrimination', "poseer y portar armas", "multas excesivas"].includes(r.right)).map(r => `<tr><td>${r.right} (${r.am})</td><td><i>${r.kase}</i></td><td>${r.year}</td></tr>`).join('')}</table>`;
const caseList = list => `<table class="data"><tr><th>caso</th><th>qué hizo el gobierno</th><th>fallo</th></tr>${list.map(r => `<tr><td><i>${r.name}</i>, ${r.year}</td><td>${r.act}</td><td>${r.out}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Libertades civiles y derechos civiles", sub: "la Carta de Derechos y la igual protección",
    body: `
      <p class="lede">Una libertad es un límite a lo que el gobierno puede hacerte. Un derecho es la garantía de que el gobierno te tratará como trata a todos los demás.</p>
      <p>En la figura, el gobierno nacional empuja hacia el pueblo, una acción a la vez. Cada empuje lo detiene una de diez tablillas: las primeras diez enmiendas, la <b>Declaración de Derechos</b> (Bill of Rights), ratificada en ${M.RATIFIED}.</p>
      <p>Las <b>libertades civiles</b> son esas protecciones del individuo frente al gobierno: hablar, practicar un culto, publicar, tener armas y recibir un trato justo cuando se le acusa de un delito. Los <b>derechos civiles</b> son protecciones contra la discriminación: la garantía, sobre todo en la <b>cláusula de igual protección</b> de la Decimocuarta Enmienda, de que la ley trata por igual a las personas sin importar su raza, sexo u otro grupo.</p>
      <p>Ninguno es absoluto. La Corte Suprema equilibra cada libertad con el orden y la seguridad públicos, caso por caso, y la línea cambia con el tiempo. El capítulo estudia la Primera y la Segunda Enmienda, cómo la Declaración de Derechos llegó a obligar a los estados, los derechos de los acusados y la privacidad, y luego los movimientos que lograron los derechos civiles, las leyes que obtuvieron y los casos sobre igual protección y acción afirmativa.</p>
    `,
    cam: { target: [ST.bill, -1.2, 0.3], az: -10, el: 34, dist: 42 }, lit: 'a1', look: {}, scene: 'bill',
    fig: "Diez límites al gobierno",
  },
  {
    kicker: '3.1', title: "La Carta de Derechos", sub: "libertades que se tienen frente al gobierno",
    body: `
      <p class="lede">La Declaración de Derechos enumera lo que el gobierno nacional no puede hacerles a las personas.</p>
      <p>Los antifederalistas se negaron a aceptar una Constitución sin ella, y los federalistas la prometieron. El Primer Congreso propuso las enmiendas; los estados ratificaron diez de ellas en ${M.RATIFIED}. Haz clic en una tablilla para leer qué protege.</p>
      <ul>
        <li><b>I–IV</b>: expresión y religión, armas, hogares y la persona (sin registros ni detenciones irrazonables).</li>
        <li><b>V–VIII</b>: los derechos de los acusados: debido proceso, sin doble juicio por el mismo delito ni autoincriminación forzada, un juicio rápido y público con jurado y con abogado, sin penas crueles e inusuales.</li>
        <li><b>IX</b>: enumerar algunos derechos no niega otros que conserva el pueblo. <b>X</b>: los poderes no delegados a la nación quedan reservados a los estados o al pueblo.</li>
      </ul>
      <p>Tal como se escribió, la Declaración de Derechos limitaba solo al gobierno nacional: «El <i>Congreso</i> no hará ninguna ley …». Así lo sostuvo la Corte Suprema en <i>Barron v. Baltimore</i> (1833). Solo después de la Decimocuarta Enmienda (1868) la Corte empezó, derecho por derecho, a obligar a los estados a cumplirla (3.7).</p>
      <p>Los tribunales protegen estas libertades mediante la <b>revisión judicial</b>: una ley que infringe una de ellas se invalida. El examen te pide nombrar la enmienda que toca un escenario y explicar cómo la aplica un caso.</p>
    `,
    cam: { target: [ST.bill, -1.0, 0.5], az: 12, el: 30, dist: 38 }, lit: 'people', look: {}, scene: 'bill',
    fig: "Las primeras diez enmiendas",
  },
  {
    kicker: '3.2', title: "Libertad de religión", sub: "establecimiento y libre ejercicio",
    body: `
      <p class="lede">«El Congreso no hará ley alguna con respecto al establecimiento de una religión, ni que prohíba su libre ejercicio.»</p>
      <p>Dos cláusulas que tiran en sentidos opuestos. La <b>cláusula de establecimiento</b> impide que el gobierno patrocine o favorezca una religión (el «muro de separación» de Jefferson). La <b>cláusula de libre ejercicio</b> impide que el gobierno penalice la práctica religiosa. El gobierno debe mantenerse en el carril entre ambas: la figura lleva cada caso adonde lo colocó la Corte.</p>
      ${caseList(R)}
      <p><b><i>Engel v. Vitale</i></b> (obligatorio): incluso una oración voluntaria y no confesional, redactada por el Estado y dirigida en escuelas públicas, viola la cláusula de establecimiento. <b><i>Wisconsin v. Yoder</i></b> (obligatorio): Wisconsin no podía obligar a los padres amish a mantener a sus hijos en la escuela después del octavo grado; el modo de vida amish pesó más que el interés del estado en uno o dos años más de escolaridad.</p>
      <p>La Corte evaluó durante mucho tiempo el establecimiento con los tres criterios de <i>Lemon</i> (un propósito secular, un efecto principal que ni promueva ni inhiba la religión, y ninguna vinculación excesiva). En <i>Kennedy v. Bremerton School District</i> (2022) la Corte dijo que había «abandonado hace mucho <i>Lemon</i>»: ahora la cláusula se interpreta con «referencia a las prácticas y los entendimientos históricos». Los libros de preparación aún pueden enseñar <i>Lemon</i>; conócelo, y sabe que ya no es la prueba.</p>
    `,
    cam: { target: [ST.relig, -0.9, 0], az: -6, el: 30, dist: 38 }, lit: 'estab', look: {}, scene: 'relig',
    fig: "Entre dos muros",
  },
  {
    kicker: '3.3', title: "Libertad de expresión", sub: "expresión simbólica y expresión en la escuela",
    body: `
      <p class="lede">La Primera Enmienda protege la expresión, no solo las palabras: llevar, quemar o exhibir algo para hacer notar una postura es <b>expresión simbólica</b>.</p>
      <p>En diciembre de 1965, tres estudiantes de Des Moines, Iowa, llevaron brazaletes negros a la escuela para protestar contra la guerra de Vietnam y fueron suspendidos. En <b><i>Tinker v. Des Moines Independent Community School District</i></b> (${M.TINKER.year}, ${M.TINKER.vote}, obligatorio) la Corte sostuvo que las suspensiones eran inconstitucionales: «Difícilmente puede afirmarse que los estudiantes o los maestros pierdan sus derechos constitucionales a la libertad de palabra o de expresión a la puerta de la escuela».</p>
      <p>Los estudiantes de la figura cruzan la puerta con sus brazaletes sin cambios. Una escuela solo puede restringir la expresión de los estudiantes si causaría una <b>perturbación sustancial</b> de la escuela o invadiría los derechos de otros; un brazalete silencioso no hizo ninguna de las dos cosas.</p>
      <p>Casos posteriores fijaron límites. Las escuelas pueden sancionar el discurso obsceno en una asamblea (<i>Bethel v. Fraser</i>, 1986), controlar un periódico patrocinado por la escuela (<i>Hazelwood v. Kuhlmeier</i>, 1988) y sancionar la expresión en un evento escolar que promueva el consumo de drogas ilegales (<i>Morse v. Frederick</i>, 2007). Fuera del plantel, el poder de la escuela es menor (<i>Mahanoy Area School District v. B.L.</i>, 2021).</p>
      <p>Fuera de la escuela, quemar la bandera como protesta está protegido (<i>Texas v. Johnson</i>, 1989, 5–4), al igual que incluso un piquete de odio sobre un asunto público (<i>Snyder v. Phelps</i>, 2011).</p>
    `,
    cam: { target: [ST.gate, -0.4, 0], az: -22, el: 16, dist: 36 }, lit: 'students', look: {}, scene: 'gate',
    fig: "Por la puerta de la escuela",
  },
  {
    kicker: '3.3', title: "Cuándo se puede castigar la expresión", sub: "del peligro claro e inminente a la acción ilegal inminente",
    body: `
      <p class="lede">La libertad de expresión no está protegida de forma absoluta. La pregunta es dónde se traza la línea, y la Corte la ha movido.</p>
      <p>En 1917, Charles Schenck envió por correo folletos que instaban a los hombres a resistirse al reclutamiento y fue condenado bajo la Ley de Espionaje de 1917. En <b><i>Schenck v. United States</i></b> (1919, obligatorio) una Corte unánime confirmó la condena: “La pregunta en cada caso es si las palabras utilizadas se emplean en circunstancias tales y son de una naturaleza tal que crean un <b>peligro claro e inminente</b> de provocar los males sustantivos que el Congreso tiene derecho a impedir.” Y también: “La protección más estricta de la libertad de expresión no protegería a un hombre que gritara falsamente fuego en un teatro y causara pánico.”</p>
      <p>Esa prueba permitió al gobierno castigar una amplia zona de expresión, en rojo en la figura. Cincuenta años después, <b><i>Brandenburg v. Ohio</i></b> (1969) la restringió: abogar por la fuerza o por violar la ley está protegido “excepto cuando dicha apología se dirige a incitar o producir una <b>acción ilegal inminente</b> y es probable que incite o produzca tal acción.” Brandenburg es la prueba vigente; la de <i>Schenck</i> es la historia que el examen te pide explicar.</p>
      <p>Otras formas de expresión nunca han estado protegidas, o tienen menos protección: las amenazas reales, la obscenidad, la difamación, escrita (libelo) o hablada (calumnia oral) (para funcionarios públicos, solo las declaraciones falsas hechas con “malicia real”, <i>New York Times v. Sullivan</i>, 1964) y las palabras de provocación. El gobierno también puede fijar reglas neutrales respecto del contenido sobre <b>tiempo, lugar y modo</b>, como los permisos para una marcha.</p>`,
    cam: { target: [ST.tests, -1.3, 0], az: -8, el: 38, dist: 31 }, lit: 'zone', look: {}, scene: 'tests',
    fig: "La zona se reduce",
  },
  {
    kicker: '3.4', title: "Libertad de prensa", sub: "sin censura previa",
    body: `
      <p class="lede">El gobierno puede castigar ciertas cosas después de que se publican. Impedir la publicación de antemano, una <b>restricción previa</b>, casi nunca se permite.</p>
      <p>El ${M.PRESS.dates[0]}, el <i>New York Times</i> comenzó a publicar los <b>Papeles del Pentágono</b>, una historia clasificada de la Guerra de Vietnam elaborada por el Departamento de Defensa. El ${M.PRESS.dates[1]}, el gobierno de Nixon obtuvo una orden de un tribunal federal que detenía la serie, con el argumento de que ponía en peligro la seguridad nacional. El <i>Washington Post</i> también fue llevado a juicio.</p>
      <p>En <b><i>New York Times Co. v. United States</i></b> (${M.PRESS.dates[2]}, ${M.PRESS.vote}, obligatorio) la Corte falló a favor de los periódicos en una breve opinión sin firma: “Todo sistema de restricciones previas a la expresión llega a esta Corte con una fuerte presunción en contra de su validez constitucional”, y el gobierno no había cumplido su pesada carga. En la figura, la orden roja desciende entre la prensa y los lectores, y es levantada.</p>
      <p>El caso se apoya en <i>Near v. Minnesota</i> (1931), que por primera vez declaró inconstitucional la restricción previa a la prensa por parte de un estado. Una prensa libre informa a los votantes y vigila al gobierno (un <b>perro guardián</b>), así que la Corte pone muy alto el listón para detenerla; el libelo y otros daños pueden atenderse después.</p>`,
    cam: { target: [ST.press, -0.8, 0], az: -12, el: 18, dist: 42 }, lit: 'restraint', look: {}, scene: 'press',
    fig: "Una restricción, levantada",
  },
  {
    kicker: '3.5', title: "El derecho a portar armas", sub: "Heller, McDonald, Bruen, Rahimi",
    body: `
      <p class="lede">“Siendo necesaria una milicia bien regulada para la seguridad de un Estado libre, no se infringirá el derecho del pueblo a poseer y portar armas.”</p>
      <p>Durante gran parte de la historia de EE. UU., la Corte dijo poco sobre la Segunda Enmienda. Hoy cuatro casos la definen; la figura ilumina cada casilla de la cuadrícula cuando llega su caso.</p>
      <ul>
        <li><i>District of Columbia v. Heller</i> (2008, 5–4): un derecho <b>individual</b> a tener una pistola en casa para defensa propia, no solo para el servicio en la milicia. D.C. es federal, así que esto obligó al gobierno nacional.</li>
        <li><b><i>McDonald v. Chicago</i></b> (2010, 5–4, obligatorio): el derecho se incorpora mediante la Decimocuarta Enmienda y obliga a estados y ciudades. La prohibición de pistolas de Chicago cayó.</li>
        <li><i>New York State Rifle &amp; Pistol Association v. Bruen</i> (2022, 6–3): el derecho se extiende a portar una pistola en público; Nueva York no podía exigir una “causa justificada” para una licencia. Una ley sobre armas debe ser coherente con la tradición histórica de la nación en la regulación de armas de fuego.</li>
        <li><i>United States v. Rahimi</i> (2024, 8–1): confirmó la ley federal que desarma a una persona bajo una orden de restricción por violencia doméstica. El derecho no es ilimitado; los límites con análogos históricos se mantienen (azul en la figura).</li>
      </ul>
      <p>El debate es el tema del capítulo en pequeño: la libertad individual frente a la seguridad pública, con la Corte decidiendo dónde la historia traza la línea.</p>`,
    cam: { target: [ST.guns, -1.4, 0], az: -8, el: 36, dist: 32 }, lit: 'gunright', look: {}, scene: 'guns',
    fig: "Hasta dónde llega el derecho",
  },
  {
    kicker: '3.6', title: "Libertad y orden", sub: "equilibrar la libertad con la seguridad pública",
    body: `
      <p class="lede">Todo caso sobre una libertad civil sopesa la libertad del individuo frente al interés del gobierno en el orden y la seguridad.</p>
      <p>La figura deja caer casos en una balanza, uno a la vez, del lado que ganó:</p>
      <table class="data"><tr><th>caso</th><th>en juego</th><th>prevaleció</th></tr>${M.BAL.map(k => `<tr><td><i>${k.name}</i>, ${k.year}</td><td>${k.t}</td><td>${k.w}</td></tr>`).join('')}</table>
      <p>Cuánto peso necesita el gobierno depende del derecho. Una ley que restringe la expresión por su contenido, o un derecho fundamental, recibe <b>escrutinio estricto</b>: debe servir a un interés apremiante por los medios más estrechos. Las reglas neutrales sobre tiempo, lugar y modo reciben menos. Para la Segunda Enmienda, <i>Bruen</i> reemplazó esa ponderación con una prueba de historia y tradición.</p>
      <p>Dos debates que menciona el examen: la <b>Octava Enmienda</b> y la pena de muerte (anulada tal como se aplicaba entonces en <i>Furman v. Georgia</i>, 1972; permitida de nuevo bajo nuevos estatutos en <i>Gregg v. Georgia</i>, 1976), y si la regulación de armas y la recopilación gubernamental de <b>metadatos digitales</b> (Segunda y Cuarta Enmiendas) promueven la seguridad pública o vulneran los derechos individuales.</p>
      <p>La guerra y las emergencias han inclinado la balanza hacia el orden (<i>Schenck</i>; el internamiento de japoneses estadounidenses confirmado en <i>Korematsu v. United States</i>, 1944). En tiempos más calmados, la Corte a menudo ha regresado hacia la libertad. El examen te pide explicar, para un escenario, qué interés favoreció un fallo y por qué.</p>`,
    cam: { target: [ST.balance, 0.4, 0], az: -4, el: 8, dist: 34 }, lit: 'balcase', look: {}, scene: 'balance',
    fig: "La balanza se inclina",
  },
  {
    kicker: '3.7', title: "Incorporación selectiva", sub: "la Carta de Derechos, aplicada a los estados",
    body: `
      <p class="lede">La Decimocuarta Enmienda (1868) dice que ningún estado “privará a persona alguna de la vida, la libertad o la propiedad sin el debido proceso legal”. Mediante esa cláusula, la Corte ha aplicado a los estados la mayor parte de la Carta de Derechos, un derecho a la vez.</p>
      <p>Ese proceso es la <b>incorporación selectiva</b>: selectiva porque la Corte toma cada derecho por turno, cuando un caso lo plantea, y se pregunta si es fundamental para el esquema estadounidense de justicia. La figura recorre un año sobre el tablero; cada derecho se ilumina cuando llega su caso.</p>
      ${incTable}
      <p><i>Gitlow v. New York</i> (1925) la inició con la libertad de expresión. La mayoría de los derechos del proceso penal siguieron en la década de 1960 bajo la Corte Warren. <b><i>McDonald v. Chicago</i></b> (2010) añadió el derecho a portar armas; <i>Timbs v. Indiana</i> (2019, 9–0), la prohibición de multas excesivas; <i>Ramos v. Louisiana</i> (2020), un jurado unánime para delitos graves.</p>
      <p>Algunos derechos nunca han sido incorporados: la Tercera Enmienda (nunca ha surgido un caso), la acusación por gran jurado de la Quinta (<i>Hurtado v. California</i>, 1884) y el jurado civil de la Séptima. Los estados pueden presentar cargos sin un gran jurado y juzgar demandas civiles sin jurado.</p>
      <p>La incorporación es un cambio en el federalismo: permite a los tribunales federales anular leyes estatales que vulneran una libertad.</p>`,
    cam: { target: [ST.incorp + 0.4, -0.2, 0], az: 0, el: 2, dist: 44 }, lit: 'incorporated', look: {}, scene: 'incorp',
    fig: "Derecho por derecho, frente a los estados",
  },
  {
    kicker: '3.8', title: "Los derechos del acusado", sub: "el debido proceso, del registro a la sentencia",
    body: `
      <p class="lede">El debido proceso significa que el gobierno debe seguir procedimientos justos antes de quitarle a alguien la vida, la libertad o la propiedad. Para una persona acusada de un delito, cuatro enmiendas detallan esos procedimientos.</p>
      <ul>
        <li><b>Cuarta</b>: no se permiten registros ni arrestos irrazonables. Bajo la <b>regla de exclusión</b>, la evidencia obtenida ilegalmente no puede usarse en el juicio; <i>Mapp v. Ohio</i> (1961) la aplicó a los estados. En la figura, la evidencia cae.</li>
        <li><b>Quinta</b>: nadie “será obligado en ningún caso penal a declarar contra sí mismo”. <i>Miranda v. Arizona</i> (1966, 5–4): antes de un interrogatorio bajo custodia, la policía debe advertir a los sospechosos de su derecho a guardar silencio y a un abogado (la tarjeta azul).</li>
        <li><b>Sexta</b>: “la asistencia de un abogado”. <b><i>Gideon v. Wainwright</i></b> (1963, 9–0, obligatorio): Clarence Gideon, demasiado pobre para contratar a un abogado, fue juzgado en Florida por un delito grave sin uno. La Corte sostuvo que los estados deben proporcionar un abogado a los acusados de delitos graves que no pueden pagarlo, revocando <i>Betts v. Brady</i> (1942). Un abogado se une al acusado en el juicio.</li>
        <li><b>Octava</b>: no se permiten fianzas ni multas excesivas, ni castigos crueles e inusuales.</li>
      </ul>
      <p>Las excepciones también importan en el examen: la Corte ha permitido una excepción de “buena fe” a la regla de exclusión (<i>United States v. Leon</i>, 1984) y una excepción de seguridad pública a <i>Miranda</i> (<i>New York v. Quarles</i>, 1984). Cada una equilibra los derechos del acusado con la seguridad pública.</p>
      <p>La Cuarta Enmienda ahora alcanza la vida digital: la policía generalmente necesita una orden judicial para registrar un teléfono celular confiscado en un arresto (<i>Riley v. California</i>, 2014), y después de que la Ley Patriota (2001) permitió a la Agencia de Seguridad Nacional recopilar metadatos telefónicos en masa, la Ley de Libertad de EE. UU. (USA Freedom Act, 2015) puso fin a esa recopilación masiva.</p>`,
    cam: { target: [ST.accused, -0.6, 0], az: -10, el: 18, dist: 36 }, lit: 'accused', look: {}, scene: 'accused',
    fig: "Registro, interrogatorio, juicio, sentencia",
  },
  {
    kicker: '3.9', title: "El derecho a la privacidad", sub: "Griswold, Roe, Casey y Dobbs",
    body: `
      <p class="lede">La palabra “privacidad” no aparece en la Constitución. Si el derecho a la privacidad se encuentra en la cláusula del debido proceso es una de las preguntas más controvertidas de la Corte.</p>
      <p>En <i>Griswold v. Connecticut</i> (1965) la Corte anuló la prohibición de anticonceptivos para parejas casadas, al encontrar un derecho a la privacidad en las “penumbras” de varias enmiendas (I, III, IV, V, IX).</p>
      <p>Derechos como este son <b>no enumerados</b>. Algunos jueces consideran que están implícitos en enmiendas que los dan por sentados; otros señalan la <b>Novena Enmienda</b>, que dice que enumerar algunos derechos no niega otros que el pueblo conserva. Usar la cláusula del debido proceso para proteger esos derechos contra leyes arbitrarias es el <b>debido proceso sustantivo</b>.</p>
      <p><b><i>Roe v. Wade</i></b> (1973, 7–2) sostuvo que el derecho a la privacidad, parte de la “libertad” protegida por la cláusula del debido proceso de la Decimocuarta Enmienda, abarca la decisión de una mujer de abortar, y estableció un esquema de trimestres para determinar cuándo los estados podían regular. <i>Planned Parenthood v. Casey</i> (1992) conservó el núcleo de Roe, pero reemplazó los trimestres por el criterio de la <b>carga indebida</b>.</p>
      <p><b>Ley vigente</b>: <i>Dobbs v. Jackson Women’s Health Organization</i> (24 de junio de 2022) revocó tanto <i>Roe</i> como <i>Casey</i>, por 5–4 en ese punto (6–3 para confirmar la ley de Misisipi). La Constitución no confiere ningún derecho al aborto; la cuestión se devuelve al pueblo y a sus representantes electos. En la figura, la protección en rojo termina en 2022 y cincuenta estados abordan la cuestión.</p>
      <p>A partir del otoño de 2026, <i>Roe</i> ya no está en la lista de casos obligatorios, pero el curso sigue mencionando <i>Griswold</i>, <i>Roe</i> y <i>Dobbs</i>: debes saber qué resolvió cada uno, el razonamiento (debido proceso sustantivo y privacidad) y que <i>Dobbs</i> revocó <i>Roe</i>.</p>`,
    cam: { target: [ST.privacy, -1.0, 0], az: 0, el: 4, dist: 35 }, lit: 'ribbon', look: {}, scene: 'privacy',
    fig: "Un derecho reconocido y luego revocado",
  },
  {
    kicker: '3.10', title: "Igual protección", sub: "Brown v. Board of Education",
    body: `
      <p class="lede">La Decimocuarta Enmienda prohíbe a cualquier estado “negar a cualquier persona dentro de su jurisdicción la igual protección de las leyes”. Durante décadas, la Corte interpretó esa promesa de forma estrecha.</p>
      <p>En <i>Plessy v. Ferguson</i> (${B.plessy}, 7–1) la Corte confirmó una ley de Luisiana que segregaba los vagones de ferrocarril: las instalaciones separadas eran constitucionales si eran iguales. “Separados pero iguales” se convirtió en el fundamento legal de la segregación, en rojo en la figura.</p>
      <p>La NAACP la impugnó en los tribunales durante décadas, con Thurgood Marshall al frente. En <b><i>Brown v. Board of Education</i></b> (${B.year}, ${B.vote}, obligatorio) el presidente de la Corte, Warren, escribió en nombre de una Corte unánime: “Las instalaciones educativas separadas son inherentemente desiguales”. Las escuelas públicas segregadas violan la cláusula de igual protección; <i>Plessy</i> quedó revocado para la educación pública.</p>
      <p>El muro cae, pero los pupitres se mueven despacio. Un año después (<i>Brown II</i>, ${B.ii}) la Corte ordenó la desegregación “con toda la celeridad deliberada”, y muchos estados del Sur se resistieron durante años. Hacerla cumplir requirió al presidente (tropas en Little Rock en 1957), al Congreso (la Ley de Derechos Civiles de 1964 retiró fondos federales a las escuelas segregadas) y más demandas.</p>
      <p>La igual protección hoy va más allá de la raza: las clasificaciones por raza reciben escrutinio estricto, las de sexo escrutinio intermedio, y la mayoría de las demás solo requieren una base racional.</p>`,
    cam: { target: [ST.brown, -1.0, 0], az: -10, el: 34, dist: 35 }, lit: 'wall', look: {}, scene: 'brown',
    fig: "Separados, luego en un solo salón",
  },
  {
    kicker: '3.10', title: "Carta desde la cárcel de Birmingham", sub: "el argumento de un movimiento a favor de la acción directa",
    body: `
      <p class="lede">Los movimientos sociales usan las libertades de la Primera Enmienda (expresión, reunión, petición) para exigir igual protección.</p>
      <p>En abril de 1963, Martin Luther King Jr. fue encarcelado por encabezar marchas en Birmingham, Alabama, contra una orden judicial. Clérigos blancos habían publicado una carta en la que calificaban las manifestaciones de “imprudentes e inoportunas”. King respondió con la <b>Carta desde la cárcel de Birmingham</b>, fechada el 16 de abril de 1963 (documento obligatorio):</p>
      <ul>
        <li>“La injusticia en cualquier lugar es una amenaza a la justicia en todas partes”.</li>
        <li>“La acción directa no violenta busca crear una crisis y fomentar una tensión tales que una comunidad que se ha negado constantemente a negociar se vea obligada a enfrentar el problema”.</li>
        <li>“Sabemos por experiencia dolorosa que el opresor nunca da la libertad voluntariamente; los oprimidos deben exigirla”.</li>
        <li>“Uno tiene no solo una responsabilidad legal sino moral de obedecer las leyes justas. A la inversa, uno tiene la responsabilidad moral de desobedecer las leyes injustas”.</li>
      </ul>
      <p>El argumento: las leyes de segregación son injustas, esperar ha fracasado, así que la <b>desobediencia civil</b> pacífica, aceptando abiertamente la sanción, está justificada. En el examen, relaciona la Carta con la promesa de la Decimocuarta Enmienda, con la protección de la protesta en la Primera Enmienda y con las leyes que siguieron (3.11).</p>
      <p>La figura sigue la cadena: la demanda del movimiento (rojo) llega al Congreso, se convierte en ley (azul) y se pone a prueba en la Corte. Otros movimientos siguieron el mismo camino: el movimiento de mujeres (la Organización Nacional de Mujeres, NOW, fundada en 1966), los movimientos provida y proelección, el movimiento por los derechos de las personas con discapacidad y el movimiento por los derechos LGBTQ.</p>`,
    cam: { target: [ST.chain - 2.5, -0.4, 0], az: -14, el: 14, dist: 33 }, lit: 'movement', look: {}, scene: 'chain',
    fig: "Movimiento, ley, tribunal",
  },
  {
    kicker: '3.11', title: "El gobierno responde", sub: "leyes de derechos civiles y los tribunales",
    body: `
      <p class="lede">Las tres ramas respondieron al movimiento por los derechos civiles: el Congreso con leyes, el presidente con su aplicación y los tribunales confirmándolas.</p>
      <ul>
        <li><b>Ley de Derechos Civiles de 1964</b> (firmada el 2 de julio de 1964): prohibió la discriminación en lugares públicos (Título II), en programas que reciben dinero federal y en el empleo por raza, color, religión, sexo u origen nacional (Título VII). El Congreso usó su <b>poder sobre el comercio</b>; la Corte confirmó el Título II en <i>Heart of Atlanta Motel v. United States</i> (1964).</li>
        <li><b>Ley del Derecho al Voto de 1965</b> (6 de agosto de 1965), tras las marchas de Selma: suspendió las pruebas de alfabetización en los estados cubiertos (una prohibición nacional siguió en 1970 y se hizo permanente en 1975) y envió examinadores federales a registrar votantes. La Sección 5 exigía que los estados con historial de discriminación obtuvieran una <b>autorización previa</b> federal antes de cambiar las reglas de votación; la Sección 4(b) fijó la fórmula para determinar qué estados. Confirmada en <i>South Carolina v. Katzenbach</i> (1966).</li>
        <li><b>Vigésima Cuarta Enmienda</b> (1964): prohíbe el impuesto electoral en las elecciones federales.</li>
        <li><b>Título IX</b> de las Enmiendas a la Educación de 1972: “Ninguna persona en los Estados Unidos será excluida, por razón de sexo, de la participación en ningún programa o actividad educativa que reciba asistencia financiera federal, ni se le negarán sus beneficios ni será objeto de discriminación en ellos”.</li>
      </ul>
      <p><b>Ley vigente</b>: en <i>Shelby County v. Holder</i> (2013, 5–4) la Corte anuló la fórmula de cobertura de la Sección 4(b) por estar obsoleta. La Sección 5 sigue vigente, pero no cubre a ningún estado hasta que el Congreso escriba una nueva fórmula, por lo que la autorización previa se ha detenido.</p>
      <p>Los presidentes también actúan: Eisenhower envió tropas para integrar la Little Rock Central High (1957), y órdenes ejecutivas han prohibido la discriminación por parte de contratistas federales.</p>`,
    cam: { target: [ST.chain + 2, -0.4, 0], az: 10, el: 14, dist: 36 }, lit: 'congress', look: {}, scene: 'chain',
    fig: "Las demandas se vuelven ley",
  },
  {
    kicker: '3.12', title: "Derechos de la mayoría y de la minoría", sub: "la Proclamación de Emancipación y lo que siguió",
    body: `
      <p class="lede">La mayoría gobierna, pero la Constitución y los tribunales protegen a las minorías de las mayorías. La prueba más larga de ello ha sido la raza.</p>
      <p>El 1 de enero de 1863, durante la Guerra Civil, el presidente Lincoln emitió la <b>Proclamación de Emancipación</b> (documento obligatorio). Usando sus poderes de guerra como comandante en jefe, declaró que todas las personas mantenidas como esclavas en los estados entonces en rebelión “son, y en adelante serán libres”. Se aplicaba solo a las zonas aún en rebelión, no a los estados esclavistas leales a la Unión ni a Tennessee, en manos de la Unión, y solo podía hacerse cumplir conforme avanzaban los ejércitos de la Unión.</p>
      <p>Para hacer la libertad permanente en todas partes hizo falta la <b>Decimotercera Enmienda</b> (1865): “Ni la esclavitud ni la servidumbre involuntaria, salvo como castigo por un delito del cual la parte haya sido debidamente condenada, existirán dentro de los Estados Unidos”. La Decimocuarta (1868) prometió ciudadanía, debido proceso e igual protección; la Decimoquinta (1870), el voto sin importar la raza.</p>
      <p>La figura recorre la línea del tiempo. A las promesas siguieron <i>Plessy</i> (1896) y casi un siglo de segregación antes de <i>Brown</i> (1954) y de las leyes de 1964 y 1965. Los derechos escritos necesitaron un movimiento, un Congreso y una Corte para hacerse cumplir.</p>
      <p>La tensión entre el gobierno de la mayoría y los derechos de las minorías recorre la unidad: <i>Brown</i> revocó las leyes de segregación que las mayorías habían aprobado; <i>Yoder</i> protegió a una minoría religiosa; <i>Tinker</i>, a unos pocos estudiantes frente a una junta escolar.</p>`,
    cam: { target: [ST.long, -1.2, 0], az: 0, el: 4, dist: 35 }, lit: 'emancipation', look: {}, scene: 'long',
    fig: "De la emancipación a las leyes de derechos civiles",
  },
  {
    kicker: '3.12', title: "Raza y distritos", sub: "Shaw v. Reno",
    body: `
      <p class="lede">Trazar distritos para ayudar a un grupo minoritario a elegir a sus candidatos protege los derechos de las minorías, pero clasificar a los votantes por raza también plantea un problema de igual protección.</p>
      <p>Después del censo de 1990, Carolina del Norte trazó un segundo distrito de mayoría negra, el 12.º: de unas 160 millas de largo y, en algunos tramos, no más ancho que la carretera que seguía. Votantes blancos demandaron. En <b><i>Shaw v. Reno</i></b> (${M.SHAW.year}, ${M.SHAW.vote}, lectura obligatoria) la Corte sostuvo que un distrito de forma tan extraña que solo puede explicarse por la raza es un <b>gerrymandering racial</b>, sujeto a escrutinio estricto bajo la Cláusula de Igual Protección.</p>
      <p>La figura es un estado hipotético de ${M.GRID.w * M.GRID.h} secciones, ${pc(M.SH_ALL)} de ellas habitadas sobre todo por un grupo minoritario (azul). Un distrito compacto es ${pc(M.SH_COMPACT)} azul; uno trazado a lo largo de la franja donde vive el grupo es ${pc(M.SH_SNAKE)}. La forma y la raza juntas son lo que pregunta <i>Shaw</i>.</p>
      <p>La tensión: la Ley de Derechos Electorales prohíbe diluir el voto de las minorías, lo que puede exigir esos distritos, mientras que la Cláusula de Igual Protección limita el uso de la raza para trazarlos. <b>Ley vigente</b>: en <i>Louisiana v. Callais</i> (29 de abril de ${M.SHAW.callais}, 6–3) la Corte sostuvo que el segundo distrito de mayoría negra de Luisiana era un gerrymandering racial inconstitucional, porque la Sección 2 de la VRA no lo exigía, y fijó condiciones más estrictas para cuando la Sección 2 sí exige un distrito así.</p>`,
    cam: { target: [ST.districts, -1.6, 0.6], az: -6, el: 50, dist: 31 }, lit: 'district', look: {}, scene: 'districts',
    fig: "Un distrito trazado por raza",
  },
  {
    kicker: '3.13', title: "Acción afirmativa", sub: "de Bakke a Students for Fair Admissions",
    body: `
      <p class="lede">La <b>acción afirmativa</b> es una política que toma en cuenta la raza, el origen étnico, el sexo u otras características para remediar discriminación o desigualdades pasadas, o para diversificar una escuela o un centro de trabajo. Bajo la igual protección, la Corte la ha restringido y, en las admisiones universitarias, la ha terminado.</p>
      <ul>
        <li><i>Regents of the University of California v. Bakke</i> (${S.bakke}): la facultad de medicina de la Universidad de California en Davis reservó ${S.reserved} de sus ${S.n} lugares para un programa especial de admisión. Una <b>cuota</b> racial rígida viola la igual protección; pero la raza puede ser un factor entre muchos (franja roja en cada asiento).</li>
        <li><i>Grutter v. Bollinger</i> (${S.grutter}, 5–4): avaló la evaluación individual de la Facultad de Derecho de la Universidad de Michigan, que usaba la raza como un "plus" para la diversidad. El mismo día, <i>Gratz v. Bollinger</i> anuló los puntos automáticos por raza de su licenciatura.</li>
        <li><b>Ley vigente</b>: <i>Students for Fair Admissions v. Harvard</i> y <i>v. University of North Carolina</i> (29 de junio de ${S.sffa}; 6–2 y 6–3) sostuvieron que los programas de admisión que toman en cuenta la raza violan la Cláusula de Igual Protección (y el Título VI). Las universidades aún pueden considerar el relato del propio solicitante sobre cómo la raza afectó su vida.</li>
      </ul>
      <p>En la figura, los asientos reservados se hunden en ${S.bakke}, la franja de cada asiento desaparece en ${S.sffa}. El debate enfrenta la igualdad de oportunidades, la reparación de la discriminación pasada y la diversidad con el principio de que el gobierno no debe clasificar a las personas por raza.</p>`,
    cam: { target: [ST.seats, -1.4, 0.4], az: -10, el: 44, dist: 29 }, lit: 'quota', look: {}, scene: 'seats',
    fig: "Una clase de 100",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const relNow = s => R[M.relAt(M.clk(s, 'relig')).k];
const gunNow = s => M.gunYear(M.clk(s, 'guns'));
const balNow = s => M.BAL[M.balAt(M.clk(s, 'balance')).k];
export const PLATES = {
  ...Object.fromEntries(M.AMEND.map(([n, short, text], i) => [`a${i + 1}`, { text, facts: () => [['amendment', n], ['protects', short.toLowerCase()], ['ratified', M.RATIFIED]] }])),
  gov: { text: "El gobierno nacional. Cada empuje azul es una de sus acciones; cada una la detiene la enmienda que vulneraría. Las libertades son límites al gobierno.", facts: s => [["reunido ahora", `Enmienda ${M.AMEND[M.billAt(M.clk(s, 'bill')).k][0]}`]] },
  people: { text: "Los individuos que protege la Carta de Derechos. Mediante la Decimocuarta Enmienda, la mayoría de sus protecciones ahora rigen también frente a los estados.", facts: () => [['amendments', `${M.AMEND.length}`], ['ratified', M.RATIFIED]] },
  estab: { text: "El gobierno no puede patrocinar, financiar ni favorecer una religión. Una acción del gobierno que cruza este muro es anulada.", facts: () => [["casos anulados aquí", R.filter(r => r.x === -1).map(r => r.name.split(' v. ')[0]).join(', ')], ["criterio actual", "historia y tradición (Kennedy, 2022)"]] },
  freeex: { text: "El gobierno no puede prohibir la práctica de la religión. Una ley neutral que se aplica a todos suele permitirse (Smith); una ley dirigida contra una fe, o que la carga sin una razón suficientemente fuerte, no.", facts: () => [["casos anulados aquí", R.filter(r => r.x === 1).map(r => r.name.split(' v. ')[0]).join(', ')]] },
  relcases: { text: "Cada caso en el lugar donde la Corte lo puso: contra un muro si fue anulado, en el carril si la acción fue permitida.", facts: s => { const r = relNow(s); return [['case', `${r.name}, ${r.year}`], ['action', r.act], ['ruling', r.out]]; } },
  gate: { text: "La puerta de la escuela: los estudiantes no \"pierden sus derechos constitucionales\" al cruzarla, pero dentro, una escuela puede limitar el discurso que perturbaría sustancialmente la escuela.", facts: () => [['case', `Tinker v. Des Moines, ${M.TINKER.year}`], ['vote', M.TINKER.vote]] },
  students: { text: "Estudiantes, algunos con brazaletes negros en protesta por la guerra de Vietnam. Los brazaletes son expresión simbólica, silenciosa y pasiva: protegida.", facts: () => [['armbands', `${M.TINKER.bands.length} of ${M.TINKER.n}`], ['test', "perturbación sustancial"]] },
  allspeech: { text: "Todo el discurso, protegido por defecto. Fuera de la zona roja, el gobierno no puede castigar el discurso por su mensaje, por ofensivo que sea.", facts: () => [["también sin protección", "amenazas verdaderas, obscenidad, difamación, palabras de provocación"]] },
  zone: { text: "Discurso que el gobierno puede castigar por el peligro que representa. Bajo la prueba de peligro claro e inminente de Schenck la zona era amplia; bajo Brandenburg solo abarca el discurso dirigido a producir una acción ilegal inminente y con probabilidad de lograrlo.", facts: s => { const v = M.testYear(M.clk(s, 'tests')); return [['year', `${y(v)}`], ['test', M.testName(v)]]; } },
  pegs: { text: "Cuatro tipos de discurso, ubicados según qué tan cerca están de una acción ilegal ahora. Al reducirse la zona, tres quedan protegidos; solo instar a una multitud a atacar sigue adentro.", facts: s => { const r = M.testR(M.testYear(M.clk(s, 'tests'))); return M.PEGS.map(p => [p.t, p.r < r ? 'punishable' : 'protected']); } },
  track: { text: "Publicación: de la prensa a los lectores.", facts: s => [['date', M.PRESS.dates[M.pressPhase(M.clk(s, 'press'))]]] },
  restraint: { text: "Una restricción previa: una orden que prohíbe publicar de antemano. Tiene una fuerte presunción en contra de su validez constitucional, y el gobierno debe cumplir una carga pesada para justificarla.", facts: () => [['ordered', M.PRESS.dates[1]], ['lifted', M.PRESS.dates[2]]] },
  scotus: { text: "New York Times Co. v. United States: la breve opinión per curiam de la Corte sostuvo que el gobierno no había cumplido su carga; se reanudó la publicación.", facts: () => [['decided', M.PRESS.dates[2]], ['vote', M.PRESS.vote]] },
  gungrid: { text: "A quién obliga el derecho (filas) y dónde (columnas).", facts: () => [['rows', "federal; estatal y local"], ['columns', "en casa; en público"]] },
  gunright: { text: "Donde la Corte ha sostenido que se aplica la Segunda Enmienda, cada bloque sube en el año de su caso.", facts: s => { const v = gunNow(s), k = M.gunCase(v); return [['year', `${y(v)}`], ['latest', k ? `${k.name}, ${k.year}` : "ninguna aún"]]; } },
  gunlimits: { text: "Rahimi (2024) avaló una ley federal que desarma a personas bajo órdenes de restricción por violencia doméstica: las regulaciones con análogos históricos se mantienen.", facts: () => [['case', "United States v. Rahimi, 2024"], ['vote', '8–1']] },
  guntime: { text: "Los cuatro casos que definen la Segunda Enmienda moderna.", facts: () => M.GUNCASES.map(k => [`${k.name}, ${k.year}`, k.vote]) },
  fulcrum: { text: "La Corte sopesa una libertad frente al orden y la seguridad públicos. Hacia dónde se inclina depende del derecho, los hechos y la época.", facts: s => { const k = balNow(s); return [['case', `${k.name}, ${k.year}`], ['prevailed', k.w]]; } },
  libpan: { text: "La libertad del individuo.", facts: () => [["casos ganados aquí", M.BAL.filter(k => k.side === 1).map(k => k.name.split(' v. ')[0]).join(', ')]] },
  ordpan: { text: "El orden y la seguridad públicos.", facts: () => [["casos ganados aquí", M.BAL.filter(k => k.side === -1).map(k => k.name.split(' v. ')[0]).join(', ')]] },
  balcase: { text: "El caso que está ahora en la balanza, soltado del lado que ganó.", facts: s => { const k = balNow(s); return [['case', `${k.name}, ${k.year}`], ["en juego", k.t], ['prevailed', k.w]]; } },
  fourteenth: { text: "La Decimocuarta Enmienda, ratificada en 1868: \"ningún Estado privará a persona alguna de la vida, la libertad o la propiedad sin el debido proceso legal\". La cláusula mediante la cual la Carta de Derechos se aplica a los estados.", facts: () => [['ratified', `${M.FOURTEENTH}`]] },
  incorporated: { text: "Cada derecho desde el año en que su caso lo declaró obligatorio para los estados. Selectiva: un derecho a la vez, según surgen los casos.", facts: s => { const v = M.incYear(M.clk(s, 'incorp')), l = M.incLast(v); return [['year', `${y(v)}`], ["incorporada (se muestra)", `${M.incCount(v)} of ${M.INC.length}`], ['latest', l ? `${l.right}: ${l.kase}, ${l.year}` : '—']]; } },
  notinc: { text: "Derechos nunca incorporados: obligan solo al gobierno nacional.", facts: () => M.NOT_INC.map(r => [`${r.am}: ${r.right}`, r.why]) },
  path: { text: "Un caso penal, desde el registro hasta la sentencia. En cada etapa una enmienda garantiza el debido proceso.", facts: () => M.STAGES.map(st => [st.at, `Enmienda ${st.am}`]) },
  ...Object.fromEntries(M.STAGES.map((st, k) => [`st${k}`, { text: `${st.at[0].toUpperCase() + st.at.slice(1)}: ${st.what}.`, facts: () => [['amendment', st.am], ['case', st.kase]] }])),
  accused: { text: "El acusado, con la evidencia obtenida ilegalmente (soltada: la regla de exclusión), las advertencias Miranda (tarjeta azul) y, en el juicio, un abogado proporcionado por el Estado.", facts: s => { const st = M.STAGES[M.accStage(M.accAt(M.clk(s, 'accused')).s)]; return [['stage', st.at], ['amendment', st.am], ['case', st.kase]]; } },
  ribbon: { text: "Un derecho constitucional al aborto, de Roe (1973) a Dobbs (2022): más alto bajo el marco de trimestres de Roe, más bajo bajo el estándar de carga indebida de Casey, que permitía más regulación.", facts: () => [['recognised', "Roe v. Wade, 1973, 7–2"], ['overruled', "Dobbs, 24 de junio de 2022"]] },
  griswold: { text: "Griswold v. Connecticut (1965): un derecho a la privacidad, que protege el uso de anticonceptivos por parejas casadas. Dobbs no lo revocó.", facts: () => [['year', '1965']] },
  privcases: { text: "Los cuatro casos, en orden.", facts: () => M.PRIV.map(p => [`${p.name}, ${p.year}`, p.t]) },
  states: { text: "Desde Dobbs, cada estado decide mediante sus propias leyes y constitución.", facts: () => [['states', '50']] },
  wall: { text: "\"Separados pero iguales\": segregación por ley, avalada en Plessy v. Ferguson (1896) y anulada para las escuelas públicas por Brown (1954).", facts: s => { const b = M.brownAt(M.clk(s, 'brown')); return [['now', b.wall < 0.5 ? `Plessy, ${B.plessy}` : `Brown, ${B.year}`], ["Voto de Brown", B.vote]]; } },
  rooms: { text: "Dos escuelas para dos grupos de alumnos; después de Brown, una. La desegregación llegó despacio: \"con toda la deliberada rapidez\" (Brown II, 1955).", facts: () => [['pupils', '24'], ["Brown II", `${B.ii}`]] },
  movement: { text: "Un movimiento social: marchas, boicots, sentadas y cartas, que usa la Primera Enmienda para exigir igual protección.", facts: s => [['now', M.CHAIN[M.chainAt(M.clk(s, 'chain')).k].move]] },
  congress: { text: "El Congreso convierte la demanda en ley: la Ley de Derechos Civiles (1964), la Ley de Derechos Electorales (1965), el Título IX (1972).", facts: s => [['law', M.CHAIN[M.chainAt(M.clk(s, 'chain')).k].law]] },
  court: { text: "La Corte Suprema decide si la ley es constitucional y hasta dónde llega.", facts: s => [['ruling', M.CHAIN[M.chainAt(M.clk(s, 'chain')).k].court]] },
  demand: { text: "La demanda (roja) viaja al Congreso y sale como ley (azul), para ser puesta a prueba en los tribunales.", facts: s => { const e = M.CHAIN[M.chainAt(M.clk(s, 'chain')).k]; return [['movement', e.move], ['law', e.law]]; } },
  events: { text: "Hitos desde la Carta de Derechos hasta las leyes de derechos civiles. Plessy, en gris, un paso atrás.", facts: () => M.LONG.map(e => [`${e.year}`, e.t]) },
  emancipation: { text: "La Proclamación de Emancipación (1 de enero de 1863) liberó a los esclavizados en los estados rebeldes; la Decimotercera Enmienda (ratificada el 6 de diciembre de 1865) abolió la esclavitud en todo Estados Unidos.", facts: () => [['proclamation', "1 de enero de 1863"], ["Decimotercera Enmienda", "6 de diciembre de 1865"]] },
  voters: { text: `Un estado hipotético de ${M.GRID.w * M.GRID.h} secciones; las secciones azules están habitadas sobre todo por un grupo minoritario, que vive a lo largo de una franja sinuosa.`, facts: () => [["distritos electorales azules", `${M.MINOR.size} of ${M.GRID.w * M.GRID.h}`], ['share', pc(M.SH_ALL)]] },
  district: { text: "Un distrito de 24 secciones: primero compacto, luego trazado a lo largo de la franja. Una forma explicable solo por la raza es un gerrymandering racial según Shaw v. Reno.", facts: () => [['compact', `${pc(M.SH_COMPACT)} blue`], ["trazado por raza", `${pc(M.SH_SNAKE)} blue`]] },
  seats: { text: "Los 100 lugares de la generación de ingreso de una facultad de medicina.", facts: s => [['year', `${M.seatsAt(M.clk(s, 'seats')).year}`]] },
  quota: { text: `UC Davis reservó ${S.reserved} de ${S.n} lugares para un programa especial de admisión. Bakke (1978) anuló la cuota.`, facts: () => [['reserved', `${S.reserved} of ${S.n}`], ["invalidada", `${S.bakke}`]] },
  plus: { text: "La raza como un factor entre muchos en la evaluación de cada solicitante, permitida por Bakke y Grutter, terminó en las admisiones universitarias con SFFA v. Harvard (2023).", facts: () => [['allowed', `${S.bakke}–${S.sffa}`], ['ended', `29 de junio de ${S.sffa}`]] },
};
