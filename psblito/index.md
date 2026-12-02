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

| New records | Analyzed | Pending retry |
|:---:|:---:|:---:|
| **8** | **6** | **2** |

## Analyzed papers

Each paper opens as a full research card. The summary is based on the PubMed abstract and separates evidence from interpretation.

<details class="psblito-paper" open>
<summary><strong>Iron–sulfur nanonutrition alleviates iron deficiency in plants</strong> · Wang et al. · <em>ACS Nano</em> (2026)</summary>

[Open the PubMed record](https://pubmed.ncbi.nlm.nih.gov/43117266/)

**Question.** Can FeS₂ nanoparticles provide coordinated iron–sulfur nutrition and alleviate iron deficiency in plants?

**Summary.** Using *Arabidopsis thaliana* and tomato, the study evaluates FeS₂ nanoparticles as a sustained source of Fe and S. The abstract reports recovery of growth, chlorophyll, photosynthetic performance, and redox balance, together with changes in iron acquisition, sulfur metabolism, and redox-related transcriptional programs.

**Methodology.** Comparative nutrient treatments with FeS₂ nanoparticles, EDTA-Fe, and soluble Fe/S sources; physiological and photosynthetic measurements; transcriptomic profiling; and multi-level safety tests including earthworm and zebrafish models.

**Key findings.**

- Growth, chlorophyll, photosynthesis, and redox balance improved under Fe deficiency.
- Transcriptomic responses involved iron acquisition, sulfur metabolism, and redox pathways.
- The abstract reports no detectable phototoxicity toward photosystem II and limited acute toxicity in the tested models.

**Why it matters for PSBL.** It is a clear example of how a nutrient intervention can affect several regulatory and metabolic layers at once.

**Caveat.** The public note is abstract-based; the detailed nanoparticle mechanism and full experimental design require reading the paper.
</details>

<details class="psblito-paper">
<summary><strong>The BAM gene family and cold tolerance in soybean</strong> · Liu et al. · <em>Frontiers in Plant Science</em> (2026)</summary>

[Open the PubMed record](https://pubmed.ncbi.nlm.nih.gov/43115526/)

**Question.** Which soybean BAM genes respond to low temperature, and does *GmBAM3* contribute to cold tolerance?

**Summary.** The authors identify 20 *GmBAM* genes and prioritize *GmBAM3* as a candidate involved in cold stress. Heterologous expression in *Arabidopsis* is reported to improve seed-germination tolerance to low temperature.

**Methodology.** Genome-wide identification, phylogenetic and synteny analysis, GO enrichment, promoter cis-element analysis, qRT-PCR after cold treatment, protein-interaction and localization predictions, and overexpression in *Arabidopsis*.

**Key findings.**

- The 20 genes are distributed across 12 soybean chromosomes and form four subgroups.
- *GmBAM3* is reported to localize to chloroplasts and increase expression early during cold stress.
- Overexpression improved cold tolerance during seed germination in *Arabidopsis*.

**Why it matters for PSBL.** It connects comparative genomics, candidate-gene selection, and functional validation across species.

**Caveat.** The cross-species phenotype supports a candidate function, but does not by itself establish the complete native soybean mechanism.
</details>

<details class="psblito-paper">
<summary><strong>Auxin signaling and nitrogen acquisition across plant species</strong> · Xu et al. · <em>Journal of Genetics and Genomics</em> (2026)</summary>

[Open the PubMed record](https://pubmed.ncbi.nlm.nih.gov/43110414/)

**Question.** How do auxin signaling and nitrogen acquisition interact in *Arabidopsis*, rice, and soybean?

**Summary.** This review frames auxin and nitrogen as interacting signals that coordinate root architecture, nitrate transport, and nodulation. It also discusses crosstalk with cytokinin, gibberellin, and ethylene.

**Methodology.** Literature review of recent molecular, genetic, physiological, and genomic evidence; no new experimental method is described in the abstract.

**Key findings.**

- Auxin transport and signaling affect root architecture and nitrate-transporter expression.
- Hormone–nitrogen crosstalk can be synergistic or antagonistic depending on context.
- Transcription factors integrate hormonal and nitrogen inputs with direct acquisition and symbiotic fixation.

**Why it matters for PSBL.** This is directly aligned with the lab’s interest in hormone–nitrogen network interactions and nitrogen-use efficiency.

**Caveat.** As a review, it organizes existing evidence rather than providing a new causal experiment.
</details>

<details class="psblito-paper">
<summary><strong>SnRK2 phosphorylation of HSFA6b in drought tolerance</strong> · Chen et al. · <em>The New Phytologist</em> (2026)</summary>

[Open the PubMed record](https://pubmed.ncbi.nlm.nih.gov/43108417/)

**Question.** How does ABA signaling regulate HSFA6b during drought responses beyond its classical role in heat stress?

**Summary.** The study reports that SnRK2.2 and SnRK2.3 phosphorylate HSFA6b at Ser154. This modification is associated with protein stability, nuclear accumulation, transcriptional activity, and drought-response output in *Arabidopsis*.

**Methodology.** Kinase–substrate analysis, phosphorylation-site characterization, protein stability and localization assays, transcriptional readouts, and genetic rescue using a phosphomimetic HSFA6b version.

**Key findings.**

- HSFA6b is described as a direct substrate of SnRK2.2 and SnRK2.3.
- Phosphorylation promotes nuclear accumulation and transcriptional activity.
- The phosphomimetic version partially rescues drought sensitivity in *snrk2.2/2.3* mutants.

**Why it matters for PSBL.** It shows how post-translational regulation can connect environmental signals to gene-network activity.

**Caveat.** The note does not assess whether this module is also directly connected to nitrogen signaling.
</details>

<details class="psblito-paper">
<summary><strong>Transcriptome responses to alkaline bicarbonate stress</strong> · Gamarra Reinoso et al. · <em>Data in Brief</em> (2026)</summary>

[Open the PubMed record](https://pubmed.ncbi.nlm.nih.gov/43105740/)

**Question.** How does alkaline bicarbonate stress alter the *Arabidopsis* transcriptome and nutrient-transporter genes?

**Summary.** The dataset describes hydroponically grown *Arabidopsis* under alkaline bicarbonate stress. It reports altered expression of nitrate, phosphate, and sulfate transporters, together with changes in photosynthesis- and cell-wall-related processes.

**Methodology.** Hydroponic bicarbonate treatment, transcriptome analysis, and functional-enrichment analysis using GO and KEGG frameworks.

**Key findings.**

- Photosynthetic functions were inhibited in leaves, while immune and cell-wall processes increased in roots.
- Nitrate transporters including *NRT2.1* and *NRT2.5* were altered.
- Several phosphate and sulfate transporters also changed, providing a multi-nutrient stress response dataset.

**Why it matters for PSBL.** The data could support comparisons of nutrient-transporter regulation across environmental conditions.

**Caveat.** A transcript change is not equivalent to transporter activity or nutrient flux; those require independent validation.
</details>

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
