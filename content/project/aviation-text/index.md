---
title: "NASA ULI, Information Fusion for Real-Time National Air Transportation System Prognostics under Uncertainty"
author: ["Hao Yan"]
date: 2019-01-01
tags: ["Software", "Funded", "Text-Mining", "NASA"]
draft: false
summary: "Learning from accident reports and trajectory data to assess risk in the National Airspace System"
# Optional external URL for project (replaces project detail page).
external_link: ""
image:
  caption: NASA ULI Project
  focal_point: Smart

links:
- name: "NASA project"
  url: "https://uli.arc.nasa.gov/projects/1"

url_code: ""
url_pdf: ""
url_slides: ""
url_video: ""
# Slides (optional).
#   Associate this project with Markdown slides.
#   Simply enter your slide deck's filename without extension.
#   E.g. `slides = "example-slides"` references `content/slides/example-slides.md`.
#   Otherwise, set `slides = ""`.
---

## Overview {#overview}

This NASA University Leadership Initiative project extends prognostics and health management from single pieces of equipment to the National Airspace System: assessing and predicting how its safety state evolves, with data-driven and physics-based models and explicit uncertainty. Our part focuses on learning from **accident report text** and flight trajectory data.

## Progress {#progress}

**Mining accident reports**

- [Hierarchical tree-based sequential event prediction with application to aviation accident reports](/publication/zhao-hierarchical-2021/) (IEEE ICDE, 2021)
- [Event extraction for aviation accident reports through attention-based multi-label classification](/publication/zhao-event-extraction-aiaa-2022/) (AIAA Aviation Forum, 2022)
- [Hierarchical multilabel classification for fine-level event extraction from aviation accident reports](/publication/zhao-hierarchical-ijds-2025/) (INFORMS Journal on Data Science, 2025)

{{< figure src="figures/event_prediction.png" alt="Hierarchical encoder, sequential model and hierarchical decoder unrolled over three events" caption=`Predicting the next event with a hierarchical encoder, a sequence model and a hierarchical decoder. Zhao et al., IEEE ICDE (2021), Fig. 1.` width="60%" >}}

**Trajectory and weather modeling**

- [Spatiotemporal anomaly detection and prediction of air traffic trajectory deviation using convective weather](/publication/zhao-spatiotemporal-2019/) (PHM Society, 2019)
- [Data-driven trajectory prediction with weather uncertainties: a Bayesian deep learning approach](/publication/pang-data-2021/) (Transportation Research Part C, 2021)
- [Bayesian spatio-temporal graph transformer network for multi-aircraft trajectory prediction](/publication/pang-bayesian-2022/) (Knowledge-Based Systems, 2022)

{{< figure src="figures/trajectory_framework.png" alt="Pipeline from weather and flight plan data through feature extraction to sequence-to-sequence prediction" caption=`Trajectory prediction from flight plans and convective weather. Pang et al., Transportation Research Part C (2021), Fig. 2.` width="100%" >}}

**Training**

- Short course [AI for Air Traffic Safety Enhancement](https://www.aiaa.org/events-learning/courses-workshops/detail/ai-for-air-traffic-safety-enhancement-online-short-course) with AIAA.
- Xinyu Zhao completed a PhD dissertation on hierarchical sequential event prediction from aviation accident reports (2022).

## Team and support {#team}

NASA ULI (June 2017 to June 2022), led by Arizona State University with Vanderbilt University, Carnegie Mellon University, Southwest Research Institute and Optimal Synthesis Inc. Hao Yan is a Co-PI. [NASA project page](https://uli.arc.nasa.gov/projects/1)
