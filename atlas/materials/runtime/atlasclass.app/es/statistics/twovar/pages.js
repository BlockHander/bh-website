// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const F = M.FEMUR, L = M.LS, C = M.CAT;
const A1 = L.a.toFixed(1), B2 = L.b.toFixed(2), R2 = L.r.toFixed(2), R3 = L.r.toFixed(3);
// the femur data, in two rows of seven pairs
const half = F.n / 2;
const femurTable = [0, half].map(o => `<table class="data"><tr><th>fémur (cm)</th>${F.x.slice(o, o + half).map(v => `<td>${v.toFixed(1)}</td>`).join('')}</tr><tr><th>estatura (cm)</th>${F.y.slice(o, o + half).map(v => `<td>${v.toFixed(1)}</td>`).join('')}</tr></table>`).join('');
// the two-way table, with its totals
const twoWay = `<table class="data"><tr><th></th>${C.cols.map(c => `<th>${c}</th>`).join('')}<th>total</th></tr>
  ${C.rows.map((r, i) => `<tr><th>${r}</th>${C.n[i].map(v => `<td>${v}</td>`).join('')}<td>${M.ROWT[i]}</td></tr>`).join('')}
  <tr><th>total</th>${M.COLT.map(v => `<td>${v}</td>`).join('')}<td>${M.TOT}</td></tr></table>`;
const condTable = `<table class="data"><tr><th></th>${C.cols.map(c => `<th>${c}</th>`).join('')}</tr>
  ${C.rows.map((r, i) => `<tr><th>${r}</th>${M.COND[i].map(v => `<td>${pc(v)}</td>`).join('')}</tr>`).join('')}
  <tr><th>todos</th>${M.MARG.map(v => `<td>${pc(v)}</td>`).join('')}</tr></table>`;
const K = M.KINDS, XF = M.XFITS, XK = M.XP.keys;
const PRED = M.yhat(M.PRED.x), FAR = M.yhat(M.PRED.far);
const RX = F.x[M.RMAX], RY = F.y[M.RMAX], RYH = M.yhat(RX);
const LG = M.FIT_LOG, LA = LG.a.toFixed(3), LB = LG.b.toFixed(4);

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Exploración de datos de dos variables", sub: "diagramas de dispersión y la recta de mínimos cuadrados",
    body: `
      <p class="lede">Dos cosas medidas en cada individuo: ¿una dice algo sobre la otra y cuánto?</p>
      <p>Los científicos forenses estiman la estatura de una persona a partir de un solo hueso. La figura grafica la longitud del fémur (hueso del muslo) contra la estatura de ${F.n} adultos. Las personas más altas tienen fémures más largos y los puntos quedan cerca de una recta.</p>
      <p>¿Qué recta? Una recta trazada entre los puntos falla en cada uno por un <b>residuo</b>, en rojo. Eleva al cuadrado cada residuo (los cuadrados rojos) y suma sus áreas. Al girar la recta de prueba, el área total cambia; la <b>recta de mínimos cuadrados</b> es la que la hace mínima: aquí <i>ŷ</i> = ${A1} + ${B2}<i>x</i>, con un área total de ${M.SSE.toFixed(0)} cm².</p>
      <p>El capítulo empieza con las variables categóricas (tablas de doble entrada, gráficas de barras, porcentajes condicionales), luego describe diagramas de dispersión, mide la asociación lineal con la <b>correlación</b> <i>r</i>, ajusta y revisa la recta de mínimos cuadrados, y pregunta qué le hace un solo punto inusual, o una curva.</p>
    `,
    cam: { target: [ST.fit - 0.2, 0.3, 0], az: -4, el: 4, dist: 54 }, lit: 'squares', look: {}, scene: 'fit',
    fig: "La recta de mínimos cuadrados",
  },
  {
    kicker: '2.1', title: "¿Están relacionadas las variables?", sub: "¿un patrón o el azar?",
    body: `
      <p class="lede">Dos variables están <b>asociadas</b> cuando conocer el valor de una te dice algo sobre el valor de la otra.</p>
      <p>La estadística empieza con una pregunta sobre la variación. ¿Los adultos con fémures más largos tienden a ser más altos? ¿El modo en que un estudiante llega a la escuela depende de dónde vive? Cada pregunta relaciona dos variables medidas en los mismos individuos.</p>
      <p>Los datos siempre varían, así que puede aparecer algún patrón solo por azar. La figura lo pone a prueba. A la izquierda están los pares reales, <i>r</i> = ${R2}. A la derecha, las mismas ${F.n} estaturas se mezclan al azar entre los mismos ${F.n} fémures, una y otra vez. Mezclar rompe cualquier vínculo real, así que el patrón que quede es azar.</p>
      <p>Abajo, la correlación de cada una de ${M.SHUF.k} mezclas. Se dispersan alrededor de 0 y la más alejada es ${f(M.SHUF_R[M.SHUF_R.map(Math.abs).indexOf(M.SHUF_MAX)])}. La ${R2} real queda más allá de todas: el azar por sí solo no es una explicación creíble para un patrón tan fuerte.</p>
      <p>Ese es el razonamiento de todo el curso en miniatura: pregunta qué produciría el azar por sí solo y observa si los datos se parecen a eso. Las unidades posteriores lo hacen exacto.</p>
    `,
    cam: { target: [ST.shuffle + 0.1, 0, 0], az: -3, el: 3, dist: 50 }, lit: 'shuffled', look: {}, scene: 'shuffle',
    fig: "Los pares reales y los pares barajados",
  },
  {
    kicker: '2.2', title: "Dos variables categóricas", sub: "tablas de doble entrada y gráficas de barras",
    body: `
      <p class="lede">Una <b>tabla de doble entrada</b> cuenta los individuos en cada combinación de dos variables categóricas.</p>
      <p>A ${M.TOT} estudiantes se les preguntó dónde viven y cómo suelen llegar a la escuela:</p>
      ${twoWay}
      <p>Los totales de los bordes son los conteos <b>marginales</b>: cada variable por separado. ${M.COLT[2]} de los ${M.TOT} estudiantes llegan en auto, sin importar el lugar.</p>
      <p>Las <b>barras lado a lado</b> (izquierda) dibujan los conteos. Son fáciles de leer, pero difíciles de comparar cuando los grupos tienen tamaños distintos: hay ${M.ROWT[1]} estudiantes de suburbio pero solo ${M.ROWT[2]} de zona rural, así que los conteos engañan.</p>
      <p>Las <b>barras segmentadas</b> (derecha) lo resuelven: cada grupo es una barra de altura 100%, dividida en las proporciones de sus propios estudiantes. Los estudiantes rurales llegan en auto ${pc(M.COND[2][2])} de las veces, los de la ciudad ${pc(M.COND[0][2])}. Un <b>gráfico de mosaico</b> (2.3) además hace que el ancho de cada barra corresponda al tamaño de su grupo.</p>
      <p>Elige según la pregunta qué variable divide las barras. Para comparar cómo viajan los lugares, haz una barra por lugar.</p>
    `,
    cam: { target: [ST.table - 7.6, 1.8, 0], az: -8, el: 8, dist: 48 }, lit: 'sideby', look: {}, scene: 'table',
    fig: "Frecuencias y proporciones",
  },
  {
    kicker: '2.3', title: "Conjunta, marginal y condicional", sub: "tres tipos de frecuencia relativa",
    body: `
      <p class="lede">Una frecuencia relativa divide una cuenta entre un total. El total entre el que dividas determina su significado.</p>
      <ul>
        <li><b>Conjunta</b>: una celda entre el total de la tabla. ${C.n[2][2]} de ${M.TOT} estudiantes son rurales y van en auto: ${C.n[2][2]}/${M.TOT} = ${pc(M.JOINT[2][2], 1)}.</li>
        <li><b>Marginal</b>: el total de un renglón o una columna entre el total de la tabla. ${M.COLT[2]}/${M.TOT} = ${pc(M.MARG[2])} de todos los estudiantes van en auto.</li>
        <li><b>Condicional</b>: una celda entre el total de su propio renglón o columna. De los estudiantes rurales, ${C.n[2][2]}/${M.ROWT[2]} = ${pc(M.COND[2][2])} van en auto. De quienes van en auto, ${C.n[2][2]}/${M.COLT[2]} = ${pc(M.COLCOND[2][2], 1)} son rurales.</li>
      </ul>
      <p>Las dos últimas son distintas: «de los estudiantes rurales, la proporción que va en auto» y «de quienes van en auto, la proporción rural» se dividen entre totales diferentes. Lee el enunciado y busca el grupo que aparece después de <i>de</i> o de <i>dado</i>: ese total es el denominador.</p>
      <p>El <b>gráfico de mosaico</b> muestra las tres a la vez. El ancho de cada columna es la proporción marginal de su lugar; la altura de cada bloque es una proporción condicional dentro del lugar; por eso el área de cada bloque es una proporción conjunta. El bloque rural en auto es ${pc(M.JOINT[2][2], 1)} de todo el mosaico.</p>`,
    cam: { target: [ST.table + 2.6, 1.8, 0], az: 6, el: 8, dist: 46 }, lit: 'mosaic', look: {}, scene: 'table',
    fig: "El área es una proporción conjunta",
  },
  {
    kicker: '2.3', title: "Asociación entre variables categóricas", sub: "comparar las distribuciones condicionales",
    body: `
      <p class="lede">Dos variables categóricas están asociadas cuando la distribución condicional de una difiere entre las categorías de la otra.</p>
      <p>Las distribuciones condicionales del medio de transporte, para cada lugar y para todos los estudiantes juntos:</p>
      ${condTable}
      <p>Si el transporte no dependiera del lugar, todos los renglones coincidirían con el renglón «todos», y las barras segmentadas se cortarían a la misma altura. No es así: la proporción de quienes van en auto aumenta de ${pc(M.COND[0][2])} en la ciudad a ${pc(M.COND[1][2])} en los suburbios y ${pc(M.COND[2][2])} en el campo, mientras que la de quienes caminan o van en bicicleta baja de ${pc(M.COND[0][0])} a ${pc(M.COND[2][0])}. Existe una asociación entre el lugar donde vive un estudiante y cómo llega a la escuela.</p>
      <p>Compara <b>porcentajes</b>, no conteos. ${C.n[1][2]} estudiantes suburbanos en auto superan a ${C.n[2][2]} rurales, y aun así una proporción menor de los estudiantes suburbanos va en auto.</p>
      <p>Una asociación en los datos no es prueba de causa. Vivir en el campo no necesariamente causa que se use auto: la distancia a la escuela, una variable que no está en la tabla, puede explicar gran parte. El capítulo 8 prueba si una diferencia así podría deberse al azar (la prueba χ²).</p>`,
    cam: { target: [ST.table - 3.1, 1.8, 0], az: -3, el: 6, dist: 34 }, lit: 'segmented', look: {}, scene: 'table',
    fig: "¿Las barras están divididas igual?",
  },
  {
    kicker: '2.4', title: "Diagramas de dispersión", sub: "dirección, forma, fuerza y características inusuales",
    body: `
      <p class="lede">Un <b>diagrama de dispersión</b> muestra dos variables cuantitativas medidas en los mismos individuos, con un punto por individuo.</p>
      <p>La variable <b>explicativa</b> va en el eje <i>x</i>: la que puede explicar o predecir. La variable <b>respuesta</b> va en el eje <i>y</i>: el resultado. Aquí la longitud del fémur explica la estatura.</p>
      ${femurTable}
      <p>Describe un diagrama de dispersión con cuatro características, en contexto:</p>
      <ul>
        <li><b>Dirección</b>: positiva (a mayor <i>x</i>, mayor <i>y</i>), negativa o ninguna.</li>
        <li><b>Forma</b>: lineal, curva o grupos.</li>
        <li><b>Fuerza</b>: qué tan cerca siguen los puntos la forma: fuerte, moderada o débil.</li>
        <li><b>Características inusuales</b>: valores atípicos, huecos, grupos.</li>
      </ul>
      <p>Aquí: hay una asociación lineal, positiva y fuerte entre la longitud del fémur y la estatura de estos adultos, sin valores atípicos claros. Los diagramas pequeños muestran otros patrones: uno negativo más débil, una curva fuerte y ninguno.</p>`,
    cam: { target: [ST.kinds - 3.5, 0.3, 0], az: -3, el: 3, dist: 62 }, lit: 'femur', look: {}, scene: 'kinds',
    fig: "Cuatro características que describir",
  },
  {
    kicker: '2.5', title: "Correlación", sub: "la fuerza de una asociación lineal, como un número",
    body: `
      <p class="lede">La <b>correlación</b> <i>r</i> mide la dirección y la fuerza de una asociación lineal entre dos variables cuantitativas.</p>
      <div class="eq">${tex(String.raw`r = \frac{1}{n-1}\sum \left(\frac{x_i-\bar x}{s_x}\right)\left(\frac{y_i-\bar y}{s_y}\right)`)}</div>
      <p>Estandariza cada variable: <i>z<sub>x</sub></i> y <i>z<sub>y</sub></i> indican a cuántas desviaciones estándar está un valor de su media. Las rectas en las medias dividen la gráfica en cuatro cuadrantes. Un punto arriba y a la derecha (o abajo y a la izquierda) tiene un producto <i>z<sub>x</sub>z<sub>y</sub></i> positivo, un rectángulo rojo; arriba y a la izquierda o abajo y a la derecha, uno negativo, azul.</p>
      <p>Suma las áreas con signo y divide entre <i>n</i> − 1. Para los fémures, ${F.n} productos suman ${M.PROD_SUM.toFixed(3)}, y ${M.PROD_SUM.toFixed(3)}/${F.n - 1} = ${R3}. Casi toda el área es roja: una asociación positiva fuerte.</p>
      <p><i>r</i> está entre −1 y 1. Su signo es la dirección; su tamaño es la fuerza: cerca de ±1 los puntos están cerca de una recta, cerca de 0 no hay patrón <i>lineal</i>. Interprétala en contexto: <i>r</i> = ${R2} indica que hay una asociación lineal, positiva y fuerte entre la longitud del fémur y la estatura.</p>
      <p>En el examen, calcula <i>r</i> con calculadora; entiende qué significa.</p>`,
    cam: { target: [ST.corr - 2.4, 0, 0], az: -3, el: 3, dist: 42 }, lit: 'products', look: {}, scene: 'corr',
    fig: "Suma de los productos",
  },
  {
    kicker: '2.5', title: "Lo que r no dice", sub: "solo lineal, sensible a valores atípicos, no implica causalidad",
    body: `
      <p class="lede"><i>r</i> es un resumen de un patrón de línea recta. Mira siempre primero el diagrama de dispersión.</p>
      <ul>
        <li><b>Solo lineal.</b> La gráfica roja tiene una relación curva fuerte, y aun así <i>r</i> = ${f(K.curved.r)}. Una <i>r</i> cercana a 0 significa que no hay asociación <i>lineal</i>, no que no haya asociación. Una <i>r</i> alta tampoco prueba que una recta sea la forma correcta.</li>
        <li><b>Sin unidades.</b> <i>r</i> no cambia si cualquiera de las variables cambia de unidades: con los fémures en pulgadas, <i>r</i> sigue siendo ${M.R_IN.toFixed(3)}. Intercambiar <i>x</i> y <i>y</i> tampoco la cambia.</li>
        <li><b>No es resistente.</b> Como la media, <i>r</i> puede cambiar mucho por un solo punto atípico (2.9).</li>
        <li><b>No es causalidad.</b> Una correlación fuerte no significa que cambiar <i>x</i> cambie <i>y</i>. Una <b>variable de confusión</b> puede influir en ambas (las ventas de helados y los ahogamientos aumentan con el calor del verano), o la relación puede ir en sentido contrario. Solo un experimento bien diseñado (capítulo 3) demuestra causa.</li>
      </ul>
      <p>Los cuatro diagramas pequeños: ${K.pos.name}, <i>r</i> = ${f(K.pos.r)}; ${K.neg.name}, <i>r</i> = ${f(K.neg.r)}; ${K.curved.name}, <i>r</i> = ${f(K.curved.r)}; ${K.none.name}, <i>r</i> = ${f(K.none.r)}.</p>`,
    cam: { target: [ST.kinds + 1.8, 0.1, 0], az: 0, el: 3, dist: 37 }, lit: 'curved', look: {}, scene: 'kinds',
    fig: "Asociación fuerte, pero r cercana a 0",
  },
  {
    kicker: '2.6', title: "Modelos de regresión lineal", sub: "una recta para predecir y a partir de x",
    body: `
      <p class="lede">Una <b>recta de regresión</b> modela cómo cambia una respuesta <i>y</i> con una variable explicativa <i>x</i>, y predice <i>y</i> para una <i>x</i> dada.</p>
      <div class="eq">${tex(String.raw`\hat y = a + bx = ${A1} + ${B2}\,x`)}</div>
      <p><i>ŷ</i> (y gorro) es un valor <b>predicho</b>, no observado: escribe el gorro. <i>b</i> es la pendiente y <i>a</i> la ordenada al origen de <i>y</i>. Escribe el modelo en contexto: estatura predicha = ${A1} + ${B2} (longitud del fémur).</p>
      <p><b>Predicción.</b> Para un fémur de ${M.PRED.x.toFixed(1)} cm, <i>ŷ</i> = ${A1} + ${B2}(${M.PRED.x.toFixed(1)}) = ${PRED.toFixed(1)} cm. Esa es la estatura promedio que da el modelo para adultos con esa longitud de fémur; cualquiera de ellos puede ser más alto o más bajo.</p>
      <p><b>Extrapolación</b> es predecir fuera del rango de <i>x</i> en los datos, aquí de ${M.XR[0].toFixed(1)} a ${M.XR[1].toFixed(1)} cm. La recta no tiene evidencia ahí: la forma puede cambiar. Un fémur de ${M.PRED.far.toFixed(0)} cm de un niño da <i>ŷ</i> = ${FAR.toFixed(1)} cm, con un modelo construido solo con adultos. En la figura el punto se vuelve gris cada vez que sale del rango de los datos.</p>`,
    cam: { target: [ST.line, 0.1, 0], az: -3, el: 3, dist: 40 }, lit: 'predict', look: {}, scene: 'line',
    fig: "Sube hasta la recta, ve hasta ŷ",
  },
  {
    kicker: '2.7', title: "Residuos", sub: "lo que la recta no capta y la gráfica de residuos",
    body: `
      <p class="lede">Un <b>residuo</b> es un valor observado menos su valor predicho: qué tan arriba o abajo de la recta queda el punto.</p>
      <div class="eq">${tex(String.raw`\text{residual} = y - \hat y`)}</div>
      <p>El adulto con fémur de ${RX.toFixed(1)} cm mide ${RY.toFixed(1)} cm. La recta predice ${RYH.toFixed(1)} cm, así que el residuo es ${RY.toFixed(1)} − ${RYH.toFixed(1)} = ${f(RY - RYH, 1)} cm: ${f(RY - RYH, 1)} cm más alto de lo predicho. Un residuo negativo significa que la recta sobreestimó. Para la recta de mínimos cuadrados, los residuos suman 0.</p>
      <p>Una <b>gráfica de residuos</b> representa cada residuo contra <i>x</i> (o contra <i>ŷ</i>). En la figura cada residuo baja desde el diagrama de dispersión hasta la gráfica de abajo: la recta puesta en horizontal en 0.</p>
      <ul>
        <li><b>Sin patrón</b>, una dispersión pareja alrededor de 0: un modelo lineal es adecuado. Eso es lo que muestran los fémures.</li>
        <li><b>Una curva</b> en los residuos: la relación no es lineal; otra forma ajustaría mejor (2.9).</li>
        <li><b>Un abanico</b>, con dispersión que crece con <i>x</i>: las predicciones son menos precisas para <i>x</i> grandes.</li>
      </ul>
      <p>Una gráfica de residuos muestra el patrón restante con más claridad que el diagrama de dispersión, porque se ha quitado la tendencia de la recta.</p>`,
    cam: { target: [ST.resid, 0.5, 0], az: -3, el: 3, dist: 44 }, lit: 'residplot', look: {}, scene: 'resid',
    fig: "La recta tendida",
  },
  {
    kicker: '2.8', title: "Regresión por mínimos cuadrados", sub: "la recta que hace más pequeños los residuos al cuadrado",
    body: `
      <p class="lede">La <b>recta de regresión de mínimos cuadrados</b> es la recta que hace la suma de los residuos al cuadrado lo más pequeña posible.</p>
      <p>A la derecha, la suma de los residuos al cuadrado para cada pendiente (cada recta que pasa por el punto de las medias): una parábola, con su mínimo en <i>b</i> = ${B2}. Cualquier otra pendiente da un total mayor.</p>
      <div class="eq">${tex(String.raw`b = r\,\frac{s_y}{s_x} = ${R3}\cdot\frac{${L.sy.toFixed(3)}}{${L.sx.toFixed(3)}} = ${L.b.toFixed(3)} \qquad a = \bar y - b\bar x = ${L.my.toFixed(2)} - ${L.b.toFixed(3)}(${L.mx.toFixed(2)}) = ${L.a.toFixed(1)}`)}</div>
      <p>Así, la recta siempre pasa por (<i>x̄</i>, <i>ȳ</i>) = (${L.mx.toFixed(2)}, ${L.my.toFixed(2)}), y su pendiente tiene el signo de <i>r</i>. Un aumento de una desviación estándar en <i>x</i> predice un aumento de <i>r</i> desviaciones estándar en <i>y</i>: menos de una, la «regresión a la media».</p>
      <p><b>Interpretación.</b> Pendiente: por cada 1 cm adicional de longitud del fémur, la estatura predicha aumenta unos ${B2} cm. Ordenada al origen: un adulto con un fémur de 0 cm tendría una estatura predicha de ${A1} cm; eso es extrapolación y aquí no tiene significado, como suele pasar con la ordenada al origen.</p>
      <p>Hacer la regresión de <i>x</i> sobre <i>y</i> da una recta diferente. Predice la respuesta a partir de la variable explicativa, no al revés.</p>`,
    cam: { target: [ST.fit + 0.4, 0.2, 0], az: 4, el: 4, dist: 52 }, lit: 'sse', look: {}, scene: 'fit',
    fig: "Es mínima en la pendiente de mínimos cuadrados",
  },
  {
    kicker: '2.8', title: "r² y s", sub: "qué tan bien ajusta la recta y qué tanto se equivoca normalmente",
    body: `
      <p class="lede">Dos números indican qué tan buenas son las predicciones de la recta: el <b>coeficiente de determinación</b> <i>r</i><sup>2</sup> y la <b>desviación estándar de los residuos</b> <i>s</i>.</p>
      <p>El software imprime la recta así:</p>
      <table class="data"><tr><th>Predictor</th><th>Coef</th><th>SE Coef</th></tr><tr><td>Constante</td><td>${L.a.toFixed(3)}</td><td>${M.SE_A.toFixed(3)}</td></tr><tr><td>Fémur</td><td>${L.b.toFixed(4)}</td><td>${L.seB.toFixed(4)}</td></tr></table>
      <p class="data">S = ${L.s.toFixed(4)} &ensp; R-sq = ${pc(L.r2, 1)}</p>
      <p>Lee <i>a</i> junto a Constante y <i>b</i> junto a la variable explicativa: <i>ŷ</i> = ${A1} + ${B2}<i>x</i>. (SE Coef corresponde al capítulo 9.)</p>
      <p><b><i>r</i><sup>2</sup></b> = ${pc(L.r2, 1)}: sin la recta, las desviaciones al cuadrado de las estaturas respecto de <i>ȳ</i> suman ${M.SST.toFixed(0)} cm²; respecto de la recta, ${M.SSE.toFixed(0)}. La recta elimina 1 − ${M.SSE.toFixed(0)}/${M.SST.toFixed(0)} = ${pc(L.r2, 1)} de esa variación. En contexto: aproximadamente ${pc(L.r2, 1)} de la variación de la estatura se explica por el modelo lineal con la longitud del fémur.</p>
      <p><b><i>s</i></b> = ${L.s.toFixed(2)} cm, calculada a partir de los residuos (se divide entre <i>n</i> − 2):</p>
      <div class="eq">${tex(String.raw`s = \sqrt{\frac{\sum (y_i - \hat y_i)^2}{n-2}} = \sqrt{\frac{${M.SSE.toFixed(1)}}{${F.n - 2}}} = ${L.s.toFixed(2)}\ \text{cm}`)}</div>
      <p>En contexto: las estaturas reales suelen diferir de las que predice la recta en unos ${L.s.toFixed(1)} cm. La banda azul es <i>ŷ</i> ± <i>s</i>.</p>`,
    cam: { target: [ST.line, 0.1, 0], az: 3, el: 3, dist: 40 }, lit: 'band', look: {}, scene: 'line',
    fig: "Por lo general a una distancia s de la recta",
  },
  {
    kicker: '2.9', title: "Valores atípicos, apalancamiento e influencia", sub: "lo que un solo punto puede hacerle a la recta",
    body: `
      <p class="lede">Un punto inusual puede cambiar mucho una regresión, o casi nada. Su ubicación decide cuál de los dos casos ocurre.</p>
      <ul>
        <li>Un <b>valor atípico</b> en regresión es un punto con un residuo grande: muy por encima o por debajo de la recta.</li>
        <li>Un punto de <b>alto apalancamiento</b> tiene un valor de <i>x</i> lejos de <i>x̄</i>. Puede inclinar la recta.</li>
        <li>Un punto <b>influyente</b> es aquel cuya eliminación cambia notablemente la pendiente, la ordenada al origen o la correlación. Los puntos de alto apalancamiento suelen serlo.</li>
      </ul>
      <p>El punto rojo se agrega a los ${F.n} adultos y se mueve. La recta gris es la que se obtiene sin él:</p>
      <table class="data"><tr><th>el punto 15</th><th><i>b</i></th><th><i>a</i></th><th><i>r</i></th></tr>
        <tr><td>ninguno</td><td>${L.b.toFixed(2)}</td><td>${L.a.toFixed(1)}</td><td>${R3}</td></tr>
        ${XK.map((k, i) => `<tr><td>(${k.x}, ${k.y.toFixed(1)})</td><td>${XF[i].b.toFixed(2)}</td><td>${XF[i].a.toFixed(1)}</td><td>${XF[i].r.toFixed(3)}</td></tr>`).join('')}</table>
      <p>Muy a la derecha y sobre la recta: alto apalancamiento, pero no influye en la pendiente; incluso aumenta <i>r</i>. Muy a la derecha y debajo de la recta: arrastra la pendiente de ${L.b.toFixed(2)} a ${XF[1].b.toFixed(2)}, es influyente. Cerca de <i>x̄</i> y muy arriba: un valor atípico que reduce <i>r</i> a ${XF[2].r.toFixed(3)} pero casi no mueve la pendiente.</p>
      <p>Nunca elimines sin más un punto inusual. Revisa si hay un error; si es real, presenta el ajuste con él y sin él.</p>`,
    cam: { target: [ST.infl - 0.5, 0.2, 0], az: -3, el: 3, dist: 40 }, lit: 'mover', look: {}, scene: 'infl',
    fig: "Un punto, desplazado",
  },
  {
    kicker: '2.9', title: "Transformar para obtener una recta", sub: "los logaritmos enderezan el crecimiento exponencial",
    body: `
      <p class="lede">Cuando un diagrama de dispersión se curva, transformar una variable puede hacerlo lineal; entonces la recta de mínimos cuadrados puede modelarlo.</p>
      <p>Se contó un cultivo de bacterias cada hora durante ${M.BACT.t.length - 1} horas. Los conteos se curvan hacia arriba: cada hora multiplica el conteo en vez de sumarle. Una recta ajusta mal aunque <i>r</i> = ${M.FIT_RAW.r.toFixed(3)}: su gráfica de residuos es una curva clara.</p>
      <p>Toma logaritmos de los conteos. El crecimiento exponencial se vuelve lineal: la figura pasa de uno a otro. Respecto de <i>t</i>, log<sub>10</sub>(conteo) es recto, <i>r</i> = ${LG.r.toFixed(3)}, y sus residuos no muestran patrón.</p>
      <div class="eq">${tex(String.raw`\widehat{\log_{10}(\text{count})} = ${LA} + ${LB}\,t`)}</div>
      <p><b>Predecir</b> requiere deshacer la transformación. En <i>t</i> = ${M.LOGT.at} horas: log<sub>10</sub>(conteo) = ${LA} + ${LB}(${M.LOGT.at}) = ${(LG.a + LG.b * M.LOGT.at).toFixed(3)}, así que conteo ≈ 10<sup>${(LG.a + LG.b * M.LOGT.at).toFixed(3)}</sup> = ${M.LOG_PRED.toFixed(0)}. La pendiente indica que el conteo predicho se multiplica por 10<sup>${LG.b.toFixed(4)}</sup> = ${M.GROWTH.toFixed(3)} cada hora.</p>
      <p>Otras curvas requieren otras transformaciones: log <i>y</i> contra log <i>x</i> endereza un modelo de <b>potencia</b>, <i>y</i> = <i>ax<sup>b</sup></i>; una raíz cuadrada o un recíproco pueden enderezar otras. Elige la transformación cuya gráfica de residuos no muestre patrón.</p>`,
    cam: { target: [ST.logt, 0.6, 0], az: -3, el: 3, dist: 44 }, lit: 'bactres', look: {}, scene: 'logt',
    fig: "De una curva a una recta",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const slope = s => M.fitSlope(M.clk(s, 'fit'));
const lineFacts = () => [['ŷ', `${A1} + ${B2}x`], ['r', R3], ['r²', L.r2.toFixed(3)], ['s', `${L.s.toFixed(2)} cm`]];
const at = s => M.xpAt(M.clk(s, 'infl'));
export const PLATES = {
  points: { text: `${F.n} adultos: longitud del fémur en x, la variable explicativa; estatura en y, la variable de respuesta. Un patrón fuerte, positivo y lineal.`, facts: () => [['n', `${F.n}`], ['x̄', `${L.mx.toFixed(2)} cm`], ['ȳ', `${L.my.toFixed(2)} cm`], ['r', R3]] },
  trial: { text: "Una recta de prueba que pasa por el punto medio (x̄, ȳ), girando. Toda recta que pasa por ese punto deja residuos que suman 0; los mínimos cuadrados eligen entre ellas según la suma de sus cuadrados.", facts: s => [["pendiente actual", f(slope(s), 3)], ["pendiente de mínimos cuadrados", L.b.toFixed(3)]] },
  squares: { text: "Cada cuadrado rojo tiene el residuo como lado, así que su área es el residuo al cuadrado. Los mínimos cuadrados hacen que el área total sea la menor. Elevar al cuadrado trata igual a los puntos por encima y por debajo, y penaliza más los errores grandes.", facts: s => [["área total actual", `${M.sse(slope(s)).toFixed(1)} cm²`], ["mínimo posible", `${M.SSE.toFixed(1)} cm²`]] },
  sse: { text: "La suma de los residuos al cuadrado para cada pendiente de una recta que pasa por (x̄, ȳ). Es una parábola; su punto más bajo es la pendiente de mínimos cuadrados, b = r·s_y/s_x.", facts: s => [["pendiente actual", f(slope(s), 3)], ["suma actual", `${M.sse(slope(s)).toFixed(1)} cm²`], ['minimum', `${M.SSE.toFixed(1)} cm² con b = ${L.b.toFixed(3)}`]] },
  real: { text: "Los pares reales: el fémur de cada adulto con la estatura de ese mismo adulto.", facts: () => [['r', R3]] },
  shuffled: { text: "Las mismas estaturas, asignadas a los fémures en orden aleatorio. Se rompe cualquier vínculo real, así que el patrón que queda se debe solo al azar.", facts: s => { const a = M.shufAt(M.clk(s, 'shuffle')); return [['shuffle', `${a.k + 1} of ${M.SHUF.k}`], ["r de este barajado", f(M.SHUF_R[a.k])]]; } },
  rdots: { text: "La correlación de cada reordenamiento, un punto cada una. El azar por sí solo da valores dispersos alrededor de 0; la r real, en rojo, queda más allá de todos ellos.", facts: () => [['shuffles', `${M.SHUF.k}`], ["mayor |r| por azar", M.SHUF_MAX.toFixed(2)], ["r real", R3]] },
  sideby: { text: "Los conteos en cada lugar, una barra por cada forma de trasladarse. Es difícil comparar las barras de grupos distintos cuando los grupos tienen tamaños diferentes.", facts: () => C.rows.map((r, i) => [r, C.n[i].join(' · ')]) },
  segmented: { text: "Cada lugar como 100%, dividido en las proporciones de sus estudiantes que caminan o van en bicicleta (gris), toman el autobús (azul) y llegan en auto (rojo); la última barra es el total de estudiantes. Los cortes a distintas alturas indican una asociación.", facts: () => [...C.rows.map((r, i) => [`${r}, en auto`, pc(M.COND[i][2])]), ["todos, en automóvil", pc(M.MARG[2])]] },
  mosaic: { text: "Cada columna es tan ancha como la proporción de todos los estudiantes que hay en ese lugar; cada bloque es tan alto como una proporción condicional dentro del lugar. Así, el área de cada bloque es una proporción conjunta de los 300.", facts: () => [["rural (ancho)", pc(M.ROWT[2] / M.TOT, 1)], ["en automóvil, de los rurales (alto)", pc(M.COND[2][2], 1)], ["rural y automóvil (área)", pc(M.JOINT[2][2], 1)]] },
  femur: { text: "Longitud del fémur (explicativa) contra estatura (respuesta): una asociación fuerte, positiva y lineal, sin valores atípicos claros.", facts: () => [['n', `${F.n}`], ['r', R3]] },
  kpos: { text: "Fuerte, positiva y lineal: los puntos están cerca de una recta ascendente.", facts: () => [['r', f(K.pos.r, 3)]] },
  kneg: { text: "Moderada, negativa y lineal: los puntos descienden de izquierda a derecha, con mucha dispersión.", facts: () => [['r', f(K.neg.r, 3)]] },
  curved: { text: "Una relación curva fuerte con r cercana a 0. r mide solo la asociación lineal: mira siempre la gráfica.", facts: () => [['r', f(K.curved.r, 3)]] },
  knone: { text: "Sin asociación: conocer x no dice nada sobre y.", facts: () => [['r', f(K.none.r, 3)]] },
  zpoints: { text: "Cada adulto en puntuaciones z: (x − x̄)/s_x en horizontal, (y − ȳ)/s_y en vertical. Los ejes ahora son las medias.", facts: () => [['x̄', `${L.mx.toFixed(2)} cm`], ['s_x', `${L.sx.toFixed(3)} cm`], ['ȳ', `${L.my.toFixed(2)} cm`], ['s_y', `${L.sy.toFixed(3)} cm`]] },
  products: { text: "Para cada punto, el rectángulo de (0, 0) a (z_x, z_y): su área es el producto z_x·z_y, roja si es positiva (arriba a la derecha, abajo a la izquierda), azul si es negativa.", facts: s => { const n = Math.floor(M.corrN(M.clk(s, 'corr'))); return [["productos sumados", `${n}`], ["su suma", f(M.partSum(n), 3)], ["los 14", M.PROD_SUM.toFixed(3)]]; } },
  rbar: { text: "Los productos sumados hasta ahora, divididos entre n − 1. Cuando están todos, la barra queda en r.", facts: s => { const n = Math.floor(M.corrN(M.clk(s, 'corr'))); return [["hasta ahora", f(M.partSum(n) / (F.n - 1), 3)], ['r', R3]]; } },
  lpoints: { text: "Los 14 adultos, en un tablero más amplio: espacio para ver dónde terminan los datos.", facts: () => [["rango del fémur", `${M.XR[0].toFixed(1)} a ${M.XR[1].toFixed(1)} cm`]] },
  lsrl: { text: "La recta de mínimos cuadrados. Continua sobre el rango de x de los datos; discontinua más allá, donde las predicciones son extrapolación.", facts: lineFacts },
  band: { text: "La recta más y menos s, la desviación estándar de los residuos: una predicción típica se equivoca en unos s.", facts: () => [['s', `${L.s.toFixed(2)} cm`], ['r²', pc(L.r2, 1)]] },
  predict: { text: "Desde x hacia arriba hasta la recta y de ahí hacia el lado: la estatura predicha ŷ. En gris cuando x está fuera de los datos, donde la predicción es extrapolación.", facts: s => { const x = M.predX(M.clk(s, 'line')); return [['x', `${x.toFixed(1)} cm`], ['ŷ', `${M.yhat(x).toFixed(1)} cm`], ['', M.inRange(x) ? "dentro de los datos" : 'extrapolation']]; } },
  rpoints: { text: "Los datos y la recta de mínimos cuadrados. El residuo de cada punto es su distancia vertical a la recta, y − ŷ.", facts: lineFacts },
  rods: { text: "Cada residuo como una varilla roja de ŷ hacia arriba o hacia abajo hasta y. Las varillas por encima y por debajo de la recta se equilibran: los residuos suman 0.", facts: s => { const k = M.resAt(M.clk(s, 'resid')).k; return k < F.n ? [['x', `${F.x[k].toFixed(1)} cm`], ['y', `${F.y[k].toFixed(1)} cm`], ['ŷ', `${M.yhat(F.x[k]).toFixed(1)} cm`], ['residual', `${f(L.res[k], 1)} cm`]] : [["suma de los residuos", f(Math.abs(L.res.reduce((a, b) => a + b, 0)) < 1e-9 ? 0 : L.res.reduce((a, b) => a + b, 0), 1)]]; } },
  residplot: { text: "Cada residuo contra x. Una dispersión uniforme y sin patrón alrededor de 0: un modelo lineal es adecuado para estos datos.", facts: () => [['largest', `${f(Math.max(...L.res), 1)} cm`], ['smallest', `${f(Math.min(...L.res), 1)} cm`], ['s', `${L.s.toFixed(2)} cm`]] },
  base: { text: "Los 14 adultos, sin cambios.", facts: () => [['b', L.b.toFixed(3)], ['r', R3]] },
  oldline: { text: "La recta de mínimos cuadrados de solo los 14 adultos, para comparar.", facts: () => [['ŷ', `${A1} + ${B2}x`], ['r', R3]] },
  newline: { text: "La recta de mínimos cuadrados de los 15 puntos, reajustada conforme se mueve el punto nuevo. Cuánto se aleja de la recta gris mide la influencia del punto.", facts: s => { const p = at(s), w = M.withPoint(p.x, p.y); return [['b', w.b.toFixed(3)], ['a', w.a.toFixed(1)], ['r', w.r.toFixed(3)]]; } },
  mover: { text: "Un punto adicional. Muy a la derecha tiene alto apalancamiento; debajo de la recta en ese lugar es influyente; cerca de x̄ y arriba es un valor atípico con poco efecto sobre la pendiente.", facts: s => { const p = at(s), w = M.withPoint(p.x, p.y); return [['point', `(${p.x.toFixed(1)}, ${p.y.toFixed(1)})`], ['now', XK[p.key].kind], ["b con él", w.b.toFixed(3)], ["b sin él", L.b.toFixed(3)]]; } },
  bact: { text: "Los conteos de cada hora: crecen por un factor cada hora, así que la curva se dobla hacia arriba. Sus logaritmos quedan sobre una recta.", facts: () => [['hours', `0 a ${M.BACT.t.length - 1}`], ["primer conteo", `${M.BACT.y[0]}`], ["último conteo", `${M.BACT.y.at(-1)}`]] },
  bactline: { text: "La recta de mínimos cuadrados ajustada a lo que se muestra ahora: los conteos, sus logaritmos o una mezcla mientras la figura pasa de uno a otro.", facts: s => { const w = M.bFit(M.logU(M.clk(s, 'logt'))); return [["r actual", w.r.toFixed(3)], ["r, conteos", M.FIT_RAW.r.toFixed(3)], ["r, log de los conteos", LG.r.toFixed(3)]]; } },
  bactres: { text: "Los residuos de esa recta. Para los conteos, una curva en forma de U: una recta no es la forma adecuada. Para los logaritmos, sin patrón.", facts: s => [['showing', M.logU(M.clk(s, 'logt')) < 0.5 ? 'count' : 'log₁₀(count)']] },
};
