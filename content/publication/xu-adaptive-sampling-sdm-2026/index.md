---
title: "Adaptive Sampling for Automated Post-Disaster Rapid Damage Assessment via Level-Set Cost-Aware Bayesian Optimization"
author: ["Hao Yan"]
tags: ["Software", "Bayesian", "Adaptive", "NSF"]
draft: false
layout: 'project-page'
authors:
- Boyang Xu
- Mostafa Reisi Gahrooei
- Mohammad Ilbeigi
- Hao Yan
publication_types:
- paper-conference
publication: '*Proceedings of the SIAM International Conference on Data Mining (SDM)*'
date: '2026-07-01'
year: '2026'
url: /xu-adaptive-sampling-sdm-2026/
url_pdf: 'https://arxiv.org/abs/2608.02868'
url_project: '/xu-adaptive-sampling-sdm-2026/'
abstract: 'Rapid, cost-effective damage assessment is essential after a disaster. We propose a cost-aware Bayesian optimization framework with level-set estimation that guides autonomous data collectors, such as unmanned aerial vehicles, toward the most informative regions. An ordinal deep kernel Gaussian process updates damage estimates as data arrive, reducing uncertainty while limiting travel cost. We evaluate it on a synthetic example and on tsunami damage data from the Regional Resilience Determination (R2D) software.'
projects: ['nsf-post-disaster-damage']
---

## Overview {#overview}

After a disaster, teams cannot inspect every building at once. This work decides **where a data
collector, such as an unmanned aerial vehicle (UAV), should go next** so that a few well-chosen
observations reconstruct the damage map, without wasting travel.

Accepted at the **SIAM International Conference on Data Mining (SDM 2026)**.

{{< figure src="figures/fig1_framework.jpg" alt="Six-step adaptive sampling loop from prior data to a learned policy for a drone" caption=`The adaptive sampling loop (paper Fig. 1.1).` width="100%" >}}


## Motivation {#motivation}

Static, labor-intensive surveys are expensive and adapt poorly to changing conditions. Guiding the
collection adaptively raises three challenges:

- **Complex patterns.** Damage depends on both location and building attributes.
- **Ordered labels.** Damage is rated in levels (minor to destruction), not measured on a continuous scale.
- **Sparse, costly data.** Few buildings are observed at first, and every move costs time and energy.

---

## Method {#method}

{{< figure src="figures/fig3_bo_framework.jpg" alt="Deep kernel mapping feeding an ordinal Gaussian process and a cost-aware level-set acquisition function" caption=`Deep kernel mapping and decision making (paper Fig. 3.1).` width="85%" >}}

### Ordinal deep kernel Gaussian process {#odgp}

A two-layer network $\phi(\mathbf{x};\mathbf{W})$ embeds building features, and a Gaussian process
on that embedding gives a continuous risk score $g(\mathbf{x}) = f(\phi(\mathbf{x};\mathbf{W}))$.
Learned thresholds $t_1 \lt \dots \lt t_{C-1}$ turn the score into ordered damage levels:

$$
P(y = c \mid \mathbf{x}) = \Phi\big(t_c - g(\mathbf{x})\big) - \Phi\big(t_{c-1} - g(\mathbf{x})\big)
$$

The embedding, kernel and thresholds are trained jointly with sparse variational inference.

### Cost-aware level-set acquisition {#acquisition}

The goal is not to find a maximum but to **trace the regions whose damage exceeds a threshold**
$\gamma$, taken from the learned thresholds. With
$\pi_n(\mathbf{x}) = P\big(g(\mathbf{x}) \ge \gamma \mid \mathcal{D}_n\big)$, the next site maximizes

$$
\alpha(\mathbf{x}) = -\big\lvert \pi_n(\mathbf{x}) - 0.5 \big\rvert + \tau\,\sigma_n(\mathbf{x}) - \lambda\,\big\lVert \mathbf{s}(\mathbf{x}) - \mathbf{s}(\mathbf{x}_{\text{curr}}) \big\rVert^2
$$

- **Boundary:** favors sites where it is least clear whether damage exceeds the threshold.
- **Exploration:** favors sites with high posterior uncertainty $\sigma_n$.
- **Travel:** penalizes distance from the current position $\mathbf{x}_{\text{curr}}$, using geographic coordinates only.

---

## Results {#results}

All experiments use synthetic or simulated data.

### Synthetic damage map {#toy}

On a $50\times 50$ grid with three damage hotspots and four levels, the agent recovered the map with
about **86% accuracy**. It sampled mostly along the boundaries between damage regions, and predictive
uncertainty fell fastest where it had collected data.

{{< figure src="figures/fig4_synthetic.jpg" alt="Ground truth damage map, predicted map and the sampling trajectory" caption=`Ground truth (a), prediction (b) and sampling path (c) on the synthetic map (paper Fig. 4.1).` width="100%" >}}

{{< figure src="figures/fig4_uncertainty.jpg" alt="Six panels of predictive uncertainty from step 1 to step 99" caption=`Predictive uncertainty over the sampling steps (paper Fig. 4.2).` width="100%" >}}

### Tsunami case study {#tsunami}

A simulated 500-year Cascadia Subduction Zone tsunami in Seaside, Oregon, generated with the Regional
Resilience Determination (R2D) software: 1,000 buildings, six attributes each, four damage levels, and
10 buildings observed at the start. Each strategy ran for 100 sampling steps.

| Strategy | Accuracy | Weighted F1 | Travel cost |
|---|---|---|---|
| **ODGP, cost-aware (ours)** | **85% ± 1%** | **0.81 ± 0.01** | **44.69 ± 4.18** |
| ODGP, no travel penalty | 83% ± 3% | 0.80 ± 0.02 | 64.14 ± 7.13 |
| ODGP, random | 82% ± 2% | 0.78 ± 0.02 | 77.92 ± 7.88 |
| GP, cost-aware | 77% ± 2% | 0.73 ± 0.02 | 32.89 ± 3.86 |
| GP, no travel penalty | 75% ± 3% | 0.71 ± 0.03 | 46.31 ± 5.82 |
| GP, random | 81% ± 2% | 0.77 ± 0.02 | 82.46 ± 4.54 |

- The cost-aware ordinal model has the **best accuracy and weighted F1**.
- It travels about **30% less** than the same model without the travel penalty, and about **43% less** than random sampling.
- The ordinal deep kernel models are more accurate than the standard GP models. The cost-aware standard GP travels least, but is less accurate.

---

{{< figure src="figures/fig4_travel_cost.jpg" alt="Cumulative travel cost over 100 steps for GP and deep GP strategies" caption=`Cumulative travel cost for the standard GP (left) and ordinal deep GP (right): cost-aware (CAF), no travel penalty (AF) and random (R) (paper Fig. 4.3).` width="100%" >}}

{{< figure src="figures/fig4_trajectory.jpg" alt="Aerial map of Seaside with building damage levels and the sampling path" caption=`Sampling path over Seaside buildings, colored by damage level (paper Fig. 4.4).` width="75%" >}}

{{< figure src="figures/fig4_maps.jpg" alt="Maps of true damage class, predicted class and model uncertainty" caption=`True and predicted damage levels and model uncertainty (paper Fig. 4.5).` width="100%" >}}

## Next steps {#next}

Future work includes richer model architectures and non-myopic planning that looks several moves ahead.

---

## Resources {#resources}

- Paper: [arXiv:2608.02868](https://arxiv.org/abs/2608.02868)
- Research project: [NSF post-disaster rapid damage assessment](/project/nsf-post-disaster-damage/)

## BibTeX {#bibtex}

```bibtex
@inproceedings{xu2026adaptive,
  title     = {Adaptive Sampling for Automated Post-Disaster Rapid Damage Assessment via Level-Set Cost-Aware Bayesian Optimization},
  author    = {Xu, Boyang and Reisi Gahrooei, Mostafa and Ilbeigi, Mohammad and Yan, Hao},
  booktitle = {Proceedings of the SIAM International Conference on Data Mining (SDM)},
  year      = {2026}
}
```

## Acknowledgment {#acknowledgment}

This material is based upon work supported by the U.S. National Science Foundation under Award Nos.
CMMI-2316652, CMMI-2316653 and CMMI-2316654. Any opinions, findings, and conclusions or
recommendations expressed in this material are those of the authors and do not necessarily reflect
the views of the National Science Foundation.
