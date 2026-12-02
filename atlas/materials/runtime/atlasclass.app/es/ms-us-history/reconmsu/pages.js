// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const AMC = { target: [ST.amend, 2.4, 0], az: 0, el: 12, dist: 40 };
const MAP = { target: NP(-89, 33), az: 0, el: 58, dist: 64 };
const [A13, A14, A15] = M.AMENDS;

export const PAGES = [
  {
    kicker: "Capítulo 10", title: "Reconstrucción", sub: '1865–1877',
    body: `
      <p class="lede">Después de la guerra, la nación tuvo que responder preguntas difíciles. ¿Cómo volverían los estados del Sur a la Unión? ¿Y qué significaría la libertad para cuatro millones de personas que habían sido esclavizadas?</p>
      <p>Los años de 1865 a 1877 se llaman <b>Reconstrucción</b>. Sus mayores logros fueron tres enmiendas a la Constitución, las tablillas de la figura:</p>
      <table class="data"><tr><th>enmienda</th><th>ratificada</th><th>qué hizo</th></tr>${M.AMENDS.map(([n, , r, w]) => row(n, r, w)).join('')}</table>
      <p>Su mayor fracaso fue que, hacia 1877, la mayoría de estas promesas ya no se hacían cumplir en el Sur.</p>`,
    cam: AMC, lit: 'a14', look: {}, scene: 'amend',
    fig: "Las enmiendas de la Reconstrucción",
  },
  {
    kicker: '10.1', title: "La Decimotercera Enmienda", sub: "el fin de la esclavitud, 1865",
    body: `
      <p class="lede">La Proclamación de Emancipación fue una medida de guerra, y no cubría a los estados fronterizos. Para acabar con la esclavitud para siempre, había que escribirlo en la Constitución.</p>
      <p>El Congreso aprobó la Decimotercera Enmienda el ${A13[1]}, y se ratificó el ${A13[2]}:</p>
      <blockquote>“${A13[4]}”</blockquote>
      <p>Unos cuatro millones de personas eran ahora libres. Muchas salieron a buscar a familiares que habían sido vendidos, se casaron legalmente, fundaron iglesias y buscaron tierras y escuela.</p>`,
    cam: AMC, lit: 'a13', look: { f13: 1 }, scene: 'amend',
    fig: "La Enmienda 13",
  },
  {
    kicker: '10.2', title: "Dos planes para la Reconstrucción", sub: "el presidente contra el Congreso",
    body: `
      <p class="lede">Lincoln quería traer de vuelta al Sur con rapidez y suavidad. Después de su asesinato, el presidente <b>Andrew Johnson</b>, un sureño, siguió un plan indulgente.</p>
      <p>Los estados del Sur eligieron a muchos antiguos líderes confederados y aprobaron los <b>Códigos Negros</b>, leyes que limitaban dónde podían vivir y trabajar las personas liberadas y que obligaron a muchas a volver a las plantaciones.</p>
      <p>Los <b>republicanos radicales</b> del Congreso, como Thaddeus Stevens, querían castigar a los líderes de la rebelión y proteger los derechos de las personas liberadas. El Congreso ya había creado la <b>Oficina de los Libertos</b> (${M.BUREAU}), que daba alimentos y atención médica y fundó escuelas. En ${M.ACTS}, el Congreso aprobó las Leyes de Reconstrucción: el Sur se dividió en ${M.DISTRICTS} distritos militares, y cada estado tenía que dar el voto a los hombres negros y ratificar la Decimocuarta Enmienda antes de poder volver al Congreso.</p>
      <p>Cuando Johnson se enfrentó al Congreso, la Cámara lo <b>acusó formalmente</b> en ${M.IMPEACH.year}. La votación en el Senado fue de ${M.IMPEACH.guilty} a ${M.IMPEACH.notGuilty}, a un voto de los ${M.twoThirds(M.IMPEACH.guilty + M.IMPEACH.notGuilty)} necesarios para destituirlo.</p>
      <p>El mapa muestra cada estado surgiendo cuando fue readmitido en el Congreso, de Tennessee en 1866 a Georgia en 1870.</p>`,
    cam: MAP, lit: 'readmitted', look: {}, scene: 'south',
    fig: "Los estados del Sur readmitidos, 1866–1870",
  },
  {
    kicker: '10.3', title: "La Decimocuarta y la Decimoquinta Enmiendas", sub: "la ciudadanía y el voto",
    body: `
      <p class="lede">Dos enmiendas más intentaron asegurar la libertad.</p>
      <p>La <b>Decimocuarta</b> (ratificada ${A14[2]}) anuló la decisión del caso Dred Scott:</p>
      <blockquote>“${A14[4]}”</blockquote>
      <p>También dice que ningún estado puede negar a ninguna persona el “due process of law” o el “${M.EQUAL}”. Estas palabras se han usado desde entonces para proteger los derechos de los estadounidenses, desde la integración de las escuelas hasta hoy.</p>
      <p>La <b>Decimoquinta</b> (ratificada ${A15[2]}) protegió el voto:</p>
      <blockquote>“${A15[4]}.”</blockquote>
      <p>No mencionaba el sexo. Líderes de los derechos de las mujeres como Elizabeth Cady Stanton y Susan B. Anthony quedaron muy decepcionadas; las mujeres esperaron hasta la Enmienda 19 (1920).</p>`,
    cam: AMC, lit: 'a15', look: { f14: 1 }, scene: 'amend',
    fig: "Las Enmiendas 14 y 15",
  },
  {
    kicker: '10.4', title: "Nuevas vidas y aparcería", sub: "la libertad y sus límites",
    body: `
      <p class="lede">Por primera vez, los sureños negros votaron y ocuparon cargos. Cientos sirvieron en las legislaturas estatales, y el ${M.REVELS.date}, <b>Hiram Revels</b>, de ${M.REVELS.state}, se convirtió en el primer senador negro de Estados Unidos.</p>
      <p>Las personas liberadas construyeron escuelas e iglesias; se fundaron universidades como Howard y Fisk. Pero la mayoría no tenía tierra. El Congreso nunca les dio las granjas que muchos esperaban, así que muchos se volvieron <b>aparceros</b>: cultivaban la tierra de un propietario y pagaban con una parte de la cosecha.</p>
      <p>La figura sigue un ejemplo inventado. Una familia produce ${M.SHARE.bales} pacas de algodón. El dueño de la tierra se queda con la mitad, ${M.ownerBales()} pacas. La familia le debe a la tienda el valor de ${M.SHARE.store} pacas por alimentos y provisiones comprados a crédito. Se queda con ${M.kept()}, que no alcanza para salir adelante, así que al año siguiente piden prestado otra vez. Muchas familias quedaron atrapadas en deudas año tras año.</p>`,
    cam: { target: [ST.share, 1.2, 0], az: 0, el: 26, dist: 40 }, lit: 'family', look: {}, scene: 'share',
    fig: "El año de un aparcero (ejemplo inventado)",
  },
  {
    kicker: '10.5', title: "El fin de la Reconstrucción", sub: `1877 y después`,
    body: `
      <p class="lede">Los sureños blancos que se oponían a la Reconstrucción la combatieron, a menudo con violencia.</p>
      <p>Grupos como el <b>Ku Klux Klan</b> aterrorizaron a los votantes negros y a sus aliados blancos. El Congreso aprobó leyes contra el Klan, pero con el tiempo los norteños perdieron interés, en 1873 comenzó una depresión económica y los demócratas que se oponían a la Reconstrucción recuperaron un estado tras otro. Mira cómo los estados se oscurecen.</p>
      <p>La elección presidencial de ${M.END.election} fue disputada. En el <b>Compromiso de ${M.END.compromise}</b>, los demócratas dejaron que el republicano Rutherford B. Hayes fuera presidente, y las tropas federales se retiraron del Sur. La Reconstrucción había terminado.</p>
      <p>Los estados del Sur aprobaron entonces las leyes <b>Jim Crow</b>, que segregaban a las personas negras y blancas, y usaron impuestos al voto, pruebas de lectura y violencia para impedir que los hombres negros votaran. En 1896, en Plessy v. Ferguson, la Corte Suprema permitió instalaciones “separate but equal” (“separadas pero iguales”). Las promesas de la Decimocuarta y la Decimoquinta Enmiendas no se hicieron cumplir en el Sur hasta el movimiento por los derechos civiles de las décadas de 1950 y 1960.</p>`,
    cam: MAP, lit: 'redeemed', look: { end: 1 }, scene: 'south',
    fig: "La Reconstrucción termina, estado por estado",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const am = ([n, p, r, w]) => [`a${n}`, { text: `La Enmienda ${n}: ${w}.`, facts: () => [["aprobada por el Congreso", p], ['ratified', r]] }];
export const PLATES = {
  ...Object.fromEntries(M.AMENDS.map(am)),
  land: { text: "Los antiguos estados confederados.", facts: s => [['year', `${Math.floor(M.reYear(s.c))}`]] },
  readmitted: { text: "Estados readmitidos en el Congreso.", facts: s => [["hasta ahora", `${M.readmitted(M.reYear(s.c))} of ${M.STATES.length}`]] },
  redeemed: { text: "Estados donde los demócratas que se oponían a la Reconstrucción habían recuperado el control.", facts: s => [["hasta ahora", `${M.redeemed(M.reYear(s.c))} of ${M.STATES.length}`]] },
  owner: { text: "La parte del dueño de la tierra: la mitad de la cosecha.", facts: () => [['bales', `${M.ownerBales()}`]] },
  store: { text: "La parte de la tienda: alimentos y provisiones comprados a crédito durante el año.", facts: () => [['bales', `${M.SHARE.store}`]] },
  family: { text: "Lo que se queda la familia.", facts: () => [['bales', `${M.kept()} of ${M.SHARE.bales}`]] },
  crop: { text: "La cosecha de algodón del año, en un ejemplo inventado.", facts: () => [['bales', `${M.SHARE.bales}`]] },
};
