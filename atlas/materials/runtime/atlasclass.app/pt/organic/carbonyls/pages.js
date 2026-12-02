// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const pct = M.pct;
const [HF, HA, HK] = M.HYD;

export const PAGES = [
  {
    kicker: "Capítulo 9", title: "Aldeídos e cetonas", sub: "nucleófilos encontram a C=O",
    body: `
      <p class="lede">O grupo carbonila, C=O, é o grupo funcional mais importante da química orgânica. Seu carbono é pobre em elétrons e fica aberto ao ataque por cima ou por baixo do grupo plano.</p>
      <p>A figura mostra o movimento básico: um nucleófilo, aqui o hidreto, se adiciona ao carbono da acetona; os elétrons π da C=O vão para o oxigênio; depois o ácido coloca um H nesse O.</p>
      <p>Este capítulo trata do próprio grupo carbonila, da adição nucleofílica de hidreto, de organometálicos e de cianeto, das adições reversíveis de água e álcoois, das iminas formadas a partir de aminas e da reação de Wittig, que transforma C=O em C=C.</p>`,
    cam: { target: [ST.attack, 0.4, 0], az: 0, el: 8, dist: 26 }, lit: 'nu', look: {}, scene: 'attack',
    fig: "O hidreto se adiciona à acetona",
  },
  {
    kicker: '9.1', title: "O grupo carbonila", sub: "polar, plano e aberto ao ataque",
    body: `
      <p class="lede">Um aldeído tem a C=O na ponta de uma cadeia (RCHO); uma cetona a tem entre dois carbonos (R<sub>2</sub>C=O).</p>
      <p>O carbono carbonílico é sp², com suas três ligações σ em um plano a cerca de 120° e uma ligação π acima e abaixo. O oxigênio puxa os elétrons de ligação para si: δ− no O, δ+ no C. Uma forma de ressonância com C<sup>+</sup>–O<sup>−</sup> diz a mesma coisa.</p>
      <p>Assim, o carbono é um <b>eletrófilo</b>, e os nucleófilos se adicionam a ele. O oxigênio, com dois pares isolados, é fracamente básico: os ácidos o protonam, o que torna o carbono ainda mais eletrofílico.</p>
      <p><b>Os aldeídos reagem mais rápido que as cetonas</b>, por dois motivos. Estericamente, um H é menor que um grupo alquila, então o carbono é mais fácil de alcançar. Eletronicamente, os grupos alquila doam densidade eletrônica e acalmam o δ+; um aldeído tem um, uma cetona tem dois.</p>`,
    cam: { target: [ST.polar, 0.4, 0], az: 0, el: 8, dist: 20 }, lit: 'acetoneq', look: {}, scene: 'polar',
    fig: "A C=O polar",
  },
  {
    kicker: '9.2', title: "Adição nucleofílica", sub: "hidreto, reagentes de Grignard, cianeto",
    body: `
      <p class="lede">Um nucleófilo se aproxima do carbono carbonílico por cima ou por baixo do plano, a cerca de ${M.ANGLE}° da ligação C=O, em direção ao orbital π* vazio. Ao se ligar, os elétrons π vão para o O. O carbono vira sp³: o <b>alcóxido tetraédrico</b>. O ácido então protona o O.</p>
      <ul>
        <li>O <b>hidreto</b> (NaBH<sub>4</sub> ou LiAlH<sub>4</sub>) reduz aldeídos a álcoois primários e cetonas a álcoois secundários.</li>
        <li>Os <b>reagentes de Grignard</b>, RMgBr, adicionam uma cadeia de carbono: o formaldeído dá um álcool primário, os outros aldeídos dão secundários, as cetonas dão terciários. São bases fortes, então água e álcoois devem ficar de fora.</li>
        <li>O <b>cianeto</b> (HCN com um pouco de base) dá uma <b>cianoidrina</b>, um OH e um CN no mesmo carbono.</li>
      </ul>
      <p>Nucleófilos fortemente básicos (H<sup>−</sup>, R<sup>−</sup>) se adicionam de forma irreversível. Os mais fracos (água, álcoois, CN<sup>−</sup>) se adicionam de forma reversível, e até onde o equilíbrio vai depende da carbonila.</p>
      <p>Uma face de uma C=O plana está igualmente aberta por cima e por baixo, então um novo estereocentro se forma como mistura racêmica, a menos que algo quiral o oriente.</p>`,
    cam: { target: [ST.attack, 0.4, 0], az: 0, el: 8, dist: 26 }, lit: 'hydride', look: {}, scene: 'attack',
    fig: "Adição, depois protonação",
  },
  {
    kicker: '9.3', title: "Hidratos e acetais", sub: "água e álcoois se adicionam de forma reversível",
    body: `
      <p class="lede">A água se adiciona a uma C=O e dá um <b>hidrato</b> (um gem-diol, dois OH no mesmo carbono), catalisado por ácido ou base. A constante de equilíbrio diz até onde a reação vai:</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{hydrate}]}{[\text{carbonyl}]}`)}</div>
      <p>Formaldeído, K de cerca de ${HF.K.toLocaleString('en-US')}: ${pct(HF.K)}% de hidrato. Acetaldeído, K de cerca de ${HA.K.toFixed(0)}: mais ou menos metade. Acetona, K de cerca de ${HK.K}: ${pct(HK.K)}%. A ordem é a ordem de reatividade, aldeídos acima das cetonas.</p>
      <p>Os <b>álcoois</b> se adicionam do mesmo modo. Um deles dá um hemiacetal, geralmente instável. Com ácido e um segundo álcool (ou um diol), o OH é protonado, sai como água e um segundo OR se adiciona: um <b>acetal</b>, dois grupos OR no mesmo carbono.</p>
      <p>Cada etapa é reversível. Retirar a água favorece a formação do acetal; adicionar água e ácido a reverte. Os acetais são estáveis frente a base, hidreto e reagentes de Grignard, então uma cetona transformada em acetal fica <b>protegida</b> enquanto o resto da molécula reage, e depois é recuperada com ácido aquoso.</p>`,
    cam: { target: [ST.hydrate, 0.2, 0], az: 0, el: 6, dist: 32 }, lit: 'thisk', look: {}, scene: 'hydrate',
    fig: "Quanta água se adiciona",
  },
  {
    kicker: '9.4', title: "Iminas e enaminas", sub: "aminas se adicionam, depois a água sai",
    body: `
      <p class="lede">Uma amina primária, RNH<sub>2</sub>, se adiciona a uma C=O, e o produto da adição (uma carbinolamina) perde água: uma <b>imina</b>, C=NR. A imina da figura vem da acetona e da metilamina.</p>
      <p>A velocidade depende do pH e tem seu máximo perto de pH ${M.BEST_PH}. É preciso ácido para protonar o OH e permitir que ele saia como água. Mas ácido demais transforma a amina em seu íon amônio, que não é nucleófilo. A melhor velocidade é o meio-termo (a curva é esquemática).</p>
      <p>Uma amina secundária, R<sub>2</sub>NH, não tem um segundo H no N para perder, então a última etapa retira um H do carbono vizinho: uma <b>enamina</b>, C=C–NR<sub>2</sub>.</p>
      <p>As iminas são o modo como muitas enzimas seguram compostos carbonílicos: a C=N com a cadeia lateral de uma lisina mantém o substrato no lugar.</p>`,
    cam: { target: [ST.imine, -1.2, 0], az: 0, el: 6, dist: 30 }, lit: 'rate', look: {}, scene: 'imine',
    fig: "Formação de imina e pH",
  },
  {
    kicker: '9.5', title: "A reação de Wittig", sub: "C=O vira C=C",
    body: `
      <p class="lede">Um <b>ilídeo de fósforo</b>, como o Ph<sub>3</sub>P=CH<sub>2</sub>, tem um carbono nucleofílico ao lado de um fósforo positivo. Ele se adiciona a um aldeído ou cetona, e o O acaba ligado ao P.</p>
      <p>O anel de quatro membros formado (uma oxafosfetana) se divide em um alceno e óxido de trifenilfosfina, Ph<sub>3</sub>P=O, cuja ligação P=O muito forte impulsiona a reação.</p>
      <p>A C=C se forma exatamente onde estava a C=O. A acetona e o Ph<sub>3</sub>P=CH<sub>2</sub> dão 2-metilpropeno. A ciclo-hexanona dá apenas metilenociclo-hexano, enquanto adicionar um reagente de Grignard e depois eliminar água daria uma mistura de alcenos.</p>
      <p>O ilídeo vem da trifenilfosfina e de um haleto de alquila (SN2), e depois de uma base forte que remove o H ao lado do P.</p>`,
    cam: { target: [ST.wittig, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'swap', look: {}, scene: 'wittig',
    fig: "Uma reação de Wittig",
  },
];

const pol = s => M.POLAR[M.plAt(M.tOf(s, 'polar')).i];
export const PLATES = {
  ...Object.fromEntries(M.POLAR.flatMap(p => [
    [p.key, { text: `${p.name[0].toUpperCase() + p.name.slice(1)}: ${p.kind}.`, facts: () => [["ângulo da C=O", "cerca de 120°, plano"]] }],
    [`${p.key}q`, { text: "A polaridade da ligação: δ− no oxigênio (vermelho), δ+ no carbono (azul).", facts: s => [['carbonyl', pol(s).name]] }],
    [`${p.key}p`, { text: "Os orbitais p da ligação π, acima e abaixo do plano: onde um nucleófilo ataca.", facts: () => [] }],
  ])),
  hydride: { text: "Acetona e hidreto. O H⁻ (vermelho) se adiciona ao C carbonílico (azul); o O recebe o par π.", facts: s => [['now', M.ADD.states[Math.round(M.addAt(M.tOf(s, 'attack')).u)]], ['approach', `cerca de ${M.ANGLE}°`]] },
  nu: { text: "Duas setas: o par do nucleófilo para o C, o par π para o O.", facts: () => [] },
  logk: { text: "Constantes de hidratação de três carbonilas, em escala logarítmica.", facts: () => M.HYD.map(h => [h.name, `${pct(h.K)}% de hidrato`]) },
  thisk: { text: "A constante de hidratação da carbonila destacada acima.", facts: s => { const h = M.HYD[M.hyAt(M.tOf(s, 'hydrate')).i]; return [['carbonyl', h.name], ['K', `${h.K}`]]; } },
  ...Object.fromEntries(M.HYD.map((h, k) => [`h${k}`, { text: `${h.name[0].toUpperCase() + h.name.slice(1)}.`, facts: () => [["hidrato no equilíbrio", `${pct(h.K)}%`]] }])),
  imine: { text: "N-metilpropan-2-imina: o O da acetona substituído por N–CH₃ (N em vermelho).", facts: () => [['bond', 'C=N']] },
  rate: { text: "A velocidade de formação das iminas em função do pH: esquemático, com máximo perto de 4.5.", facts: () => [["melhor pH", `${M.BEST_PH}`]] },
  ketone: { text: "Acetona. Seu O (vermelho) sai com o fósforo.", facts: () => [] },
  alkene: { text: "2-Metilpropeno: o CH₂ do ilídeo (azul) onde estava o O da acetona.", facts: () => [] },
  swap: { text: "A reação de Wittig: o Ph₃P=CH₂ troca seu CH₂ pelo O.", facts: () => [['by-product', 'Ph₃P=O']] },
};
