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
    kicker: "Capítulo 9", title: "Rins e equilíbrio hídrico", sub: "filtração, reabsorção, urina e os hormônios que mantêm estáveis o volume do sangue e o pH",
    body: `
      <p class="lede">Os rins limpam o sangue. Eles filtram dele cerca de ${M.FILT_L} litros de líquido por dia, retomam quase tudo e eliminam um ou dois litros de urina, levando o que o corpo não quer.</p>
      ${tbl(['organ', 'does'], M.ORGANS.map(o => [o.name, o.does]))}
      <p>Produzir urina é como os rins fazem muito mais do que remover resíduos. Eles:</p>
      <ul>${M.JOBS.map(j => `<li>${j};</li>`).join('')}</ul>
      <p>A figura ilumina cada órgão do sistema urinário, um de cada vez. Os rins ficam no alto, na parte de trás do abdome, atrás do peritônio, em parte protegidos pelas costelas inferiores.</p>
`,
    cam: { target: [ST.organs, 5.6, 0], az: -10, el: 6, dist: 20 }, lit: 'kidneys', look: {}, scene: 'organs',
    fig: "O sistema urinário",
  },
  {
    kicker: '9.1', title: "O néfron", sub: "a unidade de trabalho do rim",
    body: `
      <p class="lede">Cada rim tem cerca de um milhão de <b>néfrons</b>. Cada um filtra um pouco de sangue e transforma o filtrado em urina.</p>
      ${tbl(['part', 'does'], M.PARTS.map(p => [p.name, p.does]))}
      <p>O rim tem um <b>córtex</b> externo, onde ficam os glomérulos e os túbulos contorcidos, e uma <b>medula</b> interna, na qual mergulham as alças e os ductos coletores. Muitos néfrons desembocam em cada ducto coletor; os ductos se esvaziam na pelve renal e depois no ureter.</p>
      <p>Cada parte do túbulo é envolvida por seus próprios capilares, os <b>capilares peritubulares</b>, de modo que tudo o que o túbulo retoma vai direto para o sangue. A figura ilumina cada parte, uma de cada vez, enquanto o filtrado flui.</p>
`,
    cam: { target: [ST.nephron - 1, 4.6, 0], az: -6, el: 6, dist: 34 }, lit: 'glom', look: {}, scene: 'nephron',
    fig: "Um néfron",
  },
  {
    kicker: '9.2', title: "Filtração", sub: "o glomérulo e a taxa de filtração glomerular",
    body: `
      <p class="lede">A produção de urina começa com um filtro grosseiro. A pressão do sangue no glomérulo empurra água e solutos pequenos para fora dos capilares, para dentro da cápsula.</p>
      ${tbl(["no sangue", "para o filtrado?"], M.FILTERED)}
      <p>A pressão no glomérulo é alta porque a arteríola que traz o sangue (<b>aferente</b>) é mais larga do que a que o leva embora (<b>eferente</b>). A figura mostra moléculas pequenas passando para a cápsula enquanto as células e as proteínas ficam nos capilares; proteína na urina é sinal de lesão glomerular.</p>
      <p>A <b>taxa de filtração glomerular</b> (GFR) é o volume de filtrado produzido pelos dois rins por minuto: cerca de ${M.GFR.men} mL/min nos homens e ${M.GFR.women} nas mulheres. Por dia:</p>
      <p class="eq">${M.GFR.men} mL/min × ${M.MIN_DAY} min/dia = ${M.GFR.men * M.MIN_DAY} mL ≈ ${M.FILT_L} L/dia</p>
      <p>Isso é muitas vezes o volume total de plasma do corpo, filtrado de novo e de novo a cada dia. Uma GFR em queda é a principal medida da insuficiência renal.</p>
`,
    cam: { target: [ST.filter - 0.6, 5.4, 0], az: -8, el: 8, dist: 34 }, lit: 'glomF', look: {}, scene: 'filter',
    fig: "O filtro",
  },
  {
    kicker: '9.3', title: "Reabsorção e secreção", sub: "retomando o que o corpo precisa",
    body: `
      <p class="lede">A filtração retira o útil junto com o inútil. O túbulo então retoma o que o corpo precisa (<b>reabsorção</b>) e acrescenta algumas coisas de que ele quer se livrar (<b>secreção</b>).</p>
      <ul>
        <li>Cerca de ${M.REABS}% do filtrado é reabsorvido, e assim ${M.FILT_L} L de filtrado viram cerca de ${M.URINE[0]}–${M.URINE[1]} L de urina por dia.</li>
        <li>O <b>túbulo contorcido proximal</b> faz a maior parte disso: a maior parte da água e do Na⁺, e quase toda a glicose e os aminoácidos, muitas vezes por transportadores que os levam junto com o Na⁺.</li>
        <li>Os transportadores têm uma taxa máxima. Quando a glicose do sangue está muito alta, como no diabetes não tratado, mais glicose é filtrada do que pode ser retomada, e ela vaza para a urina.</li>
        <li>A <b>secreção</b> leva H⁺, K⁺ e alguns fármacos e toxinas do sangue para o túbulo.</li>
      </ul>
      <p>A figura acompanha a parcela do filtrado que ainda está no túbulo em cada etapa (frações ilustrativas), enquanto a água e os solutos voltam aos capilares peritubulares.</p>
`,
    cam: { target: [ST.reabs + 1.4, 4.4, 0], az: -6, el: 6, dist: 40 }, lit: 'reabsorbed', look: {}, scene: 'reabs',
    fig: "Retomando",
  },
  {
    kicker: '9.4', title: "ADH e urina concentrada", sub: "como os rins economizam água",
    body: `
      <p class="lede">Os rins podem produzir urina bem mais concentrada que o sangue quando falta água, ou muito diluída quando há sobra. A palavra final está no ducto coletor.</p>
      <p>As alças do néfron deixam a medula em volta dos ductos coletores muito salgada, e mais salgada quanto mais fundo. Se a água sai do ducto para esse tecido salgado depende do <b>hormônio antidiurético (ADH)</b>, produzido no hipotálamo e liberado pela neuro-hipófise:</p>
      <ul>
        <li><b>Desidratado:</b> o sangue fica mais concentrado; o hipotálamo percebe isso e libera ADH. O ADH faz as células do ducto coletor inserirem <b>aquaporinas</b>, canais de água; a água sai para a medula por osmose e volta ao sangue. A urina é pouca e concentrada.</li>
        <li><b>Bem hidratado:</b> pouco ADH, poucas aquaporinas; a água fica no ducto. A urina é abundante e diluída.</li>
      </ul>
      <p>A figura alterna os dois casos. O álcool bloqueia a liberação de ADH, e por isso beber faz urinar mais e pode deixar você desidratado. O corpo precisa produzir pelo menos cerca de 500 mL de urina por dia para eliminar seus resíduos.</p>
`,
    cam: { target: [ST.adh, 5.0, 0], az: -6, el: 6, dist: 32 }, lit: 'aquaporins', look: {}, scene: 'adh',
    fig: "Canais de água",
  },
  {
    kicker: '9.5', title: "Hormônios da pressão arterial", sub: "renina, angiotensina, aldosterona e ANP",
    body: `
      <p class="lede">Os rins mantêm a pressão arterial estável ao longo de horas e dias, controlando quanto sal e água o corpo retém. A principal ferramenta é uma cadeia de hormônios, o <b>sistema renina–angiotensina–aldosterona</b>.</p>
      <ol>${M.RAAS.map(r => `<li><b>${r.name}:</b> ${r.say}.</li>`).join('')}</ol>
      <p>A figura percorre o ciclo. Seu oposto é o <b>peptídeo natriurético atrial (ANP)</b>, liberado pelos átrios do coração quando são esticados demais por excesso de volume de sangue: ele aumenta a GFR e bloqueia a aldosterona e o ADH, de modo que mais Na⁺ e água saem na urina e a pressão cai.</p>
      <p>Muitos remédios para pressão alta agem nessa cadeia: os <b>inibidores da ACE</b> bloqueiam a produção de angiotensina II, e os <b>diuréticos</b> fazem os rins excretarem mais sal e água.</p>
`,
    cam: { target: [ST.raas, 5.6, 0], az: -6, el: 6, dist: 44 }, lit: 'ang2', look: {}, scene: 'raas',
    fig: "O ciclo do RAAS",
  },
  {
    kicker: '9.6', title: "Equilíbrio ácido-base", sub: "tampões, os pulmões e os rins",
    body: `
      <p class="lede">O metabolismo produz ácido o tempo todo, e mesmo assim o pH do sangue fica entre ${M.PH_RANGE[0]} e ${M.PH_RANGE[1]}. Três defesas, em três velocidades, o mantêm aí.</p>
      <ol>
        <li><b>Tampões</b> (segundos). O principal no sangue é o <b>tampão bicarbonato</b>: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. O bicarbonato absorve o H⁺ adicionado; o ácido carbônico devolve H⁺ quando o sangue fica básico.</li>
        <li><b>Os pulmões</b> (minutos): respirar mais rápido elimina CO₂, retirando ácido; respirar mais devagar o retém.</li>
        <li><b>Os rins</b> (horas a dias): eles secretam H⁺ na urina e reabsorvem e produzem bicarbonato. Só os rins realmente retiram do corpo o ácido não volátil.</li>
      </ol>
      <p>Em pH normal, o sangue tem cerca de ${M.RATIO} de bicarbonato para cada ácido carbônico. O pH depende dessa razão (com o pKa do ácido carbônico de ${M.PKA}):</p>
      <p class="eq">pH = ${M.PKA} + log(HCO₃⁻ / H₂CO₃) = ${M.PKA} + log ${M.RATIO} ≈ ${M.phOf(M.RATIO).toFixed(2)}</p>
      <p>A figura adiciona ácido, o que gasta bicarbonato e reduz a razão e o pH, e depois deixa os pulmões e os rins o restaurarem. Abaixo de ${M.PH_RANGE[0]} há <b>acidose</b>; acima de ${M.PH_RANGE[1]}, <b>alcalose</b>. Já o pH da urina pode ir de 4.5 a 8.0, conforme os rins eliminam ácido ou base.</p>
`,
    cam: { target: [ST.ph, 4.4, 0], az: -6, el: 6, dist: 34 }, lit: 'bicarb', look: {}, scene: 'ph',
    fig: "O tampão de 20 : 1",
  },
];

const organ = k => ({ text: `${og(k).name}: ${og(k).does}.`, facts: s => [["em destaque agora", ogNow(s).name]] });
const part = k => ({ text: `${pt(k).name}: ${pt(k).does}.`, facts: s => [["em destaque agora", ptNow(s).name]] });
const step = k => ({ text: `${rs(k).name}: ${rs(k).say}.`, facts: s => [["em destaque agora", rsNow(s).name]] });
export const PLATES = {
  bodyU: { text: "O corpo, transparente.", facts: () => [["urina por dia", `cerca de ${M.URINE[0]}–${M.URINE[1]} L`]] },
  kidneys: organ('kidneys'), ureters: organ('ureters'), bladder: organ('bladder'), urethra: organ('urethra'),
  regions: { text: "O córtex e a medula do rim.", facts: () => [["néfrons por rim", "cerca de um milhão"]] },
  glom: part('glom'), capsule: part('capsule'), pct: part('pct'), loop: part('loop'), dct: part('dct'), duct: part('duct'),
  filtrateN: { text: "Filtrado fluindo pelo néfron.", facts: () => [["produzido por dia", `cerca de ${M.FILT_L} L`]] },
  capsuleF: { text: "A cápsula glomerular.", facts: () => [['GFR', `cerca de ${M.GFR.men} mL/min (homens), ${M.GFR.women} (mulheres)`]] },
  glomF: { text: "O glomérulo: capilares sob alta pressão.", facts: () => [["arteríola aferente", "mais larga que a eferente"]] },
  passes: { text: "O que é filtrado e o que fica.", facts: () => M.FILTERED },
  tubuleR: { text: "O túbulo, onde o filtrado se torna urina.", facts: () => [['reabsorbed', `cerca de ${M.REABS}%`]] },
  peritub: { text: "Capilares peritubulares.", facts: () => [['receive', "tudo o que é reabsorvido"]] },
  reabsorbed: { text: "Água e solutos voltando ao sangue.", facts: () => [['glucose', "quase tudo, no túbulo proximal"]] },
  volumeR: { text: "A parcela do filtrado que ainda está no túbulo (ilustrativa).", facts: () => M.SEGS.map(([n, f]) => [n, `${Math.round(f * 100)}%`]) },
  medullaU: { text: "A medula, mais salgada quanto mais fundo.", facts: () => [["salgada por causa das", "alças do néfron"]] },
  ductA: { text: "Um ducto coletor.", facts: s => [["ADH agora", M.adhAt(M.U(s, 'adh')) > 0.5 ? 'high' : 'low']] },
  aquaporins: { text: "Aquaporinas, inseridas sob ação do ADH.", facts: () => [['let', "a água sai do ducto por osmose"]] },
  waterA: { text: "Água saindo do ducto.", facts: () => [["volta para", "o sangue"]] },
  urineA: { text: "Urina saindo do ducto coletor.", facts: s => [['now', M.adhAt(M.U(s, 'adh')) > 0.5 ? "volume pequeno, concentrada" : "volume grande, diluída"]] },
  lowbp: step('lowbp'), renin: step('renin'), ace: step('ace'), ang2: step('ang2'), aldo: step('aldo'), upbp: step('upbp'),
  raasArrows: { text: "O ciclo renina–angiotensina–aldosterona.", facts: () => [["contraposto por", "ANP, do coração"]] },
  bicarb: { text: "Bicarbonato, a base do tampão.", facts: () => [["razão normal", `${M.RATIO} : 1`]] },
  carbonic: { text: "Ácido carbônico, o ácido do tampão.", facts: () => [["feito de", "CO₂ e água (anidrase carbônica)"]] },
  phScale: { text: "pH do sangue.", facts: s => [['now', M.phOf(M.ratioAt(M.U(s, 'ph'))).toFixed(2)], ['normal', `${M.PH_RANGE[0]}–${M.PH_RANGE[1]}`]] },
};
