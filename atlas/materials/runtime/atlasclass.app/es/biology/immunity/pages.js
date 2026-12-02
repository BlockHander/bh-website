// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = (x, n = 0) => `${(x * 100).toFixed(n)}%`;
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Capítulo 11", title: "Defensa contra las enfermedades", sub: "barreras, glóbulos blancos y anticuerpos",
    body: `
      <p class="lede">Estás rodeado de microbios y unos pocos pueden vivir en ti a tus expensas. El cuerpo los mantiene afuera, mata a los que entran y los recuerda.</p>
      <p>En la figura, los <b>anticuerpos</b> (azul) encuentran a las bacterias (rojo) por las moléculas de su superficie, se unen a ellas y las pegan entre sí, de modo que un <b>fagocito</b> pueda englobarlas todas.</p>
      <p>Este capítulo va de afuera hacia adentro: los <b>patógenos</b>; las barreras de la piel y el moco; la coagulación; luego las dos capas del sistema inmunitario, la <b>innata</b> (rápida, igual cada vez) y la <b>adaptativa</b> (específica y con memoria). Después, lo que sale mal y lo que hacemos al respecto: el VIH, los antibióticos y la resistencia, las vacunas y la inmunidad de grupo, y cómo leer los datos de una epidemia.</p>`,
    cam: { target: [ST.open + 0.4, 0.3, 0], az: 10, el: 10, dist: 30 }, lit: 'antibodies', look: {}, scene: 'open',
    fig: "Anticuerpos sobre bacterias",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Patógenos", sub: "lo que causa las enfermedades infecciosas",
    body: `
      <p class="lede">Una <b>enfermedad infecciosa</b> es causada por un <b>patógeno</b>, un organismo o virus que invade a un huésped, lo daña y puede pasar de un huésped a otro.</p>
      <table class="data">
        <tr><th>patógeno</th><th>tamaño típico</th><th>ejemplos</th></tr>
        ${M.PATHOGENS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <ul>${M.PATHOGENS.map(([, , , d], k) => `<li><b>${["Virus", "Bacterias", "Hongos", "Protistas"][k]}</b>: ${d}.</li>`).join('')}</ul>
      <p>La mayoría de las bacterias, hongos y protistas no son patógenos en absoluto. Los virus no son células y no suelen considerarse seres vivos; aun así, son la causa de muchas enfermedades.</p>
      <p><b>¿Qué tan rápido?</b> Algunas bacterias se dividen por fisión binaria cada ${M.FISSION.minutes} minutos en condiciones ideales. En ${M.FISSION.hours} horas son ${M.FISSION_N} divisiones:</p>
      <div class="eq">${tex(String.raw`2^{${M.FISSION_N}} = ${big(M.FISSION_CELLS).replace(/,/g, '{,}')}\ \text{cells from one}`)}</div>
      <p>por eso una infección puede establecerse antes de que el sistema inmunitario adaptativo haya tenido tiempo de responder.</p>`,
    cam: { target: [ST.path, 0, 0], az: 0, el: 8, dist: 31 }, lit: 'bacterium', look: {}, scene: 'path',
    fig: "Cuatro tipos de patógenos",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Piel y membranas mucosas", sub: "la primera línea: mantenerlos fuera",
    body: `
      <p class="lede">La primera defensa es una barrera: la mayoría de los patógenos nunca pasa de la piel y las membranas mucosas.</p>
      <p><b>Piel.</b> Su capa externa tiene varias células de grosor, formada por células muertas llenas de la resistente proteína <b>queratina</b>. Los microbios no pueden atravesarla a menos que haya un corte, y las células más externas se desprenden todo el tiempo y se llevan microbios con ellas. Las glándulas sebáceas secretan <b>sebo</b>, que mantiene la piel húmeda y ligeramente ácida y frena el crecimiento de las bacterias.</p>
      <p>Las <b>membranas mucosas</b> recubren las vías respiratorias, el intestino y las vías urinarias y reproductoras: superficies más delgadas y blandas que se mantienen húmedas. Las células caliciformes secretan <b>moco</b> pegajoso que atrapa microbios y polvo. En las vías respiratorias, los <b>cilios</b> se mueven en ondas y barren el moco hacia la garganta, donde se traga. El moco, las lágrimas y la saliva contienen <b>lisozima</b>, una enzima que descompone las paredes celulares de las bacterias.</p>
      <p>Los patógenos que se tragan se encuentran con el ácido del estómago, a un pH de alrededor de ${M.STOMACH_PH}, que mata a la mayoría.</p>
      <p>Estas defensas forman parte del sistema innato: son iguales contra todos los patógenos.</p>`,
    cam: { target: [ST.barrier, 0.9, 0], az: 6, el: 12, dist: 32 }, lit: 'cilia', look: {}, scene: 'barrier',
    fig: "Piel y revestimiento ciliado de las vías respiratorias",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Coagulación de la sangre", sub: "cerrar una herida",
    body: `
      <p class="lede">Un corte rompe la barrera. La coagulación la sella con rapidez, con lo que detiene la pérdida de sangre y la entrada de patógenos.</p>
      <table class="data">
        <tr><th>paso</th><th></th></tr>
        ${M.CLOT_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Las <b>plaquetas</b> son fragmentos de células de la sangre, de ${big(M.PLATELETS[0])} a ${big(M.PLATELETS[1])} en cada microlitro. En un corte se pegan al colágeno expuesto y entre sí, tapan la abertura y liberan <b>factores de coagulación</b>.</p>
      <p>Los factores de coagulación desencadenan una <b>cascada</b> de reacciones, cada una de las cuales activa a la siguiente, de modo que una señal pequeña se amplifica. Sus últimos pasos: la proteína inactiva <b>protrombina</b> se convierte en la enzima <b>trombina</b> y la trombina convierte la proteína soluble del plasma <b>fibrinógeno</b> en <b>fibrina</b> insoluble.</p>
      <p>La fibrina forma una malla de hilos a lo largo de la herida (azul en la figura) que atrapa plaquetas y glóbulos rojos: el coágulo. Expuesto al aire, se seca y forma una costra.</p>
      <p>Como es una cascada, la coagulación ocurre solo donde se activa. Un coágulo dentro de un vaso intacto (una trombosis) puede bloquear el flujo de sangre, por ejemplo, en una arteria coronaria.</p>`,
    cam: { target: [ST.clot, 0.7, 0], az: 8, el: 10, dist: 32 }, lit: 'fibrin', look: {}, scene: 'clot',
    fig: "Las plaquetas y la fibrina tapan una herida",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Inmunidad innata y adaptativa", sub: "igual cada vez, o específica y con memoria",
    body: `
      <p class="lede">Los patógenos que pasan las barreras se encuentran con los glóbulos blancos. Dos sistemas trabajan juntos.</p>
      <table class="data">
        <tr><th></th><th>innata</th><th>adaptativa</th></tr>
        <tr><td>presencia</td><td>desde el nacimiento, en todos los animales</td><td>se desarrolla tras la exposición; vertebrados</td></tr>
        <tr><td>especificidad</td><td>amplia: reconoce rasgos generales de los patógenos</td><td>específica de un solo antígeno</td></tr>
        <tr><td>rapidez</td><td>en cuestión de horas</td><td>días la primera vez</td></tr>
        <tr><td>memoria</td><td>ninguna: la misma respuesta cada vez</td><td>sí: más rápida y más fuerte la próxima vez</td></tr>
        <tr><td>células</td><td>fagocitos (neutrófilos, macrófagos)</td><td>linfocitos (células B y T)</td></tr>
      </table>
      <table class="data">
        <tr><th>glóbulo blanco</th><th>tipo</th><th>sistema</th><th></th></tr>
        ${M.WBC_TYPES.map(([a, b, c, d]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td><td>${d}</td></tr>`).join('')}
      </table>
      <p>Los sistemas están vinculados: los macrófagos que han englobado un patógeno exhiben sus antígenos y así inician la respuesta adaptativa, y los anticuerpos de la respuesta adaptativa marcan a los patógenos para los fagocitos.</p>`,
    cam: { target: [ST.wbc, 0.2, 0], az: 0, el: 8, dist: 30 }, lit: 'macro', look: {}, scene: 'wbc',
    fig: "Fagocitos y linfocitos",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Fagocitos", sub: "engloban y digieren",
    body: `
      <p class="lede">Un <b>fagocito</b> es un glóbulo blanco que ingiere patógenos por <b>fagocitosis</b>, un tipo de endocitosis, y los digiere.</p>
      <table class="data">
        <tr><th>paso</th><th></th></tr>
        ${M.PHAGO_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Los fagocitos reconocen a los patógenos como <b>no propios</b> por moléculas de su superficie que las células del propio cuerpo no tienen. Se mueven con movimiento ameboide y pueden salir entre las células de las paredes de los capilares para llegar a un sitio de infección, atraídos por sustancias químicas que se liberan allí.</p>
      <p>El fagocito extiende <b>seudópodos</b> alrededor del patógeno; la membrana se fusiona y el patógeno queda dentro de una vesícula. Los <b>lisosomas</b> se fusionan con la vesícula y sus enzimas hidrolíticas lo digieren.</p>
      <p>La fagocitosis es innata e inespecífica: un fagocito puede englobar muchos tipos de patógenos. Es mucho más eficiente cuando los anticuerpos ya se han unido al patógeno.</p>
      <p>Muchos fagocitos muertos, junto con tejido muerto y bacterias, forman el <b>pus</b> en un sitio de infección.</p>`,
    cam: { target: [ST.phago + 0.6, 0, 0], az: 8, el: 10, dist: 30 }, lit: 'pseudo', look: {}, scene: 'phago',
    fig: "Fagocitosis",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Antígenos y anticuerpos", sub: "reconocimiento por la forma",
    body: `
      <p class="lede">El sistema adaptativo reconoce a los patógenos por sus <b>antígenos</b> y los destruye con <b>anticuerpos</b>, producidos por los <b>linfocitos B</b>.</p>
      <p>Un <b>antígeno</b> es una molécula que desencadena la producción de anticuerpos. Los antígenos suelen ser proteínas o glicoproteínas (a veces polisacáridos) de la superficie de un patógeno, o una toxina que este libera. Nuestras propias células también llevan antígenos, que el sistema inmunitario normalmente trata como <b>propios</b>; los antígenos A y B de los glóbulos rojos son la razón por la que la sangre para una transfusión debe ser compatible.</p>
      <p>Un <b>anticuerpo</b> es una proteína de ${M.AB.chains} cadenas polipeptídicas, ${M.AB.heavy} pesadas y ${M.AB.light} ligeras, unidas por puentes disulfuro en forma de Y. Las puntas de los brazos son las <b>regiones variables</b>, distintas en cada tipo de anticuerpo: cada una forma un sitio de unión cuya forma y cargas encajan con un antígeno. El tallo es la <b>región constante</b>, que otras partes del sistema inmunitario reconocen.</p>
      <p>Con ${M.AB.sites} sitios de unión, un anticuerpo puede unir a dos patógenos. Los anticuerpos ayudan mediante:</p>
      <ul>
        <li><b>aglutinación</b>: pegar patógenos entre sí, de modo que los fagocitos engloben muchos a la vez;</li>
        <li><b>neutralización</b>: cubrir los sitios que los virus usan para entrar en las células, o bloquear toxinas;</li>
        <li><b>marcado</b>: facilitar que los fagocitos reconozcan a los patógenos;</li>
        <li><b>activación del complemento</b>: proteínas que perforan las membranas de las bacterias.</li>
      </ul>
      <p>Cada linfocito B produce un solo tipo de anticuerpo, que también lleva en su superficie como receptor. El cuerpo tiene millones de células B distintas, así que algunas encajarán con casi cualquier antígeno.</p>`,
    cam: { target: [ST.ab - 0.4, 0, 0], az: 0, el: 6, dist: 29 }, lit: 'antibody', look: {}, scene: 'ab',
    fig: "Un anticuerpo y su antígeno",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Selección clonal", sub: "el que encaja se multiplica",
    body: `
      <p class="lede">De los millones de células B, solo se necesitan las pocas cuyos anticuerpos encajan con el nuevo antígeno. El cuerpo las selecciona y produce muchas copias.</p>
      <ol>
        <li>Un macrófago engloba al patógeno y <b>presenta</b> sus antígenos en su propia superficie.</li>
        <li>Una <b>célula T colaboradora</b> con un receptor que encaja con el antígeno se une a él y se activa.</li>
        <li>Una célula B cuyos receptores de anticuerpo encajan con el antígeno se une a él. La célula T colaboradora activada se une a esa célula B y la activa, directamente y liberando sustancias señal (citocinas).</li>
        <li>La célula B activada se divide una y otra vez por mitosis: <b>expansión clonal</b>. Todas las células del clon producen el mismo anticuerpo.</li>
        <li>La mayoría se convierte en <b>células plasmáticas</b>, con mucho RE rugoso, que secretan el anticuerpo en grandes cantidades durante unos días o semanas. Algunas se convierten en <b>células de memoria</b> de larga vida.</li>
      </ol>
      <p>Esto es la <b>selección clonal</b>: el antígeno selecciona al clon. La activación necesita tanto el antígeno como una célula T colaboradora, lo que protege contra un ataque a lo propio.</p>
      <p><b>Ejemplo.</b> Si una célula B activada se dividiera cada ${M.CLONE.hours} horas (una tasa hipotética) durante ${M.CLONE_DAYS} días, serían ${M.CLONE_N} divisiones: ${tex.inline(String.raw`2^{${M.CLONE_N}} = ${M.CLONE_CELLS}`)} células a partir de una. La figura muestra ${M.CLONE.gens} divisiones, ${M.cellsAfter(M.CLONE.gens)} células.</p>
      <p>Esto tarda días, por lo que la primera respuesta a un patógeno nuevo es lenta.</p>`,
    cam: { target: [ST.clone - 0.4, 0.2, 0], az: 0, el: 6, dist: 34 }, lit: 'clone', look: {}, scene: 'clone',
    fig: "Selección y expansión clonal",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Memoria inmunológica", sub: "más rápida y más fuerte la segunda vez",
    body: `
      <p class="lede">La <b>inmunidad</b> es la resistencia a una enfermedad infecciosa, debida a tener anticuerpos o células de memoria contra su patógeno.</p>
      <p>Después de que se elimina una infección, las células plasmáticas mueren y los niveles de anticuerpos bajan. Las <b>células de memoria</b> permanecen, durante años o toda la vida.</p>
      <p>En una segunda exposición al mismo antígeno, las células de memoria se dividen de inmediato en células plasmáticas. La <b>respuesta secundaria</b> es más rápida, mucho mayor y más duradera, así que el patógeno suele destruirse antes de causar síntomas.</p>
      <table class="data">
        <tr><th>en la figura</th><th>primaria</th><th>secundaria</th></tr>
        <tr><td>exposición</td><td>día ${M.MEM.p1[0]}</td><td>día ${M.MEM.p2[0]}</td></tr>
        <tr><td>días hasta el máximo</td><td>${M.LAG1}</td><td>${M.LAG2}</td></tr>
        <tr><td>aumento máximo de anticuerpos</td><td>1×</td><td>unas ${Math.round(M.PEAK_RATIO)}×</td></tr>
      </table>
      <p>(Valores ilustrativos; observa que la escala es logarítmica.) Esta es inmunidad adquirida activa. Un bebé recibe inmunidad pasiva de los anticuerpos que pasan por la placenta y en la leche: funciona de inmediato, pero no se producen células de memoria, así que se desvanece.</p>`,
    cam: { target: [ST.mem + 0.2, 0.3, 0], az: 0, el: 4, dist: 32 }, lit: 'response', look: {}, scene: 'mem',
    fig: "Respuestas primaria y secundaria",
  },
  {
    kicker: "C3.2 · IB Biology", title: "VIH y SIDA", sub: "un virus que ataca el sistema inmunitario",
    body: `
      <p class="lede">El VIH infecta y destruye precisamente las células que coordinan la respuesta adaptativa, las <b>células T colaboradoras</b>.</p>
      <p><b>Transmisión.</b> El VIH pasa en los líquidos corporales: sangre, semen, líquido vaginal y leche materna. Se propaga por relaciones sexuales sin protección, por agujas compartidas entre personas que se inyectan drogas, de madre a bebé durante el parto o la lactancia y, en su momento, por transfusiones de sangre sin analizar.</p>
      <p><b>Infección.</b> El VIH se une a los receptores <b>CD4</b> de las células T colaboradoras y entra. Es un retrovirus: su enzima transcriptasa inversa copia su ARN en ADN, que se integra en los propios cromosomas de la célula. La célula fabrica nuevos virus, que brotan de ella (figura), y las células infectadas acaban destruidas.</p>
      <p>Sin tratamiento, el recuento de células T colaboradoras baja lentamente a lo largo de los años. Un recuento sano es de ${M.HIV.normal[0]}–${M.HIV.normal[1]} por mm<sup>3</sup> de sangre; por debajo de ${M.HIV.aids}, la persona tiene <b>SIDA</b> (síndrome de inmunodeficiencia adquirida). En la curva ilustrativa de la figura, el recuento baja ${M.CD4_RATE} por mm<sup>3</sup> al año y cruza ${M.HIV.aids} después de unos ${Math.round(M.AIDS_YEAR)} años.</p>
      <p>Sin células T colaboradoras, las células B no se activan y no se producen anticuerpos, así que las <b>infecciones oportunistas</b> que un sistema inmunitario sano controlaría, como la neumonía, la tuberculosis y algunos cánceres, ponen en peligro la vida.</p>
      <p>Los fármacos antirretrovirales mantienen al virus bajo control, así que las personas con VIH que reciben tratamiento pueden vivir mucho tiempo y no lo transmiten.</p>`,
    cam: { target: [ST.hiv + 0.4, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'virions', look: {}, scene: 'hiv',
    fig: "Gemación del VIH; el recuento de células T",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Antibióticos y resistencia", sub: "selección natural en una caja de Petri",
    body: `
      <p class="lede">Los <b>antibióticos</b> son sustancias químicas que matan a las bacterias o detienen su crecimiento, al bloquear procesos que las bacterias necesitan y que las células humanas no tienen.</p>
      <table class="data">
        <tr><th>el antibiótico bloquea</th><th>ejemplo</th><th>por qué no daña nuestras células</th></tr>
        <tr><td>la síntesis de la pared celular</td><td>penicilina</td><td>las células animales no tienen pared celular</td></tr>
        <tr><td>la síntesis de proteínas en ribosomas 70S</td><td>estreptomicina, tetraciclina</td><td>nuestro citoplasma tiene ribosomas 80S</td></tr>
      </table>
      <p>Los antibióticos no actúan contra los <b>virus</b>: los virus no tienen metabolismo propio y usan los ribosomas y las enzimas de la célula huésped. Las infecciones virales necesitan fármacos antivirales, o vacunas para prevenirlas.</p>
      <p><b>Resistencia.</b> En una población grande de bacterias, unas pocas pueden, por mutación o por adquirir un gen de otra bacteria (en un plásmido), resistir un antibiótico. Cuando se usa, las sensibles mueren y las resistentes sobreviven y se multiplican: <b>selección natural</b>. La figura empieza con ${M.RES.resistant} células resistentes entre ${M.RES.n}.</p>
      <p><b>Ejemplo.</b> Si ${M.SURV.start} sobrevivientes resistentes se dividen cada ${M.SURV.minutes} minutos, en ${M.SURV.hours} horas (${M.SURV_N} divisiones) hay ${M.SURV.start} × 2<sup>${M.SURV_N}</sup> = ${big(M.SURV_CELLS)}.</p>
      <p>El uso excesivo propaga la resistencia: antibióticos que se dan para infecciones virales, tratamientos que no se terminan y el uso rutinario en animales de granja. El SARM (<i>Staphylococcus aureus</i> resistente a la meticilina) y la tuberculosis multirresistente son resistentes a muchos antibióticos.</p>`,
    cam: { target: [ST.resist, -0.4, 0], az: 0, el: 42, dist: 25 }, lit: 'resistantb', look: {}, scene: 'resist',
    fig: "Selección de la resistencia",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Vacunas e inmunidad de grupo", sub: "memoria sin tener la enfermedad",
    body: `
      <p class="lede">Una <b>vacuna</b> expone al sistema inmunitario a los antígenos de un patógeno sin causar la enfermedad, de modo que las células de memoria se producen por adelantado.</p>
      <p>Las vacunas pueden contener un patógeno debilitado (atenuado) o muerto, una toxina inactivada, proteínas antigénicas purificadas, o ARNm o ADN que hace que las propias células del cuerpo produzcan el antígeno durante un tiempo breve. Sigue la respuesta primaria, con selección clonal y células de memoria; una dosis de refuerzo da una respuesta secundaria y una protección más duradera.</p>
      <p><b>Inmunidad de grupo.</b> Cuando hay suficientes personas inmunes, una persona infectada rara vez se encuentra con alguien susceptible, las cadenas de transmisión se rompen y hasta las personas no vacunadas (bebés, personas que no pueden vacunarse) quedan protegidas.</p>
      <p>Si cada caso infectara a <i>R</i><sub>0</sub> personas más en una población totalmente susceptible, la proporción <i>p</i> que debe ser inmune es</p>
      <div class="eq">${tex(String.raw`p = 1 - \frac{1}{R_0}`)}</div>
      <table class="data">
        <tr><th>enfermedad</th><th><i>R</i><sub>0</sub> (aprox.)</th><th>umbral de inmunidad de grupo</th></tr>
        ${M.R0S.map(([d, r]) => `<tr><td>${d}</td><td>${r}</td><td>${pct(M.herd(r))}</td></tr>`).join('')}
      </table>
      <p>En la figura, cada población empieza con un caso. Con ${pct(M.TOWNS[0].vaccinated / M.TOWNS[0].n)} vacunados, se propaga a ${M.TOWNS[0].infected} personas; con ${pct(M.TOWNS[1].vaccinated / M.TOWNS[1].n)}, no infecta a nadie más.</p>`,
    cam: { target: [ST.herd, 0.1, 0], az: 0, el: 6, dist: 34 }, lit: 'vaccinated', look: {}, scene: 'herd',
    fig: "Dos poblaciones, un caso cada una",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Zoonosis y epidemias", sub: "leer los datos de un brote",
    body: `
      <p class="lede">Una <b>zoonosis</b> es una enfermedad infecciosa que pasa de otros animales a los humanos. La mayoría de las enfermedades infecciosas nuevas son zoonosis.</p>
      <table class="data">
        <tr><th>zoonosis</th><th>procede de</th></tr>
        ${M.ZOONOSES.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>
      <p>El riesgo crece con el contacto estrecho entre personas y animales: la ganadería, el comercio de fauna silvestre y la tala de bosques.</p>
      <p><b>Una curva epidémica.</b> La figura es un modelo simple (hipotético): ${big(M.SIR.N)} personas, ${M.SIR.I0} primeros casos, <i>R</i><sub>0</sub> = ${M.SIR.R0}, cada caso es infeccioso durante ${M.SIR.days} días y no hay medidas de control. Los casos primero crecen de forma exponencial y se duplican más o menos cada ${f(M.DOUBLING, 1)} días; la curva alcanza su máximo el día ${M.PEAK_DAY}, con unos ${big(Math.round(M.PEAK_CASES / 100) * 100)} casos nuevos al día, cuando hay tantos inmunes que cada caso infecta a menos de una persona más; al final, ${pct(M.ATTACK)} han sido infectadas. Los confinamientos, el distanciamiento y las vacunas reducen la <i>R</i> efectiva y aplanan la curva.</p>
      <p><b>Evaluar los datos</b> de una epidemia real como la de COVID-19:</p>
      <ul>
        <li>La <b>tasa de letalidad</b> es muertes ÷ casos confirmados: ${big(M.CFR.deaths)} ÷ ${big(M.CFR.cases)} = ${f(M.CFR_PCT, 1)} % (cifras hipotéticas). Si muchos casos leves nunca se prueban, sobrestima el riesgo por infección.</li>
        <li>Las muertes se retrasan semanas respecto a las infecciones, así que un número creciente de muertes puede seguir a una caída de los casos.</li>
        <li>El número de casos depende de cuántas pruebas se hagan; el exceso de mortalidad (muertes por encima de lo habitual en la temporada) evita ese sesgo.</li>
        <li>Compara per cápita y en escala logarítmica cuando el crecimiento es exponencial.</li>
      </ul>`,
    cam: { target: [ST.epi, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'epicurve', look: {}, scene: 'epi',
    fig: "Una curva epidémica",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const town = k => s => { const T = M.TOWNS[k]; return [['vaccinated', `${T.vaccinated} of ${T.n}`], ["infectados hasta ahora", `${M.infectedBy(T, M.townStep(s.c))}`]]; };
export const PLATES = {
  bacteria: { text: "Bacteria: un patógeno. Los salientes rojos son antígenos, moléculas de su superficie que el sistema inmunitario reconoce como no propias.", facts: () => [['size', "1–5 µm"]] },
  antibodies: { text: "Anticuerpos: proteínas en forma de Y producidas por células plasmáticas. Cada uno se une a un antígeno; con dos sitios de unión, aglutinan a los patógenos.", facts: () => [["sitios de unión", `${M.AB.sites}`]] },
  phagocyte: { text: "Un fagocito: engloba patógenos, con más facilidad cuando los anticuerpos los han marcado.", facts: () => [] },
  virus: { text: "Un virus: material genético dentro de una cubierta de proteína, con proteínas de superficie que actúan como antígenos. Se replica solo dentro de una célula huésped.", facts: () => [['size', M.PATHOGENS[0][1]], ['examples', "influenza, sarampión, VIH"]] },
  bacterium: { text: "Una bacteria que se divide por fisión binaria. Las patógenas dañan las células o liberan toxinas.", facts: () => [['size', M.PATHOGENS[1][1]], ["división más rápida", `cada ${M.FISSION.minutes} min aproximadamente`]] },
  fungus: { text: "Una levadura, un hongo unicelular, en gemación; otros hongos crecen como filamentos (hifas). Candida causa candidiasis oral.", facts: () => [['walls', 'chitin']] },
  protist: { text: "Plasmodium, el protista que causa el paludismo, dentro de un glóbulo rojo. Lo transmiten los mosquitos.", facts: () => [["célula hospedera", "glóbulo rojo"]] },
  skin: { text: "La capa externa de la piel: células muertas llenas de queratina, una barrera resistente e impermeable que se renueva constantemente.", facts: () => [['secretion', 'sebum']] },
  skinbact: { text: "Las bacterias caen sobre la piel pero no pueden atravesarla si está intacta; se desprenden con las células muertas.", facts: () => [] },
  mucosa: { text: "Una membrana mucosa: un epitelio vivo que se mantiene húmedo con el moco de las células caliciformes.", facts: () => [['lines', "vías respiratorias, intestino, vías urinarias y reproductoras"]] },
  cilia: { text: "Los cilios de las células epiteliales se mueven en ondas coordinadas y llevan el moco hacia arriba y fuera de las vías respiratorias.", facts: () => [["latidos por ciclo (figura)", `${M.BAR.beat}`]] },
  mucus: { text: "Moco: es pegajoso, atrapa microbios y polvo; también contiene lisozima, que ataca las paredes de las bacterias.", facts: () => [] },
  wall: { text: "La pared de un vaso sanguíneo, cortada. El colágeno que queda expuesto debajo es a lo que se pegan las plaquetas.", facts: () => [] },
  platelets: { text: "Plaquetas: fragmentos de células. En un corte se pegan, forman un tapón y liberan factores de coagulación.", facts: s => [['now', M.clotStep(s.c)], ["en la sangre", `${big(M.PLATELETS[0])}–${big(M.PLATELETS[1])} por µL`]] },
  fibrin: { text: "Fibrina: hilos de proteína insolubles que la trombina forma a partir del fibrinógeno soluble. Forman la malla del coágulo.", facts: s => [['now', M.clotStep(s.c)]] },
  rbcs: { text: "Glóbulos rojos que pasan de largo; algunos quedan atrapados en la malla de fibrina y pasan a formar parte del coágulo.", facts: () => [] },
  bleed: { text: "La sangre sale por el corte hasta que el coágulo lo sella.", facts: () => [] },
  neut: { text: "Un neutrófilo: el glóbulo blanco más común, un fagocito con un núcleo de varios lóbulos. Parte del sistema innato.", facts: () => [["proporción de glóbulos blancos", "alrededor del 50–70%"]] },
  macro: { text: "Un macrófago: un fagocito grande y de larga vida. Tras englobar un patógeno, presenta sus antígenos a los linfocitos T colaboradores.", facts: () => [['system', "innata (y activa la adaptativa)"]] },
  bcell: { text: "Un linfocito B: lleva en su superficie, como receptores, copias de su único tipo de anticuerpo.", facts: () => [['system', 'adaptive']] },
  tcell: { text: "Un linfocito T colaborador: sus receptores reconocen el antígeno presentado por los macrófagos; después activa a las células B que coinciden.", facts: () => [['system', 'adaptive']] },
  phagocyte2: { text: "Un fagocito: engloba la bacteria por endocitosis y la digiere.", facts: s => [['now', M.phagoStep(s.c)]] },
  pbact: { text: "La bacteria: reconocida como no propia por moléculas de su superficie.", facts: s => [['now', M.phagoStep(s.c)]] },
  phagosome: { text: "El fagosoma: la vesícula en la que acaba la bacteria, formada con la propia membrana del fagocito.", facts: () => [] },
  plyso: { text: "Lisosomas: se fusionan con el fagosoma y liberan enzimas hidrolíticas que digieren la bacteria.", facts: () => [] },
  pseudo: { text: "Seudópodos: prolongaciones del fagocito que se cierran alrededor de la bacteria.", facts: () => [] },
  antibody: { text: "Un anticuerpo: 2 cadenas pesadas y 2 ligeras unidas por puentes disulfuro. Las regiones variables de las puntas forman los sitios de unión.", facts: () => [['chains', `${M.AB.chains}`], ["sitios de unión", `${M.AB.sites}`]] },
  antigen: { text: "El antígeno que coincide: su forma y sus cargas encajan con el sitio de unión, así que se une.", facts: () => [] },
  wrong: { text: "Otro antígeno: no encaja con el sitio de unión de este anticuerpo, así que no se une. Otro anticuerpo sí lo haría.", facts: () => [] },
  bcells: { text: "Células B, cada una con un receptor de anticuerpo distinto (se muestra por la forma de las puntas). Solo una encaja con el antígeno.", facts: () => [] },
  cantigen: { text: "El antígeno se une solo a los receptores que le encajan.", facts: () => [] },
  helper: { text: "Una célula T colaboradora, ya activada por un antígeno presentado en un macrófago, activa ahora a la célula B seleccionada.", facts: () => [] },
  clone: { text: "Expansión clonal: la célula B activada se divide por mitosis, una y otra vez; todas sus descendientes producen el mismo anticuerpo.", facts: s => [["divisiones hasta ahora", `${M.cloneGen(s.c)}`], ['cells', `${M.cellsAfter(M.cloneGen(s.c))}`]] },
  plasma: { text: "Células plasmáticas: llenas de RE rugoso, secretan el anticuerpo en grandes cantidades y mueren al cabo de días o semanas.", facts: () => [] },
  memoryc: { text: "Células de memoria: de larga vida; en una segunda exposición se dividen de inmediato y dan una respuesta rápida y fuerte.", facts: () => [] },
  response: { text: "Nivel de anticuerpos en función del tiempo (escala logarítmica, ilustrativo). La respuesta secundaria es más rápida y mucho mayor.", facts: s => { const d = M.memDay(s.c); return [['day', f(d, 0)], ['antibody', f(M.level(d), 0)]]; } },
  exposures: { text: "Las dos exposiciones al mismo antígeno: una infección, o una dosis de vacuna y un refuerzo.", facts: () => [['first', `day ${M.MEM.p1[0]}`], ['second', `day ${M.MEM.p2[0]}`]] },
  tcell2: { text: "Una célula T colaboradora infectada por el VIH, que entró por sus receptores CD4. Su ADN lleva ahora los genes del virus.", facts: () => [] },
  virions: { text: "Nuevas partículas de VIH que brotan de la célula infectada, cada una envuelta en un fragmento de su membrana.", facts: () => [] },
  cd4curve: { text: "Células T colaboradoras por mm³ de sangre en una infección por VIH sin tratar (ilustrativo): un descenso rápido, una recuperación parcial y luego una caída lenta.", facts: s => { const y = M.hivYear(s.c); return [['year', f(y, 1)], ['count', `${Math.round(M.cd4(y))} por mm³`]]; } },
  aidsline: { text: `Por debajo de ${M.HIV.aids} células T colaboradoras por mm³, la persona tiene SIDA: se instalan las infecciones oportunistas.`, facts: () => [["se alcanza después de (figura)", `unos ${Math.round(M.AIDS_YEAR)} años`]] },
  dish: { text: "Una caja con una especie de bacteria, en su mayoría sensible al antibiótico.", facts: s => [['now', M.resStep(s.c)]] },
  sensitive: { text: "Bacterias sensibles: el antibiótico las mata.", facts: () => [["al inicio", `${M.RES.n - M.RES.resistant}`]] },
  resistantb: { text: "Bacterias resistentes: sobreviven y, sin competidores, se multiplican. La población siguiente es resistente.", facts: () => [["al inicio", `${M.RES.resistant}`]] },
  antibiotic: { text: "El antibiótico se difunde desde el disco hacia el agar.", facts: () => [] },
  vaccinated: { text: "Personas vacunadas: son inmunes, así que ni contraen la enfermedad ni la transmiten.", facts: s => [["población A", town(0)(s)[1][1] + ' infected'], ["población B", town(1)(s)[1][1] + ' infected']] },
  susceptible: { text: "Personas susceptibles: no son inmunes. Que las alcance o no depende de quién se interponga entre ellas y un caso.", facts: () => [] },
  infected: { text: "Las personas infectadas transmiten la enfermedad a los vecinos susceptibles.", facts: town(0) },
  recovered: { text: "Personas recuperadas: inmunes después (en este modelo).", facts: () => [] },
  epicurve: { text: "Casos nuevos por día en un modelo epidémico sencillo (hipotético, sin medidas de control). El área sombreada son los casos acumulados.", facts: s => { const d = M.epiDay(s.c); return [['day', f(d, 0)], ["casos nuevos", big(M.epiAt(d))]]; } },
  peak: { text: "El máximo: a partir de aquí cada caso infecta a menos de una persona más, porque ya hay muchos inmunes.", facts: () => [['day', `${M.PEAK_DAY}`], ["casos nuevos", big(M.PEAK_CASES)]] },
};
