---
title: "NSF DMS ATD: Collaborative Research: Adaptive and Rapid Spatial- Temporal Threat Detection over Networks"
author: ["Hao Yan"]
date: 2018-08-07
tags: ["Software", "Funded", "NSF"]
draft: false
summary: "Scalable spatiotemporal methods for early detection of hot spots and threats over networks"
# Optional external URL for project (replaces project detail page).
external_link: ""
image:
  caption: Hotspot Detection
  focal_point: Smart

links:
- name: "NSF award"
  url: "https://www.nsf.gov/awardsearch/showAward?AWD_ID=1830363&HistoricalAwards=false"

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

Large spatiotemporal data streams, from disease surveillance to engineering systems, need threats to be spotted early. This collaborative NSF project developed scalable machine learning and statistical methods for detecting, predicting and responding to threats over networks, with applications including multidrug-resistant gonorrhea surveillance and HIV transmission clusters.

## Research tasks {#tasks}

1. **Rapid detection:** a "background + anomaly + noise" decomposition combined with sequential change-point detection.
2. **Predictive analytics:** multi-armed bandits and adaptive sampling to assess rising risk in changing environments.
3. **Prescriptive analytics:** ensembles of calibrated differential-equation models and data-driven spatiotemporal models to assess interventions.

## Selected results {#results}

**Hot-spot and change detection**

- [Rapid detection of hot spots by tensor decomposition with application to weekly gonorrhea data](/publication/zhao-rapid-2019/)
- [Rapid detection of hot spots via tensor decomposition with applications to crime rate data](/publication/zhao-rapid-2021/)
- [Real-time detection of clustered events in video-imaging data with applications to additive manufacturing](/publication/yan-realtime-2021/)

{{< figure src="figures/gonorrhea_map.png" alt="US maps of cumulative gonorrhea cases by state in six selected weeks" caption=`Cumulative gonorrhea cases by state in selected weeks, 2006 to 2018. Zhao et al. (2019), Fig. 1.` width="80%" >}}

{{< figure src="figures/gonorrhea_hotspots.png" alt="US maps of detected hot spots in weeks 8, 19, 30, 42 and 51" caption=`Detected hot spots in selected weeks, showing a recurring pattern. Zhao et al. (2019), Fig. 5.` width="100%" >}}

{{< figure src="figures/crime_hotspots.png" alt="US maps of crime-rate hot spots from two methods" caption=`Crime-rate hot spots found by the proposed SSR-Tensor method (top) and the SSD benchmark (bottom). Zhao et al., Journal of Applied Statistics, Fig. 6.` width="100%" >}}

{{< figure src="figures/hotspot_detection.png" alt="Video frames and detected anomaly locations for the proposed method and ST-PCA" caption=`In one simulation run the proposed method signals at frame 53 and ST-PCA at frame 63. Yan et al., IISE Transactions (2021), Fig. 6.` width="60%" >}}

**Monitoring under limited sensing**

- [Adaptive partially observed sequential change detection and isolation](/publication/zhao-adaptive-2022/) · [code](https://github.com/hyan46/ExtendedTSSRP)
- [A Bayesian partially observable online change detection approach with Thompson sampling](/publication/guo-bayesian-2023/)
- [Thompson sampling-based partially observable online change detection for exponential families](/publication/guo-thompson-ijds-2024/)
- [Adaptive change point monitoring for high-dimensional data](/publication/wu-adaptive-2021/)
- [Adaptive resources allocation CUSUM for COVID-19 hotspot detection](/publication/hu-adaptive-2022/)

**Also credited to this award**

- [Individualized passenger travel pattern multi-clustering](/publication/li-individualized-dmkd-2022/)
- [Hierarchical tree-based sequential event prediction for aviation accident reports](/publication/zhao-hierarchical-2021/)
- [A better monitoring statistic for profile monitoring via variational autoencoders](/publication/sergin-2021-toward/)
- [Deep multistage multi-task learning for quality prediction](/publication/haoyan-deep-2021/)

## Team and support {#team}

NSF DMS Algorithms for Threat Detection award 1830363, a collaboration with Yajun Mei. [NSF award page](https://www.nsf.gov/awardsearch/showAward?AWD_ID=1830363&HistoricalAwards=false)
