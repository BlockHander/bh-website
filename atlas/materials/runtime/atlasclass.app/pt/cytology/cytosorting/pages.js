// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Endereçamento de proteínas", sub: "sequências-sinal, poros nucleares e o RE",
    body: `
      <p class="lede">Uma célula humana produz cerca de dez mil tipos de proteína, quase todas em ribossomos no citosol. Cada uma precisa chegar ao compartimento certo, e cada uma carrega o seu próprio endereço.</p>
      <p>O endereço é uma <b>sequência-sinal</b>: um trecho curto de aminoácidos que um receptor reconhece. Günter Blobel descobriu isso para as proteínas que entram no RE e ganhou o Prêmio Nobel de 1999 por esse trabalho.</p>
      <p>Este capítulo mapeia os compartimentos, lê os sinais e acompanha três tipos de entrada: pelo poro nuclear, no RE enquanto a proteína é feita, e nas mitocôndrias depois de feita.</p>`,
    cam: { target: [ST.comp, 0, 0], az: -10, el: 8, dist: 29 }, lit: 'cellComp', look: {}, scene: 'comp',
    fig: "Os compartimentos da célula",
  },
  {
    kicker: '3.1', title: "Compartimentos", sub: "uma célula de cômodos",
    body: `
      <p class="lede">Uma célula eucariótica é dividida por membranas em compartimentos, cada um com seu próprio conjunto de proteínas e sua própria química: o lisossomo é ácido, o RE é oxidante, o citosol é redutor.</p>
      <p>Em uma célula do fígado (hepatócito) de cerca de ${big(M.CELL_VOL)} µm³:</p>
      <table class="data">
        <tr><th>compartimento</th><th>% do volume</th></tr>
        ${M.VOLUME.map(([n, p]) => `<tr><td>${n}</td><td>${p}</td></tr>`).join('')}
      </table>
      <p>Ela contém cerca de ${M.COUNTS.map(([n, k]) => `${big(k)} ${n}`).join(', ')}. Com ${M.VOLUME[1][1]}% do volume divididos entre ${big(M.COUNTS[0][1])} mitocôndrias, cada uma tem cerca de ${f(M.MITO_VOL, 2)} µm³.</p>
      <p>As proteínas passam de um compartimento a outro de três maneiras:</p>
      <table class="data">
        <tr><th>maneira</th><th>entre</th><th>como</th></tr>
        ${M.ROUTES.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>O RE, o Golgi, os endossomos e os lisossomos formam um só <b>sistema de endomembranas</b>, ligado por vesículas (capítulo 4). As mitocôndrias, os plastídios e os peroxissomos ficam à parte: suas proteínas vêm direto do citosol.</p>`,
    cam: { target: [ST.comp, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'volumes', look: {}, scene: 'comp',
    fig: "Volume por compartimento",
  },
  {
    kicker: '3.2', title: "Sequências-sinal", sub: "endereços escritos em aminoácidos",
    body: `
      <p class="lede">Um sinal é lido pelo seu caráter, não pelas letras exatas: muitos sinais diferentes do RE funcionam, desde que tenham uma série de resíduos hidrofóbicos. Passe um sinal para outra proteína e ela vai aonde o sinal mandar.</p>
      <table class="data">
        <tr><th>para</th><th>onde na cadeia</th><th>exemplo</th><th>o que é</th></tr>
        ${M.SIGNALS.map(s => `<tr><td>${s.to}</td><td>${s.where}</td><td><code>${s.seq}</code></td><td>${s.what}</td></tr>`).join('')}
      </table>
      <p>Os exemplos, em código de uma letra: uma sequência-sinal do RE; o KDEL (Lys-Asp-Glu-Leu); a presequência da subunidade IV da citocromo <i>c</i> oxidase de levedura, com ${M.POS(M.SIGNALS[2].seq)} resíduos positivos e ${M.NEG(M.SIGNALS[2].seq)} negativos; o sinal de localização nuclear (NLS) do antígeno T grande do vírus SV40; e o SKL dos peroxissomos.</p>
      <p>Alguns sinais são cortados depois de usados (o sinal do RE, a presequência mitocondrial); outros permanecem, porque precisam continuar funcionando (o NLS: o núcleo se refaz depois de cada mitose e suas proteínas precisam ser importadas de novo). Uma proteína sem sinal fica no citosol.</p>
      <p>Os erros têm consequências. Na hiperoxalúria primária tipo 1, uma mutação dá à enzima hepática AGT um sinal mitocondrial além do peroxissomal; ela vai para as mitocôndrias, onde não consegue funcionar.</p>`,
    cam: { target: [ST.signals, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'chains', look: {}, scene: 'signals',
    fig: "Cinco sinais, cinco destinos",
  },
  {
    kicker: '3.3', title: "O poro nuclear", sub: "transporte controlado e o ciclo da Ran",
    body: `
      <p class="lede">O envoltório nuclear tem duas membranas, perfuradas por ${M.NPC.pores} <b>complexos do poro nuclear</b> em uma célula típica de mamífero. Cada poro (${M.NPC.mass} em vertebrados) é construído com cerca de ${M.NPC.nups} tipos de nucleoporina em anéis de simetria ${M.NPC.fold}.</p>
      <p>As moléculas pequenas atravessam por difusão livremente. Acima de cerca de ${M.NPC.free} kDa, a difusão pela malha de nucleoporinas desordenadas com repetições FG se torna muito lenta, e as proteínas precisam de uma escolta: um <b>receptor de importação nuclear</b> (importina), que se liga ao NLS da carga e desliza pela malha.</p>
      <p>O que torna a importação de mão única é uma pequena GTPase, a <b>Ran</b>. Seu fator de troca fica na cromatina, então a Ran no núcleo é quase toda Ran-GTP; sua proteína ativadora de GTPase está no citosol, então a Ran ali é Ran-GDP. Na figura:</p>
      <table class="data">
        <tr><th>passo</th><th></th></tr>
        <tr><td>1</td><td>a importina se liga à carga no citosol</td></tr>
        <tr><td>2</td><td>o par atravessa o poro</td></tr>
        <tr><td>3</td><td>a Ran-GTP se liga à importina no núcleo, e a carga é solta</td></tr>
        <tr><td>4</td><td>a importina–Ran-GTP volta ao citosol</td></tr>
        <tr><td>5</td><td>o GTP é hidrolisado; a Ran-GDP solta a importina, pronta para a próxima carga</td></tr>
      </table>
      <p>A exportação segue o mesmo ciclo no sentido oposto: as exportinas só se ligam à carga junto com a Ran-GTP, no núcleo, e a soltam quando o GTP é hidrolisado no citosol. Nos dois casos, a energia vem do GTP, e o sentido vem de onde está a Ran-GTP.</p>
      <p>O tráfego é intenso. Uma célula humana que copia seus ${f(M.HIST.genome / 1e9)} × 10<sup>9</sup> pares de bases precisa de cerca de ${f(M.HISTONES / 1e8)} × 10<sup>8</sup> histonas novas (${M.HIST.perNuc} por ${M.HIST.bp} pb), todas importadas durante uma fase S de ${M.HIST.sHours} horas: com 3,500 poros, são cerca de ${big(M.histPerPoreMin(3500))} histonas por poro a cada minuto.</p>`,
    cam: { target: [ST.pore, 0, 0], az: -14, el: 10, dist: 26 }, lit: 'importin', look: {}, scene: 'pore',
    fig: "Importação por um poro nuclear",
  },
  {
    kicker: '3.4', title: "Para dentro do RE", sub: "importação cotraducional",
    body: `
      <p class="lede">As proteínas destinadas ao RE, ao Golgi, aos lisossomos, à membrana plasmática ou ao exterior da célula começam todas do mesmo jeito: são enfiadas no RE enquanto ainda estão sendo feitas.</p>
      <p>Quando a sequência-sinal N-terminal sai do ribossomo, a <b>partícula de reconhecimento de sinal</b> (SRP) se liga a ela e pausa a tradução. A SRP leva o ribossomo ao <b>receptor da SRP</b>, na membrana do RE, que o passa ao <b>translocon Sec61</b>, um poro de ${M.SEC61.helices} hélices. A SRP sai, a tradução recomeça e a cadeia cresce direto pelo poro, para dentro do lúmen do RE. A <b>peptidase de sinal</b> corta o sinal.</p>
      <p>Os ribossomos que fazem isso são os que tornam o RE “rugoso”. Um ribossomo não é comprometido de antemão: o mesmo ribossomo faz proteínas citosólicas e proteínas do RE, conforme a proteína que ele está produzindo tenha ou não um sinal.</p>
      <p>As proteínas de membrana são feitas na mesma máquina. Um segundo trecho hidrofóbico, uma sequência de <b>parada de transferência</b>, interrompe a passagem; o translocon se abre de lado e deixa esse trecho entrar na bicamada, onde ele fica como uma hélice que atravessa a membrana. As sequências internas de <b>âncora de sinal</b> iniciam a passagem em qualquer orientação. Sinais alternados de início e de parada tecem uma proteína de várias passagens para lá e para cá, de modo que sua topologia está escrita na sequência.</p>
      <p>No lúmen, as proteínas novas são dobradas por chaperonas (BiP), recebem pontes dissulfeto da dissulfeto isomerase de proteínas, e a maioria recebe um oligossacarídeo N-ligado de 14 açúcares em asparaginas na sequência Asn-X-Ser/Thr. As mal dobradas são mandadas de volta ao citosol e destruídas nos proteassomos; se elas se acumulam, a <b>resposta a proteínas mal dobradas</b> reduz a tradução e produz mais chaperonas.</p>`,
    cam: { target: [ST.srp, 0, 0], az: -10, el: 8, dist: 26 }, lit: 'chainER', look: {}, scene: 'srp',
    fig: "Uma proteína entrando no RE",
  },
  {
    kicker: '3.5', title: "Mitocôndrias e peroxissomos", sub: "importação após a tradução",
    body: `
      <p class="lede">As mitocôndrias guardam um pequeno genoma próprio, de ${big(M.MITO.mtDNA)} pares de bases em humanos, com ${M.MITO.genes} genes, mas ele codifica apenas ${M.MITO.mtProteins} proteínas. Cerca de ${big(M.MITO.proteome)} outras são feitas no citosol e importadas: ${f(M.IMPORTED * 100, 0)}% do proteoma mitocondrial.</p>
      <p>Elas são importadas depois da tradução, desdobradas. As chaperonas do citosol impedem que o precursor se dobre; sua <b>presequência</b> N-terminal, uma hélice anfipática com cargas positivas em uma face, é reconhecida pelo complexo <b>TOM</b> da membrana externa. A cadeia passa pelo TOM e depois pelo <b>TIM23</b> da membrana interna, onde duas fontes de energia a puxam para dentro:</p>
      <table class="data">
        <tr><th>fonte</th><th>o que faz</th></tr>
        <tr><td>o potencial de membrana (≈ ${M.DPSI} mV, matriz negativa)</td><td>puxa a presequência positiva através da membrana interna</td></tr>
        <tr><td>o ATP, usado pela Hsp70 da matriz</td><td>faz avançar o resto da cadeia, como uma catraca</td></tr>
      </table>
      <p>Na matriz, uma peptidase de processamento corta a presequência e a proteína se dobra. Outras rotas, pelo mesmo complexo TOM, levam proteínas à membrana externa (a maquinaria de inserção de barris β), ao espaço intermembranas ou à membrana interna.</p>
      <p>Os <b>peroxissomos</b> importam suas proteínas já dobradas, até como oligômeros, por um poro formado pelo próprio receptor PEX5. Seus sinais são o SKL C-terminal (PTS1) ou um PTS2 N-terminal. Na síndrome de Zellweger falta uma peroxina, os peroxissomos são cascas vazias e os ácidos graxos de cadeia muito longa se acumulam.</p>`,
    cam: { target: [ST.mito, 0, 0], az: -12, el: 8, dist: 26 }, lit: 'precursor', look: {}, scene: 'mito',
    fig: "Por duas membranas até a matriz",
  },
];

export const PLATES = {
  cellComp: { text: "Uma célula cortada: o núcleo, o RE rugoso em volta dele, a pilha do Golgi, as mitocôndrias, e pequenos peroxissomos, lisossomos e endossomos.", facts: () => M.COUNTS.map(([n, k]) => [n, big(k)]) },
  volumes: { text: "A parte do volume de um hepatócito que cada compartimento ocupa, contada à medida que a figura roda.", facts: () => M.VOLUME.slice(0, 5).map(([n, p]) => [n, `${p}%`]) },
  destinations: { text: "Aonde vai cada cadeia: o RE, de volta ao RE, uma mitocôndria, o núcleo, um peroxissomo.", facts: () => M.SIGNALS.map(s => [s.to, s.where]) },
  chains: { text: "Cinco proteínas com seus sinais em vermelho: no N-terminal, no C-terminal ou dentro da cadeia.", facts: s => { const g = M.SIGNALS[M.sigAt(s.c)]; return [['signal', g.seq], ['to', g.to], ['what', g.what]]; } },
  envelope: { text: "Duas membranas, a externa contínua com o RE, unidas em volta de cada poro.", facts: () => [["poros por núcleo", M.NPC.pores]] },
  npc: { text: "Anéis e raios de nucleoporinas em volta de um canal central forrado de repetições FG desordenadas.", facts: () => [['mass', M.NPC.mass], ["tipos de nucleoporina", `≈ ${M.NPC.nups}`], ['symmetry', `${M.NPC.fold}-fold`]] },
  importin: { text: "A importina (azul) leva uma carga com um NLS (vermelho) pelo poro e a solta no núcleo.", facts: s => [['step', M.poreStep(s.c)]] },
  ran: { text: "A Ran-GTP no núcleo arranca a importina da carga; a hidrólise do GTP no citosol libera a importina de novo.", facts: () => [["GEF (produz Ran-GTP)", "na cromatina, no núcleo"], ["GAP (produz Ran-GDP)", "no citosol"]] },
  erMembrane: { text: "A membrana do RE, contínua com a membrana nuclear externa.", facts: () => [['lumen', "oxidante, rico em chaperonas"]] },
  translocon: { text: "Sec61: um canal através da membrana, tampado quando está parado, com um portão lateral que deixa as hélices entrarem na bicamada.", facts: () => [['helices', `${M.SEC61.helices}`]] },
  ribosome: { text: "Um ribossomo 80S traduzindo o mRNA; ele se acopla ao translocon para que a cadeia saia direto para o poro.", facts: () => [['subunits', "60S + 40S"]] },
  srp: { text: "A SRP se liga ao sinal assim que ele aparece, pausa a tradução e leva o ribossomo ao seu receptor.", facts: s => [['step', M.erStep(s.c)]] },
  chainER: { text: "A cadeia em crescimento passa pelo translocon; a peptidase de sinal remove o sinal (vermelho) no lúmen.", facts: s => [['step', M.erStep(s.c)]] },
  mitoMembranes: { text: "A membrana externa, o espaço intermembranas e a membrana interna, positiva por fora e negativa na matriz.", facts: () => [['voltage', `≈ ${M.DPSI} mV`]] },
  tomtim: { text: "TOM (membrana externa) e TIM23 (membrana interna), alinhados em um sítio de contato.", facts: () => [['TOM', "Translocase da Membrana Externa"], ['TIM', "Translocase da Membrana Interna"]] },
  precursor: { text: "Um precursor desdobrado, guiado por sua presequência (vermelho); na matriz a presequência é cortada e a proteína se dobra.", facts: s => [['step', M.mitoStep(s.c)]] },
};
