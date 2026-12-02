// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Tráfego de vesículas", sub: "revestimentos, SNAREs, o Golgi e a endocitose",
    body: `
      <p class="lede">As proteínas que entram no RE nunca mais precisam atravessar uma membrana. Elas viajam em pequenas bolhas de membrana, as vesículas, que brotam de um compartimento e se fundem com o seguinte, levando tanto o seu conteúdo quanto a sua membrana.</p>
      <p>Duas rotas atravessam a célula. A rota <b>secretora</b> (biossintética) vai para fora: RE, Golgi e depois lisossomos, grânulos secretores ou a superfície da célula. A rota <b>endocítica</b> vem para dentro: da superfície para os endossomos e os lisossomos. As duas dependem dos mesmos passos: brotamento, ancoragem, fusão.</p>
      <p>James Rothman, Randy Schekman e Thomas Südhof dividiram o Prêmio Nobel de Fisiologia ou Medicina de 2013 por desvendar essa maquinaria.</p>`,
    cam: { target: [ST.bud, 0, 0], az: -12, el: 8, dist: 25 }, lit: 'clathrin', look: {}, scene: 'bud',
    fig: "Uma vesícula revestida brotando",
  },
  {
    kicker: '4.1', title: "Vesículas revestidas", sub: "brotando de uma membrana",
    body: `
      <p class="lede">Uma membrana plana não brota sozinha. Um <b>revestimento</b> de proteínas se monta em sua face citosólica, reúne a carga certa e curva a membrana até formar um broto.</p>
      <table class="data">
        <tr><th>revestimento</th><th>rota</th><th>recrutado por</th></tr>
        ${M.COATS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>A <b>clatrina</b> é um tríscele de três pernas, com três cadeias pesadas e três leves; os trísceles se encaixam formando uma cesta de hexágonos e pentágonos. Ela não toca na carga: as <b>proteínas adaptadoras</b> se ligam tanto à clatrina quanto às caudas dos receptores de carga, e assim o revestimento escolhe o que entra. À medida que o broto se aprofunda, a <b>dinamina</b>, uma GTPase, envolve o seu colo e o estrangula. Logo depois, o revestimento se solta para que a vesícula possa se fundir.</p>
      <p>As vesículas são pequenas. Uma de ${M.BUD.d} nm de diâmetro tem uma área de membrana de</p>
      <div class="eq">${tex(String.raw`4\pi r^2 = 4\pi \times ${M.BUD.d / 2}^2 \approx ${big(M.AREA80)}\ \text{nm}^2`)}</div>
      <p>e, com cerca de ${M.BUD.lipidArea} nm² por lipídeo em cada um dos dois folhetos, carrega aproximadamente ${big(M.LIPIDS80 / 1000)}.000 lipídeos.</p>
      <p>Os revestimentos são cronometrados por pequenas GTPases. A Sar1 (para o COPII) e a Arf1 (para o COPI e para a clatrina no Golgi) só se ligam à membrana na forma com GTP; quando hidrolisam o GTP, elas se soltam e o revestimento se desfaz.</p>`,
    cam: { target: [ST.bud, 0, 0], az: 0, el: 6, dist: 23 }, lit: 'clathrin', look: {}, scene: 'bud',
    fig: "Uma depressão revestida de clatrina sendo estrangulada",
  },
  {
    kicker: '4.2', title: "Ancoragem e fusão", sub: "Rabs, proteínas de ancoragem e SNAREs",
    body: `
      <p class="lede">Uma vesícula precisa se fundir com a membrana certa e com nenhuma outra. Duas famílias de proteínas fazem essa combinação.</p>
      <p>As <b>proteínas Rab</b>, mais de 60 tipos em humanos, são GTPases que marcam os compartimentos: a Rab5 marca os endossomos iniciais, a Rab7 os tardios, a Rab1 a rota do RE ao Golgi. Uma Rab-GTP na vesícula é capturada por uma longa <b>proteína de ancoragem</b> no alvo certo, que puxa a vesícula para perto.</p>
      <p>As <b>SNAREs</b> fazem a fusão. Uma <b>v-SNARE</b> na vesícula (a sinaptobrevina em uma sinapse) se emparelha com as <b>t-SNAREs</b> no alvo (a sintaxina e a SNAP-25). Suas ${M.SNARE.helices} hélices, ${M.SNARE.v} da vesícula e ${M.SNARE.t} do alvo, se fecham como um zíper das pontas até as membranas, e a energia liberada força as duas bicamadas a se tornarem uma só. A carga se derrama no alvo, e a membrana da vesícula passa a fazer parte dele.</p>
      <p>Depois, as SNAREs ficam em uma única membrana como um feixe firme. A <b>NSF</b>, uma ATPase, as separa para que sejam usadas de novo.</p>
      <table class="data">
        <tr><th>toxina</th><th>efeito</th></tr>
        ${M.TOXINS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>
      <p>As duas toxinas são proteases dirigidas às SNAREs dos neurônios: elas impedem que as vesículas sinápticas se fundam, e o neurotransmissor nunca é liberado. A toxina botulínica, em doses minúsculas, é usada para relaxar músculos na medicina e na estética.</p>`,
    cam: { target: [ST.snare, 0, 0], az: -8, el: 6, dist: 24 }, lit: 'snares', look: {}, scene: 'snare',
    fig: "Uma vesícula se ancorando e se fundindo",
  },
  {
    kicker: '4.3', title: "O complexo de Golgi", sub: "processamento e triagem",
    body: `
      <p class="lede">O Golgi é uma pilha de cisternas achatadas, em geral de quatro a seis. O material entra pela face <b>cis</b>, vindo do RE, e sai pela face <b>trans</b>, separado de acordo com o destino.</p>
      <p>A carga passa pela pilha principalmente por <b>maturação das cisternas</b>: uma nova cisterna cis se forma a partir de vesículas que chegam do RE, e depois cada cisterna sobe pela pilha e muda de caráter, à medida que vesículas COPI levam suas enzimas anteriores de volta para as cisternas mais jovens, atrás dela. A carga viaja dentro da cisterna; as enzimas ficam no lugar por serem levadas de volta. É isso que a figura mostra.</p>
      <p>No caminho, o oligossacarídeo N-ligado que cada proteína recebeu no RE é remodelado:</p>
      <table class="data">
        <tr><th>onde</th><th>o que acontece</th></tr>
        ${M.GLYCAN.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>
      <p>Duas marcas fazem a triagem. As proteínas solúveis do RE carregam um <b>KDEL</b> C-terminal; se escapam para o Golgi, os receptores de KDEL as capturam e as vesículas COPI as trazem de volta. As enzimas lisossômicas recebem <b>manose 6-fosfato</b> no Golgi cis; na rede trans do Golgi, os receptores de M6P as capturam e as enviam em vesículas revestidas de clatrina para os endossomos e, de lá, para os lisossomos. Na <b>doença das células I</b> falta a enzima que adiciona o fosfato: as enzimas lisossômicas são secretadas em vez de ficarem na célula, e material não digerido enche os lisossomos.</p>`,
    cam: { target: [ST.golgi, 0, 0], az: -18, el: 12, dist: 24 }, lit: 'golgiCargo', look: {}, scene: 'golgi',
    fig: "Uma pilha do Golgi amadurecendo",
  },
  {
    kicker: '4.4', title: "Secreção", sub: "exocitose constitutiva e regulada",
    body: `
      <p class="lede">As proteínas saem da rede trans do Golgi para a superfície da célula por dois caminhos.</p>
      <p>Na <b>secreção constitutiva</b>, que toda célula realiza o tempo todo, as vesículas brotam do Golgi trans e se fundem com a membrana plasmática assim que chegam. Elas entregam novos lipídeos e proteínas de membrana, e secretam coisas como o colágeno e outras proteínas da matriz extracelular. Uma proteína sem nenhum outro sinal de triagem segue este caminho por padrão.</p>
      <p>Na <b>secreção regulada</b>, células especializadas (células endócrinas, células exócrinas, neurônios) empacotam proteínas em <b>grânulos secretores</b>, onde a carga se condensa em um núcleo denso. Os grânulos esperam perto da membrana até que um sinal, em geral um aumento do Ca²⁺ citosólico de cerca de ${M.SEC.ca[0]} µM para cerca de ${M.SEC.ca[1]} µM, os faça se fundir. Uma célula β do pâncreas armazena cerca de ${big(M.SEC.granules)} grânulos de insulina; um aumento da glicose no sangue dispara o sinal de Ca²⁺ que os libera.</p>
      <p>As proteínas podem ser cortadas no caminho. A pró-insulina, uma só cadeia, é clivada nos grânulos nas duas cadeias da insulina e no peptídeo C, que é liberado junto com ela; por isso um exame de peptídeo C mede quanta insulina o próprio pâncreas do paciente produz.</p>
      <p>Cada fusão acrescenta a membrana da vesícula à superfície. Uma célula que secreta muito incharia sem limite, por isso a endocitose recolhe membrana na mesma velocidade.</p>`,
    cam: { target: [ST.secrete, 0, 0], az: 0, el: 6, dist: 25 }, lit: 'granules', look: {}, scene: 'secrete',
    fig: "Duas saídas da célula",
  },
  {
    kicker: '4.5', title: "Endocitose e lisossomos", sub: "o receptor de LDL",
    body: `
      <p class="lede">As células captam grandes moléculas específicas por <b>endocitose mediada por receptor</b>: os receptores se reúnem em depressões revestidas de clatrina, as depressões brotam para dentro e a carga é levada aos endossomos e, muitas vezes, aos lisossomos.</p>
      <p>O exemplo clássico é o colesterol. Ele viaja no sangue em <b>lipoproteínas de baixa densidade</b> (LDL), partículas de cerca de ${M.LDL.d} nm de diâmetro, cada uma carregando cerca de ${big(M.LDL.esters)} moléculas de éster de colesterol. Na figura:</p>
      <table class="data">
        <tr><th>passo</th><th></th></tr>
        <tr><td>1</td><td>a LDL se liga a receptores de LDL reunidos em uma depressão revestida</td></tr>
        <tr><td>2</td><td>a depressão brota para dentro como uma vesícula revestida e perde o revestimento</td></tr>
        <tr><td>3</td><td>a vesícula se funde com um <b>endossomo inicial</b>, de pH cerca de ${M.PH.earlyEndo}</td></tr>
        <tr><td>4</td><td>o ácido faz a LDL se soltar; os receptores brotam e voltam à superfície</td></tr>
        <tr><td>5</td><td>a LDL segue para um lisossomo, onde seus ésteres de colesterol são quebrados e liberam colesterol livre</td></tr>
      </table>
      <p>Um receptor faz uma viagem de ida e volta a cada ${M.LDL.recycleMin} minutos, aproximadamente. Michael Brown e Joseph Goldstein descobriram essa via estudando a <b>hipercolesterolemia familiar</b>: nos pacientes cujos receptores faltam ou não conseguem se reunir nas depressões revestidas, a LDL permanece no sangue e eles desenvolvem aterosclerose cedo. Eles ganharam o Prêmio Nobel de Fisiologia ou Medicina de 1985.</p>
      <p>Os <b>lisossomos</b> contêm cerca de ${M.HYDROLASES} tipos de hidrolases ácidas, que funcionam melhor perto de pH ${M.PH.lyso}. Uma ATPase do tipo V bombeia H⁺ para dentro e mantém [H⁺] cerca de 10<sup>${f(M.PH.cytosol - M.PH.lyso)}</sup> ≈ ${big(M.H_RATIO)} vezes o do citosol. Se um lisossomo vaza, suas enzimas causam pouco dano ao pH neutro do citosol.</p>
      <p>A endocitose é intensa. Um macrófago capta cerca de ${M.MACRO.perMin}% de sua membrana plasmática a cada minuto, toda a sua superfície em cerca de ${f(M.WHOLE_MIN, 0)} minutos, e a devolve com a mesma rapidez.</p>`,
    cam: { target: [ST.ldl, 0, 0], az: -8, el: 6, dist: 26 }, lit: 'ldl', look: {}, scene: 'ldl',
    fig: "LDL entrando na célula",
  },
];

export const PLATES = {
  pm: { text: "A membrana plasmática, onde se formam as depressões revestidas de clatrina.", facts: () => [['coat', 'clathrin']] },
  budVesicle: { text: "O broto se aprofunda em um colo que se estreita e se solta como uma vesícula, levando receptores de carga (vermelho).", facts: s => [['step', M.budStep(s.c)], ['diameter', `≈ ${M.BUD.d} nm`]] },
  clathrin: { text: "Os trísceles de clatrina (azul) se montam em uma gaiola na face citosólica e se soltam quando a vesícula fica livre.", facts: () => [['triskelion', "3 cadeias pesadas + 3 leves"], ['cage', "hexágonos e pentágonos"]] },
  dynamin: { text: "A dinamina envolve o colo e o aperta, usando GTP, até a membrana se partir.", facts: () => [['energy', 'GTP']] },
  target: { text: "A membrana-alvo, com t-SNAREs que combinam apenas com as vesículas certas.", facts: () => [['t-SNAREs', "sintaxina, SNAP-25"]] },
  dockVesicle: { text: "Uma vesícula de transporte levando carga (vermelho), que se ancora e depois se funde.", facts: s => [['step', M.fuseStep(s.c)]] },
  snares: { text: "Uma hélice de v-SNARE (vermelho) e três hélices de t-SNARE (azul) se fecham em um feixe que puxa as membranas uma para a outra.", facts: () => [['helices', `${M.SNARE.v} + ${M.SNARE.t}`], ["separado por", "NSF, usando ATP"]] },
  rab: { text: "Uma Rab-GTP na vesícula é capturada por uma proteína de ancoragem na membrana-alvo.", facts: () => [["Rabs em humanos", "mais de 60"]] },
  stack: { text: "Cada cisterna se forma na face cis, sobe, amadurece e sai pela face trans como vesículas e grânulos.", facts: () => [['cisternae', "em geral 4–6"]] },
  golgiCargo: { text: "As proteínas secretadas (vermelho) sobem pela pilha dentro de sua cisterna.", facts: () => M.GLYCAN.slice(1).map(([a, b]) => [a, b]) },
  retrieval: { text: "As vesículas COPI levam as enzimas do Golgi de volta para cisternas mais jovens, e as proteínas do RE que escaparam (KDEL) de volta ao RE.", facts: () => [['coat', 'COPI'], ["sinal de retorno ao RE", 'KDEL']] },
  erExit: { text: "As vesículas COPII saem dos sítios de saída do RE e se fundem para formar cada nova cisterna cis.", facts: () => [['coat', 'COPII'], ['GTPase', 'Sar1']] },
  cellEdge: { text: "A membrana plasmática, que cresce a cada fusão e diminui a cada endocitose.", facts: () => [['balance', "exocitose = endocitose"]] },
  constitutive: { text: "As vesículas se fundem ao chegar, sem nenhum sinal.", facts: () => [['in', "todas as células"]] },
  granules: { text: "Grânulos de núcleo denso esperam sob a membrana e se fundem quando o Ca²⁺ aumenta.", facts: s => [['Ca²⁺', `${M.caAt(s.c)} µM`], ["grânulos da célula β", `≈ ${big(M.SEC.granules)}`]] },
  calcium: { text: "O gatilho: o Ca²⁺ que entra por canais aumenta por um instante o nível citosólico em cerca de dez vezes.", facts: s => [["Ca²⁺ agora", `${M.caAt(s.c)} µM`]] },
  ldlMembrane: { text: "A membrana plasmática, onde os receptores de LDL se agrupam em depressões revestidas.", facts: () => [["revestimento da depressão", "clatrina + adaptador AP2"]] },
  ldl: { text: "Partículas de LDL (vermelho): uma casca de fosfolipídeo, colesterol e uma proteína apoB em volta de um núcleo de ésteres de colesterol.", facts: s => [['step', M.ldlStep(s.c)], ['size', `≈ ${M.LDL.d} nm`], ["ésteres de colesterol", `≈ ${big(M.LDL.esters)}`]] },
  ldlR: { text: "Os receptores de LDL (azul) entram, se soltam no ácido do endossomo e voltam à superfície.", facts: () => [["viagem de ida e volta", `≈ ${M.LDL.recycleMin} min`]] },
  endosome: { text: "O endossomo inicial, uma estação de triagem: o que se solta do receptor segue para os lisossomos; os receptores voltam.", facts: () => [['pH', `${M.PH.earlyEndo}`]] },
  lysosome: { text: "O lisossomo, mantido ácido por uma bomba de prótons, onde as macromoléculas são digeridas.", facts: () => [['pH', `${M.PH.lyso}`], ['hydrolases', `≈ ${M.HYDROLASES} tipos`], ["[H⁺] em relação ao citosol", `${big(M.H_RATIO)} ×`]] },
};
