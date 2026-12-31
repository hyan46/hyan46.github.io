---
title: "DOT, \"Knowledge-guided Automation for Integrity Management of Aging Pipelines (KAI-MAP) for Hydrogen Transport\""
author: ["Hao Yan"]
date: 2022-09-01
tags: ["Software", "Funded"]
draft: false
summary: "Knowledge-guided automation for hydrogen pipeline integrity (KAI-MAP)"
# Optional external URL for project (replaces project detail page).
external_link: ""
image:
  caption: KAI-MAP hydrogen pipelines
  focal_point: Smart

links:
- name: "PHMSA presentation"
  url: "https://primis-meetings.phmsa.dot.gov/meetings/0499bb79-3321-4148-9120-766398d2e3b9/files/90ea33f9-4da2-4feb-8d61-ef6e40dd5c29/ASU_Casual_Discovery_on_PHMSA_Dataset.pdf"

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

Moving hydrogen through aging pipelines raises new integrity questions. **KAI-MAP** (Knowledge-guided Automation for Integrity Management of Aging Pipelines) develops knowledge-guided, automated tools to support integrity management of pipelines used for hydrogen transport.

## Progress {#progress}

**Causal analysis of pipeline incident data.** We built a risk-based maintenance framework for hydrogen gas pipelines that combines natural language processing with Bayesian causal networks. It extracts events from incident reports, learns causal structure with expert and language-model knowledge as soft constraints, and ranks the factors that drive accident severity, using PHMSA incident records and the European HIAD 2.0 hydrogen incident database.

{{< figure src="figures/phmsa_causal_graphs.png" alt="Two causal graphs linking release, corrosion, rupture, leak, mechanical failure and explosion" caption=`Causal graphs over hydrogen incident factors learned with language-model constraints (HIAD 2.0 data). From the project poster by Feng, Liu and Yan.` width="100%" >}}

[Project presentation (S. Feng, Y. Liu, H. Yan)](https://primis-meetings.phmsa.dot.gov/meetings/0499bb79-3321-4148-9120-766398d2e3b9/files/90ea33f9-4da2-4feb-8d61-ef6e40dd5c29/ASU_Casual_Discovery_on_PHMSA_Dataset.pdf)

This line of work continues in the NSF [LEAP-HI LARAS](/project/leap-hi-laras/) project.

## Team and support {#team}

Supported by the U.S. Department of Transportation, Pipeline and Hazardous Materials Safety Administration (PHMSA), total $844,726 (09/2022--08/2025). Co-PI: Hao Yan. Team: Yongming Liu, Yiming Deng.
