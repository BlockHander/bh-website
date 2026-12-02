// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');                 // 10,000
const pct = x => `${Math.round(x * 100)}%`;
const C = M.CBUDGET, WF = M.WFLUX, H = M.HOPPER;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "El mundo vivo: ecosistemas", sub: "cómo fluye la energía y cómo circula la materia",
    body: `
      <p class="lede">Un ecosistema es todo ser vivo de un área junto con el mundo no vivo del que depende. Este capítulo sigue dos cosas a través de él: la energía, que fluye en un solo sentido, y la materia, que da vueltas.</p>
      <p>La figura es una pirámide de energía. Los productores captan cerca de ${M.SUN_CAPTURED}% de la luz solar que les llega, ${k(M.pEnergy(0))} kcal por metro cuadrado al año en este caso. Cada nivel superior conserva solo cerca de ${pct(M.RULE)} del nivel inferior; el resto sale en forma de calor (rojo). Por eso la cima es tan pequeña.</p>
      <p>El capítulo comienza con cómo interactúan las especies y dónde viven: los biomas terrestres y acuáticos, determinados por el clima, la luz y los nutrientes. Luego sigue los átomos de carbono, nitrógeno, fósforo y agua a través de sus ciclos entre los seres vivos, el aire, el agua y la roca. Por último, sigue la energía: cuánta captan los productores, cómo sube por los niveles tróficos y cómo las cadenas alimentarias se entrelazan en redes.</p>`,
    cam: { target: [ST.pyr - 0.2, -0.8, 0], az: 24, el: 20, dist: 32 }, lit: 'heatP', look: {}, scene: 'pyr',
    fig: "Energía a través de un ecosistema",
  },
  {
    kicker: '1.1', title: "Introducción a los ecosistemas", sub: "cómo interactúan las especies y cómo se reduce la competencia",
    body: `
      <p class="lede">Un <b>ecosistema</b> es el conjunto de organismos de un área junto con las partes no vivas (abióticas) de las que dependen: agua, suelo, aire, luz solar y temperatura. Las partes vivas (bióticas) están unidas entre sí por quién se come a quién y quién compite con quién.</p>
      <p>En la <b>depredación</b>, un depredador se come a otro organismo, su presa. La <b>simbiosis</b> es una interacción estrecha y duradera entre dos especies; sus tres tipos son el mutualismo, el comensalismo y el parasitismo.</p>
      <table class="data">
        <tr><th>interacción</th><th>especie 1</th><th>especie 2</th><th>ejemplo</th></tr>
        ${M.INTERACTIONS.map(([n, a, b, e]) => `<tr><td>${n}</td><td>${a}</td><td>${b}</td><td>${e}</td></tr>`).join('')}
      </table>
      <p>(+ se beneficia, − sale perjudicada, 0 no se ve afectada.) Un parásito suele alimentarse de su hospedero sin matarlo pronto; un depredador mata a su presa.</p>
      <p>La <b>competencia</b> ocurre siempre que un recurso es limitado: alimento, agua, luz, sitios de anidación. Puede darse entre miembros de una misma especie o entre especies distintas, y perjudica a ambas partes, pues cada una obtiene menos de lo que obtendría sola.</p>
      <p>La <b>partición de recursos</b> reduce la competencia: las especies se reparten un recurso usándolo de distintas maneras, en distintos lugares o en distintos momentos.</p>
      <ul>
        <li><b>Temporal:</b> en distintos momentos, como los halcones que cazan de día y los búhos de noche.</li>
        <li><b>Espacial:</b> en distintos lugares, como los chipes de la figura.</li>
        <li><b>Morfológica:</b> con distintos rasgos corporales, como los pinzones cuyos picos se ajustan a semillas de diferentes tamaños.</li>
      </ul>
      <p><b>La figura.</b> Varias especies de chipes comen insectos en los mismos bosques de abeto. En la década de 1950 Robert MacArthur observó dónde se alimentaba cada una. El chipe de Cape May (rojo) se alimentaba sobre todo cerca de la copa y en las puntas exteriores. El chipe castaño (azul) se alimentaba en la parte media, cerca del tronco. El chipe de rabadilla amarilla (negro) se alimentaba en la parte baja del árbol. Comparten los árboles, pero cada una tiene su propia parte de ellos.</p>`,
    cam: { target: [ST.part + 1.4, -0.1, 0], az: 18, el: 10, dist: 27 }, lit: 'capemay', look: {}, scene: 'part',
    fig: "Chipes que se reparten un abeto",
  },
  {
    kicker: '1.2', title: "Biomas terrestres", sub: "la temperatura y la precipitación deciden qué crece",
    body: `
      <p class="lede">Un <b>bioma</b> es una región grande cuyas plantas y animales están adaptados a su clima. En tierra, los dos valores que más importan son la temperatura media y la precipitación anual.</p>
      <p><b>La figura</b> es un diagrama climático. Cada disco es un lugar típico de un bioma, ubicado según su temperatura media anual (horizontal) y su precipitación (vertical). El punto rojo visita cada uno por turnos. Los intervalos reales son amplios y se traslapan: un bioma es un patrón, no una cerca.</p>
      <table class="data">
        <tr><th>bioma</th><th>°C</th><th>cm/año</th><th>qué lo distingue</th></tr>
        ${M.BIOMES.map(b => `<tr><td>${b.name}</td><td>${F(b.temp, 0)}</td><td>${b.precip}</td><td>${b.note}</td></tr>`).join('')}
      </table>
      <p>Lee el diagrama en dos direcciones. Hacia arriba a una temperatura fija, más lluvia significa plantas más abundantes y altas: a unos 10 °C, el pastizal cede el paso al bosque estacional y luego a la selva. Hacia un lado, el calor determina la duración de la temporada de crecimiento: la tundra y el desierto reciben poca lluvia, pero una está congelada y el otro caliente.</p>
      <p>Los <b>nutrientes del suelo</b> siguen a la descomposición. En una selva tropical húmeda, el calor y la lluvia descomponen rápido la materia muerta y las plantas recuperan los nutrientes de inmediato, así que el propio suelo es delgado y pobre. En la tundra y la taiga, el frío hace lenta la descomposición y los nutrientes quedan atrapados en la materia muerta.</p>
      <p>Dónde se encuentran los árboles para madera, el agua dulce y otros recursos de la tierra depende del clima, la geografía, la latitud, la altitud, los nutrientes y el suelo. Los biomas no son fijos: sus límites se han movido en el pasado y vuelven a desplazarse a medida que el clima se calienta. Subir una montaña es como viajar hacia un polo: los biomas cambian con la altitud igual que con la latitud.</p>`,
    cam: { target: [ST.biome + 0.2, 0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'place', look: {}, scene: 'biome',
    fig: "Biomas en un diagrama climático",
  },
  {
    kicker: '1.3', title: "Biomas acuáticos", sub: "salinidad, profundidad, luz y nutrientes",
    body: `
      <p class="lede">En el agua, los factores decisivos son la <b>salinidad</b>, la <b>profundidad</b>, la <b>turbidez</b> (qué tan turbia está el agua), los <b>nutrientes</b> y la <b>temperatura</b>. En conjunto deciden dónde se encuentran los peces y otros recursos acuáticos.</p>
      <p>Los biomas de <b>agua dulce</b> son arroyos, ríos, estanques y lagos; son una fuente vital de agua potable. Los biomas <b>marinos</b> son los océanos, los arrecifes de coral, las marismas saladas y los estuarios.</p>
      <p><b>Un lago</b> tiene cuatro zonas, que se muestran en la figura.</p>
      <ul>
        <li><b>Litoral:</b> el borde somero, donde la luz llega al fondo y crecen plantas enraizadas.</li>
        <li><b>Limnética:</b> aguas abiertas cerca de la superficie, con luz suficiente para que el fitoplancton haga la fotosíntesis.</li>
        <li><b>Profunda:</b> aguas abiertas profundas bajo la luz, donde ocurre poca o ninguna fotosíntesis.</li>
        <li><b>Bentónica:</b> el sedimento del fondo, hogar de gusanos, larvas de insectos y descomponedores.</li>
      </ul>
      <p><b>La luz se atenúa con la profundidad.</b> Cada metro de agua absorbe la misma fracción de la luz que le llega. En este lago (hipotético, de agua clara) la luz se reduce a la mitad cada ${F(M.HALF_DEPTH)} m:</p>
      <div class="eq">${tex(String.raw`I = I_0\,e^{-kz}, \quad k = ${M.KLIGHT.toFixed(2)}\ \text{m}^{-1}`)}</div>
      <p>A ${M.LAKE.photic} m solo queda ${F(M.light(M.LAKE.photic), 0)}% de la luz de la superficie. Esa profundidad suele tomarse como el piso de la <b>zona fótica</b>, la capa donde la fotosíntesis puede superar a la respiración. El agua turbia tiene una <i>k</i> mayor y una zona fótica menos profunda.</p>
      <p>Los <b>humedales</b> tienen suelo saturado de agua durante gran parte del año. Filtran contaminantes, absorben el agua de las crecidas y recargan las aguas subterráneas. Los <b>estuarios</b>, donde los ríos se encuentran con el mar, mezclan agua dulce y salada; allí crecen marismas saladas y manglares, y los ríos aportan los nutrientes que los hacen muy productivos. Los <b>arrecifes de coral</b> crecen en aguas cálidas, someras y claras, construidos por corales que viven en mutualismo con algas en sus tejidos. El <b>océano abierto</b> es pobre en nutrientes por metro cuadrado, pero es tan grande que sus algas realizan cerca de la mitad de la fotosíntesis de la Tierra, con lo que aportan gran parte del oxígeno del aire y absorben dióxido de carbono.</p>`,
    cam: { target: [ST.lake + 0.4, -0.6, 0], az: 10, el: 6, dist: 37 }, lit: 'light', look: {}, scene: 'lake',
    fig: "Zonas de un lago",
  },
  {
    kicker: '1.4', title: "El ciclo del carbono", sub: "fuentes, sumideros y el carbono que se queda en el aire",
    body: `
      <p class="lede">El ciclo del carbono es el movimiento de los átomos de carbono entre <b>fuentes</b>, que liberan carbono, y <b>sumideros</b>, que absorben más del que liberan.</p>
      <p><b>Intercambios rápidos.</b> La fotosíntesis retira CO<sub>2</sub> del aire y lo incorpora al azúcar: un sumidero. La respiración celular de plantas, animales y descomponedores lo devuelve: una fuente. El CO<sub>2</sub> también se disuelve en el agua superficial del océano y vuelve a salir. Estos intercambios mueven carbono en años o siglos.</p>
      <p><b>Almacenes lentos.</b> Algunos reservorios retienen carbono durante millones de años. Los organismos marinos construyen conchas de carbonato de calcio que se depositan y se convierten en caliza. Las plantas y el plancton muertos que quedaron enterrados antes de descomponerse se convirtieron en carbón, petróleo y gas natural. Quemar esos <b>combustibles fósiles</b> libera, en décadas, carbono que estuvo guardado durante millones de años.</p>
      <table class="data">
        <tr><th>reservorio</th><th>carbono (GtC)</th></tr>
        ${M.RESERVOIRS.map(([n, v]) => `<tr><td>${n}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p><b>El balance de la atmósfera</b>, promediado de 2010 a 2019 (Global Carbon Budget 2020), en gigatoneladas de carbono al año:</p>
      <table class="data">
        <tr><th>fuentes</th><th>GtC/año</th><th>sumideros</th><th>GtC/año</th></tr>
        <tr><td>combustibles fósiles y cemento</td><td>${C.fossil}</td><td>plantas terrestres y suelos</td><td>${C.land}</td></tr>
        <tr><td>cambio de uso del suelo</td><td>${C.landUse}</td><td>océano</td><td>${C.ocean}</td></tr>
        <tr><th>total</th><th>${F(M.C_SOURCES)}</th><th>total</th><th>${F(M.C_SINKS)}</th></tr>
      </table>
      <p>Lo que los sumideros no absorben se queda en el aire: ${F(M.C_SOURCES)} − ${F(M.C_SINKS)} = ${F(M.C_GROWTH)} GtC al año, cerca de ${pct(M.C_GROWTH / M.C_SOURCES)} de lo que se liberó. Una parte por millón de CO<sub>2</sub> en la atmósfera equivale a ${M.GTC_PER_PPM} GtC, así que:</p>
      <div class="eq">${tex(String.raw`\frac{${F(M.C_GROWTH)}\ \text{GtC/yr}}{${M.GTC_PER_PPM}\ \text{GtC/ppm}} = ${F(M.PPM_PER_YR)}\ \text{ppm per year}`)}</div>
      <p><b>La figura.</b> Cada bola es ${M.C_TOKEN} GtC. En un año, ${Math.round(M.C_SOURCES / M.C_TOKEN)} entran al aire (rojo) y ${Math.round(M.C_SINKS / M.C_TOKEN)} salen de él, hacia las plantas (negro) y el océano (azul). La capa roja es lo que sobra: el aumento anual del CO<sub>2</sub> atmosférico.</p>`,
    cam: { target: [ST.carbon - 0.4, 0.8, 0], az: 8, el: 8, dist: 37 }, lit: 'added', look: {}, scene: 'carbon',
    fig: "El balance de carbono de la atmósfera",
  },
  {
    kicker: '1.5', title: "El ciclo del nitrógeno", sub: "fijación, asimilación, amonificación, nitrificación, desnitrificación",
    body: `
      <p class="lede">El ciclo del nitrógeno es el movimiento de átomos y moléculas que contienen nitrógeno entre fuentes y sumideros. Los microorganismos del suelo realizan la mayoría de sus pasos.</p>
      <p>El nitrógeno está en todas las proteínas y ácidos nucleicos. La <b>atmósfera</b>, con ${M.AIR_N2}% de N<sub>2</sub>, es por mucho el mayor reservorio, pero el triple enlace del N<sub>2</sub> es tan fuerte que las plantas y los animales no pueden usarlo. Los demás reservorios, en el suelo, el agua y los seres vivos, retienen compuestos de nitrógeno por tiempos relativamente cortos.</p>
      <p><b>La figura</b> sigue un átomo de nitrógeno (rojo) por los cinco pasos.</p>
      <ol>
        <li><b>Fijación de nitrógeno.</b> Ciertas bacterias del suelo convierten el N<sub>2</sub> atmosférico en amoniaco (NH<sub>3</sub>). Algunas viven libres en el suelo; otras viven en los nódulos de las raíces de leguminosas como el frijol y el trébol, en mutualismo. En el suelo, el amoniaco se convierte pronto en amonio (NH<sub>4</sub><sup>+</sup>), que está disponible para los seres vivos.</li>
        <li><b>Asimilación.</b> Las plantas absorben amonio o nitrato por las raíces e incorporan el nitrógeno a proteínas y ADN. Los animales lo asimilan al comer plantas u otros animales.</li>
        <li><b>Amonificación.</b> Cuando los organismos mueren o excretan desechos, los descomponedores degradan los compuestos de nitrógeno y liberan amonio al suelo.</li>
        <li><b>Nitrificación.</b> Otras bacterias del suelo convierten el amonio en nitrito (NO<sub>2</sub><sup>−</sup>) y luego en nitrato (NO<sub>3</sub><sup>−</sup>), que las plantas también absorben con facilidad.</li>
        <li><b>Desnitrificación.</b> En suelo anegado y con poco oxígeno, las bacterias convierten el nitrato de nuevo en N<sub>2</sub> (y algo de N<sub>2</sub>O), que regresa a la atmósfera.</li>
      </ol>
      <p><b>Por qué el nitrógeno limita el crecimiento.</b> La cantidad de nitrógeno aprovechable que tiene un suelo está limitada por la rapidez con que se fija. En muchos ecosistemas eso hace del nitrógeno el factor que limita la producción primaria: si se agrega, las plantas crecen más.</p>
      <p><b>Cambios humanos.</b> La industria ahora fija N<sub>2</sub> a gran escala para fabricar fertilizante (el proceso Haber–Bosch), y la quema de combustibles libera óxidos de nitrógeno. El fertilizante que escurre de los campos lleva nitrato a ríos y lagos, lo que alimenta floraciones de algas (eutrofización); en suelos muy fertilizados, la desnitrificación libera más N<sub>2</sub>O, un gas de efecto invernadero.</p>`,
    cam: { target: [ST.nitro, 0.9, 0], az: 6, el: 6, dist: 33 }, lit: 'atomN', look: {}, scene: 'nitro',
    fig: "Un átomo de nitrógeno a lo largo del ciclo",
  },
  {
    kicker: '1.6', title: "El ciclo del fósforo", sub: "un ciclo lento a través de la roca, sin fase gaseosa",
    body: `
      <p class="lede">El ciclo del fósforo es el movimiento de átomos y moléculas que contienen fósforo entre fuentes y sumideros. A diferencia del carbono y el nitrógeno, no tiene una parte atmosférica importante: el fósforo se mueve solo por la roca, el suelo, el agua y los seres vivos.</p>
      <p>Los seres vivos necesitan fósforo para el ADN y el ARN, para el ATP y para los fosfolípidos de todas las membranas celulares, y los vertebrados para los huesos y los dientes.</p>
      <p><b>La figura</b> sigue un átomo de fósforo (rojo):</p>
      <table class="data">
        <tr><th>dónde está</th><th>permanencia típica</th><th>cómo sale</th></tr>
        ${M.PSTOPS.map(s => `<tr><td>${s.name}</td><td>${s.time}</td><td>${s.step}</td></tr>`).join('')}
      </table>
      <p>Los principales reservorios son la <b>roca</b> y los <b>sedimentos oceánicos</b> que contienen minerales con fósforo. La lluvia y las raíces meteorizan la roca y liberan fosfato (PO<sub>4</sub><sup>3−</sup>) que los productores absorben. Los consumidores lo obtienen al comer; los desechos y la descomposición lo devuelven al suelo. El escurrimiento lleva fosfato a los lagos y al océano, donde se deposita en el sedimento. A lo largo de millones de años el sedimento se convierte en roca, y el levantamiento tectónico la vuelve a elevar.</p>
      <p><b>Por qué el fósforo limita el crecimiento.</b> Las rocas se meteorizan despacio, por lo que el fósforo es relativamente escaso en los ecosistemas. A menudo es el nutriente limitante de los productores, sobre todo en agua dulce y en algunos ecosistemas terrestres.</p>
      <p><b>Cambios humanos.</b> La roca fosfórica se extrae para fabricar fertilizante, y durante mucho tiempo se agregaron fosfatos a los detergentes. El escurrimiento de los campos y las aguas negras llevan fósforo a los lagos, donde era el nutriente limitante: las algas florecen, luego mueren, y su descomposición agota el oxígeno disuelto (eutrofización).</p>`,
    cam: { target: [ST.phos, 0.4, 0], az: 6, el: 6, dist: 35 }, lit: 'atomP', look: {}, scene: 'phos',
    fig: "Un átomo de fósforo a lo largo del ciclo",
  },
  {
    kicker: '1.7', title: "El ciclo hidrológico (del agua)", sub: "impulsado por el sol",
    body: `
      <p class="lede">El ciclo hidrológico es el movimiento del agua, como sólido, líquido y gas, entre fuentes y sumideros. La energía del sol lo impulsa.</p>
      <p>El sol calienta el océano y el agua se <b>evapora</b>. Las plantas toman agua del suelo y la liberan por las hojas (<b>transpiración</b>; junto con la evaporación desde la tierra, <b>evapotranspiración</b>). El vapor sube, se enfría y se <b>condensa</b> en nubes, y cae como <b>precipitación</b>. En tierra, o bien se filtra en el suelo (<b>infiltración</b>) y recarga el agua subterránea de los acuíferos, o bien corre por la superficie como <b>escurrimiento</b> hacia ríos, lagos y el mar.</p>
      <p><b>Dónde está el agua</b> (Shiklomanov, 1993):</p>
      <table class="data">
        <tr><th>reservorio</th><th>% del agua de la Tierra</th></tr>
        ${M.WSTORE.map(([n, v]) => `<tr><td>${n}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p>Los océanos son el reservorio principal. Solo ${M.FRESH}% de toda el agua es dulce, y ${M.ICE_OF_FRESH}% de esa está congelada en casquetes polares y glaciares, con la mayor parte del resto bajo tierra. Los casquetes polares y el agua subterránea son los siguientes reservorios más grandes, mucho menores que el océano.</p>
      <p><b>Los flujos anuales</b> (Trenberth y otros, 2007), en miles de km³:</p>
      <table class="data">
        <tr><th></th><th>océano</th><th>tierra</th></tr>
        <tr><td>evaporación, evapotranspiración</td><td>${WF.oceanEvap}</td><td>${WF.et}</td></tr>
        <tr><td>precipitación</td><td>${WF.oceanPrecip}</td><td>${WF.landPrecip}</td></tr>
      </table>
      <p>El océano pierde ${WF.oceanEvap} − ${WF.oceanPrecip} = ${M.W_TRANSPORT} más de lo que llueve sobre él; ese vapor es llevado por el viento hacia la tierra. La tierra recibe ${WF.landPrecip} − ${WF.et} = ${M.W_RUNOFF} más de lo que devuelve hacia arriba, y lo regresa al mar como escurrimiento y agua subterránea. El ciclo se equilibra.</p>
      <p><b>La figura.</b> Cada gota es ${M.W_TOKEN} mil km³. La mayor parte del agua que el sol eleva del océano cae directamente de vuelta sobre él; una pequeña parte es llevada tierra adentro para llover sobre la tierra.</p>`,
    cam: { target: [ST.water + 1.0, 1.2, 0], az: 8, el: 6, dist: 37 }, lit: 'sunW', look: {}, scene: 'water',
    fig: "El ciclo del agua",
  },
  {
    kicker: '1.8', title: "Productividad primaria", sub: "bruta, neta y lo que la limita",
    body: `
      <p class="lede">La <b>productividad primaria</b> es la tasa a la que los productores convierten la energía solar en compuestos orgánicos mediante la fotosíntesis. Se mide como energía (o masa) por unidad de área por unidad de tiempo, como kcal/m²/año.</p>
      <p>La <b>productividad primaria bruta</b> (PPB) es la tasa total de fotosíntesis en un área. Los productores queman parte de lo que fabrican en su propia respiración celular (R). Lo que queda, almacenado como materia vegetal nueva y disponible para los consumidores, es la <b>productividad primaria neta</b>:</p>
      <div class="eq">${tex(String.raw`\text{NPP} = \text{GPP} - R`)}</div>
      <p><b>Ejemplo</b> (hipotético). Un bosque fija ${k(M.FOREST.gpp)} g de materia vegetal por m² en un año y respira ${k(M.FOREST.r)} g de ella. PPN = ${k(M.FOREST.gpp)} − ${k(M.FOREST.r)} = ${k(M.FOREST_NPP)} g/m²/año, ${pct(M.FOREST_NPP / M.FOREST.gpp)} de la PPB. Esa es la barra apilada bajo la gráfica.</p>
      <p><b>La figura</b> ordena la PPN media por ecosistema (Whittaker, 1975):</p>
      <table class="data">
        <tr><th>ecosistema</th><th>PPN (g/m²/año)</th></tr>
        ${M.NPP.map(([n, v]) => `<tr><td>${n}</td><td>${k(v)}</td></tr>`).join('')}
      </table>
      <p>La productividad es más alta donde la luz, el agua, el calor y los nutrientes son todos abundantes: arrecifes, selvas tropicales húmedas, marismas y estuarios, donde los ríos aportan nutrientes. Los desiertos están limitados por el agua, la tundra por el frío y el océano abierto por la escasez de nutrientes. Aun así, el océano abierto cubre tanta parte del planeta que su producción total es enorme.</p>
      <p><b>La luz en el agua.</b> El agua absorbe de forma desigual los colores de la luz solar. La luz roja se absorbe en los primeros metros, mientras que la luz azul penetra más hondo, más allá de 100 m en aguas oceánicas claras, por lo que la mayoría de los productores acuáticos vive cerca de la superficie.</p>
      <p><b>Eficiencia.</b> Los productores captan solo cerca de ${M.SUN_CAPTURED}% de la luz solar que les llega; el resto se refleja, atraviesa o calienta las hojas.</p>`,
    cam: { target: [ST.npp + 0.4, 0.2, 0], az: 0, el: 2, dist: 30 }, lit: 'nppNow', look: {}, scene: 'npp',
    fig: "Productividad primaria neta por ecosistema",
  },
  {
    kicker: '1.9', title: "Niveles tróficos", sub: "las leyes de la termodinámica en una cadena alimentaria",
    body: `
      <p class="lede">Todos los ecosistemas dependen de un suministro continuo de energía, casi siempre del sol. La energía entra como luz, pasa de un organismo a otro como alimento y sale como calor.</p>
      <p>Cada paso de alimentación es un <b>nivel trófico</b>:</p>
      <table class="data">
        <tr><th>nivel</th><th>qué come</th><th>ejemplos</th></tr>
        <tr><td>productores (autótrofos)</td><td>fabrican alimento por fotosíntesis</td><td>pasto, árboles, algas</td></tr>
        <tr><td>consumidores primarios</td><td>productores</td><td>herbívoros: saltamontes, venados</td></tr>
        <tr><td>consumidores secundarios</td><td>consumidores primarios</td><td>carnívoros y omnívoros: ranas, ratones</td></tr>
        <tr><td>consumidores terciarios</td><td>consumidores secundarios</td><td>carnívoros: serpientes, halcones</td></tr>
      </table>
      <p>Los <b>descomponedores</b> (bacterias y hongos) y los <b>detritívoros</b> (lombrices de tierra, milpiés, escarabajos peloteros) se alimentan de la materia muerta y los desechos de todos los niveles.</p>
      <p><b>La primera ley de la termodinámica:</b> la energía no se crea ni se destruye, solo cambia de forma. El presupuesto de energía de un animal debe equilibrarse. <b>La segunda ley:</b> toda transformación de energía convierte parte de ella en calor, que ningún organismo puede usar para trabajar. Así, la energía fluye en un solo sentido por un ecosistema; no es cíclica.</p>
      <p><b>La figura</b> sigue el día de un saltamontes (hipotético):</p>
      <table class="data">
        <tr><th>energía</th><th>J</th></tr>
        <tr><td>comida</td><td>${H.eaten}</td></tr>
        <tr><td>eliminada como desecho (hacia los descomponedores)</td><td>${H.waste}</td></tr>
        <tr><td>usada en la respiración, perdida como calor</td><td>${H.resp}</td></tr>
        <tr><td>almacenada como crecimiento</td><td>${M.HOPPER_GROWTH}</td></tr>
      </table>
      <p>La primera ley se cumple: ${H.waste} + ${H.resp} + ${M.HOPPER_GROWTH} = ${H.eaten} J. Solo los ${M.HOPPER_GROWTH} J de crecimiento, ${pct(M.HOPPER_GROWTH / H.eaten)} de lo que se comió, quedan para un ave que se coma al saltamontes. El calor se pierde para siempre, y el desecho alimenta a los descomponedores.</p>`,
    cam: { target: [ST.budget - 0.5, 0.6, 0], az: 10, el: 10, dist: 26 }, lit: 'heatB', look: {}, scene: 'budget',
    fig: "El presupuesto de energía de un saltamontes",
  },
  {
    kicker: '1.10', title: "Flujo de energía y la regla del 10%", sub: "por qué hay pocos depredadores tope",
    body: `
      <p class="lede">La <b>regla del 10%</b> aproxima que solo alrededor del 10% de la energía de un nivel trófico pasa al siguiente. El otro 90% se usa en la respiración y se pierde como calor, o nunca se come, o sale como desechos.</p>
      <p><b>La figura.</b> Un área recibe ${k(M.SUN)} kcal de luz solar por m² al año (hipotético). Los productores captan cerca del ${M.SUN_CAPTURED}%, y cada nivel superior conserva ${pct(M.RULE)} del que tiene debajo. Cada escalón lleva unos pocos de sus organismos: muchas plantas de pasto, menos saltamontes, menos musarañas, un búho. De cada diez paquetes de energía que llegan a un nivel, nueve salen, sobre todo como calor (rojo), y uno sube al nivel superior (azul):</p>
      <table class="data">
        <tr><th>nivel</th><th>energía (kcal/m²/yr)</th></tr>
        ${M.PLEVELS.map((L, i) => `<tr><td>${L.name} (${L.eg})</td><td>${k(M.pEnergy(i))}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`E_{\text{tertiary}} = ${k(M.pEnergy(0)).replace(',', '{,}')} \times 0.1^3 = ${k(M.pEnergy(3))}\ \text{kcal/m}^2\text{/yr}`)}</div>
      <p>El nivel superior recibe el ${+(M.pEnergy(3) / M.pEnergy(0) * 100).toPrecision(2)}% de lo que almacenaron los productores y el ${+(M.pEnergy(3) / M.SUN * 100).toPrecision(2)}% de la luz solar. Por eso las cadenas tróficas rara vez tienen más de cuatro o cinco niveles, por eso los depredadores tope son pocos y recorren áreas extensas, y por eso son los primeros en sufrir cuando baja un nivel inferior.</p>
      <p><b>Pirámides.</b> Una pirámide de energía siempre se estrecha hacia arriba. Una pirámide de números o de biomasa suele hacerlo también, pero no siempre: en mar abierto la biomasa en pie del fitoplancton puede ser menor que la del zooplancton que lo come, porque el fitoplancton se reproduce muy rápido.</p>
      <p><b>Comer más abajo en la cadena trófica.</b> El grano que se da al ganado pierde cerca del 90% de su energía antes de llegar a una persona como carne de res. La misma tierra de cultivo alimenta a unas diez veces más personas cuando comen el grano directamente.</p>
      <p>La cifra del 10% es una regla empírica: las transferencias reales van desde unos pocos puntos porcentuales hasta cerca del 20%.</p>`,
    cam: { target: [ST.pyr - 0.2, -0.3, 0], az: 18, el: 18, dist: 33 }, lit: 'heatP', look: {}, scene: 'pyr',
    fig: "Una pirámide de energía",
  },
  {
    kicker: '1.11', title: "Cadenas y redes alimentarias", sub: "caminos entrelazados de energía y materia",
    body: `
      <p class="lede">Una <b>cadena alimentaria</b> muestra el flujo de energía y materia de los productores (autótrofos) a los consumidores primarios (herbívoros), y de ahí a los consumidores secundarios y terciarios (omnívoros y carnívoros).</p>
      <p>Una <b>red alimentaria</b> es un modelo de cadenas alimentarias entrelazadas: muestra el flujo de energía y materia a través de dos o más de ellas. Cada flecha apunta del que es comido al que come, en el sentido en que fluye la energía.</p>
      <p><b>La figura</b> es una red de un bosque. El camino rojo es una cadena alimentaria; la figura recorre ${M.CHAINS.length} de ellas por turnos, pero esta pequeña red contiene ${M.allChains().length} en total, desde el pasto o el roble hasta un consumidor al que aquí nada se come. Muchos organismos ocupan más de un nivel: el ratón es consumidor primario cuando come semillas y bellotas, y consumidor secundario cuando come saltamontes.</p>
      <p>Los <b>descomponedores y detritívoros</b> cumplen una función esencial. Los hongos y las bacterias (descomponedores) y las lombrices de tierra, los milpiés y otros detritívoros degradan los organismos muertos y los desechos de todos los niveles y devuelven nutrientes como el nitrógeno y el fósforo al suelo (azul), donde los productores los absorben de nuevo. La energía fluye una sola vez por la red; la materia da vueltas.</p>
      <p><b>Las redes son más robustas que las cadenas.</b> Un consumidor con varias fuentes de alimento puede cambiar cuando una disminuye. Pero eliminar una especie aun así se propaga: si las serpientes de esta red desaparecieran, los ratones podrían multiplicarse y comer más pasto y saltamontes, mientras que los halcones dependerían más de los ratones. Un efecto que baja de esta manera por los niveles es una <b>cascada trófica</b>.</p>`,
    cam: { target: [ST.web + 0.4, 0.1, 0], az: 0, el: 4, dist: 33 }, lit: 'chain', look: {}, scene: 'web',
    fig: "Una red alimentaria de un bosque",
  },
];

const Bi = s => M.BIOMES[M.biomeTour(s.c).at];
const nowN = s => M.NSTOPS[M.nAt(s.c).i], nowP = s => M.PSTOPS[M.pAt(s.c).i];
const chain = s => M.CHAINS[M.chainAt(s.c)];
const nm = key => M.FOOD.find(n => n.key === key).name.toLowerCase();
export const PLATES = {
  // 1.1
  spruce: { text: "Un abeto blanco: los insectos viven por todo él, desde las puntas de las ramas superiores hasta las ramitas sombreadas del interior, abajo. Un solo árbol ofrece varios lugares distintos donde alimentarse.", facts: () => [["altura (modelo)", `${M.SPRUCE.h} m`]] },
  ...Object.fromEntries(M.WARBLERS.map(sp => [sp.key, { text: `${sp.name}. It searches for insects mostly ${{ capemay: "en la copa del árbol, en las puntas exteriores", baybreast: "en la parte media del árbol, cerca del tronco", yellowrump: "abajo en el árbol y en el suelo" }[sp.key]}. Feeding in its own zone, it competes less with the other warblers.`, facts: () => [["zona de alimentación", `${Math.round(sp.zone[0] * 100)}–${Math.round(sp.zone[1] * 100)}% de la altura`]] }])),
  // 1.2
  ...Object.fromEntries(M.BIOMES.map(b => [b.key, { text: `${b.name}: ${b.note}.`, facts: () => [["temperatura media", `${F(b.temp, 0)} °C`], ['precipitation', `${b.precip} cm/yr`]] }])),
  place: { text: "Un lugar en el diagrama climático. Su temperatura media anual y su precipitación predicen qué bioma crece allí.", facts: s => { const p = M.biomeTour(s.c); return [['temperature', `${F(p.temp, 0)} °C`], ['precipitation', `${Math.round(p.precip)} cm/yr`], ['biome', Bi(s).name]]; } },
  // 1.3
  littoral: { text: "La zona litoral: aguas someras cerca de la orilla, donde la luz llega al fondo. Aquí crecen plantas enraizadas como los tules, que dan refugio a insectos, ranas y peces jóvenes.", facts: () => [] },
  limnetic: { text: "La zona limnética: aguas abiertas con luz suficiente para la fotosíntesis. El fitoplancton de aquí es la base de la red alimentaria del lago.", facts: () => [['depth', `0–${M.LAKE.photic} m`]] },
  profundal: { text: "La zona profunda: aguas abiertas profundas, demasiado oscuras para la fotosíntesis. Su oxígeno viene de arriba, y la descomposición puede agotarlo.", facts: () => [['depth', `${M.LAKE.photic}–${M.LAKE.depth} m`]] },
  benthic: { text: "La zona bentónica: el fondo del lago. La materia muerta cae sobre ella como lluvia y alimenta a gusanos, larvas de insectos y descomponedores.", facts: () => [] },
  light: { text: `Luz solar que entra al lago. Cada metro absorbe la misma fracción, así que la luz disminuye exponencialmente: la mitad se pierde cada ${F(M.HALF_DEPTH)} m, y queda 1% a ${M.LAKE.photic} m.`, facts: s => { const d = M.probeZ(s.c); return [["profundidad en metros", `${F(d)} m`], ["luz restante", `${F(M.light(d), d > 6 ? 1 : 0)}%`]]; } },
  // 1.4
  air: { text: "La atmósfera retiene carbono como CO₂. Es uno de los reservorios más pequeños, así que el carbono que se le agrega cada año eleva su concentración de forma medible.", facts: () => [['about', `${M.RESERVOIRS.find(r => r[0] === 'atmosphere')[1]} GtC`]] },
  added: { text: "El carbono que los sumideros no absorbieron: se queda en el aire y eleva la concentración de CO₂.", facts: s => { const u = M.cYear(s.c); return [["este año hasta ahora", `${F(M.C_GROWTH * u)} GtC`], ["por año", `${F(M.C_GROWTH)} GtC = ${F(M.PPM_PER_YR)} ppm`]]; } },
  fossil: { text: "Carbón, petróleo y gas natural: los restos de organismos enterrados hace millones de años. Quemarlos (y fabricar cemento) es la mayor fuente de carbono nuevo para el aire.", facts: () => [['source', `${C.fossil} GtC/yr`]] },
  landuse: { text: "Desmontar bosque para granjas y pueblos libera el carbono almacenado en los árboles y el suelo, por quema o por descomposición.", facts: () => [['source', `${C.landUse} GtC/yr`]] },
  plants: { text: "Las plantas terrestres absorben más CO₂ mediante la fotosíntesis del que devuelven las plantas, los animales y los descomponedores mediante la respiración: en conjunto, un sumidero.", facts: () => [['sink', `${C.land} GtC/yr`]] },
  ocean: { text: "El CO₂ se disuelve en el agua de mar, y se disuelve más a medida que sube el CO₂ del aire. El océano es el mayor reservorio activo de carbono; el CO₂ adicional también lo vuelve más ácido.", facts: () => [['sink', `${C.ocean} GtC/yr`]] },
  sediment: { text: "Las conchas de carbonato de calcio se depositan en el fondo del mar y a lo largo de millones de años se convierten en caliza, el mayor reservorio de carbono de todos y el más lento para intercambiar.", facts: () => [] },
  // 1.5
  atmN: { text: `La atmósfera es ${M.AIR_N2}% N₂, el mayor reservorio de nitrógeno. Su triple enlace lo hace inutilizable para la mayoría de la vida hasta que se fija.`, facts: () => [] },
  soilN: { text: "El suelo: aquí los microorganismos realizan la fijación, la amonificación, la nitrificación y la desnitrificación. Los compuestos permanecen en él solo poco tiempo.", facts: () => [] },
  legume: { text: "Una leguminosa. Las bacterias fijadoras de nitrógeno viven en sus nódulos radiculares: la planta les da azúcar y ellas le proveen amonio. Un mutualismo.", facts: () => [] },
  compounds: { text: "Las formas que adopta el nitrógeno: gas N₂, amoniaco NH₃, amonio NH₄⁺, los grupos amino de las proteínas, nitrito NO₂⁻ y nitrato NO₃⁻. Las plantas solo pueden usar amonio y nitrato.", facts: s => [["el átomo está en", nowN(s).name]] },
  fixation: { text: "Fijación de nitrógeno: ciertas bacterias del suelo convierten el N₂ en amoníaco, NH₃, que pronto pasa a amonio, NH₄⁺, en el suelo. Su ritmo limita cuánto nitrógeno utilizable tiene el suelo.", facts: () => [] },
  assimilation: { text: "Asimilación: las plantas absorben amonio o nitrato e incorporan el nitrógeno a proteínas y ácidos nucleicos; los animales lo asimilan al comer.", facts: () => [] },
  ammonification: { text: "Amonificación: los descomponedores degradan los organismos muertos y los desechos y liberan su nitrógeno como amonio.", facts: () => [] },
  nitrification: { text: "Nitrificación: las bacterias convierten el amonio en nitrito, NO₂⁻, y luego en nitrato, NO₃⁻.", facts: () => [] },
  denitrification: { text: "Desnitrificación: en suelo encharcado y pobre en oxígeno, las bacterias convierten el nitrato de nuevo en N₂ (y algo de N₂O), con lo que el nitrógeno regresa al aire.", facts: () => [] },
  atomN: { text: "Un átomo de nitrógeno, seguido por todo el ciclo y de vuelta al aire.", facts: s => [['now', nowN(s).name], ["siguiente paso", nowN(s).step]] },
  // 1.6
  atmP: { text: "La atmósfera no participa de manera significativa en el ciclo del fósforo: el fósforo no forma ningún gas común.", facts: () => [] },
  rock: { text: "Roca fosfatada: minerales como la apatita. Junto con los sedimentos oceánicos, es el mayor reservorio. Se meteoriza despacio, así que el fosfato se libera despacio.", facts: () => [] },
  soilP: { text: "El suelo retiene el fosfato liberado por la meteorización y la descomposición, gran parte unido con fuerza a las partículas del suelo.", facts: () => [] },
  plantP: { text: "Los productores absorben fosfato por las raíces y lo usan en el ADN, el ATP y los fosfolípidos.", facts: () => [] },
  animalP: { text: "Los consumidores obtienen fósforo al comer productores u otros consumidores, y lo devuelven en sus desechos y, cuando mueren, por medio de los descomponedores.", facts: () => [] },
  waterP: { text: "El escurrimiento arrastra fosfato a los lagos y al océano. En el agua dulce suele ser el nutriente limitante, así que un poco de más provoca floraciones de algas.", facts: () => [] },
  sedP: { text: "El fosfato se deposita en el fondo como sedimento, que en millones de años se convierte en roca sedimentaria.", facts: () => [] },
  phosphate: { text: "Ion fosfato, PO₄³⁻: un átomo de fósforo unido a cuatro oxígenos, la forma en que el fósforo se disuelve y se absorbe.", facts: () => [] },
  ...Object.fromEntries(['weathering', 'uptake', 'feeding', 'decay', 'washoff', 'sedimentation', 'burial', 'uplift'].map((key, i) => [key, { text: { weathering: "Meteorización: la lluvia, la congelación y las raíces desintegran poco a poco la roca fosfatada y liberan fosfato al suelo.", uptake: "Absorción: los productores toman el fosfato disuelto por las raíces.", feeding: "Alimentación: los consumidores incorporan fósforo con su alimento.", decay: "Desechos y descomposición: los descomponedores liberan fosfato de los desechos y de la materia muerta de vuelta al suelo.", washoff: "Escurrimiento: la lluvia lava el fosfato del suelo hacia arroyos, lagos y el mar.", sedimentation: "Sedimentación: el fosfato se asienta fuera del agua hacia el fondo.", burial: "Sepultamiento: las capas de sedimento se comprimen hasta formar roca sedimentaria a lo largo del tiempo geológico.", uplift: "Levantamiento: las fuerzas tectónicas elevan la roca sedimentaria de nuevo a la superficie, donde puede meteorizarse otra vez." }[key], facts: () => [['from', M.PSTOPS[i].name], ["escala de tiempo allí", M.PSTOPS[i].time]] }])),
  atomP: { text: "Un átomo de fósforo, seguido desde la roca por el suelo, la vida y el agua y de vuelta a la roca. Nunca entra al aire.", facts: s => [['now', nowP(s).name], ["permanencia típica", nowP(s).time], ["siguiente paso", nowP(s).step]] },
  // 1.7
  oceanW: { text: `El océano contiene el ${M.WSTORE[0][1]}% del agua de la Tierra: es el reservorio principal y la fuente principal de evaporación.`, facts: () => [['evaporation', `${WF.oceanEvap} mil km³/año`]] },
  landW: { text: "La lluvia que cae en tierra se infiltra en el suelo o escurre sobre él. El pavimento y el suelo compactado significan menos infiltración y más escurrimiento.", facts: () => [["precipitación en tierra", `${WF.landPrecip} mil km³/año`]] },
  ice: { text: `Casquetes de hielo, glaciares y nieve permanente: ${M.WSTORE[1][1]}% de toda el agua, pero ${M.ICE_OF_FRESH}% del agua dulce.`, facts: () => [] },
  aquifer: { text: "El agua subterránea llena los poros de la roca y del sedimento en los acuíferos. La infiltración la recarga; se filtra despacio hacia los ríos y el mar.", facts: () => [["proporción de toda el agua", `${M.WSTORE[2][1]}%`]] },
  treesW: { text: "Las plantas extraen agua del suelo y la liberan como vapor por las hojas: transpiración.", facts: () => [] },
  clouds: { text: "El vapor de agua se enfría al subir y se condensa en nubes, y luego cae como lluvia o nieve.", facts: () => [] },
  sunW: { text: "La luz solar calienta la superficie del océano y evapora el agua: es la energía que impulsa todo el ciclo.", facts: () => [] },
  evap: { text: "Evaporación del océano, impulsada por el sol.", facts: () => [["por año", `${WF.oceanEvap} mil km³`]] },
  precip: { text: "Precipitación: la mayor parte del agua evaporada del océano vuelve a caer directamente sobre el océano.", facts: () => [["sobre el océano", `${WF.oceanPrecip} mil km³/año`], ["en tierra", `${WF.landPrecip} mil km³/año`]] },
  transport: { text: "El vapor que el océano pierde más allá de lo que le vuelve en lluvia lo lleva el viento hacia la tierra.", facts: () => [["por año", `${M.W_TRANSPORT} mil km³`]] },
  et: { text: "Evapotranspiración: evaporación del suelo y de los lagos más la transpiración de las plantas.", facts: () => [["por año", `${WF.et} mil km³`]] },
  runoffW: { text: "El escurrimiento superficial y el flujo de agua subterránea devuelven al mar lo que la tierra recibió más allá de lo que devolvió hacia arriba.", facts: () => [["por año", `${M.W_RUNOFF} mil km³`]] },
  // 1.8
  bars: { text: "Productividad primaria neta media de cada ecosistema: la materia vegetal que se añade por metro cuadrado cada año, después de la respiración de los propios productores.", facts: () => [] },
  nppNow: { text: "El ecosistema resaltado ahora.", facts: s => { const [n, v] = M.NPP[M.nppAt(s.c)]; return [['ecosystem', n], ['NPP', `${k(v)} g/m²/yr`]]; } },
  gppSplit: { text: "El año de un bosque hipotético: de todo lo que fijó la fotosíntesis (PPB), lo que queda tras la respiración es la PPN.", facts: () => [['GPP', `${k(M.FOREST.gpp)} g/m²/yr`], ['NPP', `${k(M.FOREST_NPP)} g/m²/yr`]] },
  respiration: { text: "La respiración celular de los propios productores: energía gastada en mantenerse vivos, que nunca queda disponible para los consumidores.", facts: () => [['R', `${k(M.FOREST.r)} g/m²/yr`]] },
  // 1.9
  grassB: { text: "Pasto, un productor: captó la energía de la luz solar.", facts: () => [] },
  hopperB: { text: "Un saltamontes, un consumidor primario. Su balance de energía cuadra: lo que come es igual a lo que pierde como desechos y calor más lo que almacena.", facts: () => [['eaten', `${H.eaten} J`], ['absorbed', `${M.ASSIMILATED} J`]] },
  eaten: { text: "Energía en el pasto que come el saltamontes.", facts: () => [["por día", `${H.eaten} J`]] },
  heatB: { text: "Energía usada en la respiración celular para moverse, digerir y mantener el cuerpo en funcionamiento, que termina como calor. Por la segunda ley, no puede volver a usarse.", facts: () => [["por día", `${H.resp} J`], ["proporción del alimento", pct(H.resp / H.eaten)]] },
  waste: { text: "Energía que se come pero no se absorbe, y se expulsa como excremento. Alimenta a descomponedores y detritívoros, no al siguiente nivel.", facts: () => [["por día", `${H.waste} J`]] },
  growth: { text: "Energía almacenada como nuevo tejido corporal: la única parte que puede obtener un depredador que se coma al saltamontes.", facts: () => [["por día", `${M.HOPPER_GROWTH} J`], ["proporción del alimento", pct(M.HOPPER_GROWTH / H.eaten)]] },
  // 1.10
  ...Object.fromEntries(M.PLEVELS.map((L, i) => [L.key, { text: `${L.name} (${L.eg}). ${i ? `Reciben cerca de ${pct(M.RULE)} de la energía del nivel inferior.` : `Fijan cerca del ${M.SUN_CAPTURED}% de la luz solar que les llega.`}`, facts: () => [['energy', `${k(M.pEnergy(i))} kcal/m²/yr`]] }])),
  heatP: { text: "Cerca del 90% de la energía de cada nivel no llega al siguiente: se respira y se pierde como calor, o nunca se come, o pasa como desecho a los descomponedores.", facts: () => [["perdida por nivel", pct(1 - M.RULE)]] },
  passedP: { text: "Cerca del 10% de la energía de cada nivel se convierte en biomasa en el nivel superior.", facts: () => [["transferida por nivel", pct(M.RULE)]] },
  sunP: { text: "Luz solar que llega a la zona. Los productores captan solo una pequeña parte.", facts: () => [['sunlight', `${k(M.SUN)} kcal/m²/yr`], ['fixed', `${k(M.pEnergy(0))} kcal/m²/yr`]] },
  // 1.11
  ...Object.fromEntries(M.FOOD.map(n => [n.key, { text: {
    grass: "Pasto: un productor, que comen saltamontes, ratones y venados.", oak: "Encino: un productor; sus bellotas y hojas alimentan a ratones y venados.",
    hopper: "Saltamontes: un consumidor primario (herbívoro).", mouse: "Ratón: un omnívoro. Al comer semillas es consumidor primario; al comer saltamontes, consumidor secundario.",
    deer: "Venado: un consumidor primario. Nada en esta red lo come, así que las cadenas que pasan por él terminan allí.", snake: "Serpiente: come ratones y saltamontes; un consumidor secundario o terciario.",
    fox: "Zorro: un omnívoro que come ratones e insectos.", hawk: "Halcón: un carnívoro superior, al final de las cadenas más largas.",
    decomp: "Hongos, bacterias (descomponedores), lombrices de tierra y milpiés (detritívoros): descomponen los organismos muertos y los desechos de todos los niveles.",
    soil: "Nutrientes del suelo, como el nitrógeno y el fósforo, devueltos por los descomponedores y absorbidos de nuevo por los productores.",
  }[n.key], facts: () => n.kind === 'consumer' ? [['eats', M.EATS.filter(([, b]) => b === n.key).map(([a]) => nm(a)).join(', ')]] : [] }])),
  links: { text: "Cada flecha va del que es comido al que come: la dirección en que fluyen la energía y la materia.", facts: () => [["vínculos alimentarios", `${M.EATS.length}`]] },
  chain: { text: "Una cadena trófica: un solo camino por la red desde un productor hasta un consumidor superior.", facts: s => [['chain', chain(s).map(nm).join(' → ')], ["niveles tróficos", `${chain(s).length}`]] },
  nutrients: { text: "Los descomponedores y los detritívoros devuelven al suelo los nutrientes de la materia muerta y de los desechos, y los productores los absorben de nuevo: la materia se recicla.", facts: () => [] },
};
