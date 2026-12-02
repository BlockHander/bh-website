// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const f1 = v => v.toFixed(1), f2 = v => v.toFixed(2), f3 = v => v.toFixed(3), pc = v => `${Math.round(v * 100)}%`, n0 = v => Math.round(v).toLocaleString('en-US');
const K = M.KNN, R = M.REG, F = M.FIT, C = M.CLU, RL = M.RL, H = M.HW, Bi = M.BIAS, Co = M.COST;
const pt = p => `(${f1(p[0])}, ${f1(p[1])})`;

export const PAGES = [
  {
    kicker: 'Chapter 11 · IB Computer Science', title: 'Machine learning', sub: 'programs that learn from examples',
    body: `
      <p class="lede">A machine learning model is not told the rule. It is shown examples, and it finds a rule that fits them well enough to use on examples it has never seen.</p>
      <p>The figure measures ${M.ALL.length} hypothetical fruit: width and height in centimeters, apples in red, pears in blue. A line starts as a guess and turns until it separates the two kinds. That line is the model; a new fruit is classified by which side it falls on.</p>
      <p>This chapter is for IB Computer Science A4.1, machine learning fundamentals (the kinds of learning, how a model is trained and tested, and the hardware it needs), and A4.4, the ethics of machine learning. The HL chapter that follows takes the algorithms apart.</p>`,
    cam: { target: [ST.title, 0.2, 0], az: -8, el: 6, dist: 28 }, lit: 'tbound', look: {}, scene: 'title',
    fig: 'A boundary learned from examples',
  },
  {
    kicker: 'A4.1 · IB Computer Science', title: 'Rules, or examples?', sub: 'what machine learning is',
    body: `
      <p class="lede"><b>Machine learning</b> (ML) is a branch of artificial intelligence in which a program improves at a task through experience: it builds a <b>model</b> from data rather than following rules a programmer wrote.</p>
      <p>The figure’s top row is a traditional program. A person writes the rule, such as “height &gt; ${M.RULE.h} cm → pear”, and the program applies it to data to produce answers. The bottom row reverses the flow: data <i>and</i> the answers for it go into a learning algorithm, and what comes out is the rule, the model.</p>
      <p>ML suits problems where the rule is too complex or too changeable to write by hand: recognizing faces or speech, filtering spam, recommending videos, spotting fraud, translating text. It is a poor fit where the rule is known and must be exact (calculating tax), where data is scarce, or where every decision must be fully explained.</p>
      <p>A model learns <b>patterns</b>, not understanding. It is only as good as the data it learned from, and it can be confidently wrong on cases unlike its examples.</p>`,
    cam: { target: [ST.rules, 0.0, 0], az: -8, el: 6, dist: 33 }, lit: 'learning', look: {}, scene: 'rules',
    fig: 'Two ways to get a rule',
  },
  {
    kicker: 'A4.1 · IB Computer Science', title: 'Features and labels', sub: 'turning things into numbers',
    body: `
      <p class="lede">Each example is described by <b>features</b> (also called attributes or inputs): measurable properties the model can use. Here there are two, width and height, so each fruit is a point in a two-dimensional <b>feature space</b>.</p>
      <p>The <b>label</b> (target, output) is the answer to be learned: apple or pear. A data set whose examples carry labels is <b>labeled</b> data.</p>
      <p>The figure takes ${M.SHOW.length} rows of the table and plots each as a point, colored by its label. Already the pattern shows: apples are wider and shorter, pears narrower and taller.</p>
      <p>Choosing features matters as much as choosing the algorithm. Color would help tell apples from pears; the day the fruit was picked would not. Real systems have many more: an image of 100 × 100 pixels in color has 100 × 100 × 3 = ${n0(100 * 100 * 3)} features, one per color value.</p>`,
    cam: { target: [ST.features - 0.7, 0.3, 0], az: -8, el: 6, dist: 34 }, lit: 'fpoints', look: {}, scene: 'features',
    fig: 'Rows become points',
  },
  {
    kicker: 'A4.1 · IB Computer Science', title: 'Training and testing', sub: 'never grade a model on its own homework',
    body: `
      <p class="lede">The data is split. The <b>training set</b> is used to build the model; the <b>test set</b> is held back and used only once, at the end, to measure how well the model does on data it has never seen.</p>
      <p>The figure keeps ${M.SPLIT.train} fruit for training and moves ${M.SPLIT.test} (${pc(M.SPLIT.share)}) aside for testing; splits of 70–80% training are common. The model, the line halfway between the mean apple and the mean pear, is built from the training set alone.</p>
      <p>On the training set it is right ${M.TRAIN_OK} times out of ${M.TRAIN.length}. On the test set it is right ${M.TEST_OK} of ${M.TEST.length}, or ${pc(M.TEST_OK / M.TEST.length)}: the ${pt(M.TEST[M.TEST_WRONG[0]])} ${M.LABEL[M.TEST[M.TEST_WRONG[0]][2]]} sits on the wrong side. The test score is the honest one, the estimate of how it will do in use.</p>
      <p>Testing on training data flatters a model: it may have memorized those examples. Many projects also keep a third <b>validation set</b>, used to tune settings (such as <i>k</i> on the next page) without touching the test set.</p>`,
    cam: { target: [ST.split + 0.8, 0.3, 0], az: -8, el: 6, dist: 30 }, lit: 'stest', look: {}, scene: 'split',
    fig: 'A held-back test set',
  },
  {
    kicker: 'A4.1 · IB Computer Science', title: 'Supervised learning: classifying', sub: 'k-nearest neighbors',
    body: `
      <p class="lede">In <b>supervised learning</b> the model learns from labeled examples. When the label is a category (apple or pear, spam or not) the task is <b>classification</b>.</p>
      <p>One simple classifier is <b>k-nearest neighbors</b> (k-NN). To classify a new example, find the <i>k</i> training examples nearest to it in feature space and take a vote. The new fruit in the figure is ${K.q[0]} × ${K.q[1]} cm. Its distances to its nearest neighbors, by Pythagoras (√(Δwidth² + Δheight²)):</p>
      <table class="data"><tr><th>neighbor</th><th>size</th><th>label</th><th>distance</th></tr>${K.d.slice(0, 5).map((n, j) => `<tr><td>${j + 1}</td><td>${pt(M.TRAIN[n.i])}</td><td>${M.LABEL[n.c]}</td><td>${f2(n.d)}</td></tr>`).join('')}</table>
      <p>With <i>k</i> = ${K.k} the vote is ${K.vote.v[0]} apple to ${K.vote.v[1]} pears: <b>${M.LABEL[K.vote.win]}</b>. The answer depends on <i>k</i>: with <i>k</i> = 1 it is ${M.LABEL[K.v1.win]}, with <i>k</i> = 5 ${M.LABEL[K.v5.win]} (${K.v5.v[0]} to ${K.v5.v[1]}). An odd <i>k</i> avoids ties between two classes; choosing it well is part of building the model.</p>
      <p>k-NN does no work while training, it just keeps the data, and all its work when asked: every prediction measures the distance to every training example.</p>`,
    cam: { target: [ST.knn, 0.3, 0], az: -8, el: 6, dist: 28 }, lit: 'kneigh', look: {}, scene: 'knn',
    fig: 'Three neighbors vote',
  },
  {
    kicker: 'A4.1 · IB Computer Science', title: 'Supervised learning: predicting a number', sub: 'linear regression',
    body: `
      <p class="lede">When the label is a number (a price, a temperature, a score) the task is <b>regression</b>. The simplest model is a straight line, <i>ŷ</i> = <i>a</i> + <i>bx</i>.</p>
      <p>The figure has ${R.x.length} hypothetical students: hours studied and test score. The line starts flat and turns to the slope that makes the total squared error, the sum of the squared vertical gaps (residuals) between each point and the line, as small as possible. That is <b>least squares</b>:</p>
      <p><i>b</i> = Σ(<i>x</i> − <i>x̄</i>)(<i>y</i> − <i>ȳ</i>) ÷ Σ(<i>x</i> − <i>x̄</i>)² = ${f3(R.b)}, and <i>a</i> = <i>ȳ</i> − <i>b</i><i>x̄</i> = ${f2(R.my)} − ${f3(R.b)} × ${f3(R.mx)} = ${f2(R.a)}.</p>
      <p>So score ≈ ${f1(R.a)} + ${f2(R.b)} × hours: each extra hour goes with about ${f1(R.b)} more points. The squared error falls from ${f1(M.sseOf(0))} for the flat line to ${f1(R.sse)}. For a student who studies ${R.at} hours the model predicts ${f1(R.pred)}.</p>
      <p>The correlation is <i>r</i> = ${f3(R.r)}, so <i>r</i>² = ${f3(R.r2)}: ${pc(R.r2)} of the variation in score goes with hours. Predicting far outside the data (20 hours gives ${f1(R.f(20))}, over 100) is <b>extrapolation</b>, and not to be trusted.</p>`,
    cam: { target: [ST.regress, 0.0, 0], az: -8, el: 6, dist: 29 }, lit: 'rline', look: {}, scene: 'regress',
    fig: 'A line of best fit',
  },
  {
    kicker: 'A4.1 · IB Computer Science', title: 'Underfitting and overfitting', sub: 'too simple, too flexible, just right',
    body: `
      <p class="lede">A model should capture the pattern in the data, not its noise. The figure fits curves of three flexibilities to the same ${F.train.length} training points (blue), then checks each on ${F.test.length} test points it never saw (rings).</p>
      <table class="data"><tr><th>model</th><th>training error</th><th>test error</th><th></th></tr>${F.models.map((m, k) => `<tr><td>degree ${m.d}</td><td>${f3(m.train)}</td><td>${f3(m.test)}</td><td>${F.names[k]}</td></tr>`).join('')}</table>
      <p>(Error is the mean squared error.) The straight line is <b>underfit</b>: too simple for the curve, so it is poor on both sets. The degree-${F.degs[2]} polynomial passes through every training point, training error ${f3(F.models[2].train)}, but swings wildly between them: it has memorized the noise, and its test error is ${f1(F.models[2].test / F.models[1].test)} times the degree-3 curve’s. That is <b>overfitting</b>.</p>
      <p>The signature of overfitting is a training error far below the test error. Remedies: more training data, a simpler model or fewer features, stopping training earlier, or regularization (penalizing complexity). Underfitting is fixed the other way: more features or a more flexible model.</p>`,
    cam: { target: [ST.fit, 0.1, 0], az: -8, el: 6, dist: 30 }, lit: 'fcurve', look: {}, scene: 'fit',
    fig: 'Three fits to the same points',
  },
  {
    kicker: 'A4.1 · IB Computer Science', title: 'Unsupervised learning', sub: 'finding structure without answers',
    body: `
      <p class="lede">In <b>unsupervised learning</b> the data has no labels. The model looks for structure on its own: groups of similar examples (<b>clustering</b>), items that occur together (<b>association</b>, as in “customers who buy this also buy that”), or unusual examples (<b>anomaly detection</b>).</p>
      <p>The figure takes the ${M.TRAIN.length} training fruit with their labels hidden and runs <b>k-means clustering</b> with <i>k</i> = 2. It finds two clusters of ${C.size[0]} and ${C.size[1]}, centered at ${pt(C.c[0])} and ${pt(C.c[1])}. They agree with the hidden labels for ${C.agree} of ${M.TRAIN.length} fruit: the algorithm rediscovered apples and pears without being told they exist.</p>
      <p>It cannot name them, though. “Cluster 1” is only a group; a person decides that it means “apples”. And with real data the groups are rarely so clean: shoppers, documents or genes may form clusters nobody expected, which is the point.</p>
      <p>Unlabeled data is cheap and plentiful; labeling is slow and costly. Many systems use both: <b>semi-supervised</b> learning trains on a few labeled examples and many unlabeled ones.</p>`,
    cam: { target: [ST.cluster, 0.3, 0], az: -8, el: 6, dist: 28 }, lit: 'cpoints', look: {}, scene: 'cluster',
    fig: 'Groups found without labels',
  },
  {
    kicker: 'A4.1 · IB Computer Science', title: 'Reinforcement, deep and transfer learning', sub: 'learning by doing, by layers, and by reuse',
    body: `
      <p class="lede">In <b>reinforcement learning</b> (RL) an <b>agent</b> acts in an <b>environment</b>. After each action it gets a new <b>state</b> and a <b>reward</b>, and it learns a <b>policy</b>, which action to take in each state, that maximizes its total reward over time.</p>
      <p>The figure’s agent walks a corridor of ${RL.cells} states; only the goal pays, +${RL.reward}. After each step it updates its estimate of the value of the state it left: <i>V</i> ← reward + ${RL.gamma} × <i>V</i>(next state), where ${RL.gamma} is the <b>discount factor</b> (a reward one step later is worth ${pc(RL.gamma)} as much). Each episode the value spreads one state further back: after ${RL.episodes} episodes the values are ${RL.final.slice(0, -1).map(f2).join(', ')}. Following the rising values is the policy.</p>
      <p>RL trains game-playing programs, robots and recommendation systems. Its central tension is <b>exploration versus exploitation</b>: try new actions to learn more, or use what already works.</p>
      <p><b>Deep learning</b> uses neural networks with many layers, which learn their own features from raw data (pixels, sound samples) instead of having them chosen by hand; it needs large data sets and much computation. <b>Transfer learning</b> starts from a model already trained on a big general task and fine-tunes it on a small specific one, such as a network trained on millions of photos, adapted to recognize skin conditions from a few thousand.</p>`,
    cam: { target: [ST.rl, 0.8, 0], az: -8, el: 8, dist: 26 }, lit: 'rlvalues', look: {}, scene: 'rl',
    fig: 'Value spreading back from a reward',
  },
  {
    kicker: 'A4.1 · IB Computer Science', title: 'Hardware for machine learning', sub: 'many small calculations at once',
    body: `
      <p class="lede">Training a model is mostly arithmetic on large arrays of numbers: multiplying matrices, millions or billions of times. The work splits into many independent pieces, so it suits hardware that does many at once.</p>
      <p>The figure computes an ${H.n} × ${H.n} output, ${H.cells} values of ${H.n} multiply-adds each (${H.ops} in all). A CPU with ${H.cpu} cores does ${H.cpu} values per step and needs ${H.cpuSteps} steps; a GPU with ${H.gpu} small cores does all ${H.cells} in ${H.gpuSteps}. (A CPU core is far more capable than a GPU core, at branching, at varied tasks, but ML rarely needs that.)</p>
      <table class="data"><tr><th>hardware</th><th>strength</th><th>typical use</th></tr>
        <tr><td>CPU</td><td>flexible, a few powerful cores</td><td>data preparation, small models, running the rest of the system</td></tr>
        <tr><td>GPU</td><td>thousands of simple cores in parallel</td><td>training and running neural networks</td></tr>
        <tr><td>TPU and other AI accelerators</td><td>chips built for matrix arithmetic</td><td>large-scale training in data centers</td></tr>
        <tr><td>FPGA</td><td>a chip whose circuits can be reconfigured</td><td>fast, low-power inference tuned to one model</td></tr>
        <tr><td>ASIC</td><td>a custom chip for one task</td><td>the most efficient inference in phones and devices</td></tr></table>
      <p>Where it runs matters too. A laptop suits learning and small projects; <b>cloud</b> computing rents clusters of GPUs and TPUs for large training jobs; <b>edge</b> devices (phones, cameras, cars) run trained models locally, which is fast, works offline and keeps data on the device, but limits the model’s size and power use.</p>`,
    cam: { target: [ST.hw - 0.3, 0.1, 0], az: -8, el: 6, dist: 29 }, lit: 'hwgpu', look: {}, scene: 'hw',
    fig: 'Four cores against sixty-four',
  },
  {
    kicker: 'A4.4 · IB Computer Science', title: 'Bias and fairness', sub: 'a model learns whatever its data teaches',
    body: `
      <p class="lede">A model trained mostly on one group can serve another group badly, without anyone intending it. This is <b>algorithmic bias</b>, and its usual source is the data.</p>
      <p>The figure is hypothetical. A model sets one threshold on a score, chosen to be right as often as possible on its training data. Of the ${Bi.train.length} training examples, only ${Bi.B.length} (${pc(Bi.share)}) come from group B, whose scores run about ${Bi.shift} lower for the same outcome. The best threshold for the data as a whole is ${f2(Bi.t)}.</p>
      <p>Overall accuracy looks fine, ${pc(Bi.accAll)}. But it is ${pc(Bi.accA)} for group A and ${pc(Bi.accB)} for group B: ${Bi.missB} of group B’s ${Bi.posB} positives fall below the threshold. A single overall score hid the gap, so a fair evaluation reports accuracy for each group.</p>
      <p>Bias enters through unrepresentative samples, historical data that records past discrimination (hiring, lending, policing), labels that reflect someone’s judgment, and features that stand in for a protected characteristic (a postal code for ethnicity). Remedies include more representative data, testing by group, and human review of decisions that affect people’s lives.</p>`,
    cam: { target: [ST.bias + 0.2, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'bgroupb', look: {}, scene: 'bias',
    fig: 'One threshold, two groups',
  },
  {
    kicker: 'A4.4 · IB Computer Science', title: 'Privacy, accountability and cost', sub: 'the questions to ask of any ML system',
    body: `
      <p class="lede">Beyond bias, the ethical questions about a machine learning system follow it from its data to its decisions.</p>
      <ul><li><b>Privacy and consent.</b> Training data often comes from people who never agreed to that use. Models can reveal personal data they were trained on, and can infer what was never given (health, location, beliefs) from what was.</li>
        <li><b>Security.</b> Models can be fooled by deliberately altered inputs, and the data and models themselves can be stolen or poisoned.</li>
        <li><b>Transparency.</b> A deep network’s reasons are hard to inspect. People affected by a decision (a loan refused, a parole denied) may have a right to an explanation.</li>
        <li><b>Accountability.</b> When a model errs, who answers: the developer, the company deploying it, or the user? Responsibility cannot be handed to the software.</li>
        <li><b>Online communication.</b> Generative models produce convincing fake text, images and voices at scale, which spreads misinformation, and recommender systems can amplify extreme content and narrow what people see.</li>
        <li><b>Society and the environment.</b> Automation changes jobs. Training and running large models uses a great deal of electricity and water.</li></ul>
      <p>The figure puts numbers on the last point, all hypothetical. Training: ${Co.gpus} GPUs × ${Co.kw} kW × ${Co.hours} h = ${n0(Co.train)} kWh, about ${n0(Co.trainCO2)} kg of CO₂ at ${Co.co2} kg per kWh. Answering ${n0(Co.perDay)} queries a day at ${Co.perQuery} kWh each uses ${n0(Co.day)} kWh a day, so in ${f1(Co.cross)} days inference has used as much as the whole training run, and it never stops.</p>`,
    cam: { target: [ST.cost + 0.2, 0.1, 0], az: -8, el: 6, dist: 27 }, lit: 'cinfer', look: {}, scene: 'cost',
    fig: 'Training once, answering daily',
  },
];

export const PLATES = {
  tfruit: { text: 'Labeled examples: each fruit measured (width, height) and named. Red apples, blue pears.', facts: () => [['examples', M.ALL.length], ['features', 2]] },
  tbound: { text: 'The model: the line halfway between the mean apple and the mean pear, at right angles to the segment joining them.', facts: () => [['mean apple', pt(M.CENT[0])], ['mean pear', pt(M.CENT[1])], ['training accuracy', `${M.TRAIN_OK}/${M.TRAIN.length}`]] },
  program: { text: 'A traditional program: a person writes the rule; the computer applies it.', facts: () => [['rule', `height > ${M.RULE.h} cm → pear`], ['right on training data', `${M.RULE.ok}/${M.TRAIN.length}`]] },
  learning: { text: 'Machine learning: examples and their answers go in; a model, the rule, comes out.', facts: () => [['input', 'data + labels'], ['output', 'a model']] },
  ftable: { text: 'A data set: features in columns, one example per row, the label last.', facts: () => [['rows shown', M.SHOW.length], ['features', 'width, height'], ['label', 'apple or pear']] },
  fpoints: { text: 'Each example is a point in feature space; its label is its color.', facts: s => [['plotted', Math.min(M.SHOW.length, Math.floor(M.featAt(M.U(s, 'features')).k))]] },
  strain: { text: 'The training set: the only data the model is built from.', facts: () => [['examples', M.SPLIT.train], ['right', `${M.TRAIN_OK}/${M.TRAIN.length}`]] },
  stest: { text: 'The test set: held back, used once to estimate performance on new data.', facts: () => [['examples', M.SPLIT.test], ['right', `${M.TEST_OK}/${M.TEST.length}`], ['accuracy', pc(M.TEST_OK / M.TEST.length)]] },
  ktrain: { text: 'k-NN keeps every training example and compares each new one with them all.', facts: () => [['examples', M.TRAIN.length]] },
  kquery: { text: 'A fruit the model has not seen. Its label comes from its neighbors.', facts: () => [['size', `${K.q[0]} × ${K.q[1]} cm`], ['k = 1', M.LABEL[K.v1.win]], ['k = 3', M.LABEL[K.vote.win]], ['k = 5', M.LABEL[K.v5.win]]] },
  kneigh: { text: `The ${K.k} training examples nearest the new fruit. Each votes for its own label.`, facts: () => K.d.slice(0, K.k).map((n, j) => [`${j + 1}: ${M.LABEL[n.c]}`, `${f2(n.d)} cm`]) },
  rpoints: { text: 'The training data: hours studied and test score for each student (hypothetical).', facts: () => [['students', R.x.length], ['mean hours', f3(R.mx)], ['mean score', f2(R.my)]] },
  rline: { text: 'The least-squares line: the one line with the smallest sum of squared residuals.', facts: s => { const b = M.regAt(M.U(s, 'regress')).b; return [['slope now', f3(b)], ['squared error', f1(M.sseOf(b))], ['best slope', f3(R.b)], ['intercept', f2(R.a)]]; } },
  rpred: { text: 'A prediction: read the line at the new input.', facts: () => [['hours', R.at], ['predicted score', f1(R.pred)]] },
  ftrain: { text: 'The training points: a smooth pattern plus noise.', facts: () => [['points', F.train.length]] },
  ftest: { text: 'New points from the same pattern, never trained on. They reveal overfitting.', facts: () => [['points', F.test.length]] },
  fcurve: { text: 'The fitted polynomial. More flexible curves fit the training points better, but not always the test points.', facts: s => { const m = F.models[M.fitAt(M.U(s, 'fit')).k]; return [['degree', m.d], ['training error', f3(m.train)], ['test error', f3(m.test)]]; } },
  cpoints: { text: 'The same fruit with the labels hidden; k-means groups them by distance alone.', facts: () => [['cluster sizes', C.size.join(' and ')], ['agree with the hidden labels', `${C.agree}/${M.TRAIN.length}`]] },
  ccent: { text: 'Each center is the mean of its cluster; each point belongs to its nearest center.', facts: () => C.c.map((c, k) => [`center ${k + 1}`, pt(c)]) },
  rlenv: { text: 'The environment: states in a row. Only reaching the goal is rewarded.', facts: () => [['states', RL.cells], ['reward at goal', `+${RL.reward}`], ['discount', RL.gamma]] },
  rlagent: { text: 'The agent acts, observes the next state and reward, and updates what it knows.', facts: s => [['episode', M.rlAt(M.U(s, 'rl')).e + 1]] },
  rlvalues: { text: 'Each state’s learned value: the discounted reward it leads to. The policy climbs toward higher values.', facts: s => M.rlAt(M.U(s, 'rl')).V.slice(0, -1).map((v, i) => [`state ${i + 1}`, f2(v)]) },
  hwcpu: { text: 'A CPU: a few powerful, general-purpose cores, each finishing one output value per step here.', facts: s => [['cores', H.cpu], ['done', `${M.hwAt(M.U(s, 'hw')).cpu}/${H.cells}`], ['steps needed', H.cpuSteps]] },
  hwgpu: { text: 'A GPU: many simple cores doing the same operation on different data at once.', facts: s => [['cores', H.gpu], ['done', `${M.hwAt(M.U(s, 'hw')).gpu}/${H.cells}`], ['steps needed', H.gpuSteps]] },
  bscale: { text: 'One feature: a score. Above the threshold, the model says positive.', facts: () => [['threshold', f2(Bi.t)]] },
  bgroupa: { text: 'Most of the training data. The threshold fits this group well.', facts: () => [['examples', Bi.A.length], ['accuracy', pc(Bi.accA)]] },
  bgroupb: { text: 'Few training examples, scores shifted lower. The threshold misjudges this group far more often.', facts: () => [['examples', Bi.B.length], ['accuracy', pc(Bi.accB)], ['positives missed', `${Bi.missB} of ${Bi.posB}`]] },
  bthresh: { text: 'The threshold with the best accuracy on the training data as a whole. Rings mark the examples it misjudges.', facts: () => [['threshold', f2(Bi.t)], ['overall accuracy', pc(Bi.accAll)]] },
  ctrain: { text: 'The energy to train once (hypothetical figures).', facts: () => [['energy', `${n0(Co.train)} kWh`], ['CO₂', `${n0(Co.trainCO2)} kg`]] },
  cinfer: { text: 'The energy to answer queries, adding up every day the model is in use.', facts: s => [['per day', `${n0(Co.day)} kWh`], ['so far', `${n0(Co.day * M.costAt(M.U(s, 'cost')).d)} kWh`], ['passes training after', `${f1(Co.cross)} days`]] },
};
