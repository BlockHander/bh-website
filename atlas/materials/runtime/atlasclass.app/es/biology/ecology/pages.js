// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 20,000
const pct = x => `${Math.round(x * 100)}%`;
const E = M.levelEnergy, L = M.LOGI, X = M.EXPO, B = M.BOTTLE, Q = M.QUADS;
// the sum of squared shares, grouped: 4(5/20)^2, (17/20)^2 + 3(1/20)^2
const share = ns => { const N = ns.reduce((a, b) => a + b, 0), c = new Map(); ns.forEach(n => c.set(n, (c.get(n) || 0) + 1)); const t = [...c].map(([n, m]) => `${m > 1 ? m : ''}(${n}/${N})^2`); return t.length > 1 ? `\\left[${t.join(' + ')}\\right]` : t[0]; };

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Ecología", sub: "energía y poblaciones en las comunidades",
    body: `
      <p class="lede">La ecología estudia cómo interactúan los organismos entre sí y con su entorno, y cómo se mueven la energía y la materia entre ellos.</p>
      <p>La pirámide de la figura es un ecosistema modelo. Los productores captan ${k(E(0))} kcal de energía por metro cuadrado al año. Solo cerca de una décima parte llega a los herbívoros que se los comen, una décima parte de la de estos llega a los carnívoros, y así sucesivamente. El resto sale de cada nivel en forma de calor (rojo).</p>
      <p>El capítulo sube por los niveles de organización. Un <b>individuo</b> responde a su ambiente y equilibra un presupuesto de energía. Una <b>población</b>, los individuos de una especie en un área, crece hasta que los recursos escasean. Una <b>comunidad</b>, todas las poblaciones de un área, se forma según cómo las especies se comen, compiten y se ayudan entre sí. Un <b>ecosistema</b> suma las partes no vivas: agua, suelo, aire, luz.</p>
      <p>Las últimas páginas preguntan qué mantiene estable a un ecosistema y qué pasa cuando se altera.</p>`,
    cam: { target: [ST.pyr + 1.6, 0.2, 0], az: 26, el: 16, dist: 36 }, lit: 'heat', look: {}, scene: 'pyr',
    fig: "Energía a través de un ecosistema",
  },
  {
    kicker: '8.1', title: "Respuestas al ambiente", sub: "comportamiento y fisiología que responden a una señal",
    body: `
      <p class="lede">Los organismos detectan cambios en su ambiente y responden, con el comportamiento o con la fisiología, de maneras que tienden a mantenerlos vivos y reproduciéndose.</p>
      <p>Las plantas también responden. En el <b>fototropismo</b> un tallo crece hacia la luz; en el <b>fotoperiodismo</b> una planta florece cuando la noche alcanza cierta duración. En los animales, una <b>taxis</b> es un movimiento dirigido hacia un estímulo o en sentido contrario, como una polilla que vuela hacia una luz. Una <b>kinesis</b> cambia solo la rapidez o la frecuencia de giro de un movimiento sin dirección. Ser activo de noche (<b>nocturno</b>) o de día (<b>diurno</b>) y la respuesta de lucha o huida también son respuestas.</p>
      <p><b>La figura.</b> Las cochinillas de la humedad en una cámara de elección caminan rápido y bastante rectas sobre papel seco, y despacio, girando con frecuencia, sobre papel húmedo. Ninguna se dirige hacia la humedad. Cada una simplemente se queda ahí, cerca de ${pct(M.MOIST_FRACTION)} de su tiempo en este modelo, así que la mitad húmeda se va llenando. Eso es una kinesis.</p>
      <p><b>Probar el resultado.</b> Después de 10 minutos, un grupo cuenta ${M.COUNT.moist} de ${M.COUNT.moist + M.COUNT.dry} cochinillas en el lado húmedo. La hipótesis nula, sin preferencia, predice ${M.EXPECTED} y ${M.EXPECTED}:</p>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(o-e)^2}{e} = \frac{(${M.COUNT.moist}-${M.EXPECTED})^2}{${M.EXPECTED}} + \frac{(${M.COUNT.dry}-${M.EXPECTED})^2}{${M.EXPECTED}} = ${F(M.CHI2, 1)}`)}</div>
      <p>Con dos categorías hay 1 grado de libertad, y el valor crítico con <i>p</i> = 0.05 es ${M.CRIT.df1}. Como ${F(M.CHI2, 1)} > ${M.CRIT.df1}, se rechaza la hipótesis nula: las cochinillas no se distribuyen al azar.</p>
      <p><b>Comunicación.</b> Los animales intercambian información mediante señales visuales, sonoras, táctiles, eléctricas y químicas (una <b>feromona</b> es una señal química). La danza del meneo de una abeja indica a sus compañeras de colmena dónde hay alimento; un grito de alarma avisa de un depredador. Las señales modifican el comportamiento del receptor.</p>
      <p><b>Comportamiento y aptitud.</b> La selección natural favorece los comportamientos innatos y aprendidos que aumentan la supervivencia y el éxito reproductivo. El comportamiento cooperativo, como los suricatas que se turnan para vigilar, ayuda a la población a sobrevivir.</p>
    `,
    cam: { target: [ST.bugs, 0, 0.2], az: 8, el: 46, dist: 17 }, lit: 'bugs', look: {}, scene: 'bugs',
    fig: "Isópodos en una cámara de elección",
  },
  {
    kicker: '8.2', title: "Balances de energía", sub: "endotermos, ectotermos y tamaño corporal",
    body: `
      <p class="lede">Todo organismo necesita energía para mantener organizadas sus células, crecer y reproducirse. Con el tiempo, la energía que obtiene debe cubrir la energía que gasta.</p>
      <p>Los <b>endotermos</b> (aves y mamíferos) mantienen una temperatura corporal constante con el calor de su propio metabolismo. Los <b>ectotermos</b> (la mayoría de los peces, anfibios, reptiles e invertebrados) no tienen un calentamiento interno eficiente y toman calor de su entorno, como una lagartija que se asolea sobre una roca. Con la misma masa corporal, un ectotermo necesita mucho menos alimento, pero se vuelve lento cuando hace frío.</p>
      <p><b>Tamaño corporal.</b> La tasa metabólica por unidad de masa corporal disminuye al aumentar la masa: un animal pequeño tiene más superficie por cada gramo de cuerpo, pierde calor más rápido y debe quemar combustible más rápido para reponerlo. La curva es un ajuste empírico para mamíferos, ${M.KLEIBER.a}<i>M</i><sup>${M.KLEIBER.b}</sup> watts para todo el cuerpo, es decir, ${M.KLEIBER.a}<i>M</i><sup>−0.25</sup> watts por kilogramo:</p>
      <table class="data">
        <tr><th>animal</th><th>masa</th><th>cuerpo entero</th><th>por kg</th></tr>
        ${M.ANIMALS.map(([n, m]) => `<tr><td>${n}</td><td>${k(m)} kg</td><td>${+M.bmr(m).toPrecision(2)} W</td><td>${F(M.perKg(m), 2)} W/kg</td></tr>`).join('')}
      </table>
      <p>Un elefante usa mucha más energía en total que un ratón, pero cada kilogramo de ratón usa ${Math.round(M.perKg(0.02) / M.perKg(4000))} veces más que un kilogramo de elefante. Las flechas rojas de la figura muestran el calor de cada kilogramo.</p>
      <p><b>Ganancia o pérdida neta.</b> Un organismo que obtiene más energía de la que usa almacena el exceso, como grasa o almidón, y crece. Uno que obtiene menos quema sus reservas y pierde masa; si eso continúa, muere. La reproducción es costosa, por lo que muchos organismos se reproducen solo cuando hay energía en abundancia, en una época determinada.</p>
    `,
    cam: { target: [ST.meta + 0.2, 0, 0], az: -10, el: 6, dist: 36 }, lit: 'mheat', look: {}, scene: 'meta',
    fig: "Tasa metabólica por kilogramo",
  },
  {
    kicker: '8.2', title: "La energía fluye por los niveles tróficos", sub: "cerca de una décima parte se transmite; el resto se pierde como calor",
    body: `
      <p class="lede">La energía entra en la mayoría de los ecosistemas como luz solar, pasa de un organismo a otro como alimento y sale como calor. Fluye en un solo sentido; no es cíclica.</p>
      <p>Los <b>autótrofos</b> (productores) captan energía del mundo físico: los organismos fotosintéticos, de la luz, y las bacterias y arqueas <b>quimiosintéticas</b>, por ejemplo en las fuentes hidrotermales del fondo marino, de sustancias químicas inorgánicas. Los <b>heterótrofos</b> (consumidores) obtienen energía al comer otros organismos. Los <b>descomponedores</b>, como los hongos y las bacterias, degradan la materia muerta y los desechos.</p>
      <p>Cada paso de alimentación es un <b>nivel trófico</b>. Una <b>cadena alimentaria</b> sigue una vía de alimentación; una <b>red alimentaria</b> las muestra todas.</p>
      <table class="data">
        <tr><th>nivel</th><th>energía almacenada (kcal/m²/año)</th></tr>
        ${M.LEVELS.map((v, i) => `<tr><td>${v.name}</td><td>${k(E(i))}</td></tr>`).join('')}
      </table>
      <p>Solo cerca de ${pct(M.EFF)} de la energía de un nivel se convierte en biomasa en el siguiente. El resto se usa en la respiración celular y se pierde como calor, o nunca se come, o no se digiere y pasa a los descomponedores. Los cubos de la figura tienen volúmenes a escala: cada uno es una décima parte del de abajo. El nivel superior recibe ${E(3) / E(0) * 100}% de lo que almacenaron los productores, por lo que las cadenas alimentarias rara vez tienen más de cuatro o cinco niveles.</p>
      <p>La <b>productividad primaria</b> es la tasa a la que los productores almacenan energía. La productividad primaria <b>bruta</b> es todo lo que capta la fotosíntesis; la productividad primaria <b>neta</b> es lo que queda después de la respiración de los propios productores, PPN = PPB − R, y es lo que pueden comer los consumidores.</p>
      <p><b>Ejemplo.</b> Dos botellas de agua de estanque empiezan con ${F(B.initial, 1)} mg/L de O<sub>2</sub> disuelto. Después de un día, la que se mantuvo con luz marca ${F(B.light, 1)} mg/L y la que se mantuvo a oscuras marca ${F(B.dark, 1)} mg/L. En la oscuridad solo hay respiración: R = ${F(B.initial, 1)} − ${F(B.dark, 1)} = ${F(M.RESP, 1)}. Con luz, la productividad neta es ${F(B.light, 1)} − ${F(B.initial, 1)} = ${F(M.NET_P, 1)}. Entonces PPB = ${F(M.NET_P, 1)} + ${F(M.RESP, 1)} = ${F(M.GROSS_P, 1)} mg O<sub>2</sub>/L por día.</p>
    `,
    cam: { target: [ST.pyr + 1.4, 0.0, 0], az: 16, el: 12, dist: 33 }, lit: 'passed', look: {}, scene: 'pyr',
    fig: "Una pirámide de energía",
  },
  {
    kicker: '8.2', title: "Ciclos de la materia", sub: "carbono, nitrógeno, fósforo y agua",
    body: `
      <p class="lede">La energía fluye por un ecosistema y se pierde, pero sus átomos permanecen. El carbono, el nitrógeno, el fósforo y el agua se mueven una y otra vez entre los seres vivos y los reservorios no vivos: son los <b>ciclos biogeoquímicos</b>.</p>
      <p>El <b>carbono</b> está en todos los carbohidratos, lípidos, proteínas y ácidos nucleicos. La fotosíntesis toma CO<sub>2</sub> del aire y lo convierte en azúcar (negro, en la figura); los consumidores lo incorporan al comer. La respiración celular, de productores, consumidores y descomponedores, lo devuelve como CO<sub>2</sub>. El océano disuelve CO<sub>2</sub> y lo libera (azul). Quemar combustibles fósiles devuelve, en décadas, carbono que estuvo enterrado millones de años (rojo), por lo que el CO<sub>2</sub> atmosférico aumenta.</p>
      <p>El <b>nitrógeno</b> está en las proteínas y los ácidos nucleicos. El aire es 78% N<sub>2</sub>, que la mayoría de los organismos no puede usar. La <b>fijación de nitrógeno</b> por bacterias, algunas de las cuales viven en los nódulos de las raíces de las leguminosas, convierte el N<sub>2</sub> en amoniaco (NH<sub>3</sub>, como NH<sub>4</sub><sup>+</sup> en el suelo). La <b>nitrificación</b> por otras bacterias convierte el amonio en nitrato (NO<sub>3</sub><sup>−</sup>). Las plantas absorben amonio y nitrato; los descomponedores devuelven amonio a partir de la materia muerta (<b>amonificación</b>); la <b>desnitrificación</b> por bacterias devuelve N<sub>2</sub> al aire.</p>
      <p>El <b>fósforo</b> está en los ácidos nucleicos, el ATP y los fosfolípidos. No tiene una fase gaseosa importante: entra a los ecosistemas como fosfato liberado por la erosión de las rocas, pasa por las redes alimentarias y se deposita en sedimentos que vuelven a convertirse en roca. Es un ciclo lento, por lo que a menudo limita el crecimiento.</p>
      <p>El <b>agua</b> se evapora de océanos y lagos y se transpira desde las hojas, se condensa y cae como precipitación, y regresa como escurrimiento y agua subterránea.</p>
      <table class="data">
        <tr><th>ciclo</th><th>reservorio principal</th><th>hacia los seres vivos</th></tr>
        <tr><td>carbono</td><td>CO<sub>2</sub> atmosférico, océano, roca</td><td>fotosíntesis</td></tr>
        <tr><td>nitrógeno</td><td>N<sub>2</sub> atmosférico</td><td>fijación, luego absorción</td></tr>
        <tr><td>fósforo</td><td>roca y sedimento</td><td>absorción de fosfato</td></tr>
        <tr><td>agua</td><td>océano</td><td>absorción por las raíces</td></tr>
      </table>
    `,
    cam: { target: [ST.carbon + 0.3, -0.5, 0], az: 6, el: 14, dist: 32 }, lit: 'burn', look: {}, scene: 'carbon',
    fig: "El ciclo del carbono",
  },
  {
    kicker: '8.3', title: "Crecimiento poblacional", sub: "recursos ilimitados, crecimiento exponencial",
    body: `
      <p class="lede">Una población es el conjunto de individuos de una especie que viven en un área. Crece por los nacimientos y disminuye por las muertes (y por la migración, que aquí se deja de lado).</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = B - D`)}</div>
      <p>donde <i>N</i> es el tamaño de la población y <i>B</i> y <i>D</i> son los nacimientos y las muertes por unidad de tiempo. Con alimento y espacio ilimitados y sin enfermedades, cada individuo aporta a la tasa más alta de la especie, la <b>tasa máxima de crecimiento per cápita</b> <i>r</i><sub>max</sub>:</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = r_{\max} N`)}</div>
      <p>La tasa de crecimiento es proporcional al tamaño: cuantos más hay, más rápido se suman otros. Es el <b>crecimiento exponencial</b>, una curva en forma de J. En la figura, la recta roja es la pendiente de la curva, <i>dN</i>/<i>dt</i>. Se hace más inclinada a medida que <i>N</i> aumenta.</p>
      <p><b>La figura.</b> ${X.N0} individuos con <i>r</i><sub>max</sub> = ${X.r} por año. Después de ${X.tMax} años hay ${k(Math.round(M.expN(X.tMax)))}. Cada punto de la derecha representa diez individuos.</p>
      <p><b>Ejemplo.</b> Cuando esta población llega a ${M.EXPO_EX.N}:</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = ${M.EXPO_EX.r} \times ${M.EXPO_EX.N} = ${M.EXPO_EX.r * M.EXPO_EX.N}\ \text{individuals per year}`)}</div>
      <p>El crecimiento exponencial ocurre cuando los recursos abundan: bacterias en caldo fresco, una especie recién llegada a un hábitat vacío, una población que se recupera tras una caída. Nunca dura.</p>`,
    cam: { target: [ST.expo + 0.3, -0.2, 0], az: -6, el: 4, dist: 37 }, lit: 'etan', look: {}, scene: 'expo',
    fig: "Crecimiento exponencial",
  },
  {
    kicker: '8.4', title: "La densidad limita el crecimiento", sub: "el modelo logístico y la capacidad de carga",
    body: `
      <p class="lede">A medida que una población crece, cada individuo recibe menos alimento, espacio y refugio. El crecimiento se frena y se detiene en la <b>capacidad de carga</b> <i>K</i>, la población más grande que el hábitat puede sostener.</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = r_{\max} N \, \frac{K - N}{K}`)}</div>
      <p>El factor (<i>K</i> − <i>N</i>)/<i>K</i> es la fracción de la capacidad que aún no se usa. Cerca de <i>N</i> = 0 es casi 1 y el crecimiento es casi exponencial; en <i>N</i> = <i>K</i> vale 0; por encima de <i>K</i> es negativo y la población disminuye. La curva tiene forma de S: es el <b>crecimiento logístico</b>.</p>
      <p><b>La figura.</b> El mismo inicio que en 8.3, ${L.N0} individuos con <i>r</i><sub>max</sub> = ${L.r}, ahora con <i>K</i> = ${L.K}. La curva gris es el crecimiento exponencial con la misma <i>r</i><sub>max</sub>.</p>
      <table class="data">
        <tr><th><i>N</i></th>${M.LOGI_EX.map(([N]) => `<td>${N}</td>`).join('')}</tr>
        <tr><th><i>dN</i>/<i>dt</i> por año</th>${M.LOGI_EX.map(([, r]) => `<td>${+r.toFixed(1)}</td>`).join('')}</tr>
      </table>
      <p>El crecimiento es más rápido en <i>N</i> = <i>K</i>/2 = ${L.K / 2}: ${L.r} × ${L.K / 2} × ½ = ${M.MAX_RATE} por año.</p>
      <p>Los <b>factores dependientes de la densidad</b> se hacen más fuertes cuando la población está más densa: la competencia por alimento y sitios de anidación, la depredación, las enfermedades y los parásitos que pasan de un hospedero a otro, y la acumulación de desechos. Ellos mantienen a la población cerca de <i>K</i>. Los <b>factores independientes de la densidad</b> actúan sin importar la densidad: una helada, una sequía, un incendio, una inundación.</p>`,
    cam: { target: [ST.logi + 0.6, -0.2, 0], az: -6, el: 4, dist: 37 }, lit: 'lcurve', look: {}, scene: 'logi',
    fig: "Crecimiento logístico",
  },
  {
    kicker: '8.5', title: "Ecología de comunidades", sub: "cómo se afectan unas especies a otras",
    body: `
      <p class="lede">Una comunidad es el conjunto de todas las poblaciones que viven en un área. Su estructura es las especies que contiene, cuántos individuos hay de cada una y cómo interactúan.</p>
      <table class="data">
        <tr><th>interacción</th><th>especie 1</th><th>especie 2</th><th>ejemplo</th></tr>
        ${M.INTERACTIONS.map(([n, a, b, e]) => `<tr><td>${n}</td><td>${a}</td><td>${b}</td><td>${e}</td></tr>`).join('')}
      </table>
      <p>(+ beneficiada, − perjudicada, 0 no afectada.) En el <b>mutualismo</b> ambas ganan; en el <b>comensalismo</b> una gana y la otra no se ve afectada. La depredación, la herbivoría y el parasitismo alimentan a una especie a costa de la otra.</p>
      <p><b>Competencia.</b> Dos especies que necesitan exactamente el mismo recurso limitado no pueden coexistir por mucho tiempo: una excluye a la otra (<b>exclusión competitiva</b>). Las especies que se traslapan suelen repartirse el recurso, alimentándose a distintas alturas o en distintos momentos, y así coexisten (<b>partición de recursos</b>).</p>
      <p><b>Depredador y presa.</b> Cuando abundan las presas, los depredadores comen bien y su número aumenta. Más depredadores comen más presas, y las presas disminuyen. Con poco que comer, los depredadores disminuyen y las presas se recuperan. En la figura, las presas (negro) alcanzan su máximo en el año ${M.PP.period / 4}; los depredadores (rojo) lo alcanzan ${M.PP.period / 4} años después, un cuarto del ciclo de ${M.PP.period} años de retraso.</p>
      <p>Las interacciones dan forma a una comunidad más que cualquier especie por sí sola: un depredador puede mantener a raya a un competidor superior y así permitir que persistan más especies.</p>`,
    cam: { target: [ST.pp + 0.2, -0.2, 0], az: -6, el: 4, dist: 30 }, lit: 'pred', look: {}, scene: 'pp',
    fig: "Ciclos de depredador y presa",
  },
  {
    kicker: '8.6', title: "Biodiversidad", sub: "por qué muchas especies hacen un ecosistema más robusto",
    body: `
      <p class="lede">Los ecosistemas con más biodiversidad suelen ser más resilientes: resisten y se recuperan mejor de enfermedades, sequías u otros cambios que los ecosistemas simples.</p>
      <p><b>Medir la diversidad.</b> La diversidad depende de cuántas especies hay y de qué tan uniformemente se reparten los individuos entre ellas. El <b>índice de diversidad de Simpson</b> combina ambas cosas:</p>
      <div class="eq">${tex(String.raw`\text{SDI} = 1 - \sum \left(\frac{n}{N}\right)^2`)}</div>
      <p>donde <i>n</i> es el número de individuos de una especie y <i>N</i> el total de todas las especies. Va de 0 (una sola especie) hacia 1 (muchas especies con números parejos).</p>
      <p><b>La figura.</b> Dos parcelas, cada una con 20 plantas de las mismas 4 especies.</p>
      <div class="eq">${tex(String.raw`\text{A: } 1 - ${share(Q.even)} = ${F(M.SDI_EVEN)}`)}</div>
      <div class="eq">${tex(String.raw`\text{B: } 1 - ${share(Q.uneven)} = ${F(M.SDI_UNEVEN)}`)}</div>
      <p>Un tizón mata a la especie roja. La parcela A conserva ${pct(M.standing(Q.even, 1))} de sus plantas; la parcela B, dominada por esa única especie, conserva ${pct(M.standing(Q.uneven, 1))}. La diversidad genética dentro de una población funciona igual: un cultivo de plantas genéticamente idénticas puede ser arrasado por una sola enfermedad.</p>
      <p><b>Especies clave.</b> Algunas especies tienen un efecto mucho mayor que su número. Las nutrias marinas comen erizos de mar, que pastan el kelp; donde se cazó a las nutrias hasta eliminarlas, los erizos se multiplicaron y arrasaron los bosques de kelp, y las muchas especies que vivían en el kelp desaparecieron con él. Cuando se elimina una <b>especie clave</b>, el ecosistema a menudo colapsa.</p>
      <p>Los productores, en la base de toda red trófica, y los factores abióticos como el agua, los nutrientes y la temperatura también determinan cuánta diversidad puede sostener un ecosistema.</p>`,
    cam: { target: [ST.div, 0.1, 0], az: 0, el: 34, dist: 26 }, lit: 'blight', look: {}, scene: 'div',
    fig: "Diversidad y una plaga",
  },
  {
    kicker: '8.7', title: "Perturbaciones de los ecosistemas", sub: "invasores, cambio humano y eventos naturales",
    body: `
      <p class="lede">Un ecosistema formado a lo largo de mucho tiempo puede cambiar rápidamente cuando llega algo nuevo o cambian las condiciones.</p>
      <p><b>Especies invasoras.</b> Una especie llevada a un lugar nuevo puede encontrar recursos y ningún depredador, parásito o competidor que la controle, como ocurre en su lugar de origen. Crece exponencialmente y ocupa un nicho. Los mejillones cebra, originarios de la región de los mares Negro y Caspio, llegaron a los Grandes Lagos en el agua de lastre de los barcos en la década de 1980. Filtran el fitoplancton del agua, dejando menos para el zooplancton y los mejillones nativos, y se fijan sobre las conchas de los mejillones nativos y los asfixian.</p>
      <p><b>La figura</b> muestra una red trófica modelo de un lago: a medida que el invasor rojo crece, el fitoplancton disminuye, los mejillones nativos casi desaparecen y la pérdida asciende por la red hasta los peces.</p>
      <p>La <b>actividad humana</b> cambia los ambientes más rápido de lo que muchas poblaciones pueden adaptarse: hábitats destruidos o fragmentados, sobreexplotación, contaminación y cambio climático.</p>
      <p><b>Eutrofización.</b> Los fertilizantes y las aguas residuales añaden nitrógeno y fósforo a lagos y costas. Las algas proliferan y luego mueren; los descomponedores que las degradan agotan el oxígeno disuelto; los peces y otros animales se asfixian. El resultado es una «zona muerta» hipóxica.</p>
      <p><b>Biomagnificación.</b> Una toxina persistente como el DDT o el metilmercurio se almacena en la grasa en lugar de excretarse. Cada consumidor come muchas presas y conserva su toxina, así que su concentración aumenta en cada nivel trófico y es máxima en los depredadores tope. El DDT adelgazó la cáscara de los huevos de águilas y pelícanos.</p>
      <p>Los <b>eventos naturales</b> también alteran los ecosistemas: erupciones volcánicas, El Niño, inundaciones e incendios y, a escala geológica, el movimiento de los continentes y los impactos de asteroides que causaron extinciones masivas. Después de cada uno, los linajes sobrevivientes se diversificaron en los nichos vacíos.</p>`,
    cam: { target: [ST.web + 0.5, -0.6, 0], az: -8, el: 6, dist: 27 }, lit: 'zebra', look: {}, scene: 'web',
    fig: "Un invasor en una red trófica",
  },
];

const n0 = s => M.invasion(s.c);
const node = key => M.NODES.find(n => n.key === key);
const rel = (key, s) => pct(M.size(node(key), n0(s)));
export const PLATES = {
  chamber: { text: "Una cámara de elección: una bandeja con papel filtro húmedo de un lado y seco del otro. Los bichos pueden cruzar libremente.", facts: () => [['bugs', `${M.CHAMBER.n}`]] },
  moist: { text: "La mitad húmeda. Las cochinillas de la humedad (isópodos) respiran con branquias que deben mantenerse mojadas, así que los lugares húmedos les ayudan a sobrevivir.", facts: s => [["errores aquí ahora", `${M.onMoist(s.c)}`]] },
  bugs: { text: "Cada bicho camina al azar. Sobre papel húmedo se vuelve más lento y gira más; sobre papel seco acelera. Al permanecer donde hay humedad, pasa la mayor parte del tiempo allí: es una kinesis, no una taxis.", facts: s => [["lado húmedo", `${M.onMoist(s.c)}`], ["lado seco", `${M.CHAMBER.n - M.onMoist(s.c)}`], ["tiempo en el lado húmedo, cada insecto", pct(M.MOIST_FRACTION)]] },
  mcurve: { text: "Tasa metabólica basal por kilogramo en mamíferos, frente a la masa corporal en escala logarítmica. Los mamíferos pequeños queman combustible mucho más rápido por kilogramo.", facts: s => { const m = 10 ** M.metaLog(s.c); return [['mass', `${+m.toPrecision(2)} kg`], ["por kg", `${F(M.perKg(m))} W/kg`]]; } },
  body: { text: "El cuerpo crece con su masa y su producción total de calor también crece, pero más lentamente que su masa.", facts: s => { const m = 10 ** M.metaLog(s.c); return [['mass', `${+m.toPrecision(2)} kg`], ["cuerpo completo", `${+M.bmr(m).toPrecision(2)} W`]]; } },
  mheat: { text: "Calor perdido por cada kilogramo. Un cuerpo pequeño tiene más superficie por kilogramo, así que pierde calor más rápido y debe producirlo más rápido.", facts: s => [["por kg", `${F(M.perKg(10 ** M.metaLog(s.c)))} W/kg`]] },
  ...Object.fromEntries(M.LEVELS.map((v, i) => [v.key, { text: `${v.name} (${v.eg}). ${i ? `Reciben cerca de ${pct(M.EFF)} de la energía almacenada por el nivel inferior.` : "Capturan energía luminosa y la almacenan en moléculas orgánicas."}`, facts: () => [["energía almacenada", `${k(E(i))} kcal/m²/yr`], ["proporción de los productores", `${+(E(i) / E(0) * 100).toPrecision(2)}%`]] }])),
  sun: { text: "La luz solar. Los productores capturan solo una pequeña parte de la luz que les llega; esa parte capturada es la base de la pirámide.", facts: () => [] },
  heat: { text: "Cerca del 90% de la energía de cada nivel nunca llega al siguiente: se usa en la respiración y se pierde como calor, o termina en materia no consumida o no digerida para los descomponedores.", facts: () => [["perdida por nivel", pct(1 - M.EFF)]] },
  passed: { text: "Cerca del 10% de la energía de cada nivel se convierte en biomasa en el nivel superior.", facts: () => [["transferida por nivel", pct(M.EFF)]] },
  atm: { text: "El dióxido de carbono del aire. La fotosíntesis lo elimina; la respiración y la combustión lo devuelven.", facts: () => [] },
  soil: { text: "Hojas muertas, madera, cuerpos y desechos. Los descomponedores devuelven su carbono al aire como CO₂ mediante la respiración.", facts: () => [] },
  ocean: { text: "El océano disuelve el CO₂ del aire y lo libera; contiene mucho más carbono que la atmósfera.", facts: () => [] },
  fossil: { text: "Carbón, petróleo y gas: los restos de organismos enterrados durante millones de años. Al quemarlos se añade CO₂ al aire más rápido de lo que el ciclo lo retira.", facts: () => [] },
  plants: { text: "Los productores fijan CO₂ en azúcar mediante la fotosíntesis y liberan una parte con su propia respiración celular.", facts: () => [] },
  animals: { text: "Los consumidores incorporan carbono con su alimento, eliminan una parte como CO₂ al respirar y dejan el resto en sus desechos y, al final, en su cuerpo.", facts: () => [] },
  photo: { text: "El carbono entra en los seres vivos: fotosíntesis a partir del aire y alimentación de productor a consumidor.", facts: () => [] },
  resp: { text: "La respiración celular de productores, consumidores y descomponedores devuelve carbono al aire como CO₂. La materia muerta lleva carbono al suelo.", facts: () => [] },
  exchange: { text: "El CO₂ se disuelve en el agua de mar donde el aire tiene más, y sale donde el agua tiene más.", facts: () => [] },
  burn: { text: "Combustión de combustibles fósiles: el carbono almacenado durante millones de años vuelve al aire en unas décadas.", facts: () => [] },
  ecurve: { text: `Crecimiento exponencial a partir de ${X.N0} individuos con r_max = ${X.r} por año: N = ${X.N0}e^(${X.r}t).`, facts: s => { const t = M.expT(s.c); return [['t', `${F(t, 1)} yr`], ['N', `${Math.round(M.expN(t))}`]]; } },
  etan: { text: "La pendiente de la curva, dN/dt = r_max N. Crece en proporción a N.", facts: s => { const N = M.expN(M.expT(s.c)); return [['N', `${Math.round(N)}`], ['dN/dt', `${Math.round(X.r * N)} por año`]]; } },
  epop: { text: "La población misma. Cada punto son diez individuos.", facts: s => [['N', `${Math.round(M.expN(M.expT(s.c)))}`]] },
  lexp: { text: "Crecimiento exponencial con la misma r_max, para comparar. Las dos curvas coinciden solo mientras N está muy por debajo de K.", facts: () => [] },
  lK: { text: `La capacidad de carga, K = ${L.K}: la mayor población que el hábitat puede sostener.`, facts: () => [['K', `${L.K}`], ['K/2', `${L.K / 2}`]] },
  lcurve: { text: "Crecimiento logístico: casi exponencial al principio, más rápido en K/2 y estabilizándose en K.", facts: s => { const t = M.logT(s.c); return [['t', `${F(t, 1)} yr`], ['N', `${Math.round(M.logN(t))}`]]; } },
  ltan: { text: "La tasa de crecimiento dN/dt = r_max N (K − N)/K: pequeña al principio, máxima en K/2 y cero en K.", facts: s => { const N = M.logN(M.logT(s.c)); return [['N', `${Math.round(N)}`], ["(K − N)/K", F((L.K - N) / L.K)], ['dN/dt', `${F(M.logRate(N), 1)} por año`]]; } },
  lpop: { text: "La población. Cada punto son diez individuos.", facts: s => [['N', `${Math.round(M.logN(M.logT(s.c)))}`]] },
  prey: { text: "Las presas. Aumentan cuando hay pocos depredadores y se desploman cuando hay muchos.", facts: s => { const t = M.ppT(s.c); return [['year', F(t, 1)], ['prey', `${Math.round(M.prey(t))}`]]; } },
  pred: { text: "Los depredadores. Su número sigue al de las presas, un cuarto de ciclo después.", facts: s => { const t = M.ppT(s.c); return [['year', F(t, 1)], ['predators', `${Math.round(M.pred(t))}`]]; } },
  quadA: { text: `Parcela A: ${Q.even.join(', ')} plantas de cuatro especies. Los números parejos dan un índice de Simpson alto.`, facts: s => [["índice de Simpson", F(M.SDI_EVEN)], ["plantas en pie", pct(M.standing(Q.even, M.blight(s.c)))]] },
  quadB: { text: `Parcela B: ${Q.uneven.join(', ')}. Las mismas cuatro especies, pero una domina, así que el índice es bajo.`, facts: s => [["índice de Simpson", F(M.SDI_UNEVEN)], ["plantas en pie", pct(M.standing(Q.uneven, M.blight(s.c)))]] },
  blight: { text: `La especie roja, atacada por una enfermedad que mata solo a esa especie. Donde es una de cuatro especies parejas se pierde poco; donde domina, se pierde la mayor parte de la parcela.`, facts: s => [['wilted', pct(M.blight(s.c))]] },
  ...Object.fromEntries(M.NODES.map(n => [n.key, { text: {
    phyto: "Fitoplancton: los productores del lago. Los mejillones cebra lo filtran del agua.",
    zoo: "El zooplancton se alimenta de fitoplancton; con menos alimento, hay menos zooplancton.",
    native: "Los mejillones nativos también filtran fitoplancton. Pierden su alimento a manos del invasor y quedan asfixiados cuando los mejillones cebra se fijan en sus conchas.",
    zebra: "Mejillones cebra: introducidos, sin depredadores, parásitos ni competidores que los frenen, crecen exponencialmente.",
    smallfish: "Los peces pequeños comen zooplancton, así que la pérdida les llega un nivel más arriba.",
    bigfish: "El walleye, un depredador tope, come peces pequeños: la pérdida le llega al final y en menor medida.",
  }[n.key], facts: s => n.key === 'zebra' ? [["abundancia (del máximo)", pct(n0(s))]] : [["tamaño respecto a antes de la invasión", rel(n.key, s)]] }])),
  links: { text: "Cada enlace apunta del que es comido al que come, igual que fluye la energía.", facts: () => [] },
};
