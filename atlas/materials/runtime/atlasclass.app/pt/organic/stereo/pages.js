// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const a1 = M.observed(1), a50 = M.observed(0.5);

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Estereoquímica", sub: "moléculas e suas imagens especulares",
    body: `
      <p class="lede">Suas mãos são imagens especulares, e nenhuma rotação faz uma mão esquerda caber em uma luva direita. Muitas moléculas são assim: os mesmos átomos, as mesmas ligações e, ainda assim, dois compostos diferentes.</p>
      <p>A figura mostra o bromoclorofluorometano, CHFClBr, e seu reflexo. O da direita gira continuamente; em nenhum ângulo ele coincide com o da esquerda.</p>
      <p>Esses pares têm cheiro e gosto diferentes e agem de modo diferente como medicamentos, porque as enzimas e os receptores que eles encontram são também quirais. Este capítulo trata da quiralidade e dos estereocentros, de como nomeá-los R ou S, da atividade óptica, das moléculas com dois estereocentros (diastereoisômeros e compostos meso) e dos isômeros cis–trans dos alcenos.</p>`,
    cam: { target: [ST.mirror, 0, 0], az: 0, el: 10, dist: 30 }, lit: 'right', look: {}, scene: 'mirror',
    fig: "CHFClBr e sua imagem especular",
  },
  {
    kicker: '4.1', title: "Quiralidade", sub: "imagens especulares não superponíveis",
    body: `
      <p class="lede">Uma molécula é <b>quiral</b> se não pode ser superposta à sua imagem especular. As duas formas especulares são <b>enantiômeros</b>.</p>
      <p>A causa usual é um <b>estereocentro</b> (centro quiral): um carbono sp³ ligado a quatro grupos diferentes. O carbono do CHFClBr tem H, F, Cl e Br. Troque quaisquer dois grupos e você obtém o enantiômero.</p>
      <p>Uma molécula com um <b>plano de simetria</b> (um plano que a corta em duas metades que são reflexos uma da outra) é <b>aquiral</b>, superponível à sua imagem. O CH<sub>2</sub>ClBr tem dois H idênticos, então um plano que passa por C, Cl e Br é um plano de simetria: um só composto, sem enantiômero.</p>
      <p>Os enantiômeros têm pontos de ebulição, pontos de fusão, densidades e solubilidades idênticos em solventes comuns. Eles diferem apenas em como interagem com outras coisas quirais: a luz plano-polarizada (4.3) e moléculas quirais como as enzimas. A (R)-carvona tem cheiro de hortelã, a (S)-carvona, de cominho.</p>
      <p><b>Como achar estereocentros.</b> Procure carbonos sp³ com quatro grupos diferentes. CH<sub>2</sub>, CH<sub>3</sub> e carbonos sp² nunca são estereocentros. Compare os grupos inteiros, não apenas o primeiro átomo: no butan-2-ol, o C2 tem H, OH, CH<sub>3</sub> e CH<sub>2</sub>CH<sub>3</sub>, quatro grupos diferentes.</p>`,
    cam: { target: [ST.mirror, 0, 0], az: 0, el: 10, dist: 28 }, lit: 'plane', look: {}, scene: 'mirror',
    fig: "Enantiômeros do CHFClBr",
  },
  {
    kicker: '4.2', title: "Nomeando estereocentros: R e S", sub: "as regras de Cahn–Ingold–Prelog",
    body: `
      <p class="lede">Cada estereocentro recebe a letra <b>R</b> ou <b>S</b> pelas regras de Cahn–Ingold–Prelog (CIP).</p>
      <ol>
        <li><b>Ordene os quatro grupos</b> pelo número atômico do átomo ligado ao estereocentro: maior número, maior prioridade. Para o butan-2-ol: O (${M.Z.O}) primeiro, H (${M.Z.H}) por último.</li>
        <li><b>Desempate</b> um átomo mais adiante. O primeiro carbono do etil tem (C, H, H), o do metil (H, H, H): no primeiro ponto de diferença, C vence H, então o etil fica acima do metil.</li>
        <li><b>As ligações duplas contam duas vezes</b>: C=O é tratada como C ligado a dois O.</li>
        <li><b>Gire a molécula</b> de modo que a menor prioridade (4) aponte para longe de você e trace 1 → 2 → 3. Sentido horário é <b>R</b> (<i>rectus</i>, direita); anti-horário é <b>S</b> (<i>sinister</i>, esquerda).</li>
      </ol>
      <p>Na figura, o H (azul) aponta para dentro da página. OH → etil → metil vai no sentido anti-horário: <b>(${M.CIP.label})-butan-2-ol</b>.</p>
      <p><b>Atalho.</b> Se a menor prioridade apontar para você, trace como de costume e inverta a resposta. Em um desenho com cunha e tracejado, trocar quaisquer dois grupos troca R por S.</p>
      <p>R e S vêm de uma regra de nomenclatura; não dizem nada sobre o sentido em que um composto gira a luz. O (S)-butan-2-ol é (+); outros compostos S são (−).</p>`,
    cam: { target: [ST.cip, 0, 0], az: 0, el: 0, dist: 26 }, lit: 'sweep', look: {}, scene: 'cip',
    fig: "Atribuindo o (S)-butan-2-ol",
  },
  {
    kicker: '4.3', title: "Atividade óptica", sub: "girando o plano da luz",
    body: `
      <p class="lede">Um composto quiral gira o plano da luz plano-polarizada. Os enantiômeros o giram em quantidades iguais e em sentidos opostos: sentido horário é (+), dextrorrotatório; sentido anti-horário, (−), levorrotatório.</p>
      <p>Um <b>polarímetro</b> mede a rotação observada α. Ela depende de quanta amostra a luz atravessa, então é relatada como <b>rotação específica</b>:</p>
      <div class="eq">${tex(String.raw`[\alpha] = \frac{\alpha}{l\,c} \qquad (l \text{ in dm},\ c \text{ in g/mL})`)}</div>
      <p>O (S)-butan-2-ol tem [α] de cerca de +${M.ROT.spec}° puro. Em um tubo de ${M.ROT.l} dm do líquido puro (densidade ${M.ROT.d} g/mL): α = ${M.ROT.spec} × ${M.ROT.l} × ${M.ROT.d} = +${a1.toFixed(1)}°. A figura desenha a rotação quatro vezes maior para que possa ser vista.</p>
      <p>Uma mistura 50:50 de enantiômeros, uma <b>mistura racêmica</b>, não gira a luz de forma alguma. Uma mistura com mais de um deles tem um <b>excesso enantiomérico</b>:</p>
      <div class="eq">${tex(String.raw`ee = \frac{\alpha_\text{observed}}{\alpha_\text{pure}} \times 100\% = \%\,\text{major} - \%\,\text{minor}`)}</div>
      <p>75% S e 25% R é 50% de ee e gira a luz pela metade: +${a50.toFixed(1)}° no mesmo tubo.</p>`,
    cam: { target: [ST.polar, 0, 0], az: 24, el: 16, dist: 26 }, lit: 'light', look: {}, scene: 'polar',
    fig: "Um polarímetro",
  },
  {
    kicker: '4.4', title: "Diastereoisômeros e compostos meso", sub: "dois estereocentros",
    body: `
      <p class="lede">Uma molécula com <i>n</i> estereocentros tem no máximo 2<sup><i>n</i></sup> estereoisômeros. O ácido tartárico tem dois, então no máximo ${M.maxStereo(2)}: RR, SS, RS e SR.</p>
      <ul>
        <li><b>(R,R) e (S,S)</b> são imagens especulares: enantiômeros. O ácido tartárico natural, da uva, é (R,R).</li>
        <li><b>(R,S) e (S,R)</b> acabam sendo o mesmo composto. Suas duas metades são imagens especulares uma da outra, então a molécula inteira tem um plano de simetria interno (vermelho): ela é aquiral, embora tenha estereocentros. É um <b>composto meso</b>. O ácido tartárico tem três estereoisômeros, não quatro.</li>
        <li>(R,R) e meso são estereoisômeros que não são imagens especulares: <b>diastereoisômeros</b>.</li>
      </ul>
      <p>Os diastereoisômeros, ao contrário dos enantiômeros, têm propriedades físicas diferentes: pontos de fusão, solubilidades, espectros de RMN. Podem ser separados por meios comuns. É assim que uma mistura racêmica é <b>resolvida</b>: faz-se reagir com um enantiômero de um composto quiral para formar dois diastereoisômeros, separam-se e retira-se de novo o parceiro quiral.</p>
      <p><b>O teste.</b> Compare as designações de dois estereoisômeros: todos os centros invertidos (RR vs SS), enantiômeros; alguns, mas não todos, invertidos (RR vs RS), diastereoisômeros.</p>`,
    cam: { target: [ST.tart, 0, 0], az: 0, el: 10, dist: 32 }, lit: 'mesoplane', look: {}, scene: 'tart',
    fig: "Os três ácidos tartáricos",
  },
  {
    kicker: '4.5', title: "Estereoisômeros de alcenos: cis, trans, E e Z", sub: "sem rotação em torno de uma ligação dupla",
    body: `
      <p class="lede">Uma ligação π não pode torcer sem se romper (1.2), então os grupos em uma C=C ficam fixos de um lado ou do outro.</p>
      <p>O but-2-eno existe como dois compostos. <b>cis</b>: metilas do mesmo lado (PE ${M.BUTENE[0].bp} °C). <b>trans</b>: lados opostos (PE ${M.BUTENE[1].bp} °C). São diastereoisômeros: estereoisômeros que não são imagens especulares.</p>
      <p>Um alceno só tem isômeros cis–trans se cada carbono da ligação dupla tiver dois grupos diferentes. O propeno (CH<sub>3</sub>CH=CH<sub>2</sub>) não tem: um carbono tem dois H.</p>
      <p>Para alcenos com três ou quatro grupos diferentes, cis e trans são ambíguos. O sistema <b>E/Z</b> usa as prioridades CIP: ordene os dois grupos de cada carbono. Se os dois grupos de maior prioridade estão do mesmo lado, <b>Z</b> (<i>zusammen</i>, juntos); em lados opostos, <b>E</b> (<i>entgegen</i>, opostos). O cis-but-2-eno é o (Z)-but-2-eno.</p>
      <p>Os anéis também trazem isomeria cis–trans: o cis-1,2-dimetilciclo-hexano tem as duas metilas na mesma face do anel (3.5).</p>`,
    cam: { target: [ST.ez, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'cisbutene', look: {}, scene: 'ez',
    fig: "cis- e trans-but-2-eno",
  },
];

export const PLATES = {
  left: { text: "Bromoclorofluorometano. O carbono (vermelho) tem quatro átomos diferentes: um estereocentro.", facts: () => [['groups', "H, F, Cl, Br"], ['label', 'R']] },
  right: { text: "Sua imagem especular, girando. Qualquer que seja a orientação, pelo menos dois de seus átomos estão onde a da esquerda tem átomos diferentes.", facts: s => [['turned', `${((M.mirrorTurn(M.tOf(s, 'mirror')) * 180 / Math.PI) % 360).toFixed(0)}°`], ['label', 'S']] },
  plane: { text: "O espelho. Cada átomo da direita é o reflexo de um da esquerda.", facts: () => [] },
  butanol: { text: "(S)-Butan-2-ol, girado de modo que a C–H (azul) aponte direto para longe de você.", facts: () => M.CIP.names.map((n, k) => [`priority ${k + 1}`, n]) },
  sweep: { text: "As setas traçam a prioridade 1 → 2 → 3. Sentido anti-horário, com o 4 para longe: S.", facts: () => [['direction', 'counterclockwise'], ['label', M.CIP.label]] },
  away: { text: "O grupo de menor prioridade, H, apontando para longe do observador, como a regra exige.", facts: () => [["número atômico", `${M.Z.H}`]] },
  tube: { text: "Um tubo de 1 dm do líquido. A luz entra polarizada em um plano.", facts: () => [['l', `${M.ROT.l} dm`], ["c (puro)", `${M.ROT.d} g/mL`]] },
  mols: { text: "As moléculas da amostra: S (centros cinza) e R (centros azuis) na proporção desta amostra.", facts: s => { const x = M.sampleNow(M.tOf(s, 'polar')); return [['sample', x.name], ['ee', `${Math.abs(100 * x.ee).toFixed(0)}%`]]; } },
  light: { text: "O plano de polarização, girado conforme a luz atravessa a amostra quiral (desenhado 4× maior para ser visível).", facts: s => { const x = M.sampleNow(M.tOf(s, 'polar')), a = M.observed(x.ee); return [["α observado", `${a < -0.01 ? '−' : '+'}${Math.abs(a).toFixed(1)}°`]]; } },
  rrtart: { text: "Ácido (2R,3R)-tartárico: quiral. A forma natural.", facts: () => [['stereocenters', "2 (vermelho)"], ['labels', "R, R"]] },
  sstart: { text: "Ácido (2S,3S)-tartárico: o enantiômero do (R,R).", facts: () => [['labels', "S, S"]] },
  mesotart: { text: "Ácido meso-tartárico, desenhado eclipsado para mostrar seu plano de simetria. Dois estereocentros, mas aquiral.", facts: () => [['labels', "R, S"], ["opticamente ativo", 'no']] },
  mesoplane: { text: "O plano de simetria interno: a metade de cima se reflete sobre a de baixo.", facts: () => [] },
  cisbutene: { text: "cis-But-2-eno, (Z): as duas metilas (vermelho) do mesmo lado da ligação dupla.", facts: () => [['bp', `${M.BUTENE[0].bp} °C`]] },
  transbutene: { text: "trans-But-2-eno, (E): metilas em lados opostos.", facts: () => [['bp', `${M.BUTENE[1].bp} °C`]] },
};
