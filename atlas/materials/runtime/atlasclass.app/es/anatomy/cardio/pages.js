// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const pathNow = s => M.PATH[M.cycle(s, 'flow', M.PATH.length).k];
const aboNow = s => M.ABO[M.cycle(s, 'abo', M.ABO.length).k];
const condNow = s => { const k = M.condAt(M.clk(s, 'ecg') % (2 * M.BEAT)); return k < 0 ? "ninguno: entre latidos" : M.COND[k].name; };
const receives = r => M.ABO.filter(d => M.canGive(d, r)).map(d => d.type).join(', ');

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Sangre, corazón y vasos", sub: "la sangre, el corazón como bomba, los vasos y la presión arterial, la linfa y la inmunidad",
    body: `
      <p class="lede">La sangre es un tejido conectivo con una matriz líquida. Transporta oxígeno, nutrimentos, hormonas, desechos y calor, defiende el cuerpo y sella sus propias fugas al coagularse.</p>
      <p>Si centrifugas un tubo de sangre, esta se separa. La figura muestra el resultado:</p>
      <ul>
        <li>El <b>plasma</b> arriba, cerca de ${M.SPUN.plasma}% del volumen.</li>
        <li>Una delgada <b>capa leucocitaria</b> de glóbulos blancos y plaquetas, menos de ${M.SPUN.buffy}%.</li>
        <li>Los <b>glóbulos rojos</b> abajo, cerca de ${M.SPUN.rbc}%. Ese porcentaje es el <b>hematocrito</b>.</li>
      </ul>
      ${tbl(["parte del plasma", 'what', 'role'], M.PLASMA)}
      ${tbl(["elemento formado", "cuántos", 'role'], M.CELLS)}
      <p>Todos los elementos formes provienen de células madre de la médula ósea roja (<b>hemopoyesis</b>). Este capítulo sigue a la sangre: sus células, sus grupos, el corazón que la bombea, los vasos que la conducen y el sistema linfático que devuelve lo que se escapa.</p>`,
    cam: { target: [ST.blood, 4.6, 0], az: -10, el: 6, dist: 34 }, lit: 'rbcLayer', look: {}, scene: 'blood',
    fig: "Sangre centrifugada",
  },
  {
    kicker: '6.1', title: "Glóbulos rojos y hemoglobina", sub: "cómo transporta oxígeno la sangre",
    body: `
      <p class="lede">Un glóbulo rojo (eritrocito) es una bolsa de hemoglobina. Los maduros no tienen núcleo ni mitocondrias, lo que deja espacio para más hemoglobina y hace que no usen nada del O₂ que transportan.</p>
      <p>Cada molécula de <b>hemoglobina</b> tiene ${M.RBC.hemes} cadenas de proteína, y cada una contiene un grupo <b>hemo</b> con un átomo de hierro que une una molécula de O₂, así que una hemoglobina transporta hasta ${M.RBC.hemes} O₂. En los pulmones, donde hay mucho O₂, la hemoglobina se carga; en los tejidos, donde hay poco, lo suelta. La figura lanza una célula de ida y vuelta.</p>
      <p>La forma de <b>disco bicóncavo</b> de la célula le da una gran superficie para el intercambio de gases y le permite doblarse al pasar por capilares más estrechos que ella. Los glóbulos rojos viven hasta ${M.RBC.life} días; luego los macrófagos del bazo y del hígado los destruyen, reciclan el hierro y convierten el grupo hemo en <b>bilirrubina</b>, que el hígado excreta en la bilis.</p>
      <p>La producción de glóbulos rojos la controla la <b>eritropoyetina (EPO)</b>, una hormona de los riñones que se libera cuando hay poco O₂ en la sangre, como a gran altitud. Tener muy pocos glóbulos rojos o muy poca hemoglobina es <b>anemia</b>.</p>`,
    cam: { target: [ST.rbc, 4.8, 0], az: -6, el: 8, dist: 36 }, lit: 'rbcCell', look: {}, scene: 'rbc',
    fig: "Carga y descarga",
  },
  {
    kicker: '6.2', title: "Tipos de sangre", sub: "los grupos ABO y Rh",
    body: `
      <p class="lede">Los glóbulos rojos llevan en la superficie moléculas llamadas <b>antígenos</b>, que son distintas en cada persona. Si una transfusión aporta células con un antígeno que el receptor no tiene, los anticuerpos del receptor se unen a ellas y hacen que se aglutinen y se rompan.</p>
      ${tbl(['type', "antígenos en los glóbulos rojos", "anticuerpos en el plasma", "puede recibir glóbulos rojos de"], M.ABO.map(t => [t.type, t.antigens.join(' and ') || 'none', t.antibodies, receives(t)]))}
      <p>La regla: los glóbulos rojos del donador no deben tener ningún antígeno que le falte al receptor. Por eso el tipo O (sin antígenos A ni B) puede dar glóbulos rojos a cualquiera, el <b>donador universal</b>, y el tipo AB (sin anti-A ni anti-B) puede recibir de cualquiera, el <b>receptor universal</b>. La figura ilumina cada tipo por turno.</p>
      <p>El grupo <b>Rh</b> añade un antígeno más (D): las personas Rh positivas lo tienen y las Rh negativas no. A diferencia de los anti-A y anti-B, los anticuerpos anti-Rh se forman solo después de una exposición, como cuando una madre Rh negativa lleva un bebé Rh positivo; un embarazo posterior con un bebé Rh positivo puede ser atacado (enfermedad hemolítica del recién nacido), lo cual se previene con una inyección que se le aplica a la madre.</p>`,
    cam: { target: [ST.abo, 4.6, 0], az: -6, el: 6, dist: 40 }, lit: 'typeA', look: {}, scene: 'abo',
    fig: "A, B, AB y O",
  },
  {
    kicker: '6.3', title: "El corazón y el recorrido de la sangre", sub: "cuatro cavidades, cuatro válvulas, dos circuitos",
    body: `
      <p class="lede">El corazón son dos bombas lado a lado. El lado derecho bombea la sangre a los pulmones; el lado izquierdo la bombea al resto del cuerpo.</p>
      <ol>${M.PATH.map(p => `<li><b>${p.name}:</b> ${p.say}.</li>`).join('')}</ol>
      <p>Las válvulas mantienen el flujo en un solo sentido: las válvulas <b>tricúspide</b> y <b>mitral</b> (bicúspide) entre las aurículas y los ventrículos, y las válvulas semilunares <b>pulmonar</b> y <b>aórtica</b>, donde la sangre sale de los ventrículos. Su cierre produce los ruidos cardiacos, “lub” (válvulas auriculoventriculares) y “dub” (válvulas semilunares).</p>
      <p>La <b>circulación pulmonar</b> es corta y de baja presión; la <b>circulación sistémica</b> llega a todos los órganos, por eso la pared del ventrículo izquierdo es mucho más gruesa. Los dos lados bombean el mismo volumen en cada latido. El propio músculo del corazón se alimenta por las <b>arterias coronarias</b>; si una se bloquea, parte de la pared se queda sin alimento: es un infarto (infarto de miocardio).</p>
      <p>La figura sigue la sangre por los dos circuitos, azul donde tiene poco O₂ y roja donde tiene mucho, e ilumina cada parada por turno. Está dibujada de frente, así que el lado derecho del corazón queda a tu izquierda.</p>`,
    cam: { target: [ST.flow, 4.6, 0], az: -8, el: 6, dist: 46 }, lit: 'lv', look: {}, scene: 'flow',
    fig: "Dos circuitos",
  },
  {
    kicker: '6.4', title: "El latido y el ECG", sub: "el sistema de conducción",
    body: `
      <p class="lede">El músculo cardiaco late por sí solo. Células especiales marcan el ritmo y reparten cada señal en orden, de modo que las aurículas se contraen antes que los ventrículos.</p>
      ${tbl(['part', 'does'], M.COND.map(c => [c.name, c.say]))}
      <p>Por sí solo, el nodo SA se activaría de ${M.SA[0]} a ${M.SA[1]} veces por minuto; en reposo, el nervio vago parasimpático lo frena a unas ${M.HR}. El retraso de unos ${M.AV_MS} ms del nodo AV da tiempo a que las aurículas terminen de vaciarse.</p>
      <p>Un <b>electrocardiograma (ECG)</b> registra estas señales desde la piel:</p>
      <ul>
        <li><b>Onda P:</b> las aurículas se despolarizan (y luego se contraen).</li>
        <li><b>Complejo QRS:</b> los ventrículos se despolarizan (y luego se contraen). Las aurículas se repolarizan al mismo tiempo, oculto en él.</li>
        <li><b>Onda T:</b> los ventrículos se repolarizan.</li>
      </ul>
      <p>La figura ilumina cada parte del sistema de conducción mientras el trazo (forma ilustrativa, ${M.HR} latidos por minuto) dibuja la onda correspondiente.</p>`,
    cam: { target: [ST.ecg, 6.2, 0], az: -6, el: 4, dist: 38 }, lit: 'sa', look: {}, scene: 'ecg',
    fig: "Señal y trazo",
  },
  {
    kicker: '6.5', title: "El ciclo cardiaco y el gasto cardiaco", sub: "sístole, diástole y cuánto bombea el corazón",
    body: `
      <p class="lede">Un latido del corazón, con su contracción (<b>sístole</b>) y su relajación (<b>diástole</b>), es un ciclo cardiaco. A ${M.HR} latidos por minuto dura 60/${M.HR} s = ${M.CC_MS} ms.</p>
      <ul>
        <li><b>Sístole auricular,</b> unos ${M.CC.atrial} ms: las aurículas terminan de llenar los ventrículos.</li>
        <li><b>Sístole ventricular,</b> unos ${M.CC.vsys} ms: los ventrículos se contraen, las válvulas AV se cierran, las válvulas semilunares se abren y se expulsa la sangre.</li>
        <li><b>Diástole,</b> unos ${M.CC.diast} ms: las cavidades se relajan y se llenan. Aquí ocurre la mayor parte del llenado, de forma pasiva.</li>
      </ul>
      <p>El ventrículo izquierdo se llena hasta unos ${M.EDV} mL (<b>volumen telediastólico</b>) y expulsa unos ${M.SV} mL, el <b>volumen sistólico</b>, y quedan unos ${M.ESV} mL. La figura dibuja el volumen durante un ciclo (tiempos ilustrativos).</p>
      <p>El <b>gasto cardiaco</b> es el volumen bombeado por minuto:</p>
      <p class="eq">GC = FC × VS = ${M.HR} latidos/min × ${M.SV} mL = ${M.HR * M.SV} mL/min ≈ ${M.CO} L/min</p>
      <p>casi todo el volumen de sangre cada minuto. El ejercicio puede multiplicarlo varias veces, al aumentar tanto la frecuencia cardiaca (nervios simpáticos, epinefrina) como el volumen sistólico (contracción más fuerte; más llenado, el mecanismo de <b>Frank-Starling</b>).</p>`,
    cam: { target: [ST.cycle, 5.8, 0], az: -6, el: 4, dist: 38 }, lit: 'lvVol', look: {}, scene: 'cycle',
    fig: "Llenado y vaciado",
  },
  {
    kicker: '6.6', title: "Vasos y presión arterial", sub: "arterias, capilares, venas; presión sistólica, diastólica y media",
    body: `
      <p class="lede">Las arterias llevan la sangre lejos del corazón, las venas la devuelven y los capilares, entre unas y otras, son donde ocurre el intercambio con los tejidos.</p>
      ${tbl(['vessel', 'wall', 'job'], M.VESSELS)}
      <p>La <b>presión arterial</b> es la fuerza de la sangre sobre las paredes de los vasos. En las arterias grandes oscila con cada latido: un valor normal en un adulto es <b>${M.BP.sys}/${M.BP.dia} mm Hg</b>, sistólica sobre diastólica. El promedio que impulsa el flujo es la <b>presión arterial media</b>:</p>
      <p class="eq">PAM = diastólica + (sistólica − diastólica)/3 = ${M.BP.dia} + (${M.BP.sys} − ${M.BP.dia})/3 ≈ ${Math.round(M.MAP)} mm Hg</p>
      <p>(El valor diastólico pesa más porque el corazón pasa más tiempo en diástole.) La presión desciende de forma constante a lo largo del circuito, con mayor pendiente en las <b>arteriolas</b>, cuyas paredes musculares determinan cuánta sangre recibe cada órgano. En las venas es baja, así que las venas dependen de las válvulas y de la compresión de los músculos esqueléticos que las rodean para devolver la sangre. La figura dibuja la presión a lo largo de la circulación sistémica (forma ilustrativa), con un pulso en cada latido.</p>
      <p>La presión arterial alta de largo plazo (<b>hipertensión</b>) fatiga al corazón y daña los vasos; muchas veces no da síntomas.</p>`,
    cam: { target: [ST.bp, 5.6, 0], az: -6, el: 4, dist: 40 }, lit: 'pressure', look: {}, scene: 'bp',
    fig: "La presión a lo largo del recorrido",
  },
  {
    kicker: '6.7', title: "Linfa e inmunidad", sub: "el sistema linfático; defensas innatas y adaptativas",
    body: `
      <p class="lede">En los capilares sale un poco más de líquido del que se reabsorbe. El <b>sistema linfático</b> recoge ese líquido, que ahora se llama <b>linfa</b>, y lo devuelve a la sangre por venas cercanas al corazón.</p>
      <p>En el camino, la linfa pasa por los <b>ganglios linfáticos</b>, que la filtran. Sus linfocitos se encuentran con los patógenos que lleve, por eso los ganglios se inflaman durante una infección. Otros órganos linfáticos son el <b>bazo</b> (filtra la sangre y elimina glóbulos rojos viejos), el <b>timo</b> (donde maduran los linfocitos T) y la médula ósea roja (donde se producen todas las células sanguíneas).</p>
      ${tbl(['defense', 'what', 'how'], M.DEFENSE)}
      <p>Las defensas innatas responden en minutos u horas, siempre de la misma manera. La respuesta adaptativa tarda días la primera vez, pero es específica y deja <b>células de memoria</b>, así que una segunda exposición se enfrenta rápido y con fuerza. Las <b>vacunas</b> aprovechan esto: una forma inofensiva del antígeno entrena de antemano al sistema adaptativo.</p>`,
    cam: { target: [ST.lymph - 0.6, 4.6, 0], az: -6, el: 8, dist: 46 }, lit: 'node', look: {}, scene: 'lymph',
    fig: "El líquido regresa a la sangre",
  },
];

const step = k => ({ text: `${M.PATH.find(p => p.key === k).name}: ${M.PATH.find(p => p.key === k).say}.`, facts: s => [["iluminado ahora", pathNow(s).name]] });
const cond = k => ({ text: `${M.COND.find(c => c.key === k).name}: ${M.COND.find(c => c.key === k).say}.`, facts: s => [["activo ahora", condNow(s)]] });
const typ = t => ({ text: `Tipo ${t.type}: antígenos ${t.antigens.join(' and ') || 'none'}; anticuerpos del plasma ${t.antibodies}.`, facts: () => [["puede recibir de", receives(t)]] });
export const PLATES = {
  tube: { text: "Un tubo de sangre después de centrifugarlo.", facts: () => [['plasma', `${M.SPUN.plasma}%`], ["capa leucocitaria", `menos de ${M.SPUN.buffy}%`], ["glóbulos rojos", `${M.SPUN.rbc}%`]] },
  rbcLayer: { text: "Los glóbulos rojos empacados: el hematocrito.", facts: () => [['hematocrit', `cerca de ${M.SPUN.rbc}%`]] },
  buffy: { text: "La capa leucocitaria: glóbulos blancos y plaquetas.", facts: () => [["glóbulos blancos", "5000–10,000 por µL"]] },
  plasma: { text: "Plasma: sobre todo agua, con proteínas y solutos disueltos.", facts: () => M.PLASMA.map(p => [p[0], p[1]]) },
  lungSide: { text: "Un alvéolo de los pulmones, donde hay mucho O₂.", facts: () => [['hemoglobin', "se carga de O₂"]] },
  tissueSide: { text: "Tejido del cuerpo, donde hay poco O₂.", facts: () => [['hemoglobin', "libera O₂"]] },
  rbcCell: { text: "Un glóbulo rojo: un disco bicóncavo sin núcleo.", facts: () => [['lives', `hasta ${M.RBC.life} días`], ["producida bajo el control de", "eritropoyetina (EPO)"]] },
  hb: { text: "Los grupos hemo de la hemoglobina, cada uno con un átomo de hierro.", facts: () => [["O₂ por hemoglobina", `hasta ${M.RBC.hemes}`]] },
  o2: { text: "Oxígeno unido a la hemoglobina.", facts: s => [["sitios ocupados ahora", `${Math.round(M.loadAt(M.U(s, 'rbc')) * M.RBC.hemes)} of ${M.RBC.hemes}`]] },
  typeA: typ(M.ABO[0]), typeB: typ(M.ABO[1]), typeAB: typ(M.ABO[2]), typeO: typ(M.ABO[3]),
  antibodies: { text: "Los anticuerpos que lleva cada tipo en su plasma: contra los antígenos que no tiene.", facts: s => [["tipo iluminado", aboNow(s).type]] },
  ra: step('ra'), rv: step('rv'), lungs: step('lungs'), la: step('la'), lv: step('lv'), bodyH: step('bodyH'),
  bloodFlow: { text: "La sangre recorre los dos circuitos: azul donde tiene poco O₂, roja donde tiene mucho.", facts: s => [["iluminado ahora", pathNow(s).name]] },
  heartC: { text: "El corazón, transparente.", facts: () => [["frecuencia en reposo", `unos ${M.HR} latidos por minuto`]] },
  sa: cond('sa'), av: cond('av'), his: cond('his'), purk: cond('purk'),
  ecgTrace: { text: "El ECG: onda P, complejo QRS, onda T (forma ilustrativa).", facts: s => [['now', M.ecgSay(M.clk(s, 'ecg') % (2 * M.BEAT))]] },
  lvVol: { text: "El volumen del ventrículo izquierdo durante un ciclo (tiempos ilustrativos).", facts: () => [['end-diastolic', `unos ${M.EDV} mL`], ["volumen sistólico", `unos ${M.SV} mL`], ['end-systolic', `unos ${M.ESV} mL`]] },
  phases: { text: "Las tres fases de un ciclo de 800 ms.", facts: () => [["sístole auricular", `${M.CC.atrial} ms`], ["sístole ventricular", `${M.CC.vsys} ms`], ['diastole', `${M.CC.diast} ms`]] },
  heartV: { text: "Los ventrículos, que se hinchan y se encogen con su volumen.", facts: () => [["gasto cardiaco", `${M.HR} × ${M.SV} mL ≈ ${M.CO} L/min`]] },
  artery: { text: `Arteria: ${M.VESSELS[0][1]}.`, facts: () => [['job', M.VESSELS[0][2]]] },
  capillary: { text: `Capilar: ${M.VESSELS[1][1]}.`, facts: () => [['job', M.VESSELS[1][2]]] },
  vein: { text: `Vena: ${M.VESSELS[2][1]}.`, facts: () => [['job', M.VESSELS[2][2]]] },
  pressure: { text: "La presión a lo largo de la circulación sistémica (forma ilustrativa): pulsa en las arterias y cae más en las arteriolas.", facts: () => [['normal', `${M.BP.sys}/${M.BP.dia} mm Hg`]] },
  mapLine: { text: "Presión arterial media.", facts: () => [['MAP', `${Math.round(M.MAP)} mm Hg`]] },
  capBed: { text: "Un capilar sanguíneo: sale más líquido del que regresa.", facts: () => [["líquido que salió", "recogido como linfa"]] },
  lymphVessel: { text: "Vasos linfáticos, con válvulas, que llevan la linfa hacia el corazón.", facts: () => [["desembocan en", "venas cercanas al corazón"]] },
  node: { text: "Un ganglio linfático que filtra la linfa.", facts: () => [['swells', "durante una infección"]] },
  lymphocytes: { text: "Linfocitos en el ganglio: linfocitos B y T.", facts: () => [["linfocitos B", 'antibodies'], ["linfocitos T", "coordinan; matan células infectadas"]] },
  veinL: { text: "Una vena cercana al corazón, donde la linfa regresa a la sangre.", facts: () => [['vein', 'subclavian']] },
};
