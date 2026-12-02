// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const B = M.BUTANE, me = M.share(M.AVAL.Me), tb = M.share(M.AVAL.tBu);
const kj = kcal => (kcal * M.KCAL).toFixed(1);

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Alcanos e cicloalcanos", sub: "cadeias, anéis e cadeiras",
    body: `
      <p class="lede">Alcanos são carbono e hidrogênio unidos apenas por ligações simples. Eles não reagem com quase nada, o que os torna a estrutura em que todo grupo funcional se pendura. Mas suas formas decidem muita coisa.</p>
      <p>As ligações simples giram, então uma cadeia nunca fica parada; um anel de seis carbonos se dobra em uma <b>cadeira</b> e alterna entre duas cadeiras cerca de cem mil vezes por segundo à temperatura ambiente. A figura inverte uma delas: toda ligação vermelha (axial) vira equatorial, e toda azul vira axial.</p>
      <p>Este capítulo trata da nomenclatura dos alcanos, das conformações de uma cadeia vista ao longo de uma ligação (projeções de Newman), da tensão dos anéis pequenos, da cadeira do ciclo-hexano e de por que os grupos grandes ficam na posição equatorial.</p>`,
    cam: { target: [ST.chair, 0, 0], az: 20, el: 22, dist: 30 }, lit: 'axial', look: {}, scene: 'chair',
    fig: "Ciclo-hexano alternando entre cadeiras",
  },
  {
    kicker: '3.1', title: "Nomenclatura dos alcanos", sub: "as regras da IUPAC, em quatro etapas",
    body: `
      <p class="lede">Um nome sistemático permite que qualquer químico desenhe a molécula. Para um alcano, são quatro etapas.</p>
      <ol>
        <li><b>Encontre a cadeia principal</b>: a cadeia contínua mais longa de carbonos. Seu comprimento dá o radical: ${M.PREFIX.map((p, k) => `${p}- (${k + 1})`).join(', ')}, depois -ano. Se duas cadeias empatam, fique com a que tem mais ramificações.</li>
        <li><b>Numere-a</b> a partir da extremidade que dá à primeira ramificação o menor número.</li>
        <li><b>Nomeie as ramificações</b> (grupos alquila: metila, etila, propila …), cada uma com o número de seu carbono. Duas iguais: di-, três: tri-.</li>
        <li><b>Monte o nome</b>: ramificações em ordem alfabética (ignorando di- e tri-), números separados das letras por hífens e números entre si por vírgulas.</li>
      </ol>
      <p>A molécula da figura, ${M.NAMED.formula}: a cadeia mais longa tem seis carbonos (hexano). Da extremidade esquerda, as ramificações estão em 2 e 4; da direita, em 3 e 5. Vence o conjunto menor: <b>${M.NAMED.name}</b>. Etil antes de metil, em ordem alfabética.</p>
      <p>Grupos ramificados comuns têm nomes próprios: isopropila, (CH<sub>3</sub>)<sub>2</sub>CH–; <i>terc</i>-butila, (CH<sub>3</sub>)<sub>3</sub>C–. Um anel é nomeado com ciclo-: ciclo-hexano, metilciclo-hexano.</p>`,
    cam: { target: [ST.name, 0.3, 0], az: 0, el: 10, dist: 34 }, lit: 'chain', look: {}, scene: 'name',
    fig: "4-Etil-2-metil-hexano",
  },
  {
    kicker: '3.2', title: "Conformações", sub: "butano, visto ao longo de uma ligação",
    body: `
      <p class="lede">Girar em torno de uma ligação simples não gera um composto novo, mas muda a energia. As diferentes formas são as <b>conformações</b>.</p>
      <p>Uma <b>projeção de Newman</b> olha diretamente ao longo de uma ligação C–C. As três ligações do carbono da frente se encontram no centro; o carbono de trás é o círculo, com suas ligações saindo de trás dele.</p>
      <p>No etano, a conformação <b>alternada</b> (ligações de trás entre as da frente) tem ${M.ETHANE} kJ/mol a menos que a <b>eclipsada</b> (ligações de trás atrás das da frente): o preço de eclipsar três pares de ligações, a tensão torsional.</p>
      <p>O butano, girado em torno de C2–C3, tem mais a dizer. φ é o ângulo entre os dois grupos metila:</p>
      <table class="data">
        <tr><th>φ</th><th>conformação</th><th>energia (kJ/mol)</th></tr>
        <tr><td>180°</td><td>anti</td><td>${B.anti}</td></tr>
        <tr><td>60°, 300°</td><td>gauche: metilas a 60° uma da outra</td><td>${B.gauche}</td></tr>
        <tr><td>120°, 240°</td><td>eclipsada, CH<sub>3</sub> atrás de H</td><td>${B.eclH}</td></tr>
        <tr><td>0°</td><td>eclipsada, CH<sub>3</sub> atrás de CH<sub>3</sub></td><td>${B.eclMe}</td></tr>
      </table>
      <p>A penalidade da forma gauche é a <b>tensão estérica</b>: duas metilas perto demais. A 25 °C o butano está cerca de ${(100 * M.antiShare()).toFixed(0)}% anti e ${(100 * (1 - M.antiShare())).toFixed(0)}% gauche, de ${tex.inline(String.raw`e^{-\Delta E/RT}`)} com duas formas gauche. As barreiras são baixas o bastante para que a rotação nunca pare.</p>`,
    cam: { target: [ST.newman, 0, 0], az: 8, el: 8, dist: 30 }, lit: 'now', look: {}, scene: 'newman',
    fig: "Butano ao longo de C2–C3 e sua energia",
  },
  {
    kicker: '3.3', title: "Tensão de anel", sub: "por que os anéis de três e quatro membros são tensos",
    body: `
      <p class="lede">Um carbono sp³ quer 109.5° entre suas ligações. Um anel plano de três membros força 60°, e um de quatro membros, 90°.</p>
      <table class="data">
        <tr><th>anel</th><th>ângulo do anel plano</th><th>tensão (kJ/mol)</th></tr>
        ${M.RINGS.map(r => `<tr><td>${r.name}</td><td>${M.planarAngle(r.n)}°</td><td>${kj(r.kcal)}</td></tr>`).join('')}
      </table>
      <p>A tensão é medida pela combustão: cada CH<sub>2</sub> de um anel tensionado libera mais calor que um CH<sub>2</sub> de uma cadeia longa, e o excesso, somado ao longo do anel, é sua energia de tensão.</p>
      <p>Três fontes se somam:</p>
      <ul>
        <li><b>Tensão angular</b>, ângulos de ligação comprimidos em relação a 109.5°. As ligações do ciclopropano são ligações curvas, “em banana”.</li>
        <li><b>Tensão torsional</b>, ligações C–H eclipsadas em carbonos vizinhos. O ciclopropano precisa ser plano, então todas estão eclipsadas; o ciclobutano e o ciclopentano se enrugam para aliviar parte disso.</li>
        <li><b>Tensão estérica</b>, átomos forçados a ficar muito próximos através do anel.</li>
      </ul>
      <p>O ciclo-hexano escapa das três ao se dobrar em uma cadeira (3.4). Anéis de seis membros estão por toda parte na natureza, da glicose aos esteroides, por esse motivo.</p>`,
    cam: { target: [ST.rings, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'strain', look: {}, scene: 'rings',
    fig: "Tensão em anéis de três a seis carbonos",
  },
  {
    kicker: '3.4', title: "A cadeira", sub: "axial e equatorial",
    body: `
      <p class="lede">O ciclo-hexano não é plano. Seus carbonos se alternam para cima e para baixo em uma <b>cadeira</b>, o que mantém todo ângulo perto de 109.5° e toda ligação C–H alternada: essencialmente sem tensão.</p>
      <p>Cada carbono tem dois hidrogênios de dois tipos:</p>
      <ul>
        <li><b>Axial</b> (vermelho): direto para cima ou para baixo, paralelo ao eixo do anel, alternando para cima e para baixo ao redor do anel;</li>
        <li><b>Equatorial</b> (azul): apontando para fora, ao redor da borda do anel, inclinado levemente para cima ou para baixo.</li>
      </ul>
      <p>O anel <b>inverte</b>: os carbonos de cima descem e os de baixo sobem, passando por formas de maior energia (a meia-cadeira e o barco torcido), sobre uma barreira de cerca de ${M.FLIP.barrier} kJ/mol. À temperatura ambiente isso acontece o tempo todo. Toda posição axial vira equatorial e toda equatorial vira axial, mas o que estava para cima continua para cima: um hidrogênio apontando para cima, axial, vira um hidrogênio apontando levemente para cima, equatorial.</p>
      <p><b>Desenhando uma cadeira.</b> Duas linhas paralelas deslocadas como uma espreguiçadeira, depois a cabeça e o pé. As ligações axiais são verticais, alternadas; cada ligação equatorial é paralela às ligações do anel que estão a uma de distância dela.</p>`,
    cam: { target: [ST.chair, 0, 0], az: 12, el: 18, dist: 28 }, lit: 'axial', look: {}, scene: 'chair',
    fig: "Axial e equatorial, trocados por uma inversão",
  },
  {
    kicker: '3.5', title: "Ciclo-hexanos substituídos", sub: "grupos grandes ficam na posição equatorial",
    body: `
      <p class="lede">Coloque uma metila no ciclo-hexano e as duas cadeiras deixam de ser iguais. Na posição axial, a metila fica sobre os hidrogênios axiais dos carbonos 3 e 5, do mesmo lado: duas <b>interações 1,3-diaxiais</b>.</p>
      <p>Cada uma é o mesmo aperto de um butano gauche, cerca de ${B.gauche} kJ/mol, então a cadeira axial tem cerca de ${M.DIAXIAL} × ${B.gauche} = ${(M.DIAXIAL * B.gauche).toFixed(1)} kJ/mol a mais. Medido: ${kj(M.AVAL.Me)} kJ/mol (${M.AVAL.Me} kcal/mol), o <b>valor A</b> do grupo metila.</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{equatorial}]}{[\text{axial}]} = e^{\Delta G/RT} = e^{${kj(M.AVAL.Me)}/(0.008314 \times 298)} = ${me.K.toFixed(0)}`)}</div>
      <p>Assim, ${(100 * me.eq).toFixed(0)}% do metilciclo-hexano tem a metila equatorial a 25 °C. Um grupo <i>terc</i>-butila (valor A de cerca de ${M.AVAL.tBu} kcal/mol) fica equatorial ${(100 * tb.eq).toFixed(2)}% do tempo: ele trava o anel.</p>
      <p><b>Dois substituintes.</b> <i>Cis</i> significa do mesmo lado do anel (ambos para cima), <i>trans</i>, de lados opostos. Para cada isômero, desenhe as duas cadeiras e escolha a que tem o grupo maior, ou mais grupos, na posição equatorial. O <i>trans</i>-1,4-dimetilciclo-hexano pode ter ambos equatoriais; o isômero <i>cis</i> sempre tem um axial.</p>`,
    cam: { target: [ST.methyl, 0, 0], az: 16, el: 18, dist: 30 }, lit: 'diaxial', look: {}, scene: 'methyl',
    fig: "Metilciclo-hexano, equatorial e axial",
  },
];

export const PLATES = {
  alkane: { text: "Um alcano ramificado, C₉H₂₀. Todos os carbonos sp³; apenas ligações C–C e C–H.", facts: () => [['name', M.NAMED.name], ['formula', M.NAMED.formula]] },
  chain: { text: "A cadeia contínua mais longa: seis carbonos, então a cadeia principal é o hexano. Numerada a partir da extremidade mais próxima da primeira ramificação.", facts: () => [['parent', 'hexane'], ['locants', "2 (metila), 4 (etila)"], ["no outro sentido", "3, 5: maiores, então errado"]] },
  subs: { text: "As ramificações: uma metila em C2 e uma etila em C4, listadas em ordem alfabética no nome.", facts: () => [['methyl', 'C2'], ['ethyl', 'C4']] },
  front: { text: "O carbono da frente (C2) do butano: suas três ligações se encontram no centro da projeção. Sua metila está em azul.", facts: () => [['substituents', "CH₃, H, H"]] },
  back: { text: "O carbono de trás (C3), escondido atrás do círculo; suas ligações saem da borda do círculo. Ele gira, levando a metila vermelha junto.", facts: s => { const p = M.phiAt(M.tOf(s, 'newman')); return [['φ', `${p.toFixed(0)}°`], ['conformation', M.confName(p)]]; } },
  curve: { text: "Energia em função de φ: mínimos em anti (180°) e gauche (60°, 300°), máximos onde as ligações se eclipsam.", facts: () => [['anti', `${B.anti}`], ['gauche', `${B.gauche} kJ/mol`], ["CH₃/H eclipsados", `${B.eclH} kJ/mol`], ["CH₃/CH₃ eclipsados", `${B.eclMe} kJ/mol`]] },
  now: { text: "A conformação atual na curva.", facts: s => { const p = M.phiAt(M.tOf(s, 'newman')); return [['φ', `${p.toFixed(0)}°`], ['E', `${M.butaneE(p).toFixed(1)} kJ/mol`]]; } },
  strain: { text: "Energia de tensão de cada anel: o calor de combustão extra em relação a uma cadeia sem tensão com o mesmo número de grupos CH₂.", facts: () => M.RINGS.map(r => [r.name, `${kj(r.kcal)} kJ/mol`]) },
  ...Object.fromEntries(M.RINGS.map(r => [r.key, { text: `${r.name[0].toUpperCase() + r.name.slice(1)}, (CH₂)${String.fromCharCode(0x2080 + r.n)}.`, facts: () => [["ângulo do anel plano", `${M.planarAngle(r.n)}°`], ['strain', `${kj(r.kcal)} kJ/mol`]] }])),
  ring: { text: "Ciclo-hexano em cadeira: três carbonos para cima, três para baixo, alternados. Todas as ligações C–C alternadas.", facts: s => [['now', M.flipU(M.tOf(s, 'chair')) < 0.5 ? "primeira cadeira" : "cadeira invertida"]] },
  axial: { text: "Os seis hidrogênios que começam axiais: três para cima, três para baixo, alternados. Depois da inversão, eles são equatoriais, ainda na mesma face.", facts: () => [['count', '6'], ['direction', "paralelo ao eixo do anel"]] },
  equatorial: { text: "Os seis que começam equatoriais, para fora, ao redor da borda. Depois da inversão, eles são axiais.", facts: () => [['count', '6']] },
  mecy: { text: "Metilciclo-hexano alternando entre suas duas cadeiras: metila equatorial, depois metila axial.", facts: () => [["ΔG (valor A)", `${kj(M.AVAL.Me)} kJ/mol`], ["K a 25 °C", `${me.K.toFixed(0)}`], ['equatorial', `${(100 * me.eq).toFixed(0)}%`]] },
  diaxial: { text: "Com a metila axial, os hidrogênios axiais em C3 e C5, na mesma face, ficam apertados por ela: duas interações como as do butano gauche.", facts: () => [['interactions', `${M.DIAXIAL}`], ["cada uma cerca de", `${B.gauche} kJ/mol`]] },
};
