---
title: "Structurally Separated DAG Learning with Multi-Scale Normalized Closure"
author: ["Hao Yan"]
tags: ["Software", "Causal", "DAG-Learning", "NeurIPS"]
draft: false
featured: true
layout: 'project-page'
authors:
- Shuai Feng
- Hao Yan
publication_types:
- paper-conference
publication: '*Advances in Neural Information Processing Systems (NeurIPS)*'
date: '2026-11-01'
year: '2026'
url: /feng-structurally-separated-dag-neurips-2026/
url_pdf: '/publication/feng-structurally-separated-dag-neurips-2026/feng-yan-smnc-neurips2026.pdf'
url_arxiv: 'https://arxiv.org/abs/2611.10860'
url_code: 'https://github.com/oOLearnCodeOo/causalclosure'
url_poster: '/publication/feng-structurally-separated-dag-neurips-2026/feng-yan-smnc-neurips2026-poster.pdf'
poster_label: 'NeurIPS Poster'
url_demo: '/demo/smnc-closure-lab/'
demo_label: 'Interactive demo'
url_project: '/feng-structurally-separated-dag-neurips-2026/'
links:
- name: arXiv
  url: 'https://arxiv.org/abs/2611.10860'
abstract: 'Continuous DAG learning commonly enforces acyclicity through scalar functions of a weighted adjacency that aggregate evidence from weighted closed walks. We add a complementary layer: matrix-valued closure logits—explicit multi-hop structural relation scores for each ordered pair—supervised alongside data fit, sparsity, and a DAGMA-style barrier on the weighted adjacency. The distinction is not scalarization of the overall objective but how path evidence is represented and exposed before aggregation. SMNC (scale-normalized multi-scale closure) builds these scores on a structural gate by repeated squaring in log space and divides each scale by its path-length budget, counteracting product-style attenuation along long cycles; diagonal entries support node-wise cycle supervision and off-diagonals optional pairwise reachability cues. In the linear model, a bounded structure–magnitude factorization ties strong effective edges to strong gates; a nonlinear induced gate offers another construction with the same intent. For sufficiently strong cycles, normalized logits admit a length-independent lower bound; under a unique-active-cycle assumption, the hard final-scale readout yields a polynomial log-gate gradient factor rather than exponential product-style decay. On cue-free, unstandardized Gaussian linear and nonlinear ER benchmarks, these models improve over DAGMA, run with default hyperparameters at a reduced budget, on denser graphs and are close to it on sparse ones.'
summary: 'SMNC learns DAGs through a multi-hop-aware causal reachability matrix: its diagonal penalizes cycles; its off-diagonal entries integrate reachability cues. On cue-free, unstandardized Gaussian linear and nonlinear ER benchmarks it improves over DAGMA (run with default hyperparameters at a reduced budget) on denser graphs and is close to it on sparse ones.'
---

**SMNC learns DAGs through a multi-hop-aware causal reachability matrix: its diagonal penalizes cycles; its off-diagonal entries integrate reachability cues.**

Continuous DAG learners such as NOTEARS and DAGMA enforce acyclicity with one scalar function of the weighted adjacency, which pools evidence from weighted closed walks. SMNC (scale-normalized multi-scale closure) adds a complementary layer: a matrix of closure logits, one multi-hop reachability score for each ordered pair of variables, computed on a structural gate and supervised alongside data fit, sparsity and a DAGMA-style log-determinant barrier. Accepted to the NeurIPS 2026 Main Track.

---

## The causal reachability matrix: one matrix, two jobs {#idea}

SMNC's central object is a **causal reachability matrix** $S$, computed on the structural gate $G$; the paper calls its entries *closure logits*, or soft multi-hop reachability logits. It is a differentiable, multi-hop version of the classical reachability matrix $\bar R$, where $\bar R_{ij}=1$ exactly when a directed path leads from $i$ to $j$. Entry $S_{ij}$ is a budget-normalized score of the best directed route from $i$ to $j$ within a hop budget (a soft best route in training, exact in the hard limit), so the matrix records who reaches whom. Its entries are margin-style logits for the losses, not calibrated probabilities. Its diagonal and its off-diagonal entries do different work.

{{< rawhtml >}}
<style>
  .smnc-two { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin: 1.25rem 0 1.5rem 0; }
  @media (max-width: 720px) { .smnc-two { grid-template-columns: 1fr; } }
  .smnc-card { border: 1px solid #e3e6ea; border-top: 5px solid #999; border-radius: 8px; padding: 0.9rem 1.1rem; background: #fff; font-size: 1rem; line-height: 1.55; }
  .smnc-card.diag { border-top-color: #a24a66; background: #fcf6f8; }
  .smnc-card.off { border-top-color: #2f6b8a; background: #f5f9fb; }
  .smnc-card .k { font-family: 'Google Sans', sans-serif; font-weight: 700; font-size: 1.15rem; margin: 0 0 0.4rem 0; }
  .smnc-card.diag .k { color: #a24a66; }
  .smnc-card.off .k { color: #2f6b8a; }
  .smnc-card p { margin: 0 0 0.55rem 0; }
  .smnc-card p:last-child { margin-bottom: 0; }
  .smnc-card .use { font-size: 0.92rem; color: #555; }
  #project-page-article .katex-display { overflow-x: auto; overflow-y: hidden; }
  #project-page-article table:not(.smnc-table) { display: block; overflow-x: auto; position: relative; }
  #project-page-article a { overflow-wrap: anywhere; }
</style>
<div class="smnc-two">
  <div class="smnc-card diag">
    <p class="k">Diagonal $S_{ii}$: break cycles</p>
    <p>Node $i$ reaches itself exactly when it lies on a directed cycle, and a graph is a DAG exactly when no node does. The cycle loss $\mathcal{L}_{\mathrm{cyc}}$ pushes every diagonal logit toward &ldquo;no route back&rdquo;, node by node: each diagonal logit gets its own zero target, so the diagonal shows which nodes lie on a cycle, rather than closure entering only through the gradient of one scalar acyclicity function. Dividing each scale by its hop budget gives every sufficiently strong cycle a length-independent lower bound on its normalized logit, so a strong cycle cannot hide from the cycle loss by being long (a hard-scan bound, not a training guarantee).</p>
    <p class="use">Used in all synthetic runs and in every Sachs row except the cycle-off control. <a href="#theory">Theory</a> &middot; <a href="#watch-it">Watch it</a></p>
  </div>
  <div class="smnc-card off">
    <p class="k">Off-diagonal $S_{ij}$: take cues and domain knowledge</p>
    <p>Pairwise causal knowledge, for example from interventions or time order, usually says &ldquo;$i$ acts upstream of $j$&rdquo;: a path, not a direct edge. SMNC turns such a cue $i\leadsto j$ into a soft target on $S_{ij}$ (masked BCE, $\mathcal{L}_{\mathrm{rel}}$), optionally with a zero target on the reverse entry $S_{ji}$. Any directed path can satisfy the cue, so no direct edge $i\to j$ is forced. A constraint on whether a path exists is something edge-level acyclicity penalties cannot express.</p>
    <p class="use">Optional. On Sachs, 12 reference-filtered cues (hard exclusion plus two-sided soft targets) lowered dSHD from 14 to 6 (single seed). <a href="#cues">Cues</a></p>
  </div>
</div>
{{< /rawhtml >}}

{{< figure src="figures/poster_closure_matrix.png" link="figures/poster_closure_matrix.png" alt="Poster panel: a four-node cycle with gates 0.8, 0.8, 0.8 and 0.2, and three 4-by-4 matrices U0, U1, U2 for hop budgets 1, 2 and 4. In U2 the diagonal cells are pink and hold the cycle evidence minus 2.28; the off-diagonal cells are blue and hold reachability scores." caption=`<span class="figure-number">From the poster: </span>**the reachability matrix at work on a toy.** Repeated squaring builds $U^{(k)}$, the soft best log-score of routes within $2^k$ hops. The **diagonal** (pink) holds cycle evidence, which is divided by the hop budget and fed to the cycle loss $\mathcal{L}_{\mathrm{cyc}}$. The **off-diagonal** entries (blue) hold reachability, where a cue such as $1\leadsto 3$ would act.` width="100%" >}}

The main synthetic benchmark results ([Results](#results)) use only the diagonal (cue-free). The off-diagonal cue channel is evaluated on Sachs and in one synthetic oracle-cue ablation ([Appendix D.4](#cue-ablation)).

---

## Try it: the reachability matrix {#try-it}

A graph is acyclic exactly when no node can reach itself, that is, when the diagonal of its reachability matrix is zero. The off-diagonal entries say who reaches whom, the form pairwise causal knowledge usually takes. In the widget, the diagonal flags the nodes on a cycle, and choosing a cue shows how a reachability target on an off-diagonal entry differs from a direct-edge label. It is a toy illustration on a small hand-made graph; it is not data or a result from the paper.

{{< rawhtml >}}
<div style="max-width:980px;margin:1.25rem auto;border-radius:10px;overflow:hidden;box-shadow:0 1px 6px rgba(0,0,0,0.12);">
  <iframe
    id="smnc-explorer-frame"
    src="/demo/smnc-closure-lab/explorer.html"
    title="SMNC reachability matrix explorer (toy illustration)"
    style="width:100%;height:840px;border:none;display:block;"
    scrolling="no"
    loading="lazy">
  </iframe>
</div>
{{< /rawhtml >}}

[Open the full interactive demo](/demo/smnc-closure-lab/).

---

## Overview {#overview}

Methods such as NOTEARS and DAGMA enforce acyclicity through a scalar function of the weighted adjacency $A$ (a trace, log-determinant or spectral quantity) that aggregates evidence from weighted closed walks. Three effects can arise from this pooling (Figure 1): the signal a cycle receives can depend strongly on its **length**, on **repeated traversals** of the same cycle (most acute for the log-det barrier near its domain boundary), and on edge **magnitudes**. This does not imply that DAGMA's scalar barrier is inherently defective, and SMNC keeps a DAGMA-style barrier on $A$.

What SMNC changes is how path evidence is represented before it is pooled. It computes a matrix of closure logits on a structural gate $G$, one score per ordered pair $(i,j)$: the causal reachability matrix. The diagonal entries give a node-wise cycle loss. The off-diagonal entries can optionally take pairwise reachability cues ("$i$ is upstream of $j$") as targets. The scores are built by repeated squaring in log space, and each dyadic scale $k$ is divided by its hop budget $2^{\gamma k}$ ($\gamma=1$ in all runs). This counteracts the product-style shrinkage of raw closure scores along long cycles. The divisor is the scale's budget, not the cycle's own length.

In the paper, SMNC is the closure head. The evaluated models are **bounded WG + SMNC** (linear SEMs, with a bounded structure–magnitude factorization $A=W_f(M)\circ G(Z)$) and **induced + SMNC** (nonlinear SEMs, with a gate induced from the network's first-layer weight norms).

{{< figure src="figures/bias_overview.png" alt="Three panels: length bias on a five-node cycle, multiplicity bias from repeated laps of a three-node cycle, and magnitude bias from large versus small edge weights, each with the SMNC design choice that responds to it." caption=`<span class="figure-number">Figure 1: </span>**Effects that can arise when weighted-walk evidence is pooled into scalar acyclicity objectives, and the matching design choices in SMNC's matrix-valued closure head.** (a) Length: scale-normalized path scores mitigate length-dependent attenuation. (b) Multiplicity: the hard max-plus strongest-path limit reduces multiplicity from repeated traversals. (c) Magnitude: supervising the gate $G$ rather than coefficient magnitudes in $A=W_f(M)\circ G(Z)$ separates structural support from effect size.` width="100%" >}}

---

## Method {#method}

### 1. Split structure from magnitude

$$
A=\bigl(W_f(M)\circ G(Z)\bigr)\circ(\mathbf{1}-I),\qquad W_f(M)=\beta\tanh(M),\qquad G(Z)=\sigma(Z/\tau_g)\circ(\mathbf{1}-I).
$$

$W_f$ holds signed magnitudes bounded by $\beta>0$. $G$ holds soft structural support, with off-diagonal entries in $(0,1)$ and a zero diagonal, and $\tau_g>0$ is a gate temperature. Data fit, sparsity and the DAGMA barrier are evaluated on $A$; the cycle and cue losses act on $G$.

Because $\lvert W_{f,ij}\rvert\le\beta$, any effective edge with $\lvert A_{ij}\rvert\ge\alpha$ ($0<\alpha\le\beta$) has $G_{ij}\ge\alpha/\beta$. So every cycle in the $\alpha$-thresholded effective graph is also a gate cycle whose gates are at least $\alpha/\beta$. The link is one-way: a large gate does not imply a large effective edge.

In the nonlinear model the gate is induced: $G^{\mathrm{nl}}_{ij}=a_{ij}/(a_{ij}+c)$ with $c>0$, where $a_{ij}$ is the $\ell_2$ norm of the first-layer weights linking $i$ to $j$'s hidden units. Then $a_{ij}\ge\alpha$ implies $G^{\mathrm{nl}}_{ij}\ge\alpha/(\alpha+c)$. The bounded factorization is one sufficient mechanism in the linear setting, not a universal prerequisite for SMNC.

### 2. Best route, not all walks: the dyadic max-plus scan

Along a directed route $\pi$ from $i$ to $j$, the openness of the whole route is $\prod_{e\in\pi}G_e$. Log-gates turn the product into a sum: $E_{ij}=\log G_{ij}$ for $i\ne j$, and $E_{ii}=-\infty$, which forbids explicit self-loops. With $K=\lceil\log_2 d\rceil$, the hard scan is repeated squaring in the max-plus semiring:

$$
U^{(0)}=E,\qquad U^{(k+1)}=U^{(k)}\vee\bigl(U^{(k)}\otimes U^{(k)}\bigr),\qquad k=0,\ldots,K-1,
$$

where $a\vee b=\max\{a,b\}$ and $(X\otimes Y)_{ij}=\max_m(X_{im}+Y_{mj})$. Each round keeps the better of the old route and the best two-leg route through a middle node, so $U^{(k)}$ holds the best log-score among routes of at most $2^k$ hops. $K$ rounds reach budgets $2^K\ge d-1$, so the scan has $O(\log d)$ depth and never enumerates paths.

Training replaces the maxima by log-sum-exp at a closure temperature $\tau_c>0$, for example $(X\otimes_{\tau_c}Y)_{ij}=\tau_c\log\sum_m e^{(X_{im}+Y_{mj})/\tau_c}$. Best routes are exact only in the hard limit $\tau_c\to0$. The soft scan is still a tempered walk sum, with $0\le U^{(k)}_{\mathrm{soft}}-U^{(k)}_{\mathrm{hard}}\le(2^k-1)\,\tau_c\log(2d)$, so repeated traversals are discounted, not removed. For short cycles with gates near 1, multiplicity can return: for a 2-cycle with gates $0.9$ at $\tau_c=0.1$ and $d=128$, it multiplies the gradient about 12-fold.

In code, each composition is a GEMM: a shifted exponential-space GEMM in float32 for the linear model and a clamped approximate GEMM for the nonlinear model. These match the exact scan only where finite precision preserves the products.

### 3. Divide by the hop budget, then read out

The simplest readout uses the raw final state, $\Lambda_{ij}=U^{(K)}_{ij}$. On a unique length-$L$ path with constant gate $p\in(0,1)$, this raw logit scales as $L\log p$, so it shrinks as the path gets longer. SMNC divides each dyadic scale by its hop budget and reads out a chosen set of scales $\Omega\subseteq\{0,1,\ldots,K\}$:

$$
\widetilde U^{(k)}=\frac{U^{(k)}}{2^{\gamma k}},\qquad
S^{(\gamma)}_{ij}(\Omega)=
\begin{cases}
\widetilde U^{(k)}_{ij}, & \Omega=\{k\},\\
\tau_s\log\sum_{k\in\Omega}\exp\bigl(\widetilde U^{(k)}_{ij}/\tau_s\bigr), & \lvert\Omega\rvert>1.
\end{cases}
$$

All experiments use $\gamma=1$. The linear cycle loss reads only the final scale, $S^{\mathrm{cyc}}_{vv}=U^{(K)}_{vv}/2^K$, with $\tau_c=0.1$. The nonlinear model pools all scales ($\Omega_{\mathrm{all}}$, $\tau_c=\tau_s=0.1$). The final scale divides by the graph-wide budget $2^K=\Theta(d)$, not by an active cycle's own length $L$, so it is not cycle-adaptive path-length normalization. The bounded score $\sigma(S_{ij})$ is not a calibrated reachability probability; $S_{ij}$ serves as a margin-style logit.

### 4. Losses on the gate

**Cycle loss.** The target is zero self-reachability on the diagonal:

$$
\mathcal{L}_{\mathrm{cyc}}=\frac{1}{d}\sum_{v=1}^{d}\operatorname{softplus}\bigl(S^{\mathrm{cyc}}_{vv}\bigr).
$$

**Optional cue loss.** When cues are used, masked BCE is applied to the off-diagonal closure logits. In the Sachs runs it is averaged over the supervised pairs:

$$
\mathcal{L}_{\mathrm{rel}}=\frac{\sum_{i\ne j}M^{\mathrm{cue}}_{ij}\,\ell_{\mathrm{BCE}}\bigl(S_{ij},O^{\mathrm{cue}}_{ij}\bigr)}{\sum_{i\ne j}M^{\mathrm{cue}}_{ij}},
$$

where $M^{\mathrm{cue}}$ marks the supervised pairs, $O^{\mathrm{cue}}_{ij}=1$ for a cue $i\leadsto j$, and its reverse can optionally get target $0$. BCE is a margin-style surrogate: hard max-plus logits are never positive, so even an ideally open positive relation keeps a loss of at least $\log 2$.

### Full objective

For linear Gaussian SEMs,

$$
\mathrm{score}(A)=\frac{1}{2n}\lVert X-XA\rVert_F^2,\qquad h_s(A)=d\log s-\log\det\bigl(sI-A\circ A\bigr),
$$

$$
\min_{M,Z}\;\mu\bigl(\mathrm{score}(A)+\lambda_1\lVert A\rVert_1\bigr)+h_s(A)+\mu_{\mathrm{cycle}}\mathcal{L}_{\mathrm{cyc}}+\mu_{\mathrm{rel}}\mathcal{L}_{\mathrm{rel}}.
$$

Setting $\mu_{\mathrm{rel}}=0$ gives the cue-free model used for the main benchmarks. Setting $\mu_{\mathrm{cycle}}=\mu_{\mathrm{rel}}=0$ gives the plain bounded-WG backbone. The nonlinear variant applies the same closure readouts and losses to its induced gate.

{{< figure src="figures/smnc_computation_overview.png" alt="Four-part diagram of the SMNC computation: motivation from walk counting versus Boolean closure, the pipeline on a four-node cycle from gates to log-gates to dyadic closure to scale normalization to the diagonal cycle loss, the equivalent exponentiated walk representation, and the link to the effective adjacency." caption=`<span class="figure-number">Figure 7 (Appendix C): </span>**Detailed SMNC computation and its exponentiated walk representation.** (A) Motivation: arithmetic matrix powers count walks, whereas Boolean closure encodes path existence. (B) A four-node cycle illustrates the continuous computation: structural gates are mapped to log space, propagated through dyadic closure, and scale-normalized before the diagonal cycle BCE. The matrices remain $4\times 4$ while the walk-length budget increases from 1 to 2 to 4. (C) The exponentiated state gives an equivalent weighted-walk representation; the raw ablation bypasses scale normalization. (D) Connection to the effective adjacency $A=W_f\circ G$. Matrix colors indicate path support, not score magnitude.` width="100%" >}}

---

## Theory {#theory}

The results below are local statements about a fixed gate matrix and the hard $(\max,+)$ readouts. They are not convergence results for training.

**Theorem 3.1 (exact semantics of the hard dyadic scan).** For every $k\ge 0$,

$$
U^{(k)}_{ij}=\max\Bigl\{\textstyle\sum_{e\in\pi}E_e\;:\;\pi\ \text{a directed walk from } i \text{ to } j,\ 1\le\lvert\pi\rvert\le 2^k\Bigr\}\qquad(\max\emptyset=-\infty).
$$

Because $E\le 0$, whenever the walk set is nonempty the maximum is attained by a simple path if $i\ne j$, and by a simple cycle through $i$ if $i=j$.

*In plain words:* in the hard limit $\tau_c\to0$, since $E=\log G\le 0$, repeats never help: a best route is a simple path, or a simple cycle through $i$ if $i=j$.

**Theorem 3.2 (length-stable cycle lower bound at $\gamma=1$).** Assume the bounded backbone $A=(W_f(M)\circ G(Z))\circ(\mathbf{1}-I)$. Suppose the thresholded effective graph contains a directed cycle $C$ of length $L$, and every edge $e\in C$ satisfies $\lvert A_e\rvert\ge\alpha$, with $0<\alpha\le\beta$. Let $k_L=\lceil\log_2 L\rceil$ and $K=\lceil\log_2 d\rceil$. Then every node $v$ on the cycle satisfies

$$
\frac{U^{(k_L)}_{vv}}{2^{k_L}}\ \ge\ \log(\alpha/\beta),\qquad \frac{U^{(K)}_{vv}}{2^{K}}\ \ge\ \log(\alpha/\beta).
$$

So for both readouts the normalized self-reachability logit of a thresholded cycle is bounded below independently of $L$, whereas the raw logit $U^{(K)}_{vv}$ is only bounded below by $L\log(\alpha/\beta)$.

**Corollary 3.3 (scale-specific polynomial gradient factor).** Assume the hard normalized readout with $\gamma=1$. Let $C$ be a cycle candidate of length $L$, let $a$ be a dyadic scale at which the candidate is feasible, and define $S_{vv,a}=U^{(a)}_{vv}/2^{a}$. If the candidate is the unique maximizer in $U^{(a)}_{vv}$, then for every edge $e$ on it

$$
\frac{\partial S_{vv,a}}{\partial\log g_e}=2^{-a},\qquad
\frac{\partial\,\operatorname{softplus}(S_{vv,a})}{\partial\log g_e}=2^{-a}\,\sigma(S_{vv,a}).
$$

At the minimal covering scale $a=k_L$ this is a $\Theta(1/L)$ factor. At the final scale $a=K$, which the linear cycle loss reads, it is $\Theta(1/d)$.

*In plain words:* **a strong cycle cannot hide from the cycle loss by being long: its normalized score keeps the same floor for every $L$, so its edge gradient$^{*}$ stays of order $1/d$; without normalization it decays like $p_{\max}^{L}$.**

| | unnormalized $U^{(K)}_{vv}$ | SMNC $S_{vv}=U^{(K)}_{vv}/2^K$ |
|---|---|---|
| Score (Thm 3.2) | $\ge L\log(\alpha/\beta)$: the bound falls with $L$ | $\ge\log(\alpha/\beta)$: the same floor for every $L$ |
| Gradient$^{*}$, per node | $\le\sigma(L\log p_{\max})$: decays like $p_{\max}^{L}$ | $2^{-K}\sigma(S_{vv})\ge 2^{-K}\alpha/(\alpha+\beta)$: order $1/d$ for every $L$ (Cor. 3.3) |

$^{*}$Of node $v$'s loss $\operatorname{softplus}(\text{logit})$ with respect to $\log G_e$, $e\in C$, if $C$ is the unique best closed route through $v$; $p_{\max}$ is the largest gate on $C$.

For the full linear cycle loss, take a thresholded length-$L$ cycle that uniquely maximizes $U^{(K)}_{vv}$ for each of its nodes. In the hard limit, the cycle's terms contribute to $\partial\mathcal{L}_{\mathrm{cyc}}/\partial\log g_e$ an amount between $L\,\sigma(\log(\alpha/\beta))/(2d^2)$ and $L/(2d^2)$, while the unnormalized head gives at most $(L/d)\,\sigma(L\log p_{\max})$. The realized per-edge contribution need not grow monotonically with $L$.

**Worked example** (from the poster; hard scan). Take one $L$-cycle with all gates $\tfrac12$, let the other gates go to $0$, and set $d=L=2^K$. The edge gradient$^{*}$ is $1/(1+2^L)$ unnormalized and $1/(3L)$ with SMNC:

| $L$ | unnormalized, $1/(1+2^L)$ | SMNC, $1/(3L)$ |
|---|---|---|
| 4 | 0.059 | **0.083** |
| 16 | $1.5\times10^{-5}$ | **0.021** |
| 64 | $5.4\times10^{-20}$ | **0.0052** |

With gates $0.9$ instead, the unnormalized gradient is larger up to $L=32$, and SMNC's is larger from $L=64.$

*Hard-scan bounds for the linear WG model on scores and log-gate gradients (not gradients in $Z$); not a training guarantee. Soft scan: score floor holds, gradient bound does not; float32 shifted GEMM can break both; clamped nonlinear head not covered.*

---

## Watch it: breaking a cycle by gradient descent {#watch-it}

The simulator below runs gradient descent on the edge weights of toy cycles using only each method's cycle penalty. There is no data term and no sparsity term, and SMNC runs without the DAGMA barrier that the paper's objective includes. It is a toy for intuition, not an experiment from the paper; the paper's own optimization probe uses a different setup (Figure 3 below).

{{< rawhtml >}}
<div style="max-width:980px;margin:1.25rem auto;border-radius:10px;overflow:hidden;box-shadow:0 1px 6px rgba(0,0,0,0.12);">
  <iframe
    id="smnc-sim-frame"
    src="/demo/smnc-closure-lab/cycle-breaking.html"
    title="Cycle-breaking simulator (toy, cycle term only)"
    style="width:100%;height:2100px;border:none;display:block;"
    scrolling="no"
    loading="lazy">
  </iframe>
</div>
{{< /rawhtml >}}

### What the paper measures: one long cycle, no optimization

The paper first checks whether each penalty still senses a long cycle in its gradient. A single directed $L$-cycle with equal edge strength $\rho=0.6$ is the whole graph (Figure 2). As $L$ grows, the walk-sum penalties lose total sensitivity $q(L)$ quickly: the fitted log–log slopes are $-76.28$ for DAGMA, $-22.73$ for NOTEARS and $-88.03$ for the DAG-GNN polynomial. Bounded WG+SMNC decays far more slowly overall, with slope $-0.78$. That curve still includes the DAGMA barrier; the SMNC cycle term by itself is nearly flat in $L$ on this isolated-cycle setup. These are properties of the penalties on an isolated cycle and do not by themselves explain differences in benchmark accuracy.

{{< figure src="figures/long_cycle_gradient.png" alt="Two log-scale plots against cycle length L: total sensitivity q(L) and minimum per-edge gradient for the DAGMA barrier, NOTEARS, the polynomial penalty and bounded WG + SMNC." caption=`<span class="figure-number">Figure 2: </span>**Gradient signal on symmetric long cycles.** One directed $L$-cycle $X_L(\rho)=\rho B_L$ with $\rho=0.6$ is the whole graph ($d=L$), and nothing is optimized. The walk-sum penalties (DAGMA log-det barrier, NOTEARS trace-exponential, and the DAG-GNN polynomial $\operatorname{tr}[(I+A\circ A/d)^d]-d$) are evaluated on $A=X_L(\rho)$. The bounded WG+SMNC curve is the induced $A$-space signal of the DAGMA barrier plus the SMNC final-scale cycle loss on $G=X_L(\rho)$ ($\mu_{\mathrm{cycle}}=1$, $\tau_g=1$); the barrier dominates for $L\le 8$. (a) Total active-edge sensitivity $q(L)$. (b) Minimum per-edge gradient, which equals $q(L)/L$ because every edge of a symmetric cycle receives the same gradient. Values below $10^{-16}$ are drawn at that floor.` width="100%" >}}

### More probes from the appendix

**Controlled decycling.** The paper also runs short full-gradient optimizations on toy cyclic supports. Only cycle edges are free, $A=G$, and the objective is a fidelity term plus DAGMA's log-det barrier and either a raw or an SMNC cycle loss, with no data term. A cycle counts as broken when any gate on it falls below $0.1$. At one fixed weight for both heads ($\mu_{\mathrm{cycle}}=10$, $d=32$), the unnormalized head clears short single cycles ($L\le 8$) within 60 updates but breaks no cycle with $L\ge 16$ within 500 updates. SMNC breaks $L\in\{16,24,32\}$, in fewer updates as $L$ grows, but does not break the $L=4$ and $L=8$ cycles at this weight. In a separate two-cycle probe ($d=64$, a short cycle with $L_s=8$ and a long one with $L_\ell\in\{24,32,40,48\}$, one shared weight $\mu_{\mathrm{cycle}}\in\{60,80\}$), SMNC breaks the long cycle first in every run, but the short cycle lags; an earlier $d=64$ pilot with cycle lengths 4 and 32 at $\mu_{\mathrm{cycle}}=10$ left both cycles intact under SMNC.

{{< figure src="figures/time_to_break.png" alt="Updates to break a single cycle against cycle length L for raw closure, SMNC and a log-det-only control, with a 500-update budget line." caption=`<span class="figure-number">Figure 3 (Appendix A.3): </span>**Time to break a single cycle.** First update at which the single cycle of the controlled probe is broken (a gate falls below $\delta=0.1$), with the same $\mu_{\mathrm{cycle}}=10$ for both closure heads ($d=32$). Triangles mark runs not broken within the 500 updates. Log-det only is a gate-parameterized control with the fidelity term and the log-det barrier but no cycle loss, not a run of the complete DAGMA algorithm.` width="75%" >}}

**A weaker cycle next to a stronger one.** A fixed-point probe with no training: a strong cycle and a weaker one sit in separate blocks of the same graph.

{{< figure src="figures/multilength_cycles.png" alt="Three log-scale panels of weak-cycle total sensitivity against the strength ratio of the two cycles, for weak-cycle lengths 7, 8 and 9, with curves for DAGMA, NOTEARS, SDCD, WG + SMNC total and the SMNC term." caption=`<span class="figure-number">Figure 4 (Appendix A.4): </span>**Unequal-length dominant-cycle masking: weak-cycle total sensitivity $q_2$ against $\rho_2/\rho_1$**, for $L_1=8$, $\rho_1=0.9$ and $L_2\in\{7,8,9\}$. The SMNC cycle term (dotted) gives the weaker cycle 0.0014 to 0.014 at $\mu_{\mathrm{cycle}}=1$, more when the cycle is weak (0.0075 to 0.0101 at $\rho_2=0.2$) than when it is strong (0.0014 to 0.0023 at $\rho_2=0.85$); the bounded WG+SMNC total adds the WG-mapped DAGMA barrier, which dominates at large $\rho_2$. DAGMA and NOTEARS lose weak-cycle signal through the weak cycle's own magnitude decay. SDCD's exact gradient on the weaker cycle is zero for every $\rho_2<\rho_1$.` width="100%" >}}

---

## Off-diagonal entries: cues and domain knowledge {#cues}

**Cues are paths, not edges.** Pairwise domain knowledge usually reports multi-hop precedence ($i$ reaches $j$ along some directed path), not one-hop adjacency. A cue $i\leadsto j$ says that $i$ reaches $j$, not that there is an edge $i\to j$. Used as edge labels, cues would push the model to put direct edges on transitively related pairs, an error the paper calls *transitive overshoot*.

SMNC instead uses a cue as a soft target on the closure logit $S_{ij}$ of $G$, trained by masked BCE over the cue pairs only. Any directed path in $G$ within the readout's hop budget can realize it (any path, for the all-scale readout), and the path need not appear in the thresholded $A$. A reachability cue constrains whether a directed path exists, which edge-level acyclicity penalties cannot express. A positive cue generally does not identify a unique edge that realizes it.

{{< figure src="figures/poster_cue_paths.png" link="figures/poster_cue_paths.png" alt="Poster box: Cues are paths, not edges. A cue Mek reaches Akt is drawn as a dashed arc above the reference path Mek to Erk to Akt; it sets the closure target O for Mek, Akt to 1 without asking for a direct Mek to Akt edge." caption=`<span class="figure-number">From the poster: </span>**cues are paths, not edges.** A cue is a target on whether a path exists, not a label for a direct edge.` width="100%" >}}

The main benchmark results are cue-free. Cues are used only on Sachs and in one nonlinear ablation with oracle ancestry cues (Appendix D.4). Their benefit depends on cue accuracy, and noisier cues derived from data alone remain to be tested at scale.

### Sachs protein signaling {#sachs}

The Sachs data are scored against the standard 17-edge reference DAG distributed with bnlearn, a literature benchmark and not an absolute biological ground truth. The paper reports single-seed (seed 0) RAW recovery at output threshold 0.3 on 11,672 pooled, column-wise z-scored samples from all 14 conditions. The cue rows share 12 ancestry relations that were extracted from interventional shifts and then filtered with the reference DAG, so the cue set is oracle-assisted. The paper describes it as a "data-induced, reference-filtered weak-cue experiment and not as unsupervised cue extraction".

{{< rawhtml >}}
<style>
  .smnc-table-wrap { overflow-x: auto; margin: 1.25rem 0; position: relative; }
  table.smnc-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.9rem;
    font-family: 'Noto Sans', sans-serif;
    background: #fff;
  }
  table.smnc-table th, table.smnc-table td {
    padding: 6px 8px;
    text-align: center;
    border-bottom: 1px solid #e6e6e6;
    white-space: nowrap;
  }
  table.smnc-table thead th {
    background: #f5f7fa;
    font-weight: 700;
    border-bottom: 1px solid #d6d9df;
  }
  table.smnc-table td.cfg, table.smnc-table th.cfg { text-align: left; }
  table.smnc-table caption {
    position: sticky; left: 0; max-width: calc(100vw - 3rem);
    caption-side: top;
    text-align: left;
    padding: 0.25rem 0 0.75rem 0;
    font-size: 0.95rem;
    color: #444;
    white-space: normal;
  }
</style>

<div class="smnc-table-wrap">
<table class="smnc-table" id="smnc-sachs-table">
  <caption><strong>Table 2.</strong> Sachs RAW recovery against the 17-edge reference DAG, using seed 0 and output threshold $t=0.3$. The first row is the internal nonlinear backbone with the cycle term disabled, not a separately executed official DAGMA baseline. The target column lists the numbers of active positive and negative soft closure targets; &ldquo;&ndash;&rdquo; denotes no active soft loss.</caption>
  <thead>
    <tr>
      <th class="cfg">Configuration</th>
      <th>Hard mask</th>
      <th>Soft targets pos./neg.</th>
      <th>dSHD &darr;</th>
      <th>F1-dir &uarr;</th>
    </tr>
  </thead>
  <tbody>
    <tr><td class="cfg">Nonlinear backbone (cycle off)</td><td>No</td><td>&ndash;</td><td>24</td><td>0.250</td></tr>
    <tr><td class="cfg">Induced + SMNC, no cues</td><td>No</td><td>&ndash;</td><td>14</td><td>0.533</td></tr>
    <tr><td class="cfg">SMNC + hard exclusion</td><td>Yes</td><td>&ndash;</td><td>14</td><td>0.500</td></tr>
    <tr><td class="cfg">SMNC + positive-only soft cues</td><td>No</td><td>12/0</td><td>10</td><td>0.722</td></tr>
    <tr><td class="cfg">SMNC + hard + two-sided soft cues</td><td>Yes</td><td>12/12</td><td><strong>6</strong></td><td><strong>0.833</strong></td></tr>
  </tbody>
</table>
</div>
{{< /rawhtml >}}

Enabling the cycle term lowers dSHD from 24 to 14. Hard exclusion alone leaves dSHD at 14 and lowers F1-dir from 0.533 to 0.500. Positive-only soft supervision reaches dSHD 10 and F1-dir 0.722 without hard exclusions, and hard exclusion plus two-sided soft supervision reaches dSHD 6 and F1-dir 0.833. Caveats from the paper:

- These are single-seed results (seed 0). Archived reruns reproduce the thresholded graphs of the four cycle-enabled rows; they are fixed-seed reproductions, not independent seeds, and the cycle-off row was not part of that reproduction study.
- The 12 cues were filtered with the reference DAG, so the cue rows are oracle-assisted.
- The positive-only and two-sided rows also differ in reverse targets and per-target weighting, so the comparison does not isolate the effect of the hard mask.


### Oracle-cue ablation: nonlinear SEMs at $d=100$ {#cue-ablation}

Paper Appendix D.4 tests the cue channel at scale with oracle ancestry cues, taken from the true graph. For each cue $i\leadsto j$, **Hard-only** forbids the reverse direct edge $j\to i$; **Soft-only** sets closure targets 1 on $S_{ij}$ and 0 on $S_{ji}$ without a hard exclusion; **Hard+Soft** does both. A positive target never requires a direct edge $i\to j$. Each setting has five matched datasets with ER $\in\{2,4,5,6,7,8\}$, unstandardized and standardized inputs, and two output thresholds $t\in\{0.3,0.5\}$ applied to the same trained matrices. **No cues** is this ablation's own control; the main cue-free benchmark uses a separate protocol.

In the paper's words: "Adding soft supervision to hard exclusion yields more consistent recovery gains at $t=0.5$. At $t=0.3$, gains occur in denser settings, while sparse-setting outcomes are mixed." For example, at $t=0.5$ on unstandardized ER = 8 graphs, Hard+Soft reaches dSHD 359.6, against 420.0 with no cues and 385.0 with hard exclusion alone. These comparisons are descriptive: the supervision weight and thresholds were explored using synthetic ground truth without independent validation, and oracle cues are cleaner than cues derived from data.

{{< rawhtml >}}
<div class="smnc-table-wrap">
<table class="smnc-table" id="smnc-cue-ablation-table">
  <caption><strong>Table 11 (Appendix D.4).</strong> Nonlinear soft-supervision ablation with oracle ancestry cues at $d=100$. Entries report mean &plusmn; sample standard deviation over five matched datasets. Both soft variants use two-sided closure targets. Bold marks the best mean for each metric within a row, including ties.</caption>
  <thead>
    <tr><th rowspan="2">$t$</th><th rowspan="2">ER</th><th colspan="2" style="text-align:center">No cues</th><th colspan="2" style="text-align:center">Hard-only</th><th colspan="2" style="text-align:center">Soft-only</th><th colspan="2" style="text-align:center">Hard+Soft</th></tr>
    <tr><th>dSHD &darr;</th><th>F1-dir &uarr;</th><th>dSHD &darr;</th><th>F1-dir &uarr;</th><th>dSHD &darr;</th><th>F1-dir &uarr;</th><th>dSHD &darr;</th><th>F1-dir &uarr;</th></tr>
  </thead>
  <tbody>
<tr class="grp"><td colspan="10" class="cfg"><em>(a) Unstandardized inputs</em></td></tr>
<tr><td rowspan="6">0.3</td><td>2</td><td>65.8 &plusmn; 22.3</td><td>0.839 &plusmn; 0.051</td><td><strong>61.8 &plusmn; 15.8</strong></td><td><strong>0.847 &plusmn; 0.040</strong></td><td>80.6 &plusmn; 24.6</td><td>0.817 &plusmn; 0.051</td><td>75.0 &plusmn; 16.4</td><td>0.827 &plusmn; 0.038</td></tr>
<tr><td>4</td><td>87.6 &plusmn; 12.0</td><td>0.889 &plusmn; 0.014</td><td><strong>81.4 &plusmn; 13.9</strong></td><td><strong>0.897 &plusmn; 0.017</strong></td><td>88.0 &plusmn; 11.4</td><td>0.891 &plusmn; 0.012</td><td>84.8 &plusmn; 16.6</td><td>0.895 &plusmn; 0.020</td></tr>
<tr><td>5</td><td>117.2 &plusmn; 31.5</td><td>0.876 &plusmn; 0.034</td><td>102.0 &plusmn; 27.5</td><td>0.892 &plusmn; 0.029</td><td>116.2 &plusmn; 31.2</td><td>0.879 &plusmn; 0.033</td><td><strong>100.2 &plusmn; 33.1</strong></td><td><strong>0.896 &plusmn; 0.035</strong></td></tr>
<tr><td>6</td><td>127.6 &plusmn; 21.0</td><td>0.886 &plusmn; 0.020</td><td>115.8 &plusmn; 24.7</td><td>0.897 &plusmn; 0.024</td><td>128.0 &plusmn; 20.6</td><td>0.888 &plusmn; 0.020</td><td><strong>113.6 &plusmn; 23.7</strong></td><td><strong>0.901 &plusmn; 0.022</strong></td></tr>
<tr><td>7</td><td>179.6 &plusmn; 28.7</td><td>0.860 &plusmn; 0.024</td><td>153.6 &plusmn; 31.7</td><td>0.880 &plusmn; 0.027</td><td>178.4 &plusmn; 22.5</td><td>0.865 &plusmn; 0.019</td><td><strong>146.4 &plusmn; 27.3</strong></td><td><strong>0.888 &plusmn; 0.023</strong></td></tr>
<tr><td>8</td><td>244.2 &plusmn; 37.9</td><td>0.825 &plusmn; 0.031</td><td>216.4 &plusmn; 30.3</td><td>0.848 &plusmn; 0.023</td><td>229.6 &plusmn; 35.8</td><td>0.838 &plusmn; 0.028</td><td><strong>200.8 &plusmn; 24.6</strong></td><td><strong>0.862 &plusmn; 0.018</strong></td></tr>
<tr><td rowspan="6">0.5</td><td>2</td><td>47.6 &plusmn; 18.5</td><td>0.873 &plusmn; 0.047</td><td><strong>42.2 &plusmn; 10.2</strong></td><td>0.887 &plusmn; 0.029</td><td>44.6 &plusmn; 20.5</td><td>0.886 &plusmn; 0.051</td><td><strong>42.2 &plusmn; 13.6</strong></td><td><strong>0.892 &plusmn; 0.036</strong></td></tr>
<tr><td>4</td><td>86.6 &plusmn; 8.7</td><td>0.881 &plusmn; 0.013</td><td>80.2 &plusmn; 11.9</td><td>0.890 &plusmn; 0.018</td><td><strong>76.4 &plusmn; 4.2</strong></td><td><strong>0.897 &plusmn; 0.007</strong></td><td>76.8 &plusmn; 16.0</td><td>0.896 &plusmn; 0.024</td></tr>
<tr><td>5</td><td>143.6 &plusmn; 14.7</td><td>0.835 &plusmn; 0.020</td><td>130.4 &plusmn; 12.4</td><td>0.851 &plusmn; 0.016</td><td>138.4 &plusmn; 20.2</td><td>0.843 &plusmn; 0.026</td><td><strong>121.2 &plusmn; 16.8</strong></td><td><strong>0.863 &plusmn; 0.021</strong></td></tr>
<tr><td>6</td><td>183.2 &plusmn; 8.4</td><td>0.823 &plusmn; 0.010</td><td>164.6 &plusmn; 15.2</td><td>0.843 &plusmn; 0.017</td><td>168.0 &plusmn; 12.1</td><td>0.840 &plusmn; 0.013</td><td><strong>156.0 &plusmn; 14.2</strong></td><td><strong>0.852 &plusmn; 0.015</strong></td></tr>
<tr><td>7</td><td>278.4 &plusmn; 25.6</td><td>0.756 &plusmn; 0.027</td><td>252.4 &plusmn; 32.0</td><td>0.781 &plusmn; 0.034</td><td>263.6 &plusmn; 17.8</td><td>0.773 &plusmn; 0.018</td><td><strong>237.8 &plusmn; 34.8</strong></td><td><strong>0.796 &plusmn; 0.036</strong></td></tr>
<tr><td>8</td><td>420.0 &plusmn; 75.3</td><td>0.642 &plusmn; 0.092</td><td>385.0 &plusmn; 56.5</td><td>0.682 &plusmn; 0.062</td><td>403.2 &plusmn; 77.5</td><td>0.662 &plusmn; 0.092</td><td><strong>359.6 &plusmn; 56.1</strong></td><td><strong>0.709 &plusmn; 0.060</strong></td></tr>
<tr class="grp"><td colspan="10" class="cfg"><em>(b) Standardized inputs</em></td></tr>
<tr><td rowspan="6">0.3</td><td>2</td><td>233.4 &plusmn; 11.3</td><td>0.442 &plusmn; 0.034</td><td><strong>196.2 &plusmn; 17.2</strong></td><td>0.521 &plusmn; 0.041</td><td>254.8 &plusmn; 11.2</td><td>0.462 &plusmn; 0.024</td><td>201.8 &plusmn; 15.3</td><td><strong>0.560 &plusmn; 0.026</strong></td></tr>
<tr><td>4</td><td>360.6 &plusmn; 13.5</td><td>0.505 &plusmn; 0.018</td><td>305.8 &plusmn; 15.3</td><td>0.574 &plusmn; 0.025</td><td>376.4 &plusmn; 15.6</td><td>0.515 &plusmn; 0.020</td><td><strong>301.6 &plusmn; 15.8</strong></td><td><strong>0.607 &plusmn; 0.017</strong></td></tr>
<tr><td>5</td><td>440.4 &plusmn; 40.9</td><td>0.481 &plusmn; 0.035</td><td>360.6 &plusmn; 30.3</td><td>0.574 &plusmn; 0.031</td><td>433.0 &plusmn; 54.9</td><td>0.514 &plusmn; 0.049</td><td><strong>356.8 &plusmn; 42.4</strong></td><td><strong>0.602 &plusmn; 0.040</strong></td></tr>
<tr><td>6</td><td>506.4 &plusmn; 40.8</td><td>0.482 &plusmn; 0.040</td><td>418.0 &plusmn; 48.3</td><td>0.570 &plusmn; 0.055</td><td>496.4 &plusmn; 38.9</td><td>0.523 &plusmn; 0.038</td><td><strong>403.6 &plusmn; 30.6</strong></td><td><strong>0.608 &plusmn; 0.029</strong></td></tr>
<tr><td>7</td><td>572.0 &plusmn; 20.3</td><td>0.485 &plusmn; 0.028</td><td>485.6 &plusmn; 22.6</td><td>0.562 &plusmn; 0.028</td><td>552.2 &plusmn; 20.0</td><td>0.533 &plusmn; 0.026</td><td><strong>454.2 &plusmn; 22.9</strong></td><td><strong>0.615 &plusmn; 0.025</strong></td></tr>
<tr><td>8</td><td>651.8 &plusmn; 49.4</td><td>0.477 &plusmn; 0.063</td><td>547.2 &plusmn; 32.2</td><td>0.560 &plusmn; 0.041</td><td>650.2 &plusmn; 39.8</td><td>0.510 &plusmn; 0.045</td><td><strong>521.4 &plusmn; 38.1</strong></td><td><strong>0.600 &plusmn; 0.031</strong></td></tr>
<tr><td rowspan="6">0.5</td><td>2</td><td>209.4 &plusmn; 8.6</td><td>0.421 &plusmn; 0.039</td><td>177.2 &plusmn; 14.0</td><td>0.499 &plusmn; 0.041</td><td>211.4 &plusmn; 8.6</td><td>0.462 &plusmn; 0.024</td><td><strong>174.6 &plusmn; 17.3</strong></td><td><strong>0.547 &plusmn; 0.040</strong></td></tr>
<tr><td>4</td><td>332.2 &plusmn; 12.9</td><td>0.468 &plusmn; 0.016</td><td>302.2 &plusmn; 11.6</td><td>0.520 &plusmn; 0.024</td><td>337.2 &plusmn; 11.5</td><td>0.478 &plusmn; 0.016</td><td><strong>290.0 &plusmn; 17.7</strong></td><td><strong>0.555 &plusmn; 0.034</strong></td></tr>
<tr><td>5</td><td>419.8 &plusmn; 21.4</td><td>0.420 &plusmn; 0.040</td><td>373.2 &plusmn; 20.9</td><td>0.492 &plusmn; 0.038</td><td>404.6 &plusmn; 24.1</td><td>0.454 &plusmn; 0.038</td><td><strong>361.8 &plusmn; 22.1</strong></td><td><strong>0.525 &plusmn; 0.033</strong></td></tr>
<tr><td>6</td><td>518.4 &plusmn; 28.9</td><td>0.376 &plusmn; 0.044</td><td>466.0 &plusmn; 26.4</td><td>0.444 &plusmn; 0.040</td><td>499.4 &plusmn; 26.9</td><td>0.419 &plusmn; 0.043</td><td><strong>449.8 &plusmn; 17.1</strong></td><td><strong>0.479 &plusmn; 0.027</strong></td></tr>
<tr><td>7</td><td>596.0 &plusmn; 22.7</td><td>0.363 &plusmn; 0.034</td><td>546.0 &plusmn; 17.1</td><td>0.424 &plusmn; 0.026</td><td>573.2 &plusmn; 17.3</td><td>0.410 &plusmn; 0.028</td><td><strong>514.0 &plusmn; 21.5</strong></td><td><strong>0.483 &plusmn; 0.028</strong></td></tr>
<tr><td>8</td><td>683.0 &plusmn; 41.5</td><td>0.351 &plusmn; 0.059</td><td>620.4 &plusmn; 31.8</td><td>0.418 &plusmn; 0.047</td><td>664.2 &plusmn; 34.7</td><td>0.391 &plusmn; 0.047</td><td><strong>605.0 &plusmn; 32.5</strong></td><td><strong>0.444 &plusmn; 0.046</strong></td></tr>
  </tbody>
</table>
</div>
{{< /rawhtml >}}

---

## Results {#results}

**Setup.** The benchmark runs below are cue-free. Data come from Erdős–Rényi DAGs with $d\in\{10,15,20\}\cup\{30,40,\ldots,100\}$ and $s_0=\kappa d$ edges for $\kappa\in\{2,4,5,6,7,8\}$ when feasible, with 5 independent datasets of $n=10{,}000$ observational samples per $(d,s_0)$ pair. Linear SEMs use edge weights from $\mathrm{Unif}([-1.5,-0.5]\cup[0.5,1.5])$ and Gaussian noise with $\sigma=0.6$; nonlinear SEMs use width-100 one-hidden-layer MLP mechanisms. Inputs are not standardized. The baselines are DAGMA, NOTEARS, GOLEM, COSMO and SDCD; the main text emphasizes DAGMA as the closest single-adjacency continuous baseline. DAGMA was run with its default hyperparameters at a reduced iteration budget: 90,000 steps against its default of 180,000 for linear SEMs, and 40,000 against 230,000 for nonlinear SEMs. Recovery is scored on the learned effective adjacency $A$ with directed edgewise SHD (dSHD; a reversed edge counts as two edits) and directed F1. RAW means thresholded outputs (for GOLEM in Figure 8, its post-hoc pruned output; paper Appendix D.2).

{{< rawhtml >}}
<div class="smnc-table-wrap">
<table class="smnc-table" id="smnc-d100-table">
  <caption><strong>Table 1.</strong> Cue-free RAW results at $d=100$. Each cell reports mean &plusmn; sample standard deviation over 5 datasets.</caption>
  <thead>
    <tr>
      <th rowspan="3">ER</th>
      <th colspan="4">Gaussian linear SEMs</th>
      <th colspan="4">Gaussian nonlinear SEMs</th>
    </tr>
    <tr>
      <th colspan="2">bounded WG + SMNC</th>
      <th colspan="2">DAGMA</th>
      <th colspan="2">induced + SMNC</th>
      <th colspan="2">DAGMA</th>
    </tr>
    <tr>
      <th>dSHD &darr;</th><th>F1-dir &uarr;</th>
      <th>dSHD &darr;</th><th>F1-dir &uarr;</th>
      <th>dSHD &darr;</th><th>F1-dir &uarr;</th>
      <th>dSHD &darr;</th><th>F1-dir &uarr;</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>2</td>
      <td>2.20 &plusmn; 3.19</td><td><strong>0.99 &plusmn; 0.01</strong></td>
      <td><strong>2.00 &plusmn; 3.08</strong></td><td><strong>0.99 &plusmn; 0.01</strong></td>
      <td>69.80 &plusmn; 23.86</td><td><strong>0.83 &plusmn; 0.05</strong></td>
      <td><strong>68.80 &plusmn; 23.53</strong></td><td>0.82 &plusmn; 0.06</td>
    </tr>
    <tr>
      <td>4</td>
      <td><strong>22.80 &plusmn; 17.05</strong></td><td><strong>0.97 &plusmn; 0.02</strong></td>
      <td>48.00 &plusmn; 41.36</td><td>0.94 &plusmn; 0.05</td>
      <td><strong>85.40 &plusmn; 11.28</strong></td><td><strong>0.89 &plusmn; 0.01</strong></td>
      <td>116.60 &plusmn; 8.08</td><td>0.84 &plusmn; 0.01</td>
    </tr>
    <tr>
      <td>6</td>
      <td><strong>20.80 &plusmn; 15.01</strong></td><td><strong>0.98 &plusmn; 0.01</strong></td>
      <td>88.20 &plusmn; 47.33</td><td>0.93 &plusmn; 0.04</td>
      <td><strong>127.00 &plusmn; 23.40</strong></td><td><strong>0.89 &plusmn; 0.02</strong></td>
      <td>204.20 &plusmn; 6.02</td><td>0.80 &plusmn; 0.01</td>
    </tr>
    <tr>
      <td>7</td>
      <td><strong>58.80 &plusmn; 22.17</strong></td><td><strong>0.96 &plusmn; 0.01</strong></td>
      <td>102.20 &plusmn; 47.01</td><td>0.93 &plusmn; 0.03</td>
      <td><strong>173.60 &plusmn; 28.08</strong></td><td><strong>0.87 &plusmn; 0.02</strong></td>
      <td>290.60 &plusmn; 12.66</td><td>0.75 &plusmn; 0.02</td>
    </tr>
    <tr>
      <td>8</td>
      <td><strong>248.40 &plusmn; 103.58</strong></td><td><strong>0.84 &plusmn; 0.06</strong></td>
      <td>376.80 &plusmn; 206.54</td><td>0.78 &plusmn; 0.11</td>
      <td><strong>247.00 &plusmn; 36.86</strong></td><td><strong>0.82 &plusmn; 0.03</strong></td>
      <td>390.40 &plusmn; 27.61</td><td>0.69 &plusmn; 0.03</td>
    </tr>
  </tbody>
</table>
</div>
{{< /rawhtml >}}

Bold follows the paper's table.

**Linear SEMs.** Bounded WG + SMNC is competitive with or better than DAGMA in denser regimes while keeping high directed F1. It reduces dSHD from 48.0 to 22.8 at ER = 4, from 88.2 to 20.8 at ER = 6, from 102.2 to 58.8 at ER = 7, and from 376.8 to 248.4 at ER = 8. At ER = 2 all methods are close under RAW evaluation.

**Nonlinear SEMs.** The induced-structure variant shows the same pattern: dSHD 116.6 vs. 85.4 at ER = 4 and 390.4 vs. 247.0 at ER = 8, and a close match at ER = 2. The nonlinear solver also differs from the DAGMA baseline outside the cycle term (wider MLP, extra outer stage, different $\lambda_1$ and $\mu_{\mathrm{init}}$), so this comparison does not isolate SMNC alone.

**Context for the comparison.**

- Baseline budgets and hyperparameters were not matched to SMNC's (paper Appendix D.2).
- The paper also ran DAGMA with SMNC's archived settings on the 45 linear ER = 8 datasets ($d=20$ to $100$). Mean RAW dSHD was 215.3 for DAGMA with those settings, 172.5 for DAGMA with its reported settings, and 104.2 for SMNC. SMNC had a lower dSHD than the matched DAGMA run on 37 of the 45 datasets.
- SMNC's per-dataset $\lambda_1$, threshold and conditioning switch are archived, but how they were chosen is not recorded.
- No benchmark isolates scale normalization from the closure head and the factorization; raw closure and SMNC are compared only in the controlled probes.
- NOTEARS (DAGrad's default Adam run) is worse than both DAGMA and SMNC in all 61 $(d,s_0)$ settings, under RAW and TOPK, on both SEM types. GOLEM, COSMO and SDCD results are in the paper's Appendix D.1.

{{< figure src="figures/raw_dshd_across_d.png" alt="Six panels of RAW dSHD against graph size d for ER 2, 4 and 8 on linear and nonlinear SEMs, with curves for SMNC, DAGMA, NOTEARS, GOLEM, COSMO and SDCD." caption=`<span class="figure-number">Figure 8 (Appendix D.1): </span>**RAW dSHD across graph size $d$** for ER $=2,4,8$ (columns), Gaussian linear (top) and nonlinear (bottom) SEMs. Lines show the mean over 5 datasets and bands one standard deviation; lower is better. SMNC denotes bounded WG + SMNC (linear) and induced + SMNC (nonlinear). GOLEM was not run on the nonlinear SEMs. Baseline budgets and hyperparameters were not matched to SMNC's (Appendix D.2).` width="100%" >}}

---

## Limitations {#limitations}

From the paper:

- **Numerical closure.** The theory analyzes an exact soft scan and its hard limits. Linear training uses shifted exponential float32 GEMMs that can underflow cycle logits, nonlinear training uses a clamped GEMM with artificial path evidence on acyclic supports, and the nonlinear barrier guard can accept points outside the M-matrix domain. The reported benchmarks were produced with these heads, so the score and gradient bounds should not be read as guarantees on the training dynamics.
- **Local gradient scaling.** The $\Theta(1/L)$ factor holds only at the minimal covering scale. The final-scale readout used in the cue-free linear runs weights a length-$L$ cycle by $2^{-K}=\Theta(1/d)$, and the soft all-scale readout of the nonlinear runs mixes these factors across scales.
- **Scope of the evidence.** Gains are shown mainly on synthetic Gaussian linear and nonlinear SEMs, with RAW evaluation in the main text. A causal reading depends on assumptions such as causal sufficiency, faithfulness or model-specific identifiability, and on benchmark design.
- **Cues.** Positive reachability cues constrain path-level relations and generally do not identify a unique edge. In the exploratory $d=100$ nonlinear ablation, gains from soft supervision vary with graph regime, preprocessing and output threshold. Their benefit may depend on cue accuracy, and the Sachs cues were filtered with the reference DAG.
- **Hyperparameters.** The pipeline adds $\beta$, $\tau_g$ and the closure-loss weights; broader robustness to graph families, sampling regimes and hyperparameter choices remains open.
- **Cost.** The scan needs $K=\lceil\log_2 d\rceil$ dense $d\times d$ products, which costs more time and memory than a power-iteration spectral penalty as $d$ grows. The unstandardized benchmarks depart from SDCD's z-scoring protocol, so they do not test that regime.

---

## Poster {#poster}

{{< figure src="figures/poster_preview.png" alt="Preview of the NeurIPS 2026 poster for SMNC." caption=`NeurIPS 2026 poster. Click the image to open the PDF.` link="/publication/feng-structurally-separated-dag-neurips-2026/feng-yan-smnc-neurips2026-poster.pdf" width="100%" >}}

---

## Resources {#resources}

- **Paper (camera-ready PDF, 41 pages including the NeurIPS checklist):** [feng-yan-smnc-neurips2026.pdf](/publication/feng-structurally-separated-dag-neurips-2026/feng-yan-smnc-neurips2026.pdf)
- **arXiv:** [arXiv:2611.10860](https://arxiv.org/abs/2611.10860)
- **Code:** [github.com/oOLearnCodeOo/causalclosure](https://github.com/oOLearnCodeOo/causalclosure)
- **Poster:** [NeurIPS 2026 poster (PDF)](/publication/feng-structurally-separated-dag-neurips-2026/feng-yan-smnc-neurips2026-poster.pdf)
- **Interactive demo:** [SMNC closure lab](/demo/smnc-closure-lab/)
- **Venue:** NeurIPS 2026 Main Track ([poster page](https://neurips.cc/virtual/2026/poster/150754))
- **Funding (from the paper's acknowledgments):** "This material is based upon work supported by the National Science Foundation under Grant No. 2450946. Any opinions, findings, and conclusions or recommendations expressed in this material are those of the authors and do not necessarily reflect the views of the National Science Foundation. This research is being performed using funding received from the U.S. Department of Energy Office of Nuclear Energy's Nuclear Energy University Programs under Award Number DE-NE0009383. The views and opinions of the authors expressed herein do not necessarily state or reflect those of the United States Government or any agency thereof."

---

## BibTeX {#bibtex}

```bibtex
@inproceedings{feng2026structurally,
  title     = {Structurally Separated DAG Learning with Multi-Scale Normalized Closure},
  author    = {Feng, Shuai and Yan, Hao},
  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},
  year      = {2026},
  note      = {arXiv:2611.10860}
}
```

{{< rawhtml >}}
<script>
(function(){
  // The two SMNC widgets above (closure explorer and cycle-breaking simulator) post
  // {type: 'smnc-widget-resize', height: <px>} on load and resize. Set the matching
  // iframe to that height so it never shows an inner scrollbar. Debounced: a widget's
  // first report can be a transient height, so apply only after a short quiet period.
  var ids = ['smnc-explorer-frame', 'smnc-sim-frame'];
  var pending = {};
  window.addEventListener('message', function(ev){
    if (!ev.data || ev.data.type !== 'smnc-widget-resize') return;
    var h = Math.ceil(Number(ev.data.height));
    if (!isFinite(h) || h <= 0) return;
    for (var i = 0; i < ids.length; i++){
      var id = ids[i];
      var el = document.getElementById(id);
      if (el && el.contentWindow === ev.source){
        if (pending[id]) clearTimeout(pending[id]);
        pending[id] = setTimeout(function(elRef, hRef){
          return function(){ elRef.style.height = hRef + 'px'; };
        }(el, h), 150);
        break;
      }
    }
  });
})();
</script>
{{< /rawhtml >}}
