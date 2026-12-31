---
title: "DOE / Nuclear, Bayesian Optimization for Automatic Reactor Design Optimization"
author: ["Hao Yan"]
date: 2023-10-01
tags: ["Software", "Funded", "DOE"]
draft: false
summary: "Surrogate-based Bayesian optimization that finds better reactor designs with fewer physics simulations"
external_link: ""
image:
  caption: Reactor design optimization
  focal_point: Smart
links:
- name: "Project abstract"
  url: "https://neup.inl.gov/content/uploads/14/2024/07/CFA-23-29815_TechnicalAbstract_2023CFATechnicalAbstract29815.pdf"
url_code: ""
url_pdf: ""
url_slides: ""
url_video: ""
---

## Overview {#overview}

Finding a good nuclear reactor design can take many expensive physics simulations. This project uses **Bayesian optimization** with Gaussian process surrogate models to predict performance and suggest which design to simulate next, so that near-optimal designs are found with fewer runs.

## Objectives {#objectives}

- Build Bayesian optimization test cases from Virtual Test Bed models, such as a heat-pipe microreactor.
- Create a toolchain that turns design parameters into geometry and meshes, runs the simulation and scores performance.
- Adapt Gaussian process surrogates to reactor simulation: cost-aware mesh selection, screening of unimportant inputs, deep Gaussian processes for high-dimensional inputs and modular surrogates for coupled multiphysics.
- Contribute to the stochastic tools module of the MOOSE simulation framework.

## Progress {#progress}

- **MOOSE ProbML**: parallelized probabilistic machine learning and uncertainty quantification for computational energy applications (*Journal of Computational Science*, 2025). [Paper page](/publication/dhulipala-moose-jocs-2025/) · [DOI](https://doi.org/10.1016/j.jocs.2025.102776)
- **Bayesian optimization for reactor design optimization** (*Transactions of the American Nuclear Society*, 2025). [Paper page](/publication/chen-bayesian-reactor-ans-2025/)

{{< figure src="figures/moose_heatpipe_rare_events.jpg" alt="Four density plots of the inputs that lead to failed heat pipes, compared across three sampling methods" caption=`Inputs that lead to failed heat pipes in a nuclear microreactor, compared across Monte Carlo (MC), parallel subset simulation (PSS) and active learning (AL-SS). Dhulipala et al., MOOSE ProbML, Fig. 7 of the arXiv version (CC BY-NC-SA 4.0).` width="100%" >}}

## Team and support {#team}

DOE Nuclear Energy University Program project (October 2023 to September 2027), total $1M. PI: Hao Yan. Team: Andi Wang, with collaborators Som Dhulipala and Peter German at Idaho National Laboratory. [Project abstract](https://neup.inl.gov/content/uploads/14/2024/07/CFA-23-29815_TechnicalAbstract_2023CFATechnicalAbstract29815.pdf)
