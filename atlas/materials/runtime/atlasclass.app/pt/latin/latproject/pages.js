// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, Ovid, Metamorphoses 8); every English translation is
// written for Atlas, literal enough to check word by word, and says so. The project's facts and points are the CED's
// (Course Project, pp. 171-175; scoring guideline for FRQs 4 and 5; Exam Overview, p. 225), through model.js.
import * as M from './model.js';
import { ST, geoAt, ROW_Y } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Tradução escrita para o Atlas.";
const poem = (a, b, en) => `<ol class="passage" start="${a}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${M.OV(a, b).map(l => `<li>${l.text}</li>`).join('')}</ol>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`Ovídio, <i>Metamorfoses</i> 8.${a}${b > a ? `–${b}` : ''} (The Latin Library). ${AT}`)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;
const scanned = k => { const r = M.SCAN[k]; return `<p style="font: 15px/1.6 var(--mono); color: var(--strong)">${r.feet.map(f => f.map(i => r.syl[i].t).join('·')).join(' | ')}<br>${r.feet.map(f => f.map((i, j) => (f.length === 3 && j > 0) ? '˘' : '¯').join(' ')).join(' | ')}</p>`; };
const P = M.PROJECT;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Poesia latina e o projeto do curso", sub: "poesia à primeira vista, o Dédalo de Ovídio e as redações do projeto",
    body: `
      <p class="lede">A última unidade tem duas partes: mais poesia latina, escolhida pelo seu professor e lida à primeira vista, e o projeto do curso, quatro passagens novas que você estuda de perto e sobre as quais escreve na prova.</p>
      <p>Metade da seção de múltipla escolha é de <b>leitura à primeira vista</b>: 26 das 52 questões são sobre passagens que você não viu, de Plínio, Virgílio e outros autores, algumas escritas para a prova. A poesia entre elas é, na maioria das vezes, hexâmetro datílico. Por isso este capítulo lê poesia do jeito que a prova pede: verso a verso, sem comentário, começando pelas terminações e pelo metro.</p>
      <p>O poema é uma das leituras de Escolha do Professor que o CED sugere: a história de <b>Dédalo e Ícaro</b> de Ovídio (<i>Metamorfoses</i> 8.183–235). Ovídio (43 a.C.–17 d.C.) era uma geração mais novo que Virgílio; suas <i>Metamorfoses</i>, concluídas por volta de 8 d.C., são uma epopeia de transformações no mesmo metro da <i>Eneida</i>, mas mais rápida, mais espirituosa e mais interessada em sentimento do que em império. A figura acompanha o voo: rumo ao norte desde Creta, com Delos e Paros para trás, Samos à esquerda e Lebintos e Calimna à direita, até Ícaro subir alto demais e cair no mar que leva seu nome.</p>
      <p>Depois o <b>projeto do curso</b> (CED Unidade 6): ${P.passages} passagens fora do programa, ${P.prose} em prosa e ${P.poetry} em poesia, divulgadas todo verão; duas etapas em sala de aula; e as Questões de Resposta Livre 4 e 5 na prova. Juntas valem ${M.PROJECT_PTS} pontos e ${M.PROJECT_WEIGHT}% da sua nota do AP.</p>`,
    cam: { target: geoAt(25.8, 37.0, 0), az: 0, el: 62, dist: 44 }, lit: 'flight', look: {}, scene: 'map',
    fig: "O voo desde Creta",
  },
  {
    kicker: '6.1', title: "Lendo poesia à primeira vista", sub: "primeiro o verbo, depois as terminações, depois o metro",
    body: `
      <p class="lede">À primeira vista, leia um verso em passadas: ache os verbos, depois combine todas as terminações, depois deixe o metro resolver o que as terminações deixam em aberto.</p>
      ${poem(188, 189, "Falou, e lança o espírito a artes desconhecidas, e renova a natureza. Pois dispõe penas em ordem …")}
      <ol>
        <li><b>Verbos</b> (vermelho): ${la('dixit')}, ${la('dimittit')}. Suas terminações dão o sujeito: ele, Dédalo.</li>
        <li><b>Terminações</b>: ${la('animum')} é acusativo, objeto de ${la('dimittit')}; ${la('ignotas')} e ${la('artes')} (azul) são ambos acusativo plural feminino, então vão juntos, “artes desconhecidas”, e ${la('in')} com o acusativo significa “para dentro de”. O par emoldura a segunda metade do verso, um padrão favorito de Ovídio e de Virgílio.</li>
        <li><b>Metro</b>: quando uma terminação pode ser duas coisas, escande. Um -a final é breve no nominativo e longo no ablativo singular; o metro diz qual é.</li>
      </ol>
      <p>Outros hábitos que compensam: um <b>particípio</b> pertence a um substantivo e muitas vezes esconde uma oração inteira (${la("motaque pependit in aura")}, “pairou no ar que movera”); <b>-que</b> liga a palavra em que está ao que veio antes; um <b>ablativo</b> sem preposição costuma ser meio, modo ou um ablativo absoluto; a poesia omite ${la('esse')} e usa formas curtas (${la('maduere')} = ${la('maduerunt')}).</p>
      <p><i>Na prova:</i> as questões à primeira vista pedem o significado de uma palavra no contexto, o caso e o uso de um substantivo, a que se refere um pronome e a melhor tradução de uma expressão. Leia a passagem inteira uma vez antes de responder qualquer coisa.</p>`,
    cam: { target: [ST.sight, 1.6, 0], az: 0, el: 34, dist: 26 }, lit: 'pair188', look: {}, scene: 'sight',
    fig: "Um verso de Ovídio, lido à primeira vista",
  },
  {
    kicker: '6.1', title: "Dédalo constrói as asas", sub: "Metamorfoses 8.183–195",
    body: `
      <p class="lede">Preso em Creta pelo rei Minos, o inventor Dédalo decide que, se a terra e o mar estão fechados, o céu está aberto.</p>
      ${poem(183, 187, "Dédalo, entretanto, odiando Creta e seu longo exílio, e tocado pelo amor ao lugar natal, estava preso pelo mar. “Embora ele bloqueie as terras e as ondas”, disse, “o céu ao menos está aberto; iremos por ali: Minos pode possuir tudo, mas não possui o ar.”")}
      <p>Note a repetição com uma reviravolta: ${la("possideat … non possidet")}, “que possua … não possui”, e a palavra ${la('aera')}, ar, guardada para o fim. Depois o trabalho:</p>
      ${poem(189, 195, "… Pois dispõe penas em ordem, começando pela menor, uma longa seguindo uma mais curta, de modo que se pensaria terem crescido em declive: assim outrora a flauta de um pastor se ergue pouco a pouco de canas de comprimentos desiguais; depois ata o meio com fio e a base com cera e, assim arranjadas, curva-as num pequeno arco, para imitar aves verdadeiras. O menino Ícaro estava ao lado dele …")}
      <p>A figura constrói a asa como Ovídio: penas (vermelho) dispostas da menor para cima, cada uma mais longa que a anterior (${la("longam breviore sequenti")}, um ablativo absoluto: “uma longa, uma mais curta seguindo”), o fio no meio e a cera na base (azul), depois a suave curvatura. O <b>símile</b> da flauta do pastor (${la('fistula')}) dá a forma: canas de comprimento crescente.</p>
      <p>A <b>ordem das palavras</b> de Ovídio merece cuidado: ${la("lino medias et ceris alligat imas")} põe dois pares em paralelo (fio–meio, cera–base), com o verbo entre eles. E note o título que o poema dá a Dédalo: ele renova a natureza (${la("naturamque novat")}). A pergunta da história é se ele devia.</p>`,
    cam: { target: [ST.wings + 1, 2, 0], az: 0, el: 12, dist: 22 }, lit: 'feathers', look: {}, scene: 'wings',
    fig: "Penas dispostas da menor para a maior",
  },
  {
    kicker: '6.1', title: "Escandindo Ovídio", sub: "o mesmo hexâmetro, um toque mais leve",
    body: `
      <p class="lede">Ovid writes the same dactylic hexameter as Vergil, with the same rules. His lines tend to be quicker: more dactyls, fewer elisions.</p>
      <p>The three rows of the figure are lines 187–189:</p>
      ${poem(187, 187, "Minos pode possuir tudo, mas não possui o ar.")}
      ${scanned('8.187')}
      <p>Two things to note. First, ${la('aera')} here is the Greek accusative of ${la('aer')}, “air,” and it has three syllables, ${la('ā-ĕ-ră')}: the a and e are not a diphthong. (The same letters in ${la('aera')} from ${la('aes')}, “bronzes,” as in <i>Aeneid</i> 6.847, make two: ${la('ae-ra')}.) The meter decides: only three syllables fit. Second, the line has ${M.nDactyls('8.187')} dactyls in its first five feet, so it has ${12 + M.nDactyls('8.187')} syllables.</p>
      ${scanned('8.188')}
      ${scanned('8.189')}
      <p>Line 189 opens with a spondee, ${la('nātū-')}, both vowels long by nature (from ${la('nātūra')}), then ${la("-ramque no-")}: the ${la('-ram')} is long because m and q follow. When you scan, mark these first: diphthongs, vowels before two consonants, and any vowel you know is long (endings like the ablative ${la('-ā')}, ${la('-ō')}, or ${la('-īs')}). Then fill the feet from both ends: the line always ends ¯ ˘ ˘ | ¯ ×.</p>
      <p><i>On the exam:</i> a sight poetry set may include a scansion question: “Which is the correct scansion of the first four feet of line 3?” Count syllables after elision first: 12 plus the number of dactyls.</p>`,
    cam: { target: [ST.meter - 0.4, 2.4, 0], az: 0, el: 8, dist: 42 }, lit: 'ovidMeter', look: {}, scene: 'meter',
    fig: "Versos 8.187–189 escandidos",
  },
  {
    kicker: '6.2', title: "O caminho do meio", sub: "Metamorfoses 8.200–216",
    body: `
      <p class="lede">As asas estão prontas. Dédalo as testa e depois dá ao filho o aviso em que toda a história gira.</p>
      ${poem(203, 208, "Ele instrui também o filho: “Ícaro”, diz, “aconselho-te a seguir pelo caminho do meio, para que, se fores baixo demais, a água não pese em tuas penas, ou, se alto demais, o fogo as queime: voa entre os dois. E não te mando olhar para Boótes nem para Hélice nem para a espada desembainhada de Órion: toma a estrada comigo como guia!”")}
      <p>A gramática de um aviso: ${la("moneo, ne … unda gravet … ignis adurat")}, uma oração <b>final negativa</b> (ou de temor) com o subjuntivo; duas condições, ${la("si demissior ibis … si celsior")}, com comparativos (“baixo demais”, “alto demais”). Os imperativos vêm por último e curtos: ${la("inter utrumque vola")}; ${la("me duce carpe viam")}, com um ablativo absoluto, ${la("me duce")}, “comigo como guia”.</p>
      <p>Na figura, Dédalo (azul) se mantém na faixa clara do meio; Ícaro (vermelho) o segue, sobe em direção ao sol e cai. Ovídio prepara a queda com emoção: enquanto ajusta as asas, as faces do velho estão molhadas e suas mãos tremem (${la("genae maduere seniles, et patriae tremuere manus")}), e ele beija o filho ${la("non iterum repetenda")}, “beijos que não se repetirão”. Depois um <b>símile</b>: voa à frente como uma ave que conduziu os filhotes do alto do ninho para o ar.</p>
      <p>Um pescador, um pastor e um lavrador olham para cima e os tomam por deuses (8.217–220): Ovídio mostra o espanto visto do chão antes do desastre.</p>`,
    cam: { target: [ST.middle, 4.4, 0], az: 0, el: 6, dist: 30 }, lit: 'middle', look: {}, scene: 'middle',
    fig: "Entre o mar e o sol",
  },
  {
    kicker: '6.2', title: "A queda de Ícaro", sub: "Metamorfoses 8.220–235",
    body: `
      <p class="lede">Depois das ilhas, o menino começa a gostar do voo audacioso, deixa o guia e sobe. O sol amolece a cera.</p>
      ${poem(223, 230, "quando o menino começou a deleitar-se com o voo audaz e abandonou seu guia e, atraído pelo desejo do céu, levou seu curso mais alto. A proximidade do sol abrasador amolece a cera perfumada, os laços das penas; a cera derretera: ele agita os braços nus e, sem remos, não colhe ar algum, e sua boca, gritando o nome do pai, é tomada pela água azul-escura, que dele tomou o nome.")}
      ${poem(231, 235, "Mas o pai infeliz, já não pai, disse: “Ícaro”, disse, “Ícaro, onde estás? Em que região devo procurar-te?” “Ícaro” repetia: viu as penas sobre as ondas e amaldiçoou as próprias artes, e depôs o corpo num túmulo, e a terra foi nomeada a partir de quem ali jazia.")}
      <p>Procure o que torna o final comovente: a <b>repetição</b> de ${la("Icare")} três vezes, cada uma com um verbo diferente (${la("dixit, dixit, dicebat")}); o paradoxo ${la("pater infelix, nec iam pater")}, “um pai já não pai”; a <b>metáfora</b> ${la("remigio … carens")}, “sem remagem”, seus braços agora remos sem pás; e a <b>etiologia</b>, a explicação de um nome, nos dois finais: o mar Icário (${la("quae nomen traxit ab illo")}) e a terra, Icária, nomeada pelo menino ali enterrado.</p>
      <p>E a ironia: o inventor que “renovou a natureza” amaldiçoa as próprias artes (${la("devovitque suas artes")}). Para uma redação, esta é uma tese forte: Ovídio apresenta a invenção humana como maravilhosa e perigosa ao mesmo tempo.</p>`,
    cam: { target: geoAt(26.1, 37.4, 0), az: 0, el: 58, dist: 22 }, lit: 'isles', look: {}, scene: 'map',
    fig: "No mar Icário",
  },
  {
    kicker: "Projeto", title: "O projeto do curso", sub: "quatro passagens, duas etapas",
    body: `
      <p class="lede">O projeto do curso é novidade do CED de 2025. Todo verão o programa de AP Latin divulga ${P.passages} passagens autênticas em latim que os alunos estudam durante o ano.</p>
      <ul>
        <li><b>As passagens:</b> ${P.prose} em prosa e ${P.poetry} em poesia, de ${P.words[0]}–${P.words[1]} palavras cada, de uma variedade de autores, temas e períodos. Cada uma vem com título, atribuição, uma breve introdução, o texto em latim, um glossário de palavras que não estão na lista de vocabulário obrigatório e um breve comentário. São divulgadas aos professores pelo AP Digital Portfolio.</li>
        <li><b>Etapa 1</b> (${P.cp1} pontos): um rascunho escrito de resumo de uma passagem.</li>
        <li><b>Etapa 2</b> (${P.cp2} pontos): um produto ou apresentação interpretando uma passagem, sustentado com evidências do texto.</li>
        <li>Seu professor avalia as duas etapas com os critérios do CED; juntas valem ${M.WEIGHT.checkpoints}% da sua nota do AP.</li>
      </ul>
      <p>Na prova, as Questões de Resposta Livre 4 e 5 trazem cada uma uma das passagens, uma em prosa e uma em poesia, como foi dada em aula, mas sem título, atribuição, introdução, glossário ou comentário. Você não saberá de antemão quais são as duas, então prepare as quatro.</p>
      <p>Como preparar uma passagem: traduza-a literalmente e confira todas as formas; escreva um resumo em 4–5 frases que cubra seu começo, meio e fim; liste suas ideias principais, seus pontos de vista e seus recursos estilísticos com o latim de cada um; e aprenda o contexto que a introdução dá. Você pode ler a obra maior de onde ela vem, em latim ou em inglês, mas não é obrigado, e a prova não recompensa isso.</p>
      <p>O Atlas não pode reproduzir as passagens do ano (elas são divulgadas às salas de aula), então suas QRLs de prática usam passagens de domínio público do mesmo tamanho e tipo.</p>`,
    cam: { target: [ST.project, 2, 0], az: 0, el: 14, dist: 30 }, lit: 'passages', look: {}, scene: 'project',
    fig: "Duas em prosa, duas em poesia",
  },
  {
    kicker: "Projeto", title: "Escrevendo as QRLs 4 e 5", sub: "o resumo e a redação curta",
    body: `
      <p class="lede">Each project FRQ is worth ${M.FRQ_PTS} points, ${M.WEIGHT.frq4}% of the score, with about 30 minutes to write: Part A, a summary, ${P.partA} points; Part B, a short essay, ${P.partB} points.</p>
      <p><b>Part A</b> (blue): “In your own words, summarize the passage in 4 to 5 complete sentences.” The four points are the CED’s rows:</p>
      <ul>${M.PART_A.map(([t, n]) => `<li>${t}: ${n} ponto</li>`).join('')}</ul>
      <p>Start with one sentence that says what the whole passage is about; then cover the beginning, the middle and the end. A summary that skips the last third loses a point however good the rest is.</p>
      <p><b>Part B</b> (red): a short essay that makes a specific interpretation and supports it with Latin. The prompt is unique to the passage but always draws on one of three kinds of interpretation: a main idea or meaning; an intended effect or purpose; or the points of view in the text. The seven points:</p>
      <ul>${M.PART_B.map(([t, n]) => (n > 1 ? `<li>${t}: ${n} pontos</li>` : `<li>${t}: ${n} ponto</li>`)).join('')}</ul>
      <p>Each example needs both a Latin citation (quoted from the passage) and an explanation of how it supports your interpretation: a quotation with no explanation, or an explanation with no Latin, does not earn the full two points. The last two points ask for something about the text’s <b>context</b> (its author, period, genre) or its <b>style</b> (a device, word order, meter), explained in relation to your claim.</p>
      <p>A model of the shape, on Ovid: “Ovid presents Daedalus’s invention as both a triumph and a curse. ${la("naturamque novat")} (189) … ${la("devovitque suas artes")} (234) … The repetition of ${la("Icare")} (231–233) …” Claim, Latin, why it matters; then do it again.</p>`,
    cam: { target: [ST.essay - 1, 1.6, 0], az: 0, el: 22, dist: 30 }, lit: 'partB', look: {}, scene: 'essay',
    fig: "Onze pontos",
  },
];

export const PLATES = {
  flight: { text: "O voo desde Creta, rumo ao norte entre as ilhas; Ícaro cai perto da ilha depois chamada Icária (8.220-235).", facts: () => [['from', "Creta"], ['falls', "o mar Icário"]] },
  isles: { text: "As ilhas que Ovídio nomeia: Delos e Paros deixadas para trás, Samos à esquerda, Lebintos e Calimna à direita.", facts: () => M.ISLES.filter(p => p.side).map(p => [p.name, p.side]) },
  line188: { text: "Metamorfoses 8.188 como peças de palavras: verbos em vermelho, o par concordante em azul.", facts: () => [['translation', M.SIGHT_EN]] },
  pair188: { text: "ignotas … artes: acusativo plural feminino, objeto de in.", facts: () => [] },
  feathers: { text: "As penas, dispostas em ordem a partir da menor, cada uma mais longa que a anterior (8.189-190).", facts: () => [['shown', String(M.FEATHERS)]] },
  thread: { text: "O fio prende as penas no meio (8.193).", facts: () => [] },
  wax: { text: "A cera as prende na base (8.193); o sol a derreterá (8.226-227).", facts: () => [] },
  panpipe: { text: "O símile: uma flauta de pastor de canas de comprimentos desiguais (8.191-192).", facts: () => [] },
  ovidMeter: { text: "Versos 8.187-189 escandidos: cada bloco uma sílaba, uma longa com o dobro da largura de uma breve.", facts: () => M.ROWS.map(k => [k, M.PATTERN[k] + ' + ¯ ×']) },
  beatOvid: { text: "A batida do leitor, uma sílaba por vez.", facts: () => [] },
  sea: { text: "Baixo demais, e o respingo pesará nas penas (8.205).", facts: () => [] },
  sun: { text: "Alto demais, e o sol as queimará (8.205).", facts: () => [] },
  middle: { text: "O caminho do meio: “medio … limite curras … inter utrumque vola” (8.203-206).", facts: () => [] },
  daedalus: { text: "Dédalo voa à frente, como uma ave que conduz os filhotes para fora do ninho (8.213-215).", facts: () => [] },
  icarus: { text: "Ícaro deixa o guia, sobe e cai quando a cera derrete (8.223-230).", facts: () => [] },
  passages: { text: "As quatro passagens do projeto: duas em prosa e duas em poesia, de 100-150 palavras cada, divulgadas todo verão.", facts: () => [['prose', String(P.prose)], ['poetry', String(P.poetry)]] },
  checkpoints: { text: "As duas etapas em sala de aula, avaliadas pelo professor.", facts: () => [["Etapa 1", `${P.cp1} points`], ["Etapa 2", `${P.cp2} points`], ['weight', `${M.WEIGHT.checkpoints}%`]] },
  partA: { text: "Parte A: o resumo, 4 pontos (as linhas do CED).", facts: () => M.PART_A.map(([t, n]) => [t, String(n)]) },
  partB: { text: "Parte B: a redação curta, 7 pontos (as linhas do CED).", facts: () => M.PART_B.map(([t, n]) => [t, String(n)]) },
};
