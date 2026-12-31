---
title: "NSF, Multi-Agent Adaptive Data Collection for Automated Post-Disaster Rapid Damage Assessment"
author: ["Hao Yan"]
date: 2023-09-01
tags: ["Software", "Funded", "NSF"]
draft: false
summary: "Adaptive, probabilistic data collection that directs UAVs and field teams to the most informative places after a disaster"
external_link: ""
image:
  caption: Post-disaster rapid damage assessment
  focal_point: Smart
links:
- name: "SDM page"
  url: "/xu-adaptive-sampling-sdm-2026/"
- name: "PCBF page"
  url: "/xu-path-coupled-icml-2026/"
- name: "ReBF page"
  url: "/xu-retimed-bellman-flows-iclr-2027/"
url_code: ""
url_pdf: ""
url_slides: ""
url_video: ""
---

## Overview {#overview}

Right after a disaster, emergency teams need to know which buildings are damaged, and how badly, long before every site can be inspected. This collaborative NSF project develops **adaptive data collection for rapid damage assessment**: each new observation updates a probabilistic damage model, and the model decides where data collectors (for example, unmanned aerial vehicles) should go next.

The work has three parts:

1. A preliminary probabilistic model of damage levels, by building or census tract, from prior information and spatial attributes.
2. Damage estimates that keep updating, including for places not yet visited, as field data arrive.
3. Adaptive routes that collect as much damage information as possible in the shortest time.

## Progress {#progress}

### Level-set, cost-aware Bayesian optimization (SDM 2026)

We developed an **ordinal deep kernel Gaussian process** to model ordered damage levels, paired with a cost-aware, level-set acquisition function that steers an agent toward the boundaries between damage zones while penalizing travel.

{{< figure src="figures/sdm_framework.jpg" alt="Six-step adaptive sampling loop from prior data to a learned policy for a drone" caption=`The adaptive sampling loop. Xu et al., SDM 2026, Fig. 1.1.` width="100%" >}}

We tested it on a synthetic example and on tsunami damage data for 1,000 buildings in Seaside, Oregon, generated with the Regional Resilience Determination (R2D) software. After 100 sampling steps on the tsunami data:

| Sampling strategy (ordinal deep GP) | Accuracy | Travel cost |
|---|---|---|
| Cost-aware level-set (ours) | 85% | 44.7 |
| Same acquisition, no travel penalty | 83% | 64.1 |
| Random sampling | 82% | 77.9 |

[Project page](/xu-adaptive-sampling-sdm-2026/) · [arXiv](https://arxiv.org/abs/2608.02868)

{{< figure src="figures/sdm_trajectory.jpg" alt="Aerial map of Seaside, Oregon with building damage levels and the sampling path" caption=`Path of the sampling agent over buildings in Seaside, Oregon, colored by damage level. Xu et al., SDM 2026, Fig. 4.4.` width="75%" >}}

### Multi-objective adaptive sampling (IJDRR 2025)

Our collaborators combined an ordinal gradient boosting damage model with multi-objective sample selection (NSGA-II) that balances informativeness, travel distance and sample diversity. On data from Hurricanes Michael and Dorian, it significantly outperformed stratified random sampling and gave shorter total travel distances.

[Article](https://doi.org/10.1016/j.ijdrr.2025.105851)

### Methods for sequential decision-making under uncertainty

Choosing where to look next is a sequential decision problem. In related work we develop distributional reinforcement learning methods, which learn the full range of possible outcomes of a decision rather than only the average. They are general methods, evaluated on reinforcement learning benchmarks rather than disaster data.

- **Path-Coupled Bellman Flows** (ICML 2026): [project page](/xu-path-coupled-icml-2026/) · [arXiv](https://arxiv.org/abs/2605.08253) · [code](https://github.com/BoyangASU/path-coupled-bellman-flows)
- **Retimed Bellman Flows** (ICLR 2027): [project page](/xu-retimed-bellman-flows-iclr-2027/) · [arXiv](https://arxiv.org/abs/2609.32828) · [code](https://github.com/BoyangASU/retimed-bellman-flows)

### Ongoing

We are extending the framework to coordinated multi-agent reconnaissance.

## Publications and products {#products}

- B. Xu, M. Reisi Gahrooei, M. Ilbeigi, H. Yan. *Adaptive Sampling for Automated Post-Disaster Rapid Damage Assessment via Level-Set Cost-Aware Bayesian Optimization.* SIAM International Conference on Data Mining (SDM), 2026. [Project page](/xu-adaptive-sampling-sdm-2026/)
- H. Behrooz, M. Ilbeigi, M. Reisi Gahrooei. *Adaptive data collection for post-disaster rapid damage assessment: A multi-objective optimization approach.* International Journal of Disaster Risk Reduction, 130, 105851, 2025. [Article](https://doi.org/10.1016/j.ijdrr.2025.105851)
- B. Xu, Q. Zou, S. Yang, H. Yan. *Path-Coupled Bellman Flows for Distributional Reinforcement Learning.* ICML, 2026. [Project page](/xu-path-coupled-icml-2026/)
- B. Xu, S. Chen, H. Yan. *Retimed Bellman Flows: Escaping the Impossible Triangle of Velocity Bootstrapping.* ICLR, 2027. [Project page](/xu-retimed-bellman-flows-iclr-2027/)

## Training and outreach {#outreach}

- Doctoral students work across all research activities.
- Project topics feed into graduate courses, including Bayesian methods, active learning and reinforcement learning at ASU and infrastructure resiliency at Stevens.
- The University of Florida team reaches K-12 students through UF's precollegiate education programs.

## Team and support {#team}

Collaborative project (September 2023 to August 2026) between Arizona State University (Hao Yan), the University of Florida (Mostafa Reisi Gahrooei) and Stevens Institute of Technology (Mohammad Ilbeigi).

*This material is based upon work supported by the U.S. National Science Foundation under Award Nos. CMMI-2316652, CMMI-2316653 and CMMI-2316654. Any opinions, findings, and conclusions or recommendations expressed in this material are those of the authors and do not necessarily reflect the views of the National Science Foundation.*
