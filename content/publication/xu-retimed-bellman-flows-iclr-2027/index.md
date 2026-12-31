---
title: "Retimed Bellman Flows: Escaping the Impossible Triangle of Velocity Bootstrapping"
author: ["Hao Yan"]
tags: ["Software", "ReinforcementLearning", "DistributionalRL", "FlowMatching", "ICLR", "featured"]
draft: false
featured: true
layout: 'project-page'
authors:
- Boyang Xu
- Shengzhe Chen
- Hao Yan
publication_types:
- paper-conference
publication: '*International Conference on Learning Representations (ICLR)*'
date: '2026-12-17'
year: '2027'
url: /xu-retimed-bellman-flows-iclr-2027/
url_pdf: 'https://arxiv.org/abs/2609.32828'
url_code: 'https://github.com/BoyangASU/retimed-bellman-flows'
url_project: '/xu-retimed-bellman-flows-iclr-2027/'
abstract: 'Flow critics learn return distributions by transporting Gaussian noise to Bellman endpoints via continuous velocity fields. While velocity bootstrapping stabilizes training by querying a successor teacher, existing methods face a structural dilemma: on straight paths, no residual-free same-time affine mapping can preserve Gaussian initial noise while maintaining an unbiased target. To overcome this limitation, we introduce Retimed Bellman Flows (ReBF). ReBF queries the teacher critic at a dynamically shifted earlier flow time, aligning intermediate student and teacher trajectories. By combining this retimed clock with fresh, decoupled noise generation, ReBF constructs a provably conditionally unbiased velocity target that preserves the Bellman fixed point and contracts under Wasserstein distances. Empirically, ReBF learns markedly more accurate return distributions than existing flow critics, remains competitive on standard offline control benchmarks, and yields substantial gains in long-horizon and risk-sensitive control.'
summary: 'Flow-matching distributional RL that queries the successor teacher at a retimed, earlier flow time and generates the successor return with fresh noise. The bootstrapped velocity target is conditionally unbiased and the backup is conjugate to the Bellman map. More accurate return laws than PCBF and Value Flows, competitive offline RL on 38 OGBench and D4RL tasks, and large gains on long-horizon and risk-sensitive control.'
projects: ['nsf-post-disaster-damage']
---

## Overview {#overview}

**Retimed Bellman Flows (ReBF)** is a flow-matching critic for distributional
reinforcement learning. It learns the full return law by transporting Gaussian noise to
Bellman targets, and it bootstraps the velocity field from a successor teacher, as
[PCBF](/xu-path-coupled-icml-2026/) and Value Flows do. ReBF changes two things:

- **Retimed query.** The teacher is read at an earlier flow time
  $\tau(t)=\tilde\gamma t/\alpha(t)$, with $\alpha(t)=1-(1-\tilde\gamma)t$, so each student
  point is an exact affine image of a teacher query.
- **Decoupled generation.** The successor return is generated with fresh noise
  ($\rho_1=0$), the pairing under which the critic learns its own velocity field.

Together, these make the bootstrapped target conditionally unbiased. The update is the
Bellman map $x\mapsto r+\tilde\gamma x$ when fields are read through their predicted
endpoints. The time shift is fixed by the discount, so it adds no tuning parameter and no
extra network evaluation.

Accepted at **[ICLR 2027](https://iclr.cc)**.

{{< figure src="figures/fig_framework.png" alt="Three ways to bootstrap a velocity: Value Flows, PCBF, and ReBF" caption=`<span class="figure-number">Figure 1: </span>**Three ways to bootstrap a velocity.** (a) Value Flows: same-time affine, but $Z_0\neq X_0$. (b) PCBF: source-consistent and same-time, with a residual in $X_0$. (c) **ReBF:** retimed query, independent noise.` width="95%" >}}

---

## FlowCritics Comparison: ReBF vs PCBF vs Value Flows {#training-videos}

The viewer below retrains the three critics with the paper's trainer and configuration (seed 0)
and replays the learned flow over training. Pick an environment, then drag the checkpoint slider
or press Play: it shows the velocity field, paths from the same source noise at every checkpoint,
the endpoint histogram against the exact law, and $W_1$ against training step. On the OGBench
teleport maze it shows the return mean and standard-deviation maps. These are single-seed runs;
the multi-seed tables below are the citable numbers.

{{< rawhtml >}}
<div class="rebf-interactive">
<iframe id="rebf-interactive-frame" src="interactive/index.html" title="Interactive training animation: ReBF vs PCBF vs Value Flows" loading="lazy" style="width:100%;height:1100px;border:1px solid #e6e6e6;border-radius:8px;background:#fff"></iframe>
<p style="font-size:14px;margin:6px 0 0"><a href="interactive/index.html" target="_blank" rel="noopener">Open the interactive viewer full screen</a></p>
</div>
<script>
(function(){var f=document.getElementById('rebf-interactive-frame');if(!f)return;
function fit(){try{var d=f.contentDocument;if(d&&d.body){f.style.height=(d.documentElement.scrollHeight+4)+'px';}}catch(e){}}
f.addEventListener('load',function(){fit();try{new ResizeObserver(fit).observe(f.contentDocument.body);}catch(e){}});})();
</script>
{{< /rawhtml >}}

---

## Animated Demo {#animation}

**Which successor point does the teacher read?** The same-time query (blue) sits off the
current path; the retimed query $\xi_t=(X_t-tR)/\alpha(t)$ (red) lands exactly on the
successor path at the slower clock $\tau(t)$.

{{< figure src="figures/vid_clock.gif" alt="Animation of the same-time and retimed successor queries along the flow" caption=`The retimed clock $\tau(t)=\gamma t/\alpha(t)$ runs slower than $t$ (right). Its query lies on the successor path at every flow time (left).` width="100%" max_width="980px" >}}

{{< figure src="figures/vid_centering.gif" alt="Animation of the binned regression target against the true velocity for retimed and same-time queries" caption=`**Conditional centering.** Binned regression targets $\mathbb E[u\mid z]$ against the true velocity $v_t^\star(z)$ as $t$ sweeps from 0 to 1: the retimed target stays on $v_t^\star$, the same-time target tilts away.` width="100%" max_width="980px" >}}

---

## Motivation {#motivation}

A flow critic must respect the distributional Bellman equation
$X_1\overset{d}{=}R+\tilde\gamma X_1'$ at $t=1$. Flow matching also needs a full
trajectory over $t\in[0,1]$. Velocity bootstrapping replaces the noisy sampled chord
$X_1'-X_0$ with a frozen successor teacher, so its quality depends on **where along the
successor path the teacher is queried**.

We ask for three properties of the bootstrapped target:

- **(S) Source consistency:** the path starts from the same standard Gaussian used at
  generation.
- **(A) Affinity:** the student point is an affine image of the teacher query, so the
  query is determined by the student point and the transition.
- **(D) Decoupled generation:** the successor return is generated with fresh noise,
  $\rho_1=0$.

{{< rawhtml >}}
<style>
  .pcbf-results-wrap { overflow-x: auto; margin: 1.25rem 0; }
  table.pcbf-results {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.92rem;
    font-family: 'Noto Sans', sans-serif;
    background: #fff;
  }
  table.pcbf-results th, table.pcbf-results td {
    padding: 8px 10px;
    text-align: center;
    border-bottom: 1px solid #e6e6e6;
  }
  table.pcbf-results thead tr.group th {
    background: #f5f7fa;
    font-weight: 700;
    border-bottom: 1px solid #d6d9df;
  }
  table.pcbf-results td.domain, table.pcbf-results th.domain {
    text-align: left;
    font-weight: 500;
    white-space: nowrap;
  }
  table.pcbf-results tr.proposed {
    background: #eaf3ff;
    font-weight: 700;
  }
  table.pcbf-results tr.proposed td { border-bottom: 1px solid #c9def5; }
  table.pcbf-results td.best { color: #0a66c2; font-weight: 700; }
  table.pcbf-results caption {
    caption-side: top;
    text-align: left;
    padding: 0.25rem 0 0.75rem 0;
    font-size: 0.95rem;
    color: #444;
  }
</style>

<div class="pcbf-results-wrap">
<table class="pcbf-results">
  <caption><strong>Table 1.</strong> Which design properties each flow critic satisfies.</caption>
  <thead><tr class="group"><th class="domain">Method</th><th>Source consistency (S)</th><th>Affinity (A)</th><th>Decoupled generation (D)</th></tr></thead>
  <tbody>
    <tr><td class="domain">Value Flows</td><td>✗ starts at $R+\gamma\tilde X_0$</td><td>✓ $Z_t=R+\gamma X'_t$</td><td>✗</td></tr>
    <tr><td class="domain">PCBF</td><td>✓ at $X_0$</td><td>✗ residual in $X_0$</td><td>✗</td></tr>
    <tr class="proposed"><td class="domain">ReBF (Ours)</td><td>✓ at $X_0$</td><td>✓ warped affine</td><td>✓</td></tr>
  </tbody>
</table>
</div>
{{< /rawhtml >}}

**The obstruction.** On the straight path, once $tR$ is removed the student point weights
$(X_0, X_1')$ as $(1-t,\ \tilde\gamma t)$. A same-time successor point weights them as
$(1-t,\ t)$. For $0<\tilde\gamma<1$, no same-time affine lift with a time-only scale
removes the residual for every endpoint pair. PCBF's same-time path keeps a residual
$(1-t)(1-\tilde\gamma)X_0$:

$$
X_t = tR+\tilde\gamma X'_t+(1-t)(1-\tilde\gamma)X_0 .
$$

---

## Method: Retimed Bellman Flows {#method}

### The retimed clock {#clock}

ReBF keeps the source-consistent student path
$X_t=(1-t)X_0+t(R+\tilde\gamma X_1')$ and rewrites it with a warped successor clock:

$$
X_t = tR+\alpha(t)\,X'_{\tau(t)},\qquad X'_{\tau(t)}=(1-\tau(t))X_0+\tau(t)X_1'.
$$

Matching the coefficients of $X_0$ and $X_1'$ gives

$$
\alpha(t)=1-(1-\tilde\gamma)t,\qquad
\tau(t)=\frac{\tilde\gamma t}{\alpha(t)},\qquad
\xi_t=X'_{\tau(t)}=\frac{X_t-tR}{\alpha(t)} .
$$

For $0<\tilde\gamma<1$ and $0\lt t\lt 1$, $\tau(t)\lt t$: the successor clock runs slower,
because discounting shrinks the successor return. The query $\xi_t$ is a function of the
current point and the transition alone.

### Velocity target {#target}

Differentiating the affine relation gives the sample velocity
$Y=R-(1-\tilde\gamma)\xi_t+g(t)(X_1'-X_0)$ with gain $g(t)=\tilde\gamma/\alpha(t)$.
Replacing a fraction $\kappa$ of the sampled chord with the teacher gives

$$
u_\kappa = R-(1-\tilde\gamma)\xi_t+g(t)\Big\{(1-\kappa)(X_1'-X_0)+\kappa\,\bar v\big(\tau(t),\xi_t\mid H\big)\Big\}.
$$

With a matched teacher, every $\kappa$ has the same conditional mean, and ReBF uses full
correction ($\kappa=1$). The gain $g(t)$ rises from $\tilde\gamma$ at $t=0$ to $1$ at
$t=1$; PCBF uses a fixed gain.

### Decoupled generation {#coupling}

The generation noise is $X_0'=\rho_1X_0+\sqrt{1-\rho_1^2}\,E$, with $E\sim\mathcal N(0,I)$
independent. ReBF sets $\rho_1=0$, so the successor return is drawn independently of the
path noise. PCBF sets $\rho_1=1$. Under independence, the teacher the target requires is the
marginal field the critic already learns.

---

## Theory {#theory}

**Main result.** Reading the teacher at the retimed point $\xi_t=(X_t-tR)/\alpha(t)$ and time $\tau(t)$ is the only affine query that makes one backup act exactly like the Bellman map $x\mapsto r+\tilde\gamma x$. A same-time query does this only when $\tilde\gamma=1$.

- **Unbiased target.** With a coupling-matched teacher, the correction term has zero conditional mean, so the target is unbiased for every correction weight $\kappa$.
- **Right fixed point.** With fresh generation noise and the critic as its own teacher, the population target is the Bellman velocity operator $\mathcal C^\pi$ on canonical fields. $\mathcal C^\pi$ has a unique fixed point, the field of the true return law, and contracts in $W_p$ at rate at most $\gamma$.
- **Small offsets add up (Figure 2).** On a one-state Gaussian self-loop, same-time updates converge to a law whose variance is $(1+\tilde\gamma)$ times too large, about $0.33$ standard deviations off as $\tilde\gamma\to1$, even though each single update's error goes to zero. ReBF stays exact.

Full statements, assumptions and proofs are in Section 5 and the appendix of the [paper](https://arxiv.org/abs/2609.32828).

{{< figure src="figures/clock_offset_bias.png" alt="Exact Gaussian self-loop: one-backup error, fixed-point error, and their ratio" caption=`<span class="figure-number">Figure 2: </span>**A small clock offset still gives a large fixed-point error.** Exact Gaussian self-loop for $\tilde\gamma\in[0.5,0.999]$. (a) One-backup errors of the biased arms shrink as $\tilde\gamma\to1$. (b) Their fixed-point errors approach nonzero values. (c) The ratio grows with the effective horizon $1/(1-\tilde\gamma)$. ReBF recovers the exact fixed point at every $\tilde\gamma$.` width="95%" >}}

---

## Policy Evaluation: Return-Law Fidelity {#policy-evaluation}

We compare critics with fixed architectures and budgets on three MRPs with exact return
laws (**Bernoulli**, **Solitaire**, **Discrete-MC**), 16-dimensional successor features in
**four-rooms**, and **pointmaze-teleport** from OGBench. The metric is the $W_1$ distance to
the ground-truth or Monte Carlo reference law.

{{< rawhtml >}}
<div class="pcbf-results-wrap">
<table class="pcbf-results">
  <caption><strong>Table 2.</strong> $W_1$ to the reference return law (lower is better; mean ± s.e. over seeds). PCBF (tuned) uses its best correction weight $\kappa^\star$.</caption>
  <thead><tr class="group"><th class="domain">Environment</th><th>BCFM</th><th>PCBF</th><th>PCBF (tuned)</th><th>FloQ</th><th>Value Flows</th><th>ReBF (Ours)</th></tr></thead>
  <tbody>
    <tr><td class="domain">Bernoulli</td><td>0.0181</td><td>0.0493</td><td>0.0180</td><td>0.184</td><td>0.122</td><td class="best">0.0151</td></tr>
    <tr><td class="domain">Solitaire</td><td>0.147</td><td>0.677</td><td>0.154</td><td>1.464</td><td>1.334</td><td class="best">0.0878</td></tr>
    <tr><td class="domain">Discrete-MC</td><td>0.517</td><td>0.617</td><td>0.493</td><td>1.950</td><td>6.903</td><td class="best">0.298</td></tr>
    <tr><td class="domain">four-rooms (16-dim SF)</td><td>0.0523</td><td>0.0410</td><td>0.0394</td><td>0.372</td><td>0.241</td><td class="best">0.0282</td></tr>
    <tr><td class="domain">pointmaze-teleport</td><td>22.6</td><td>19.5</td><td>19.9</td><td>28.3</td><td>60.4</td><td class="best">14.6</td></tr>
  </tbody>
</table>
</div>
{{< /rawhtml >}}

ReBF has the lowest $W_1$ in every environment: $1.19$–$1.75\times$ lower than PCBF with
its best $\kappa$. Most critics get the mean nearly right. What separates them is the
shape of the law.

{{< figure src="figures/fig_flowmaps_4row.png" alt="Learned flow fields and generated return distributions for ReBF, PCBF, Value Flows and FLOQ" caption=`<span class="figure-number">Figure 3: </span>**Learned flow fields and return distributions.** Velocity streamlines, sample trajectories from $t=0$ to $t=1$, and terminal return histograms (purple) against Monte Carlo ground truth (dashed) for ReBF, PCBF, Value Flows and FLOQ.` width="85%" >}}

### Both retiming and decoupling are needed {#ablation}

{{< figure src="figures/fig_composite.png" alt="Effect of correction weight, noise coupling, and training dynamics" caption=`<span class="figure-number">Figure 4: </span>**Why ReBF wins.** (a) Correction weight $\kappa$ across clock and coupling variants: ReBF is best at full correction. (b) Noise coupling $\rho_1$ at $\kappa=1$: retiming helps under independent noise. (c) Training dynamics on Solitaire: decoupling the noise lowers PCBF's final $W_1$ by $2.7\times$, and retiming lowers it by a further $2.1\times$.` width="95%" >}}

Neither change works alone. Retiming lowers $W_1$ under independent noise
($\rho_1=0$) but not under shared noise ($\rho_1=1$). For scalar returns, shared noise
already makes the same-time query recoverable, so retiming has nothing to fix there. With
shared noise, a critic reused as its own teacher plateaus at a biased level: PCBF's
Solitaire error falls and then rises.

{{< figure src="figures/retime_ablation_longhorizon.png" alt="Retiming ablation in long-horizon policy evaluation" caption=`<span class="figure-number">Figure 5: </span>**Retiming still matters at realistic discounts.** Fixed expert policy on humanoidmaze-medium, humanoidmaze-large and antmaze-giant ($\tilde\gamma\approx0.995$). Removing retiming, with everything else fixed, raises $W_1$ to the Monte Carlo law by $1.3$–$1.8\times$.` width="95%" >}}

---

## Offline RL Benchmarks {#offline-rl-benchmarks}

We evaluate ReBF on **38 offline RL tasks**: 30 OGBench single-task variants (four
state-based manipulation domains and two pixel-based domains) and eight D4RL Adroit tasks.

{{< rawhtml >}}
<div class="pcbf-results-wrap">
<table class="pcbf-results">
  <caption><strong>Table 3.</strong> Offline RL results on OGBench and D4RL Adroit. Success rates (%) for OGBench (5 tasks per domain) and normalized scores for D4RL. 8 seeds (4 for pixel tasks). Highlighted values are within 95% of the best method on each domain.</caption>
  <thead><tr class="group"><th class="domain">Domain</th><th>IQN</th><th>CODAC</th><th>FloQ</th><th>FQL</th><th>IQL</th><th>Value Flows</th><th>PCBF</th><th>ReBF (Ours)</th></tr></thead>
  <tbody>
    <tr><td class="domain">cube-double-play</td><td>42 ± 8</td><td>61 ± 6</td><td>47 ± 14</td><td>29 ± 6</td><td>6 ± 2</td><td>69 ± 4</td><td>70 ± 7</td><td class="best">76 ± 6</td></tr>
    <tr><td class="domain">scene-play</td><td>40 ± 1</td><td>55 ± 1</td><td class="best">58 ± 4</td><td>56 ± 2</td><td>28 ± 3</td><td class="best">59 ± 4</td><td class="best">58 ± 3</td><td class="best">60 ± 4</td></tr>
    <tr><td class="domain">puzzle-4×4-play</td><td>27 ± 4</td><td>20 ± 18</td><td>28 ± 6</td><td>17 ± 5</td><td>7 ± 2</td><td>27 ± 4</td><td>32 ± 5</td><td class="best">36 ± 8</td></tr>
    <tr><td class="domain">cube-triple-play</td><td>6 ± 0</td><td>2 ± 1</td><td>8 ± 3</td><td>4 ± 2</td><td>1 ± 1</td><td class="best">14 ± 3</td><td>6 ± 3</td><td>12 ± 4</td></tr>
    <tr><td class="domain">D4RL adroit (8 tasks)</td><td>66 ± 5</td><td class="best">69 ± 1</td><td class="best">70 ± 3</td><td class="best">71 ± 4</td><td class="best">70</td><td>65 ± 2</td><td class="best">70 ± 2</td><td class="best">69 ± 1</td></tr>
    <tr><td class="domain">visual-antmaze-teleport</td><td>4 ± 2</td><td>—</td><td>—</td><td>5 ± 2</td><td>6 ± 4</td><td>13 ± 4</td><td class="best">14 ± 4</td><td>13 ± 3</td></tr>
    <tr><td class="domain">visual-cube-double-play</td><td>1 ± 0</td><td>—</td><td>—</td><td>6 ± 1</td><td>11 ± 6</td><td class="best">13 ± 2</td><td>3 ± 1</td><td>3 ± 1</td></tr>
  </tbody>
</table>
</div>
{{< /rawhtml >}}

ReBF leads on cube-double and puzzle-4×4 and is competitive elsewhere. A lower $W_1$ does
not always change control here: the extractor ranks actions by their mean, and most of
these tasks are close to deterministic. Removing retiming alone, with $\rho_1=0$ and
everything else fixed, lowers cube-double from 76% to 63% ($\gamma=0.995$). On puzzle-4×4
the drop (36% to 32%) is within seed variance.

---

## When Does a Better Critic Improve Control? {#when-it-matters}

The gains are largest when the decision reads the tail of the return law, when the
horizon is long, or when data are limited. In each comparison below, ReBF and PCBF share
the data, actor, candidate actions and extractor. Only the critic loss differs.

### Risk-sensitive control on Stochastic-D4RL {#risky}

Six Stochastic-D4RL datasets add random hazard penalties, and falls end the episode for
Hopper and Walker2d. Actions are chosen by $\mathrm{CVaR}_{0.1}$.

{{< rawhtml >}}
<div class="pcbf-results-wrap">
<table class="pcbf-results">
  <caption><strong>Table 4.</strong> CVaR<sub>0.1</sub> policy at the final checkpoint (3 seeds × 512 episodes). $W_1$ is measured against the Monte Carlo return law of each method's own policy, averaged over 8 start states.</caption>
  <thead><tr class="group"><th class="domain">Dataset</th><th>CVaR<sub>0.1</sub> return ↑<br>PCBF / ReBF</th><th>Fall rate ↓<br>PCBF / ReBF</th><th>$W_1$ ↓<br>PCBF / ReBF</th></tr></thead>
  <tbody>
    <tr><td class="domain">Hopper-medium-replay</td><td>−15 / <b>1029</b></td><td>0.85 / <b>0.03</b></td><td>129 / <b>25</b></td></tr>
    <tr><td class="domain">Walker2d-medium-replay</td><td>110 / <b>1170</b></td><td>0.29 / <b>0.05</b></td><td>248 / <b>34</b></td></tr>
    <tr><td class="domain">HalfCheetah-medium-replay</td><td>326 / <b>384</b></td><td>—</td><td>298 / <b>63</b></td></tr>
    <tr><td class="domain">Hopper-medium-expert</td><td>1405 / <b>1637</b></td><td>0.05 / <b>0.00</b></td><td>94 / <b>20</b></td></tr>
    <tr><td class="domain">Walker2d-medium-expert</td><td>1995 / <b>2216</b></td><td>0.00 / 0.00</td><td>90 / <b>24</b></td></tr>
    <tr><td class="domain">HalfCheetah-medium-expert</td><td>1040 / <b>1071</b></td><td>—</td><td>206 / <b>29</b></td></tr>
  </tbody>
</table>
</div>
{{< /rawhtml >}}

ReBF has a $3.8$–$7.3\times$ lower $W_1$ and a higher CVaR return on all six datasets.
PCBF's predicted laws sit well below the true returns of its own policy, so a CVaR
extractor cannot tell safe actions from risky ones.

{{< figure src="figures/risky_d4rl_returnlaw_seed0_state0.png" alt="Learned return distributions on Stochastic-D4RL" caption=`<span class="figure-number">Figure 6: </span>**Learned return laws on Stochastic-D4RL.** Each row is one dataset. Second column: predicted law (colored) against the Monte Carlo law of that method's policy (grey) from one start state. Third and fourth columns: $W_1$ averaged over 8 start states and the CVaR<sub>0.1</sub> return.` width="90%" >}}

The two clips below show the learned policies acting in the risky environments. In each clip,
ReBF (left) and PCBF (right) start from the same state and choose actions by
$\mathrm{CVaR}_{0.1}$. The clips show the first 500 steps of each episode, slowed down.

{{< rawhtml >}}
<style>
.rebf-clips{display:flex;flex-direction:column;gap:1.6rem;margin:1.5rem auto;max-width:900px}
.rebf-clip{margin:0 !important;padding:0 !important}
.rebf-clip video{display:block;width:100%;aspect-ratio:1288/552;height:auto;border-radius:6px;background:#dfe5ea}
.rebf-clip figcaption{margin-top:.6rem;color:#555;font-size:.95rem;text-align:left}
</style>
<div class="rebf-clips">
  <figure class="rebf-clip">
    <video data-lazy-clip muted loop playsinline controls preload="none" poster="videos/rebf_vs_pcbf_hopper_poster.jpg" aria-label="Hopper-medium-replay: ReBF on the left keeps hopping while PCBF on the right falls">
      <source data-src="videos/rebf_vs_pcbf_hopper.mp4" type="video/mp4">
    </video>
    <figcaption><strong>Video 1: Hopper-medium-replay, ReBF (left) vs PCBF (right).</strong> Two example episodes (7 and 10) where PCBF falls, at steps 212 and 234. ReBF is still hopping at step 500 in both. A red border marks a step where a random penalty hits. Over Table 4's evaluation, PCBF falls in 85% of Hopper episodes and ReBF in 3%.</figcaption>
  </figure>
  <figure class="rebf-clip">
    <video data-lazy-clip muted loop playsinline controls preload="none" poster="videos/rebf_vs_pcbf_walker2d_poster.jpg" aria-label="Walker2d-medium-replay: ReBF on the left keeps walking while PCBF on the right falls">
      <source data-src="videos/rebf_vs_pcbf_walker2d.mp4" type="video/mp4">
    </video>
    <figcaption><strong>Video 2: Walker2d-medium-replay, ReBF (left) vs PCBF (right).</strong> Two example episodes (1 and 18) where PCBF falls, at steps 241 and 391. ReBF is still walking at step 500 in both. A red border marks a step where a random penalty hits. Falls are rarer here: over Table 4's evaluation, PCBF falls in 29% of Walker2d episodes and ReBF in 5%.</figcaption>
  </figure>
</div>
<script>
(function(){
  // Load and play each clip only when it scrolls into view; pause it when it leaves.
  var vids = document.querySelectorAll('video[data-lazy-clip]');
  function load(v){ if (v.dataset.loaded) return; v.querySelectorAll('source[data-src]').forEach(function(s){ s.src = s.dataset.src; }); v.load(); v.dataset.loaded = '1'; }
  if (!('IntersectionObserver' in window)) { vids.forEach(function(v){ load(v); }); return; }
  var io = new IntersectionObserver(function(es){ es.forEach(function(e){ var v = e.target;
    if (e.isIntersecting) { load(v); var p = v.play(); if (p && p.catch) p.catch(function(){}); } else if (!v.paused) { v.pause(); } }); }, {rootMargin:'200px 0px', threshold:0.25});
  vids.forEach(function(v){ io.observe(v); });
})();
</script>
{{< /rawhtml >}}

### Long-horizon control {#long-horizon}

On antmaze-teleport (episodes up to about 1,000 steps, with stochastic teleporters) and
humanoidmaze-medium (up to about 2,000 steps), ReBF's mean-extractor success rate is
35.4% vs. 30.0% and 20.8% vs. 13.4%. When actions are chosen by
$\mathrm{CVaR}_{0.1}$, PCBF falls to 8.5% and 10.6%, while ReBF keeps 31.7% and 18.4%.
These runs use a single seed and are indicative.

### Limited data {#limited-data}

With the same random 25% of OGBench episodes, ReBF raises the average success rate from
7.2% to 14.4% on cube-double and from 16.8% to 28.4% on puzzle-4×4. It is better on nine
of the ten tasks.

---

## Key Contributions {#key-ideas}

- **An impossibility result.** On the straight source path, no residual-free same-time
  affine lift with a time-only scale holds for every endpoint pair.
- **A retimed query.** The teacher is read at $\tau(t)=\tilde\gamma t/\alpha(t)$. This is
  the unique such affine lift conjugate to the Bellman map, and it needs no extra
  hyperparameter or network evaluation.
- **An unbiased bootstrapped target.** With fresh-noise generation, a coupling-matched
  teacher and exact population regression, the target is unbiased at every correction
  weight on canonical fields. It preserves the Bellman fixed point and contracts in
  Wasserstein distance.
- **More accurate return laws.** ReBF has the lowest $W_1$ on toy MRPs, four-rooms
  successor features and an OGBench navigation task.
- **Better control where the law matters.** ReBF is competitive on 38 OGBench and D4RL
  tasks, with large gains on risk-sensitive Stochastic-D4RL, long-horizon navigation and
  limited-data OGBench.

---

## Resources {#resources}

- **Paper (arXiv):** [arXiv:2609.32828](https://arxiv.org/abs/2609.32828)
- **Code:** [github.com/BoyangASU/retimed-bellman-flows](https://github.com/BoyangASU/retimed-bellman-flows)
- **Venue:** ICLR 2027
- **Related:** [Path-Coupled Bellman Flows (ICML 2026)](/xu-path-coupled-icml-2026/)

---

## BibTeX {#bibtex}

```bibtex
@inproceedings{xu2027retimed,
  title     = {Retimed Bellman Flows: Escaping the Impossible Triangle of Velocity Bootstrapping},
  author    = {Xu, Boyang and Chen, Shengzhe and Yan, Hao},
  booktitle = {International Conference on Learning Representations (ICLR)},
  year      = {2027},
  eprint    = {2609.32828},
  archivePrefix = {arXiv},
  primaryClass  = {cs.LG},
  url       = {https://arxiv.org/abs/2609.32828}
}
```
