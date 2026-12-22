---
title: "Retimed Bellman Flows: Escaping the Impossible Triangle of Velocity Bootstrapping"
author: ["Hao Yan"]
tags: ["Software", "ReinforcementLearning", "DistributionalRL", "FlowMatching", "ICLR"]
draft: false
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
url_project: '/xu-retimed-bellman-flows-iclr-2027/'
abstract: 'Flow critics learn return distributions by transporting Gaussian noise to Bellman endpoints along continuous velocity fields. We show that existing velocity-bootstrapping schemes hit a structural limit on straight paths: no residual-free, same-time affine map can both keep the Gaussian source noise and keep the velocity target unbiased. Retimed Bellman Flows (ReBF) instead queries the frozen teacher critic at an earlier, discount-dependent flow time and pairs it with fresh, decoupled generation noise. The result is a conditionally unbiased velocity target with no extra hyperparameter that preserves the Bellman fixed point and contracts in Wasserstein distance. On synthetic MRPs, ReBF reduces the W1 error to the ground-truth return law by up to 7.7x, and it is competitive with or better than existing flow critics across 38 OGBench and D4RL offline RL tasks.'
summary: 'Distributional flow critic that queries the teacher at a retimed, discount-dependent earlier flow time with fresh decoupled noise, escaping the impossible triangle of velocity bootstrapping. Conditionally unbiased target, Bellman fixed point and Wasserstein contraction; up to 7.7x lower W1 on toy MRPs and strong results on 38 OGBench and D4RL tasks. Accepted to ICLR 2027.'
---

## Overview {#overview}

**Retimed Bellman Flows (ReBF)** is a distributional reinforcement learning method that
learns return distributions with **flow matching**. A flow critic transports Gaussian noise
to Bellman return targets along a learned velocity field, and is trained by *velocity
bootstrapping*: the student velocity is regressed onto a frozen successor teacher. ReBF
reads that teacher at a **retimed, earlier flow time** $\tau(t)$ fixed by the discount, and
pairs it with **fresh, decoupled generation noise**. This gives a conditionally unbiased
velocity target that keeps the Gaussian source, preserves the Bellman fixed point, and adds
no new hyperparameter.

Accepted at **[ICLR 2027](https://iclr.cc)**.

---

## Motivation: the Impossible Triangle {#motivation}

To bootstrap a velocity, each intermediate student point $X_t$ must be matched to a query
of the successor teacher. Three properties are desirable for that match:

- **(S) Source consistency.** The path starts from standard Gaussian noise
  $X_0 \sim \mathcal{N}(0, I)$, exactly as at generation time.
- **(A) Affinity.** Each student point is an affine image of a teacher query, so the query
  is visible once the transition is known.
- **(D) Decoupled generation.** The successor return is generated with fresh noise,
  independent of the student's source noise.

On the straight interpolation path, no residual-free **same-time** affine map
$X_t = tR + \alpha(t)\,X'_t$ (with a scale depending only on $t$ and the discount
$\tilde\gamma$) holds for every endpoint pair when $0 < \tilde\gamma < 1$. Existing flow
critics each give something up:

- **Value Flows** keeps the same-time affine link but gives up source consistency and
  decoupling.
- **Path-Coupled Bellman Flows ([PCBF](/xu-path-coupled-icml-2026/))** keeps the Gaussian
  source by sharing noise, but leaves a residual in $X_0$ and couples the noise.

ReBF escapes the triangle by giving up only the *same-time* assumption.

---

## Method: Retimed Bellman Flows {#method}

### Retimed teacher query {#retimed-query}

Instead of reading the teacher at the student's own time $t$, ReBF reads it at an earlier
flow time:

$$
\alpha(t) = 1 - (1-\tilde\gamma)\,t,
\qquad
\tau(t) = \frac{\tilde\gamma\, t}{1 - (1-\tilde\gamma)\,t},
\qquad
g(t) = \frac{\tilde\gamma}{\alpha(t)} .
$$

The student point is then an exact affine image of the retimed teacher query:

$$
X_t = tR + \alpha(t)\, X'_{\tau(t)},
\qquad
\xi_t = \frac{X_t - tR}{\alpha(t)} = X'_{\tau(t)} .
$$

The clock is set entirely by the discount and the flow time: $\tau$ rises from 0 to 1 while
$\alpha$ falls from 1 to $\tilde\gamma$, so the Gaussian source at $t=0$ and the Bellman
endpoint at $t=1$ are both preserved.

### Decoupled noise {#decoupled-noise}

The successor return is generated with **fresh noise**,
$X'_1 = \bar\psi^{1}(E \mid S', A')$ with $E \sim \mathcal{N}(0, I)$ independent of the
student's source noise.

### Training target {#target}

The sample velocity is $Y = R - (1-\tilde\gamma)\,\xi_t + g(t)\,(X'_1 - X_0)$. Replacing the
sampled chord with the frozen teacher velocity $\bar v$ gives a control-variate target:

$$
u_\kappa = R - (1-\tilde\gamma)\,\xi_t
+ g(t)\Big\{(1-\kappa)\,(X'_1 - X_0) + \kappa\, \bar v\big(\tau(t), \xi_t \mid H\big)\Big\}.
$$

The default is full correction, $\kappa = 1$. Terminal transitions use $Y = R - X_0$.

---

## Theory {#theory}

- **Conditional unbiasedness.** With a coupling-matched teacher, the correction term has
  zero conditional mean, so $\mathbb{E}[u_\kappa \mid X_t] = v^\star_t(X_t)$ for every
  admissible $\kappa$.
- **Bellman fixed point.** The induced critic operator $\mathcal{C}^\pi$ has a unique fixed
  point that corresponds to the true return law $\eta^\pi$.
- **Wasserstein contraction.**
  $\delta_p(\mathcal{C}^\pi v, \mathcal{C}^\pi w) \le \beta_p\, \delta_p(v, w)$ with
  $\beta_p \le \gamma$, and the backup contracts by exactly $\tilde\gamma$ in the readout
  metric.
- **Uniqueness of the retimed lift.** The retimed shift is the unique affine lift that is
  conjugate to the Bellman map.

---

## Results {#results}

### Distributional fidelity on toy MRPs {#toy}

On analytically tractable MRPs with known return laws (Bernoulli, Solitaire Dice,
Discrete Monte Carlo), ReBF reduces the $W_1$ distance to the ground-truth return
distribution by up to **7.7×** relative to PCBF (Solitaire: $0.088$ vs. $0.677$;
Discrete MC: $0.298$ vs. $0.617$). On Bernoulli, the gap to tuned PCBF is not significant.

### Offline RL on OGBench and D4RL {#offline-rl}

{{< rawhtml >}}
<style>
  .rebf-results-wrap { overflow-x: auto; margin: 1.25rem 0; }
  table.rebf-results { width: 100%; border-collapse: collapse; font-size: 0.92rem; font-family: 'Noto Sans', sans-serif; background: #fff; }
  table.rebf-results th, table.rebf-results td { padding: 8px 10px; text-align: center; border-bottom: 1px solid #e6e6e6; }
  table.rebf-results thead th { background: #f5f7fa; font-weight: 700; border-bottom: 1px solid #d6d9df; }
  table.rebf-results td.domain, table.rebf-results th.domain { text-align: left; font-weight: 500; white-space: nowrap; }
  table.rebf-results td.best { color: #0a66c2; font-weight: 700; }
  table.rebf-results caption { caption-side: top; text-align: left; padding: 0.25rem 0 0.75rem 0; font-size: 0.95rem; color: #444; }
</style>
<div class="rebf-results-wrap">
<table class="rebf-results">
  <caption><strong>Table 1.</strong> Offline RL results on 38 tasks. Success rates (%) for
    OGBench domains (5 tasks each) and normalized scores for D4RL Adroit (8 tasks), averaged
    over 8 seeds (4 for pixel tasks). The right column shows the strongest comparator in
    the paper's table for that domain.</caption>
  <thead>
    <tr><th class="domain">Domain</th><th>ReBF (Ours)</th><th>Best comparator</th></tr>
  </thead>
  <tbody>
    <tr><td class="domain">cube-double-play</td><td class="best">76 ± 6</td><td>PCBF 70 ± 7</td></tr>
    <tr><td class="domain">scene-play</td><td class="best">60 ± 4</td><td>Value Flows 59 ± 4</td></tr>
    <tr><td class="domain">puzzle-4×4-play</td><td class="best">36 ± 8</td><td>PCBF 32 ± 5</td></tr>
    <tr><td class="domain">cube-triple-play</td><td>12 ± 4</td><td>Value Flows 14 ± 3</td></tr>
    <tr><td class="domain">D4RL adroit</td><td>69 ± 1</td><td>FQL 71 ± 4</td></tr>
    <tr><td class="domain">visual-antmaze-teleport</td><td>13 ± 3</td><td>PCBF 14 ± 4</td></tr>
    <tr><td class="domain">visual-cube-double-play</td><td>3 ± 1</td><td>Value Flows 13 ± 2</td></tr>
  </tbody>
</table>
</div>
{{< /rawhtml >}}

**Takeaways.**

- **Largest gains where critic fidelity matters.** ReBF leads on cube-double-play,
  scene-play, and puzzle-4×4-play, and is close to the best method on D4RL Adroit and
  visual-antmaze-teleport.
- **Honest limitations.** Long-horizon sparse-reward (cube-triple-play) and pixel-based
  manipulation (visual-cube-double-play) remain harder, where Value Flows is stronger.

---

## Key Contributions {#contributions}

- A **no-go result** on the straight path: no residual-free same-time affine lift with a
  time-only scale holds for every endpoint pair, which explains the trade-offs of existing
  flow critics.
- **ReBF**, a retimed teacher query at $\tau(t)$ with fresh, decoupled noise and a
  closed-form target that adds **no new hyperparameter**.
- Proofs that the retimed shift is the unique affine lift conjugate to the Bellman map, and
  that the target is conditionally unbiased, preserves the Bellman fixed point, and
  contracts in Wasserstein distance.
- Up to **7.7×** lower $W_1$ on toy MRPs and strong results on **38 OGBench and D4RL**
  offline RL tasks.

---

## Related Work from Our Group {#related}

- **[Path-Coupled Bellman Flows for Distributional Reinforcement Learning](/xu-path-coupled-icml-2026/)**
  (Boyang Xu, Qing Zou, Siqin Yang, Hao Yan), ICML 2026.

---

## Resources {#resources}

- **Paper (arXiv):** [arXiv:2609.32828](https://arxiv.org/abs/2609.32828)
- **Venue:** ICLR 2027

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
  primaryClass = {cs.LG},
  url       = {https://arxiv.org/abs/2609.32828}
}
```
