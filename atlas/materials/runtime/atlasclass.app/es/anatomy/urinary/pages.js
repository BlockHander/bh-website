// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const og = k => M.ORGANS.find(o => o.key === k);
const pt = k => M.PARTS.find(p => p.key === k);
const rs = k => M.RAAS.find(r => r.key === k);
const ogNow = s => M.ORGANS[M.cycle(s, 'organs', M.ORGANS.length).k];
const ptNow = s => M.PARTS[M.cycle(s, 'nephron', M.PARTS.length).k];
const rsNow = s => M.RAAS[M.cycle(s, 'raas', M.RAAS.length).k];

export const PAGES = [
  {
    kicker: "Capítulo 9", title: "Riñones y equilibrio de líquidos", sub: "filtración, reabsorción, orina y las hormonas que mantienen estables el volumen y el pH de la sangre",
    body: `
      <p class="lede">Los riñones limpian la sangre. Filtran de ella unos ${M.FILT_L} litros de líquido al día, recuperan casi todo y dejan salir uno o dos litros de orina con lo que el cuerpo no quiere.</p>
      ${tbl(['organ', 'does'], M.ORGANS.map(o => [o.name, o.does]))}
      <p>Producir orina es la forma en que los riñones hacen mucho más que eliminar desechos. Ellos:</p>
      <ul>${M.JOBS.map(j => `<li>${j};</li>`).join('')}</ul>
      <p>La figura ilumina cada órgano del sistema urinario por turnos. Los riñones están en la parte alta y posterior del abdomen, detrás del peritoneo, y las costillas inferiores los protegen en parte.</p>
`,
    cam: { target: [ST.organs, 5.6, 0], az: -10, el: 6, dist: 20 }, lit: 'kidneys', look: {}, scene: 'organs',
    fig: "El sistema urinario",
  },
  {
    kicker: '9.1', title: "La nefrona", sub: "la unidad de trabajo del riñón",
    body: `
      <p class="lede">Cada riñón tiene cerca de un millón de <b>nefronas</b>. Cada una filtra un poco de sangre y convierte el filtrado en orina.</p>
      ${tbl(['part', 'does'], M.PARTS.map(p => [p.name, p.does]))}
      <p>El riñón tiene una <b>corteza</b> externa, donde están los glomérulos y los túbulos contorneados, y una <b>médula</b> interna, en la que se hunden las asas y los conductos colectores. Muchas nefronas desembocan en cada conducto colector; los conductos vacían su contenido en la pelvis renal y luego en el uréter.</p>
      <p>Cada parte del túbulo está envuelta en sus propios capilares, los <b>capilares peritubulares</b>, así que todo lo que el túbulo recupera pasa directo a la sangre. La figura ilumina cada parte por turnos mientras el filtrado fluye.</p>
`,
    cam: { target: [ST.nephron - 1, 4.6, 0], az: -6, el: 6, dist: 34 }, lit: 'glom', look: {}, scene: 'nephron',
    fig: "Una nefrona",
  },
  {
    kicker: '9.2', title: "Filtración", sub: "el glomérulo y la tasa de filtración glomerular",
    body: `
      <p class="lede">La formación de orina empieza con un filtro básico. La presión de la sangre en el glomérulo empuja agua y solutos pequeños fuera de los capilares, hacia la cápsula.</p>
      ${tbl(["en la sangre", "¿pasa al filtrado?"], M.FILTERED)}
      <p>La presión glomerular es alta porque la arteriola que trae la sangre (<b>aferente</b>) es más ancha que la que la saca (<b>eferente</b>). La figura muestra moléculas pequeñas que pasan a la cápsula mientras las células y las proteínas se quedan en los capilares; la proteína en la orina es señal de daño glomerular.</p>
      <p>La <b>tasa de filtración glomerular</b> (TFG) es el volumen de filtrado que producen ambos riñones por minuto: cerca de ${M.GFR.men} mL/min en los hombres y ${M.GFR.women} en las mujeres. Por día:</p>
      <p class="eq">${M.GFR.men} mL/min × ${M.MIN_DAY} min/día = ${M.GFR.men * M.MIN_DAY} mL ≈ ${M.FILT_L} L/día</p>
      <p>Eso es muchas veces el volumen total de plasma del cuerpo, filtrado una y otra vez cada día. Una TFG que baja es la principal medida de la insuficiencia renal.</p>
`,
    cam: { target: [ST.filter - 0.6, 5.4, 0], az: -8, el: 8, dist: 34 }, lit: 'glomF', look: {}, scene: 'filter',
    fig: "El filtro",
  },
  {
    kicker: '9.3', title: "Reabsorción y secreción", sub: "recuperar lo que el cuerpo necesita",
    body: `
      <p class="lede">La filtración saca lo útil junto con lo inútil. Luego el túbulo recupera lo que el cuerpo necesita (<b>reabsorción</b>) y agrega algunas cosas de las que quiere deshacerse (<b>secreción</b>).</p>
      <ul>
        <li>Se reabsorbe cerca de ${M.REABS}% del filtrado, así que ${M.FILT_L} L de filtrado se convierten en unos ${M.URINE[0]}–${M.URINE[1]} L de orina al día.</li>
        <li>El <b>túbulo contorneado proximal</b> hace la mayor parte: casi toda el agua y el Na⁺, y casi toda la glucosa y los aminoácidos, con frecuencia mediante transportadores que los mueven junto con el Na⁺.</li>
        <li>Los transportadores tienen una velocidad máxima. Cuando la glucosa en la sangre es muy alta, como en la diabetes sin tratar, se filtra más de la que se puede recuperar y la glucosa pasa a la orina.</li>
        <li>La <b>secreción</b> mueve H⁺, K⁺ y algunos fármacos y toxinas de la sangre al túbulo.</li>
      </ul>
      <p>La figura sigue la proporción del filtrado que queda en el túbulo en cada etapa (fracciones ilustrativas) mientras el agua y los solutos regresan a los capilares peritubulares.</p>
`,
    cam: { target: [ST.reabs + 1.4, 4.4, 0], az: -6, el: 6, dist: 40 }, lit: 'reabsorbed', look: {}, scene: 'reabs',
    fig: "Recuperarlo",
  },
  {
    kicker: '9.4', title: "La ADH y la orina concentrada", sub: "cómo ahorran agua los riñones",
    body: `
      <p class="lede">Los riñones pueden producir una orina mucho más concentrada que la sangre cuando falta agua, o muy diluida cuando sobra. La decisión final se toma en el conducto colector.</p>
      <p>Las asas de las nefronas vuelven muy salada la médula que rodea los conductos colectores, y más salada cuanto más profunda. Que el agua salga del conducto hacia ese tejido salado depende de la <b>hormona antidiurética (ADH)</b>, producida en el hipotálamo y liberada por la hipófisis posterior:</p>
      <ul>
        <li><b>Deshidratado:</b> la sangre se concentra más; el hipotálamo lo detecta y libera ADH. La ADH hace que las células del conducto colector inserten <b>acuaporinas</b>, canales de agua; el agua sale hacia la médula por ósmosis y regresa a la sangre. La orina es de poco volumen y concentrada.</li>
        <li><b>Bien hidratado:</b> poca ADH, pocas acuaporinas; el agua se queda en el conducto. La orina es abundante y diluida.</li>
      </ul>
      <p>La figura alterna las dos situaciones. El alcohol bloquea la liberación de ADH, por eso beber hace orinar más y puede dejarte deshidratado. El cuerpo debe producir al menos unos 500 mL de orina al día para eliminar sus desechos.</p>
`,
    cam: { target: [ST.adh, 5.0, 0], az: -6, el: 6, dist: 32 }, lit: 'aquaporins', look: {}, scene: 'adh',
    fig: "Canales de agua",
  },
  {
    kicker: '9.5', title: "Hormonas de la presión arterial", sub: "renina, angiotensina, aldosterona y PNA",
    body: `
      <p class="lede">Los riñones mantienen estable la presión arterial durante horas y días al controlar cuánta sal y agua retiene el cuerpo. La herramienta principal es una cadena de hormonas, el <b>sistema renina-angiotensina-aldosterona</b>.</p>
      <ol>${M.RAAS.map(r => `<li><b>${r.name}:</b> ${r.say}.</li>`).join('')}</ol>
      <p>La figura recorre el circuito. Su opuesto es el <b>péptido natriurético auricular (PNA)</b>, que liberan las aurículas del corazón cuando el exceso de volumen de sangre las estira demasiado: eleva la TFG y bloquea la aldosterona y la ADH, así que salen más Na⁺ y agua en la orina y la presión baja.</p>
      <p>Muchos medicamentos para la presión arterial actúan sobre esta cadena: los <b>inhibidores de la ECA</b> bloquean la formación de angiotensina II, y los <b>diuréticos</b> hacen que los riñones excreten más sal y agua.</p>
`,
    cam: { target: [ST.raas, 5.6, 0], az: -6, el: 6, dist: 44 }, lit: 'ang2', look: {}, scene: 'raas',
    fig: "El circuito del SRAA",
  },
  {
    kicker: '9.6', title: "Equilibrio ácido-base", sub: "amortiguadores, los pulmones y los riñones",
    body: `
      <p class="lede">El metabolismo produce ácido todo el tiempo, y aun así el pH de la sangre se mantiene entre ${M.PH_RANGE[0]} y ${M.PH_RANGE[1]}. Tres defensas, a tres velocidades, lo logran.</p>
      <ol>
        <li>Los <b>amortiguadores</b> (segundos). El principal en la sangre es el <b>amortiguador de bicarbonato</b>: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. El bicarbonato absorbe el H⁺ agregado; el ácido carbónico devuelve H⁺ cuando la sangre se vuelve básica.</li>
        <li><b>Los pulmones</b> (minutos): respirar más rápido elimina CO₂ y con ello ácido; respirar más lento lo conserva.</li>
        <li><b>Los riñones</b> (horas a días): secretan H⁺ en la orina y reabsorben y producen bicarbonato. Solo los riñones eliminan de verdad el ácido no volátil del cuerpo.</li>
      </ol>
      <p>Con un pH normal, la sangre tiene cerca de ${M.RATIO} de bicarbonato por cada ácido carbónico. El pH depende de esa proporción (con un pKa del ácido carbónico de ${M.PKA}):</p>
      <p class="eq">pH = ${M.PKA} + log(HCO₃⁻ / H₂CO₃) = ${M.PKA} + log ${M.RATIO} ≈ ${M.phOf(M.RATIO).toFixed(2)}</p>
      <p>La figura agrega ácido, que gasta bicarbonato y baja la proporción y el pH, y luego deja que los pulmones y los riñones lo restauren. Por debajo de ${M.PH_RANGE[0]} hay <b>acidosis</b>; por encima de ${M.PH_RANGE[1]}, <b>alcalosis</b>. El pH de la orina, en cambio, puede ir de 4.5 a 8.0 según los riñones eliminen ácido o base.</p>
`,
    cam: { target: [ST.ph, 4.4, 0], az: -6, el: 6, dist: 34 }, lit: 'bicarb', look: {}, scene: 'ph',
    fig: "El amortiguador 20 : 1",
  },
];

const organ = k => ({ text: `${og(k).name}: ${og(k).does}.`, facts: s => [["iluminado ahora", ogNow(s).name]] });
const part = k => ({ text: `${pt(k).name}: ${pt(k).does}.`, facts: s => [["iluminado ahora", ptNow(s).name]] });
const step = k => ({ text: `${rs(k).name}: ${rs(k).say}.`, facts: s => [["iluminado ahora", rsNow(s).name]] });
export const PLATES = {
  bodyU: { text: "El cuerpo, transparente.", facts: () => [["orina al día", `cerca de ${M.URINE[0]}–${M.URINE[1]} L`]] },
  kidneys: organ('kidneys'), ureters: organ('ureters'), bladder: organ('bladder'), urethra: organ('urethra'),
  regions: { text: "La corteza y la médula del riñón.", facts: () => [["nefronas por riñón", "cerca de un millón"]] },
  glom: part('glom'), capsule: part('capsule'), pct: part('pct'), loop: part('loop'), dct: part('dct'), duct: part('duct'),
  filtrateN: { text: "El filtrado fluyendo por la nefrona.", facts: () => [["producido por día", `cerca de ${M.FILT_L} L`]] },
  capsuleF: { text: "La cápsula glomerular.", facts: () => [['GFR', `cerca de ${M.GFR.men} mL/min (hombres), ${M.GFR.women} (mujeres)`]] },
  glomF: { text: "El glomérulo: capilares a alta presión.", facts: () => [["arteriola aferente", "más ancha que la eferente"]] },
  passes: { text: "Qué se filtra y qué se queda.", facts: () => M.FILTERED },
  tubuleR: { text: "El túbulo, donde el filtrado se convierte en orina.", facts: () => [['reabsorbed', `cerca de ${M.REABS}%`]] },
  peritub: { text: "Capilares peritubulares.", facts: () => [['receive', "todo lo reabsorbido"]] },
  reabsorbed: { text: "Agua y solutos que regresan a la sangre.", facts: () => [['glucose', "casi todo, en el túbulo proximal"]] },
  volumeR: { text: "La proporción del filtrado que aún queda en el túbulo (ilustrativa).", facts: () => M.SEGS.map(([n, f]) => [n, `${Math.round(f * 100)}%`]) },
  medullaU: { text: "La médula, más salada cuanto más profunda.", facts: () => [["vuelta salada por", "las asas de las nefronas"]] },
  ductA: { text: "Un conducto colector.", facts: s => [["ADH ahora", M.adhAt(M.U(s, 'adh')) > 0.5 ? 'high' : 'low']] },
  aquaporins: { text: "Acuaporinas, insertadas por la ADH.", facts: () => [['let', "el agua sale del conducto por ósmosis"]] },
  waterA: { text: "Agua que sale del conducto.", facts: () => [["regresa a", "la sangre"]] },
  urineA: { text: "Orina saliendo del conducto colector.", facts: s => [['now', M.adhAt(M.U(s, 'adh')) > 0.5 ? "volumen pequeño, concentrada" : "volumen grande, diluida"]] },
  lowbp: step('lowbp'), renin: step('renin'), ace: step('ace'), ang2: step('ang2'), aldo: step('aldo'), upbp: step('upbp'),
  raasArrows: { text: "El circuito renina-angiotensina-aldosterona.", facts: () => [["se opone", "el PNA del corazón"]] },
  bicarb: { text: "Bicarbonato, la base del amortiguador.", facts: () => [["proporción normal", `${M.RATIO} : 1`]] },
  carbonic: { text: "Ácido carbónico, el ácido del amortiguador.", facts: () => [["hecho de", "CO₂ y agua (anhidrasa carbónica)"]] },
  phScale: { text: "El pH de la sangre.", facts: s => [['now', M.phOf(M.ratioAt(M.U(s, 'ph'))).toFixed(2)], ['normal', `${M.PH_RANGE[0]}–${M.PH_RANGE[1]}`]] },
};
