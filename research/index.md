---
title: Research
nav:
  order: 1
  tooltip: Research lines and approaches
---

# {% include icon.html icon="fa-solid fa-microscope" %}Research

<span class="research-page-marker" aria-hidden="true"></span>

<section class="research-hero">
  <div>
    <p class="research-eyebrow">SYSTEMS BIOLOGY · NUTRIENT SIGNALING · ARABIDOPSIS</p>
    <h2>How plants sense nitrogen and translate it into growth.</h2>
    <p>We combine network modeling, molecular genetics, genomics, and bioinformatics to understand nutrient regulation and build predictive models of plant responses.</p>
  </div>
  <img src="{{ '/images/hero-arabidopsis.png' | relative_url }}" alt="Arabidopsis thaliana with roots and signaling networks" loading="eager">
</section>

## Systems Biology to Understand Nutrient Regulation in *Arabidopsis*

Our goal is to understand how nitrogen signaling intersects with other signaling networks to control plant growth and development. This is essential to improving nitrogen-use efficiency in plants and the amino acid content of seeds—important issues for health, agriculture, and human nutrition.

We developed the first network models of the plant cell and identified gene-network modules controlled by nitrogen. Our work, together with previous studies, supports a regulatory connection between hormone-signaling pathways and nitrogen in *Arabidopsis thaliana*. However, the precise role and molecular nature of these nitrogen–hormone interactions remain unclear.

To address these questions, we use an iterative approach that combines:

1. Bioinformatics tools for gene-network modeling, mapping information flow, and strategically selecting key regulatory genes.
2. A platform for large-scale functional studies of selected genes.
3. Genomic analysis for detailed molecular characterization of mutant phenotypes.

The combination of integrative informatics, molecular genetics, and genomics is more effective for unraveling complex cross-talk mechanisms than single-approach studies.

{% include section.html %}

## Broader impact of our research

Our research provides insight into how plants sense and respond to nitrogen at the molecular level, a largely unanswered question in plant biology. Identifying factors that regulate gene networks in response to nitrogen could help optimize nitrogen assimilation and use in vivo.

Improving nitrogen-use efficiency is economically beneficial and could reduce groundwater contamination by nitrite, a health and environmental concern. Understanding these processes may also enable strategies to improve the amino acid content of seeds, an important issue for agriculture and human nutrition.

Our work iteratively combines experimental approaches—molecular genetics and genomics—with informatics approaches, including data integration, literature mining, and network analysis. Together, these methods generate and test hypotheses about how nitrogen regulates metabolic and cellular processes at the gene-network level.

Research in our laboratory integrates publicly available genomic data, literature-derived knowledge, and computational predictions to identify pathways for intervention and evaluate their effects experimentally. We aim to identify target genes that can modify plant traits of interest, such as enhanced growth under nitrogen-limiting conditions.

Although our main interest is in plants and *Arabidopsis thaliana* as a model system, the methods and tools we develop are generic and applicable to any organism with a sequenced genome. Orthologs of candidate genes in agronomically important species could be targeted in future genetic-engineering programs.

{% include section.html %}

## Experimental work

### Nitrate–hormone interactions

There is compelling evidence for a connection between plant hormones and nitrogen, but the nature of this interaction has not been established. It remains unclear whether hormones act as early or late signals of changes in nitrogen status, and which responses to nitrogen availability require functional hormone-signaling pathways.

We use systems-biology approaches that combine genetics, genomics, and bioinformatics to characterize the mechanisms involved in nitrogen–hormone signaling cross-talk. Our current research involves:

- Enhancing and refining qualitative network models of the plant cell to predict regulatory mechanisms and map information flow in gene networks.
- Developing a large-scale platform to generate mutants in selected genes and analyze their phenotypes under different nitrogen and hormone conditions.
- Using whole-genome expression experiments to understand the global consequences of mutations and refine our models and hypotheses.

This systems approach helps identify the most important regulatory players and refine our understanding of hormone and nitrogen signaling. It may also reveal how these pathways intersect with networks activated by other external or internal inputs.

## Biotechnological perspectives

Understanding how plants sense and respond to nitrogen is the first step toward developing strategies that intervene in molecular networks for biotechnological purposes, including improved nitrogen-use efficiency.

Our research studies nitrogen-controlled regulatory genes that may influence agronomically valuable phenotypes, such as enhanced growth under nitrogen limitation. Although the project focuses on *Arabidopsis*, the functional-genomic tools available in this model make it an efficient first step toward engineering traits of interest in crop species. This is particularly relevant in Chile, a country with a strong agricultural industry.

## Bioinformatics and VirtualPlant

Post-genomic research often requires comparing long lists of genes, transcripts, proteins, or other biological molecules. The first step in understanding the mechanisms underlying these associations is to analyze the properties of these lists in the context of existing knowledge. This becomes difficult when genomic experiments produce hundreds or thousands of data points and when information is distributed across many databases, formats, and experimental studies.

Integrating existing knowledge into qualitative network graphs simplifies the task of extracting meaning and identifying associations between genes in large datasets. In collaboration with Gloria Coruzzi from New York University and Dennis Shasha from the Courant Institute, we developed informatics approaches that support the generation and analysis of gene networks in the post-genomic era.

Our software system integrates new informatics tools with publicly available genomic data to enable dynamic modeling and visualization of molecular networks in plant cells. By placing gene and protein information within a biological context, the system helps biologists identify molecular networks and generate hypotheses that explain gene associations observed in high-throughput experiments.

We also develop visualization techniques for multivariate biological information, together with mathematical and statistical methods to summarize complex datasets. We implement these tools in **VirtualPlant**, a systems-biology platform for analyzing genomic information and modeling molecular networks in plant cells.

VirtualPlant provides a framework for analyzing current and future high-throughput datasets. Although our main interest is *Arabidopsis thaliana*, the software and methods are designed to be generic and applicable to any organism with a sequenced genome. The tools and methods developed by the group are intended to be freely available to the scientific community.

{% include section.html %}

## From networks to mechanisms

Our research iterates between computational predictions and experimental validation. Network models guide the selection of regulatory genes, functional studies test their effects under different nutrient and hormone conditions, and genomic analyses refine the models. This integration allows us to move from large-scale data to experimentally testable mechanisms.

{% include button.html link="publications" text="View publications" icon="fa-solid fa-book-open" flip=true style="bare" %}
