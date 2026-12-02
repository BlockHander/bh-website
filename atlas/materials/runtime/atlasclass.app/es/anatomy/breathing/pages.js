// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const aw = k => M.AIRWAY.find(a => a.key === k);
const awNow = s => M.AIRWAY[M.cycle(s, 'airway', M.AIRWAY.length).k];
const sat = p => Math.round(M.satAt(p));
const ex = { p1: M.ATM, v1: M.BOY.v0, v2: M.BOY.v0 + M.BOY.dv };

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Respiración e intercambio de gases", sub: "las vías respiratorias, la mecánica de la respiración, los volúmenes pulmonares, el intercambio y el transporte de gases, y su control",
    body: `
      <p class="lede">Todas las células necesitan un suministro constante de O₂ y tienen que eliminar el CO₂. El sistema respiratorio acerca el aire a la sangre; el sistema cardiovascular lleva los gases hacia las células y desde ellas.</p>
      <p>El aire sigue un solo camino, que la figura ilumina desde arriba:</p>
      ${tbl(['part', 'does', 'zone'], M.AIRWAY.map(a => [a.name, a.does, a.zone]))}
      <p>La <b>zona de conducción</b>, desde la nariz hasta los bronquiolos más pequeños, solo mueve, limpia, calienta y humedece el aire. Su revestimiento atrapa el polvo en el moco, y los cilios barren el moco hasta la garganta para que se degluta (la <b>escalera mucociliar</b>), que el tabaquismo paraliza. El intercambio de gases ocurre solo en la <b>zona respiratoria</b>: los bronquiolos más pequeños, los conductos alveolares y los alvéolos.</p>`,
    cam: { target: [ST.airway, 6.4, 0], az: -10, el: 6, dist: 30 }, lit: 'trachea', look: {}, scene: 'airway',
    fig: "De la nariz a los alvéolos",
  },
  {
    kicker: '7.1', title: "Los alvéolos", sub: "donde el aire se encuentra con la sangre",
    body: `
      <p class="lede">Los pulmones tienen cientos de millones de alvéolos, cada uno rodeado de capilares. Juntos forman una superficie enorme y delgada para el intercambio de gases.</p>
      ${tbl(['cell', 'where', 'does'], M.ALV_CELLS)}
      <p>La <b>membrana respiratoria</b>, la pared del alvéolo más la pared del capilar, es extremadamente delgada, así que los gases la cruzan por simple <b>difusión</b> en una fracción de segundo. En la figura, el O₂ pasa a la sangre y el CO₂ sale.</p>
      <p>El agua que reviste los alvéolos tiene una tensión superficial que tiende a colapsarlos. El <b>surfactante</b> la reduce. Los bebés que nacen muy prematuros quizá aún no producen suficiente, y sus alvéolos se colapsan con cada respiración (síndrome de dificultad respiratoria). Todo lo que engrosa la membrana (el líquido en la neumonía) o destruye alvéolos (el enfisema) hace más lento el intercambio de gases.</p>`,
    cam: { target: [ST.alveolus, 5.6, 0], az: -8, el: 8, dist: 30 }, lit: 'capA', look: {}, scene: 'alveolus',
    fig: "El aire se encuentra con la sangre",
  },
  {
    kicker: '7.2', title: "Cómo respiramos", sub: "la ley de Boyle, el diafragma y las diferencias de presión",
    body: `
      <p class="lede">El aire fluye de la presión alta a la baja. La respiración funciona cambiando el volumen del tórax, lo que cambia la presión dentro de los pulmones.</p>
      <p><b>Ley de Boyle:</b> para una cantidad fija de gas a temperatura constante, la presión y el volumen son inversamente proporcionales:</p>
      <p class="eq">P₁V₁ = P₂V₂</p>
      <p>Si ${ex.v1} L de aire a ${ex.p1} mm Hg se estiraran hasta ${ex.v2} L, su presión bajaría a ${ex.p1} × ${ex.v1}/${ex.v2} ≈ ${Math.round(M.BOYLE(ex.p1, ex.v1, ex.v2))} mm Hg. Los pulmones nunca llegan tan lejos, porque el aire entra en cuanto la presión baja un poco por debajo de la del aire exterior; la figura muestra una presión uno o dos milímetros por debajo de ${M.ATM} mientras entra el aire.</p>
      <ul>
        <li><b>Inspiración</b> (activa): el <b>diafragma</b> se contrae y se aplana, y los músculos intercostales externos elevan las costillas. El tórax se agranda; los pulmones, sujetos a la pared torácica por el líquido entre las membranas pleurales, se expanden con él. La presión interior baja por debajo de la atmosférica y el aire entra.</li>
        <li><b>Espiración</b> (en reposo, pasiva): los músculos se relajan; los pulmones elásticos regresan a su tamaño, el volumen se reduce, la presión sube por encima de la atmosférica y el aire sale. La espiración forzada usa los músculos abdominales e intercostales internos.</li>
      </ul>`,
    cam: { target: [ST.boyle, 5.2, 0], az: -10, el: 6, dist: 40 }, lit: 'diaphragm', look: {}, scene: 'boyle',
    fig: "El volumen sube, la presión baja",
  },
  {
    kicker: '7.3', title: "Volúmenes pulmonares", sub: "volumen corriente, reservas, capacidad vital",
    body: `
      <p class="lede">Un <b>espirómetro</b> mide el aire que entra y sale. La figura dibuja el espirograma de un hombre adulto típico: respiraciones tranquilas, la inspiración más profunda posible y la espiración más profunda posible.</p>
      ${tbl(['volume', 'what', 'about'], [["Volumen corriente (VC)", "una respiración tranquila", `${M.VOL.tv} mL`], ["Reserva inspiratoria (VRI)", "aire extra que puedes inhalar", `${M.VOL.irv} mL`], ["Reserva espiratoria (VRE)", "aire extra que puedes sacar a la fuerza", `${M.VOL.erv} mL`], ["Volumen residual (VR)", "aire que siempre se queda adentro", `${M.VOL.rv} mL`]])}
      <p>Las capacidades son sumas de volúmenes:</p>
      <p class="eq">capacidad vital = VC + VRI + VRE = ${M.VOL.tv} + ${M.VOL.irv} + ${M.VOL.erv} = ${M.VC} mL</p>
      <p class="eq">capacidad pulmonar total = capacidad vital + VR = ${M.VC} + ${M.VOL.rv} = ${M.TLC} mL</p>
      <p>La capacidad vital suele ser de 4000–5000 mL; los volúmenes de las mujeres son menores (capacidad pulmonar total de unos 4200 mL). El volumen residual no se puede exhalar porque el tórax no puede apretar los pulmones hasta vaciarlos; mantiene abiertos los alvéolos y el intercambio de gases entre una respiración y otra.</p>`,
    cam: { target: [ST.spiro + 0.6, 4.4, 0], az: -6, el: 4, dist: 52 }, lit: 'spiro', look: {}, scene: 'spiro',
    fig: "Un espirograma",
  },
  {
    kicker: '7.4', title: "Intercambio de gases", sub: "presiones parciales y difusión",
    body: `
      <p class="lede">Cada gas de una mezcla ejerce su propia parte de la presión total, su <b>presión parcial</b> (ley de Dalton). Un gas se difunde de donde su presión parcial es mayor adonde es menor.</p>
      <p>El aire tiene cerca de ${M.O2_FRAC * 100}% de O₂, así que al nivel del mar PO₂ = ${M.O2_FRAC} × ${M.ATM} ≈ ${M.PP.air.o2} mm Hg. En los alvéolos es menor, cerca de ${M.PP.alv.o2}, porque el aire fresco se mezcla con el que ya estaba ahí.</p>
      ${tbl(['', "PO₂ (mm Hg)", "PCO₂ (mm Hg)"], [["Sangre que llega a los pulmones", M.PP.venous.o2, M.PP.venous.co2], ["Aire alveolar", M.PP.alv.o2, M.PP.alv.co2], ["Sangre que sale de los pulmones", `about ${M.PP.arterial.o2}`, M.PP.arterial.co2]])}
      <p>En los pulmones (<b>respiración externa</b>), el O₂ pasa a la sangre a favor de un gradiente de ${M.PP.alv.o2} − ${M.PP.venous.o2} = ${M.PP.alv.o2 - M.PP.venous.o2} mm Hg; el CO₂ sale a favor de un gradiente de solo ${M.PP.venous.co2 - M.PP.alv.co2} mm Hg, pero el CO₂ se disuelve y se difunde con tanta más facilidad que el intercambio no se queda atrás. En los tejidos (<b>respiración interna</b>) los gradientes se invierten: el O₂ sale de la sangre y el CO₂ entra en ella.</p>`,
    cam: { target: [ST.gas, 2.8, 0], az: -6, el: 6, dist: 40 }, lit: 'ppBars', look: {}, scene: 'gas',
    fig: "A favor de los gradientes",
  },
  {
    kicker: '7.5', title: "Transporte de O₂ y CO₂", sub: "saturación de la hemoglobina; bicarbonato",
    body: `
      <p class="lede">Muy poco O₂ se disuelve en el plasma. Casi todo viaja en la hemoglobina, y cuánto transporta la hemoglobina depende de la PO₂ a su alrededor.</p>
      <p>La figura dibuja la <b>curva de disociación oxígeno-hemoglobina</b>. Su forma de S es importante:</p>
      <ul>
        <li>Con la PO₂ de los pulmones, de unos ${M.PP.arterial.o2} mm Hg, la hemoglobina está saturada cerca de ${sat(M.PP.arterial.o2)}% y la curva es plana, así que incluso una caída considerable de la PO₂ alveolar apenas reduce la carga.</li>
        <li>Con los ${M.PP.venous.o2} mm Hg de un tejido en reposo todavía está saturada cerca de ${sat(M.PP.venous.o2)}%: la sangre regresa con una reserva. Donde la curva es empinada, una pequeña caída más de la PO₂, como en un músculo que trabaja, libera mucho O₂.</li>
      </ul>
      <p>Más CO₂, más ácido (pH más bajo) y mayor temperatura, todos signos de un tejido que trabaja duro, desplazan la curva hacia la derecha (el <b>efecto Bohr</b>): la hemoglobina suelta más O₂ justo donde se necesita. La curva azul es un desplazamiento ilustrativo hacia la derecha.</p>
      ${tbl(["El CO₂ viaja como", 'share'], M.CO2T)}
      <p>La mayor parte del CO₂ se convierte en bicarbonato dentro de los glóbulos rojos, con ayuda de la enzima <b>anhidrasa carbónica</b>: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. En los pulmones la reacción va en sentido contrario y el CO₂ se exhala.</p>`,
    cam: { target: [ST.curve, 4.6, 0], az: -6, el: 4, dist: 34 }, lit: 'ohCurve', look: {}, scene: 'curve',
    fig: "La curva en forma de S",
  },
  {
    kicker: '7.6', title: "Control de la respiración", sub: "el tallo cerebral y los quimiorreceptores",
    body: `
      <p class="lede">La respiración sigue sin que pienses en ella, regulada por los <b>centros respiratorios</b> del bulbo raquídeo y el puente, que envían señales rítmicas al diafragma (por los nervios frénicos) y a los músculos intercostales. Un adulto en reposo respira de ${M.RATE[0]} a ${M.RATE[1]} veces por minuto.</p>
      <p>La señal más fuerte para ajustar la respiración es el <b>CO₂</b>, no el O₂. El CO₂ produce ácido (H⁺) en la sangre y en el líquido cefalorraquídeo; los <b>quimiorreceptores centrales</b> del bulbo raquídeo y los <b>quimiorreceptores periféricos</b> de la aorta y las arterias carótidas lo detectan, y el bulbo acelera y profundiza la respiración hasta expulsar el CO₂ sobrante. Los quimiorreceptores periféricos también responden a una caída grande del O₂.</p>
      <p>La figura muestra una pausa de la respiración: el CO₂ sube, crece las ganas de respirar y, cuando se reanuda la respiración, es rápida y profunda hasta que el CO₂ vuelve a unos 40 mm Hg. Es retroalimentación negativa, y por eso no puedes contener la respiración hasta desmayarte a propósito; el impulso gana primero.</p>
      <p>La <b>hiperventilación</b> (respirar más rápido de lo necesario) elimina demasiado CO₂, lo que eleva el pH de la sangre y puede causar mareo y hormigueo.</p>`,
    cam: { target: [ST.control + 0.4, 5.4, 0], az: -6, el: 6, dist: 46 }, lit: 'chemo', look: {}, scene: 'control',
    fig: "Regulada por el CO₂",
  },
];

const way = k => ({ text: `${aw(k).name}: ${aw(k).does}.`, facts: s => [['zone', aw(k).zone], ["iluminado ahora", awNow(s).name]] });
export const PLATES = {
  headB: { text: "La cabeza y el tórax, transparentes.", facts: () => [['lungs', "derecho (3 lóbulos) e izquierdo (2 lóbulos)"]] },
  nose: way('nose'), pharynx: way('pharynx'), larynx: way('larynx'), trachea: way('trachea'), bronchi: way('bronchi'), bronchioles: way('bronchioles'), alveoli: way('alveoli'),
  alveolusA: { text: "Un alvéolo.", facts: () => [["intercambio por", 'diffusion']] },
  alvCells: { text: "Células de la pared alveolar.", facts: () => M.ALV_CELLS.map(c => [c[0], c[2]]) },
  capA: { text: "Un capilar pulmonar que rodea el alvéolo.", facts: () => [["PO₂ de llegada", `${M.PP.venous.o2} mm Hg`], ["PO₂ de salida", `cerca de ${M.PP.arterial.o2} mm Hg`]] },
  gasesA: { text: "El O₂ se difunde a la sangre y el CO₂ sale.", facts: () => [['membrane', "pared alveolar + pared del capilar"]] },
  chest: { text: "La cavidad torácica.", facts: () => [['law', "P₁V₁ = P₂V₂"]] },
  lungsB: { text: "Los pulmones, que se expanden y se contraen con el tórax.", facts: s => [["volumen ahora", `${(M.BOY.v0 + M.BOY.dv * M.breathAt(M.U(s, 'boyle'))).toFixed(2)} L (ilustrativo)`]] },
  diaphragm: { text: "El diafragma: el principal músculo de la respiración.", facts: s => [['now', Math.sin(2 * Math.PI * M.U(s, 'boyle')) > 0 ? "se contrae: inspiración" : "se relaja: espiración"]] },
  airB: { text: "El aire se mueve a favor de su gradiente de presión.", facts: s => [["presión interior ahora", `${M.pressNow(M.U(s, 'boyle')).toFixed(1)} mm Hg`], ['outside', `${M.ATM} mm Hg`]] },
  spiro: { text: "Un espirograma (tiempos ilustrativos).", facts: s => { const t = M.U(s, 'spiro') * M.SP.span; return [["volumen en los pulmones ahora", `${Math.round(M.spAt(t))} mL`]]; } },
  volBars: { text: "Los cuatro volúmenes pulmonares, apilados.", facts: () => [["capacidad vital", `${M.VC} mL`], ["capacidad pulmonar total", `${M.TLC} mL`]] },
  alvAir: { text: "Aire alveolar.", facts: () => [['PO₂', `${M.PP.alv.o2} mm Hg`], ['PCO₂', `${M.PP.alv.co2} mm Hg`]] },
  capG: { text: "Sangre en un capilar pulmonar, que fluye de las venas del cuerpo hacia el lado izquierdo del corazón.", facts: () => [['arriving', `PO₂ ${M.PP.venous.o2}, PCO₂ ${M.PP.venous.co2}`], ['leaving', `PO₂ cerca de ${M.PP.arterial.o2}, PCO₂ ${M.PP.arterial.co2}`]] },
  gasesG: { text: "El O₂ y el CO₂ se difunden, cada uno a favor de su propio gradiente.", facts: () => [["gradiente de O₂", `${M.PP.alv.o2 - M.PP.venous.o2} mm Hg`], ["gradiente de CO₂", `${M.PP.venous.co2 - M.PP.alv.co2} mm Hg`]] },
  ppBars: { text: "Presiones parciales de O₂ (rojo) y CO₂ (azul).", facts: () => [["aire al nivel del mar, PO₂", `cerca de ${M.PP.air.o2} mm Hg`]] },
  ohCurve: { text: "La curva de disociación oxígeno-hemoglobina.", facts: () => [[`a ${M.PP.arterial.o2} mm Hg`, `cerca de ${sat(M.PP.arterial.o2)}%`], [`a ${M.PP.venous.o2} mm Hg`, `cerca de ${sat(M.PP.venous.o2)}%`]] },
  shifted: { text: "La curva desplazada a la derecha (ilustrativo): el efecto Bohr.", facts: () => [["causado por", "más CO₂, pH más bajo, mayor temperatura"]] },
  ohPoints: { text: "Saturación en los pulmones y en los tejidos en reposo.", facts: () => [["liberado en reposo", `unos ${sat(M.PP.arterial.o2) - sat(M.PP.venous.o2)} puntos porcentuales`]] },
  medullaB: { text: "Los centros respiratorios del bulbo raquídeo y el puente.", facts: () => [["frecuencia en reposo", `cerca de ${M.RATE[0]}–${M.RATE[1]} respiraciones/min`]] },
  chemo: { text: "Quimiorreceptores: centrales (bulbo raquídeo) y periféricos (cuerpos aórticos y carotídeos).", facts: () => [["señal principal", "CO₂, detectado como H⁺"]] },
  lungsC: { text: "Los pulmones, que respiran al ritmo que marca el bulbo raquídeo.", facts: s => { const c = M.ctlAt(M.U(s, 'control')); return [["tipo de cambio actual", c.rate ? `${Math.round(c.rate)} breaths/min` : 'holding']]; } },
  co2Meter: { text: "PCO₂ de la sangre (ciclo ilustrativo).", facts: s => [['now', `${M.ctlAt(M.U(s, 'control')).co2.toFixed(0)} mm Hg`], ['normal', "cerca de 40 mm Hg"]] },
};
