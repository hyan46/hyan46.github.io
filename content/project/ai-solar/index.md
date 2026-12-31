---
title: "DOE SETO, Photovoltaic Plant Predictive Maintenance Optimization under Uncertainties Using Probabilistic Information Fusion"
author: ["Hao Yan"]
date: 2020-07-01
tags: ["Software", "Funded", "DOE"]
draft: false
summary: "Predictive maintenance for solar PV plants: fault prediction and power forecasting with uncertainty estimates"
# Optional external URL for project (replaces project detail page).
external_link: ""
image:
  caption: Student Visit to the solar PV plant in Arizona
  focal_point: Smart

links:
- name: "DOE program"
  url: "https://www.energy.gov/eere/solar/seto-2020-artificial-intelligence-applications-solar-energy"
- name: "T-ASE preprint"
  url: "https://arxiv.org/abs/2611.01425"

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

Unplanned downtime hurts the long-term financial performance of photovoltaic (PV) plants. This project develops AI and machine learning methods for **predictive maintenance**: detecting and classifying anomalies, predicting failures and scheduling maintenance from real-time power, temperature and weather data. The case study uses PV plants operated by Arizona State University and Arizona Public Service.

## Progress {#progress}

### Joint generative model of fault events and sensor data (IEEE T-ASE)

A multimodal model that encodes sensor time series and fault event sequences together, then generates future sensor trajectories and the timing and type of the next fault as sets of scenarios with uncertainty estimates. It was evaluated on data from the Red Rock Solar Site in Arizona.

[Paper page](/publication/huang-joint-generative-solar-tase-2026/) · [arXiv](https://arxiv.org/abs/2611.01425) · [DOI](https://doi.org/10.1109/TASE.2026.3753959)

{{< figure src="figures/tase_architecture.jpg" alt="Encoder-decoder architecture: time series and events are encoded, fused by co-attention and decoded into predictions" caption=`Model architecture. Huang et al., IEEE T-ASE, Fig. 1.` width="100%" >}}

{{< figure src="figures/tase_power_forecast.jpg" alt="Seven days of true and predicted power signal with uncertainty bands" caption=`Seven-day power forecast on a test sample: ground truth (blue), prediction and uncertainty band (red). Huang et al., Fig. 2.` width="100%" >}}

### Event sequences and time series for PV systems (IEEE CASE 2025)

The conference study of this multimodal modeling direction received the **IEEE CASE 2025 Best Conference Paper Award**.

[Paper page](/publication/huang-multimodal-case-2025/)

### Power generation forecasting (RSER 2024)

Dynamic Bayesian networks that fuse multiple information sources to forecast solar plant power generation.

[Paper page](/publication/zhang-power-rser-2024/) · [DOI](https://doi.org/10.1016/j.rser.2024.114691)

## Team and support {#team}

Funded by the U.S. Department of Energy Solar Energy Technologies Office (Award DE-EE0009354) under its 2020 AI applications program: $750K with USD 380K cost share. PI: Hao Yan. [Program page](https://www.energy.gov/eere/solar/seto-2020-artificial-intelligence-applications-solar-energy)
