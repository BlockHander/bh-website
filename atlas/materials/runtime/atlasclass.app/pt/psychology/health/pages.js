// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; diagnostic rules are DSM-5-TR's, in paraphrase.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const srrs = tbl(["evento de vida", "unidades de mudança de vida"], M.SRRS.map(e => [e.ev, e.lcu]));
const via = tbl(['virtue', 'strengths'], M.VIRTUES.map(v => [v.name, v.strengths.join(', ')]));
const cats = tbl(["capítulo do DSM-5-TR", 'examples'], M.CATS.map(c => [c.name, c.ex]));
const pds = tbl(['cluster', 'disorder', "padrão central"], M.CLUSTERS.flatMap(c => c.pds.map(([n, t], j) => [j ? '' : `${c.key}: ${c.kind}`, n, t])));
const crossAt = M.DIATH.map(d => Math.max(M.THRESH - d, 0));
const [rb, rc, rg] = M.TRAJ;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Saúde mental e física", sub: "estresse, bem-estar, transtornos e seu tratamento",
    body: `
      <p class="lede">Mente e corpo são um só sistema. O que pensamos e sentimos muda o funcionamento do corpo, e o estado do corpo muda como pensamos e sentimos. Esta unidade segue esse elo do estresse cotidiano aos transtornos psicológicos graves e a como são tratados.</p>
      <p>A figura mostra o retrato mais famoso dele: a <b>síndrome geral de adaptação</b> de Hans Selye. Um estressor começa e não para. A resistência do corpo primeiro cai, depois sobe acima do normal e se mantém e, por fim, se o estressor continuar por tempo suficiente, se esgota abaixo de onde começou.</p>
      <p>Este capítulo cobre, em ordem: a <b>psicologia da saúde</b> e o estresse (5.1), a <b>psicologia positiva</b> (5.2), como os psicólogos <b>explicam e classificam</b> os transtornos (5.3), as principais <b>categorias de transtornos</b> no DSM-5-TR (5.4) e os <b>tratamentos</b>, psicológicos e biomédicos (5.5).</p>
      <p>O exame de AP dá a esta unidade 15–25% de seu peso. Espere cenários: os sintomas de uma pessoa para associar a um transtorno, uma estratégia de enfrentamento para nomear, um estudo de um tratamento para julgar, uma fase da resposta ao estresse para identificar.</p>`,
    cam: { target: [ST.gas - 0.8, 3.2, 0], az: -6, el: 8, dist: 42 }, lit: 'gascurve', look: {}, scene: 'gas',
    fig: "A síndrome geral de adaptação",
  },
  {
    kicker: '5.1', title: "Estresse e estressores", sub: "psicologia da saúde, avaliação e três tipos de estressor",
    body: `
      <p class="lede">A <b>psicologia da saúde</b> estuda como fatores psicológicos, comportamentais e sociais afetam a saúde física e a doença. Seu tema central é o <b>estresse</b>: o processo pelo qual avaliamos e respondemos a eventos, chamados <b>estressores</b>, que vemos como ameaçadores ou desafiadores.</p>
      <p>A <b>avaliação</b> importa tanto quanto o evento (Richard Lazarus). A mesma prova pode ser uma ameaça para um aluno e um desafio para outro. O estresse que motiva e é sentido como desafio é o <b>eustresse</b> (termo de Selye); o estresse que prejudica é o <b>distresse</b>.</p>
      <p>Os estressores são de três tipos, como na figura:</p>
      <ul>
        <li><b>Catástrofes</b>: eventos de grande escala e imprevisíveis, que muitas pessoas vivem juntas, como terremotos, furacões e guerras.</li>
        <li><b>Mudanças significativas de vida</b>: uma morte na família, um divórcio, uma mudança de casa, um novo emprego. Até mudanças felizes exigem adaptação. A <b>Escala de Reajustamento Social</b> de Holmes e Rahe (1967) atribui a cada um de ${M.SRRS_N} eventos um número de unidades de mudança de vida:</li>
      </ul>
      ${srrs}
      <ul>
        <li><b>Aborrecimentos diários</b>: trânsito, um celular perdido, uma discussão. Cada um é pequeno, mas eles se somam e podem prejudicar a saúde tanto quanto eventos maiores.</li>
      </ul>
      <p>Escolhas também podem ser estressores: um conflito <b>aproximação–aproximação</b> (duas boas opções), um conflito <b>esquiva–esquiva</b> (duas ruins) e um conflito <b>aproximação–esquiva</b> (uma opção com lados bons e ruins).</p>
      <p>As <b>experiências adversas na infância (EAIs)</b>, como abuso, negligência, ou doença mental, uso de substâncias ou encarceramento de alguém da casa, são estressores de longo alcance. O estudo ACE do CDC e da Kaiser Permanente (Felitti e colaboradores, 1998) encontrou um padrão dose–resposta: quanto mais tipos de adversidade na infância os adultos relatavam, maior o risco posterior de doença física e mental.</p>`,
    cam: { target: [ST.stressors, 3.6, 0], az: -10, el: 14, dist: 52 }, lit: 'lifechanges', look: {}, scene: 'stressors',
    fig: "Três tipos de estressor",
  },
  {
    kicker: '5.1', title: "O corpo sob estresse", sub: "luta ou fuga e a síndrome geral de adaptação",
    body: `
      <p class="lede">A resposta ao estresse foi feita para emergências curtas. Walter Cannon a chamou de <b>luta ou fuga</b>; hoje costuma ser chamada de <b>luta, fuga ou congelamento</b>.</p>
      <p>Dois sistemas a conduzem. O <b>sistema nervoso simpático</b> sinaliza à parte interna das glândulas suprarrenais (a medula) que libere epinefrina e norepinefrina: frequência cardíaca, respiração e açúcar no sangue sobem em segundos. Mais lentamente, o <b>hipotálamo</b> sinaliza à <b>hipófise</b>, que sinaliza à parte externa das suprarrenais (o córtex) que libere <b>cortisol</b>: o eixo HPA.</p>
      <p>Hans Selye encontrou o mesmo padrão de resposta a muitos estressores diferentes e o chamou de <b>síndrome geral de adaptação</b> (SGA). A figura é uma forma ilustrativa de suas três fases:</p>
      <ul>${M.PHASES.map(p => `<li><b>${p.name}</b>: ${p.text}.</li>`).join('')}</ul>
      <p>Mobilizar-se para uma emergência é adaptativo; continuar mobilizado não é. O estresse prolongado suprime o sistema imunológico, e por isso pessoas estressadas pegam mais resfriados e cicatrizam mais devagar. O campo que estuda essas ligações entre mente, sistema nervoso e sistema imunológico é a <b>psiconeuroimunologia</b>. O estresse crônico também está ligado a doenças cardíacas, pressão alta (hipertensão) e dores de cabeça.</p>`,
    cam: { target: [ST.gas - 0.6, 3.0, 0], az: 6, el: 6, dist: 40 }, lit: 'phases', look: {}, scene: 'gas',
    fig: "Alarme, resistência, exaustão",
  },
  {
    kicker: '5.1', title: "Enfrentando o estresse", sub: "focado no problema, focado na emoção e cuidar e criar laços",
    body: `
      <p class="lede">O <b>enfrentamento</b> (coping) é como reduzimos o estresse com métodos emocionais, cognitivos ou comportamentais. Richard Lazarus e Susan Folkman (1984) o dividiram em dois.</p>
      <ul>
        <li>O <b>enfrentamento focado no problema</b> ataca diretamente o estressor: fazer um plano de estudos, pedir ajuda a um professor, deixar um emprego ruim. Funciona melhor quando a situação pode ser mudada, e pessoas com sensação de <b>controle</b> o usam mais. Na figura, o próprio estressor encolhe.</li>
        <li>O <b>enfrentamento focado na emoção</b> muda a reação: reavaliar a situação, se exercitar, meditar, conversar com um amigo ou tomar medicação para reduzir a resposta emocional ao estresse. Serve para estressores que não podem ser mudados, como uma morte. Na figura, o estressor continua do mesmo tamanho, mas o medidor de sofrimento cai. Algumas formas não são saudáveis: a negação ou o uso de álcool para escapar.</li>
      </ul>
      <p><b>Cuidar e fazer amizade</b> (tend and befriend; Shelley Taylor e colegas, 2000) é uma segunda resposta ao estresse ao lado da luta ou fuga: proteger a prole (cuidar) e buscar apoio social (fazer amizade), vista sobretudo em mulheres e ligada ao hormônio ocitocina. O apoio social é um dos amortecedores mais fortes contra o estresse; pessoas com relacionamentos próximos tendem a ser mais saudáveis.</p>
      <p>Outros amortecedores: exercício aeróbico, relaxamento e meditação, sono suficiente e a sensação de controle sobre os acontecimentos.</p>`,
    cam: { target: [ST.coping, 1.2, 0], az: -6, el: 16, dist: 60 }, lit: 'problem', look: {}, scene: 'coping',
    fig: "Três formas de enfrentar",
  },
  {
    kicker: '5.2', title: "Psicologia positiva", sub: "bem-estar, gratidão e forças de caráter",
    body: `
      <p class="lede">Durante a maior parte de sua história, a psicologia estudou o que dá errado. A <b>psicologia positiva</b>, lançada por Martin Seligman e Mihaly Csikszentmihalyi (2000), estuda o que ajuda pessoas e comunidades a florescer.</p>
      <p>Ela tem três pilares: a <b>experiência subjetiva positiva</b> (bem-estar, contentamento, esperança), os <b>traços individuais positivos</b> (forças de caráter e virtudes) e as <b>instituições positivas</b> (famílias, escolas e comunidades que os promovem).</p>
      <p>O <b>bem-estar subjetivo</b> é o julgamento que a própria pessoa faz de sua felicidade e satisfação com a vida. Práticas simples o aumentam: a <b>gratidão</b> (anotar aquilo por que se é grato, escrever uma carta de agradecimento), atos de bondade e saborear bons momentos.</p>
      <p>Christopher Peterson e Seligman (2004) classificaram ${M.N_STRENGTHS} <b>forças de caráter</b> sob ${M.VIRTUES.length} <b>virtudes</b> valorizadas em várias culturas. A figura as empilha; a gratidão é uma das forças da transcendência. Pessoas que exercitam suas <b>forças características</b> (signature strengths), as que mais as definem, relatam mais felicidade e bem-estar subjetivo.</p>
      ${via}
      <p>A psicologia positiva não nega o sofrimento; acrescenta o estudo das forças ao estudo dos problemas.</p>`,
    cam: { target: [ST.strengths + 0.4, 2.4, 0], az: -8, el: 12, dist: 54 }, lit: 'strength', look: {}, scene: 'strengths',
    fig: "Seis virtudes, vinte e quatro forças",
  },
  {
    kicker: '5.2', title: "Resiliência e crescimento pós-traumático", sub: "o que acontece depois da adversidade",
    body: `
      <p class="lede">Depois de uma perda ou de um trauma, a maioria das pessoas não desmorona. <b>Resiliência</b> é a capacidade de lidar com o estresse e a adversidade e de se recuperar deles.</p>
      <p>A figura mostra três cursos ilustrativos do funcionamento cotidiano após um evento adverso:</p>
      <ul>
        <li><b>${rb.name}</b> (vermelho): uma queda breve, depois funcionamento estável. Estudos sobre luto e trauma, em especial os de George Bonanno, mostram que é o padrão mais comum.</li>
        <li><b>${rc.name}</b>: uma queda profunda, depois um retorno lento ao ponto de partida.</li>
        <li><b>${rg.name}</b> (azul): depois da luta, o funcionamento termina acima do ponto de partida. Richard Tedeschi e Lawrence Calhoun deram o nome: a mudança positiva que vem de lutar contra uma crise de vida muito desafiadora, como uma apreciação mais profunda da vida, relações mais próximas, uma sensação de força pessoal, novas possibilidades ou mudança espiritual.</li>
      </ul>
      <p>A resiliência é comum, não um dom raro. Ela é construída com coisas que as páginas anteriores nomearam: apoio social, sensação de controle, otimismo, enfrentamento focado no problema onde a mudança é possível e forças de caráter como esperança e perseverança.</p>`,
    cam: { target: [ST.bounce - 0.6, 3.0, 0], az: -6, el: 6, dist: 44 }, lit: 'resilience', look: {}, scene: 'bounce',
    fig: "Curvar-se, não quebrar",
  },
  {
    kicker: '5.3', title: "O que é um transtorno psicológico?", sub: "desviante, angustiante, disfuncional; o DSM-5-TR",
    body: `
      <p class="lede">Um <b>transtorno psicológico</b> é uma síndrome marcada por uma perturbação clinicamente significativa nos pensamentos, nas emoções ou no comportamento de uma pessoa.</p>
      <p>Três perguntas ajudam a decidir se um comportamento é um transtorno:</p>
      <ul>
        <li><b>Desviante</b>: ele difere das normas da cultura da pessoa? As normas variam entre culturas e ao longo do tempo, então o desvio sozinho não basta.</li>
        <li><b>Angustiante</b>: causa à pessoa (ou aos outros) sofrimento significativo?</li>
        <li><b>Disfuncional</b> (desadaptativo): interfere na vida diária, como o trabalho, a escola ou os relacionamentos?</li>
      </ul>
      <p>Nos Estados Unidos, os clínicos fazem o diagnóstico com o <b>${M.DSM.ed}</b> (o <i>Manual Diagnóstico e Estatístico de Transtornos Mentais</i>, quinta edição, texto revisado), publicado pela ${M.DSM.by} em ${M.DSM.year}. Ele descreve cada transtorno por seus sintomas e sua duração; para a maioria dos transtornos, não nomeia causas. Diagnosticar exige formação especializada e instrumentos diagnósticos baseados em evidências, e os dois manuais são atualizados regularmente à medida que a pesquisa e a prática avançam. Internacionalmente, a <b>${M.DSM.icd}</b> da ${M.DSM.icdBy} cumpre o mesmo papel. Um diagnóstico só é útil se for <b>fidedigno</b> (os clínicos concordam) e <b>válido</b> (prevê o curso e o tratamento que ajuda).</p>
      <p>A figura organiza na estante os dez capítulos do manual que esta unidade cobre:</p>
      ${cats}
      <p>Os rótulos ajudam os clínicos a se comunicar, planejar o tratamento e fazer pesquisa. Também podem estigmatizar e moldar o modo como os outros veem uma pessoa; se um diagnóstico ajuda ou prejudica depende do transtorno, da pessoa e das normas culturais, do estigma, do racismo, do sexismo, do etarismo e da discriminação. Use linguagem centrada na pessoa: uma pessoa <i>com</i> esquizofrenia, não ‘um esquizofrênico’.</p>`,
    cam: { target: [ST.shelf, 2.4, 0], az: -10, el: 12, dist: 58 }, lit: 'volumes', look: {}, scene: 'shelf',
    fig: "As categorias do manual",
  },
  {
    kicker: '5.3', title: "Explicando os transtornos", sub: "perspectivas, o modelo biopsicossocial, diátese–estresse",
    body: `
      <p class="lede">Cada perspectiva da psicologia oferece sua própria explicação do transtorno e seu próprio lugar para intervir.</p>
      ${tbl(['perspective', "um transtorno vem de"], [
        ["Biológica", "genes, estrutura do cérebro, neurotransmissores, hormônios"],
        ["Psicodinâmica", "conflitos inconscientes, muitas vezes da infância"],
        ["Comportamental", "aprendizagem: condicionamento e reforço"],
        ["Cognitiva", "pensamentos e crenças desadaptativos"],
        ["Humanista", "crescimento bloqueado: falta de apoio social, incapacidade de realizar o próprio potencial, incongruência entre o self e a experiência"],
        ["Evolucionista", "comportamentos e processos mentais que reduzem a chance de sobrevivência"],
        ["Sociocultural", "cultura, pobreza, família, discriminação"],
      ])}
      <p>A visão atual as combina. A maioria dos psicólogos adota uma abordagem <b>eclética</b>, usando mais de uma perspectiva para diagnosticar e tratar. O <b>modelo biopsicossocial</b> sustenta que fatores biológicos, psicológicos e sociais-culturais interagem para produzir um transtorno. O <b>modelo diátese–estresse</b> descreve como: uma <b>diátese</b> (uma predisposição, como genes ou experiência precoce) torna a pessoa vulnerável, e o transtorno aparece quando se soma <b>estresse</b> suficiente.</p>
      <p>Na figura (unidades hipotéticas), quatro pessoas trazem diáteses de ${M.DIATH.join(', ')}, e o mesmo estresse sobe para todas até ${M.STRESS_MAX}. O transtorno aparece em ${M.THRESH}. A pessoa mais vulnerável cruza o limite com um estresse de ${crossAt[3]}, a seguinte com ${crossAt[2]}, a seguinte com ${crossAt[1]}; a menos vulnerável nunca o cruza, porque precisaria de ${crossAt[0]}.</p>
      <p>É por isso que gêmeos idênticos podem diferir: os mesmos genes, estresse diferente. É também por isso que o mesmo estresse afeta tão diferentemente as pessoas.</p>`,
    cam: { target: [ST.ds, 2.4, 0], az: -10, el: 12, dist: 44 }, lit: 'diathesis', look: {}, scene: 'ds',
    fig: "Vulnerabilidade mais estresse",
  },
  {
    kicker: '5.4', title: "Transtornos do neurodesenvolvimento e do espectro da esquizofrenia", sub: "TDAH, transtorno do espectro autista, esquizofrenia",
    body: `
      <p class="lede">Os <b>transtornos do neurodesenvolvimento</b> começam na infância, à medida que o cérebro se desenvolve.</p>
      <ul>
        <li><b>Transtorno de déficit de atenção/hiperatividade (TDAH)</b>: um padrão persistente de desatenção e/ou hiperatividade–impulsividade que interfere no funcionamento, com vários sintomas presentes antes dos 12 anos e em mais de um ambiente (em casa e na escola, por exemplo).</li>
        <li><b>Transtorno do espectro autista (TEA)</b>: dificuldades persistentes na comunicação e na interação sociais, junto com padrões restritos e repetitivos de comportamento, interesses ou atividades. ‘Espectro’: a gravidade e o apoio necessário variam muito.</li>
      </ul>
      <p>A <b>esquizofrenia</b> é um transtorno psicótico: uma perda de contato com a realidade. O DSM-5-TR exige dois ou mais de cinco sintomas durante uma parte significativa de um mês (pelo menos um dos três primeiros), com sinais que duram pelo menos seis meses:</p>
      <ul>
        <li><b>Sintomas positivos</b> (algo acrescentado): <b>delírios</b> (crenças falsas, como de perseguição ou de grandeza), <b>alucinações</b> (percepções falsas, mais comumente ouvir vozes) e <b>fala desorganizada</b> (salada de palavras).</li>
        <li>Comportamento amplamente desorganizado ou <b>catatônico</b>: a catatonia pode ser excitação, movimento sem propósito (um sintoma positivo), ou estupor, ausência de movimento (um sintoma negativo).</li>
        <li><b>Sintomas negativos</b> (algo que falta): <b>afeto embotado</b>, fala reduzida, perda de motivação.</li>
      </ul>
      <p>A esquizofrenia pode ser aguda (súbita, muitas vezes após estresse) ou crônica (desenvolvendo-se lentamente e persistindo). As causas são biológicas e ambientais juntas. O risco aumenta com o parentesco genético com alguém com esquizofrenia e com a exposição pré-natal a um vírus; exames de imagem do cérebro de muitos pacientes mostram ventrículos cheios de líquido aumentados. A <b>hipótese da dopamina</b> liga os sintomas positivos à sinalização hiperativa da dopamina: a sinapse da figura, onde a dopamina (vermelho) atravessa até os receptores e é recaptada. Drogas que bloqueiam os receptores de dopamina reduzem os sintomas positivos.</p>`,
    cam: { target: [ST.synapse - 0.6, 3.4, 0], az: -10, el: 8, dist: 34 }, lit: 'nt', look: { ssri: 0 }, scene: 'synapse',
    fig: "Uma sinapse de dopamina",
  },
  {
    kicker: '5.4', title: "Transtornos depressivos e bipolares", sub: "depressão maior, depressão persistente, bipolar I e II",
    body: `
      <p class="lede">Os transtornos do humor são perturbações duradouras da emoção. A figura mostra cursos ilustrativos ao longo de dois anos em comparação com uma faixa típica (azul).</p>
      <ul>
        <li><b>Transtorno depressivo maior</b>: cinco ou mais de nove sintomas durante pelo menos duas semanas, quase todos os dias, incluindo humor deprimido ou perda de interesse ou prazer (anedonia). Os outros: mudanças no sono, no apetite ou no peso; fadiga; sentimentos de inutilidade ou culpa; dificuldade de concentração; pensamentos de morte ou suicídio.</li>
        <li><b>Transtorno depressivo persistente</b>: humor deprimido na maior parte do dia, na maioria dos dias, por pelo menos dois anos (um ano em crianças e adolescentes). Mais leve, porém mais longo.</li>
        <li><b>Transtorno bipolar I</b>: pelo menos um <b>episódio maníaco</b>, uma semana ou mais de humor e energia anormalmente elevados ou irritáveis, com grandiosidade, pouca necessidade de sono, pensamentos acelerados, fala pressionada e comportamento de risco. A maioria das pessoas com ele também tem episódios depressivos.</li>
        <li><b>Transtorno bipolar II</b>: pelo menos um episódio <b>hipomaníaco</b> (mais leve, de pelo menos quatro dias) e pelo menos um episódio depressivo maior, mas nunca um episódio maníaco completo.</li>
      </ul>
      <p>Explicações: <b>biológicas</b> (risco genético, especialmente forte no transtorno bipolar; baixa atividade de serotonina e norepinefrina na depressão); <b>cognitivas</b> (a <b>desesperança aprendida</b> de Seligman, um <b>estilo explicativo pessimista</b> que atribui os eventos ruins a causas estáveis, globais e internas, e a <b>ruminação</b>); <b>sociais</b> (perda e estresse, uma diátese encontrando o estresse).</p>
      <p>A depressão aumenta o risco de suicídio. Nos Estados Unidos, qualquer pessoa pode ligar ou enviar uma mensagem para o <b>988</b>, o Suicide &amp; Crisis Lifeline.</p>`,
    cam: { target: [ST.mood + 0.4, 3.9, 0], az: -6, el: 6, dist: 44 }, lit: 'mdd', look: {}, scene: 'mood',
    fig: "Episódios em relação à faixa típica",
  },
  {
    kicker: '5.4', title: "Transtornos de ansiedade e obsessivo-compulsivos", sub: "o medo que sobrevive à sua utilidade e por que a esquiva o mantém",
    body: `
      <p class="lede">A ansiedade é útil no perigo. Num transtorno de ansiedade ela é excessiva, persistente e desproporcional à ameaça real.</p>
      <ul>
        <li><b>Fobia específica</b>: medo intenso e irracional de um objeto ou situação em particular (alturas, aranhas, voar), geralmente durando seis meses ou mais.</li>
        <li><b>Transtorno de ansiedade social</b>: medo intenso de situações sociais em que se pode ser observado e julgado. No Japão, o <b>taijin kyofusho</b> é uma forma ligada à cultura: medo de que os outros julguem o corpo da pessoa indesejável, ofensivo ou desagradável.</li>
        <li><b>Transtorno de pânico</b>: <b>ataques de pânico</b> inesperados e recorrentes (surtos de medo intenso que atingem o pico em minutos: coração disparado, falta de ar, sensação de catástrofe iminente), seguidos por um mês ou mais de preocupação com novos ataques. O pânico pode assumir formas ligadas à cultura, como o <b>ataque de nervios</b>, vivido principalmente por pessoas de origem caribenha ou ibérica.</li>
        <li><b>Agorafobia</b>: medo e evitação de situações em que a fuga pode ser difícil ou a ajuda indisponível, como multidões ou transporte público.</li>
        <li><b>Transtorno de ansiedade generalizada (TAG)</b>: preocupação excessiva e difícil de controlar com muitas coisas, na maioria dos dias, por pelo menos seis meses.</li>
      </ul>
      <p>O <b>transtorno obsessivo-compulsivo (TOC)</b> agora tem seu próprio capítulo: <b>obsessões</b> (pensamentos indesejados e intrusivos, como de contaminação) e/ou <b>compulsões</b> (comportamentos ou atos mentais repetidos, como lavar as mãos ou verificar, feitos para reduzir a ansiedade), que tomam muito tempo ou causam sofrimento. Transtornos relacionados incluem o <b>transtorno de acumulação</b> e o transtorno dismórfico corporal.</p>
      <p>A explicação da <b>aprendizagem</b> combina com a figura (avaliações hipotéticas). O medo pode ser adquirido por condicionamento clássico; a fuga então o mantém. Sair da situação temida traz alívio rápido (vermelho): <b>reforço negativo</b>, que torna a evitação mais provável da próxima vez, de modo que a pessoa nunca aprende que o medo teria diminuído. Ficar (azul) mostra que diminui. A biologia acrescenta uma predisposição: uma amígdala hiper-reativa e um risco genético.</p>`,
    cam: { target: [ST.anxiety - 0.8, 3.2, 0], az: -6, el: 6, dist: 42 }, lit: 'escape', look: { expo: 0 }, scene: 'anxiety',
    fig: "A fuga mantém o medo",
  },
  {
    kicker: '5.4', title: "Transtornos de trauma, dissociativos e alimentares", sub: "TEPT, transtorno dissociativo de identidade, anorexia e bulimia",
    body: `
      <p class="lede">Mais três capítulos do manual: transtornos que seguem um trauma, transtornos de memória e identidade e transtornos alimentares.</p>
      <p><b>Transtornos relacionados a trauma e a estressores.</b> O <b>transtorno de estresse pós-traumático (TEPT)</b> segue a exposição a morte real ou ameaçada, lesão grave ou violência sexual. Por mais de um mês: <b>intrusão</b> (flashbacks, pesadelos), <b>evitação</b> de lembretes, <b>alterações negativas de pensamentos e humor</b> e <b>alterações de ativação e reatividade</b> (hipervigilância, resposta de sobressalto exagerada, insônia, irritabilidade ou hostilidade), muitas vezes com distanciamento emocional. Sintomas que duram de três dias a um mês são o <b>transtorno de estresse agudo</b>. O DSM-5-TR acrescentou o <b>transtorno do luto prolongado</b> a este capítulo.</p>
      <p>Os <b>transtornos dissociativos</b> perturbam as funções normalmente integradas da consciência, da memória e da identidade.</p>
      <ul>
        <li><b>Amnésia dissociativa</b>: incapacidade de recordar informações pessoais importantes, geralmente sobre um trauma, além do esquecimento comum; às vezes com <b>fuga dissociativa</b>, viagem repentina para longe de casa com perda de identidade.</li>
        <li><b>Transtorno dissociativo de identidade (TDI)</b>, antes chamado transtorno de personalidade múltipla: dois ou mais estados de personalidade distintos, com lacunas recorrentes de memória. É raro, muitas vezes ligado a trauma grave na infância, e seu diagnóstico é debatido.</li>
      </ul>
      <p><b>Transtornos alimentares.</b></p>
      <ul>
        <li><b>Anorexia nervosa</b>: restringir a comida até um peso corporal significativamente baixo, com medo intenso de ganhar peso e imagem corporal distorcida. Tem a maior taxa de mortalidade entre esses transtornos.</li>
        <li><b>Bulimia nervosa</b>: <b>compulsão alimentar</b> repetida seguida de comportamento compensatório (vômito, laxantes, jejum, exercício excessivo), pelo menos uma vez por semana durante três meses.</li>
        <li><b>Transtorno de compulsão alimentar</b>: compulsões repetidas com sofrimento, pelo menos uma vez por semana durante três meses, <i>sem</i> comportamento compensatório regular.</li>
      </ul>`,
    cam: { target: [ST.shelf, 2.6, 0], az: 12, el: 10, dist: 58 }, lit: 'volumes', look: {}, scene: 'shelf',
    fig: "Trauma, dissociação, alimentação",
  },
  {
    kicker: '5.4', title: "Transtornos da personalidade", sub: "dez padrões duradouros, em três grupos",
    body: `
      <p class="lede">Um <b>transtorno da personalidade</b> é um padrão duradouro e inflexível de pensar, sentir e se relacionar com os outros que se desvia das expectativas culturais, começa até a adolescência ou o início da vida adulta e causa sofrimento ou prejuízo.</p>
      <p>O DSM-5-TR agrupa seus ${M.PDS.length} transtornos da personalidade em ${M.CLUSTERS.length} grupos. A figura ilumina cada um em sequência:</p>
      ${pds}
      <p>Dois recebem mais atenção. O <b>transtorno da personalidade antissocial</b> só é diagnosticado aos 18 anos ou mais, com evidência de transtorno de conduta antes dos 15: um desrespeito duradouro pelos direitos dos outros, engano, impulsividade, agressividade e falta de remorso. Estudos de pessoas com traços antissociais os associam a baixa excitação (menos medo diante de ameaças) e a atividade reduzida nos lobos frontais, que ajudam a controlar os impulsos.</p>
      <p>O <b>transtorno da personalidade borderline</b>: instabilidade das relações, da autoimagem e das emoções, medo intenso de abandono, impulsividade e, muitas vezes, autolesão. A terapia comportamental dialética foi criada para tratá-lo (página 5.5).</p>`,
    cam: { target: [ST.clusters, 2.4, 0], az: -8, el: 12, dist: 52 }, lit: 'clusterB', look: {}, scene: 'clusters',
    fig: "Estranhos, dramáticos, ansiosos",
  },
  {
    kicker: '5.5', title: "Terapias de insight", sub: "terapia psicodinâmica e humanista",
    body: `
      <p class="lede">A <b>psicoterapia</b> trata transtornos com técnicas psicológicas: um terapeuta treinado e um cliente, conversando. As <b>terapias de insight</b> buscam melhorar o funcionamento aumentando a consciência do cliente sobre motivos e sentimentos subjacentes.</p>
      <p>A <b>terapia psicodinâmica</b>, descendente da <b>psicanálise</b> de Sigmund Freud, trabalha para trazer conflitos inconscientes à consciência:</p>
      <ul>
        <li><b>Associação livre</b>: o cliente diz o que lhe vier à cabeça, por mais trivial ou embaraçoso que seja.</li>
        <li><b>Resistência</b>: o bloqueio de material carregado de ansiedade (mudar de assunto, esquecer uma consulta), que o terapeuta anota.</li>
        <li><b>Interpretação</b>: o terapeuta sugere o significado de sonhos, resistências e outros comportamentos.</li>
        <li><b>Transferência</b>: o cliente dirige ao terapeuta sentimentos de outras relações, como a com um dos pais.</li>
      </ul>
      <p>A terapia psicodinâmica moderna é mais breve e face a face, centrada nas relações atuais e em padrões que se repetem.</p>
      <p>A <b>terapia humanista</b> visa ao crescimento e à autoaceitação. A terapia <b>centrada na pessoa</b> (centrada no cliente) de Carl Rogers é <b>não diretiva</b>: o cliente conduz, e o terapeuta oferece três condições:</p>
      <ul>
        <li><b>Autenticidade</b>: ser aberto e honesto, sem se esconder atrás de uma fachada profissional.</li>
        <li><b>Consideração positiva incondicional</b>: aceitar o cliente sem julgamento.</li>
        <li><b>Empatia</b>: compreender os sentimentos do cliente por dentro.</li>
      </ul>
      <p>Seu método é a <b>escuta ativa</b>: ecoar, reformular e esclarecer o que o cliente diz, como na figura, em que as palavras do cliente (vermelho) voltam como o reflexo do terapeuta (azul).</p>`,
    cam: { target: [ST.talk, 2.0, 0], az: -8, el: 10, dist: 30 }, lit: 'reflect', look: {}, scene: 'talk',
    fig: "Escuta ativa",
  },
  {
    kicker: '5.5', title: "Terapias comportamentais", sub: "exposição, condicionamento aversivo, economias de fichas",
    body: `
      <p class="lede">As terapias comportamentais tratam o próprio comportamento, aplicando os princípios da aprendizagem. Não procuram causas ocultas.</p>
      <p>As <b>técnicas de condicionamento clássico</b> substituem uma resposta indesejada por uma nova (<b>contracondicionamento</b>). Mary Cover Jones (1924) aliviou o medo de coelhos de um menino aproximando aos poucos um coelho enquanto ele comia.</p>
      <ul>
        <li>As <b>terapias de exposição</b> expõem as pessoas, na imaginação, em realidade virtual ou na vida real (in vivo), ao que temem e evitam. Na figura (avaliações hipotéticas), ficar deixa a ansiedade subir e cair por conta própria (azul): <b>habituação</b>. Cada sessão começa mais baixo (${M.SESSIONS.join(', then ')}); escapar (vermelho) não teria ensinado nada.</li>
        <li>A <b>dessensibilização sistemática</b> (Joseph Wolpe): o cliente aprende relaxamento profundo, monta uma <b>hierarquia de ansiedade</b> das situações menos às mais temidas e a sobe passo a passo enquanto relaxado. Não se pode estar relaxado e ansioso ao mesmo tempo.</li>
        <li><b>Inundação</b> (flooding): exposição intensa à situação temida de uma só vez, até o medo diminuir.</li>
        <li>O <b>condicionamento aversivo</b> pareia um comportamento indesejado com um estado desagradável: uma droga que causa náusea quando se bebe álcool, um esmalte amargo nas unhas roídas.</li>
      </ul>
      <p>As <b>técnicas de condicionamento operante</b> mudam as consequências. Numa <b>economia de fichas</b>, o comportamento desejado rende fichas que podem ser trocadas por privilégios ou guloseimas; é usada em hospitais, escolas e lares. A <b>análise do comportamento aplicada</b> aplica os princípios do condicionamento a transtornos mentais e deficiências do desenvolvimento; as terapias de exposição, as terapias de aversão e as economias de fichas a utilizam, e ela serve para ensinar habilidades, por exemplo a crianças com transtorno do espectro autista.</p>
      <p>O <b>biofeedback</b> também usa condicionamento: um monitor mostra ao cliente um sinal do corpo, como a frequência cardíaca ou a tensão muscular, para que ele aprenda a regular a atividade simpática e parassimpática que alimenta a ansiedade ou a depressão.</p>`,
    cam: { target: [ST.anxiety - 0.8, 3.2, 0], az: 6, el: 6, dist: 42 }, lit: 'exposure', look: { expo: 1 }, scene: 'anxiety',
    fig: "Exposição: ficar até cair",
  },
  {
    kicker: '5.5', title: "Terapias cognitivas", sub: "TREC, terapia cognitiva, TCC e TCD",
    body: `
      <p class="lede">As terapias cognitivas partem do princípio de que os pensamentos moldam sentimentos e comportamento, então mudar o pensamento muda como nos sentimos e agimos.</p>
      <p>A <b>terapia comportamental racional-emotiva (REBT)</b>, de Albert Ellis, é confrontadora. Seu modelo <b>ABC</b>: um <b>evento ativador</b> (A) não causa diretamente a <b>consequência</b> emocional (C); a <b>crença</b> (B) sobre ele é que causa. O terapeuta <b>contesta</b> (D, de dispute) vigorosamente as crenças irracionais, muitas vezes ‘tenho que’ e ‘devo’. A figura dá um exemplo ilustrativo: depois de ‘${M.ABC.A}’, a crença ‘${M.ABC.B0}’ leva a ‘${M.ABC.C0}’; contestada e substituída por ‘${M.ABC.B1}’, leva a ‘${M.ABC.C1}’.</p>
      <p>A <b>terapia cognitiva</b>, de Aaron Beck, é mais suave: terapeuta e cliente testam pensamentos automáticos negativos contra as evidências, como cientistas, e os substituem por outros mais precisos (<b>reestruturação cognitiva</b>). Beck descreveu a <b>tríade cognitiva</b> da depressão (visões negativas de si, do mundo e do futuro) e as <b>distorções cognitivas</b>: catastrofização, supergeneralização, pensamento tudo-ou-nada.</p>
      <p>A <b>terapia cognitivo-comportamental (TCC)</b> combina as duas abordagens: mudar o pensamento autodestrutivo <i>e</i> praticar novos comportamentos, com tarefas de casa entre as sessões. Está entre os tratamentos mais bem apoiados para depressão e transtornos de ansiedade.</p>
      <p>A <b>terapia comportamental dialética (DBT)</b>, desenvolvida por Marsha Linehan para o transtorno de personalidade borderline e a automutilação, equilibra aceitação e mudança. Ensina atenção plena, tolerância ao sofrimento, regulação emocional e habilidades interpessoais, em sessões individuais e em grupo.</p>`,
    cam: { target: [ST.abc + 0.4, 2.0, 0], az: -6, el: 10, dist: 56 }, lit: 'abcB', look: {}, scene: 'abc',
    fig: "Contestando a crença",
  },
  {
    kicker: '5.5', title: "Terapias biomédicas", sub: "medicamentos, estimulação cerebral e psicocirurgia",
    body: `
      <p class="lede">As <b>terapias biomédicas</b> alteram diretamente a química ou o funcionamento do cérebro. A <b>psicofarmacologia</b>, o estudo dos efeitos das drogas sobre a mente e o comportamento, fez da terapia medicamentosa o tratamento biomédico mais usado.</p>
      ${tbl(['class', "usada para", "como funciona"], [
        ["Antipsicóticos", "esquizofrenia, psicose", "bloqueiam os receptores de dopamina"],
        ["Antidepressivos (ISRS)", "depressão, ansiedade, TOC", "bloqueiam a recaptação de serotonina"],
        ["Ansiolíticos (benzodiazepínicos)", "ansiedade, pânico", "aumentam o efeito do GABA"],
        ["Estabilizadores do humor (lítio)", "transtorno bipolar", "equilibram as oscilações de humor"],
        ["Estimulantes", 'ADHD', "aumentam a atividade de dopamina e norepinefrina"],
      ])}
      <p>Na figura, um <b>ISRS</b> (inibidor seletivo da recaptação de serotonina, como a fluoxetina) bloqueia os transportadores (azul), de modo que a serotonina (vermelho) fica mais tempo na sinapse. Os antidepressivos levam semanas para atingir o efeito total.</p>
      <p>Toda classe tem custos. Os antipsicóticos de primeira geração (clorpromazina, haloperidol) podem causar <b>discinesia tardia</b>, movimentos involuntários do rosto e da língua; os de segunda geração (atípicos), como clozapina e risperidona, trazem outros riscos, como ganho de peso. Os benzodiazepínicos podem causar dependência. Os estudos de drogas usam delineamentos <b>duplo-cegos</b> e <b>controlados por placebo</b> porque as expectativas sozinhas melhoram os sintomas.</p>
      <p><b>Estimulação cerebral.</b> A <b>eletroconvulsoterapia (ECT)</b> passa uma corrente breve pelo cérebro do paciente anestesiado, causando uma convulsão controlada; pode ajudar na depressão grave que não respondeu a drogas, ao custo de alguma perda de memória. A <b>estimulação magnética transcraniana repetitiva (EMTr)</b> usa pulsos magnéticos através do couro cabeludo, sem anestesia nem convulsão.</p>
      <p>A <b>psicocirurgia</b> remove ou destrói tecido cerebral (lesão). A <b>lobotomia</b>, que cortava conexões com os lobos frontais, foi muito usada em meados dos anos 1900 e hoje foi abandonada; a cirurgia é um recurso raro e de último caso.</p>`,
    cam: { target: [ST.synapse, 3.4, 0], az: 8, el: 8, dist: 34 }, lit: 'ssri', look: { ssri: 1 }, scene: 'synapse',
    fig: "Um ISRS bloqueia a recaptação",
  },
  {
    kicker: '5.5', title: "A terapia funciona?", sub: "metanálise, prática baseada em evidências e a quem ela chega",
    body: `
      <p class="lede">As impressões de clientes e terapeutas podem enganar: as pessoas muitas vezes buscam terapia num momento ruim e melhorariam um pouco de qualquer jeito (<b>regressão à média</b>), e esperar ajuda ajuda (o <b>efeito placebo</b>). Só estudos controlados podem dizer.</p>
      <p>Mary Lee Smith e Gene Glass (${M.SG.year}) combinaram ${M.SG.studies} estudos controlados numa <b>metanálise</b>, um resumo estatístico dos resultados de muitos estudos. Seu <b>tamanho de efeito</b> médio foi ${M.SG.d}: o resultado médio do grupo tratado foi ${M.SG.d} desvios padrão melhor que o do grupo não tratado. Na figura, a distribuição dos tratados (vermelho) se desloca nessa medida, e o cliente tratado médio está melhor do que ${M.SG_PCT}% dos clientes não tratados (azul).</p>
      <p>Pesquisas posteriores refinaram isso:</p>
      <ul>
        <li>A <b>prática baseada em evidências</b> combina a melhor pesquisa, a perícia do clínico e as características, a cultura e as preferências do cliente.</li>
        <li>Algumas terapias se ajustam melhor a certos transtornos: exposição para fobias e TEPT, TCC para depressão e ansiedade, DBT para o transtorno de personalidade borderline.</li>
        <li>Entre as abordagens, uma forte <b>aliança terapêutica</b> (confiança e objetivos compartilhados entre cliente e terapeuta) prevê melhores resultados.</li>
        <li>Muitos terapeutas são <b>ecléticos</b>, combinando técnicas de várias abordagens.</li>
        <li>A <b>terapia individual</b> é um cliente com um terapeuta: privada e ajustada àquela pessoa. A <b>terapia de grupo</b> trata vários clientes ao mesmo tempo: custa menos por cliente, e os membros descobrem que outros compartilham seus problemas e dão apoio e retorno uns aos outros. A <b>terapia familiar</b> trata a família como um sistema.</li>
        <li><b>Humildade cultural</b>: os terapeutas se mantêm atentos às suas próprias suposições culturais e aprendem as do cliente, porque valores, formas de expressar sofrimento e expectativas sobre a terapia diferem.</li>
      </ul>
      <p><b>Ética.</b> Os psicólogos que tratam clientes seguem os princípios éticos da APA, incluindo a não maleficência (não causar dano), a fidelidade, a integridade e o respeito pelos direitos e pela dignidade das pessoas.</p>
      <p><b>Onde o tratamento acontece.</b> À medida que as drogas psicotrópicas passaram a ser mais usadas e eficazes, hospitais e asilos <b>desinstitucionalizaram</b> um número enorme de pessoas no fim do século 20. O tratamento agora é em grande parte descentralizado, muitas vezes combinando medicação e psicoterapia.</p>
      <p>A <b>hipnose</b> mostrou eficácia no tratamento da dor e da ansiedade. A pesquisa não apoia seu uso para recuperar memórias precisas ou para fazer as pessoas regredirem a uma idade anterior.</p>`,
    cam: { target: [ST.outcome, 2.6, 0], az: -6, el: 6, dist: 38 }, lit: 'treated', look: {}, scene: 'outcome',
    fig: "Um tamanho de efeito de 0.68",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const gasT = s => M.gasT(M.U(s, 'gas'));
const phaseNow = s => { const p = M.phaseAt(gasT(s)); return p ? p.name : "antes do estressor"; };
const dsSt = s => M.stressAt(M.U(s, 'ds'));
const cat = s => M.CATS[M.catAt(s).k];
const pd = s => M.PDS[M.pdAt(s).k];
const cnt = s => Math.min(Math.floor(M.strengthCount(M.U(s, 'strengths'))), M.N_STRENGTHS);
export const PLATES = {
  gascurve: { text: "Resistência ao estresse na síndrome geral de adaptação: uma forma ilustrativa das três fases de Selye.", facts: s => [['stage', phaseNow(s)], ['resistance', M.gasR(gasT(s)) > M.GAS.normal + 0.05 ? "acima do normal" : M.gasR(gasT(s)) < M.GAS.normal - 0.05 ? "abaixo do normal" : 'normal']] },
  normal: { text: "O nível de resistência antes de o estressor começar.", facts: () => [["acima dele", "a fase de resistência"], ["abaixo dele", "a queda do alarme e a exaustão"]] },
  stressor: { text: "Um estressor que começa e continua: Selye expôs animais a frio, lesões, toxinas e outros estressores prolongados.", facts: () => [['response', "as mesmas três fases, seja qual for o estressor"]] },
  phases: { text: "As três fases da síndrome geral de adaptação.", facts: () => M.PHASES.map(p => [p.name.toLowerCase(), p.text]) },
  stressfloor: { text: "Três tipos de estressor, do raro e compartilhado ao pequeno e diário.", facts: () => [['catastrophes', "desastres, guerras"], ["mudanças de vida", "mortes, divórcios, mudanças de casa"], ["aborrecimentos diários", "incômodos do dia a dia"]] },
  stressed: { text: "Uma pessoa sob cada tipo de carga. O quanto isso é estressante depende também da avaliação: ameaça ou desafio.", facts: () => [['appraisal', "Lazarus"]] },
  catastrophe: { text: "Uma catástrofe: um evento de grande escala e imprevisível, vivido por muitos, como um terremoto ou uma guerra.", facts: () => [['examples', "terremotos, furacões, guerras"]] },
  lifechanges: { text: "Mudanças significativas de vida, empilhadas por suas unidades de mudança de vida na Escala de Reajustamento Social de Holmes e Rahe. Azul: uma mudança positiva, ainda assim um estressor.", facts: () => M.LIFE.map(i => [M.SRRS[i].ev.toLowerCase(), `${M.SRRS[i].lcu} units`]) },
  hassles: { text: "Aborrecimentos diários: cada um pequeno, mas eles se acumulam.", facts: () => [['examples', M.HASSLES.slice(0, 4).join(', ')]] },
  copestress: { text: "O mesmo estressor em cada faixa: uma prova na semana que vem.", facts: s => [['now', M.copeU(M.U(s, 'coping')).act > 0.5 ? 'coping' : "estresse subindo"]] },
  gauge: { text: "Sofrimento: com que intensidade cada pessoa reage (ilustrativo). Cada resposta de enfrentamento o reduz.", facts: s => [['level', `${Math.round(100 * M.distress(M.U(s, 'coping')))}% do pico`]] },
  problem: { text: "O enfrentamento focado no problema muda o próprio estressor; é melhor quando a situação pode ser controlada.", facts: () => [['example', M.COPE[0].ex]] },
  emotion: { text: "O enfrentamento focado na emoção muda a reação; é melhor quando o estressor não pode ser mudado.", facts: () => [['example', M.COPE[1].ex]] },
  tend: { text: "Cuidar e criar laços: proteger os outros e buscar apoio (Taylor e colaboradores, 2000), ligado à ocitocina.", facts: () => [['example', M.COPE[2].ex]] },
  virtues: { text: "Seis virtudes valorizadas em todas as culturas, na classificação VIA de Peterson e Seligman (2004).", facts: () => M.VIRTUES.map(v => [v.name.toLowerCase(), `${v.strengths.length} strengths`]) },
  strength: { text: "Forças de caráter, cada uma sob a sua virtude. A gratidão (azul) é uma força da transcendência.", facts: s => [['placed', `${cnt(s)} of ${M.N_STRENGTHS}`]] },
  adversity: { text: "Um evento adverso e o nível de funcionamento cotidiano antes dele.", facts: () => [['examples', "uma perda, uma doença, um trauma"]] },
  resilience: { text: "Resiliência: uma queda breve, depois funcionamento estável. O padrão mais comum após perda e trauma.", facts: () => [['shape', 'illustrative']] },
  recovery: { text: "Recuperação: uma queda profunda, depois um retorno lento ao nível inicial.", facts: () => [['shape', 'illustrative']] },
  growth: { text: "Crescimento pós-traumático: mudança positiva após lutar contra uma crise (Tedeschi e Calhoun).", facts: () => [['examples', "apreciação da vida, relações mais próximas, força pessoal"]] },
  shelf: { text: `O ${M.DSM.ed}, publicado pela ${M.DSM.by} em ${M.DSM.year}: transtornos descritos por sintomas e duração.`, facts: () => [['international', `${M.DSM.icd} (${M.DSM.icdBy})`]] },
  volumes: { text: "Os dez capítulos do manual que esta unidade cobre, destacados um de cada vez.", facts: s => [['chapter', cat(s).name], ['examples', cat(s).ex]] },
  dsfloor: { text: "Quatro pessoas, o mesmo estresse, vulnerabilidades diferentes (unidades hipotéticas).", facts: s => [['stress', dsSt(s).toFixed(1)], ["acima do limiar", `${M.crossed(dsSt(s))} of ${M.DIATH.length}`]] },
  diathesis: { text: "Diátese: uma predisposição, como genes ou experiência precoce, que torna um transtorno mais provável sob estresse.", facts: () => [['diatheses', M.DIATH.join(', ')]] },
  dsstress: { text: "Estresse do ambiente, igual para todos.", facts: s => [['stress', dsSt(s).toFixed(1)], ['maximum', `${M.STRESS_MAX}`]] },
  threshold: { text: "O limiar: quando a diátese mais o estresse o alcançam, surge um transtorno.", facts: () => [['threshold', `${M.THRESH}`]] },
  pre: { text: "O terminal do axônio do neurônio emissor: as vesículas liberam o neurotransmissor; os transportadores o recaptam (recaptação).", facts: () => [['reuptake', "recicla o neurotransmissor"]] },
  post: { text: "O neurônio receptor: o neurotransmissor ligando-se aos seus receptores transmite o sinal.", facts: () => [['antipsychotics', "bloqueiam os receptores de dopamina aqui"]] },
  nt: { text: "Moléculas de neurotransmissor atravessando a fenda sináptica.", facts: () => [["página da esquizofrenia", 'dopamine'], ["página biomédica", 'serotonin']] },
  ssri: { text: "Um inibidor seletivo da recaptação de serotonina bloqueia os transportadores, e a serotonina permanece mais tempo na sinapse.", facts: () => [['example', 'fluoxetine'], ["usada para", "depressão, ansiedade, TOC"]] },
  mddband: { text: "A faixa típica do humor cotidiano.", facts: () => [['shape', 'illustrative']] },
  mdd: { text: "Transtorno depressivo maior: episódios de depressão que duram duas semanas ou mais.", facts: () => [['criteria', "cinco ou mais de nove sintomas, por pelo menos duas semanas"]] },
  bipband: { text: "A faixa típica do humor cotidiano.", facts: () => [['shape', 'illustrative']] },
  bip: { text: "Transtorno bipolar I: pelo menos um episódio maníaco, em geral também com episódios depressivos.", facts: () => [["episódio maníaco", "pelo menos uma semana"], ["hipomaníaco (bipolar II)", "pelo menos quatro dias"]] },
  escape: { text: "Fugir da situação temida: a ansiedade cai de imediato, e o alívio reforça negativamente a esquiva.", facts: () => [['ratings', 'hypothetical']] },
  exposure: { text: "Exposição: ficar até a ansiedade cair sozinha (habituação).", facts: () => [["pico da sessão 1", `${M.SESSIONS[0]}`]] },
  sessions: { text: "As sessões de exposição seguintes começam mais baixo e caem mais rápido.", facts: () => [['peaks', M.SESSIONS.join(', ')]] },
  clusterA: { text: "Grupo A: estranho ou excêntrico.", facts: () => M.CLUSTERS[0].pds.map(([n, t]) => [n.toLowerCase(), t]) },
  clusterB: { text: "Grupo B: dramático, emocional ou instável.", facts: () => M.CLUSTERS[1].pds.map(([n, t]) => [n.toLowerCase(), t]) },
  clusterC: { text: "Grupo C: ansioso ou medroso.", facts: () => M.CLUSTERS[2].pds.map(([n, t]) => [n.toLowerCase(), t]) },
  room: { text: "Uma sessão de terapia: na terapia centrada na pessoa, face a face e conduzida pelo cliente.", facts: () => [['approach', 'nondirective']] },
  client: { text: "O cliente, que fala sobre o que for importante para ele.", facts: () => [['leads', "a sessão"]] },
  therapist: { text: "O terapeuta, oferecendo as três condições de Rogers.", facts: () => [['conditions', "autenticidade, consideração positiva incondicional, empatia"]] },
  words: { text: "O que o cliente diz.", facts: s => [['now', M.talkStep(M.U(s, 'talk'))]] },
  reflect: { text: "Escuta ativa: o terapeuta ecoa, reformula e esclarece, e assim o cliente ouve seus próprios sentimentos aceitos.", facts: s => [['now', M.talkStep(M.U(s, 'talk'))]] },
  abcA: { text: "A, o evento ativador (um exemplo ilustrativo).", facts: () => [['event', M.ABC.A]] },
  abcB: { text: "B, a crença sobre o evento: na TREC, a causa real da consequência emocional.", facts: s => [['now', M.abcU(M.U(s, 'abc')).d < 0.5 ? `irrational: ${M.ABC.B0}` : `rational: ${M.ABC.B1}`]] },
  abcC: { text: "C, a consequência emocional e comportamental.", facts: s => [['now', M.abcU(M.U(s, 'abc')).e < 0.5 ? M.ABC.C0 : M.ABC.C1]] },
  abclinks: { text: "No modelo de Ellis, A não causa C diretamente; age por meio de B.", facts: () => [['model', "A → B → C"]] },
  dispute: { text: "D, a contestação: o terapeuta desafia a crença irracional até o cliente substituí-la.", facts: () => [['therapy', "terapia racional-emotiva comportamental (Ellis)"]] },
  untreated: { text: "Clientes não tratados nos grupos de controle: os resultados se espalham em torno da média.", facts: () => [['mean', '0']] },
  treated: { text: `Clientes tratados, deslocados pelo tamanho de efeito médio de Smith e Glass em ${M.SG.studies} estudos.`, facts: s => [['shift', `${M.shiftAt(M.U(s, 'outcome')).toFixed(2)} SD`], ["no deslocamento total", `${M.SG.d} SD`]] },
  beaten: { text: "Os clientes não tratados que o cliente tratado médio supera.", facts: s => [['share', `${Math.round(100 * M.cdf(M.shiftAt(M.U(s, 'outcome'))))}%`], ["no deslocamento total", `${M.SG_PCT}%`]] },
};
