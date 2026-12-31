---
title: "NIH STTR Phase I, AIDen: An AI-empowered detection and diagnosis system for jaw lesions using CBCT"
author: ["Hao Yan"]
date: 2022-09-01
tags: ["Software", "Funded", "NIH"]
draft: false
summary: "AI for segmenting, detecting and diagnosing jaw lesions in dental cone-beam CT"
# Optional external URL for project (replaces project detail page).
external_link: ""
image:
  caption: AIDen
  focal_point: Smart

links: []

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

Dental cone-beam CT (CBCT) is a 3D imaging technique widely used to find and diagnose jaw lesions, but the volume of data is hard for clinicians to read consistently. **AIDen** is an AI-based system for automatic segmentation, lesion detection and differential diagnosis of jaw lesions from dental CBCT.

## The challenge {#challenge}

- CBCT volumes mix many oral structures, so general-purpose segmentation models do not transfer directly.
- Accurately annotated CBCT images are scarce and costly, which calls for annotation-efficient training.
- Existing clinical software offers little AI-based lesion detection or diagnosis support.

## Approach and aims {#aims}

We build on the **Anatomically Constrained Dense U-Net (AC-UNet)**, which brings oral-anatomical knowledge into the deep learning design through mathematical encoding and posterior regularization. The Phase I aims, focused on apical periodontitis, were:

1. Extend AC-UNet to integrate a broader range of oral-anatomical knowledge.
2. Develop an active learning strategy that reduces annotation effort.
3. Validate clinically and assess diagnostic capability for decision support.

{{< figure src="figures/acunet.png" alt="Workflow of the anatomically constrained Dense U-Net from labeled images and anatomical knowledge to segmented images" caption=`The anatomically constrained Dense U-Net. Zheng et al., IEEE T-ASE (2020), Fig. 1.` width="75%" >}}

{{< figure src="figures/cbct_segmentation.png" alt="CBCT slices with manual, anatomically constrained and standard U-Net segmentations" caption=`CBCT slices with manual segmentation, our constrained model and a standard Dense U-Net; arrows mark its errors. Zheng et al. (2020), Fig. 3.` width="70%" >}}

## Publications from our team {#publications}

- [Oral-anatomical knowledge-informed semi-supervised learning for 3D dental CBCT segmentation and lesion detection](/publication/lee-oral-anatomical-cbct-tase-2025/) (IEEE T-ASE, 2025)
- [Leveraging pretrained transformers for efficient segmentation and lesion detection in CBCT scans](/publication/chen-leveraging-transformers-cbct-joen-2024/) (Journal of Endodontics, 2024)
- [Uncertainty-based active learning by Bayesian U-Net for multi-label cone-beam CT segmentation](/publication/huang-uncertainty-bayesian-unet-joen-2024/) (Journal of Endodontics, 2024)
- [Combining anatomical constraints and deep learning for 3-D CBCT dental image multi-label segmentation](/publication/huang-combining-2021/) (IEEE ICDE, 2021)
- [Anatomically constrained deep learning for automating dental CBCT segmentation and lesion detection](/publication/zheng-anatomicallyconstrained-2020/) (IEEE T-ASE, 2020; earlier work behind AC-UNet)

## Team and support {#team}

NIH STTR Phase I (September 2022 to August 2024), awarded to MS Technologies Corporation with Jing Li as principal investigator, with our group at Arizona State University.
