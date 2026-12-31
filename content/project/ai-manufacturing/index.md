---
title: "Procter & Gamble Company, Modeling Multi-Stage Manufacturing Processes and Related Problems"
author: ["Hao Yan"]
date: 2020-03-19
tags: ["Software", "Funded", "Company"]
draft: false
summary: "AI for anomaly detection and quality prediction in multistage manufacturing"
# Optional external URL for project (replaces project detail page).
external_link: ""
image:
  caption: Manufacturing Line
  focal_point: Smart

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

Modern manufacturing lines produce many kinds of data, such as images, signals and point clouds, across many connected stages. This industry project with Procter & Gamble develops AI and machine learning methods for **anomaly detection and quality prediction** in multistage manufacturing systems.

## Related publications {#publications}

**Multistage quality prediction**

- [Deep multistage multi-task learning for quality prediction and diagnostics](/publication/haoyan-deep-2021/) · [code](https://github.com/hyan46/Deep-Multistage-Multi-Task-Learning-for-Quality-Prediction-of-Multistage-Manufacturing-Systems)

{{< figure src="figures/dmmtl_architecture.png" alt="Chain of manufacturing stages, each with inputs, a hidden state and several quality outputs" caption=`Multistage model linking process inputs, hidden stage states and quality outputs. Yan et al., Journal of Quality Technology (2021).` width="100%" >}}

**Image and profile monitoring**

- [Image-based novel fault detection with deep learning classifiers using hierarchical labels](/publication/sergin-image-iise-2024/) (IISE Transactions)
- [A better monitoring statistic for profile monitoring via variational autoencoders](/publication/sergin-2021-toward/) (Journal of Quality Technology)
- [Image-based process monitoring via adversarial autoencoder with applications to rolling defect detection](/publication/yan-imagebased-2019/) (IEEE CASE)
- [Edge computing accelerated defect classification for rolling image inspection](/publication/huang-edge-2021/) (ASME MSEC)

{{< figure src="figures/rolling_profiles.png" alt="Grid of small grayscale images of hot steel rolling surfaces" caption=`Image profiles from a hot steel rolling process. Sergin and Yan, Journal of Quality Technology (2021), Fig. 1.` width="70%" >}}

{{< figure src="figures/vae_reconstruction.png" alt="Original defect profiles, their VAE reconstructions and a scatter plot of latent means" caption=`Defect profiles, their variational autoencoder reconstructions and inferred latent means. Sergin and Yan (2021), Fig. 10.` width="100%" >}}

{{< figure src="figures/aae_reconstruction.png" alt="Normal rolling images compared with adversarial autoencoder and PCA reconstructions" caption=`Normal rolling images and their reconstructions by an adversarial autoencoder (AAE) and PCA. Yan et al., IEEE CASE (2019), Fig. 6.` width="70%" >}}

**3D shape data**

- [ANTLER: Bayesian nonlinear tensor learning for unstructured, varying-size point cloud data](/publication/biehler-antler-tase-2023/) (IEEE T-ASE)

## Support {#support}

Funded by Procter & Gamble. PI: Hao Yan.
