// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(n - 1)} × 10<sup>${e}</sup>`; };
const pct = x => `${Math.round(x * 100)}%`;
const CG = M.chargaff(30);

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "DNA e sua replicação", sub: "copiando a dupla hélice",
    body: `
      <p class="lede">Um gene é um trecho de DNA, e o DNA carrega informação na ordem de quatro bases. Sua estrutura explica, num relance, como essa informação é copiada.</p>
      <p>Este capítulo começa com os experimentos que mostraram que os genes são feitos de DNA, depois a dupla hélice, o experimento que mostrou como ela é copiada, a maquinaria na forquilha de replicação, a escala do trabalho e o problema especial das extremidades de um cromossomo.</p>`,
    cam: { target: [ST.helix, 0, 0], az: -14, el: 10, dist: 22 }, lit: 'pairs', look: {}, scene: 'helix',
    fig: "A dupla hélice",
  },
  {
    kicker: '3.1', title: "O material genético", sub: "proteína ou DNA?",
    body: `
      <p class="lede">Os cromossomos são feitos de DNA e proteína. Até a década de 1940, a maioria dos biólogos apostava na proteína: vinte aminoácidos pareciam um alfabeto mais rico do que quatro bases.</p>
      <table class="data">
        <tr><th>ano</th><th>quem</th><th>descoberta</th></tr>
        ${M.HISTORY.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}
      </table>
      <p><b>Griffith</b> injetou pneumococos em camundongos. Bactérias lisas (S) vivas os mataram; bactérias rugosas (R) vivas ou S mortas pelo calor não; mas S mortas pelo calor misturadas com R vivas sim, e bactérias S vivas voltaram a aparecer nos camundongos mortos. Algo das células mortas havia <b>transformado</b> a linhagem R, de forma hereditária.</p>
      <p><b>Avery, MacLeod e McCarty</b> purificaram o princípio transformante e destruíram uma classe de molécula de cada vez. As enzimas que destroem proteína ou RNA o deixaram ativo; a DNase o destruiu.</p>
      <p><b>Hershey e Chase</b>, na figura, marcaram o fago T2 de duas maneiras. Fagos cultivados com <sup>35</sup>S têm a proteína marcada (o DNA não tem enxofre); fagos cultivados com <sup>32</sup>P têm o DNA marcado (a maioria das proteínas não tem fósforo). Depois que os fagos infectaram as bactérias, um liquidificador de cozinha arrancou seus capsídeos. O <sup>35</sup>S ficou sobretudo no líquido, com os capsídeos vazios; o <sup>32</sup>P entrou nas células, e novos fagos se seguiram. O que entra na célula e dirige a produção de novos fagos é o DNA.</p>`,
    cam: { target: [ST.phage, -0.2, 0], az: 0, el: 3, dist: 22 }, lit: 'phageDNA', look: {}, scene: 'phage',
    fig: "O DNA entra; os capsídeos ficam de fora",
  },
  {
    kicker: '3.2', title: "A dupla hélice", sub: "Watson, Crick, Franklin e Wilkins",
    body: `
      <p class="lede">Em 1953, James Watson e Francis Crick propuseram a estrutura, construída a partir das imagens de raios X de Rosalind Franklin e Maurice Wilkins e das contagens de bases de Erwin Chargaff.</p>
      <p>Cada fita é uma cadeia de nucleotídeos: um açúcar desoxirribose, um fosfato e uma de quatro bases, as purinas adenina (A) e guanina (G) e as pirimidinas timina (T) e citosina (C). Ligações fosfodiéster unem o carbono 3′ de um açúcar ao carbono 5′ do seguinte, de modo que a fita tem uma direção, de 5′ para 3′.</p>
      <p>Duas fitas se enrolam uma na outra, <b>antiparalelas</b>, com as bases por dentro. A pareia com T por duas ligações de hidrogênio, G com C por três: uma purina sempre fica de frente para uma pirimidina, então a hélice tem uma largura constante de ${M.HELIX.diameter} nm. O B-DNA tem cerca de ${M.HELIX.turn} pares de bases por volta, a ${M.HELIX.rise} nm de distância um do outro, ${f(M.PITCH)} nm por volta.</p>
      <p>O pareamento explica as <b>regras de Chargaff</b>: no DNA de fita dupla, A = T e G = C. Se um genoma tem ${CG.A}% de A, tem ${CG.T}% de T, ${CG.G}% de G e ${CG.C}% de C. (Um vírus de fita simples não precisa obedecê-las.)</p>
      <p>A fita da figura, 5′-${M.HELIX.seq}-3′, tem ${pct(M.gc(M.HELIX.seq))} de G + C e é presa à sua parceira por ${M.hbonds(M.HELIX.seq)} ligações de hidrogênio. Mais G + C, mais ligações e uma temperatura mais alta para separar as fitas.</p>
      <p>Os ${sci(M.HUMAN_BP)} pares de bases por cópia do genoma de uma célula humana, a ${M.HELIX.rise} nm cada um, se estendem por cerca de ${f(M.HUMAN_M, 1)} m. Ela tem duas cópias, cerca de 2 m, empacotadas em um núcleo com poucos micrômetros de largura.</p>
      <p>Watson e Crick terminaram com um famoso eufemismo: o pareamento “sugere imediatamente um possível mecanismo de cópia para o material genético”.</p>`,
    cam: { target: [ST.helix, 0, 0], az: 0, el: 4, dist: 20 }, lit: 'backbone', look: {}, scene: 'helix',
    fig: "Fitas antiparalelas, bases pareadas",
  },
  {
    kicker: '3.3', title: "Replicação semiconservativa", sub: "Meselson e Stahl, 1958",
    body: `
      <p class="lede">Se cada fita é um molde, cada nova dupla hélice deve manter uma fita antiga e ganhar uma nova. Matthew Meselson e Franklin Stahl testaram isso com isótopos de nitrogênio.</p>
      <p>Eles cultivaram <i>E. coli</i> por muitas gerações em <sup>15</sup>N, deixando todo o seu DNA pesado, e depois a passaram para <sup>14</sup>N e coletaram amostras a cada geração. Centrifugado em um gradiente de cloreto de césio, o DNA se assenta onde a densidade coincide com a sua: pesado em ${M.MS.rho.heavy} g/cm³, leve em ${M.MS.rho.light}.</p>
      <table class="data">
        <tr><th>geração</th><th>pesado</th><th>híbrido</th><th>leve</th></tr>
        ${[0, 1, 2, 3, 4].map(n => { const s = M.semi(n); return `<tr><td>${n}</td><td>${pct(s.heavy)}</td><td>${pct(s.hybrid)}</td><td>${pct(s.light)}</td></tr>`; }).join('')}
      </table>
      <p>Após uma geração havia uma única banda no meio, em ${M.MS.rho.hybrid}: toda molécula era metade antiga, metade nova. Após duas, metade híbrida e metade leve. Após <i>n</i> ≥ 1 gerações, a fração híbrida é 2/2<sup><i>n</i></sup>, porque as duas fitas originais nunca se perdem e nunca voltam a se parear entre si.</p>
      <p>Os modelos rivais falham. A replicação <b>conservativa</b> (a hélice antiga mantida inteira) daria bandas pesada e leve, sem híbrida, após uma geração. A replicação <b>dispersiva</b> (antigo e novo misturados ao longo de cada fita) daria uma só banda em cada geração, ficando mais leve a cada vez, sem nunca se dividir em duas. A segunda geração a descarta.</p>`,
    cam: { target: [ST.ms, 0, 0], az: 0, el: 3, dist: 21 }, lit: 'bands', look: {}, scene: 'ms',
    fig: "Pesada, híbrida, leve",
  },
  {
    kicker: '3.4', title: "A forquilha de replicação", sub: "fitas líder e retardada",
    body: `
      <p class="lede">As DNA polimerases só adicionam nucleotídeos a uma extremidade 3′, então a nova fita cresce de 5′ → 3′, e elas não conseguem iniciar uma fita do nada. As duas fitas de uma forquilha são feitas de dois modos diferentes por causa dessas duas regras.</p>
      <p>A <b>helicase</b> abre a hélice parental; as proteínas de ligação à fita simples mantêm as fitas separadas; a <b>topoisomerase</b>, à frente da forquilha, corta e reúne o DNA para aliviar a torção.</p>
      <p>A <b>primase</b> sintetiza um curto <b>primer</b> de RNA, dando à polimerase uma extremidade 3′. A <b>fita líder</b> então cresce continuamente em direção à forquilha, a partir de um único primer.</p>
      <p>O outro molde corre no sentido oposto. Sua nova fita, a <b>fita retardada</b>, é feita em pedaços, cada um iniciado em um novo primer perto da forquilha e estendido para longe dela: os <b>fragmentos de Okazaki</b>, com ${M.OKAZAKI.bacteria[0]}–${big(M.OKAZAKI.bacteria[1])} nucleotídeos em bactérias e ${M.OKAZAKI.eukaryotes[0]}–${M.OKAZAKI.eukaryotes[1]} em eucariotos.</p>
      <p>Em <i>E. coli</i>, a DNA polimerase III faz as duas fitas, a DNA polimerase I substitui cada primer de RNA por DNA, e a <b>DNA ligase</b> sela os cortes entre os fragmentos.</p>
      <table class="data">
        <tr><th>enzima</th><th>função</th></tr>
        <tr><td>helicase</td><td>separa as fitas</td></tr>
        <tr><td>topoisomerase</td><td>alivia o superenrolamento à frente da forquilha</td></tr>
        <tr><td>primase</td><td>produz primers de RNA</td></tr>
        <tr><td>DNA polimerase III</td><td>estende os primers, 5′ → 3′, e revisa</td></tr>
        <tr><td>DNA polimerase I</td><td>remove os primers e preenche as lacunas com DNA</td></tr>
        <tr><td>DNA ligase</td><td>une os fragmentos de Okazaki</td></tr>
      </table>`,
    cam: { target: [ST.fork, -1.4, 0], az: 0, el: 3, dist: 29 }, lit: 'lagging', look: {}, scene: 'fork',
    fig: "Contínua e em fragmentos",
  },
  {
    kicker: '3.5', title: "Origens e velocidade", sub: "uma origem ou dezenas de milhares",
    body: `
      <p class="lede">A replicação começa nas <b>origens</b> e segue nos dois sentidos a partir de cada uma, então cada origem forma duas forquilhas.</p>
      <p>O cromossomo de <i>E. coli</i> é um círculo de ${big(M.ECOLI.bp)} pares de bases com uma origem, <i>oriC</i>. Duas forquilhas, cada uma a cerca de ${big(M.ECOLI.fork)} nucleotídeos por segundo, se encontram do lado oposto:</p>
      <div class="eq">${tex(String.raw`t = \frac{${(M.ECOLI.bp / 1e6).toFixed(2)} \times 10^{6}}{2 \times ${M.ECOLI.fork}\ \text{s}^{-1}} \approx ${Math.round(M.ECOLI_S / 60)}\ \text{min}`)}</div>
      <p>No entanto, em meio rico, <i>E. coli</i> se divide a cada 20 minutos mais ou menos. Ela consegue isso iniciando novas rodadas em <i>oriC</i> antes que a anterior termine.</p>
      <p>Uma célula humana diploide tem cerca de ${sci(M.HUMAN.bp)} pares de bases, e suas forquilhas são mais lentas, até cerca de ${M.HUMAN.fork} nucleotídeos por segundo. A partir de uma única origem, a cópia levaria</p>
      <div class="eq">${tex(String.raw`\frac{${(M.HUMAN.bp / 1e9).toFixed(1)} \times 10^{9}}{2 \times ${M.HUMAN.fork}\ \text{s}^{-1}} = ${(M.HUMAN_ONE / 1e7).toFixed(1)} \times 10^{7}\ \text{s}`)}</div>
      <p>ou cerca de ${f(M.HUMAN_ONE / 3.156e7, 1)} anos.</p>
      <p>A fase S dura cerca de 8 horas. Mesmo com todas as origens disparando ao mesmo tempo, isso exige mais de ${big(Math.ceil(M.HUMAN_MIN_ORIGINS / 50) * 50)} origens; as células humanas têm dezenas de milhares. Suas bolhas crescem e se fundem, como na figura.</p>`,
    cam: { target: [ST.ori, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'linear', look: {}, scene: 'ori',
    fig: "Um círculo com uma origem, uma linha com muitas",
  },
  {
    kicker: '3.6', title: "Telômeros", sub: "o problema da replicação das extremidades",
    body: `
      <p class="lede">Na extremidade de um cromossomo linear, o último primer da fita retardada não tem DNA atrás de si para ser substituído. A cada rodada, a nova fita sai um pouco mais curta que o molde.</p>
      <p>As extremidades dos cromossomos são protegidas por <b>telômeros</b>: milhares de cópias de uma curta repetição, em humanos 5′-${M.TELO.repeat}-3′, com cerca de ${M.TELO.kb[0]}–${M.TELO.kb[1]} kb de comprimento, terminando em uma ponta 3′ saliente. Os telômeros são amortecedores: eles encurtam no lugar dos genes, e as proteínas ligadas a eles impedem que a extremidade seja confundida com um cromossomo quebrado.</p>
      <p>A <b>telomerase</b>, descoberta por Elizabeth Blackburn e Carol Greider em 1984, os restaura. É uma transcriptase reversa que traz seu próprio molde de RNA, em humanos 3′-${M.TELO.template}-5′. Ela pareia o molde com a ponta saliente, adiciona uma repetição à extremidade 3′, desliza e repete. A primase e a polimerase podem então preencher a outra fita.</p>
      <p>As células germinativas e as células-tronco mantêm a telomerase ativa; a maioria das células do corpo não, e seus telômeros encurtam a cada divisão. Células humanas em cultura param de se dividir após cerca de ${M.TELO.hayflick[0]}–${M.TELO.hayflick[1]} divisões (o limite de Hayflick). Cerca de 85–90% dos cânceres reativam a telomerase, uma das formas de um tumor escapar desse limite.</p>`,
    cam: { target: [ST.telo, 0.3, 0], az: 0, el: 3, dist: 22 }, lit: 'telomerase', look: {}, scene: 'telo',
    fig: "A telomerase adiciona TTAGGG",
  },
];

export const PLATES = {
  backbone: { text: "Os dois esqueletos de açúcar–fosfato, em direções opostas: um 5′→3′ da esquerda para a direita, o outro 3′→5′.", facts: () => [["pb por volta", `${M.HELIX.turn}`], ['rise', `${M.HELIX.rise} nm por pb`], ['diameter', `${M.HELIX.diameter} nm`]] },
  pairs: { text: "Os pares de bases: A (vermelho) com T (azul), G (tinta) com C (cinza). Uma purina sempre fica de frente para uma pirimidina.", facts: () => [["G + C", pct(M.gc(M.HELIX.seq))], ["ligações de hidrogênio", `${M.hbonds(M.HELIX.seq)}`], ["A–T, G–C", "2 e 3 ligações"]] },
  bacterium: { text: "Uma célula de E. coli sob ataque do fago T2.", facts: () => [["dentro após a infecção", '³²P'], ["fora após a agitação", "maior parte do ³⁵S"]] },
  coat: { text: "Os capsídeos proteicos dos fagos, marcados com ³⁵S em um experimento. Eles injetam o DNA e ficam do lado de fora; o liquidificador os solta.", facts: () => [["marcado com", "³⁵S (enxofre na metionina, cisteína)"]] },
  phageDNA: { text: "O DNA do fago, marcado com ³²P no outro experimento. Ele entra na célula e dirige a produção de novos fagos.", facts: () => [["marcado com", "³²P (esqueleto de fosfato)"]] },
  tube: { text: "Um tubo de centrífuga com cloreto de césio. Centrifugado em alta rotação, forma um gradiente de densidade, e o DNA se assenta onde a densidade coincide com a sua.", facts: () => Object.entries(M.MS.rho).map(([k, v]) => [k, `${v} g/cm³`]) },
  bands: { text: "As bandas de DNA, cada uma com a dupla que contém: fitas de ¹⁵N em azul, fitas de ¹⁴N em vermelho. A espessura da banda é a proporção de DNA.", facts: s => { const n = M.genAt(s.c), r = M.semi(n); return [['generation', `${n}`], ['heavy', pct(r.heavy)], ['hybrid', pct(r.hybrid)], ['light', pct(r.light)]]; } },
  templates: { text: "As duas fitas parentais, desenroladas na forquilha. Cada uma é copiada; suas extremidades 3′ e 5′ apontam em sentidos opostos.", facts: () => [["a nova fita cresce", "somente 5′ → 3′"]] },
  leading: { text: "A fita líder, feita continuamente em direção à forquilha a partir de um primer.", facts: s => [['made', `${Math.round(100 * (M.leadTip(M.phase(s.c, M.FORK.run)) - M.FORK.left) / (M.FORK.knee - 0.2 - M.FORK.left))}%`]] },
  lagging: { text: "A fita retardada, feita no sentido contrário ao da forquilha em fragmentos de Okazaki, cada um em seu próprio primer, depois unidos pela ligase.", facts: () => [['bacteria', `${M.OKAZAKI.bacteria.join('–')} nt`], ['eukaryotes', `${M.OKAZAKI.eukaryotes.join('–')} nt`]] },
  primers: { text: "Primers de RNA (azul), alguns nucleotídeos de RNA sintetizados pela primase. A DNA polimerase I depois os substitui por DNA.", facts: () => [["produzida por", 'primase'], ["removidos pela", "DNA polimerase I"]] },
  enzymes: { text: "Helicase (o anel na forquilha), topoisomerase (à frente dela) e ligase (pontos escuros selando os fragmentos).", facts: () => [['helicase', 'unwinds'], ['topoisomerase', "alivia a torção"], ['ligase', "sela os cortes"]] },
  circle: { text: "Um cromossomo bacteriano: um círculo, uma origem. As duas forquilhas percorrem o círculo e se encontram no término.", facts: () => [["E. coli", `${big(M.ECOLI.bp)} bp`], ['time', `≈ ${Math.round(M.ECOLI_S / 60)} min`]] },
  linear: { text: "Um trecho de cromossomo eucariótico com quatro origens disparando em momentos diferentes. Suas bolhas crescem e se fundem.", facts: () => [["uma origem, humano", `≈ ${f(M.HUMAN_ONE / 3.156e7, 1)} anos`], ["origens necessárias", `> ${big(Math.ceil(M.HUMAN_MIN_ORIGINS / 50) * 50)}`]] },
  chromEnd: { text: "Uma extremidade de cromossomo: a fita que termina em 3′ fica saliente, e a outra não pode ser concluída depois que seu último primer é removido.", facts: () => [["repetição humana", `5′-${M.TELO.repeat}-3′`], ['length', `${M.TELO.kb.join('–')} kb`]] },
  telomerase: { text: "Telomerase: uma proteína (transcriptase reversa) e um RNA. O RNA pareia com a ponta saliente e é o molde para novas repetições.", facts: () => [["molde de RNA", `3′-${M.TELO.template}-5′`]] },
  newRepeats: { text: "As repetições que a telomerase adicionou, um nucleotídeo por vez, TTAGGG repetidamente.", facts: s => [["repetições adicionadas", `${Math.floor(M.teloAdded(M.phase(s.c, M.TELO.run)))}`]] },
};
