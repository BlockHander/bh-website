// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = M.f, k = M.k, r0 = M.r0;
const D = M.DETER, K = M.MKT, Fi = M.FISH, Fm = M.FIRMS, C = M.CBA, W = M.WTP, Da = M.DAM, Fu = M.FUT, R = M.RAMSEY;
const [cites, montreal, paris] = M.TREATIES;
const pct = x => `${f(100 * x, 1)}%`;

export const PAGES = [
  {
    kicker: "Capítulo 11", title: "Ley, economía y ética", sub: "tres enfoques sobre los problemas ambientales",
    body: `
      <p class="lede">La ciencia puede decir qué le está pasando al medio ambiente. Decidir qué hacer al respecto requiere tres lentes más: el <b>derecho</b>, que fija reglas y las hace cumplir; la <b>economía</b>, que explica por qué los mercados usan en exceso la naturaleza y cómo los precios pueden corregirlo; y la <b>ética</b>, que pregunta qué le debemos a la naturaleza, a los demás y a las personas que aún no han nacido.</p>
      <p>La figura muestra una herramienta de cada una: un único precio del carbono, fijado por un impuesto o por un mercado de permisos, que hace que dos empresas con costos distintos reduzcan entre ambas ${Fm.cut} mil toneladas de dióxido de carbono al menor costo total.</p>
      <p>HL.a cubre el derecho ambiental, de los tratados a las normas locales y las ONG que las vigilan; HL.b la economía ambiental: externalidades, los bienes comunes, el precio del carbono, la valoración de la naturaleza y el descuento; HL.c la ética ambiental: tipos de valor, marcos éticos, justicia y generaciones futuras.</p>
      <p>Este capítulo está escrito para los enfoques de nivel superior de IB Environmental Systems and Societies.</p>`,
    cam: { target: [ST.tax + 0.2, 2.8, 0], az: 10, el: 8, dist: 36 }, lit: 'price', look: {}, scene: 'tax',
    fig: "Un precio del carbono, dos empresas",
  },
  {
    kicker: "HL.a · IB ESS HL", title: "Acuerdos internacionales", sub: "tratados entre Estados",
    body: `
      <p class="lede">La contaminación y la fauna cruzan las fronteras, así que muchos problemas ambientales requieren <b>derecho internacional</b>: tratados (convenciones, protocolos, acuerdos) que los Estados firman y luego <b>ratifican</b>, comprometiéndose a cumplirlos. No existe un gobierno mundial que haga cumplir un tratado; funciona mediante informes, presión de los pares, medidas comerciales y los propios tribunales de cada Estado.</p>
      <ul>
        <li><b>${cites.name}</b> (${cites.year}) controla ${cites.what}. El Apéndice I prohíbe el comercio comercial de los más amenazados (tigres, la mayoría de los rinocerontes); el Apéndice II exige permisos. Más de 180 partes y más de 40,000 especies enumeradas.</li>
        <li><b>${montreal.name}</b> (${montreal.year}) ${montreal.what}. Fue el primer tratado ratificado por todos los Estados miembros de la ONU, el uso de sustancias que destruyen el ozono cayó cerca de 99% (curva azul, dibujada de forma esquemática), y se espera que la capa de ozono se recupere entre aproximadamente 2040 y 2066 (la Antártida, la última). Su Enmienda de Kigali de 2016 reduce progresivamente los HFC, que son potentes gases de efecto invernadero.</li>
        <li><b>${paris.name}</b> (${paris.year}) ${paris.what}: <b>contribuciones determinadas a nivel nacional</b> (NDC), actualizadas cada cinco años y revisadas en un balance mundial. No fija reducciones de emisiones vinculantes, y los compromisos actuales no alcanzan la meta de 1.5 °C.</li>
      </ul>
      <p><b>Por qué Montreal funcionó mejor que los tratados sobre el clima:</b> existían sustitutos de los CFC, pocas empresas los fabricaban, el daño (cáncer de piel, el agujero de ozono) era claro, e incluía restricciones comerciales y un fondo para ayudar a los países en desarrollo. Reducir el dióxido de carbono toca todas las partes de todas las economías.</p>`,
    cam: { target: [ST.treaties, 3.6, 0], az: 0, el: 6, dist: 32 }, lit: 'montreal', look: {}, scene: 'treaties',
    fig: "Tres tratados y la caída de las sustancias químicas que destruyen el ozono",
  },
  {
    kicker: "HL.a · IB ESS HL", title: "Ley nacional y local", sub: "ONG y cumplimiento de la ley",
    body: `
      <p class="lede">Los tratados surten efecto mediante el <b>derecho nacional</b>: leyes del parlamento o del congreso, y reglamentos de organismos como la Agencia de Protección Ambiental de EE. UU. (US Environmental Protection Agency). El <b>derecho local</b> los aplica sobre el terreno: zonificación, códigos de construcción, permisos para las descargas de una fábrica.</p>
      <p>Herramientas jurídicas comunes: límites de emisión y permisos, evaluaciones de impacto ambiental antes de nuevos proyectos, áreas protegidas, prohibiciones (del DDT, del plomo en la gasolina) y responsabilidad legal, que obliga a los contaminadores a pagar los daños. Algunos países han dado derechos legales a la propia naturaleza: Ecuador en su constitución de 2008, y el río Whanganui de Nueva Zelanda, persona jurídica desde 2017.</p>
      <p>Las <b>ONG</b> (organizaciones no gubernamentales como WWF, Greenpeace y grupos locales de defensa de ríos) vigilan, publican evidencia, hacen cabildeo, realizan campañas y llevan a gobiernos y empresas ante los tribunales. No son elegidas y no pueden hacer leyes, pero a menudo sacan a la luz los problemas.</p>
      <p>La <b>aplicación</b> decide si la ley funciona. Una empresa que considera si infringe una regla compara su ganancia con la <b>multa esperada</b>, la probabilidad de que la descubran multiplicada por la multa.</p>
      <p><b>La figura</b> (hipotética). Verter ahorra a una fábrica $${k(D.gain)}; las inspecciones detectan ${D.p * 100}% de las infracciones. Para disuadir, la multa esperada debe superar la ganancia:</p>
      <div class="eq">${tex(String.raw`${D.p} \times F > ${D.gain} \;\Rightarrow\; F > \$${D.fmin}`)}</div>
      <p>Se necesita una multa de $${k(D.fmin)}, cuatro veces la ganancia; duplicar las inspecciones la reduciría a la mitad. Las sanciones débiles, los pocos inspectores y la corrupción hacen que contaminar salga a cuenta.</p>`,
    cam: { target: [ST.enforce - 0.2, 2.2, 0], az: 8, el: 14, dist: 42 }, lit: 'deter', look: {}, scene: 'enforce',
    fig: "Una ley, una ONG y un inspector",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "Externalidades y fallas del mercado", sub: "costos que recaen sobre otros",
    body: `
      <p class="lede">Una <b>externalidad</b> es un costo (o beneficio) de una actividad que recae en personas ajenas al trato. El humo de una fábrica daña a los vecinos que no hicieron ni compraron su producto. Como la empresa no paga ese costo, produce demasiado: una <b>falla de mercado</b>.</p>
      <p><b>La figura</b> (hipotética, Q en miles de unidades). La demanda es P = ${K.a} − Q; el costo privado de la empresa es P = ${K.c} + Q; cada unidad causa además $${K.e} de daño por contaminación, así que el costo social es P = ${K.c + K.e} + Q.</p>
      <ul>
        <li>El mercado iguala la demanda con el costo privado: Q = ${K.q}, con P = $${K.p}.</li>
        <li>A la sociedad le conviene más donde la demanda se cruza con el costo social: Q = ${K.qs}, con P = $${K.ps}.</li>
        <li>Cada una de las ${K.q - K.qs} mil unidades adicionales le cuesta a la sociedad más de lo que valen; el triángulo sombreado es la <b>pérdida de bienestar</b>: ½ × ${K.q - K.qs} × ${K.e} = $${K.dwl} mil.</li>
      </ul>
      <p>Un <b>impuesto pigouviano</b> igual al daño, $${K.e} por unidad, eleva la línea de costos de la empresa hasta la del costo social y el propio mercado se mueve a Q = ${K.qs}: <b>quien contamina paga</b>. La regulación (un límite a la producción o a las emisiones) y los subsidios a métodos más limpios son las alternativas.</p>
      <p>Otras fallas de mercado: los bienes públicos (el aire limpio, del que nadie puede ser excluido), los mercados que faltan (nadie vende un clima estable) y las fallas de información (compradores que no pueden ver el costo ambiental de un producto).</p>`,
    cam: { target: [ST.extern, 2.8, 0], az: 0, el: 4, dist: 30 }, lit: 'dwl', look: {}, scene: 'extern',
    fig: "Un mercado contaminante",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "La tragedia de los comunes", sub: "el acceso abierto y sus remedios",
    body: `
      <p class="lede">Un <b>recurso de uso común</b> como una pesquería oceánica es compartido: nadie puede quedar fuera con facilidad, y lo que toma un usuario, los demás no pueden tomarlo. Con <b>acceso abierto</b>, cada usuario obtiene todo el beneficio de pescar más pero soporta solo una parte del costo de un stock menor, así que el recurso se usa en exceso (Garrett Hardin, 1968).</p>
      <p><b>La figura</b> (una pesquería hipotética, miles de $ al año). Con <i>E</i> barcos la flota gana ${Fi.a}<i>E</i> − ${Fi.b}<i>E</i><sup>2</sup>: al principio más barcos capturan más, luego reducen el stock. Cada barco cuesta $${Fi.c} mil al año.</p>
      <ul>
        <li>La captura es la mayor, el <b>rendimiento máximo sostenible</b>, con ${Fi.msy} barcos.</li>
        <li>La ganancia de la pesquería en conjunto es la mayor con ${Fi.best} barcos, donde el ingreso adicional de un barco más iguala su costo: una renta de $${Fi.rent} mil al año.</li>
        <li>Con acceso abierto, siguen entrando barcos mientras quede alguna ganancia, hasta que el ingreso iguala el costo con ${Fi.open} barcos: la ganancia desaparece y el stock se pesca por debajo de su nivel más productivo.</li>
      </ul>
      <p><b>Remedios:</b> límites del gobierno (licencias, cuotas, vedas), <b>cuotas individuales transferibles</b> que dan a cada pescador una parte de una captura fija, propiedad privada o comunitaria y, como mostró Elinor Ostrom, comunidades que fijan y vigilan sus propias reglas, con límites claros, monitoreo y sanciones graduales.</p>`,
    cam: { target: [ST.commons, 3.0, 0], az: 0, el: 10, dist: 30 }, lit: 'fleet', look: {}, scene: 'commons',
    fig: "Una pesquería de acceso abierto",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "Impuesto al carbono y comercio de emisiones", sub: "dos maneras de ponerle precio al carbono",
    body: `
      <p class="lede">El dióxido de carbono es la mayor externalidad de todas. Poner un <b>precio al carbono</b> hace que quienes emiten paguen parte de su costo, y deja que cada uno decida cuánto reducir.</p>
      <p>Un <b>impuesto al carbono</b> fija el precio; la cantidad reducida se deduce. El <b>sistema de límites y comercio de emisiones</b> (cap-and-trade) fija la cantidad (un tope a las emisiones totales, dividido en permisos que las empresas pueden comprar y vender); el precio resulta del comercio. El Sistema de Comercio de Emisiones de la UE, desde 2005, es el mayor sistema de este tipo.</p>
      <p><b>La figura</b> (hipotética). El costo de reducir una tonelada más para la empresa A sube $${Fm.sa} por cada mil toneladas que reduce; para la B, $${Fm.sb}. Juntas deben reducir ${Fm.cut} mil toneladas. Ante un precio <i>p</i>, cada una reduce hasta que su siguiente tonelada costaría más que <i>p</i>:</p>
      <div class="eq">${tex(String.raw`\frac{p}{${Fm.sa}} + \frac{p}{${Fm.sb}} = ${Fm.cut} \;\Rightarrow\; p = \$${Fm.tax}\ \text{a tonne}`)}</div>
      <p>La empresa A reduce ${Fm.qa} y la B ${Fm.qb} mil toneladas, con un costo total de ½ × ${Fm.sa} × ${Fm.qa}² + ½ × ${Fm.sb} × ${Fm.qb}² = $${k(Fm.cost)} mil. Ordenar a cada una que reduzca ${Fm.cut / 2} costaría $${k(Fm.even)} mil: el precio ahorra dinero al dejar que la empresa de menor costo reduzca más. Un impuesto de $${Fm.tax}, o un tope cuyos permisos se comercian a $${Fm.tax}, da el mismo resultado.</p>
      <p><b>Impuesto:</b> un precio cierto, sencillo, que genera ingresos; pero la cantidad reducida es incierta. <b>Límites y comercio:</b> una cantidad cierta; pero el precio puede oscilar, y los permisos gratuitos generosos o las compensaciones lo debilitan. Cualquiera de los dos puede ser injusto para los hogares más pobres a menos que se devuelvan los ingresos, y ambos corren el riesgo de la <b>fuga de carbono</b> hacia países sin precio.</p>`,
    cam: { target: [ST.tax + 0.2, 2.8, 0], az: 0, el: 6, dist: 34 }, lit: 'firmA', look: {}, scene: 'tax',
    fig: "Un precio del carbono, dos empresas",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "Valorar los servicios de los ecosistemas", sub: "valor económico total",
    body: `
      <p class="lede">Los servicios de la naturaleza son gratuitos, así que los mercados los tratan como si no valieran nada y las decisiones los pasan por alto. <b>Valorarlos</b>, en dinero, permite compararlos con las ganancias del desarrollo.</p>
      <p>El <b>valor económico total</b> suma:</p>
      <ul>
        ${M.TEV.map(t => `<li><b>${t.name}</b> (${t.eg}): $${t.v} millones al año aquí, por ${t.how}.</li>`).join('')}
      </ul>
      <p>Los tres primeros son <b>valores de uso</b>; los valores de existencia y de legado son <b>valores de no uso</b> (rojo), que tienen personas que quizá nunca lo visiten.</p>
      <p><b>Métodos.</b> Los precios de mercado para los bienes vendidos; el <b>costo de reposición</b> (lo que costaría una planta de tratamiento para limpiar el agua que limpia el pantano); el <b>costo de viaje</b> (lo que gastan los visitantes para llegar); la <b>valoración contingente</b>, una encuesta de <b>disposición a pagar</b>. La encuesta de la figura encontró una media de $${W.mean} por hogar al año entre ${W.households} millones de hogares: $${W.total} millones, los valores de no uso. En total, $${M.TEV.total} millones al año (hipotético).</p>
      <p><b>Límites.</b> Las encuestas dependen de cómo se hacen las preguntas y de los ingresos de las personas; algunos valores (la existencia de una especie, los lugares sagrados) quizá no encajen en el dinero en absoluto; y un precio puede sugerir que la naturaleza puede ser destruida por cualquiera que esté dispuesto a pagar.</p>`,
    cam: { target: [ST.value + 0.6, 2.4, 0], az: 10, el: 10, dist: 32 }, lit: 'existence', look: {}, scene: 'value',
    fig: "El valor económico total de un humedal",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "Análisis costo–beneficio", sub: "y el descuento del futuro",
    body: `
      <p class="lede">El <b>análisis costo–beneficio</b> (ACB) enumera en dinero todos los costos y beneficios de un proyecto y sigue adelante si los beneficios superan los costos. Como los beneficios suelen llegar más tarde, se <b>descuentan</b>: un dólar dentro de <i>t</i> años vale hoy 1/(1 + <i>r</i>)<sup><i>t</i></sup>, con la tasa de descuento <i>r</i>.</p>
      <p><b>La figura</b> (hipotética). Restaurar un humedal cuesta $${C.cost} millones ahora y da $${C.b * 1000} mil de protección contra inundaciones al año durante ${C.n} años. Cada barra azul es el beneficio de un año en dinero de hoy; su suma es el valor presente de los beneficios.</p>
      <div class="eq">${tex(String.raw`\text{NPV} = \sum_{t=1}^{${C.n}} \frac{${C.b}}{(1+r)^t} - ${C.cost}`)}</div>
      <p>Con ${pct(C.lo)} el VPN es $${f(C.at3, 2)} millones: restáuralo. Con ${pct(C.hi)} es −$${f(-C.at7, 2)} millones: recházalo. La respuesta cambia en ${pct(C.irr)}. La elección de la tasa de descuento puede decidir el proyecto.</p>
      <p>A plazos largos el efecto es enorme: $1 dentro de 50 años vale hoy ${f(C.far, 2)} con ${pct(C.lo)}. Las tasas altas hacen que los daños lejanos, como el daño climático o un acuífero agotado, parezcan casi gratuitos.</p>
      <p><b>Límites del ACB:</b> necesita valores en dinero para todo (la página anterior), suma ganancias y pérdidas sin preguntar quién gana y quién pierde, y puede esconder pérdidas irreversibles, como una extinción, dentro de un total positivo.</p>`,
    cam: { target: [ST.cba, 2.2, 0], az: 0, el: 6, dist: 30 }, lit: 'benefits', look: {}, scene: 'cba',
    fig: "Beneficios descontados año tras año",
  },
  {
    kicker: "HL.c · IB ESS HL", title: "Valor intrínseco e instrumental", sub: "¿cuánto vale la naturaleza, y para quién?",
    body: `
      <p class="lede">Algo tiene <b>valor instrumental</b> si es valioso como medio para un fin: un bosque por su madera, el agua limpia, el almacenamiento de carbono o el turismo. Algo tiene <b>valor intrínseco</b> si es valioso en sí mismo, sirva o no a alguien.</p>
      <p>Las visiones antropocéntricas dan a la naturaleza sobre todo valor instrumental; la valoración económica de las páginas anteriores lo mide. Las visiones ecocéntricas sostienen que las especies y los ecosistemas tienen valor intrínseco: la <b>ética de la tierra</b> de Aldo Leopold (1949) llamó correcto algo “cuando tiende a preservar la integridad, la estabilidad y la belleza de la comunidad biótica”.</p>
      <p>La diferencia importa en la práctica. Si un humedal solo se valora de forma instrumental, puede ser drenado cuando un centro comercial valga más. Si tiene valor intrínseco, algunas pérdidas son incorrectas sea cual sea la ganancia. Las leyes sobre los <b>derechos de la naturaleza</b> de las páginas anteriores, y muchas cosmovisiones indígenas que ven a las personas como parte de la naturaleza y no como sus dueñas, se apoyan en el valor intrínseco.</p>
      <p>En la figura la balanza oscila: qué lado pesa más no es un hecho que se pueda medir, sino que depende del sistema de valores de quien pesa.</p>`,
    cam: { target: [ST.intrinsic, 2.6, 0], az: 0, el: 8, dist: 24 }, lit: 'intrinsic', look: {}, scene: 'intrinsic',
    fig: "Valor instrumental e intrínseco",
  },
  {
    kicker: "HL.c · IB ESS HL", title: "Marcos éticos", sub: "ética utilitarista, basada en derechos y de las virtudes",
    body: `
      <p class="lede">La ética ofrece distintas maneras de juzgar una misma decisión. La figura examina una presa propuesta con tres de ellas.</p>
      <ul>
        <li><b>Utilitarista</b> (consecuencias): elegir lo que da el mayor bien total. La presa da a ${k(Da.gainers)} personas una ganancia de ${Da.gain} unidades cada una y cuesta a ${k(Da.losers)} aldeanos ${Da.loss} cada uno: un neto de ${k(Da.gainers * Da.gain)} − ${k(Da.losers * Da.loss)} = +${k(Da.net)}. Constrúyase.</li>
        <li><b>Basada en derechos</b> (deberes): algunos actos son incorrectos sea cual sea el total. Inundar los hogares de las personas sin su consentimiento viola sus derechos; la ganancia de otros no lo justifica. No como está planeada.</li>
        <li><b>Ética de las virtudes</b> (carácter): preguntar qué haría una persona justa, compasiva y prudente. Quizá construirla solo con el acuerdo de los aldeanos, una compensación justa y un embalse más pequeño. Depende.</li>
      </ul>
      <p>Cada una tiene debilidades. El utilitarismo puede sacrificar a una minoría por la mayoría y necesita medir todo en una sola escala; los derechos pueden entrar en conflicto (el derecho al agua y a la energía frente al derecho a un hogar); la ética de las virtudes da respuestas menos precisas. La mayoría de las decisiones reales recurren a las tres.</p>
      <p>Los marcos pueden ampliarse para incluir a los animales, las especies y los ecosistemas como seres cuyo bienestar, derechos o florecimiento cuentan.</p>`,
    cam: { target: [ST.frames, 2.4, 0.6], az: 8, el: 12, dist: 30 }, lit: 'rights', look: {}, scene: 'frames',
    fig: "Una presa, tres enfoques",
  },
  {
    kicker: "HL.c · IB ESS HL", title: "Justicia ambiental", sub: "quién carga con el peso",
    body: `
      <p class="lede">La <b>justicia ambiental</b> es el reparto justo de los beneficios y las cargas ambientales, y la participación justa en las decisiones que los causan, sin importar la raza, los ingresos ni la nacionalidad.</p>
      <p>Las cargas rara vez se reparten con justicia. Los sitios de residuos, los incineradores y las plantas contaminantes se construyen con más frecuencia cerca de comunidades pobres y minoritarias, como dejaron claro las protestas del condado de Warren, Carolina del Norte (1982); el “Callejón del Cáncer” de plantas petroquímicas de Luisiana es otro ejemplo. A escala mundial, los residuos electrónicos y los residuos plásticos se envían a países más pobres.</p>
      <p><b>La figura</b> (esquemática, según Oxfam, 2015). El décimo más rico de la población mundial causa cerca de ${M.RICH_TENTH}% de las emisiones del consumo; la mitad más pobre, cerca de ${M.POOR_HALF}%. Sin embargo, los más pobres son los más expuestos al daño: pérdida de cosechas, inundaciones, calor y aumento del nivel del mar, con el menor dinero para adaptarse.</p>
      <p>De ahí se sigue la <b>justicia climática</b>: el principio de <b>responsabilidades comunes pero diferenciadas</b> en los tratados sobre el clima; el acuerdo de 2022 de crear un fondo para pérdidas y daños en los países vulnerables; y el llamado a una transición justa para los trabajadores de las industrias de combustibles fósiles.</p>`,
    cam: { target: [ST.justice, 2.2, 0], az: 0, el: 8, dist: 26 }, lit: 'richtenth', look: {}, scene: 'justice',
    fig: "Quién emite",
  },
  {
    kicker: "HL.c · IB ESS HL", title: "Equidad intergeneracional", sub: "lo que le debemos al futuro",
    body: `
      <p class="lede">La <b>equidad intergeneracional</b> es la justicia entre generaciones: las personas de ahora no deben dejar un planeta más pobre a quienes vienen después. Es el centro de la definición de desarrollo sostenible de Brundtland.</p>
      <p>Las personas del futuro no pueden votar, comprar ni protestar. Sus intereses entran en las decisiones de hoy solo mediante las leyes, las instituciones y la tasa de descuento. Algunos países les han dado voz: el Comisionado de las Generaciones Futuras de Gales (2015), y tribunales que han dictaminado que las políticas climáticas débiles de los gobiernos violan los derechos de los jóvenes.</p>
      <p><b>La figura.</b> Un daño de $${k(Fu.damage)} mil millones dentro de un siglo vale hoy:</p>
      <div class="eq">${tex(String.raw`\frac{${Fu.damage}}{1.014^{100}} = ${r0(Fu.atStern)} \qquad \frac{${Fu.damage}}{1.045^{100}} = ${f(Fu.atNord, 1)}\ \ (\$\text{billion})`)}</div>
      <p>Con ${pct(Fu.stern)}, la tasa que usó el Informe Stern (2006), cuenta como $${r0(Fu.atStern)} mil millones; con ${pct(Fu.nordhaus)}, cercana a la tasa basada en el mercado de William Nordhaus, solo $${f(Fu.atNord, 1)} mil millones: veinte veces menos. La elección de un solo número decide cuánto esfuerzo deben hacer las personas de hoy.</p>
      <p>La tasa se divide en dos partes (la <b>regla de Ramsey</b>): <i>r</i> = δ + η<i>g</i>. Las personas del futuro probablemente serán más ricas (crecimiento <i>g</i>), lo cual es una razón válida para descontar. Pero δ, la <b>preferencia temporal pura</b>, valora menos a las personas solo porque viven más tarde. Stern fijó δ en ${pct(R.delta)}, argumentando que la fecha de nacimiento de una persona no hace que su vida valga menos; con η = ${R.eta} y un crecimiento de ${pct(R.g)}, <i>r</i> = ${pct(R.r)}.</p>`,
    cam: { target: [ST.future, 2.4, 0], az: 0, el: 8, dist: 30 }, lit: 'pvnow', look: {}, scene: 'future',
    fig: "El daño de un siglo, descontado al presente",
  },
];

export const PLATES = {
  // HL.a
  ods: { text: "Uso mundial de sustancias químicas que destruyen el ozono, como índice (1987 = 100), dibujado de forma esquemática.", facts: s => { const y = M.yearAt(M.U(s, 'treaties')); return [['year', r0(y)], ['index', r0(M.odsIndex(y))]]; } },
  ...Object.fromEntries(M.TREATIES.map(t => [t.key, { text: `${t.name} (${t.year}): ${t.what}.`, facts: () => [['signed', `${t.year}`]] }])),
  tiers: { text: "Ley internacional, nacional y local.", facts: () => [] },
  factory: { text: "Una fábrica que decide si obedece las reglas.", facts: () => [["ganancia por verter", `$${k(D.gain)}`]] },
  ngo: { text: "Una ONG: vigila, publica, hace cabildeo y demanda, pero no puede hacer leyes.", facts: () => [] },
  inspector: { text: "Aplicación de la ley: inspecciones, muestreos y multas.", facts: () => [["probabilidad de ser sorprendido", `${D.p * 100}%`]] },
  deter: { text: "Disuasión: la multa esperada frente a la ganancia.", facts: s => { const F = M.fineAt(M.U(s, 'enforce')); return [['fine', `$${k(F)}`], ["multa esperada", `$${k(D.p * F)}`], ["disuade si la multa supera", `$${k(D.fmin)}`]]; } },
  // HL.b
  demand: { text: "Demanda: lo que los compradores pagarán por cada unidad adicional.", facts: () => [['market', `Q = ${K.q}, P = $${K.p}`]] },
  mpc: { text: "El costo privado de la empresa por cada unidad adicional.", facts: () => [] },
  msc: { text: "Costo social: el costo privado más el daño causado a otros.", facts: () => [["daño por unidad", `$${K.e}`], ['optimum', `Q = ${K.qs}, P = $${K.ps}`]] },
  dwl: { text: "La pérdida de bienestar por sobreproducción.", facts: () => [['loss', `$${K.dwl} mil`]] },
  ptax: { text: "Un impuesto pigouviano, que sube hasta el daño por unidad.", facts: s => { const t = M.taxAt(M.U(s, 'extern')); return [['tax', `$${r0(t)}`], ['quantity', f(M.qWithTax(t), 1)]]; } },
  revenue: { text: "El ingreso total de la flota por su captura.", facts: s => [['now', `$${r0(M.revenue(M.boatsAt(M.U(s, 'commons'))))} mil`], ["rendimiento máximo sostenible", `${Fi.msy} boats`]] },
  cost: { text: "El costo total de la flota.", facts: s => [['now', `$${r0(M.cost(M.boatsAt(M.U(s, 'commons'))))} mil`]] },
  fleet: { text: "La flota con acceso abierto.", facts: s => { const E = M.boatsAt(M.U(s, 'commons')); return [['boats', r0(E)], ['profit', `$${r0(M.revenue(E) - M.cost(E))} mil`]]; } },
  firmA: { text: "Empresa A: limpiar le sale barato.", facts: s => [["reduce a este precio", `${r0(M.priceAt(M.U(s, 'tax')) / Fm.sa)} kt`]] },
  firmB: { text: "Empresa B: limpiar le sale más caro.", facts: s => [["reduce a este precio", `${r0(M.priceAt(M.U(s, 'tax')) / Fm.sb)} kt`]] },
  price: { text: "El precio del carbono: un impuesto, o el precio de un permiso.", facts: s => { const p = M.priceAt(M.U(s, 'tax')); return [['price', `$${r0(p)} por tonelada`], ["reducción total", `${r0(p / Fm.sa + p / Fm.sb)} kt`]]; } },
  wetland: { text: "Un humedal y sus servicios.", facts: () => [["valor total", `$${M.TEV.total} millones al año`]] },
  ...Object.fromEntries(M.TEV.map(t => [t.key, { text: `${t.name}: ${t.eg}.`, facts: () => [['value', `$${t.v} millones al año`], ['method', t.how]] }])),
  benefits: { text: "El beneficio de cada año, en dinero de hoy.", facts: s => { const r = M.rateAt(M.U(s, 'cba')); return [["tasa de descuento", pct(r)], ["beneficio del año 30 en valor actual", `$${r0(1000 * M.pv(C.b, r, 30))} mil`]]; } },
  upfront: { text: "El costo, que se paga ahora.", facts: () => [['cost', `$${C.cost} millones`]] },
  pvsum: { text: "El valor actual de todos los beneficios.", facts: s => { const r = M.rateAt(M.U(s, 'cba')); return [["tasa de descuento", pct(r)], ['NPV', `$${f(M.npv(r), 2)} millones`]]; } },
  // HL.c
  balance: { text: "Sopesar distintos tipos de valor.", facts: () => [] },
  instrumental: { text: "Valor instrumental: útil para las personas.", facts: () => M.INSTR.map(([n]) => [n, "un uso"]) },
  intrinsic: { text: "Valor intrínseco: valioso en sí mismo.", facts: () => [] },
  dam: { text: "La presa propuesta.", facts: () => [['gainers', k(Da.gainers)], ['displaced', k(Da.losers)]] },
  ...Object.fromEntries(M.FRAMES.map(fr => [fr.key, { text: `${fr.name}: ${fr.q}`, facts: () => [['verdict', fr.verdict === true ? "construirla" : fr.verdict === false ? "no como se planeó" : "depende"]] }])),
  poorhalf: { text: "La mitad más pobre de la población mundial.", facts: () => [["proporción de las emisiones", `cerca de ${M.POOR_HALF}%`]] },
  middle: { text: "Los cuatro décimos intermedios.", facts: () => [["proporción de las emisiones", `cerca de ${100 - M.POOR_HALF - M.RICH_TENTH}%`]] },
  richtenth: { text: "El décimo más rico.", facts: () => [["proporción de las emisiones", `cerca de ${M.RICH_TENTH}%`]] },
  generations: { text: "Cinco generaciones a lo largo de un siglo.", facts: () => [] },
  damage: { text: "Daño dentro de un siglo, en dinero del año en que ocurre.", facts: () => [['damage', `$${k(Fu.damage)} mil millones`]] },
  pvnow: { text: "El valor actual del daño.", facts: s => { const r = M.futRateAt(M.U(s, 'future')); return [['rate', pct(r)], ["vale hoy", `$${k(M.pv(Fu.damage, r, Fu.years))} mil millones`]]; } },
};
