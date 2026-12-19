---
title: "Structurally Separated DAG Learning with Multi-Scale Normalized Closure"
author: ["Hao Yan"]
tags: ["Software", "Causal", "DAG-Learning", "NeurIPS"]
draft: false
layout: 'project-page'
authors:
- Shuai Feng
- Hao Yan
publication_types:
- paper-conference
publication: '*Advances in Neural Information Processing Systems (NeurIPS)*'
date: '2026-09-01'
year: '2026'
url: /feng-structurally-separated-dag-neurips-2026/
url_pdf: 'https://arxiv.org/abs/2611.10860'
url_project: '/feng-structurally-separated-dag-neurips-2026/'
abstract: 'Continuous DAG learners such as NOTEARS and DAGMA enforce acyclicity through a single scalar function of the weighted adjacency, which pools walk evidence early and makes the penalty depend on cycle length, repeated cycle traversals and edge magnitude. We propose SMNC, which separates each edge into a signed magnitude and a structural gate and adds a matrix-valued closure head on the gate: a max-plus repeated-squaring scan computes per-pair multi-hop reachability logits, which are normalized by their path-length budget and supervised directly alongside a DAGMA-style log-det barrier. We show that the hard scan recovers best-path scores exactly and that the normalized cycle logits are bounded independently of cycle length. On cue-free synthetic Gaussian linear and nonlinear benchmarks, SMNC improves over DAGMA on denser graphs and stays close to it on sparse ones.'
summary: 'Continuous DAG learning with a structural gate and a matrix-valued, length-normalized closure head that scores multi-hop reachability per node pair. Improves over DAGMA on denser graphs and stays close on sparse ones.'
---

## Overview {#overview}

**SMNC** (Structurally separated DAG learning with **M**ulti-scale **N**ormalized **C**losure) is a continuous-optimization method for learning a **directed acyclic graph** from observational data.

Methods such as NOTEARS and DAGMA enforce acyclicity with a **single scalar** function of the weighted adjacency. That scalar pools all walk evidence at once, so the penalty a cycle receives depends on its **length**, on how many times walks **repeat** it, and on the **magnitude** of its edges, rather than on whether the cycle is structurally present. SMNC keeps a DAGMA-style barrier but adds a **matrix of per-pair closure logits**, computed on a separate **structural gate**, that can be supervised directly.

Accepted to **NeurIPS 2026**.

---

## Methodology {#methodology}

### Separating magnitude from structure

The effective adjacency factorizes into a bounded signed magnitude and a structural gate:

$$
A = \big(W_f(M)\circ G(Z)\big)\circ(\mathbf 1 - I), \qquad W_f(M)=\beta\tanh(M), \qquad G(Z)=\sigma(Z/\tau_g)\circ(\mathbf 1 - I).
$$

Since $|W_{f,ij}|\le\beta$, any strong edge $|A_{ij}|\ge\alpha$ forces its gate open, $G_{ij}\ge\alpha/\beta$. Data fit, sparsity and the barrier act on $A$; the closure losses act on $G$. The nonlinear variant uses an induced gate $G^{\text{nl}}_{ij}=a_{ij}/(a_{ij}+c)$ built from an edge-strength surrogate $a_{ij}$.

### Closure logits by dyadic scan

With log-gates $E_{ij}=\log G_{ij}$ (and $E_{ii}=-\infty$), SMNC runs max-plus repeated squaring for $K=\lceil\log_2 d\rceil$ levels:

$$
U^{(0)}=E, \qquad U^{(k+1)} = U^{(k)} \vee \big(U^{(k)}\otimes U^{(k)}\big), \qquad (X\otimes Y)_{ij}=\max_m\,(X_{im}+Y_{mj}).
$$

$U^{(k)}_{ij}$ is the best log-score of any route from $i$ to $j$ of length at most $2^k$. Training uses a soft version with temperature $\tau_c$ (log-sum-exp in place of max).

### Multi-scale normalization

Each scale is divided by its length budget, then scales are pooled:

$$
\widetilde U^{(k)} = U^{(k)}/2^{\gamma k}, \qquad S^{(\gamma)}(\Omega)=\tau_s\log\sum_{k\in\Omega}\exp\!\big(\widetilde U^{(k)}/\tau_s\big).
$$

Normalizing by path length counters the attenuation that otherwise makes long cycles nearly invisible to a scalar penalty.

### Training objective

$$
\min_{M,Z}\; \mu\big(\text{score}(A)+\lambda_1\|A\|_1\big) + h_s(A) + \mu_{\text{cycle}}\,\mathcal L_{\text{cyc}} + \mu_{\text{rel}}\,\mathcal L_{\text{rel}},
$$

where $h_s(A)=d\log s-\log\det(sI-A\circ A)$ is the DAGMA log-det barrier, $\mathcal L_{\text{cyc}}=\frac1d\sum_v \operatorname{softplus}\big(\widetilde U^{(K)}_{vv}\big)$ suppresses cycles through the diagonal closure logits, and $\mathcal L_{\text{rel}}$ is an optional masked BCE on off-diagonal reachability cues (set to zero in the cue-free model).

### Guarantees

- **Exact semantics.** The hard scan at level $k$ equals the maximum over walks of length at most $2^k$, and the maximizer is a simple path or simple cycle.
- **Length-stable bound.** If every edge of a length-$L$ cycle has $|A_e|\ge\alpha$, each node's normalized diagonal logit is at least $\log(\alpha/\beta)$, independent of $L$, whereas the raw logit is only bounded by $L\log(\alpha/\beta)$.

These are local, score-level statements; they do not by themselves guarantee convergence of the optimization.

---

## Results {#results}

On cue-free synthetic Gaussian benchmarks (Erdős–Rényi graphs, $d$ up to 100, $n=10{,}000$, five datasets per setting), compared against DAGMA, NOTEARS, GOLEM, COSMO and SDCD, SMNC improves over DAGMA on denser graphs and is close to it on sparse ones. See the paper for the full tables, the Sachs protein-signaling experiment, and the stated limitations.

---

## Resources {#resources}

- **Paper:** [arXiv:2611.10860](https://arxiv.org/abs/2611.10860)
- **Venue:** NeurIPS 2026 ([poster page](https://neurips.cc/virtual/2026/poster/150754))

---

## BibTeX {#bibtex}

```bibtex
@inproceedings{feng2026structurally,
  title     = {Structurally Separated DAG Learning with Multi-Scale Normalized Closure},
  author    = {Feng, Shuai and Yan, Hao},
  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},
  year      = {2026},
  note      = {arXiv:2611.10860}
}
```
