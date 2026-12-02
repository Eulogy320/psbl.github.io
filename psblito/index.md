---
title: PSBLito
nav:
  order: 2
  tooltip: Local literature radar
---

# {% include icon.html icon="fa-solid fa-satellite-dish" %}PSBLito

## Local literature radar for plant systems biology

PSBLito searches recent PubMed records connected to *Arabidopsis*, nitrate, nitrogen signaling, nutrient regulation, and plant growth. It uses the abstracts as its evidence base and produces short notes for the lab: question, central idea, methodology, key findings, relevance to PSBL, and caveats.

This first pilot digest was generated with the local Qwen3 4B model served by `llama.cpp`. The summaries below are reading aids—not substitutes for the original papers.

## Current run

The latest PubMed search returned **8 papers**. PSBLito has completed **6 analyses** and has **2 records waiting for a retry**. New runs will keep the analyzed records visible here instead of replacing the archive.

- **New records:** 8
- **Analyzed:** 6
- **Pending retry:** 2

## Analyzed papers

### Iron–sulfur nanonutrition alleviates iron deficiency in plants

[Wang et al., *ACS Nano* (2026)](https://pubmed.ncbi.nlm.nih.gov/43117266/)

Using *Arabidopsis* and tomato, the study evaluates FeS₂ nanoparticles as a combined iron–sulfur nutrient source. The abstract reports recovery of growth, chlorophyll, photosynthetic performance, and redox balance, together with transcriptomic changes in iron acquisition, sulfur metabolism, and redox pathways.

**PSBL connection:** a useful example of how nutrient delivery can perturb several regulatory and metabolic layers at once.

### The BAM gene family and cold tolerance in soybean

[Liu et al., *Frontiers in Plant Science* (2026)](https://pubmed.ncbi.nlm.nih.gov/43115526/)

The authors identify 20 soybean *GmBAM* genes and characterize *GmBAM3* under low-temperature stress. Heterologous expression in *Arabidopsis* is reported to improve seed-germination tolerance to cold.

**PSBL connection:** a compact example of comparative genomics, candidate-gene selection, and functional validation across species.

### Auxin signaling and nitrogen acquisition across plant species

[Xu et al., *Journal of Genetics and Genomics* (2026)](https://pubmed.ncbi.nlm.nih.gov/43110414/)

This review discusses crosstalk between auxin and nitrogen acquisition in *Arabidopsis*, rice, and soybean, including root architecture, nitrate transporters, and nodulation. It highlights hormone and nitrogen signals as interacting inputs rather than isolated pathways.

**PSBL connection:** directly relevant to the lab’s interest in hormone–nitrogen network interactions and nitrogen-use efficiency.

### SnRK2 phosphorylation of HSFA6b in drought tolerance

[Chen et al., *The New Phytologist* (2026)](https://pubmed.ncbi.nlm.nih.gov/43108417/)

The study reports that SnRK2.2 and SnRK2.3 phosphorylate HSFA6b, affecting its stability, nuclear accumulation, transcriptional activity, and drought-response output in *Arabidopsis*.

**PSBL connection:** illustrates how post-translational regulation can connect environmental signals to gene-network activity.

### Transcriptome responses to alkaline bicarbonate stress

[Gamarra Reinoso et al., *Data in Brief* (2026)](https://pubmed.ncbi.nlm.nih.gov/43105740/)

The dataset describes transcriptomic responses of hydroponically grown *Arabidopsis* to alkaline bicarbonate stress, including altered nitrate, phosphate, and sulfate transporter expression and changes in photosynthesis- and cell-wall-related processes.

**PSBL connection:** provides a potential data source for comparing nutrient-transporter regulation across environmental conditions.

## Pending retry

These records were found by PSBLito but are waiting for a successful local-model pass. They remain visible so the queue is auditable.

### ATP and ethylene under phosphorus starvation

[Zhang et al., *iScience* (2026)](https://pubmed.ncbi.nlm.nih.gov/43105704/)

The record concerns pollen bioenergetics and stigma senescence during phosphorus starvation. PSBLito will add the structured question, methodology, findings, and caveats after the next local retry.

### Nitro-fatty acids during *Arabidopsis* development

[Aranda-Caño et al., *Frontiers in Plant Science* (2026)](https://pubmed.ncbi.nlm.nih.gov/43101200/)

This paper examines nitro-fatty acids and protein nitroalkylation in roots across plant development. The full PSBLito note is pending a successful local-model retry; the PubMed record is linked for direct reading.

## Archive and update cycle

Each search keeps the PubMed identifier, title, DOI, abstract-derived note, status, and date. When a paper is analyzed successfully, it moves from **Pending retry** to **Analyzed papers** and stays in the archive. This makes the page useful both for current novelty signals and for reviewing what PSBLito has already processed.

## How PSBLito works

1. Fetch recent PubMed records using a transparent topic query.
2. Keep the title, authors, DOI, abstract, and PubMed link as the source record.
3. Ask the local model for a structured Spanish note without allowing unsupported claims.
4. Review the output before it is added to the public site.

{% include button.html link="research" text="Back to research" icon="fa-solid fa-arrow-left" style="bare" %}
