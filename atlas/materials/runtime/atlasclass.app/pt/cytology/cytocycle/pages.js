// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Ciclo celular, morte e câncer", sub: "ciclinas, pontos de checagem, mitose e apoptose",
    body: `
      <p class="lede">Um ser humano adulto produz milhões de células novas por segundo e perde outras tantas. Os dois processos são rigidamente controlados, e o câncer é o que acontece quando os controles da produção de células falham.</p>
      <p>Este capítulo acompanha um ciclo de divisão: suas fases, o motor de ciclina–CDK que o move, os pontos de checagem que podem pará-lo e a própria mitose. Depois trata de como as células se matam de propósito e de como mutações que liberam o ciclo se somam em câncer.</p>`,
    cam: { target: [ST.clock, 0, 0], az: -8, el: 6, dist: 30 }, lit: 'cycle', look: {}, scene: 'clock',
    fig: "O ciclo celular como um relógio",
  },
  {
    kicker: '6.1', title: "As fases do ciclo", sub: "G1, S, G2, M",
    body: `
      <p class="lede">Uma célula que se divide tem duas tarefas: copiar o DNA exatamente uma vez e depois repartir as cópias por igual. Isso acontece em fases separadas, com intervalos entre elas.</p>
      <table class="data">
        <tr><th>fase</th><th>horas (típicas, célula humana em cultura)</th><th>o que acontece</th></tr>
        <tr><td>G1</td><td>${M.PHASES[0][1]}</td><td>crescimento; a decisão de se dividir</td></tr>
        <tr><td>S</td><td>${M.PHASES[1][1]}</td><td>replicação do DNA</td></tr>
        <tr><td>G2</td><td>${M.PHASES[2][1]}</td><td>crescimento; conferência da cópia</td></tr>
        <tr><td>M</td><td>${M.PHASES[3][1]}</td><td>mitose e citocinese</td></tr>
      </table>
      <p>G1, S e G2 juntas formam a <b>interfase</b>: ${M.HOURS - M.PHASES[3][1]} das ${M.HOURS} horas. A figura mostra o DNA por célula, na unidade da quantidade haploide C: 2C em G1, aumentando durante S, 4C em G2 e M, e de volta a 2C em cada célula-filha. A citometria de fluxo mede exatamente isso, célula por célula, com um corante que se liga ao DNA.</p>
      <p>Em uma população em crescimento, a fração de células em uma fase é aproximadamente a parcela do ciclo ocupada por essa fase. O <b>índice mitótico</b>, a fração em M, é cerca de</p>
      <div class="eq">${tex(String.raw`\frac{${M.PHASES[3][1]}\ \text{h}}{${M.HOURS}\ \text{h}} \approx ${f(M.MITOTIC_INDEX * 100)}\%`)}</div>
      <p>As células que param de se dividir saem de G1 para um estado de repouso, <b>G0</b>: os neurônios e as células do músculo cardíaco para sempre, as células do fígado até que o fígado seja lesado. Os embriões jovens pulam os intervalos e fazem o ciclo em menos de uma hora.</p>`,
    cam: { target: [ST.clock, 0, 0], az: 0, el: 3, dist: 30 }, lit: 'dna', look: {}, scene: 'clock',
    fig: "Fases e DNA por célula",
  },
  {
    kicker: '6.2', title: "Ciclinas e CDKs", sub: "o motor do ciclo",
    body: `
      <p class="lede">O ciclo é movido pelas <b>quinases dependentes de ciclina</b> (CDKs), enzimas que fosforilam proteínas-alvo. Uma CDK está sempre presente, mas inativa sozinha; só funciona quando ligada a uma <b>ciclina</b>, e as ciclinas sobem e descem.</p>
      <table class="data">
        <tr><th>ciclina</th><th>parceira</th><th>desencadeia</th></tr>
        <tr><td>ciclina G1/S (ciclina E)</td><td>CDK2</td><td>o compromisso de se dividir; o início de S</td></tr>
        <tr><td>ciclina S (ciclina A)</td><td>CDK2, CDK1</td><td>a replicação do DNA, uma só vez</td></tr>
        <tr><td>ciclina M (ciclina B)</td><td>CDK1</td><td>a mitose: condensação, quebra do envelope, fuso</td></tr>
      </table>
      <p>Cada ciclina é produzida, se acumula e depois é destruída de repente pela ubiquitinação e pelo proteassomo. A destruição da ciclina M é a mais abrupta: o <b>complexo promotor da anáfase</b> (APC/C) a marca no fim da metáfase, a atividade de CDK1 despenca e a célula sai da mitose. O processo não pode andar para trás, porque a ciclina desapareceu.</p>
      <p>A atividade das CDKs também é ajustada por fosfatos. Uma quinase ativadora (CAK) adiciona um fosfato; a Wee1 adiciona um fosfato inibidor que a Cdc25 remove. Como a CDK1 em atividade ativa a Cdc25 e inibe a Wee1, a CDK-M liga toda de uma vez, como um interruptor. Proteínas inibidoras como p21 e p27 se ligam às ciclinas–CDKs e as bloqueiam.</p>
      <p>Leland Hartwell (genes <i>cdc</i> de levedura), Paul Nurse (CDK1, cdc2 na levedura de fissão) e Tim Hunt (ciclinas, vistas subindo e desaparecendo em ovos de ouriço-do-mar) dividiram o Prêmio Nobel de Fisiologia ou Medicina de 2001.</p>`,
    cam: { target: [ST.cyclin, 0, 0], az: 0, el: 3, dist: 30 }, lit: 'cycB', look: {}, scene: 'cyclin',
    fig: "Níveis de ciclina ao longo de um ciclo",
  },
  {
    kicker: '6.3', title: "Mitose e pontos de checagem", sub: "dividir com exatidão",
    body: `
      <p class="lede">A mitose separa as duas cópias de cada cromossomo. A célula confere antes de cada passo irreversível e espera se algo estiver errado.</p>
      <table class="data">
        <tr><th>etapa</th><th>o que acontece</th></tr>
        <tr><td>prófase</td><td>os cromossomos se condensam; os dois centrossomos se afastam e formam um fuso</td></tr>
        <tr><td>prometáfase</td><td>o envelope nuclear se rompe; os microtúbulos capturam os cinetócoros</td></tr>
        <tr><td>metáfase</td><td>cada par de irmãs é puxado dos dois polos e se alinha no meio</td></tr>
        <tr><td>anáfase</td><td>a coesina é cortada; as irmãs vão para polos opostos</td></tr>
        <tr><td>telófase, citocinese</td><td>os núcleos se refazem; um anel de actina e miosina estrangula a célula em duas</td></tr>
      </table>
      <p>Três <b>pontos de checagem</b> são os mais importantes:</p>
      <table class="data">
        <tr><th>ponto de checagem</th><th>pergunta</th><th>como para o ciclo</th></tr>
        <tr><td>G1 (Start, ponto de restrição)</td><td>há sinais de crescimento? o DNA está intacto?</td><td>a Rb mantém a E2F longe dos genes da fase S até que as CDKs de G1 a fosforilem</td></tr>
        <tr><td>G2/M e em G1</td><td>o DNA está danificado?</td><td>a p53 é estabilizada e produz p21, que bloqueia as ciclinas–CDKs</td></tr>
        <tr><td>montagem do fuso</td><td>todo cinetócoro está preso?</td><td>a Mad2, em qualquer cinetócoro solto, inibe o APC/C</td></tr>
      </table>
      <p>Na figura, um par é capturado tarde. Enquanto o segundo cinetócoro não está preso, o ponto de checagem do fuso mantém o APC/C desligado, de modo que a coesina continua intacta e nenhuma irmã se separa. Um único cinetócoro solto basta. Quando todos estão presos, o APC/C destrói a securina, liberando a <b>separase</b> para cortar a coesina, e a anáfase começa em todos os pares ao mesmo tempo.</p>
      <p>Quando o ponto de checagem falha, as células-filhas recebem o número errado de cromossomos (aneuploidia), algo comum em células cancerosas.</p>`,
    cam: { target: [ST.spindle, 0, 0], az: -8, el: 6, dist: 30 }, lit: 'chromosomes', look: {}, scene: 'spindle',
    fig: "A mitose espera pelo último cromossomo",
  },
  {
    kicker: '6.4', title: "Apoptose", sub: "morte celular programada",
    body: `
      <p class="lede">As células também morrem de propósito, com capricho. Na <b>apoptose</b>, a célula encolhe, sua cromatina se condensa e seu DNA é cortado em pedaços, ela se parte em fragmentos envoltos por membrana, e estes são comidos antes que algo vaze. Não há inflamação, ao contrário da <b>necrose</b>, em que células lesadas incham e estouram.</p>
      <p>Estima-se que um adulto perca ${M.APO.perDay} células por dia dessa maneira. No desenvolvimento, a apoptose esculpe os dedos a partir de mãos em forma de pá e remove a maioria dos neurônios formados no início. No verme <i>C. elegans</i>, exatamente ${M.APO.worm.die} das ${big(M.APO.worm.made)} células somáticas produzidas no hermafrodita morrem, deixando ${M.WORM_LEFT}; Sydney Brenner, Robert Horvitz e John Sulston dividiram o Prêmio Nobel de 2002 por rastreá-las e encontrar os genes envolvidos.</p>
      <p>Os executores são as <b>caspases</b>, proteases produzidas como procaspases inativas. As caspases iniciadoras ativam as caspases executoras (caspase-3, -7), que cortam centenas de proteínas: as laminas, de modo que o núcleo se desfaz, e um inibidor que libera uma DNase. Cada caspase em atividade ativa muitas outras, e por isso a decisão, uma vez tomada, é rápida e completa.</p>
      <table class="data">
        <tr><th>via</th><th>gatilho</th><th>iniciadora</th></tr>
        <tr><td>intrínseca</td><td>dano ao DNA, estresse: Bax e Bak abrem a membrana externa da mitocôndria; o citocromo c forma o apoptossomo com a Apaf1</td><td>caspase-9</td></tr>
        <tr><td>extrínseca</td><td>um sinal de morte, como o ligante de Fas, se liga a um receptor de morte na superfície</td><td>caspase-8</td></tr>
      </table>
      <p>A Bcl-2, o primeiro gene desse tipo encontrado em um linfoma, bloqueia Bax e Bak e assim mantém vivas as células danificadas. A célula que morre vira a <b>fosfatidilserina</b> para o folheto externo, um sinal de “coma-me” para os macrófagos.</p>`,
    cam: { target: [ST.apop, 0, 0], az: -8, el: 6, dist: 30 }, lit: 'dyingCell', look: {}, scene: 'apop',
    fig: "Uma célula morrendo de forma limpa",
  },
  {
    kicker: '6.5', title: "Câncer", sub: "muitos eventos em uma linhagem celular",
    body: `
      <p class="lede">Um câncer é um clone de células que escapou dos controles da divisão e da morte. Nenhuma mutação sozinha faz isso: são necessárias várias, acumuladas uma após a outra na mesma linhagem celular.</p>
      <p>Os genes mutados são de dois tipos. Os <b>proto-oncogenes</b> empurram o ciclo para a frente (Ras, Myc, ciclina D, receptores de fatores de crescimento); uma mutação que torna um deles hiperativo, um <b>oncogene</b>, age como ganho de função dominante. Os <b>genes supressores de tumor</b> o seguram ou reparam danos (Rb, p53, BRCA1); as duas cópias precisam ser perdidas.</p>
      <p>O número de etapas aparece nas estatísticas. Se são necessários <i>k</i> eventos independentes, cada um ocorrendo a uma taxa pequena e constante, a chance de uma célula ter todos os <i>k</i> até a idade <i>t</i> cresce como <i>t</i><sup><i>k</i></sup>, de modo que a taxa de novos casos cresce como <i>t</i><sup><i>k</i>−1</sup> (Armitage e Doll, 1954). Em eixos log–log, isso é uma reta de inclinação <i>k</i> − 1. Muitos cânceres comuns sobem com cerca da quinta ou sexta potência da idade, como se fossem necessários de cinco a sete eventos. Com <i>k</i> = ${M.HITS.k}, indo da idade de 30 para 60 anos:</p>
      <div class="eq">${tex(String.raw`\left(\frac{60}{30}\right)^{${M.HITS.k} - 1} = 2^{${M.HITS.k - 1}} = ${M.RISE_30_60}\ \text{times the rate}`)}</div>
      <p>Alfred Knudson usou o mesmo raciocínio no <b>retinoblastoma</b> em 1971. As crianças que herdam uma cópia defeituosa do gene <i>RB</i> (cerca de ${f(M.RB.heritable * 100, 0)}% dos casos) precisam de apenas mais um evento em uma célula da retina, e por isso têm tumores cedo, muitas vezes nos dois olhos; nos outros casos os dois eventos precisam ocorrer na mesma célula, e os tumores são únicos e mais tardios. Essa é a <b>hipótese dos dois eventos</b>, e é por isso que os genes supressores de tumor agem de forma recessiva nas células, mas correm nas famílias como riscos dominantes.</p>
      <p>Cada mutação condutora permite que sua célula supere suas vizinhas, de modo que um tumor evolui por seleção natural dentro do corpo: é a razão de os cânceres se tornarem mais variados, e mais resistentes ao tratamento, com o tempo.</p>`,
    cam: { target: [ST.hits, 0, 0], az: 0, el: 3, dist: 30 }, lit: 'sixHits', look: {}, scene: 'hits',
    fig: "Incidência em função da idade",
  },
];

export const PLATES = {
  cycle: { text: "Um ciclo de uma célula humana em cultura, desenhado como um relógio de 24 horas, com o ponteiro avançando uma hora por segundo.", facts: s => { const h = M.hourAt(s.c); return [['hour', f(h)], ['phase', M.phaseAtHour(h)]]; } },
  dna: { text: "DNA por célula: 2C em G1, dobrando durante S, 4C até a divisão.", facts: s => [["DNA agora", `${f(M.dnaAt(M.hourAt(s.c)), 2)} C`], ["índice mitótico", `${f(M.MITOTIC_INDEX * 100)}%`]] },
  cycE: { text: "A ciclina G1/S sobe no fim de G1 e compromete a célula com a divisão; ela desaparece no início de S.", facts: s => [["nível atual", f(M.CYCLINS[0].at(M.hourAt(s.c)), 2)]] },
  cycA: { text: "A ciclina S sobe no início de S e permanece durante G2; ela inicia a replicação e impede que seja repetida.", facts: s => [["nível atual", f(M.CYCLINS[1].at(M.hourAt(s.c)), 2)]] },
  cycB: { text: "A ciclina M se acumula durante S e G2, desencadeia a mitose e é destruída pelo APC/C na anáfase.", facts: s => [["nível atual", f(M.CYCLINS[2].at(M.hourAt(s.c)), 2)]] },
  nowLine: { text: "A hora do ciclo, varrendo o gráfico.", facts: s => [['hour', f(M.hourAt(s.c))], ['phase', M.phaseAtHour(M.hourAt(s.c))]] },
  mcell: { text: "A célula se alonga na anáfase e é estrangulada em duas por um anel contrátil de actina e miosina II.", facts: s => [['stage', M.mitStep(s.c)]] },
  poles: { text: "Os dois polos do fuso, cada um organizado por um centrossomo.", facts: () => [['centrosomes', "2, duplicados em S"]] },
  chromosomes: { text: "Pares de cromátides-irmãs (vermelha e azul) unidas pela coesina, alinhadas e depois separadas.", facts: s => [['stage', M.mitStep(s.c)], ["pares mostrados", `${M.MIT.pairs}`]] },
  fibers: { text: "Microtúbulos de polos opostos se prendem aos cinetócoros das duas irmãs: a tensão mostra que a ligação está correta.", facts: () => [["prende-se em", 'kinetochores']] },
  checkpoint: { text: "O ponto preto marca um cinetócoro solto: ele produz o sinal Mad2 que segura o APC/C.", facts: s => [['anaphase', M.mitStage(s.c) >= 4 ? 'started' : 'held']] },
  dyingCell: { text: "A célula encolhe, forma bolhas e se parte em corpos apoptóticos, com a membrana intacta o tempo todo.", facts: s => [['step', M.apoStep(s.c)]] },
  mitoApo: { text: "Mitocôndrias: na via intrínseca, Bax e Bak abrem poros na membrana externa.", facts: () => [["bloqueada por", 'Bcl-2']] },
  cytc: { text: "O citocromo c (azul) normalmente transporta elétrons entre os complexos III e IV; no citosol, ele desencadeia a morte.", facts: () => [['builds', "o apoptossomo com a Apaf1"], ['activates', 'caspase-9']] },
  macrophage: { text: "Um macrófago reconhece a fosfatidilserina nos fragmentos e os engloba.", facts: () => [['signal', "fosfatidilserina para fora"]] },
  sixHits: { text: "Se seis eventos são necessários, a taxa sobe como a idade elevada à quinta potência: inclinação 5 em eixos log–log.", facts: s => { const a = M.ageAt(s.c); return [['age', `${Math.round(a)}`], ["taxa em função da idade 50", `${f(M.incidence(a), 2)} ×`]]; } },
  twoHits: { text: "Se falta apenas um evento (um herdado), a taxa sobe de forma bem mais suave: inclinação 1 para dois eventos.", facts: () => [['example', "retinoblastoma hereditário"]] },
  hitCell: { text: "Uma linhagem celular acumulando mutações condutoras com o passar dos anos.", facts: s => [["eventos até agora", `${Math.min(M.HITS.k, Math.floor(M.HITS.k * M.phase(s.c, M.HITS.run) * 1.05))} of ${M.HITS.k}`]] },
};
