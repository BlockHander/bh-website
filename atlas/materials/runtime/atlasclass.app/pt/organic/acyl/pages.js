// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const L = M.LADDER;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Capítulo 10", title: "Ácidos carboxílicos e derivados", sub: "adiciona e depois sai",
    body: `
      <p class="lede">Cloretos de ácido, anidridos, ésteres e amidas têm todos uma C=O com um grupo que pode sair. Isso muda o que um nucleófilo faz: ele se adiciona e, depois, a C=O se refaz e expulsa o grupo.</p>
      <p>A figura mostra isso: o metóxido se adiciona ao cloreto de acetila, forma-se o intermediário tetraédrico e o cloreto sai. O produto é um éster, o acetato de metila.</p>
      <p>Este capítulo trata dos próprios ácidos, da ordem de reatividade, do mecanismo de adição–eliminação, da formação de ésteres e das amidas e nitrilas, na base da escada.</p>`,
    cam: { target: [ST.tetra, -0.8, 0], az: 0, el: 8, dist: 34 }, lit: 'arrows', look: {}, scene: 'tetra',
    fig: "O metóxido substitui o cloreto",
  },
  {
    kicker: '10.1', title: "Ácidos carboxílicos", sub: "um OH em uma C=O",
    body: `
      <p class="lede">Um ácido carboxílico, RCO<sub>2</sub>H, é muito mais ácido que um álcool: o pKa do ácido acético é ${M.ACID.pKa}, o do etanol é cerca de ${M.ACID.ethanolPKa}.</p>
      <p>O motivo é o ânion. No carboxilato, RCO<sub>2</sub><sup>−</sup>, a carga negativa é dividida igualmente por dois oxigênios por ressonância; em um alcóxido, ela fica em um só.</p>
      <p>Em pH 7, mais de 99% do ácido acético está ionizado (${(100 * M.ionized(7)).toFixed(1)}%), e por isso os ácidos nas células recebem o nome de seus ânions: acetato, piruvato, lactato.</p>
      <p>Os ácidos carboxílicos se unem em pares por <b>duas ligações de hidrogênio</b>, cada O–H com a C=O da outra molécula. Por isso o ácido acético ferve a ${M.ACID.bp} °C, bem acima do que sua massa molar sozinha sugere.</p>`,
    cam: { target: [ST.dimer, -0.4, 0], az: 0, el: 6, dist: 24 }, lit: 'hbonds', look: {}, scene: 'dimer',
    fig: "Dímero do ácido acético",
  },
  {
    kicker: '10.2', title: "Os derivados e sua ordem", sub: "quanto melhor o grupo de saída, mais rápido",
    body: `
      <p class="lede">Cada derivado é RC(=O)–Y. Quanto mais fraca é a base Y<sup>−</sup>, mais facilmente ela sai e menor é o pKa de seu ácido conjugado.</p>
      <ul>
        ${L.map(l => `<li><b>${cap(l.cls)}</b> (${l.name}): sai como ${l.lg}; ${l.acid} tem pKa ${l.pKa}.</li>`).join('\n        ')}
      </ul>
      <p>Assim, os cloretos de ácido reagem mais rápido e as amidas mais devagar. Um derivado mais reativo pode ser transformado diretamente em um menos reativo, mas não o contrário: um cloreto de ácido com um álcool dá um éster, e com amônia dá uma amida.</p>`,
    cam: { target: [ST.ladder, -0.6, 0], az: 0, el: 6, dist: 40 }, lit: 'thisone', look: {}, scene: 'ladder',
    fig: "A escada de reatividade",
  },
  {
    kicker: '10.3', title: "Adição, depois eliminação", sub: "substituição nucleofílica acílica",
    body: `
      <p class="lede">Um nucleófilo se adiciona ao carbono carbonílico, como em uma cetona: o par π vai para o O e o carbono vira um <b>intermediário tetraédrico</b>.</p>
      <p>Uma cetona para aí. Aqui o carbono tem um grupo que pode sair; então o O<sup>−</sup> empurra seu par de volta, a C=O se refaz e o Y<sup>−</sup> sai: Nu substitui Y.</p>
      <div class="eq">${tex(String.raw`\text{RCOY} + \text{Nu}^- \to \text{RCONu} + \text{Y}^-`)}</div>
      <p>Duas etapas, duas colinas, com o intermediário entre elas. Versões comuns:</p>
      <ul>
        <li><b>Hidrólise:</b> a água dá o ácido; os ésteres precisam de ácido ou base, as amidas de aquecimento prolongado.</li>
        <li><b>Saponificação:</b> o NaOH transforma um éster em um carboxilato e um álcool, de forma irreversível, porque o ácido é desprotonado na hora.</li>
        <li><b>Redução:</b> o LiAlH<sub>4</sub> transforma ésteres em álcoois primários e amidas em aminas.</li>
      </ul>`,
    cam: { target: [ST.tetra, -0.8, 0], az: 0, el: 8, dist: 34 }, lit: 'profile', look: {}, scene: 'tetra',
    fig: "Duas etapas, um intermediário",
  },
  {
    kicker: '10.4', title: "Esterificação de Fischer", sub: "ácido, álcool e um equilíbrio",
    body: `
      <p class="lede">Um ácido carboxílico e um álcool, aquecidos com um catalisador ácido, dão um éster e água. O catalisador protona a C=O para que o nucleófilo fraco possa se adicionar.</p>
      <p>Todas as etapas são reversíveis, e a constante de equilíbrio é próxima de ${M.FISCHER.K}. Com um equivalente de cada, só cerca de ${(100 * M.esterYield(1)).toFixed(0)}% do ácido vira éster:</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{ester}][\text{H}_2\text{O}]}{[\text{acid}][\text{alcohol}]}`)}</div>
      <p>Para obter mais, use o princípio de Le Chatelier: faça a reação com grande excesso de álcool ou retire a água à medida que ela se forma. Com 10 equivalentes de álcool, cerca de ${(100 * M.esterYield(10)).toFixed(0)}% é éster. O gráfico supõe K = ${M.FISCHER.K} exatamente.</p>
      <p>Os ésteres dão às frutas seus cheiros. A reação inversa, a hidrólise catalisada por ácido, é o mesmo mecanismo ao contrário, com muita água.</p>`,
    cam: { target: [ST.fischer, -0.6, 0], az: 0, el: 6, dist: 32 }, lit: 'yield', look: {}, scene: 'fischer',
    fig: "Mais álcool, mais éster",
  },
  {
    kicker: '10.5', title: "Amidas e nitrilas", sub: "as menos reativas",
    body: `
      <p class="lede">Em uma amida, o par isolado do N é compartilhado com a C=O. Uma forma de ressonância coloca uma ligação dupla entre C e N e uma carga negativa no O.</p>
      <p>Há três consequências. A ligação C–N tem caráter parcial de ligação dupla, então o grupo é plano e não gira livremente. O N não é básico, pois seu par está ocupado. E o carbono carbonílico é o menos eletrofílico de todos os derivados.</p>
      <p>Essa estabilidade é o motivo de as proteínas serem mantidas por ligações amídicas (ligações peptídicas): elas duram anos na água sem uma enzima.</p>
      <p>As <b>nitrilas</b>, R–C≡N, têm o mesmo nível de oxidação de um ácido. A hidrólise com ácido ou base dá o ácido carboxílico (passando pela amida), e o LiAlH<sub>4</sub> as reduz a aminas primárias.</p>`,
    cam: { target: [ST.amide, -0.4, 0], az: 0, el: 6, dist: 22 }, lit: 'share', look: {}, scene: 'amide',
    fig: "O par compartilhado da acetamida",
  },
];

export const PLATES = {
  acyl: { text: "Cloreto de acetila e metóxido. O O do metóxido (vermelho) se adiciona; o Cl (azul) sai.", facts: s => [['now', M.AE.states[Math.round(M.aeAt(M.tOf(s, 'tetra')).u)]]] },
  arrows: { text: "Primeiro o par do nucleófilo vai para o C e o par π para o O; depois o par do O volta e o par da C–Cl sai.", facts: () => [] },
  profile: { text: "Energia livre ao longo da reação (esquemático): duas colinas, com o intermediário tetraédrico entre elas.", facts: () => [['steps', '2']] },
  dimer: { text: "Duas moléculas de ácido acético unidas face a face.", facts: () => [["ponto de ebulição", `${M.ACID.bp} °C`]] },
  hbonds: { text: "As duas ligações de hidrogênio (vermelho), cada O–H com a C=O da outra.", facts: () => [["pKa do ácido acético", `${M.ACID.pKa}`]] },
  ...Object.fromEntries(L.map(l => [l.key === 'acetylchloride' ? 'chloride' : l.key, { text: `${cap(l.name)}, ${/^[aeiou]/.test(l.cls) ? 'an' : 'a'} ${l.cls}. Seu grupo de saída está em azul.`, facts: () => [["sai como", l.lg], [`${l.acid} pKa`, `${l.pKa}`]] }])),
  pka: { text: "pKa do ácido conjugado de cada grupo de saída. Menor significa uma base mais fraca e um grupo de saída melhor.", facts: () => L.map(l => [l.acid, `${l.pKa}`]) },
  thisone: { text: "O derivado destacado à esquerda.", facts: s => { const { i, j, u } = M.ldAt(M.tOf(s, 'ladder')), l = L[u < 0.5 ? i : j]; return [['derivative', l.name], ['pKa', `${l.pKa}`]]; } },
  ester: { text: "Acetato de etila, o éster do ácido acético com o etanol.", facts: () => [] },
  yield: { text: `Fração do ácido convertida em éster no equilíbrio, K = ${M.FISCHER.K}, em função dos equivalentes de álcool.`, facts: s => { const n = M.nAt(M.tOf(s, 'fischer')); return [['alcohol', `${n.toFixed(1)} equivalents`], ['ester', `${(100 * M.esterYield(n)).toFixed(0)}%`]]; } },
  amide: { text: "Acetamida: plana, com a C–N parcialmente dupla.", facts: () => [] },
  share: { text: "O par isolado do N (azul) se movendo em direção ao O (vermelho), em sintonia com a ressonância.", facts: () => [['C–N', "parcialmente dupla"]] },
};
