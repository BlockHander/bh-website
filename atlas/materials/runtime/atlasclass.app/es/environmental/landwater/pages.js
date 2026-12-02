// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 1,000
const frac = M.frac;
const pct = x => `${Math.round(x * 100)}%`;
const H = M.HERD, FT = M.FOOT, FI = M.FISH, Y = M.YLD, I = M.IPM, R = M.RESIST, G = M.GH;
const NEED = 1000;   // m³ of water a field's roots must get, for the irrigation example
const y0 = M.YIELD[0], yN = M.YIELD[M.YIELD.length - 1];
const [beef, , poultry, tofu] = M.PROTEIN;   // by position: the food names are translated
const wellTable = h => M.table(G.well, h);

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Uso del suelo y del agua", sub: "agricultura, pesca, minería, ciudades y sostenibilidad",
    body: `
      <p class="lede">Las personas convierten la tierra y el agua en alimento, madera, metal y lugares donde vivir. Esta unidad pregunta qué cuesta cada uno de esos usos y cómo tomar lo que necesitamos sin agotarlo.</p>
      <p>La figura mide toda la demanda a la vez. La <b>huella ecológica</b> de la humanidad es de cerca de ${FT.per} hectáreas globales de tierra y agua productivas por persona, mientras que la Tierra renueva cerca de ${FT.bio}: usamos lo que renovarían ${F(M.EARTHS, 1)} Tierras. La parte más grande, cerca de ${pct(FT.carbon)}, es el bosque que haría falta para absorber nuestro dióxido de carbono (rojo).</p>
      <p>Las páginas van uso por uso: un recurso compartido sin reglas (5.1), bosques talados (5.2), agricultura (5.3 a 5.7: la Revolución Verde, labranza y fertilizante, riego, control de plagas, carne), pesca (5.8), minería (5.9) y ciudades (5.10).</p>
      <p>Luego vienen las medidas, las huellas y el rendimiento sostenible (5.11, 5.12), y los remedios: menos escurrimiento urbano, manejo integrado de plagas, agricultura sostenible, acuicultura y silvicultura sostenible (5.13 a 5.17).</p>
    `,
    cam: { target: [ST.foot + 1.4, -0.2, 0], az: 18, el: 12, dist: 38 }, lit: 'carbon', look: {}, scene: 'foot',
    fig: "La huella ecológica",
  },
  {
    kicker: '5.1', title: "La tragedia de los comunes", sub: "un recurso compartido, que cada uno usa para su beneficio privado",
    body: `
      <p class="lede">La <b>tragedia de los comunes</b> plantea que los individuos usarán un recurso compartido en su propio interés y no por el bien común, y así lo agotarán.</p>
      <p>Un <b>común</b> es un recurso que nadie posee y que cualquiera puede usar: un pastizal comunal, los peces del mar abierto, el agua subterránea bajo muchas granjas, el aire. Cada usuario recibe todo el beneficio de tomar más, pero asume solo una parte del daño, que recae sobre todos.</p>
      <p><b>La figura</b> (un pastizal hipotético). ${H.herders} ganaderos lo comparten. Con <i>n</i> vacas pastando, cada una da ${H.v0}(1 − <i>n</i>/${H.max}) litros de leche al día, ya que comparten el pasto. El pastizal en conjunto da la mayor cantidad de leche, ${k(M.total(M.BEST))} L al día, con ${M.BEST} vacas: la cima de la curva.</p>
      <p><b>Por qué pasa de ${M.BEST}.</b> Con ${M.EX_N} vacas, cada ganadero tiene ${M.EX_N / H.herders}. Si uno añade una vaca, gana toda su leche, pero cada una de sus ${M.EX_N / H.herders} vacas da ahora ${F(M.perCow(M.EX_N) - M.perCow(M.EX_N + 1), 1)} L menos:</p>
      <div class="eq">${tex(String.raw`\text{gain} = ${F(M.perCow(M.EX_N + 1), 1)} - ${M.EX_N / H.herders}(${F(M.perCow(M.EX_N) - M.perCow(M.EX_N + 1), 1)}) = ${F(M.gainToHerder(M.EX_N), 1)}\ \text{L}`)}</div>
      <p>Las otras ${M.EX_N - M.EX_N / H.herders} vacas pierden ${F((M.EX_N - M.EX_N / H.herders) * (M.perCow(M.EX_N) - M.perCow(M.EX_N + 1)), 0)} L entre todas, así que el pastizal en conjunto pierde ${F(-M.changeToAll(M.EX_N), 1)} L al día. Cada ganadero razona igual, y añadir una vaca sigue convirtiendo hasta que hay ${M.STOP}, muy por encima de ${M.BEST}, con el pasto rapado (las vacas rojas son las que pasan del mejor número).</p>
      <p><b>Comunes reales.</b> El sobrepastoreo de tierras comunales, la sobrepesca y la contaminación del aire y del agua: quien contamina se queda con el ahorro mientras todos comparten el daño. Los remedios incluyen la regulación (cuotas, permisos), la propiedad privada o comunitaria, y usuarios que acuerdan reglas y se vigilan unos a otros, como encontró Elinor Ostrom que hacen muchas comunidades.</p>
    `,
    cam: { target: [ST.commons + 0.8, -0.4, 0], az: 8, el: 18, dist: 38 }, lit: 'extra', look: {}, scene: 'commons',
    fig: "Un pastizal compartido",
  },
  {
    kicker: '5.2', title: "Tala rasa", sub: "todos los árboles de un bloque, cortados a la vez",
    body: `
      <p class="lede">La <b>tala rasa</b> quita todos los árboles de una zona a la vez. Es la manera más barata y rápida de cosechar madera, así que puede ser económicamente ventajosa, pero daña la tierra y el agua de alrededor.</p>
      <p><b>Erosión del suelo.</b> Las raíces ya no sujetan el suelo, y ningún dosel ni hojarasca frena la lluvia. El suelo se lava hacia los arroyos, donde el sedimento enturbia el agua y asfixia los huevos de peces.</p>
      <p><b>Suelo y arroyos más cálidos.</b> Sin sombra, la luz solar llega directo al suelo y al agua. El agua más cálida retiene menos oxígeno disuelto.</p>
      <p><b>Inundaciones.</b> Los árboles absorben agua y la transpiran, y el suelo del bosque la absorbe. Sin ellos, escurre más lluvia y más rápido, así que los arroyos suben más después de las tormentas. También se lixivian nutrientes: cuando el experimento de Hubbard Brook, en New Hampshire, taló una pequeña cuenca en la década de 1960, su arroyo llevó mucha más agua y nitrato que la cuenca sin talar que estaba al lado.</p>
      <p><b>Carbono y aire limpio.</b> Los bosques absorben contaminantes y almacenan carbono. Talar y quemar árboles libera su carbono como CO<sub>2</sub>, lo que contribuye al cambio climático.</p>
      <p><b>La figura.</b> Una ladera de ${M.N_TREES} árboles; se tala un bloque de ${M.N_CUT}. Con la lluvia, el suelo del bloque desnudo (rojo) se lava hacia el arroyo, mientras que el bosque de al lado resiste. Luego el bloque rebrota, lo que en un bosque real toma décadas.</p>
    `,
    cam: { target: [ST.clear, 0, 0.6], az: 4, el: 30, dist: 31 }, lit: 'erosion', look: {}, scene: 'clear',
    fig: "Una ladera talada a ras bajo la lluvia",
  },
  {
    kicker: '5.3', title: "La Revolución Verde", sub: "más grano en cada hectárea",
    body: `
      <p class="lede">La <b>Revolución Verde</b> fue un cambio hacia nuevos métodos agrícolas, desde mediados del siglo 20, para aumentar la producción de alimentos. Funcionó, con resultados tanto positivos como negativos.</p>
      <p><b>Los métodos.</b> Variedades de alto rendimiento, como el trigo de tallo corto de Norman Borlaug, cultivado primero en México y luego en India y Pakistán, que dedica más de cada planta al grano; más tarde, cultivos genéticamente modificados (OGM). Fertilizante sintético, riego y plaguicidas para alimentarlos, regarlos y protegerlos. Y la <b>mecanización</b>: tractores y cosechadoras en lugar de personas y animales.</p>
      <table class="data">
        <tr><th>año</th>${M.YIELD.map(([yr]) => `<td>${yr}</td>`).join('')}</tr>
        <tr><th>rendimiento mundial de cereales (t/ha)</th>${M.YIELD.map(([, v]) => `<td>${F(v, 2)}</td>`).join('')}</tr>
      </table>
      <p>Los rendimientos mundiales de cereales pasaron de cerca de ${F(y0[1], 2)} toneladas por hectárea en ${y0[0]} a cerca de ${F(yN[1], 2)} en ${yN[0]}, ${F(M.YIELD_X, 0)} veces más, mientras que la superficie sembrada creció mucho menos (cifras aproximadas, de la FAO).</p>
      <p><b>Positivo.</b> Más alimento de la misma tierra, así que hubo que talar menos bosque y pastizal, y la mecanización aumentó las ganancias y la eficiencia de las granjas.</p>
      <p><b>Negativo.</b> La maquinaria funciona con combustibles fósiles, y el fertilizante nitrogenado sintético se fabrica con gas natural, así que la agricultura llegó a depender de ellos. El escurrimiento de fertilizante causa eutrofización; el riego agota los acuíferos y puede salinizar el suelo; las plagas desarrollan resistencia a los plaguicidas. Los campos sembrados con una sola variedad de alto rendimiento (un <b>monocultivo</b>) pierden diversidad genética, así que una sola enfermedad puede arrasarlos.</p>
    `,
    cam: { target: [ST.green - 0.3, 0.2, 0], az: -4, el: 8, dist: 34 }, lit: 'cereal', look: {}, scene: 'green',
    fig: "Rendimiento mundial de cereales",
  },
  {
    kicker: '5.4', title: "Impactos de las prácticas agrícolas", sub: "labranza, roza-tumba-quema y fertilizante",
    body: `
      <p class="lede">Algunas prácticas agrícolas comunes dañan la tierra de la que dependen: la labranza, la agricultura de roza, tumba y quema, y el uso excesivo de fertilizante.</p>
      <p>La <b>labranza</b> mezcla y remueve el suelo para enterrar malezas y preparar el lecho de siembra. Deja el suelo suelto y desnudo, así que aumenta la erosión de la capa superficial y la pérdida de su materia orgánica, y añade polvo (partículas) al aire. En la figura, la misma lluvia arrastra mucho más suelo (rojo) del campo labrado que del campo de labranza cero, donde los residuos del cultivo del año pasado cubren el suelo.</p>
      <p>La <b>agricultura de roza, tumba y quema</b> corta y quema el bosque para despejar tierra para cultivos. La ceniza fertiliza el suelo, pero solo unos años; luego el agricultor se muda y despeja más. La quema libera CO<sub>2</sub> y otros gases de efecto invernadero y destruye el hábitat.</p>
      <p><b>Fertilizante.</b> Los fertilizantes <b>sintéticos</b> aportan nitrógeno, fósforo y potasio en formas que las plantas pueden absorber de inmediato, pero ninguna materia orgánica. Los fertilizantes <b>orgánicos</b>, como el estiércol y la composta, añaden materia orgánica y liberan sus nutrientes despacio. Lo que el cultivo no absorbe puede salir del campo.</p>
      <p><b>La figura.</b> Se esparcen ${M.FERT.applied} kg de nitrógeno por hectárea (un campo hipotético); el cultivo absorbe cerca de la mitad, ${M.N_UPTAKE} kg (negro). El nitrato es muy soluble y las partículas del suelo no lo retienen, así que gran parte de los otros ${M.N_LOST} kg se lixivia hacia el agua subterránea o escurre (rojo), donde puede contaminar el agua potable y causar eutrofización. El fosfato se adhiere a las partículas del suelo, así que sale con el suelo erosionado.</p>
    `,
    cam: { target: [ST.till, -0.6, 0], az: 8, el: 24, dist: 29 }, lit: 'soilloss', look: {}, scene: 'till',
    fig: "Campos labrados y sin labrar",
  },
  {
    kicker: '5.5', title: "Métodos de riego", sub: "cerca del 70% del agua dulce que usan las personas se destina a la agricultura",
    body: `
      <p class="lede">A escala global, aproximadamente ${pct(M.AG_SHARE)} del consumo humano de agua dulce se usa en la agricultura, sobre todo para regar cultivos. La forma en que el agua llega al campo decide cuánta se desperdicia.</p>
      <table class="data">
        <tr><th>método</th><th>cómo</th><th>perdida por evaporación y escurrimiento</th></tr>
        ${M.IRRIG.map(m => `<tr><td>${m.name}</td><td>${m.how}</td><td>cerca de ${pct(m.lost)}</td></tr>`).join('')}
      </table>
      <p>El riego por <b>surcos</b> es barato pero pierde cerca de un tercio de su agua. El riego por <b>inundación</b> puede anegar el suelo. Los sistemas de <b>aspersión</b> pierden menos, pero cuestan más y necesitan energía para bombear. El riego por <b>goteo</b> es el más eficiente, pero su costo hace que se use menos.</p>
      <p><b>Ejemplo.</b> Las raíces de un campo necesitan ${k(NEED)} m³ de agua. El agricultor debe aplicar ${k(NEED)}/(1 − proporción perdida): ${M.IRRIG.map(m => `${m.name.toLowerCase()} ${k(Math.round(NEED / (1 - m.lost)))} m³`).join(', ')}.</p>
      <p><b>Anegamiento</b>: demasiada agua empapa el campo, el nivel freático sube y las raíces, privadas de aire, no pueden absorber agua. <b>Salinización</b>: el agua de riego lleva sales disueltas y, cuando se evapora, las sales se quedan; con los años el suelo se vuelve tóxico para las plantas. El riego por goteo y el lavado del suelo con agua dulce pueden evitarla.</p>
      <p>Los <b>acuíferos</b> pueden agotarse gravemente cuando se bombean para riego más rápido de lo que se rellenan, como ha ocurrido con el acuífero Ogallala, bajo las Grandes Planicies de EE. UU.</p>
    `,
    cam: { target: [ST.irrig, 0.1, 0], az: 0, el: 24, dist: 35 }, lit: 'drip', look: {}, scene: 'irrig',
    fig: "Cuatro formas de regar",
  },
  {
    kicker: '5.6', title: "Métodos de control de plagas", sub: "plaguicidas, resistencia y cultivos modificados",
    body: `
      <p class="lede">El control de plagas disminuye el daño de las plagas a los cultivos y aumenta los rendimientos. Sus herramientas comunes son químicas: herbicidas, fungicidas, rodenticidas e insecticidas, que en conjunto se llaman plaguicidas.</p>
      <p><b>Resistencia.</b> Un plaguicida es un poderoso agente de selección. Unos pocos individuos de una población de plaga tienen un rasgo heredable que les permite sobrevivirlo. Viven, se reproducen y transmiten el rasgo, así que tras unas pocas generaciones el plaguicida casi no funciona. (Como las personas imponen la selección, es una forma de selección artificial.) Los agricultores entonces rocían más o cambian a un químico nuevo.</p>
      <p><b>La figura</b> (hipotética). ${pct(R.p0)} de los insectos empiezan siendo resistentes. Cada rociado mata ${pct(1 - R.sS)} de los insectos susceptibles pero solo ${pct(1 - R.sR)} de los resistentes, y los sobrevivientes se reproducen hasta volver al mismo número. La proporción resistente después de un rociado es</p>
      <div class="eq">${tex(String.raw`p' = \frac{${R.sR}\,p}{${R.sR}\,p + ${R.sS}(1-p)}`)}</div>
      <div class="eq">${tex(String.raw`p' = \frac{${R.sR}(${R.p0})}{${R.sR}(${R.p0}) + ${R.sS}(${1 - R.p0})} = ${F(M.pGen(1), 3)}`)}</div>
      <p>así que sube de ${pct(R.p0)} a ${F(100 * M.pGen(1), 0)}%, ${F(100 * M.pGen(2), 0)}% y ${F(100 * M.pGen(3), 0)}% en tres generaciones.</p>
      <p><b>Daño más allá de la plaga.</b> Los plaguicidas pueden matar especies que no son el objetivo, como los polinizadores y los depredadores que comían la plaga, y pueden escurrir al agua.</p>
      <p>Los <b>cultivos modificados genéticamente</b> pueden hacerse más resistentes a plagas y enfermedades: el maíz y el algodón Bt producen una proteína tóxica para ciertos insectos, y los cultivos tolerantes a herbicidas sobreviven al rociado que mata las malezas. Pero sembrar la misma variedad modificada en todas partes reduce la diversidad genética del cultivo, y el uso intensivo de un solo herbicida ha seleccionado malezas resistentes.</p>
    `,
    cam: { target: [ST.pests + 1, -0.4, 0], az: 4, el: 16, dist: 34 }, lit: 'resistant', look: {}, scene: 'pests',
    fig: "Selección de la resistencia",
  },
  {
    kicker: '5.7', title: "Métodos de producción de carne", sub: "corrales de engorda y CAFO, pastoreo rotativo y de libre pastoreo",
    body: `
      <p class="lede">La carne se produce en corrales de engorda y en <b>operaciones de alimentación animal concentrada (CAFO)</b>, y en sistemas basados en pastizales como el <b>pastoreo rotativo</b> y el <b>pastoreo libre</b>.</p>
      <p>Las <b>CAFO</b> mantienen a los animales en espacios confinados y los alimentan con dietas a base de grano y soya. Pueden ser más eficientes económicamente, lo que reduce los costos para los consumidores. Pero concentran el estiércol: el estiércol de una CAFO puede contaminar los cuerpos de agua cercanos si no se maneja bien. Y el uso rutinario de antibióticos en las CAFO puede contribuir al riesgo global de resistencia a los antibióticos.</p>
      <p>Los sistemas de <b>libre pastoreo o basados en pastizales</b> permiten que los animales se alimenten de pasto o forraje la mayor parte de su vida. Su estiércol aporta nutrientes al suelo del pastizal, pero el escurrimiento y la erosión siguen siendo riesgos si los animales se mantienen a alta densidad. El pastoreo rotativo puede hacer más sostenibles estos sistemas. Necesitan más tierra, lo que eleva los costos para los consumidores, y no todos los sistemas de libre pastoreo están libres de antibióticos.</p>
      <p><b>La carne y los recursos.</b> La producción de carne necesita más tierra, agua y energía por gramo de proteína que los alimentos vegetales, y añade contaminación por nutrientes y gases de efecto invernadero como el metano (de la digestión de los rumiantes y del estiércol). Sus impactos varían con el tipo de ganado y las prácticas usadas:</p>
      <table class="data">
        <tr><th>por cada 100 g de proteína</th><th>tierra (m²)</th><th>gases de efecto invernadero (kg de CO<sub>2</sub> eq)</th></tr>
        ${M.PROTEIN.map(p => `<tr><td>${p.food}</td><td>${p.land}</td><td>${p.ghg}</td></tr>`).join('')}
      </table>
      <p>(Medianas globales, Poore y Nemecek, 2018.) La carne de res de un hato de carne necesita cerca de ${Math.round(beef.land / poultry.land)} veces la tierra del pollo y ${Math.round(beef.land / tofu.land)} veces la del tofu para la misma proteína.</p>
    `,
    cam: { target: [ST.cafo, -0.2, 0.6], az: 6, el: 32, dist: 34 }, lit: 'manure', look: {}, scene: 'cafo',
    fig: "Una CAFO y un pastizal",
  },
  {
    kicker: '5.7', title: "Sobrepastoreo y desertificación", sub: "más animales de los que el pasto puede reponer",
    body: `
      <p class="lede">El <b>sobrepastoreo</b> ocurre cuando la población de ganado supera la capacidad de la tierra para regenerar su vegetación.</p>
      <p>Reduce la cobertura vegetal, y el suelo desnudo se erosiona y se pisotea hasta compactarse; las tres cosas reducen la fertilidad del suelo. El sobrepastoreo también reduce la biodiversidad y baja el carbono almacenado en las plantas y en el suelo.</p>
      <p><b>Desertificación.</b> En regiones áridas y semiáridas, el sobrepastoreo puede llevar a la <b>desertificación</b>: la tierra productiva se degrada hasta parecerse a un desierto, incapaz de sostener mucha vida vegetal. Los esfuerzos de restauración, la conservación del suelo y mejores prácticas de pastoreo pueden frenarla o revertirla.</p>
      <p><b>La figura.</b> A la izquierda, ${M.GRAZE.n} animales pastan un pastizal sin descanso. El pasto se come más rápido de lo que rebrota, el suelo queda desnudo y el viento y el agua se lo llevan (rojo); el pasto solo vuelve cuando se saca al rebaño. A la derecha, los mismos ${M.GRAZE.n} animales se pasan por ${M.GRAZE.paddocks} potreros por turnos, una cuarta parte del tiempo en cada uno: cada potrero se pastorea hasta la mitad y luego descansa el triple de tiempo mientras rebrota. Eso es <b>pastoreo rotativo</b>, que puede prevenir o minimizar el daño.</p>
      <p><b>Comer menos carne</b>, sobre todo de rumiantes como el ganado vacuno y las ovejas, puede reducir las emisiones de CO<sub>2</sub> y N<sub>2</sub>O, conservar agua dulce y disminuir la dependencia de antibióticos y hormonas de crecimiento. Un mejor alimento y la agricultura de precisión también pueden reducir los impactos. Qué tan grandes son estos beneficios depende de los métodos de producción y de cómo se maneje después la tierra que ya no se usa para el ganado.</p>
    `,
    cam: { target: [ST.graze, -1, 0.2], az: 0, el: 40, dist: 30 }, lit: 'dust', look: {}, scene: 'graze',
    fig: "Pastoreo continuo y rotativo",
  },
  {
    kicker: '5.8', title: "Impactos de la sobrepesca", sub: "capturar peces más rápido de lo que se reproducen",
    body: `
      <p class="lede">La sobrepesca ha vuelto extremadamente escasas algunas especies de peces. Eso reduce la biodiversidad de los sistemas acuáticos y perjudica a las personas que dependen de la pesca para alimentarse y obtener ingresos.</p>
      <p><b>¿Cuánto se puede capturar?</b> Una población de peces se regenera más rápido cuando está cerca de la mitad de su capacidad de carga. La mayor captura que puede sostener año tras año es su <b>rendimiento máximo sostenible</b> (RMS). Para un crecimiento logístico con tasa <i>r</i> y capacidad de carga <i>K</i>:</p>
      <div class="eq">${tex(String.raw`\text{MSY} = \frac{rK}{4} = \frac{${FI.r} \times ${k(FI.K)}}{4} = ${M.MSY}\ \text{thousand t per year}`)}</div>
      <p><b>La figura</b> (una pesquería hipotética). La flota captura ${FI.H} miles de toneladas al año, más de las ${M.MSY} que el stock puede reponer. El stock disminuye, lo que frena aún más su regeneración, y colapsa: en el año ${Math.round(M.BAN)} ha bajado a ${FI.low} miles de toneladas, una décima parte de su capacidad, y se suspende la pesca. Bajo la veda, este stock se recupera en unos ${Math.round(FI.years - M.BAN)} años.</p>
      <p>Los colapsos reales suelen tardar más en sanar. Canadá cerró la pesquería de bacalao del norte frente a Terranova en 1992, lo que dejó sin trabajo a decenas de miles de personas; décadas después, el bacalao sigue muy por debajo de su abundancia anterior.</p>
      <p><b>Más daños.</b> La <b>captura incidental</b>, los peces no deseados, tortugas, delfines y aves marinas atrapados en las redes, muere y se arroja de vuelta. Las redes de arrastre de fondo raspan el hábitat del fondo marino. A medida que se agotan los grandes peces depredadores, las flotas pasan a especies más pequeñas, más abajo en la red alimentaria.</p>
      <p>Entre los <b>remedios</b> están los límites de captura fijados por debajo del RMS, las áreas marinas protegidas donde no se permite pescar y los artes de pesca que dejan escapar la captura incidental.</p>`,
    cam: { target: [ST.fish - 0.8, -0.3, 0], az: -6, el: 8, dist: 35 }, lit: 'catch', look: {}, scene: 'fish',
    fig: "Una pesquería que colapsa",
  },
  {
    kicker: '5.9', title: "Impactos de la minería", sub: "sobrecarga, menas de menor ley y drenaje ácido",
    body: `
      <p class="lede">A medida que se agotan las menas más accesibles, la minería recurre a menas de menor ley. Llegar a ellas requiere más energía, agua y excavación, por lo que genera más residuos y contaminación.</p>
      <p><b>Ley de la mena.</b> Con una ley de ${pct(M.ORE.gradeOld)} de metal, ${M.rockPer(M.ORE.gradeOld)} toneladas de mena dan una tonelada de metal; con ${F(100 * M.ORE.grade, 1)}%, se necesitan ${M.rockPer(M.ORE.grade)} toneladas, cuatro veces más roca que excavar, triturar y desechar, sin contar la sobrecarga que hay encima.</p>
      <p>La <b>minería a cielo abierto</b> retira grandes cantidades de suelo y roca, la <b>sobrecarga</b>, para llegar a la mena que hay debajo. En la <b>minería por franjas</b>, el método de la figura, se excava una franja larga a la vez y su sobrecarga se vierte en el foso que dejó la franja anterior. Elimina la vegetación, por lo que el terreno se erosiona con facilidad. La <b>remoción de cimas de montañas</b> vuela la cima de una montaña para llegar a las vetas de carbón y arroja la roca a los valles de abajo. Las minas de <b>tajo abierto</b> excavan un foso cada vez más ancho.</p>
      <p>La <b>minería subterránea</b> llega a las menas profundas por medio de pozos y túneles. Perturba menos terreno, pero es más cara y más peligrosa para los mineros: derrumbes, explosiones de metano y enfermedades pulmonares por el polvo.</p>
      <p><b>Residuos.</b> Los <b>jales</b> son la roca triturada que queda una vez extraída la mena; la <b>escoria</b> es lo que queda después de la fundición. La lluvia que pasa por la roca expuesta y los desechos que contienen minerales de sulfuro forma ácido sulfúrico, que disuelve metales: el <b>drenaje ácido de mina</b> (en rojo), que puede volver los arroyos demasiado ácidos y tóxicos para la vida.</p>
      <p>La <b>restauración</b> recupera el terreno minado: se rellenan los fosos, se nivela el terreno, se devuelve el suelo superficial y se replanta la zona.</p>`,
    cam: { target: [ST.mine - 1.4, -0.4, 0], az: 18, el: 22, dist: 31 }, lit: 'ore', look: {}, scene: 'mine',
    fig: "Una mina por franjas",
  },
  {
    kicker: '5.10', title: "Impactos de la urbanización", sub: "agua, carbono y expansión urbana",
    body: `
      <p class="lede">La urbanización cambia el terreno y los ciclos que lo recorren: puede agotar recursos, altera el ciclo del agua y agrega carbono a la atmósfera.</p>
      <p><b>Intrusión salina.</b> Cerca de la costa, el agua subterránea dulce flota sobre el agua de mar, más densa. Como el agua de mar tiene ${G.rhoS} g/cm³ y el agua dulce ${G.rhoF}, el agua dulce llega ${Math.round(M.GH_RATIO)} veces más profundo bajo el nivel del mar de lo que el nivel freático se eleva sobre él (<i>h</i>, la altura del nivel freático; <i>d</i>, la profundidad del agua salada):</p>
      <div class="eq">${tex(String.raw`d = \frac{${G.rhoF}}{${G.rhoS} - ${G.rhoF}}\,h = ${Math.round(M.GH_RATIO)}h`)}</div>
      <p><b>La figura.</b> El pozo de una ciudad extrae agua de ${G.wellDepth} m bajo el nivel del mar. Mientras el nivel freático en el pozo está ${F(wellTable(G.hHi), 1)} m sobre el nivel del mar, el agua dulce llega ${Math.round(M.iface(G.well, G.hHi))} m hacia abajo. A medida que el bombeo lo baja a ${F(wellTable(G.hLo), 1)} m, el agua salada sube a ${Math.round(M.iface(G.well, G.hLo))} m y el pozo la atrae (en rojo). Por cada metro que baja el nivel freático, el agua salada sube ${Math.round(M.GH_RATIO)} m.</p>
      <p>Las <b>superficies impermeables</b>, superficies hechas por el ser humano como calles, edificios, banquetas y estacionamientos, no dejan que el agua llegue al suelo. Menos lluvia recarga el agua subterránea y más escurre, más rápido, por lo que las inundaciones llegan más alto (5.13).</p>
      <p><b>Carbono.</b> Mediante la quema de combustibles fósiles y los rellenos sanitarios, que emiten metano, la urbanización aumenta el CO<sub>2</sub> y otros gases de efecto invernadero en la atmósfera.</p>
      <p>La <b>expansión urbana</b> es el desplazamiento de la población de ciudades densas a suburbios de baja densidad que se extienden sobre el medio rural. Reemplaza tierras de cultivo y hábitat, y los largos trayectos en auto queman más combustible.</p>`,
    cam: { target: [ST.urban + 0.6, 0.6, 0], az: -2, el: 4, dist: 31 }, lit: 'salt', look: {}, scene: 'urban',
    fig: "Intrusión salina bajo una ciudad",
  },
  {
    kicker: '5.11', title: "Huellas ecológicas", sub: "la tierra y el agua que se necesitan para sostener un modo de vida",
    body: `
      <p class="lede">Una <b>huella ecológica</b> compara los recursos que demanda un individuo o una sociedad, y los residuos que produce, con lo que el ambiente puede ofrecer.</p>
      <p>Se mide como el área de tierra y agua biológicamente productivas que se necesita, en <b>hectáreas globales</b> (hectáreas con la productividad promedio mundial): tierras de cultivo para alimentos y fibras, pastizales, bosque para madera, zonas de pesca, terreno bajo edificios y caminos, y el bosque que haría falta para absorber el CO<sub>2</sub> de la quema de combustibles fósiles. La <b>biocapacidad</b> es el área que realmente está disponible.</p>
      <p><b>La figura.</b> La huella promedio mundial es de unas ${FT.per} hectáreas globales por persona; la biocapacidad es de unas ${FT.bio}. Así que la humanidad usa</p>
      <div class="eq">${tex(String.raw`\frac{${FT.per}}{${FT.bio}} = ${F(M.EARTHS, 2)}\ \text{Earths}`)}</div>
      <p>La diferencia se cubre agotando existencias: sobrepesca, tala de bosques más rápido de lo que se regeneran y acumulación de CO<sub>2</sub> en el aire. En el anillo, la renovación del año se agota el día ${tex(String.raw`365 \times \frac{${FT.bio}}{${FT.per}} \approx ${M.OVERSHOOT_DAY}`)}, a finales de julio (Día de la Sobrecapacidad de la Tierra; la Global Footprint Network lo fijó el 1 de agosto en 2024).</p>
      <p>La parte más grande, cerca de ${pct(FT.carbon)}, es carbono. Una <b>huella de carbono</b> cuenta solo las emisiones de gases de efecto invernadero, en toneladas de CO<sub>2</sub> equivalente. Las huellas difieren mucho: una persona de un país de ingresos altos suele tener una huella varias veces mayor que la de una persona de un país de ingresos bajos.</p>`,
    cam: { target: [ST.foot + 1.4, -0.2, 0], az: -4, el: 8, dist: 35 }, lit: 'year', look: {}, scene: 'foot',
    fig: "Huella y biocapacidad",
  },
  {
    kicker: '5.12', title: "Introducción a la sostenibilidad", sub: "usar los recursos sin agotarlos",
    body: `
      <p class="lede">La <b>sostenibilidad</b> significa que las personas vivan en la Tierra y usen sus recursos sin agotarlos para las generaciones futuras.</p>
      <p>El <b>rendimiento sostenible</b> es la cantidad de un recurso renovable que se puede extraer sin reducir el suministro disponible: no más de lo que se regenera. Los peces de un lago, la madera de un bosque, el agua de un acuífero son cada uno un stock, que se llena por regeneración o recarga y se vacía con lo que tomamos.</p>
      <p><b>La figura</b> (hipotética). El stock se regenera en ${Y.R} unidades al año (azul). La cosecha (roja) oscila entre ${Y.R * (1 - Y.swing)} y ${Y.R * (1 + Y.swing)} al año. Mientras la cosecha está por encima de ${Y.R}, el stock disminuye, de ${Y.L0} a ${Math.round(M.stock(Y.run / 2))}; mientras está por debajo, el stock se rellena. En promedio durante el ciclo, la cosecha es igual a la regeneración, así que el stock dura. Si se toma más de ${Y.R} cada año, disminuye sin fin.</p>
      <p>(En un stock vivo, la propia regeneración depende del tamaño del stock: el rendimiento máximo sostenible de 5.8 es la mayor captura que una población de peces puede reponer.)</p>
      <p>Los <b>indicadores ambientales</b> muestran si vamos por un camino sostenible:</p>
      <table class="data">
        <tr><th>indicador</th><th>qué muestra</th></tr>
        <tr><td>diversidad biológica</td><td>la diversidad genética, de especies y de ecosistemas, y las tasas de extinción</td></tr>
        <tr><td>producción de alimentos</td><td>si la tierra, el agua y el suelo pueden seguir alimentando a una población creciente</td></tr>
        <tr><td>temperatura y CO<sub>2</sub></td><td>la temperatura superficial media global y la concentración atmosférica de CO<sub>2</sub></td></tr>
        <tr><td>población humana</td><td>cuántas personas deben sostener los recursos</td></tr>
        <tr><td>agotamiento de recursos</td><td>qué tan rápido se agotan existencias como los combustibles fósiles, los minerales, los bosques y los acuíferos</td></tr>
      </table>`,
    cam: { target: [ST.yield + 0.3, -0.6, 0], az: -4, el: 10, dist: 29 }, lit: 'harvest', look: {}, scene: 'yield',
    fig: "Un stock y sus flujos",
  },
  {
    kicker: '5.13', title: "Métodos para reducir el escurrimiento urbano", sub: "dejar que la lluvia se infiltre donde cae",
    body: `
      <p class="lede">Pavimentar un paisaje convierte la lluvia que se habría infiltrado en escurrimiento. Más agua llega a los arroyos, más rápido, arrastrando aceite, metales, fertilizante y basura, y menos recarga el agua subterránea.</p>
      <table class="data">
        <tr><th>superficie</th><th>evapo&shy;transpiración</th><th>escurrimiento</th><th>infiltración somera</th><th>infiltración profunda</th></tr>
        ${M.COVER.map(c => `<tr><td>${c.name}</td><td>${c.et}%</td><td>${c.run}%</td><td>${c.shallow}%</td><td>${c.deep}%</td></tr>`).join('')}
      </table>
      <p>(Proporciones típicas de la lluvia, del Grupo de Trabajo Interagencial Federal de EE. UU. para la Restauración de Arroyos, 1998.) De la cobertura natural a una ciudad mayormente pavimentada, el escurrimiento sube de ${M.COVER[0].run}% a ${M.COVER[3].run}%, ${F(M.COVER[3].run / M.COVER[0].run, 1)} veces más, y la infiltración baja de ${M.COVER[0].shallow + M.COVER[0].deep}% a ${M.COVER[3].shallow + M.COVER[3].deep}%. En la figura cada gota es 5% de la lluvia.</p>
      <p><b>Aumentar la infiltración.</b></p>
      <ul>
        <li><b>Pavimento permeable</b>, asfalto poroso, concreto o adoquines que dejan pasar el agua al suelo que hay debajo.</li>
        <li><b>Plantar árboles</b> y otra vegetación, cuyas raíces abren el suelo y cuyas hojas interceptan la lluvia y la transpiran; los jardines de lluvia y los techos verdes hacen lo mismo a pequeña escala.</li>
        <li><b>Más transporte público</b>, para que se necesiten menos calles y estacionamientos.</li>
        <li><b>Construir hacia arriba, no hacia los lados</b>: los edificios más altos alojan a más personas en menos terreno pavimentado.</li>
      </ul>`,
    cam: { target: [ST.runoff, -0.8, 0], az: 14, el: 16, dist: 35 }, lit: 'runoff', look: {}, scene: 'runoff',
    fig: "A dónde va la lluvia",
  },
  {
    kicker: '5.14', title: "Manejo integrado de plagas", sub: "muchos métodos, y los químicos al final",
    body: `
      <p class="lede">El <b>manejo integrado de plagas (MIP)</b> combina métodos para controlar de manera eficaz las especies plaga y reducir al mínimo la perturbación del ambiente.</p>
      <p><b>Los métodos.</b> El <b>biocontrol</b>, que consiste en liberar depredadores, parásitos o enfermedades naturales de una plaga. El <b>cultivo intercalado</b>, que consiste en cultivar dos o más cultivos juntos para que la plaga encuentre menos de su hospedero y el cultivo adicional dé refugio a los depredadores. La <b>rotación de cultivos</b>, que cambia el cultivo cada temporada para que las plagas que dependen de un solo cultivo desaparezcan. Y el monitoreo: los agricultores inspeccionan sus campos y actúan solo cuando una plaga llega a un <b>umbral de acción</b>, el nivel en el que el daño costaría más que el control. Los plaguicidas se dejan como último recurso, usados en cantidades pequeñas y dirigidas.</p>
      <p><b>La figura</b> (hipotética). Los pulgones se multiplican en un cultivo. Si se les deja solos, llegarían a ${I.K} por planta (curva gris). La inspección los detecta en el umbral de ${I.thr} el día ${Math.round(M.T_THR)}; se liberan catarinas (azul), y los pulgones disminuyen a ${Math.round(M.aphids(I.days))} por planta para el día ${I.days}, sin rociar ningún insecticida.</p>
      <p><b>Beneficios.</b> El MIP reduce los riesgos que los plaguicidas representan para la fauna silvestre, los suministros de agua y la salud humana, y frena la evolución de la resistencia (5.6), pues menos plagas están expuestas a un mismo químico.</p>
      <p><b>Desventajas.</b> Puede ser complejo y costoso: requiere conocer cada plaga, tiempo dedicado a la inspección y paciencia mientras los depredadores trabajan.</p>`,
    cam: { target: [ST.ipm, -0.4, 0], az: -4, el: 6, dist: 32 }, lit: 'ladybugs', look: {}, scene: 'ipm',
    fig: "Los pulgones y sus depredadores",
  },
  {
    kicker: '5.15', title: "Agricultura sostenible", sub: "conservar el suelo y su fertilidad",
    body: `
      <p class="lede">La agricultura sostenible produce alimentos sin degradar el suelo, el agua y la biodiversidad de los que dependen las cosechas futuras. Su primera tarea es la <b>conservación del suelo</b>: el suelo superficial se forma a lo largo de siglos y puede perderse en unas cuantas tormentas.</p>
      <table class="data">
        <tr><th>método</th><th>cómo sujeta el suelo</th></tr>
        <tr><td>arado en contorno</td><td>surcos trazados de través en la pendiente, siguiendo sus curvas de nivel, de modo que cada surco atrapa el agua en lugar de canalizarla cuesta abajo</td></tr>
        <tr><td>terrazas</td><td>escalones planos cortados en una pendiente empinada: el agua se detiene en cada escalón y se infiltra</td></tr>
        <tr><td>cortavientos</td><td>hileras de árboles que frenan el viento a lo largo de un campo, de modo que se pierde menos suelo arrastrado por el viento</td></tr>
        <tr><td>cultivos perennes</td><td>plantas que viven años, de modo que sus raíces sujetan el suelo y no se ara cada temporada</td></tr>
        <tr><td>agricultura sin labranza</td><td>semilla sembrada a través de los residuos del año anterior, que cubren y protegen el suelo</td></tr>
        <tr><td>cultivo en franjas</td><td>un cultivo en hileras alternado con un cultivo de cobertura de crecimiento denso que atrapa lo que arrastra el agua de la franja desnuda</td></tr>
      </table>
      <p><b>La figura.</b> La misma tormenta en dos pendientes. Las hileras que corren directamente cuesta abajo convierten cada surco en un canal, y el suelo (rojo) se arrastra hasta el fondo; las terrazas retienen el agua en cada escalón.</p>
      <p><b>Fertilidad del suelo.</b> La <b>rotación de cultivos</b> alterna cultivos para que ningún nutriente se agote año tras año; las leguminosas en la rotación aportan nitrógeno por medio de las bacterias de sus nódulos radiculares. El <b>abono verde</b> es un cultivo de cobertura que se incorpora al suelo con el arado para agregar materia orgánica y nutrientes. La <b>caliza</b> (carbonato de calcio) neutraliza el suelo ácido para que los nutrientes queden disponibles para los cultivos.</p>
      <p>El <b>pastoreo rotativo</b> mueve al ganado con regularidad entre potreros para que ninguna zona se sobrepastoree (5.7).</p>`,
    cam: { target: [ST.terrace, -0.8, 0], az: 30, el: 22, dist: 26 }, lit: 'washoff', look: {}, scene: 'terrace',
    fig: "Terrazas e hileras cuesta abajo",
  },
  {
    kicker: '5.16', title: "Acuicultura", sub: "criar peces y mariscos en encierros",
    body: `
      <p class="lede">La <b>acuicultura</b> es el cultivo de peces, mariscos y plantas acuáticas en estanques, tanques o corrales flotantes. En ${M.AQUA.year} produjo ${pct(M.AQUA.share)} de los animales acuáticos del mundo, más que la captura silvestre por primera vez (FAO, 2024).</p>
      <p><b>Por qué se ha expandido.</b> Es muy eficiente para producir alimentos, necesita solo áreas pequeñas de agua y usa poco combustible en comparación con las flotas pesqueras. También puede aliviar la presión sobre las poblaciones silvestres sobrepescadas.</p>
      <p><b>Sus problemas.</b></p>
      <ul>
        <li><b>Desechos.</b> El alimento no consumido, las excreciones y los medicamentos salen de los corrales abiertos (en rojo) y agregan nutrientes que pueden causar eutrofización; las aguas residuales de la acuicultura pueden contaminar el agua circundante.</li>
        <li><b>Escapes.</b> Los peces de criadero que escapan pueden competir o cruzarse con los peces silvestres, debilitando las adaptaciones de la población silvestre.</li>
        <li><b>Enfermedades.</b> Los peces mantenidos en alta densidad contraen enfermedades y parásitos con más frecuencia, y estos pueden propagarse a los peces silvestres que nadan cerca (en azul).</li>
      </ul>
      <p>A las especies carnívoras como el salmón también se les alimenta con harina de pescado hecha de peces capturados en el medio silvestre. Los tanques cerrados que tratan y recirculan su agua evitan la mayoría de estos problemas, a un costo mayor.</p>`,
    cam: { target: [ST.aqua, -0.9, 0], az: 6, el: 22, dist: 29 }, lit: 'escapee', look: {}, scene: 'aqua',
    fig: "Un corral flotante en una bahía",
  },
  {
    kicker: '5.17', title: "Silvicultura sostenible", sub: "aprovechar un bosque sin perderlo",
    body: `
      <p class="lede">Los bosques pueden aprovecharse de manera sostenible: tomando no más madera de la que vuelve a crecer y protegiendo el suelo, el agua y la fauna silvestre que dependen de ellos.</p>
      <p>La <b>silvicultura ecológicamente sostenible</b> mantiene el bosque en pie. En la <b>tala selectiva</b> solo se retiran algunos árboles, por lo general los maduros, unos pocos a la vez, de modo que el dosel, las raíces y el hábitat permanecen. Se dejan franjas de amortiguamiento de árboles sin cortar a lo largo de los arroyos.</p>
      <p><b>La figura</b> (hipotética). Un rodal de ${M.STAND.n} árboles de edades mixtas. Cada árbol se corta cuando madura (en rojo) y en su lugar se planta una plántula; como las edades están distribuidas uniformemente, se cortan unos pocos árboles a la vez y el bosque nunca desaparece.</p>
      <p>La <b>reforestación</b> vuelve a plantar árboles donde el bosque ha sido talado o quemado. Usar y comprar <b>productos de madera reciclada</b> reduce la demanda de madera nueva.</p>
      <p>Los <b>patógenos y los insectos</b> se controlan con el manejo integrado de plagas (5.14) y retirando los árboles afectados antes de que el brote se propague.</p>
      <p>Las <b>quemas prescritas</b> provocan pequeños incendios en condiciones controladas para eliminar las hojas muertas, ramas y maleza que se acumulan en el suelo del bosque. Con menos combustible, los incendios naturales son menos frecuentes y menos severos; muchos bosques, y algunas especies, dependen del fuego para renovarse.</p>`,
    cam: { target: [ST.forest, -0.4, 0], az: 10, el: 22, dist: 26 }, lit: 'select', look: {}, scene: 'forest',
    fig: "Tala selectiva",
  },
];

const n = s => M.cows(s.c);
const fishYr = s => Math.max(M.fishT(s.c), 0.05);
const ipmDay = s => Math.max(M.ipmT(s.c), 0.2);
const gh = s => M.ghHead(s.c);
const strip = s => M.stripAt(s.c);
export const PLATES = {
  // 5.1
  pasture: { text: `Un pastizal comunal: nadie es su dueño y cualquiera de los ${H.herders} pastores puede apacentar en él.`, facts: s => [["vacas ahora", `${n(s)}`]] },
  grass: { text: "El pasto. Más vacas lo comparten, así que cada una recibe menos y da menos leche; la figura lo dibuja más corto a medida que crece el hato.", facts: s => [["leche por vaca", `${F(M.perCow(n(s)), 1)} L/day`]] },
  herd: { text: `Hasta ${M.BEST} vacas, agregar una más todavía aumenta la leche total del pastizal.`, facts: s => [['cows', `${Math.min(n(s), M.BEST)}`]] },
  extra: { text: `Con más de ${M.BEST} vacas: cada una le paga al pastor que la agrega, pero cuesta a los demás más leche de la que da. Agregar deja de convenir solo en ${M.STOP}.`, facts: s => [["vacas adicionales", `${Math.max(0, n(s) - M.BEST)}`], ["para el pastor que agrega una", `${F(M.gainToHerder(n(s)), 1)} L/day`], ["para el pastizal en conjunto", `${F(M.changeToAll(n(s)), 1)} L/day`]] },
  herders: { text: "Cinco pastores, cada uno decidiendo por su cuenta. Nadie puede impedir que otro agregue una vaca.", facts: () => [['herders', `${H.herders}`]] },
  milk: { text: `Leche total según el número de vacas: n × ${H.v0}(1 − n/${H.max}). Alcanza su máximo con ${M.BEST} vacas.`, facts: s => [['cows', `${n(s)}`], ["leche total", `${k(Math.round(M.total(n(s))))} L/day`]] },
  // 5.2
  hill: { text: "Una ladera boscosa que desciende hacia un arroyo.", facts: () => [] },
  stream: { text: "El arroyo de abajo. El sedimento de la tala rasa lo enturbia, y sin sombra su agua se calienta.", facts: () => [] },
  forest: { text: "Bosque sin talar. Las raíces sujetan el suelo, las hojas y la hojarasca amortiguan la lluvia y el dosel da sombra al suelo.", facts: () => [['trees', `${M.N_TREES - M.N_CUT}`]] },
  cut: { text: "El bloque de tala rasa: todos los árboles derribados de una vez. Solo quedan tocones para sujetar el suelo hasta que crezcan árboles nuevos.", facts: s => [["árboles en pie", `${M.cutSize(M.clearAt(s.c)) > 0.5 ? M.N_CUT : 0} of ${M.N_CUT}`]] },
  rain: { text: "Lluvia. En el bosque es interceptada y se infiltra; en el suelo desnudo escurre.", facts: () => [] },
  erosion: { text: "Suelo arrastrado del bloque despejado hacia el arroyo.", facts: () => [] },
  // 5.3
  cereal: { text: "Rendimiento mundial de cereales, toneladas de grano por hectárea (aproximado, FAO).", facts: s => { const yr = M.grYear(s.c); return [['year', `${Math.round(yr)}`], ['yield', `${F(M.yieldAt(yr), 2)} t/ha`]]; } },
  field: { text: "Un campo de trigo: los tallos se mantienen iguales y las espigas se dibujan en proporción al rendimiento.", facts: () => [] },
  heads: { text: "Grano. Las variedades de alto rendimiento destinan más de cada planta al grano, con agua y fertilizante.", facts: s => [['yield', `${F(M.yieldAt(M.grYear(s.c)), 2)} t/ha`]] },
  inputs: { text: "Lo que necesitan los altos rendimientos: riego, fertilizante sintético, plaguicidas y maquinaria que funciona con combustible fósil.", facts: () => [] },
  // 5.4
  groundwater: { text: "El agua subterránea bajo los campos. El nitrato lixiviado la contamina, y los pozos la extraen para beber.", facts: () => [] },
  ditch: { text: "Una zanja de drenaje: el escurrimiento lleva suelo y nutrientes de los campos a los arroyos.", facts: () => [] },
  tilled: { text: "Un campo labrado: arado, suelto y desnudo entre los cultivos, de modo que la lluvia desprende su suelo y se lo lleva.", facts: () => [] },
  notill: { text: "Un campo sin labranza: semillas sembradas a través de los residuos del año anterior, que protegen el suelo de la lluvia y retienen el agua.", facts: () => [] },
  rain2: { text: "La misma lluvia sobre ambos campos.", facts: () => [] },
  soilloss: { text: "Suelo superficial arrastrado: la mayor parte del campo labrado, poco del cubierto.", facts: () => [] },
  nitrate: { text: "Nitrógeno del fertilizante. El cultivo absorbe cerca de la mitad; el nitrato, soluble y no retenido por el suelo, se lixivia hacia el agua subterránea.", facts: () => [['applied', `${M.FERT.applied} kg/ha`], ["absorbido", `${M.N_UPTAKE} kg/ha`], ["lixiviado o arrastrado", `${M.N_LOST} kg/ha`]] },
  // 5.5
  ...Object.fromEntries(M.IRRIG.map(m => [m.key, { text: `Riego ${m.name}: ${m.how}. Cada gota llega a las raíces (azul) o se pierde por evaporación y escurrimiento (rojo); la barra de atrás muestra las proporciones.`, facts: () => [['lost', `about ${pct(m.lost)}`], [`para entregar ${k(NEED)} m³ a las raíces`, `${k(Math.round(NEED / (1 - m.lost)))} m³`]] }])),
  // 5.6
  crop: { text: "Un campo de cultivo rociado con el mismo insecticida en cada generación.", facts: s => [['generation', `${M.resAt(s.c).g}`]] },
  susceptible: { text: "Insectos sin el rasgo de resistencia. El rociado mata a casi todos.", facts: () => [["sobreviven a un rociado", pct(R.sS)]] },
  resistant: { text: "Insectos con un rasgo de resistencia heredable. La mayoría sobrevive al rociado, se reproduce y transmite el rasgo.", facts: s => { const g = M.resAt(s.c).g; return [['generation', `${g}`], ["proporción resistente", `${F(100 * M.pGen(g), 1)}%`], ["sobreviven a un rociado", pct(R.sR)]]; } },
  boom: { text: "La barra de aspersión pasa una vez por generación.", facts: () => [] },
  share: { text: "La proporción de la población que es resistente, generación tras generación.", facts: s => { const g = M.resAt(s.c).g; return [['now', `${F(100 * M.pGen(g), 1)}%`], ['next', `${F(100 * M.pGen(g + 1), 1)}%`]]; } },
  // 5.7
  shed: { text: "Una operación concentrada de alimentación animal: animales confinados en alta densidad y alimentados con grano y soya.", facts: () => [['animals', `${M.CAFO.n}`]] },
  feed: { text: "Alimento de grano y soya, cultivado en tierras de cultivo en otro lugar y traído.", facts: () => [] },
  cafoherd: { text: "El hato confinado. Barato de criar por animal, pero su estiércol se acumula en un solo lugar y a menudo se dan antibióticos de forma rutinaria.", facts: () => [['animals', `${M.CAFO.n}`]] },
  lagoon: { text: "Una laguna de estiércol. Si se fuga o se desborda, el nitrógeno, el fósforo y las bacterias llegan al agua.", facts: () => [] },
  stream2: { text: "Un arroyo cuesta abajo de ambos sistemas.", facts: () => [] },
  manure: { text: "Escurrimiento de estiércol de la CAFO: nutrientes que causan eutrofización y bacterias.", facts: () => [] },
  pasture2: { text: "Un pastizal: mucha más tierra para los mismos animales. Su estiércol se esparce donde cae y alimenta el suelo.", facts: () => [] },
  freerange: { text: "El mismo hato criado en pastizal, comiendo pasto o forraje durante la mayor parte de su vida.", facts: () => [['animals', `${M.CAFO.n}`]] },
  overgrazed: { text: "Un pastizal apacentado sin descanso por más animales de los que su pasto puede regenerar.", facts: s => [["pasto restante", pct(M.overGrass(frac(s.c / M.GRAZE.run)))]] },
  overherd: { text: "El hato mantenido en un solo pastizal, y luego retirado para que se recupere.", facts: () => [['animals', `${M.GRAZE.n}`]] },
  dust: { text: "El suelo desnudo y pisoteado se lo llevan el viento y el agua. En regiones secas así es como el sobrepastoreo conduce a la desertificación.", facts: () => [] },
  paddocks: { text: "Cuatro potreros apacentados por turnos: cada uno se apacienta durante un cuarto del ciclo y descansa durante tres cuartos.", facts: s => { const u = frac(s.c / M.GRAZE.run); return [["hato en el potrero", `${M.padHerd(u) + 1}`], ["pasto, potrero más bajo", pct(Math.min(...[0, 1, 2, 3].map(j => M.padGrass(j, u))))]]; } },
  rotherd: { text: "El mismo número de animales, trasladado antes de que dejen pelado algún potrero.", facts: () => [['animals', `${M.GRAZE.n}`]] },
  // 5.8
  stock: { text: `El stock de peces, en miles de toneladas. Su regeneración es ${FI.r}N(1 − N/${k(FI.K)}): más rápida a la mitad de la capacidad de carga.`, facts: s => { const t = fishYr(s); return [['year', F(t, 1)], ['stock', `${Math.round(M.fishN(t))} mil t`], ['regrowth', `${Math.round(M.regrow(M.fishN(t)))} miles de t/año`]]; } },
  catch: { text: `La captura: ${FI.H} miles de toneladas al año, por encima del rendimiento máximo sostenible, hasta que el stock colapsa y se suspende la pesca.`, facts: s => [['catch', `${M.fishCatch(fishYr(s))} miles de t/año`]] },
  msy: { text: "El rendimiento máximo sostenible: la mayor captura que el stock puede reponer cada año.", facts: () => [['MSY', `${M.MSY} miles de t/año`], ["con un stock de", `${FI.K / 2} mil t`]] },
  sea: { text: "El caladero. Cada pez dibujado representa 25 miles de toneladas de stock.", facts: s => [['stock', `${Math.round(M.fishN(fishYr(s)))} mil t`]] },
  fleet: { text: "La flota. Sus redes de arrastre también capturan especies no deseadas (captura incidental) y se arrastran por el fondo marino.", facts: s => [['fishing', fishYr(s) < M.BAN ? 'yes' : "no: veda"]] },
  // 5.9
  bedrock: { text: "La roca bajo la veta, que se deja en su lugar.", facts: () => [] },
  overburden: { text: "Sobrecarga: el suelo y la roca sobre la veta. La de cada franja se vierte en el foso de la franja anterior, y luego todo se rellena cuando se restaura el terreno.", facts: s => [['strip', `${Math.min(strip(s).k + 1, M.STRIP.n)} of ${M.STRIP.n}`]] },
  ore: { text: `La veta de mena: ${F(100 * M.ORE.grade, 1)}% de metal, por lo que deben extraerse ${M.rockPer(M.ORE.grade)} toneladas de mena por cada tonelada de metal.`, facts: () => [['grade', `${F(100 * M.ORE.grade, 1)}%`], ["mena por tonelada de metal", `${M.rockPer(M.ORE.grade)} t`]] },
  acid: { text: "Drenaje ácido de mina: la lluvia que pasa por roca rota y desechos con sulfuros forma ácido sulfúrico, que lleva metales al arroyo.", facts: () => [] },
  // 5.10
  sea2: { text: "El mar: agua salada, más densa que el agua dulce.", facts: () => [['density', `${G.rhoS} g/cm³`]] },
  salt: { text: `Agua salada en el acuífero, bajo la dulce. Su parte superior queda ${Math.round(M.GH_RATIO)} veces más profunda bajo el nivel del mar de lo que el nivel freático se eleva sobre él.`, facts: s => [["profundidad en el pozo", `${Math.round(M.iface(G.well, gh(s)))} m`]] },
  fresh: { text: "Agua subterránea dulce, una lente que flota sobre el agua salada y que se rellena con la lluvia que se infiltra.", facts: s => [["nivel freático en el pozo", `${F(wellTable(gh(s)), 2)} m sobre el nivel del mar`]] },
  city: { text: "La ciudad: los techos y el pavimento envían la lluvia al mar como escurrimiento en lugar de al acuífero.", facts: () => [] },
  well: { text: `El pozo de una ciudad con rejilla a ${G.wellDepth} m bajo el nivel del mar. El bombeo baja el nivel freático y el agua salada sube hacia él.`, facts: s => [["agua extraída", M.wellSalty(gh(s)) ? 'salty' : 'fresh'], ["se vuelve salobre cuando el nivel freático baja de", `${F(wellTable(M.H_SALT), 2)} m`]] },
  // 5.11
  footprint: { text: "La huella ecológica promedio mundial: la tierra y el agua productivas necesarias para abastecer a una persona y absorber sus desechos.", facts: () => [['footprint', `${FT.per} hag por persona`]] },
  carbon: { text: "La parte de carbono de la huella: el bosque que haría falta para absorber el CO₂ de los combustibles fósiles.", facts: () => [['share', pct(FT.carbon)], ['area', `${F(FT.per * FT.carbon, 1)} hag por persona`]] },
  biocap: { text: "Biocapacidad: la tierra y el agua productivas realmente disponibles por persona.", facts: () => [['biocapacity', `${FT.bio} hag por persona`]] },
  earths: { text: "Huella ÷ biocapacidad: cuántas Tierras haría falta para renovar lo que la gente usa.", facts: () => [["Tierras", F(M.EARTHS, 2)]] },
  year: { text: "Un año. La Tierra renueva los recursos de un año hacia el día 211; el resto del año se consumen las reservas.", facts: s => [['day', `${Math.floor(M.footDay(s.c)) + 1}`], ["sobregiro desde el día", `${M.OVERSHOOT_DAY}`]] },
  // 5.12
  stock2: { text: "Una reserva renovable: peces en un lago, madera en un bosque, agua en un acuífero.", facts: s => [['stock', `${Math.round(M.stock(s.c))}`]] },
  regrowth: { text: "Lo que vuelve a crecer o a recargarse cada año: el rendimiento sostenible.", facts: () => [['regrowth', `${Y.R} al año`]] },
  harvest: { text: "La cosecha. Por encima de la regeneración, la reserva baja; por debajo, se rellena.", facts: s => [['harvest', `${Math.round(M.harvest(s.c))} al año`], ['regrowth', `${Y.R} al año`]] },
  // 5.13
  ...Object.fromEntries(M.COVER.flatMap((c, i) => {
    const plate = (key, nm, v, text) => [key, { text, facts: () => [[nm, `${v}%`]] }];
    return [
      [`cover${i}`, { text: `Suelo con ${c.name}. De la lluvia que cae sobre él, el ${c.run}% escurre.`, facts: () => [['evapotranspiration', `${c.et}%`], ['runoff', `${c.run}%`], ['infiltration', `${c.shallow + c.deep}%`]] }],
      plate(`et${i}`, 'evapotranspiration', c.et, "Agua devuelta al aire por evaporación y por transpiración de las plantas."),
      plate(i === 3 ? 'runoff' : `run${i}`, 'runoff', c.run, "Escorrentía: agua que fluye por la superficie hacia drenajes y arroyos y arrastra contaminantes."),
      plate(`shallow${i}`, "infiltración superficial", c.shallow, "Agua que penetra en la parte alta del suelo, donde las raíces la absorben o se filtra despacio hacia los arroyos."),
      plate(`deep${i}`, "infiltración profunda", c.deep, "Agua que se filtra hacia abajo y recarga el agua subterránea."),
    ];
  })),
  // 5.14
  nocontrol: { text: `Pulgones sin ningún control: crecen hasta que la planta ya no soporta más, ${I.K} por planta.`, facts: () => [["capacidad de carga", `${I.K} por planta`]] },
  threshold: { text: "El umbral de acción: el número en el que el daño costaría más que controlarlo. Por debajo de él, el MIP deja en paz a las plagas.", facts: () => [['threshold', `${I.thr} por planta`]] },
  ipmcurve: { text: "Pulgones bajo MIP: se vigilan hasta que llegan al umbral y luego los controlan los depredadores.", facts: s => { const d = ipmDay(s); return [['day', `${Math.round(d)}`], ['aphids', `${Math.round(M.aphids(d))} por planta`]]; } },
  plant: { text: "Una planta de cultivo, revisada en busca de plagas. Cada punto rojo son 10 pulgones.", facts: s => [['aphids', `${Math.round(M.aphids(ipmDay(s)))} por planta`]] },
  aphids: { text: "Los pulgones succionan la savia de la planta y propagan virus vegetales.", facts: s => [["por planta", `${Math.round(M.aphids(ipmDay(s)))}`]] },
  ladybugs: { text: "Mariquitas, depredadores naturales de los pulgones, liberadas como control biológico una vez alcanzado el umbral.", facts: s => [['released', ipmDay(s) >= M.T_THR ? `day ${Math.round(M.T_THR)}` : "aún no"]] },
  // 5.15
  terraces: { text: "Terrazas: escalones planos a lo largo de la pendiente. La lluvia se detiene en cada una y se infiltra.", facts: () => [['steps', `${M.TERR.steps}`]] },
  downhill: { text: "Surcos arados en línea recta pendiente abajo. Cada surco se vuelve un canal, y el agua que lleva gana velocidad y arrastra suelo.", facts: () => [] },
  washoff: { text: "Suelo arrastrado por los surcos, que se amontona al pie de la pendiente y llega a los arroyos.", facts: () => [] },
  rain3: { text: "La misma tormenta en ambas pendientes.", facts: () => [] },
  // 5.16
  bay: { text: "Una bahía costera: el agua entra y sale libremente del corral.", facts: () => [] },
  pen: { text: "Un corral de redes abierto. El agua, los desechos y las enfermedades atraviesan la red.", facts: () => [] },
  farmed: { text: "Peces de cultivo en alta densidad: eficientes de alimentar, pero las enfermedades y los parásitos se propagan fácilmente entre ellos.", facts: () => [['drawn', `${M.AQUA.n}`]] },
  waste: { text: "Desechos del corral: alimento no consumido, excrementos y fármacos que se van con la corriente.", facts: () => [] },
  escapee: { text: "Un pez de cultivo escapado. Puede competir por alimento y sitios de desove, cruzarse con peces silvestres y contagiarles enfermedades.", facts: () => [] },
  wild: { text: "Peces silvestres de la bahía, fuera del corral.", facts: () => [] },
  // 5.17
  floor: { text: "El suelo del bosque. Con la mayoría de los árboles en pie, el suelo se mantiene cubierto y sujeto.", facts: () => [] },
  stand2: { text: "Un rodal de edades mixtas. Cada árbol se corta al madurar y se reemplaza por una plántula.", facts: () => [['trees', `${M.STAND.n}`]] },
  select: { text: "Árboles seleccionados para corta: solo los maduros, unos pocos a la vez, para que el bosque nunca quede talado por completo.", facts: s => [["marcados ahora", `${Array.from({ length: M.STAND.n }, (_, i) => M.treeAge(i, s.c)).filter(a => a >= M.STAND.cutAt).length}`]] },
  fuel: { text: "Hojas muertas, ramas y matorral en el suelo: combustible para un incendio.", facts: s => [['fuel', pct(M.fuel(s.c))]] },
  burn: { text: "Una quema prescrita: un fuego pequeño encendido en condiciones controladas para eliminar el combustible antes de que lo encuentre un incendio forestal.", facts: () => [] },
};
