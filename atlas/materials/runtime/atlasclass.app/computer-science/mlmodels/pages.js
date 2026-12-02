// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const f1 = v => v.toFixed(1), f2 = v => v.toFixed(2), f3 = v => v.toFixed(3), pc = v => `${Math.round(v * 100)}%`, mn = v => String(v).replace('-', '−');
const tbl = (cols, rows) => `<table class="data"><tr>${cols.map(c => `<th>${c}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
const C = M.CLEAN, S = M.SCL, P = M.PCA, R = M.REG, K = M.KN, T = M.TREE, Km = M.KM, Cm = M.CM, Pe = M.PER, N = M.NET, G = M.GD, Cn = M.CNN, Q = M.QL, Ga = M.GA;
const money = v => `$${v.toLocaleString('en-US')}`, bits = b => b.join('');
const sp = T.splits;

export const PAGES = [
  {
    kicker: 'Chapter 13 · IB Computer Science HL', title: 'Machine learning models', sub: 'preparing data, choosing a model, judging it',
    body: `
      <p class="lede">A model is only as good as the data it learns from and the method that fits it. This chapter takes both apart: how raw data is cleaned and scaled, and how the main families of models actually compute their answers.</p>
      <p>The figure is a tiny neural network: two inputs, two hidden neurons and one output. A signal passes forward through weighted connections; one hidden neuron fires and one stays silent. By the end of the chapter you will compute that pass by hand.</p>
      <p>This chapter is for IB Computer Science A4.2 and A4.3 (HL): data preprocessing, and the machine learning approaches from regression to genetic algorithms. Every data set is hypothetical and small enough to check with a calculator; code is in Python, with Java noted where it differs.</p>`,
    cam: { target: [ST.title, -0.2, 0], az: -8, el: 6, dist: 31 }, lit: 'tlinks', look: {}, scene: 'title',
    fig: 'A signal passing forward',
  },
  {
    kicker: 'A4.2 · IB Computer Science HL', title: 'Cleaning data', sub: 'garbage in, garbage out',
    body: `
      <p class="lede">Real data arrives with errors. <b>Data cleaning</b> finds and fixes them before training, because a model learns whatever is in the data, mistakes included.</p>
      <p>The figure’s ${M.RAW.length} survey rows have four common problems, fixed by four rules in order:</p>
      <ol><li><b>Duplicates</b>: row 4 repeats row 1 exactly, so it would count Ana twice. Removed.</li>
        <li><b>Inconsistent units</b>: Ben’s height is 1.72, in meters; every other height is in centimeters. Converted to ${C.rows[1].h}.</li>
        <li><b>Impossible values (outliers)</b>: Dee’s age of 160 is a typing error. The row is removed for checking; guessing the true age would invent data.</li>
        <li><b>Missing values</b>: Cai’s age is blank. It is filled with the mean of the valid ages, (${C.out.filter((r, i) => r.name !== 'Cai').map(r => r.age).join(' + ')}) ÷ 3 = ${C.fill}. This is <b>imputation</b>; the alternative is to drop the row.</li></ol>
      <p>Result: ${C.out.length} rows, ${C.dropped} removed and ${C.fixed} corrected. Other cleaning steps: fixing inconsistent text (“NY”, “New York”), removing irrelevant fields, and checking that labels are right.</p>`,
    cam: { target: [ST.clean + 0.6, 0.0, 0], az: -8, el: 6, dist: 27 }, lit: 'craw', look: {}, scene: 'clean',
    fig: 'Four rules, six rows',
  },
  {
    kicker: 'A4.2 · IB Computer Science HL', title: 'Normalization and standardization', sub: 'putting features on the same scale',
    body: `
      <p class="lede">Features measured in different units have very different ranges. Many algorithms (k-NN, k-means, neural networks, gradient descent) treat a big number as a big effect, so features are rescaled first.</p>
      <p><b>Min–max normalization</b> maps the smallest value to 0 and the largest to 1: x′ = (x − min) ÷ (max − min). The cleaned heights ${S.h.join(', ')} cm have min ${S.min} and max ${S.max}, so Ana’s 165 becomes (165 − ${S.min}) ÷ ${S.max - S.min} = ${f3(S.mm[0])}.</p>
      <p><b>Standardization</b> gives each feature mean 0 and standard deviation 1: z = (x − mean) ÷ σ. Here the mean is ${f2(S.mean)} and σ = ${f3(S.sd)} (population), so Ana’s z-score is (165 − ${f2(S.mean)}) ÷ ${f3(S.sd)} = ${mn(f2(S.z[0]))}.</p>
      ${tbl(['', 'height', 'min–max', 'z'], C.out.map((r, i) => [r.name, S.h[i], f3(S.mm[i]), mn(f2(S.z[i]))]))}
      <p>Min–max keeps a fixed range but one outlier squeezes everything else together; standardization copes better with outliers. Compute min, max, mean and σ on the <i>training</i> data only, then apply the same numbers to the test data.</p>
      ${code(['def min_max(xs):', '    lo, hi = min(xs), max(xs)', '    return [(x - lo) / (hi - lo) for x in xs]'])}`,
    cam: { target: [ST.scale, 0.0, 0], az: -8, el: 6, dist: 27 }, lit: 'sz', look: {}, scene: 'scale',
    fig: 'One set of heights, three scales',
  },
  {
    kicker: 'A4.2 · IB Computer Science HL', title: 'Feature selection and dimensionality reduction', sub: 'fewer, better inputs',
    body: `
      <p class="lede">More features are not always better. Irrelevant features add noise, and every extra dimension needs more data to fill: the <b>curse of dimensionality</b>.</p>
      <p><b>Feature selection</b> keeps a subset of the original features: those that correlate with the label, or whose removal hurts accuracy least. The kept features keep their meaning, so the model stays explainable.</p>
      <p><b>Dimensionality reduction</b> builds new features from the old. <b>Principal component analysis</b> (PCA) finds the direction along which the data varies most. The figure’s ${P.pts.length} points are strongly correlated; the first principal component points at ${f1(P.deg)}° and carries ${f3(P.l1)} of the total variance ${f3(P.l1 + P.l2)}: <b>${pc(P.kept)}</b>. Replacing each point by its position along that axis (from ${mn(f2(P.score[0]))} to ${f2(P.score[P.score.length - 1])}) turns two features into one, losing only the short distances drawn in ink.</p>
      <p>The cost: a principal component is a mix of features, harder to explain than “hours studied”.</p>`,
    cam: { target: [ST.pca, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'paxis', look: {}, scene: 'pca',
    fig: 'Two features onto one axis',
  },
  {
    kicker: 'A4.3 · IB Computer Science HL', title: 'Linear regression', sub: 'a line, and how much it explains',
    body: `
      <p class="lede"><b>Linear regression</b> predicts a number with a straight line, y = a + b·x, chosen to make the sum of squared <b>residuals</b> (actual − predicted) as small as possible: least squares.</p>
      ${tbl(['hours', ...R.x], [['score', ...R.y]])}
      <p>For this data b = Σ(x − x̄)(y − ȳ) ÷ Σ(x − x̄)² = ${f3(R.b)} and a = ȳ − b·x̄ = ${f2(R.my)} − ${f3(R.b)} × ${R.mx} = ${f2(R.a)}. Each extra hour adds about ${f1(R.b)} points.</p>
      <p>How good is the line? Compare its squared error with that of simply predicting the mean every time. <b>r²</b> = 1 − SS<sub>res</sub> ÷ SS<sub>tot</sub> = 1 − ${f2(R.ssr)} ÷ ${f2(R.sst)} = <b>${f3(R.r2)}</b>: the line explains ${pc(R.r2)} of the variation in scores. The <b>mean squared error</b> is ${f2(R.ssr)} ÷ ${R.x.length} = ${f3(R.mse)}.</p>
      <p>r² near 1 on training data is not enough: check the error on a test set, and remember that a line cannot fit a curved relationship however much data it gets.</p>`,
    cam: { target: [ST.reg, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'rres', look: {}, scene: 'reg',
    fig: 'Residuals against the mean',
  },
  {
    kicker: 'A4.3 · IB Computer Science HL', title: 'k-nearest neighbors', sub: 'and why scaling changes the answer',
    body: `
      <p class="lede"><b>k-NN</b> classifies a new example by the majority label of the k training examples closest to it. It has no training phase (it is a <b>lazy learner</b>); all the work is in measuring distances, so the scale of each feature matters.</p>
      ${tbl(['', 'age', 'income', 'bought?'], K.train.map((t, i) => [K.names[i], t[0], money(t[1]), K.lab[t[2]]]))}
      <p>A new customer is ${K.q[0]} years old with income ${money(K.q[1])}. With k = 1 and raw features, income dominates: the nearest is ${K.names[K.nRaw]} at about ${money(Math.round(K.raw[K.nRaw]))}, although ${K.names[K.nRaw]} is ${K.train[K.nRaw][0]} years old. Prediction: ${K.lab[K.train[K.nRaw][2]]}.</p>
      <p>After min–max scaling each feature on the training data, the new customer is at (${f3(K.qs[0])}, ${f3(K.qs[1])}) and the distances are ${K.scd.map((d, i) => `${K.names[i]} ${f3(d)}`).join(', ')}. The nearest is now ${K.names[K.nSc]}: prediction <b>${K.lab[K.train[K.nSc][2]]}</b>.</p>
      <p>Choose k by testing: k = 1 follows noise; a large k blurs real boundaries. An odd k avoids ties between two classes.</p>`,
    cam: { target: [ST.knn, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'knear', look: {}, scene: 'knn',
    fig: 'Unscaled, then scaled',
  },
  {
    kicker: 'A4.3 · IB Computer Science HL', title: 'Decision trees', sub: 'questions chosen by impurity',
    body: `
      <p class="lede">A <b>decision tree</b> classifies by asking yes/no questions about features, one per node, until it reaches a leaf that gives the answer. It is easy to read and explain.</p>
      <p>To choose a question, the algorithm measures how mixed each group would be. <b>Gini impurity</b> = 1 − Σ p², where p is the fraction of each class: 0 for a pure group, 0.5 for a 50/50 split of two classes.</p>
      <p>The ${T.rows.length} students: ${T.pass} passed, ${T.rows.length - T.pass} failed. Root Gini = 1 − 0.6² − 0.4² = ${f2(T.root)}.</p>
      <ul><li><b>${T.feats[0]}?</b> yes: ${sp[0].y.length} students, Gini ${f3(sp[0].gy)}; no: ${sp[0].n.length}, Gini ${f3(sp[0].gn)}. Weighted: ${sp[0].y.length / 10} × ${f3(sp[0].gy)} + ${sp[0].n.length / 10} × ${f3(sp[0].gn)} = <b>${f3(sp[0].w)}</b>.</li>
        <li><b>${T.feats[1]}?</b> yes: ${sp[1].y.length}, Gini ${f3(sp[1].gy)}; no: ${sp[1].n.length}, Gini ${f3(sp[1].gn)}. Weighted: <b>${f3(sp[1].w)}</b>.</li></ul>
      <p>The lower weighted impurity wins: the root asks “${T.feats[T.best]}?”. Each leaf predicts its majority, which gets ${T.right} of ${T.rows.length} training students right. Growing the tree until every leaf is pure would fit noise (overfitting), so trees are limited in depth or pruned.</p>`,
    cam: { target: [ST.tree, 0.4, 0], az: -8, el: 6, dist: 29 }, lit: 'troot', look: {}, scene: 'tree',
    fig: 'Ten students, one question',
  },
  {
    kicker: 'A4.3 · IB Computer Science HL', title: 'k-means clustering', sub: 'assign, move, repeat',
    body: `
      <p class="lede"><b>k-means</b> is unsupervised: given unlabeled points and a number k, it finds k groups.</p>
      <ol><li>Place k centroids (here deliberately badly: at (${Km.c0[0].join(', ')}) and (${Km.c0[1].join(', ')})).</li>
        <li><b>Assign</b> each point to its nearest centroid.</li>
        <li><b>Update</b>: move each centroid to the mean of its points.</li>
        <li>Repeat until no assignment changes.</li></ol>
      ${tbl(['iteration', 'centroid 1', 'centroid 2', 'sum of squared distances'], Km.it.map((t, i) => [i + 1, `(${t.c[0].map(v => +v.toFixed(2)).join(', ')})`, `(${t.c[1].map(v => +v.toFixed(2)).join(', ')})`, f2(t.sse)]))}
      <p>After the first update centroid 2 sits between the groups; one more round separates them, and the third assignment changes nothing, so it stops. The total squared distance falls every round.</p>
      <p>k-means needs k in advance (try several and look for an “elbow” in the error), depends on the starting centroids, and needs scaled features.</p>`,
    cam: { target: [ST.kmeans, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'kmcent', look: {}, scene: 'kmeans',
    fig: 'Centroids finding the clusters',
  },
  {
    kicker: 'A4.3 · IB Computer Science HL', title: 'Evaluating a classifier', sub: 'accuracy is not enough',
    body: `
      <p class="lede">A screening test is run on ${Cm.n} people, ${Cm.pos} of whom have the condition. The <b>confusion matrix</b> counts each combination of actual and predicted class:</p>
      ${tbl(['', 'predicted +', 'predicted −'], [['actual +', `TP ${Cm.tp}`, `FN ${Cm.fn}`], ['actual −', `FP ${Cm.fp}`, `TN ${Cm.tn}`]])}
      <ul><li><b>Accuracy</b> = (TP + TN) ÷ total = ${Cm.tp + Cm.tn} ÷ ${Cm.n} = ${pc(Cm.acc)}.</li>
        <li><b>Precision</b> = TP ÷ (TP + FP) = ${Cm.tp} ÷ ${Cm.tp + Cm.fp} = ${pc(Cm.prec)}: of those flagged, how many really have it.</li>
        <li><b>Recall</b> = TP ÷ (TP + FN) = ${Cm.tp} ÷ ${Cm.pos} = ${pc(Cm.rec)}: of those who have it, how many were found.</li>
        <li><b>F1</b> = 2PR ÷ (P + R) = ${f3(Cm.f1)}, one number balancing both.</li></ul>
      <p>The trap: a “model” that says <i>no</i> to everyone scores ${pc(Cm.lazy)} accuracy, better than this test, while finding nobody. With imbalanced classes, look at precision and recall. Which matters more depends on the cost of each error: missing a disease (FN) or a false alarm (FP).</p>`,
    cam: { target: [ST.conf, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'cmcells', look: {}, scene: 'conf',
    fig: 'One hundred people sorted',
  },
  {
    kicker: 'A4.3 · IB Computer Science HL', title: 'The perceptron', sub: 'a neuron that learns from its mistakes',
    body: `
      <p class="lede">A <b>perceptron</b> computes a weighted sum of its inputs plus a bias and outputs 1 if the sum is positive, otherwise 0 (a step <b>activation</b>). Its decision boundary w₁x₁ + w₂x₂ + b = 0 is a straight line.</p>
      <p>It learns by correcting errors: for each example, if the output y is wrong, every weight moves by learning rate × (target − y) × input:</p>
      ${code(['w = [0.0, 0.0]; b = 0.0; lr = 0.1', 'for x, t in data:', '    y = 1 if w[0]*x[0] + w[1]*x[1] + b > 0 else 0', '    w[0] += lr * (t - y) * x[0]', '    w[1] += lr * (t - y) * x[1]', '    b    += lr * (t - y)'])}
      <p>Learning AND from zero weights, the first error is (1, 1), which outputs 0: every weight goes up by 0.1. After ${Pe.updates} updates over ${Pe.epochs} passes, w = (${Pe.w.join(', ')}) and b = ${mn(Pe.b)} classify all four: only (1, 1) gives a positive sum, ${f1(Pe.w[0] + Pe.w[1] + Pe.b)}.</p>
      <p>A single perceptron can only separate classes with a straight line. XOR (1 when exactly one input is 1) cannot be separated that way; it needs a hidden layer.</p>`,
    cam: { target: [ST.perc, 0.3, 0], az: -8, el: 6, dist: 24 }, lit: 'pline', look: {}, scene: 'perc',
    fig: 'A boundary moved by errors',
  },
  {
    kicker: 'A4.3 · IB Computer Science HL', title: 'Neural networks', sub: 'layers, weights and activations',
    body: `
      <p class="lede">A <b>neural network</b> stacks neurons in layers: an <b>input layer</b>, one or more <b>hidden layers</b>, and an <b>output layer</b>. Each neuron computes z = Σ wᵢxᵢ + b and passes it through an <b>activation function</b>.</p>
      <p>Activations add the bends that let a network fit curves: <b>ReLU</b>(z) = max(0, z) in hidden layers; the <b>sigmoid</b> σ(z) = 1 ÷ (1 + e<sup>−z</sup>) squeezes the output to 0–1, read as a probability. Without them, any number of layers collapses to one straight line.</p>
      <p>The forward pass for input (${N.x.join(', ')}):</p>
      <ul><li>Hidden 1: ${N.W1[0][0]} × ${N.x[0]} + ${N.W1[0][1]} × ${N.x[1]} + ${N.b1[0]} = ${N.z1[0]}; ReLU gives ${N.h[0]}.</li>
        <li>Hidden 2: ${mn(N.W1[1][0])} × ${N.x[0]} + ${N.W1[1][1]} × ${N.x[1]} + ${N.b1[1]} = ${mn(N.z1[1])}; ReLU gives ${N.h[1]}: it stays silent.</li>
        <li>Output: ${N.W2[0]} × ${N.h[0]} + (${mn(N.W2[1])}) × ${N.h[1]} + (${mn(N.b2)}) = ${N.z2}; σ(${N.z2}) = <b>${f3(N.y)}</b>.</li></ul>
      <p>This network has ${2 * 2 + 2 + 2 + 1} parameters (6 weights, 3 biases). Large ones have billions; “deep” learning means many hidden layers.</p>`,
    cam: { target: [ST.net, -0.2, 0], az: -8, el: 6, dist: 30 }, lit: 'nlinks', look: {}, scene: 'net',
    fig: 'The forward pass, by hand',
  },
  {
    kicker: 'A4.3 · IB Computer Science HL', title: 'Gradient descent and backpropagation', sub: 'how a network learns',
    body: `
      <p class="lede">Training means choosing weights that make a <b>loss</b> (the error on the training data) small. <b>Gradient descent</b> does it step by step: work out the slope of the loss with respect to each weight, and move the weight a little downhill.</p>
      <p>One weight, loss L(w) = (w − 3)² + 1, slope 2(w − 3), learning rate ${G.lr}, starting at w = ${mn(G.w0)}:</p>
      ${tbl(['step', ...G.ws.map((_, i) => i)], [['w', ...G.ws.map(mn)], ['loss', ...G.Ls]])}
      <p>First step: slope 2(−1 − 3) = −8, so w = −1 − ${G.lr} × (−8) = ${G.ws[1]}. Steps shrink as the slope flattens near the minimum. Too large a rate overshoots: with 1.1, w goes ${G.big.map(mn).join(' → ')} and diverges.</p>
      <p><b>Backpropagation</b> finds the slopes for every weight in a network at once. After a forward pass, the output error is passed backward layer by layer; the chain rule turns it into each weight’s share of the blame, and every weight takes one gradient-descent step. Repeating over many <b>epochs</b> of the training data lowers the loss.</p>`,
    cam: { target: [ST.gd, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'gball', look: {}, scene: 'gd',
    fig: 'Steps down a loss curve',
  },
  {
    kicker: 'A4.3 · IB Computer Science HL', title: 'Convolutional neural networks', sub: 'filters that find features in images',
    body: `
      <p class="lede">A photo has millions of pixels; connecting each to every neuron would need billions of weights. A <b>convolutional neural network</b> (CNN) instead slides small filters (<b>kernels</b>) across the image, reusing the same few weights everywhere.</p>
      <p>The figure’s 3 × 3 kernel has −1 in its left column and +1 in its right: it responds where the image gets brighter from left to right, a vertical edge. Over the first window the sum is ${Cn.fm[0][0]} (its only nonzero pixel, a 1, sits under a +1); one column right, it straddles the edge and gives ${Cn.fm[0][1]}.</p>
      <ul><li><b>Convolution</b>: 16 window positions give a 4 × 4 <b>feature map</b>, then ReLU.</li>
        <li><b>Pooling</b>: 2 × 2 max pooling keeps the largest of each block (${Cn.pool.flat().join(', ')}), shrinking the map and tolerating small shifts.</li>
        <li><b>Fully connected layers</b> at the end turn the final feature maps into class scores.</li></ul>
      <p>The kernels are not designed by hand: they are weights, learned by backpropagation. Early layers learn edges, later ones combine them into shapes and objects. CNNs power image recognition, medical scans and self-driving perception.</p>`,
    cam: { target: [ST.cnn - 0.8, 0.0, 0], az: -8, el: 6, dist: 29 }, lit: 'cker', look: {}, scene: 'cnn',
    fig: 'An edge found by a kernel',
  },
  {
    kicker: 'A4.3 · IB Computer Science HL', title: 'Reinforcement learning', sub: 'agent, reward, policy',
    body: `
      <p class="lede">In <b>reinforcement learning</b> an <b>agent</b> acts in an <b>environment</b>, moving between <b>states</b> and receiving <b>rewards</b>. No one gives correct answers; the agent learns a <b>policy</b> (which action to take in each state) that earns the most reward over time.</p>
      <p><b>Q-learning</b> keeps a table Q(s, a): the expected future reward of action a in state s. After each step it nudges the entry toward the reward plus the discounted best value of the next state:</p>
      ${code(['Q[s][a] += alpha * (r + gamma * max(Q[s2]) - Q[s][a])'])}
      <p>Here α = ${Q.a}, γ = ${Q.g}, and reaching cell ${Q.goal} pays ${Q.r}. Episode 1: Q(2, right) = 0 + ${Q.a} × (${Q.r} − 0) = ${f2(Q.hist[0].Q[2][1])}. Episode 2: Q(1, right) = ${Q.a} × (0 + ${Q.g} × ${f2(Q.hist[0].Q[2][1])}) = ${f2(Q.hist[1].Q[1][1])}. The value spreads back one cell per episode; after ${Q.episodes} episodes Q(·, right) = ${Q.hist[Q.episodes - 1].Q.slice(0, Q.goal).map(q => f2(q[1])).join(', ')}.</p>
      <p>The greedy policy picks the larger Q in each state: right, everywhere. Real agents balance <b>exploration</b> (trying actions) against <b>exploitation</b> (using what they know), for example by acting at random a fraction ε of the time.</p>`,
    cam: { target: [ST.rl, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'rlq', look: {}, scene: 'rl',
    fig: 'Value spreading back from a reward',
  },
  {
    kicker: 'A4.3 · IB Computer Science HL', title: 'Genetic algorithms', sub: 'search by selection, crossover and mutation',
    body: `
      <p class="lede">A <b>genetic algorithm</b> searches for a good solution by imitating evolution. Candidate solutions are encoded (here as ${Ga.bits}-bit strings) and scored by a <b>fitness function</b> (here simply the number of 1s, best ${Ga.bits}).</p>
      <ol><li><b>Selection</b>: fitter individuals are more likely to become parents (here the fitter of two picked at random).</li>
        <li><b>Crossover</b>: a child takes the start of one parent and the end of the other. ${bits(Ga.ex.p1)} and ${bits(Ga.ex.p2)} cut after bit ${Ga.ex.cut} give ${bits(Ga.ex.child)}.</li>
        <li><b>Mutation</b>: each bit flips with a small probability (1 in ${Ga.bits}), adding variety. Here bits ${Ga.ex.flips.map(i => i + 1).join(' and ')} flip: ${bits(Ga.ex.mut)}, fitness ${Ga.fit(Ga.ex.mut)}.</li>
        <li>Repeat with the new <b>generation</b>; the best individual is kept (elitism).</li></ol>
      ${tbl(['generation', ...Ga.best.map((_, i) => i + 1)], [['best', ...Ga.best], ['mean', ...Ga.mean.map(f2)]])}
      <p>Genetic algorithms suit problems with huge search spaces and no slope to follow (timetables, routes, designs). They give good answers, not guaranteed best ones, and depend on a well-chosen fitness function.</p>`,
    cam: { target: [ST.ga - 0.4, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'gpop', look: {}, scene: 'ga',
    fig: 'A population evolving',
  },
];

const n = (s, k) => M.U(s, k);
export const PLATES = {
  tnodes: { text: 'Neurons: each sums its weighted inputs and applies an activation.', facts: () => [['layers', '2 – 2 – 1']] },
  tlinks: { text: 'Connections: each multiplies the value it carries by its weight.', facts: () => [['weights', 6], ['biases', 3]] },
  craw: { text: 'The survey rows as entered, before and after cleaning.', facts: () => [['raw', M.RAW.length], ['kept', C.out.length], ['corrected', C.fixed]] },
  crules: { text: 'Cleaning rules, applied in order.', facts: () => [['duplicates', 1], ['units', 1], ['impossible', 1], ['missing', 1]] },
  sraw: { text: 'The heights in centimeters.', facts: () => [['min', S.min], ['max', S.max], ['mean', f2(S.mean)]] },
  smm: { text: 'Min–max: (x − min) ÷ (max − min).', facts: () => C.out.map((r, i) => [r.name, f3(S.mm[i])]) },
  sz: { text: 'z-scores: (x − mean) ÷ σ.', facts: () => C.out.map((r, i) => [r.name, mn(f2(S.z[i]))]) },
  ppts: { text: 'Eight points with two correlated features.', facts: () => [['mean', `(${f2(P.mx)}, ${f2(P.my)})`]] },
  paxis: { text: 'The first principal component: the direction of greatest variance.', facts: () => [['angle', `${f1(P.deg)}°`], ['variance kept', pc(P.kept)]] },
  pproj: { text: 'Each point replaced by one number: its position along the axis.', facts: () => P.score.slice(0, 4).map((v, i) => [`point ${i + 1}`, mn(f2(v))]) },
  rpts: { text: 'Hours practiced and test scores.', facts: () => [['students', R.x.length], ['mean score', f2(R.my)]] },
  rline: { text: 'The least-squares line.', facts: () => [['intercept', f2(R.a)], ['slope', f3(R.b)]] },
  rres: { text: 'Residuals (red) against deviations from the mean (blue).', facts: () => [['SS res', f2(R.ssr)], ['SS tot', f2(R.sst)], ['r²', f3(R.r2)]] },
  kpts: { text: 'Training customers, scaled to 0–1 on each feature.', facts: () => K.train.map((t, i) => [K.names[i], `${t[0]}, ${money(t[1])}`]) },
  kq: { text: 'The customer to classify.', facts: () => [['age', K.q[0]], ['income', money(K.q[1])]] },
  knear: { text: 'The nearest neighbor decides (k = 1).', facts: s => { const m = M.knnAt(n(s, 'knn')); return [['features', m.s > 0.5 ? 'scaled' : 'raw'], ['nearest', K.names[m.near]]]; } },
  troot: { text: 'The question with the lowest weighted Gini impurity.', facts: () => [['root Gini', f2(T.root)], ['after split', f3(sp[T.best].w)]] },
  tleaves: { text: 'Leaves: each predicts its majority class.', facts: () => [['yes', T.leafY ? 'pass' : 'fail'], ['no', T.leafN ? 'pass' : 'fail'], ['right', `${T.right}/${T.rows.length}`]] },
  trows: { text: 'The training students, sent down the tree.', facts: () => [['passed', T.pass], ['failed', T.rows.length - T.pass]] },
  kmpts: { text: 'Unlabeled points, colored by their nearest centroid.', facts: () => [['points', Km.pts.length]] },
  kmcent: { text: 'Centroids: each moves to the mean of its points.', facts: s => { const t = Km.it[Math.min(Km.n - 1, M.kmAt(n(s, 'kmeans')).k + 1)]; return t.c.map((c, k) => [`centroid ${k + 1}`, `(${c.map(f2).join(', ')})`]); } },
  cmcells: { text: 'Actual class by predicted class.', facts: () => [['accuracy', pc(Cm.acc)], ['precision', pc(Cm.prec)], ['recall', pc(Cm.rec)]] },
  cmpeople: { text: 'The people tested: red have the condition.', facts: () => [['tested', Cm.n], ['positive', Cm.pos]] },
  ppoints: { text: 'The four AND examples.', facts: () => Pe.data.map(d => [`(${d[0]}, ${d[1]})`, d[2]]) },
  pline: { text: 'Where w1·x1 + w2·x2 + b = 0.', facts: s => { const h = Pe.hist[M.percAt(n(s, 'perc')).k]; return [['w1', f1(h.w[0])], ['w2', f1(h.w[1])], ['b', mn(f1(h.b))]]; } },
  nnodes: { text: 'Neurons and their values for input (1, 2).', facts: () => [['hidden', N.h.join(', ')], ['output', f3(N.y)]] },
  nlinks: { text: 'Each connection’s weight.', facts: () => [['input → hidden', N.W1.flat().map(mn).join(', ')], ['hidden → output', N.W2.map(mn).join(', ')]] },
  gcurve: { text: 'The loss for each value of the weight.', facts: () => [['minimum', 'w = 3, L = 1']] },
  gball: { text: 'The current weight, stepping downhill.', facts: s => { const k = M.gdAt(n(s, 'gd')).k; return [['w', mn(G.ws[k])], ['loss', G.Ls[k]]]; } },
  cimg: { text: 'A 6 × 6 grayscale image: low values dark, high bright.', facts: () => [['pixels', 36]] },
  cker: { text: 'The kernel: multiply the 9 pixels under it by its weights and add.', facts: () => [['weights', '−1 0 +1 in each row']] },
  cfm: { text: 'The feature map: large where the edge is.', facts: () => [['size', '4 × 4'], ['largest', Math.max(...Cn.fm.flat())]] },
  cpool: { text: '2 × 2 max pooling.', facts: () => [['values', Cn.pool.flat().join(', ')]] },
  rlcells: { text: 'The corridor: states 0 to 3.', facts: () => [['reward at goal', Q.r]] },
  rlagent: { text: 'The agent, exploring by moving right.', facts: s => [['episode', M.rlAt(n(s, 'rl')).e + 1]] },
  rlq: { text: 'Q(s, right) learned so far.', facts: s => M.qAfter(M.rlAt(n(s, 'rl')).k).slice(0, Q.goal).map((v, i) => [`Q(${i}, right)`, f2(v)]) },
  gpop: { text: 'The population: each row a candidate bit string.', facts: s => { const g = M.gaAt(n(s, 'ga')).g; return [['generation', g + 1], ['best', Ga.best[g]]]; } },
  gfit: { text: 'Fitness: the number of 1 bits.', facts: s => { const g = M.gaAt(n(s, 'ga')).g; return [['mean', f2(Ga.mean[g])]]; } },
};
