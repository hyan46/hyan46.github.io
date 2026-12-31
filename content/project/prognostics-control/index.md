---
title: "NSF CMMI OE, Hybridizing Data and Model Driven Approaches for Proactive Production Control"
author: ["Hao Yan"]
date: 2020-03-19
tags: ["Software", "Funded", "NSF"]
draft: false
summary: "Real-time sensing, prognostics and proactive control for production systems"
# Optional external URL for project (replaces project detail page).
external_link: ""
image:
  caption: Control
  focal_point: Smart

links:
- name: "NSF award"
  url: "https://www.nsf.gov/awardsearch/showAward?AWD_ID=1922739&HistoricalAwards=false"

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

Most production systems still react to problems after they happen. This NSF project studies **proactive, factory-level production control** driven by real-time equipment sensing: estimate machine health from heterogeneous sensor data, predict how it affects production, and choose control actions before performance suffers.

## Approach {#approach}

- A data-driven health index from Bayesian generative models, tensor analytics and data fusion across sensors with different sampling rates.
- Integration of machine health with stochastic system-level models of production flow.
- Sequential decision-making to derive adaptive control actions at process and system levels.

## Results {#results}

**Production performance and control**

- [Performance evaluation of production systems using real-time machine degradation signals](/publication/kang-performance-2020/) (IEEE T-ASE)
- [Real-time production performance analysis using machine degradation signals: a two-machine case](/publication/kang-realtime-2018/) (IEEE CASE)
- [Partially observable Markov decision process framework for operating condition optimization using real-time degradation signals](/publication/xu-pomdp-degradation-jqt-2025/) (Journal of Quality Technology, 2025)

{{< figure src="figures/kang_degradation.png" alt="Degradation paths and the remaining-time distribution, before and after updating with new signals" caption=`The remaining-life distribution narrows as degradation signals arrive. Kang et al., IEEE T-ASE (2020), Fig. 3.` width="60%" >}}

{{< figure src="figures/kang_system.png" alt="Degradation signals and remaining-life densities of two machines with the resulting system throughput" caption=`Machine degradation signals, remaining life and system throughput for a two-machine line (illustrative data). Kang et al. (2020), Fig. 5.` width="80%" >}}

**Process-level monitoring and quality prediction**

- [Deep multistage multi-task learning for quality prediction and diagnostics](/publication/haoyan-deep-2021/) · [code](https://github.com/hyan46/Deep-Multistage-Multi-Task-Learning-for-Quality-Prediction-of-Multistage-Manufacturing-Systems)
- [A better monitoring statistic for profile monitoring via variational autoencoders](/publication/sergin-2021-toward/)
- [Real-time detection of clustered events in video-imaging data with applications to additive manufacturing](/publication/yan-realtime-2021/)
- [Edge computing accelerated defect classification for rolling image inspection](/publication/huang-edge-2021/)

{{< figure src="figures/hotspot_frame.png" alt="False-color video frame showing the laser heating zone, spatters and a hot spot" caption=`A hot spot in a video frame from metal additive manufacturing (LHZ: laser heating zone). Yan et al., IISE Transactions (2021), Fig. 1.` width="60%" >}}

## Team and support {#team}

NSF CMMI award 1922739, total $400,747. Team: Feng Ju and Hao Yan (Co-PI), Arizona State University. [NSF award page](https://www.nsf.gov/awardsearch/showAward?AWD_ID=1922739&HistoricalAwards=false)
